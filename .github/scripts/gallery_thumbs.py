"""Publish WebP ranges for public CPBS-DAILY release assets. Originals are read-only."""
import concurrent.futures
import hashlib
import os
import io
import json
from pathlib import Path
import subprocess
import time
import urllib.request
import warnings

SOURCE = "chaitanyaprembhakti/CPBS-DAILY"
DEST = "chaitanyaprembhakti/CPBS-APP-ORIGNAL-PHASE-1"
TAG = "gallery-thumbs-v1"
INDEX = "thumbs.json"
WIDTHS = (400, 540, 720, 1080)


def gh(*args):
    return subprocess.check_output(["gh", *args], text=True)


def upload(path, replace=False):
    args = ["release", "upload", TAG, str(path), "--repo", DEST]
    if replace:
        args.append("--clobber")
    gh(*args)


def encode(asset):
    url = asset["browser_download_url"]
    if not url.startswith(f"https://github.com/{SOURCE}/releases/download/") or not 0 < asset["size"] <= 32_000_000:
        raise ValueError("unexpected source")
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url, timeout=45) as res:
                data = res.read(asset["size"] + 1)
            if len(data) != asset["size"]:
                raise ValueError("partial download")
            if (asset.get("digest") or "").startswith("sha256:") and asset["digest"] != "sha256:" + hashlib.sha256(data).hexdigest():
                raise ValueError("digest mismatch")
            break
        except Exception:
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)
    with Image.open(io.BytesIO(data), formats=["JPEG", "PNG", "WEBP", "HEIF"]) as original:
        # Phone cameras often embed an auxiliary HDR/depth frame in JPEGs.
        # Pillow exposes them as MPO; the primary frame is the still photo.
        if original.format not in ("MPO", "HEIF") and getattr(original, "is_animated", False):
            raise ValueError("animated image")
        original.seek(0)
        img = ImageOps.exif_transpose(original)
        img = img.convert("RGBA" if img.has_transparency_data else "RGB")
        img.info.clear()
        outputs = {}
        for width in reversed(WIDTHS):
            img.thumbnail((width, width * 4), Image.Resampling.LANCZOS)
            buf = io.BytesIO()
            img.save(buf, "WEBP", quality=80, method=3)
            outputs[width] = buf.getvalue()
        return [outputs[w] for w in WIDTHS]


def generate(folder):
    pages = json.loads(gh("api", "--paginate", "--slurp", f"repos/{SOURCE}/releases?per_page=100"))
    assets = {str(a["id"]): a for page in pages for r in page if not r["draft"] and not r["prerelease"]
              for a in r["assets"] if a["state"] == "uploaded" and not a["name"].lower().endswith((".mp4", ".gif"))}
    if not assets:
        raise RuntimeError("Empty source catalog")
    files = json.loads(gh("release", "view", TAG, "--repo", DEST, "--json", "assets"))["assets"]
    known = {a["name"] for a in files}
    path = folder / INDEX
    old = {}
    if INDEX in known:
        gh("release", "download", TAG, "--repo", DEST, "--pattern", INDEX, "--dir", str(folder))
        old = json.loads(path.read_text())
    rows = {k: v for k, v in old.items() if k in assets and v[0] + ".bin" in known}
    todo = [k for k in assets if k not in rows]
    if os.getenv("REFRESH_ONE") == "true" and rows:
        selected = max(rows, key=int)
        print("Rebuilding public asset", selected, flush=True)
        todo = [selected] + todo
    failed = []
    print(f"Public images: {len(assets)}, new: {len(todo)}", flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        for start in range(0, len(todo), 80):
            pending = {k: pool.submit(encode, assets[k]) for k in todo[start:start + 80]}
            data = bytearray()
            additions = {}
            for k, future in pending.items():
                try:
                    images = future.result()
                except Exception as exc:
                    print(f"Skipped asset {k}: {type(exc).__name__}", flush=True)
                    failed.append(k)
                    continue
                offsets = [len(data)]
                for image in images:
                    data.extend(image)
                    offsets.append(len(data))
                additions[k] = offsets
            if not additions:
                continue
            digest = hashlib.sha256(data).hexdigest()[:24]
            pack = folder / (digest + ".bin")
            if pack.name not in known:
                pack.write_bytes(data)
            rows.update({k: [digest, *offsets] for k, offsets in additions.items()})
            print(f"Packed {len(rows)} photos", flush=True)
    if rows and rows != old:
        path.write_text(json.dumps(rows, separators=(",", ":")))
        # Publish after every dependency exists. Keep previous manifests for recovery.
        backup = folder / ("index-" + hashlib.sha256(path.read_bytes()).hexdigest()[:16] + ".json")
        if backup.name not in known:
            backup.write_bytes(path.read_bytes())
    elif path.exists():
        path.unlink()
    print(f"Prepared {len(rows)} images, skipped {len(failed)}")
    if failed:
        raise RuntimeError("Some images need another run")


def publish(folder):
    path = folder / INDEX
    if not path.exists():
        return
    files = json.loads(gh("release", "view", TAG, "--repo", DEST, "--json", "assets"))["assets"]
    known = {a["name"] for a in files}
    for pack in sorted(folder.glob("*.bin")):
        if pack.name not in known:
            if hashlib.sha256(pack.read_bytes()).hexdigest()[:24] != pack.stem:
                raise ValueError("Incorrect pack checksum")
            upload(pack)
            known.add(pack.name)
    if any(row[0] + ".bin" not in known for row in json.loads(path.read_text()).values()):
        raise ValueError("Missing pack")
    for backup in folder.glob("index-*.json"):
        if backup.name not in known:
            upload(backup)
    upload(path, replace=INDEX in known)


if __name__ == "__main__":
    import sys
    folder = Path(sys.argv[2])
    folder.mkdir(parents=True, exist_ok=True)
    if sys.argv[1] == "publish":
        publish(folder)
    elif sys.argv[1] == "generate":
        from PIL import Image, ImageOps
        from pillow_heif import register_heif_opener
        register_heif_opener()
        Image.MAX_IMAGE_PIXELS = 65_000_000
        warnings.simplefilter("error", Image.DecompressionBombWarning)
        generate(folder)
