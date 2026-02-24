const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-i9DPAvAE.js","assets/vendor-utils-DzTAFhbH.js","assets/web-D0mjLovF.js","assets/web-DL9usMCy.js","assets/web-DIvAhJZB.js","assets/BhajanReader-CMzTaLba.js","assets/vendor-lucide-CyQOdJvn.js","assets/vendor-react-JBnpjFEH.js","assets/BookReader-ZbRlapqw.js","assets/SettingsScreen-Cyy0EUVw.js","assets/AboutScreen-Bhy-rLRK.js","assets/DonateScreen-D2sWY5S6.js","assets/DownloadedList-xUD-xqYd.js","assets/DailyQuotes-ChsL3xQH.js","assets/EventsScreen-BQIT3NXG.js","assets/DailyDarshanScreen-CnTJG5nP.js","assets/SevaCenterScreen-DfUZQuY2.js","assets/CategoryList-BZyi4wHV.js","assets/QuotePopup-ykFvTIWe.js","assets/LibraryScreen-2iwkLrMZ.js","assets/PrivacyPolicyScreen-TdkPI1X-.js","assets/DailyInformationScreen-ChC3liJX.js","assets/ActivitiesScreen-DKIOsaGB.js"])))=>i.map(i=>d[i]);
import{r as Q1,g as J1,R as Ie,C as y0,a as y,S as os,X as Ct,F as Gr,M as il,L as S0,b as A0,c as w0,P as ui,d as cs,G as V1,e as X1,f as I1,B as N0,h as Z1,i as ql,H as j0,D as ol,I as D0,j as $1,k as F1,l as W1,m as lu,n as _o,U as eg,o as E0,p as Kl,q as tg,s as Xr,E as ag,t as Ir,u as Ih,v as C0,w as B0,x as O0,T as z0,y as lg,z as ng,A as sg,J as ig,K as og,N as cg,O as rg,Q as Zh,V as ug,W as si,Y as dg,Z as $h,_ as Fh,$ as fg,a0 as hg,a1 as mg,a2 as gg,a3 as pg,a4 as bg,a5 as vg}from"./vendor-lucide-CyQOdJvn.js";import{r as P0}from"./vendor-react-JBnpjFEH.js";import{r as vn,_ as Fe,C as Le,a as nu,F as Ta,D as _a,E as xg}from"./vendor-utils-DzTAFhbH.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))d(h);new MutationObserver(h=>{for(const m of h)if(m.type==="childList")for(const x of m.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&d(x)}).observe(document,{childList:!0,subtree:!0});function f(h){const m={};return h.integrity&&(m.integrity=h.integrity),h.referrerPolicy&&(m.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?m.credentials="include":h.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function d(h){if(h.ep)return;h.ep=!0;const m=f(h);fetch(h.href,m)}})();var Lr={exports:{}},ii={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wh;function yg(){if(Wh)return ii;Wh=1;var c=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function f(d,h,m){var x=null;if(m!==void 0&&(x=""+m),h.key!==void 0&&(x=""+h.key),"key"in h){m={};for(var j in h)j!=="key"&&(m[j]=h[j])}else m=h;return h=m.ref,{$$typeof:c,type:d,key:x,ref:h!==void 0?h:null,props:m}}return ii.Fragment=r,ii.jsx=f,ii.jsxs=f,ii}var e0;function Sg(){return e0||(e0=1,Lr.exports=yg()),Lr.exports}var i=Sg(),Ur={exports:{}},oi={},qr={exports:{}},Kr={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t0;function Ag(){return t0||(t0=1,(function(c){function r(C,X){var ne=C.length;C.push(X);e:for(;0<ne;){var Y=ne-1>>>1,le=C[Y];if(0<h(le,X))C[Y]=X,C[ne]=le,ne=Y;else break e}}function f(C){return C.length===0?null:C[0]}function d(C){if(C.length===0)return null;var X=C[0],ne=C.pop();if(ne!==X){C[0]=ne;e:for(var Y=0,le=C.length,me=le>>>1;Y<me;){var fe=2*(Y+1)-1,ue=C[fe],je=fe+1,ot=C[je];if(0>h(ue,ne))je<le&&0>h(ot,ue)?(C[Y]=ot,C[je]=ne,Y=je):(C[Y]=ue,C[fe]=ne,Y=fe);else if(je<le&&0>h(ot,ne))C[Y]=ot,C[je]=ne,Y=je;else break e}}return X}function h(C,X){var ne=C.sortIndex-X.sortIndex;return ne!==0?ne:C.id-X.id}if(c.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;c.unstable_now=function(){return m.now()}}else{var x=Date,j=x.now();c.unstable_now=function(){return x.now()-j}}var z=[],_=[],L=1,b=null,S=3,D=!1,Q=!1,U=!1,H=!1,R=typeof setTimeout=="function"?setTimeout:null,ee=typeof clearTimeout=="function"?clearTimeout:null,oe=typeof setImmediate<"u"?setImmediate:null;function $(C){for(var X=f(_);X!==null;){if(X.callback===null)d(_);else if(X.startTime<=C)d(_),X.sortIndex=X.expirationTime,r(z,X);else break;X=f(_)}}function ce(C){if(U=!1,$(C),!Q)if(f(z)!==null)Q=!0,G||(G=!0,be());else{var X=f(_);X!==null&&Ce(ce,X.startTime-C)}}var G=!1,B=-1,J=5,I=-1;function V(){return H?!0:!(c.unstable_now()-I<J)}function ze(){if(H=!1,G){var C=c.unstable_now();I=C;var X=!0;try{e:{Q=!1,U&&(U=!1,ee(B),B=-1),D=!0;var ne=S;try{t:{for($(C),b=f(z);b!==null&&!(b.expirationTime>C&&V());){var Y=b.callback;if(typeof Y=="function"){b.callback=null,S=b.priorityLevel;var le=Y(b.expirationTime<=C);if(C=c.unstable_now(),typeof le=="function"){b.callback=le,$(C),X=!0;break t}b===f(z)&&d(z),$(C)}else d(z);b=f(z)}if(b!==null)X=!0;else{var me=f(_);me!==null&&Ce(ce,me.startTime-C),X=!1}}break e}finally{b=null,S=ne,D=!1}X=void 0}}finally{X?be():G=!1}}}var be;if(typeof oe=="function")be=function(){oe(ze)};else if(typeof MessageChannel<"u"){var Ue=new MessageChannel,Je=Ue.port2;Ue.port1.onmessage=ze,be=function(){Je.postMessage(null)}}else be=function(){R(ze,0)};function Ce(C,X){B=R(function(){C(c.unstable_now())},X)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(C){C.callback=null},c.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):J=0<C?Math.floor(1e3/C):5},c.unstable_getCurrentPriorityLevel=function(){return S},c.unstable_next=function(C){switch(S){case 1:case 2:case 3:var X=3;break;default:X=S}var ne=S;S=X;try{return C()}finally{S=ne}},c.unstable_requestPaint=function(){H=!0},c.unstable_runWithPriority=function(C,X){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var ne=S;S=C;try{return X()}finally{S=ne}},c.unstable_scheduleCallback=function(C,X,ne){var Y=c.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?Y+ne:Y):ne=Y,C){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=ne+le,C={id:L++,callback:X,priorityLevel:C,startTime:ne,expirationTime:le,sortIndex:-1},ne>Y?(C.sortIndex=ne,r(_,C),f(z)===null&&C===f(_)&&(U?(ee(B),B=-1):U=!0,Ce(ce,ne-Y))):(C.sortIndex=le,r(z,C),Q||D||(Q=!0,G||(G=!0,be()))),C},c.unstable_shouldYield=V,c.unstable_wrapCallback=function(C){var X=S;return function(){var ne=S;S=X;try{return C.apply(this,arguments)}finally{S=ne}}}})(Kr)),Kr}var a0;function wg(){return a0||(a0=1,qr.exports=Ag()),qr.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l0;function Ng(){if(l0)return oi;l0=1;var c=wg(),r=Q1(),f=P0();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function x(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function j(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function z(e){if(m(e)!==e)throw Error(d(188))}function _(e){var t=e.alternate;if(!t){if(t=m(e),t===null)throw Error(d(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var s=n.alternate;if(s===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===s.child){for(s=n.child;s;){if(s===a)return z(n),e;if(s===l)return z(n),t;s=s.sibling}throw Error(d(188))}if(a.return!==l.return)a=n,l=s;else{for(var o=!1,u=n.child;u;){if(u===a){o=!0,a=n,l=s;break}if(u===l){o=!0,l=n,a=s;break}u=u.sibling}if(!o){for(u=s.child;u;){if(u===a){o=!0,a=s,l=n;break}if(u===l){o=!0,l=s,a=n;break}u=u.sibling}if(!o)throw Error(d(189))}}if(a.alternate!==l)throw Error(d(190))}if(a.tag!==3)throw Error(d(188));return a.stateNode.current===a?e:t}function L(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=L(e),t!==null)return t;e=e.sibling}return null}var b=Object.assign,S=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),Q=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),ee=Symbol.for("react.consumer"),oe=Symbol.for("react.context"),$=Symbol.for("react.forward_ref"),ce=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),J=Symbol.for("react.lazy"),I=Symbol.for("react.activity"),V=Symbol.for("react.memo_cache_sentinel"),ze=Symbol.iterator;function be(e){return e===null||typeof e!="object"?null:(e=ze&&e[ze]||e["@@iterator"],typeof e=="function"?e:null)}var Ue=Symbol.for("react.client.reference");function Je(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ue?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case U:return"Fragment";case R:return"Profiler";case H:return"StrictMode";case ce:return"Suspense";case G:return"SuspenseList";case I:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Q:return"Portal";case oe:return e.displayName||"Context";case ee:return(e._context.displayName||"Context")+".Consumer";case $:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case B:return t=e.displayName||null,t!==null?t:Je(e.type)||"Memo";case J:t=e._payload,e=e._init;try{return Je(e(t))}catch{}}return null}var Ce=Array.isArray,C=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ne={pending:!1,data:null,method:null,action:null},Y=[],le=-1;function me(e){return{current:e}}function fe(e){0>le||(e.current=Y[le],Y[le]=null,le--)}function ue(e,t){le++,Y[le]=e.current,e.current=t}var je=me(null),ot=me(null),mt=me(null),q=me(null);function K(e,t){switch(ue(mt,t),ue(ot,e),ue(je,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?vh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=vh(t),e=xh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}fe(je),ue(je,e)}function Z(){fe(je),fe(ot),fe(mt)}function F(e){e.memoizedState!==null&&ue(q,e);var t=je.current,a=xh(t,e.type);t!==a&&(ue(ot,e),ue(je,a))}function ye(e){ot.current===e&&(fe(je),fe(ot)),q.current===e&&(fe(q),ti._currentValue=ne)}var he,k;function te(e){if(he===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);he=t&&t[1]||"",k=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+he+e+k}var pe=!1;function De(e,t){if(!e||pe)return"";pe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var T=function(){throw Error()};if(Object.defineProperty(T.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(T,[])}catch(E){var N=E}Reflect.construct(e,[],T)}else{try{T.call()}catch(E){N=E}e.call(T.prototype)}}else{try{throw Error()}catch(E){N=E}(T=e())&&typeof T.catch=="function"&&T.catch(function(){})}}catch(E){if(E&&N&&typeof E.stack=="string")return[E.stack,N.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=l.DetermineComponentFrameRoot(),o=s[0],u=s[1];if(o&&u){var g=o.split(`
`),w=u.split(`
`);for(n=l=0;l<g.length&&!g[l].includes("DetermineComponentFrameRoot");)l++;for(;n<w.length&&!w[n].includes("DetermineComponentFrameRoot");)n++;if(l===g.length||n===w.length)for(l=g.length-1,n=w.length-1;1<=l&&0<=n&&g[l]!==w[n];)n--;for(;1<=l&&0<=n;l--,n--)if(g[l]!==w[n]){if(l!==1||n!==1)do if(l--,n--,0>n||g[l]!==w[n]){var O=`
`+g[l].replace(" at new "," at ");return e.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",e.displayName)),O}while(1<=l&&0<=n);break}}}finally{pe=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?te(a):""}function yt(e,t){switch(e.tag){case 26:case 27:case 5:return te(e.type);case 16:return te("Lazy");case 13:return e.child!==t&&t!==null?te("Suspense Fallback"):te("Suspense");case 19:return te("SuspenseList");case 0:case 15:return De(e.type,!1);case 11:return De(e.type.render,!1);case 1:return De(e.type,!0);case 31:return te("Activity");default:return""}}function St(e){try{var t="",a=null;do t+=yt(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ma=Object.prototype.hasOwnProperty,Ha=c.unstable_scheduleCallback,At=c.unstable_cancelCallback,at=c.unstable_shouldYield,Bt=c.unstable_requestPaint,Pe=c.unstable_now,xn=c.unstable_getCurrentPriorityLevel,da=c.unstable_ImmediatePriority,cl=c.unstable_UserBlockingPriority,yn=c.unstable_NormalPriority,Ql=c.unstable_LowPriority,hi=c.unstable_IdlePriority,fs=c.log,Jl=c.unstable_setDisableYieldValue,Ra=null,jt=null;function Lt(e){if(typeof fs=="function"&&Jl(e),jt&&typeof jt.setStrictMode=="function")try{jt.setStrictMode(Ra,e)}catch{}}var gt=Math.clz32?Math.clz32:ms,hs=Math.log,Sn=Math.LN2;function ms(e){return e>>>=0,e===0?32:31-(hs(e)/Sn|0)|0}var Ga=256,ft=262144,wa=4194304;function fa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Na(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,s=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var u=l&134217727;return u!==0?(l=u&~s,l!==0?n=fa(l):(o&=u,o!==0?n=fa(o):a||(a=u&~e,a!==0&&(n=fa(a))))):(u=l&~s,u!==0?n=fa(u):o!==0?n=fa(o):a||(a=l&~e,a!==0&&(n=fa(a)))),n===0?0:t!==0&&t!==n&&(t&s)===0&&(s=n&-n,a=t&-t,s>=a||s===32&&(a&4194048)!==0)?t:n}function $t(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Vl(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function La(){var e=wa;return wa<<=1,(wa&62914560)===0&&(wa=4194304),e}function rl(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Ut(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function An(e,t,a,l,n,s){var o=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var u=e.entanglements,g=e.expirationTimes,w=e.hiddenUpdates;for(a=o&~a;0<a;){var O=31-gt(a),T=1<<O;u[O]=0,g[O]=-1;var N=w[O];if(N!==null)for(w[O]=null,O=0;O<N.length;O++){var E=N[O];E!==null&&(E.lane&=-536870913)}a&=~T}l!==0&&Xl(e,l,0),s!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=s&~(o&~t))}function Xl(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-gt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function Il(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-gt(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function Zl(e,t){var a=t&-t;return a=(a&42)!==0?1:ul(a),(a&(e.suspendedLanes|t))!==0?0:a}function ul(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function dl(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function $l(){var e=X.p;return e!==0?e:(e=window.event,e===void 0?32:qh(e.type))}function Ua(e,t){var a=X.p;try{return X.p=e,t()}finally{X.p=a}}var qt=Math.random().toString(36).slice(2),We="__reactFiber$"+qt,ct="__reactProps$"+qt,ja="__reactContainer$"+qt,fl="__reactEvents$"+qt,wn="__reactListeners$"+qt,hl="__reactHandles$"+qt,Nn="__reactResources$"+qt,ha="__reactMarker$"+qt;function gs(e){delete e[We],delete e[ct],delete e[fl],delete e[wn],delete e[hl]}function ma(e){var t=e[We];if(t)return t;for(var a=e.parentNode;a;){if(t=a[ja]||a[We]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Dh(e);e!==null;){if(a=e[We])return a;e=Dh(e)}return t}e=a,a=e.parentNode}return null}function Ot(e){if(e=e[We]||e[ja]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ga(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function Da(e){var t=e[Nn];return t||(t=e[Nn]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ke(e){e[ha]=!0}var jn=new Set,Fl={};function Xe(e,t){Ft(e,t),Ft(e+"Capture",t)}function Ft(e,t){for(Fl[e]=t,e=0;e<t.length;e++)jn.add(t[e])}var Go=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),mi={},gi={};function ml(e){return Ma.call(gi,e)?!0:Ma.call(mi,e)?!1:Go.test(e)?gi[e]=!0:(mi[e]=!0,!1)}function gl(e,t,a){if(ml(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function pl(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function pa(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+l)}}function zt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function pi(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function bi(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,s=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(o){a=""+o,s.call(this,o)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(o){a=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ps(e){if(!e._valueTracker){var t=pi(e)?"checked":"value";e._valueTracker=bi(e,t,""+e[t])}}function vi(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=pi(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}function Dn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Lo=/[\n"\\]/g;function Pt(e){return e.replace(Lo,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function bs(e,t,a,l,n,s,o,u){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+zt(t)):e.value!==""+zt(t)&&(e.value=""+zt(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?ge(e,o,zt(t)):a!=null?ge(e,o,zt(a)):l!=null&&e.removeAttribute("value"),n==null&&s!=null&&(e.defaultChecked=!!s),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+zt(u):e.removeAttribute("name")}function M(e,t,a,l,n,s,o,u){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){ps(e);return}a=a!=null?""+zt(a):"",t=t!=null?""+zt(t):a,u||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=u?e.checked:!!l,e.defaultChecked=!!l,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),ps(e)}function ge(e,t,a){t==="number"&&Dn(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function re(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+zt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function se(e,t,a){if(t!=null&&(t=""+zt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+zt(a):""}function Me(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(d(92));if(Ce(l)){if(1<l.length)throw Error(d(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=zt(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),ps(e)}function rt(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Ea=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Wl(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||Ea.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function bl(e,t,a){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&Wl(e,n,l)}else for(var s in t)t.hasOwnProperty(s)&&Wl(e,s,t[s])}function ba(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var en=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),vl=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ca(e){return vl.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Dt(){}var qa=null;function Ka(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Wt=null,va=null;function vs(e){var t=Ot(e);if(t&&(e=t.stateNode)){var a=e[ct]||null;e:switch(e=t.stateNode,t.type){case"input":if(bs(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Pt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[ct]||null;if(!n)throw Error(d(90));bs(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&vi(l)}break e;case"textarea":se(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&re(e,!!a.multiple,t,!1)}}}var wt=!1;function xs(e,t,a){if(wt)return e(t,a);wt=!0;try{var l=e(t);return l}finally{if(wt=!1,(Wt!==null||va!==null)&&(so(),Wt&&(t=Wt,e=va,va=Wt=null,vs(t),e)))for(t=0;t<e.length;t++)vs(e[t])}}function xl(e,t){var a=e.stateNode;if(a===null)return null;var l=a[ct]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(d(231,t,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kt=!1;if(ea)try{var Ya={};Object.defineProperty(Ya,"passive",{get:function(){kt=!0}}),window.addEventListener("test",Ya,Ya),window.removeEventListener("test",Ya,Ya)}catch{kt=!1}var Ba=null,En=null,xi=null;function vu(){if(xi)return xi;var e,t=En,a=t.length,l,n="value"in Ba?Ba.value:Ba.textContent,s=n.length;for(e=0;e<a&&t[e]===n[e];e++);var o=a-e;for(l=1;l<=o&&t[a-l]===n[s-l];l++);return xi=n.slice(e,1<l?1-l:void 0)}function yi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Si(){return!0}function xu(){return!1}function Tt(e){function t(a,l,n,s,o){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(a=e[u],this[u]=a?a(s):s[u]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Si:xu,this.isPropagationStopped=xu,this}return b(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Si)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Si)},persist:function(){},isPersistent:Si}),t}var tn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ai=Tt(tn),ys=b({},tn,{view:0,detail:0}),K0=Tt(ys),Uo,qo,Ss,wi=b({},ys,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ss&&(Ss&&e.type==="mousemove"?(Uo=e.screenX-Ss.screenX,qo=e.screenY-Ss.screenY):qo=Uo=0,Ss=e),Uo)},movementY:function(e){return"movementY"in e?e.movementY:qo}}),yu=Tt(wi),Y0=b({},wi,{dataTransfer:0}),Q0=Tt(Y0),J0=b({},ys,{relatedTarget:0}),Ko=Tt(J0),V0=b({},tn,{animationName:0,elapsedTime:0,pseudoElement:0}),X0=Tt(V0),I0=b({},tn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Z0=Tt(I0),$0=b({},tn,{data:0}),Su=Tt($0),F0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},W0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},em={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function tm(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=em[e])?!!t[e]:!1}function Yo(){return tm}var am=b({},ys,{key:function(e){if(e.key){var t=F0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=yi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?W0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yo,charCode:function(e){return e.type==="keypress"?yi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?yi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),lm=Tt(am),nm=b({},wi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Au=Tt(nm),sm=b({},ys,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yo}),im=Tt(sm),om=b({},tn,{propertyName:0,elapsedTime:0,pseudoElement:0}),cm=Tt(om),rm=b({},wi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),um=Tt(rm),dm=b({},tn,{newState:0,oldState:0}),fm=Tt(dm),hm=[9,13,27,32],Qo=ea&&"CompositionEvent"in window,As=null;ea&&"documentMode"in document&&(As=document.documentMode);var mm=ea&&"TextEvent"in window&&!As,wu=ea&&(!Qo||As&&8<As&&11>=As),Nu=" ",ju=!1;function Du(e,t){switch(e){case"keyup":return hm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Eu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Cn=!1;function gm(e,t){switch(e){case"compositionend":return Eu(t);case"keypress":return t.which!==32?null:(ju=!0,Nu);case"textInput":return e=t.data,e===Nu&&ju?null:e;default:return null}}function pm(e,t){if(Cn)return e==="compositionend"||!Qo&&Du(e,t)?(e=vu(),xi=En=Ba=null,Cn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return wu&&t.locale!=="ko"?null:t.data;default:return null}}var bm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!bm[e.type]:t==="textarea"}function Bu(e,t,a,l){Wt?va?va.push(l):va=[l]:Wt=l,t=ho(t,"onChange"),0<t.length&&(a=new Ai("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var ws=null,Ns=null;function vm(e){fh(e,0)}function Ni(e){var t=ga(e);if(vi(t))return e}function Ou(e,t){if(e==="change")return t}var zu=!1;if(ea){var Jo;if(ea){var Vo="oninput"in document;if(!Vo){var Pu=document.createElement("div");Pu.setAttribute("oninput","return;"),Vo=typeof Pu.oninput=="function"}Jo=Vo}else Jo=!1;zu=Jo&&(!document.documentMode||9<document.documentMode)}function ku(){ws&&(ws.detachEvent("onpropertychange",Tu),Ns=ws=null)}function Tu(e){if(e.propertyName==="value"&&Ni(Ns)){var t=[];Bu(t,Ns,e,Ka(e)),xs(vm,t)}}function xm(e,t,a){e==="focusin"?(ku(),ws=t,Ns=a,ws.attachEvent("onpropertychange",Tu)):e==="focusout"&&ku()}function ym(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ni(Ns)}function Sm(e,t){if(e==="click")return Ni(t)}function Am(e,t){if(e==="input"||e==="change")return Ni(t)}function wm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Kt=typeof Object.is=="function"?Object.is:wm;function js(e,t){if(Kt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Ma.call(t,n)||!Kt(e[n],t[n]))return!1}return!0}function _u(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mu(e,t){var a=_u(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=_u(a)}}function Hu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Hu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ru(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Dn(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Dn(e.document)}return t}function Xo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Nm=ea&&"documentMode"in document&&11>=document.documentMode,Bn=null,Io=null,Ds=null,Zo=!1;function Gu(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Zo||Bn==null||Bn!==Dn(l)||(l=Bn,"selectionStart"in l&&Xo(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ds&&js(Ds,l)||(Ds=l,l=ho(Io,"onSelect"),0<l.length&&(t=new Ai("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=Bn)))}function an(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var On={animationend:an("Animation","AnimationEnd"),animationiteration:an("Animation","AnimationIteration"),animationstart:an("Animation","AnimationStart"),transitionrun:an("Transition","TransitionRun"),transitionstart:an("Transition","TransitionStart"),transitioncancel:an("Transition","TransitionCancel"),transitionend:an("Transition","TransitionEnd")},$o={},Lu={};ea&&(Lu=document.createElement("div").style,"AnimationEvent"in window||(delete On.animationend.animation,delete On.animationiteration.animation,delete On.animationstart.animation),"TransitionEvent"in window||delete On.transitionend.transition);function ln(e){if($o[e])return $o[e];if(!On[e])return e;var t=On[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Lu)return $o[e]=t[a];return e}var Uu=ln("animationend"),qu=ln("animationiteration"),Ku=ln("animationstart"),jm=ln("transitionrun"),Dm=ln("transitionstart"),Em=ln("transitioncancel"),Yu=ln("transitionend"),Qu=new Map,Fo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Fo.push("scrollEnd");function xa(e,t){Qu.set(e,t),Xe(t,[e])}var ji=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ta=[],zn=0,Wo=0;function Di(){for(var e=zn,t=Wo=zn=0;t<e;){var a=ta[t];ta[t++]=null;var l=ta[t];ta[t++]=null;var n=ta[t];ta[t++]=null;var s=ta[t];if(ta[t++]=null,l!==null&&n!==null){var o=l.pending;o===null?n.next=n:(n.next=o.next,o.next=n),l.pending=n}s!==0&&Ju(a,n,s)}}function Ei(e,t,a,l){ta[zn++]=e,ta[zn++]=t,ta[zn++]=a,ta[zn++]=l,Wo|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function ec(e,t,a,l){return Ei(e,t,a,l),Ci(e)}function nn(e,t){return Ei(e,null,null,t),Ci(e)}function Ju(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,s=e.return;s!==null;)s.childLanes|=a,l=s.alternate,l!==null&&(l.childLanes|=a),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(n=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,n&&t!==null&&(n=31-gt(a),e=s.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),s):null}function Ci(e){if(50<Xs)throw Xs=0,rr=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Pn={};function Cm(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yt(e,t,a,l){return new Cm(e,t,a,l)}function tc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Qa(e,t){var a=e.alternate;return a===null?(a=Yt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Vu(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Bi(e,t,a,l,n,s){var o=0;if(l=e,typeof e=="function")tc(e)&&(o=1);else if(typeof e=="string")o=k1(e,a,je.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case I:return e=Yt(31,a,t,n),e.elementType=I,e.lanes=s,e;case U:return sn(a.children,n,s,t);case H:o=8,n|=24;break;case R:return e=Yt(12,a,t,n|2),e.elementType=R,e.lanes=s,e;case ce:return e=Yt(13,a,t,n),e.elementType=ce,e.lanes=s,e;case G:return e=Yt(19,a,t,n),e.elementType=G,e.lanes=s,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case oe:o=10;break e;case ee:o=9;break e;case $:o=11;break e;case B:o=14;break e;case J:o=16,l=null;break e}o=29,a=Error(d(130,e===null?"null":typeof e,"")),l=null}return t=Yt(o,a,t,n),t.elementType=e,t.type=l,t.lanes=s,t}function sn(e,t,a,l){return e=Yt(7,e,l,t),e.lanes=a,e}function ac(e,t,a){return e=Yt(6,e,null,t),e.lanes=a,e}function Xu(e){var t=Yt(18,null,null,0);return t.stateNode=e,t}function lc(e,t,a){return t=Yt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Iu=new WeakMap;function aa(e,t){if(typeof e=="object"&&e!==null){var a=Iu.get(e);return a!==void 0?a:(t={value:e,source:t,stack:St(t)},Iu.set(e,t),t)}return{value:e,source:t,stack:St(t)}}var kn=[],Tn=0,Oi=null,Es=0,la=[],na=0,yl=null,Oa=1,za="";function Ja(e,t){kn[Tn++]=Es,kn[Tn++]=Oi,Oi=e,Es=t}function Zu(e,t,a){la[na++]=Oa,la[na++]=za,la[na++]=yl,yl=e;var l=Oa;e=za;var n=32-gt(l)-1;l&=~(1<<n),a+=1;var s=32-gt(t)+n;if(30<s){var o=n-n%5;s=(l&(1<<o)-1).toString(32),l>>=o,n-=o,Oa=1<<32-gt(t)+n|a<<n|l,za=s+e}else Oa=1<<s|a<<n|l,za=e}function nc(e){e.return!==null&&(Ja(e,1),Zu(e,1,0))}function sc(e){for(;e===Oi;)Oi=kn[--Tn],kn[Tn]=null,Es=kn[--Tn],kn[Tn]=null;for(;e===yl;)yl=la[--na],la[na]=null,za=la[--na],la[na]=null,Oa=la[--na],la[na]=null}function $u(e,t){la[na++]=Oa,la[na++]=za,la[na++]=yl,Oa=t.id,za=t.overflow,yl=e}var pt=null,Ye=null,Ee=!1,Sl=null,sa=!1,ic=Error(d(519));function Al(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Cs(aa(t,e)),ic}function Fu(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[We]=e,t[ct]=l,a){case"dialog":Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":case"embed":Ae("load",t);break;case"video":case"audio":for(a=0;a<Zs.length;a++)Ae(Zs[a],t);break;case"source":Ae("error",t);break;case"img":case"image":case"link":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"input":Ae("invalid",t),M(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Ae("invalid",t);break;case"textarea":Ae("invalid",t),Me(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||ph(t.textContent,a)?(l.popover!=null&&(Ae("beforetoggle",t),Ae("toggle",t)),l.onScroll!=null&&Ae("scroll",t),l.onScrollEnd!=null&&Ae("scrollend",t),l.onClick!=null&&(t.onclick=Dt),t=!0):t=!1,t||Al(e,!0)}function Wu(e){for(pt=e.return;pt;)switch(pt.tag){case 5:case 31:case 13:sa=!1;return;case 27:case 3:sa=!0;return;default:pt=pt.return}}function _n(e){if(e!==pt)return!1;if(!Ee)return Wu(e),Ee=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Nr(e.type,e.memoizedProps)),a=!a),a&&Ye&&Al(e),Wu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Ye=jh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Ye=jh(e)}else t===27?(t=Ye,Ml(e.type)?(e=Br,Br=null,Ye=e):Ye=t):Ye=pt?oa(e.stateNode.nextSibling):null;return!0}function on(){Ye=pt=null,Ee=!1}function oc(){var e=Sl;return e!==null&&(Rt===null?Rt=e:Rt.push.apply(Rt,e),Sl=null),e}function Cs(e){Sl===null?Sl=[e]:Sl.push(e)}var cc=me(null),cn=null,Va=null;function wl(e,t,a){ue(cc,t._currentValue),t._currentValue=a}function Xa(e){e._currentValue=cc.current,fe(cc)}function rc(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function uc(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var s=n.dependencies;if(s!==null){var o=n.child;s=s.firstContext;e:for(;s!==null;){var u=s;s=n;for(var g=0;g<t.length;g++)if(u.context===t[g]){s.lanes|=a,u=s.alternate,u!==null&&(u.lanes|=a),rc(s.return,a,e),l||(o=null);break e}s=u.next}}else if(n.tag===18){if(o=n.return,o===null)throw Error(d(341));o.lanes|=a,s=o.alternate,s!==null&&(s.lanes|=a),rc(o,a,e),o=null}else o=n.child;if(o!==null)o.return=n;else for(o=n;o!==null;){if(o===e){o=null;break}if(n=o.sibling,n!==null){n.return=o.return,o=n;break}o=o.return}n=o}}function Mn(e,t,a,l){e=null;for(var n=t,s=!1;n!==null;){if(!s){if((n.flags&524288)!==0)s=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var o=n.alternate;if(o===null)throw Error(d(387));if(o=o.memoizedProps,o!==null){var u=n.type;Kt(n.pendingProps.value,o.value)||(e!==null?e.push(u):e=[u])}}else if(n===q.current){if(o=n.alternate,o===null)throw Error(d(387));o.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(ti):e=[ti])}n=n.return}e!==null&&uc(t,e,a,l),t.flags|=262144}function zi(e){for(e=e.firstContext;e!==null;){if(!Kt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function rn(e){cn=e,Va=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function bt(e){return ed(cn,e)}function Pi(e,t){return cn===null&&rn(e),ed(e,t)}function ed(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Va===null){if(e===null)throw Error(d(308));Va=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Va=Va.next=t;return a}var Bm=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Om=c.unstable_scheduleCallback,zm=c.unstable_NormalPriority,lt={$$typeof:oe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function dc(){return{controller:new Bm,data:new Map,refCount:0}}function Bs(e){e.refCount--,e.refCount===0&&Om(zm,function(){e.controller.abort()})}var Os=null,fc=0,Hn=0,Rn=null;function Pm(e,t){if(Os===null){var a=Os=[];fc=0,Hn=gr(),Rn={status:"pending",value:void 0,then:function(l){a.push(l)}}}return fc++,t.then(td,td),t}function td(){if(--fc===0&&Os!==null){Rn!==null&&(Rn.status="fulfilled");var e=Os;Os=null,Hn=0,Rn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function km(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var ad=C.S;C.S=function(e,t){Lf=Pe(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Pm(e,t),ad!==null&&ad(e,t)};var un=me(null);function hc(){var e=un.current;return e!==null?e:qe.pooledCache}function ki(e,t){t===null?ue(un,un.current):ue(un,t.pool)}function ld(){var e=hc();return e===null?null:{parent:lt._currentValue,pool:e}}var Gn=Error(d(460)),mc=Error(d(474)),Ti=Error(d(542)),_i={then:function(){}};function nd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function sd(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Dt,Dt),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,od(e),e;default:if(typeof t.status=="string")t.then(Dt,Dt);else{if(e=qe,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,od(e),e}throw fn=t,Gn}}function dn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(fn=a,Gn):a}}var fn=null;function id(){if(fn===null)throw Error(d(459));var e=fn;return fn=null,e}function od(e){if(e===Gn||e===Ti)throw Error(d(483))}var Ln=null,zs=0;function Mi(e){var t=zs;return zs+=1,Ln===null&&(Ln=[]),sd(Ln,e,t)}function Ps(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Hi(e,t){throw t.$$typeof===S?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function cd(e){function t(v,p){if(e){var A=v.deletions;A===null?(v.deletions=[p],v.flags|=16):A.push(p)}}function a(v,p){if(!e)return null;for(;p!==null;)t(v,p),p=p.sibling;return null}function l(v){for(var p=new Map;v!==null;)v.key!==null?p.set(v.key,v):p.set(v.index,v),v=v.sibling;return p}function n(v,p){return v=Qa(v,p),v.index=0,v.sibling=null,v}function s(v,p,A){return v.index=A,e?(A=v.alternate,A!==null?(A=A.index,A<p?(v.flags|=67108866,p):A):(v.flags|=67108866,p)):(v.flags|=1048576,p)}function o(v){return e&&v.alternate===null&&(v.flags|=67108866),v}function u(v,p,A,P){return p===null||p.tag!==6?(p=ac(A,v.mode,P),p.return=v,p):(p=n(p,A),p.return=v,p)}function g(v,p,A,P){var ie=A.type;return ie===U?O(v,p,A.props.children,P,A.key):p!==null&&(p.elementType===ie||typeof ie=="object"&&ie!==null&&ie.$$typeof===J&&dn(ie)===p.type)?(p=n(p,A.props),Ps(p,A),p.return=v,p):(p=Bi(A.type,A.key,A.props,null,v.mode,P),Ps(p,A),p.return=v,p)}function w(v,p,A,P){return p===null||p.tag!==4||p.stateNode.containerInfo!==A.containerInfo||p.stateNode.implementation!==A.implementation?(p=lc(A,v.mode,P),p.return=v,p):(p=n(p,A.children||[]),p.return=v,p)}function O(v,p,A,P,ie){return p===null||p.tag!==7?(p=sn(A,v.mode,P,ie),p.return=v,p):(p=n(p,A),p.return=v,p)}function T(v,p,A){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=ac(""+p,v.mode,A),p.return=v,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case D:return A=Bi(p.type,p.key,p.props,null,v.mode,A),Ps(A,p),A.return=v,A;case Q:return p=lc(p,v.mode,A),p.return=v,p;case J:return p=dn(p),T(v,p,A)}if(Ce(p)||be(p))return p=sn(p,v.mode,A,null),p.return=v,p;if(typeof p.then=="function")return T(v,Mi(p),A);if(p.$$typeof===oe)return T(v,Pi(v,p),A);Hi(v,p)}return null}function N(v,p,A,P){var ie=p!==null?p.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return ie!==null?null:u(v,p,""+A,P);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case D:return A.key===ie?g(v,p,A,P):null;case Q:return A.key===ie?w(v,p,A,P):null;case J:return A=dn(A),N(v,p,A,P)}if(Ce(A)||be(A))return ie!==null?null:O(v,p,A,P,null);if(typeof A.then=="function")return N(v,p,Mi(A),P);if(A.$$typeof===oe)return N(v,p,Pi(v,A),P);Hi(v,A)}return null}function E(v,p,A,P,ie){if(typeof P=="string"&&P!==""||typeof P=="number"||typeof P=="bigint")return v=v.get(A)||null,u(p,v,""+P,ie);if(typeof P=="object"&&P!==null){switch(P.$$typeof){case D:return v=v.get(P.key===null?A:P.key)||null,g(p,v,P,ie);case Q:return v=v.get(P.key===null?A:P.key)||null,w(p,v,P,ie);case J:return P=dn(P),E(v,p,A,P,ie)}if(Ce(P)||be(P))return v=v.get(A)||null,O(p,v,P,ie,null);if(typeof P.then=="function")return E(v,p,A,Mi(P),ie);if(P.$$typeof===oe)return E(v,p,A,Pi(p,P),ie);Hi(p,P)}return null}function W(v,p,A,P){for(var ie=null,Be=null,ae=p,xe=p=0,Ne=null;ae!==null&&xe<A.length;xe++){ae.index>xe?(Ne=ae,ae=null):Ne=ae.sibling;var Oe=N(v,ae,A[xe],P);if(Oe===null){ae===null&&(ae=Ne);break}e&&ae&&Oe.alternate===null&&t(v,ae),p=s(Oe,p,xe),Be===null?ie=Oe:Be.sibling=Oe,Be=Oe,ae=Ne}if(xe===A.length)return a(v,ae),Ee&&Ja(v,xe),ie;if(ae===null){for(;xe<A.length;xe++)ae=T(v,A[xe],P),ae!==null&&(p=s(ae,p,xe),Be===null?ie=ae:Be.sibling=ae,Be=ae);return Ee&&Ja(v,xe),ie}for(ae=l(ae);xe<A.length;xe++)Ne=E(ae,v,xe,A[xe],P),Ne!==null&&(e&&Ne.alternate!==null&&ae.delete(Ne.key===null?xe:Ne.key),p=s(Ne,p,xe),Be===null?ie=Ne:Be.sibling=Ne,Be=Ne);return e&&ae.forEach(function(Ul){return t(v,Ul)}),Ee&&Ja(v,xe),ie}function de(v,p,A,P){if(A==null)throw Error(d(151));for(var ie=null,Be=null,ae=p,xe=p=0,Ne=null,Oe=A.next();ae!==null&&!Oe.done;xe++,Oe=A.next()){ae.index>xe?(Ne=ae,ae=null):Ne=ae.sibling;var Ul=N(v,ae,Oe.value,P);if(Ul===null){ae===null&&(ae=Ne);break}e&&ae&&Ul.alternate===null&&t(v,ae),p=s(Ul,p,xe),Be===null?ie=Ul:Be.sibling=Ul,Be=Ul,ae=Ne}if(Oe.done)return a(v,ae),Ee&&Ja(v,xe),ie;if(ae===null){for(;!Oe.done;xe++,Oe=A.next())Oe=T(v,Oe.value,P),Oe!==null&&(p=s(Oe,p,xe),Be===null?ie=Oe:Be.sibling=Oe,Be=Oe);return Ee&&Ja(v,xe),ie}for(ae=l(ae);!Oe.done;xe++,Oe=A.next())Oe=E(ae,v,xe,Oe.value,P),Oe!==null&&(e&&Oe.alternate!==null&&ae.delete(Oe.key===null?xe:Oe.key),p=s(Oe,p,xe),Be===null?ie=Oe:Be.sibling=Oe,Be=Oe);return e&&ae.forEach(function(Y1){return t(v,Y1)}),Ee&&Ja(v,xe),ie}function Ge(v,p,A,P){if(typeof A=="object"&&A!==null&&A.type===U&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case D:e:{for(var ie=A.key;p!==null;){if(p.key===ie){if(ie=A.type,ie===U){if(p.tag===7){a(v,p.sibling),P=n(p,A.props.children),P.return=v,v=P;break e}}else if(p.elementType===ie||typeof ie=="object"&&ie!==null&&ie.$$typeof===J&&dn(ie)===p.type){a(v,p.sibling),P=n(p,A.props),Ps(P,A),P.return=v,v=P;break e}a(v,p);break}else t(v,p);p=p.sibling}A.type===U?(P=sn(A.props.children,v.mode,P,A.key),P.return=v,v=P):(P=Bi(A.type,A.key,A.props,null,v.mode,P),Ps(P,A),P.return=v,v=P)}return o(v);case Q:e:{for(ie=A.key;p!==null;){if(p.key===ie)if(p.tag===4&&p.stateNode.containerInfo===A.containerInfo&&p.stateNode.implementation===A.implementation){a(v,p.sibling),P=n(p,A.children||[]),P.return=v,v=P;break e}else{a(v,p);break}else t(v,p);p=p.sibling}P=lc(A,v.mode,P),P.return=v,v=P}return o(v);case J:return A=dn(A),Ge(v,p,A,P)}if(Ce(A))return W(v,p,A,P);if(be(A)){if(ie=be(A),typeof ie!="function")throw Error(d(150));return A=ie.call(A),de(v,p,A,P)}if(typeof A.then=="function")return Ge(v,p,Mi(A),P);if(A.$$typeof===oe)return Ge(v,p,Pi(v,A),P);Hi(v,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,p!==null&&p.tag===6?(a(v,p.sibling),P=n(p,A),P.return=v,v=P):(a(v,p),P=ac(A,v.mode,P),P.return=v,v=P),o(v)):a(v,p)}return function(v,p,A,P){try{zs=0;var ie=Ge(v,p,A,P);return Ln=null,ie}catch(ae){if(ae===Gn||ae===Ti)throw ae;var Be=Yt(29,ae,null,v.mode);return Be.lanes=P,Be.return=v,Be}finally{}}}var hn=cd(!0),rd=cd(!1),Nl=!1;function gc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function jl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Dl(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(ke&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=Ci(e),Ju(e,null,a),t}return Ei(e,l,t,a),Ci(e)}function ks(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Il(e,a)}}function bc(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var o={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?n=s=o:s=s.next=o,a=a.next}while(a!==null);s===null?n=s=t:s=s.next=t}else n=s=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:s,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var vc=!1;function Ts(){if(vc){var e=Rn;if(e!==null)throw e}}function _s(e,t,a,l){vc=!1;var n=e.updateQueue;Nl=!1;var s=n.firstBaseUpdate,o=n.lastBaseUpdate,u=n.shared.pending;if(u!==null){n.shared.pending=null;var g=u,w=g.next;g.next=null,o===null?s=w:o.next=w,o=g;var O=e.alternate;O!==null&&(O=O.updateQueue,u=O.lastBaseUpdate,u!==o&&(u===null?O.firstBaseUpdate=w:u.next=w,O.lastBaseUpdate=g))}if(s!==null){var T=n.baseState;o=0,O=w=g=null,u=s;do{var N=u.lane&-536870913,E=N!==u.lane;if(E?(we&N)===N:(l&N)===N){N!==0&&N===Hn&&(vc=!0),O!==null&&(O=O.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var W=e,de=u;N=t;var Ge=a;switch(de.tag){case 1:if(W=de.payload,typeof W=="function"){T=W.call(Ge,T,N);break e}T=W;break e;case 3:W.flags=W.flags&-65537|128;case 0:if(W=de.payload,N=typeof W=="function"?W.call(Ge,T,N):W,N==null)break e;T=b({},T,N);break e;case 2:Nl=!0}}N=u.callback,N!==null&&(e.flags|=64,E&&(e.flags|=8192),E=n.callbacks,E===null?n.callbacks=[N]:E.push(N))}else E={lane:N,tag:u.tag,payload:u.payload,callback:u.callback,next:null},O===null?(w=O=E,g=T):O=O.next=E,o|=N;if(u=u.next,u===null){if(u=n.shared.pending,u===null)break;E=u,u=E.next,E.next=null,n.lastBaseUpdate=E,n.shared.pending=null}}while(!0);O===null&&(g=T),n.baseState=g,n.firstBaseUpdate=w,n.lastBaseUpdate=O,s===null&&(n.shared.lanes=0),zl|=o,e.lanes=o,e.memoizedState=T}}function ud(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function dd(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)ud(a[e],t)}var Un=me(null),Ri=me(0);function fd(e,t){e=ll,ue(Ri,e),ue(Un,t),ll=e|t.baseLanes}function xc(){ue(Ri,ll),ue(Un,Un.current)}function yc(){ll=Ri.current,fe(Un),fe(Ri)}var Qt=me(null),ia=null;function El(e){var t=e.alternate;ue(et,et.current&1),ue(Qt,e),ia===null&&(t===null||Un.current!==null||t.memoizedState!==null)&&(ia=e)}function Sc(e){ue(et,et.current),ue(Qt,e),ia===null&&(ia=e)}function hd(e){e.tag===22?(ue(et,et.current),ue(Qt,e),ia===null&&(ia=e)):Cl()}function Cl(){ue(et,et.current),ue(Qt,Qt.current)}function Jt(e){fe(Qt),ia===e&&(ia=null),fe(et)}var et=me(0);function Gi(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Er(a)||Cr(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ia=0,ve=null,He=null,nt=null,Li=!1,qn=!1,mn=!1,Ui=0,Ms=0,Kn=null,Tm=0;function Ze(){throw Error(d(321))}function Ac(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Kt(e[a],t[a]))return!1;return!0}function wc(e,t,a,l,n,s){return Ia=s,ve=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,C.H=e===null||e.memoizedState===null?Zd:Rc,mn=!1,s=a(l,n),mn=!1,qn&&(s=gd(t,a,l,n)),md(e),s}function md(e){C.H=Gs;var t=He!==null&&He.next!==null;if(Ia=0,nt=He=ve=null,Li=!1,Ms=0,Kn=null,t)throw Error(d(300));e===null||st||(e=e.dependencies,e!==null&&zi(e)&&(st=!0))}function gd(e,t,a,l){ve=e;var n=0;do{if(qn&&(Kn=null),Ms=0,qn=!1,25<=n)throw Error(d(301));if(n+=1,nt=He=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}C.H=$d,s=t(a,l)}while(qn);return s}function _m(){var e=C.H,t=e.useState()[0];return t=typeof t.then=="function"?Hs(t):t,e=e.useState()[0],(He!==null?He.memoizedState:null)!==e&&(ve.flags|=1024),t}function Nc(){var e=Ui!==0;return Ui=0,e}function jc(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Dc(e){if(Li){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Li=!1}Ia=0,nt=He=ve=null,qn=!1,Ms=Ui=0,Kn=null}function Et(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nt===null?ve.memoizedState=nt=e:nt=nt.next=e,nt}function tt(){if(He===null){var e=ve.alternate;e=e!==null?e.memoizedState:null}else e=He.next;var t=nt===null?ve.memoizedState:nt.next;if(t!==null)nt=t,He=e;else{if(e===null)throw ve.alternate===null?Error(d(467)):Error(d(310));He=e,e={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},nt===null?ve.memoizedState=nt=e:nt=nt.next=e}return nt}function qi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Hs(e){var t=Ms;return Ms+=1,Kn===null&&(Kn=[]),e=sd(Kn,e,t),t=ve,(nt===null?t.memoizedState:nt.next)===null&&(t=t.alternate,C.H=t===null||t.memoizedState===null?Zd:Rc),e}function Ki(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Hs(e);if(e.$$typeof===oe)return bt(e)}throw Error(d(438,String(e)))}function Ec(e){var t=null,a=ve.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ve.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=qi(),ve.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=V;return t.index++,a}function Za(e,t){return typeof t=="function"?t(e):t}function Yi(e){var t=tt();return Cc(t,He,e)}function Cc(e,t,a){var l=e.queue;if(l===null)throw Error(d(311));l.lastRenderedReducer=a;var n=e.baseQueue,s=l.pending;if(s!==null){if(n!==null){var o=n.next;n.next=s.next,s.next=o}t.baseQueue=n=s,l.pending=null}if(s=e.baseState,n===null)e.memoizedState=s;else{t=n.next;var u=o=null,g=null,w=t,O=!1;do{var T=w.lane&-536870913;if(T!==w.lane?(we&T)===T:(Ia&T)===T){var N=w.revertLane;if(N===0)g!==null&&(g=g.next={lane:0,revertLane:0,gesture:null,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),T===Hn&&(O=!0);else if((Ia&N)===N){w=w.next,N===Hn&&(O=!0);continue}else T={lane:0,revertLane:w.revertLane,gesture:null,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null},g===null?(u=g=T,o=s):g=g.next=T,ve.lanes|=N,zl|=N;T=w.action,mn&&a(s,T),s=w.hasEagerState?w.eagerState:a(s,T)}else N={lane:T,revertLane:w.revertLane,gesture:w.gesture,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null},g===null?(u=g=N,o=s):g=g.next=N,ve.lanes|=T,zl|=T;w=w.next}while(w!==null&&w!==t);if(g===null?o=s:g.next=u,!Kt(s,e.memoizedState)&&(st=!0,O&&(a=Rn,a!==null)))throw a;e.memoizedState=s,e.baseState=o,e.baseQueue=g,l.lastRenderedState=s}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Bc(e){var t=tt(),a=t.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,s=t.memoizedState;if(n!==null){a.pending=null;var o=n=n.next;do s=e(s,o.action),o=o.next;while(o!==n);Kt(s,t.memoizedState)||(st=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),a.lastRenderedState=s}return[s,l]}function pd(e,t,a){var l=ve,n=tt(),s=Ee;if(s){if(a===void 0)throw Error(d(407));a=a()}else a=t();var o=!Kt((He||n).memoizedState,a);if(o&&(n.memoizedState=a,st=!0),n=n.queue,Pc(xd.bind(null,l,n,e),[e]),n.getSnapshot!==t||o||nt!==null&&nt.memoizedState.tag&1){if(l.flags|=2048,Yn(9,{destroy:void 0},vd.bind(null,l,n,a,t),null),qe===null)throw Error(d(349));s||(Ia&127)!==0||bd(l,t,a)}return a}function bd(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ve.updateQueue,t===null?(t=qi(),ve.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function vd(e,t,a,l){t.value=a,t.getSnapshot=l,yd(t)&&Sd(e)}function xd(e,t,a){return a(function(){yd(t)&&Sd(e)})}function yd(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Kt(e,a)}catch{return!0}}function Sd(e){var t=nn(e,2);t!==null&&Gt(t,e,2)}function Oc(e){var t=Et();if(typeof e=="function"){var a=e;if(e=a(),mn){Lt(!0);try{a()}finally{Lt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:e},t}function Ad(e,t,a,l){return e.baseState=a,Cc(e,He,typeof l=="function"?l:Za)}function Mm(e,t,a,l,n){if(Vi(e))throw Error(d(485));if(e=t.action,e!==null){var s={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){s.listeners.push(o)}};C.T!==null?a(!0):s.isTransition=!1,l(s),a=t.pending,a===null?(s.next=t.pending=s,wd(t,s)):(s.next=a.next,t.pending=a.next=s)}}function wd(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var s=C.T,o={};C.T=o;try{var u=a(n,l),g=C.S;g!==null&&g(o,u),Nd(e,t,u)}catch(w){zc(e,t,w)}finally{s!==null&&o.types!==null&&(s.types=o.types),C.T=s}}else try{s=a(n,l),Nd(e,t,s)}catch(w){zc(e,t,w)}}function Nd(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){jd(e,t,l)},function(l){return zc(e,t,l)}):jd(e,t,a)}function jd(e,t,a){t.status="fulfilled",t.value=a,Dd(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,wd(e,a)))}function zc(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,Dd(t),t=t.next;while(t!==l)}e.action=null}function Dd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ed(e,t){return t}function Cd(e,t){if(Ee){var a=qe.formState;if(a!==null){e:{var l=ve;if(Ee){if(Ye){t:{for(var n=Ye,s=sa;n.nodeType!==8;){if(!s){n=null;break t}if(n=oa(n.nextSibling),n===null){n=null;break t}}s=n.data,n=s==="F!"||s==="F"?n:null}if(n){Ye=oa(n.nextSibling),l=n.data==="F!";break e}}Al(l)}l=!1}l&&(t=a[0])}}return a=Et(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ed,lastRenderedState:t},a.queue=l,a=Vd.bind(null,ve,l),l.dispatch=a,l=Oc(!1),s=Hc.bind(null,ve,!1,l.queue),l=Et(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=Mm.bind(null,ve,n,s,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function Bd(e){var t=tt();return Od(t,He,e)}function Od(e,t,a){if(t=Cc(e,t,Ed)[0],e=Yi(Za)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=Hs(t)}catch(o){throw o===Gn?Ti:o}else l=t;t=tt();var n=t.queue,s=n.dispatch;return a!==t.memoizedState&&(ve.flags|=2048,Yn(9,{destroy:void 0},Hm.bind(null,n,a),null)),[l,s,e]}function Hm(e,t){e.action=t}function zd(e){var t=tt(),a=He;if(a!==null)return Od(t,a,e);tt(),t=t.memoizedState,a=tt();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function Yn(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ve.updateQueue,t===null&&(t=qi(),ve.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Pd(){return tt().memoizedState}function Qi(e,t,a,l){var n=Et();ve.flags|=e,n.memoizedState=Yn(1|t,{destroy:void 0},a,l===void 0?null:l)}function Ji(e,t,a,l){var n=tt();l=l===void 0?null:l;var s=n.memoizedState.inst;He!==null&&l!==null&&Ac(l,He.memoizedState.deps)?n.memoizedState=Yn(t,s,a,l):(ve.flags|=e,n.memoizedState=Yn(1|t,s,a,l))}function kd(e,t){Qi(8390656,8,e,t)}function Pc(e,t){Ji(2048,8,e,t)}function Rm(e){ve.flags|=4;var t=ve.updateQueue;if(t===null)t=qi(),ve.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Td(e){var t=tt().memoizedState;return Rm({ref:t,nextImpl:e}),function(){if((ke&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function _d(e,t){return Ji(4,2,e,t)}function Md(e,t){return Ji(4,4,e,t)}function Hd(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Rd(e,t,a){a=a!=null?a.concat([e]):null,Ji(4,4,Hd.bind(null,t,e),a)}function kc(){}function Gd(e,t){var a=tt();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Ac(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function Ld(e,t){var a=tt();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Ac(t,l[1]))return l[0];if(l=e(),mn){Lt(!0);try{e()}finally{Lt(!1)}}return a.memoizedState=[l,t],l}function Tc(e,t,a){return a===void 0||(Ia&1073741824)!==0&&(we&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=qf(),ve.lanes|=e,zl|=e,a)}function Ud(e,t,a,l){return Kt(a,t)?a:Un.current!==null?(e=Tc(e,a,l),Kt(e,t)||(st=!0),e):(Ia&42)===0||(Ia&1073741824)!==0&&(we&261930)===0?(st=!0,e.memoizedState=a):(e=qf(),ve.lanes|=e,zl|=e,t)}function qd(e,t,a,l,n){var s=X.p;X.p=s!==0&&8>s?s:8;var o=C.T,u={};C.T=u,Hc(e,!1,t,a);try{var g=n(),w=C.S;if(w!==null&&w(u,g),g!==null&&typeof g=="object"&&typeof g.then=="function"){var O=km(g,l);Rs(e,t,O,It(e))}else Rs(e,t,l,It(e))}catch(T){Rs(e,t,{then:function(){},status:"rejected",reason:T},It())}finally{X.p=s,o!==null&&u.types!==null&&(o.types=u.types),C.T=o}}function Gm(){}function _c(e,t,a,l){if(e.tag!==5)throw Error(d(476));var n=Kd(e).queue;qd(e,n,t,ne,a===null?Gm:function(){return Yd(e),a(l)})}function Kd(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ne,baseState:ne,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:ne},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Yd(e){var t=Kd(e);t.next===null&&(t=e.alternate.memoizedState),Rs(e,t.next.queue,{},It())}function Mc(){return bt(ti)}function Qd(){return tt().memoizedState}function Jd(){return tt().memoizedState}function Lm(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=It();e=jl(a);var l=Dl(t,e,a);l!==null&&(Gt(l,t,a),ks(l,t,a)),t={cache:dc()},e.payload=t;return}t=t.return}}function Um(e,t,a){var l=It();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Vi(e)?Xd(t,a):(a=ec(e,t,a,l),a!==null&&(Gt(a,e,l),Id(a,t,l)))}function Vd(e,t,a){var l=It();Rs(e,t,a,l)}function Rs(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Vi(e))Xd(t,n);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var o=t.lastRenderedState,u=s(o,a);if(n.hasEagerState=!0,n.eagerState=u,Kt(u,o))return Ei(e,t,n,0),qe===null&&Di(),!1}catch{}finally{}if(a=ec(e,t,n,l),a!==null)return Gt(a,e,l),Id(a,t,l),!0}return!1}function Hc(e,t,a,l){if(l={lane:2,revertLane:gr(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Vi(e)){if(t)throw Error(d(479))}else t=ec(e,a,l,2),t!==null&&Gt(t,e,2)}function Vi(e){var t=e.alternate;return e===ve||t!==null&&t===ve}function Xd(e,t){qn=Li=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Id(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Il(e,a)}}var Gs={readContext:bt,use:Ki,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useLayoutEffect:Ze,useInsertionEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useSyncExternalStore:Ze,useId:Ze,useHostTransitionStatus:Ze,useFormState:Ze,useActionState:Ze,useOptimistic:Ze,useMemoCache:Ze,useCacheRefresh:Ze};Gs.useEffectEvent=Ze;var Zd={readContext:bt,use:Ki,useCallback:function(e,t){return Et().memoizedState=[e,t===void 0?null:t],e},useContext:bt,useEffect:kd,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Qi(4194308,4,Hd.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Qi(4194308,4,e,t)},useInsertionEffect:function(e,t){Qi(4,2,e,t)},useMemo:function(e,t){var a=Et();t=t===void 0?null:t;var l=e();if(mn){Lt(!0);try{e()}finally{Lt(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=Et();if(a!==void 0){var n=a(t);if(mn){Lt(!0);try{a(t)}finally{Lt(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=Um.bind(null,ve,e),[l.memoizedState,e]},useRef:function(e){var t=Et();return e={current:e},t.memoizedState=e},useState:function(e){e=Oc(e);var t=e.queue,a=Vd.bind(null,ve,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:kc,useDeferredValue:function(e,t){var a=Et();return Tc(a,e,t)},useTransition:function(){var e=Oc(!1);return e=qd.bind(null,ve,e.queue,!0,!1),Et().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ve,n=Et();if(Ee){if(a===void 0)throw Error(d(407));a=a()}else{if(a=t(),qe===null)throw Error(d(349));(we&127)!==0||bd(l,t,a)}n.memoizedState=a;var s={value:a,getSnapshot:t};return n.queue=s,kd(xd.bind(null,l,s,e),[e]),l.flags|=2048,Yn(9,{destroy:void 0},vd.bind(null,l,s,a,t),null),a},useId:function(){var e=Et(),t=qe.identifierPrefix;if(Ee){var a=za,l=Oa;a=(l&~(1<<32-gt(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Ui++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Tm++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Mc,useFormState:Cd,useActionState:Cd,useOptimistic:function(e){var t=Et();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Hc.bind(null,ve,!0,a),a.dispatch=t,[e,t]},useMemoCache:Ec,useCacheRefresh:function(){return Et().memoizedState=Lm.bind(null,ve)},useEffectEvent:function(e){var t=Et(),a={impl:e};return t.memoizedState=a,function(){if((ke&2)!==0)throw Error(d(440));return a.impl.apply(void 0,arguments)}}},Rc={readContext:bt,use:Ki,useCallback:Gd,useContext:bt,useEffect:Pc,useImperativeHandle:Rd,useInsertionEffect:_d,useLayoutEffect:Md,useMemo:Ld,useReducer:Yi,useRef:Pd,useState:function(){return Yi(Za)},useDebugValue:kc,useDeferredValue:function(e,t){var a=tt();return Ud(a,He.memoizedState,e,t)},useTransition:function(){var e=Yi(Za)[0],t=tt().memoizedState;return[typeof e=="boolean"?e:Hs(e),t]},useSyncExternalStore:pd,useId:Qd,useHostTransitionStatus:Mc,useFormState:Bd,useActionState:Bd,useOptimistic:function(e,t){var a=tt();return Ad(a,He,e,t)},useMemoCache:Ec,useCacheRefresh:Jd};Rc.useEffectEvent=Td;var $d={readContext:bt,use:Ki,useCallback:Gd,useContext:bt,useEffect:Pc,useImperativeHandle:Rd,useInsertionEffect:_d,useLayoutEffect:Md,useMemo:Ld,useReducer:Bc,useRef:Pd,useState:function(){return Bc(Za)},useDebugValue:kc,useDeferredValue:function(e,t){var a=tt();return He===null?Tc(a,e,t):Ud(a,He.memoizedState,e,t)},useTransition:function(){var e=Bc(Za)[0],t=tt().memoizedState;return[typeof e=="boolean"?e:Hs(e),t]},useSyncExternalStore:pd,useId:Qd,useHostTransitionStatus:Mc,useFormState:zd,useActionState:zd,useOptimistic:function(e,t){var a=tt();return He!==null?Ad(a,He,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ec,useCacheRefresh:Jd};$d.useEffectEvent=Td;function Gc(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:b({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Lc={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=It(),n=jl(l);n.payload=t,a!=null&&(n.callback=a),t=Dl(e,n,l),t!==null&&(Gt(t,e,l),ks(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=It(),n=jl(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Dl(e,n,l),t!==null&&(Gt(t,e,l),ks(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=It(),l=jl(a);l.tag=2,t!=null&&(l.callback=t),t=Dl(e,l,a),t!==null&&(Gt(t,e,a),ks(t,e,a))}};function Fd(e,t,a,l,n,s,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,s,o):t.prototype&&t.prototype.isPureReactComponent?!js(a,l)||!js(n,s):!0}function Wd(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&Lc.enqueueReplaceState(t,t.state,null)}function gn(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=b({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function ef(e){ji(e)}function tf(e){console.error(e)}function af(e){ji(e)}function Xi(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function lf(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Uc(e,t,a){return a=jl(a),a.tag=3,a.payload={element:null},a.callback=function(){Xi(e,t)},a}function nf(e){return e=jl(e),e.tag=3,e}function sf(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var s=l.value;e.payload=function(){return n(s)},e.callback=function(){lf(t,a,l)}}var o=a.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){lf(t,a,l),typeof n!="function"&&(Pl===null?Pl=new Set([this]):Pl.add(this));var u=l.stack;this.componentDidCatch(l.value,{componentStack:u!==null?u:""})})}function qm(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&Mn(t,a,n,!0),a=Qt.current,a!==null){switch(a.tag){case 31:case 13:return ia===null?io():a.alternate===null&&$e===0&&($e=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===_i?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),fr(e,l,n)),!1;case 22:return a.flags|=65536,l===_i?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),fr(e,l,n)),!1}throw Error(d(435,a.tag))}return fr(e,l,n),io(),!1}if(Ee)return t=Qt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==ic&&(e=Error(d(422),{cause:l}),Cs(aa(e,a)))):(l!==ic&&(t=Error(d(423),{cause:l}),Cs(aa(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=aa(l,a),n=Uc(e.stateNode,l,n),bc(e,n),$e!==4&&($e=2)),!1;var s=Error(d(520),{cause:l});if(s=aa(s,a),Vs===null?Vs=[s]:Vs.push(s),$e!==4&&($e=2),t===null)return!0;l=aa(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=Uc(a.stateNode,l,e),bc(a,e),!1;case 1:if(t=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Pl===null||!Pl.has(s))))return a.flags|=65536,n&=-n,a.lanes|=n,n=nf(n),sf(n,e,a,l),bc(a,n),!1}a=a.return}while(a!==null);return!1}var qc=Error(d(461)),st=!1;function vt(e,t,a,l){t.child=e===null?rd(t,null,a,l):hn(t,e.child,a,l)}function of(e,t,a,l,n){a=a.render;var s=t.ref;if("ref"in l){var o={};for(var u in l)u!=="ref"&&(o[u]=l[u])}else o=l;return rn(t),l=wc(e,t,a,o,s,n),u=Nc(),e!==null&&!st?(jc(e,t,n),$a(e,t,n)):(Ee&&u&&nc(t),t.flags|=1,vt(e,t,l,n),t.child)}function cf(e,t,a,l,n){if(e===null){var s=a.type;return typeof s=="function"&&!tc(s)&&s.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=s,rf(e,t,s,l,n)):(e=Bi(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!Zc(e,n)){var o=s.memoizedProps;if(a=a.compare,a=a!==null?a:js,a(o,l)&&e.ref===t.ref)return $a(e,t,n)}return t.flags|=1,e=Qa(s,l),e.ref=t.ref,e.return=t,t.child=e}function rf(e,t,a,l,n){if(e!==null){var s=e.memoizedProps;if(js(s,l)&&e.ref===t.ref)if(st=!1,t.pendingProps=l=s,Zc(e,n))(e.flags&131072)!==0&&(st=!0);else return t.lanes=e.lanes,$a(e,t,n)}return Kc(e,t,a,l,n)}function uf(e,t,a,l){var n=l.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~s}else l=0,t.child=null;return df(e,t,s,a,l)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ki(t,s!==null?s.cachePool:null),s!==null?fd(t,s):xc(),hd(t);else return l=t.lanes=536870912,df(e,t,s!==null?s.baseLanes|a:a,a,l)}else s!==null?(ki(t,s.cachePool),fd(t,s),Cl(),t.memoizedState=null):(e!==null&&ki(t,null),xc(),Cl());return vt(e,t,n,a),t.child}function Ls(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function df(e,t,a,l,n){var s=hc();return s=s===null?null:{parent:lt._currentValue,pool:s},t.memoizedState={baseLanes:a,cachePool:s},e!==null&&ki(t,null),xc(),hd(t),e!==null&&Mn(e,t,l,!0),t.childLanes=n,null}function Ii(e,t){return t=$i({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function ff(e,t,a){return hn(t,e.child,null,a),e=Ii(t,t.pendingProps),e.flags|=2,Jt(t),t.memoizedState=null,e}function Km(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ee){if(l.mode==="hidden")return e=Ii(t,l),t.lanes=536870912,Ls(null,e);if(Sc(t),(e=Ye)?(e=Nh(e,sa),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:yl!==null?{id:Oa,overflow:za}:null,retryLane:536870912,hydrationErrors:null},a=Xu(e),a.return=t,t.child=a,pt=t,Ye=null)):e=null,e===null)throw Al(t);return t.lanes=536870912,null}return Ii(t,l)}var s=e.memoizedState;if(s!==null){var o=s.dehydrated;if(Sc(t),n)if(t.flags&256)t.flags&=-257,t=ff(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(st||Mn(e,t,a,!1),n=(a&e.childLanes)!==0,st||n){if(l=qe,l!==null&&(o=Zl(l,a),o!==0&&o!==s.retryLane))throw s.retryLane=o,nn(e,o),Gt(l,e,o),qc;io(),t=ff(e,t,a)}else e=s.treeContext,Ye=oa(o.nextSibling),pt=t,Ee=!0,Sl=null,sa=!1,e!==null&&$u(t,e),t=Ii(t,l),t.flags|=4096;return t}return e=Qa(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Zi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(d(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Kc(e,t,a,l,n){return rn(t),a=wc(e,t,a,l,void 0,n),l=Nc(),e!==null&&!st?(jc(e,t,n),$a(e,t,n)):(Ee&&l&&nc(t),t.flags|=1,vt(e,t,a,n),t.child)}function hf(e,t,a,l,n,s){return rn(t),t.updateQueue=null,a=gd(t,l,a,n),md(e),l=Nc(),e!==null&&!st?(jc(e,t,s),$a(e,t,s)):(Ee&&l&&nc(t),t.flags|=1,vt(e,t,a,s),t.child)}function mf(e,t,a,l,n){if(rn(t),t.stateNode===null){var s=Pn,o=a.contextType;typeof o=="object"&&o!==null&&(s=bt(o)),s=new a(l,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Lc,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=l,s.state=t.memoizedState,s.refs={},gc(t),o=a.contextType,s.context=typeof o=="object"&&o!==null?bt(o):Pn,s.state=t.memoizedState,o=a.getDerivedStateFromProps,typeof o=="function"&&(Gc(t,a,o,l),s.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(o=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),o!==s.state&&Lc.enqueueReplaceState(s,s.state,null),_s(t,l,s,n),Ts(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){s=t.stateNode;var u=t.memoizedProps,g=gn(a,u);s.props=g;var w=s.context,O=a.contextType;o=Pn,typeof O=="object"&&O!==null&&(o=bt(O));var T=a.getDerivedStateFromProps;O=typeof T=="function"||typeof s.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,O||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(u||w!==o)&&Wd(t,s,l,o),Nl=!1;var N=t.memoizedState;s.state=N,_s(t,l,s,n),Ts(),w=t.memoizedState,u||N!==w||Nl?(typeof T=="function"&&(Gc(t,a,T,l),w=t.memoizedState),(g=Nl||Fd(t,a,g,l,N,w,o))?(O||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=w),s.props=l,s.state=w,s.context=o,l=g):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{s=t.stateNode,pc(e,t),o=t.memoizedProps,O=gn(a,o),s.props=O,T=t.pendingProps,N=s.context,w=a.contextType,g=Pn,typeof w=="object"&&w!==null&&(g=bt(w)),u=a.getDerivedStateFromProps,(w=typeof u=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==T||N!==g)&&Wd(t,s,l,g),Nl=!1,N=t.memoizedState,s.state=N,_s(t,l,s,n),Ts();var E=t.memoizedState;o!==T||N!==E||Nl||e!==null&&e.dependencies!==null&&zi(e.dependencies)?(typeof u=="function"&&(Gc(t,a,u,l),E=t.memoizedState),(O=Nl||Fd(t,a,O,l,N,E,g)||e!==null&&e.dependencies!==null&&zi(e.dependencies))?(w||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(l,E,g),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(l,E,g)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=E),s.props=l,s.state=E,s.context=g,l=O):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),l=!1)}return s=l,Zi(e,t),l=(t.flags&128)!==0,s||l?(s=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&l?(t.child=hn(t,e.child,null,n),t.child=hn(t,null,a,n)):vt(e,t,a,n),t.memoizedState=s.state,e=t.child):e=$a(e,t,n),e}function gf(e,t,a,l){return on(),t.flags|=256,vt(e,t,a,l),t.child}var Yc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:ld()}}function Jc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Xt),e}function pf(e,t,a){var l=t.pendingProps,n=!1,s=(t.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(et.current&2)!==0),o&&(n=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ee){if(n?El(t):Cl(),(e=Ye)?(e=Nh(e,sa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:yl!==null?{id:Oa,overflow:za}:null,retryLane:536870912,hydrationErrors:null},a=Xu(e),a.return=t,t.child=a,pt=t,Ye=null)):e=null,e===null)throw Al(t);return Cr(e)?t.lanes=32:t.lanes=536870912,null}var u=l.children;return l=l.fallback,n?(Cl(),n=t.mode,u=$i({mode:"hidden",children:u},n),l=sn(l,n,a,null),u.return=t,l.return=t,u.sibling=l,t.child=u,l=t.child,l.memoizedState=Qc(a),l.childLanes=Jc(e,o,a),t.memoizedState=Yc,Ls(null,l)):(El(t),Vc(t,u))}var g=e.memoizedState;if(g!==null&&(u=g.dehydrated,u!==null)){if(s)t.flags&256?(El(t),t.flags&=-257,t=Xc(e,t,a)):t.memoizedState!==null?(Cl(),t.child=e.child,t.flags|=128,t=null):(Cl(),u=l.fallback,n=t.mode,l=$i({mode:"visible",children:l.children},n),u=sn(u,n,a,null),u.flags|=2,l.return=t,u.return=t,l.sibling=u,t.child=l,hn(t,e.child,null,a),l=t.child,l.memoizedState=Qc(a),l.childLanes=Jc(e,o,a),t.memoizedState=Yc,t=Ls(null,l));else if(El(t),Cr(u)){if(o=u.nextSibling&&u.nextSibling.dataset,o)var w=o.dgst;o=w,l=Error(d(419)),l.stack="",l.digest=o,Cs({value:l,source:null,stack:null}),t=Xc(e,t,a)}else if(st||Mn(e,t,a,!1),o=(a&e.childLanes)!==0,st||o){if(o=qe,o!==null&&(l=Zl(o,a),l!==0&&l!==g.retryLane))throw g.retryLane=l,nn(e,l),Gt(o,e,l),qc;Er(u)||io(),t=Xc(e,t,a)}else Er(u)?(t.flags|=192,t.child=e.child,t=null):(e=g.treeContext,Ye=oa(u.nextSibling),pt=t,Ee=!0,Sl=null,sa=!1,e!==null&&$u(t,e),t=Vc(t,l.children),t.flags|=4096);return t}return n?(Cl(),u=l.fallback,n=t.mode,g=e.child,w=g.sibling,l=Qa(g,{mode:"hidden",children:l.children}),l.subtreeFlags=g.subtreeFlags&65011712,w!==null?u=Qa(w,u):(u=sn(u,n,a,null),u.flags|=2),u.return=t,l.return=t,l.sibling=u,t.child=l,Ls(null,l),l=t.child,u=e.child.memoizedState,u===null?u=Qc(a):(n=u.cachePool,n!==null?(g=lt._currentValue,n=n.parent!==g?{parent:g,pool:g}:n):n=ld(),u={baseLanes:u.baseLanes|a,cachePool:n}),l.memoizedState=u,l.childLanes=Jc(e,o,a),t.memoizedState=Yc,Ls(e.child,l)):(El(t),a=e.child,e=a.sibling,a=Qa(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=a,t.memoizedState=null,a)}function Vc(e,t){return t=$i({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function $i(e,t){return e=Yt(22,e,null,t),e.lanes=0,e}function Xc(e,t,a){return hn(t,e.child,null,a),e=Vc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function bf(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),rc(e.return,t,a)}function Ic(e,t,a,l,n,s){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:s}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=l,o.tail=a,o.tailMode=n,o.treeForkCount=s)}function vf(e,t,a){var l=t.pendingProps,n=l.revealOrder,s=l.tail;l=l.children;var o=et.current,u=(o&2)!==0;if(u?(o=o&1|2,t.flags|=128):o&=1,ue(et,o),vt(e,t,l,a),l=Ee?Es:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&bf(e,a,t);else if(e.tag===19)bf(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"forwards":for(a=t.child,n=null;a!==null;)e=a.alternate,e!==null&&Gi(e)===null&&(n=a),a=a.sibling;a=n,a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),Ic(t,!1,n,a,s,l);break;case"backwards":case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Gi(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}Ic(t,!0,a,null,s,l);break;case"together":Ic(t,!1,null,null,void 0,l);break;default:t.memoizedState=null}return t.child}function $a(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),zl|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Mn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,a=Qa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Qa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Zc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&zi(e)))}function Ym(e,t,a){switch(t.tag){case 3:K(t,t.stateNode.containerInfo),wl(t,lt,e.memoizedState.cache),on();break;case 27:case 5:F(t);break;case 4:K(t,t.stateNode.containerInfo);break;case 10:wl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Sc(t),null;break;case 13:var l=t.memoizedState;if(l!==null)return l.dehydrated!==null?(El(t),t.flags|=128,null):(a&t.child.childLanes)!==0?pf(e,t,a):(El(t),e=$a(e,t,a),e!==null?e.sibling:null);El(t);break;case 19:var n=(e.flags&128)!==0;if(l=(a&t.childLanes)!==0,l||(Mn(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return vf(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),ue(et,et.current),l)break;return null;case 22:return t.lanes=0,uf(e,t,a,t.pendingProps);case 24:wl(t,lt,e.memoizedState.cache)}return $a(e,t,a)}function xf(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)st=!0;else{if(!Zc(e,a)&&(t.flags&128)===0)return st=!1,Ym(e,t,a);st=(e.flags&131072)!==0}else st=!1,Ee&&(t.flags&1048576)!==0&&Zu(t,Es,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=dn(t.elementType),t.type=e,typeof e=="function")tc(e)?(l=gn(e,l),t.tag=1,t=mf(null,t,e,l,a)):(t.tag=0,t=Kc(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===$){t.tag=11,t=of(null,t,e,l,a);break e}else if(n===B){t.tag=14,t=cf(null,t,e,l,a);break e}}throw t=Je(e)||e,Error(d(306,t,""))}}return t;case 0:return Kc(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=gn(l,t.pendingProps),mf(e,t,l,n,a);case 3:e:{if(K(t,t.stateNode.containerInfo),e===null)throw Error(d(387));l=t.pendingProps;var s=t.memoizedState;n=s.element,pc(e,t),_s(t,l,null,a);var o=t.memoizedState;if(l=o.cache,wl(t,lt,l),l!==s.cache&&uc(t,[lt],a,!0),Ts(),l=o.element,s.isDehydrated)if(s={element:l,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=gf(e,t,l,a);break e}else if(l!==n){n=aa(Error(d(424)),t),Cs(n),t=gf(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ye=oa(e.firstChild),pt=t,Ee=!0,Sl=null,sa=!0,a=rd(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(on(),l===n){t=$a(e,t,a);break e}vt(e,t,l,a)}t=t.child}return t;case 26:return Zi(e,t),e===null?(a=Oh(t.type,null,t.pendingProps,null))?t.memoizedState=a:Ee||(a=t.type,e=t.pendingProps,l=mo(mt.current).createElement(a),l[We]=t,l[ct]=e,xt(l,a,e),Ke(l),t.stateNode=l):t.memoizedState=Oh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return F(t),e===null&&Ee&&(l=t.stateNode=Eh(t.type,t.pendingProps,mt.current),pt=t,sa=!0,n=Ye,Ml(t.type)?(Br=n,Ye=oa(l.firstChild)):Ye=n),vt(e,t,t.pendingProps.children,a),Zi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ee&&((n=l=Ye)&&(l=y1(l,t.type,t.pendingProps,sa),l!==null?(t.stateNode=l,pt=t,Ye=oa(l.firstChild),sa=!1,n=!0):n=!1),n||Al(t)),F(t),n=t.type,s=t.pendingProps,o=e!==null?e.memoizedProps:null,l=s.children,Nr(n,s)?l=null:o!==null&&Nr(n,o)&&(t.flags|=32),t.memoizedState!==null&&(n=wc(e,t,_m,null,null,a),ti._currentValue=n),Zi(e,t),vt(e,t,l,a),t.child;case 6:return e===null&&Ee&&((e=a=Ye)&&(a=S1(a,t.pendingProps,sa),a!==null?(t.stateNode=a,pt=t,Ye=null,e=!0):e=!1),e||Al(t)),null;case 13:return pf(e,t,a);case 4:return K(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=hn(t,null,l,a):vt(e,t,l,a),t.child;case 11:return of(e,t,t.type,t.pendingProps,a);case 7:return vt(e,t,t.pendingProps,a),t.child;case 8:return vt(e,t,t.pendingProps.children,a),t.child;case 12:return vt(e,t,t.pendingProps.children,a),t.child;case 10:return l=t.pendingProps,wl(t,t.type,l.value),vt(e,t,l.children,a),t.child;case 9:return n=t.type._context,l=t.pendingProps.children,rn(t),n=bt(n),l=l(n),t.flags|=1,vt(e,t,l,a),t.child;case 14:return cf(e,t,t.type,t.pendingProps,a);case 15:return rf(e,t,t.type,t.pendingProps,a);case 19:return vf(e,t,a);case 31:return Km(e,t,a);case 22:return uf(e,t,a,t.pendingProps);case 24:return rn(t),l=bt(lt),e===null?(n=hc(),n===null&&(n=qe,s=dc(),n.pooledCache=s,s.refCount++,s!==null&&(n.pooledCacheLanes|=a),n=s),t.memoizedState={parent:l,cache:n},gc(t),wl(t,lt,n)):((e.lanes&a)!==0&&(pc(e,t),_s(t,null,null,a),Ts()),n=e.memoizedState,s=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),wl(t,lt,l)):(l=s.cache,wl(t,lt,l),l!==n.cache&&uc(t,[lt],a,!0))),vt(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function Fa(e){e.flags|=4}function $c(e,t,a,l,n){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(Jf())e.flags|=8192;else throw fn=_i,mc}else e.flags&=-16777217}function yf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!_h(t))if(Jf())e.flags|=8192;else throw fn=_i,mc}function Fi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?La():536870912,e.lanes|=t,Xn|=t)}function Us(e,t){if(!Ee)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&65011712,l|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function Qm(e,t,a){var l=t.pendingProps;switch(sc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(t),null;case 1:return Qe(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Xa(lt),Z(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(_n(t)?Fa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,oc())),Qe(t),null;case 26:var n=t.type,s=t.memoizedState;return e===null?(Fa(t),s!==null?(Qe(t),yf(t,s)):(Qe(t),$c(t,n,null,l,a))):s?s!==e.memoizedState?(Fa(t),Qe(t),yf(t,s)):(Qe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&Fa(t),Qe(t),$c(t,n,e,l,a)),null;case 27:if(ye(t),a=mt.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Fa(t);else{if(!l){if(t.stateNode===null)throw Error(d(166));return Qe(t),null}e=je.current,_n(t)?Fu(t):(e=Eh(n,l,a),t.stateNode=e,Fa(t))}return Qe(t),null;case 5:if(ye(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Fa(t);else{if(!l){if(t.stateNode===null)throw Error(d(166));return Qe(t),null}if(s=je.current,_n(t))Fu(t);else{var o=mo(mt.current);switch(s){case 1:s=o.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:s=o.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":s=o.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":s=o.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":s=o.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof l.is=="string"?o.createElement("select",{is:l.is}):o.createElement("select"),l.multiple?s.multiple=!0:l.size&&(s.size=l.size);break;default:s=typeof l.is=="string"?o.createElement(n,{is:l.is}):o.createElement(n)}}s[We]=t,s[ct]=l;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)s.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break e;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=s;e:switch(xt(s,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Fa(t)}}return Qe(t),$c(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&Fa(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(d(166));if(e=mt.current,_n(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=pt,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[We]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||ph(e.nodeValue,a)),e||Al(t,!0)}else e=mo(e).createTextNode(l),e[We]=t,t.stateNode=e}return Qe(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=_n(t),a!==null){if(e===null){if(!l)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[We]=t}else on(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Qe(t),e=!1}else a=oc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Jt(t),t):(Jt(t),null);if((t.flags&128)!==0)throw Error(d(558))}return Qe(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=_n(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(d(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(d(317));n[We]=t}else on(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Qe(t),n=!1}else n=oc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Jt(t),t):(Jt(t),null)}return Jt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),s=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(s=l.memoizedState.cachePool.pool),s!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Fi(t,t.updateQueue),Qe(t),null);case 4:return Z(),e===null&&xr(t.stateNode.containerInfo),Qe(t),null;case 10:return Xa(t.type),Qe(t),null;case 19:if(fe(et),l=t.memoizedState,l===null)return Qe(t),null;if(n=(t.flags&128)!==0,s=l.rendering,s===null)if(n)Us(l,!1);else{if($e!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Gi(e),s!==null){for(t.flags|=128,Us(l,!1),e=s.updateQueue,t.updateQueue=e,Fi(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Vu(a,e),a=a.sibling;return ue(et,et.current&1|2),Ee&&Ja(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&Pe()>lo&&(t.flags|=128,n=!0,Us(l,!1),t.lanes=4194304)}else{if(!n)if(e=Gi(s),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Fi(t,e),Us(l,!0),l.tail===null&&l.tailMode==="hidden"&&!s.alternate&&!Ee)return Qe(t),null}else 2*Pe()-l.renderingStartTime>lo&&a!==536870912&&(t.flags|=128,n=!0,Us(l,!1),t.lanes=4194304);l.isBackwards?(s.sibling=t.child,t.child=s):(e=l.last,e!==null?e.sibling=s:t.child=s,l.last=s)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Pe(),e.sibling=null,a=et.current,ue(et,n?a&1|2:a&1),Ee&&Ja(t,l.treeForkCount),e):(Qe(t),null);case 22:case 23:return Jt(t),yc(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(Qe(t),t.subtreeFlags&6&&(t.flags|=8192)):Qe(t),a=t.updateQueue,a!==null&&Fi(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&fe(un),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Xa(lt),Qe(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function Jm(e,t){switch(sc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Xa(lt),Z(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ye(t),null;case 31:if(t.memoizedState!==null){if(Jt(t),t.alternate===null)throw Error(d(340));on()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Jt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));on()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return fe(et),null;case 4:return Z(),null;case 10:return Xa(t.type),null;case 22:case 23:return Jt(t),yc(),e!==null&&fe(un),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Xa(lt),null;case 25:return null;default:return null}}function Sf(e,t){switch(sc(t),t.tag){case 3:Xa(lt),Z();break;case 26:case 27:case 5:ye(t);break;case 4:Z();break;case 31:t.memoizedState!==null&&Jt(t);break;case 13:Jt(t);break;case 19:fe(et);break;case 10:Xa(t.type);break;case 22:case 23:Jt(t),yc(),e!==null&&fe(un);break;case 24:Xa(lt)}}function qs(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var s=a.create,o=a.inst;l=s(),o.destroy=l}a=a.next}while(a!==n)}}catch(u){_e(t,t.return,u)}}function Bl(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var s=n.next;l=s;do{if((l.tag&e)===e){var o=l.inst,u=o.destroy;if(u!==void 0){o.destroy=void 0,n=t;var g=a,w=u;try{w()}catch(O){_e(n,g,O)}}}l=l.next}while(l!==s)}}catch(O){_e(t,t.return,O)}}function Af(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{dd(t,a)}catch(l){_e(e,e.return,l)}}}function wf(e,t,a){a.props=gn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){_e(e,t,l)}}function Ks(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(n){_e(e,t,n)}}function Pa(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){_e(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){_e(e,t,n)}else a.current=null}function Nf(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){_e(e,e.return,n)}}function Fc(e,t,a){try{var l=e.stateNode;m1(l,e.type,a,t),l[ct]=t}catch(n){_e(e,e.return,n)}}function jf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ml(e.type)||e.tag===4}function Wc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||jf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ml(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function er(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Dt));else if(l!==4&&(l===27&&Ml(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(er(e,t,a),e=e.sibling;e!==null;)er(e,t,a),e=e.sibling}function Wi(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(l!==4&&(l===27&&Ml(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Wi(e,t,a),e=e.sibling;e!==null;)Wi(e,t,a),e=e.sibling}function Df(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);xt(t,l,a),t[We]=e,t[ct]=a}catch(s){_e(e,e.return,s)}}var Wa=!1,it=!1,tr=!1,Ef=typeof WeakSet=="function"?WeakSet:Set,ht=null;function Vm(e,t){if(e=e.containerInfo,Ar=So,e=Ru(e),Xo(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var n=l.anchorOffset,s=l.focusNode;l=l.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var o=0,u=-1,g=-1,w=0,O=0,T=e,N=null;t:for(;;){for(var E;T!==a||n!==0&&T.nodeType!==3||(u=o+n),T!==s||l!==0&&T.nodeType!==3||(g=o+l),T.nodeType===3&&(o+=T.nodeValue.length),(E=T.firstChild)!==null;)N=T,T=E;for(;;){if(T===e)break t;if(N===a&&++w===n&&(u=o),N===s&&++O===l&&(g=o),(E=T.nextSibling)!==null)break;T=N,N=T.parentNode}T=E}a=u===-1||g===-1?null:{start:u,end:g}}else a=null}a=a||{start:0,end:0}}else a=null;for(wr={focusedElem:e,selectionRange:a},So=!1,ht=t;ht!==null;)if(t=ht,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ht=e;else for(;ht!==null;){switch(t=ht,s=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)n=e[a],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&s!==null){e=void 0,a=t,n=s.memoizedProps,s=s.memoizedState,l=a.stateNode;try{var W=gn(a.type,n);e=l.getSnapshotBeforeUpdate(W,s),l.__reactInternalSnapshotBeforeUpdate=e}catch(de){_e(a,a.return,de)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Dr(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Dr(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=t.sibling,e!==null){e.return=t.return,ht=e;break}ht=t.return}}function Cf(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:tl(e,a),l&4&&qs(5,a);break;case 1:if(tl(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(o){_e(a,a.return,o)}else{var n=gn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){_e(a,a.return,o)}}l&64&&Af(a),l&512&&Ks(a,a.return);break;case 3:if(tl(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{dd(e,t)}catch(o){_e(a,a.return,o)}}break;case 27:t===null&&l&4&&Df(a);case 26:case 5:tl(e,a),t===null&&l&4&&Nf(a),l&512&&Ks(a,a.return);break;case 12:tl(e,a);break;case 31:tl(e,a),l&4&&zf(e,a);break;case 13:tl(e,a),l&4&&Pf(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=a1.bind(null,a),A1(e,a))));break;case 22:if(l=a.memoizedState!==null||Wa,!l){t=t!==null&&t.memoizedState!==null||it,n=Wa;var s=it;Wa=l,(it=t)&&!s?al(e,a,(a.subtreeFlags&8772)!==0):tl(e,a),Wa=n,it=s}break;case 30:break;default:tl(e,a)}}function Bf(e){var t=e.alternate;t!==null&&(e.alternate=null,Bf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&gs(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ve=null,_t=!1;function el(e,t,a){for(a=a.child;a!==null;)Of(e,t,a),a=a.sibling}function Of(e,t,a){if(jt&&typeof jt.onCommitFiberUnmount=="function")try{jt.onCommitFiberUnmount(Ra,a)}catch{}switch(a.tag){case 26:it||Pa(a,t),el(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:it||Pa(a,t);var l=Ve,n=_t;Ml(a.type)&&(Ve=a.stateNode,_t=!1),el(e,t,a),Fs(a.stateNode),Ve=l,_t=n;break;case 5:it||Pa(a,t);case 6:if(l=Ve,n=_t,Ve=null,el(e,t,a),Ve=l,_t=n,Ve!==null)if(_t)try{(Ve.nodeType===9?Ve.body:Ve.nodeName==="HTML"?Ve.ownerDocument.body:Ve).removeChild(a.stateNode)}catch(s){_e(a,t,s)}else try{Ve.removeChild(a.stateNode)}catch(s){_e(a,t,s)}break;case 18:Ve!==null&&(_t?(e=Ve,Ah(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),as(e)):Ah(Ve,a.stateNode));break;case 4:l=Ve,n=_t,Ve=a.stateNode.containerInfo,_t=!0,el(e,t,a),Ve=l,_t=n;break;case 0:case 11:case 14:case 15:Bl(2,a,t),it||Bl(4,a,t),el(e,t,a);break;case 1:it||(Pa(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&wf(a,t,l)),el(e,t,a);break;case 21:el(e,t,a);break;case 22:it=(l=it)||a.memoizedState!==null,el(e,t,a),it=l;break;default:el(e,t,a)}}function zf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{as(e)}catch(a){_e(t,t.return,a)}}}function Pf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{as(e)}catch(a){_e(t,t.return,a)}}function Xm(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ef),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ef),t;default:throw Error(d(435,e.tag))}}function eo(e,t){var a=Xm(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=l1.bind(null,e,l);l.then(n,n)}})}function Mt(e,t){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l],s=e,o=t,u=o;e:for(;u!==null;){switch(u.tag){case 27:if(Ml(u.type)){Ve=u.stateNode,_t=!1;break e}break;case 5:Ve=u.stateNode,_t=!1;break e;case 3:case 4:Ve=u.stateNode.containerInfo,_t=!0;break e}u=u.return}if(Ve===null)throw Error(d(160));Of(s,o,n),Ve=null,_t=!1,s=n.alternate,s!==null&&(s.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)kf(t,e),t=t.sibling}var ya=null;function kf(e,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Mt(t,e),Ht(e),l&4&&(Bl(3,e,e.return),qs(3,e),Bl(5,e,e.return));break;case 1:Mt(t,e),Ht(e),l&512&&(it||a===null||Pa(a,a.return)),l&64&&Wa&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var n=ya;if(Mt(t,e),Ht(e),l&512&&(it||a===null||Pa(a,a.return)),l&4){var s=a!==null?a.memoizedState:null;if(l=e.memoizedState,a===null)if(l===null)if(e.stateNode===null){e:{l=e.type,a=e.memoizedProps,n=n.ownerDocument||n;t:switch(l){case"title":s=n.getElementsByTagName("title")[0],(!s||s[ha]||s[We]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=n.createElement(l),n.head.insertBefore(s,n.querySelector("head > title"))),xt(s,l,a),s[We]=e,Ke(s),l=s;break e;case"link":var o=kh("link","href",n).get(l+(a.href||""));if(o){for(var u=0;u<o.length;u++)if(s=o[u],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){o.splice(u,1);break t}}s=n.createElement(l),xt(s,l,a),n.head.appendChild(s);break;case"meta":if(o=kh("meta","content",n).get(l+(a.content||""))){for(u=0;u<o.length;u++)if(s=o[u],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){o.splice(u,1);break t}}s=n.createElement(l),xt(s,l,a),n.head.appendChild(s);break;default:throw Error(d(468,l))}s[We]=e,Ke(s),l=s}e.stateNode=l}else Th(n,e.type,e.stateNode);else e.stateNode=Ph(n,l,e.memoizedProps);else s!==l?(s===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):s.count--,l===null?Th(n,e.type,e.stateNode):Ph(n,l,e.memoizedProps)):l===null&&e.stateNode!==null&&Fc(e,e.memoizedProps,a.memoizedProps)}break;case 27:Mt(t,e),Ht(e),l&512&&(it||a===null||Pa(a,a.return)),a!==null&&l&4&&Fc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Mt(t,e),Ht(e),l&512&&(it||a===null||Pa(a,a.return)),e.flags&32){n=e.stateNode;try{rt(n,"")}catch(W){_e(e,e.return,W)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,Fc(e,n,a!==null?a.memoizedProps:n)),l&1024&&(tr=!0);break;case 6:if(Mt(t,e),Ht(e),l&4){if(e.stateNode===null)throw Error(d(162));l=e.memoizedProps,a=e.stateNode;try{a.nodeValue=l}catch(W){_e(e,e.return,W)}}break;case 3:if(bo=null,n=ya,ya=go(t.containerInfo),Mt(t,e),ya=n,Ht(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{as(t.containerInfo)}catch(W){_e(e,e.return,W)}tr&&(tr=!1,Tf(e));break;case 4:l=ya,ya=go(e.stateNode.containerInfo),Mt(t,e),Ht(e),ya=l;break;case 12:Mt(t,e),Ht(e);break;case 31:Mt(t,e),Ht(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,eo(e,l)));break;case 13:Mt(t,e),Ht(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ao=Pe()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,eo(e,l)));break;case 22:n=e.memoizedState!==null;var g=a!==null&&a.memoizedState!==null,w=Wa,O=it;if(Wa=w||n,it=O||g,Mt(t,e),it=O,Wa=w,Ht(e),l&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(a===null||g||Wa||it||pn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){g=a=t;try{if(s=g.stateNode,n)o=s.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{u=g.stateNode;var T=g.memoizedProps.style,N=T!=null&&T.hasOwnProperty("display")?T.display:null;u.style.display=N==null||typeof N=="boolean"?"":(""+N).trim()}}catch(W){_e(g,g.return,W)}}}else if(t.tag===6){if(a===null){g=t;try{g.stateNode.nodeValue=n?"":g.memoizedProps}catch(W){_e(g,g.return,W)}}}else if(t.tag===18){if(a===null){g=t;try{var E=g.stateNode;n?wh(E,!0):wh(g.stateNode,!1)}catch(W){_e(g,g.return,W)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}l&4&&(l=e.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,eo(e,a))));break;case 19:Mt(t,e),Ht(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,eo(e,l)));break;case 30:break;case 21:break;default:Mt(t,e),Ht(e)}}function Ht(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(jf(l)){a=l;break}l=l.return}if(a==null)throw Error(d(160));switch(a.tag){case 27:var n=a.stateNode,s=Wc(e);Wi(e,s,n);break;case 5:var o=a.stateNode;a.flags&32&&(rt(o,""),a.flags&=-33);var u=Wc(e);Wi(e,u,o);break;case 3:case 4:var g=a.stateNode.containerInfo,w=Wc(e);er(e,w,g);break;default:throw Error(d(161))}}catch(O){_e(e,e.return,O)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Tf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Tf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function tl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Cf(e,t.alternate,t),t=t.sibling}function pn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Bl(4,t,t.return),pn(t);break;case 1:Pa(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&wf(t,t.return,a),pn(t);break;case 27:Fs(t.stateNode);case 26:case 5:Pa(t,t.return),pn(t);break;case 22:t.memoizedState===null&&pn(t);break;case 30:pn(t);break;default:pn(t)}e=e.sibling}}function al(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var l=t.alternate,n=e,s=t,o=s.flags;switch(s.tag){case 0:case 11:case 15:al(n,s,a),qs(4,s);break;case 1:if(al(n,s,a),l=s,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(w){_e(l,l.return,w)}if(l=s,n=l.updateQueue,n!==null){var u=l.stateNode;try{var g=n.shared.hiddenCallbacks;if(g!==null)for(n.shared.hiddenCallbacks=null,n=0;n<g.length;n++)ud(g[n],u)}catch(w){_e(l,l.return,w)}}a&&o&64&&Af(s),Ks(s,s.return);break;case 27:Df(s);case 26:case 5:al(n,s,a),a&&l===null&&o&4&&Nf(s),Ks(s,s.return);break;case 12:al(n,s,a);break;case 31:al(n,s,a),a&&o&4&&zf(n,s);break;case 13:al(n,s,a),a&&o&4&&Pf(n,s);break;case 22:s.memoizedState===null&&al(n,s,a),Ks(s,s.return);break;case 30:break;default:al(n,s,a)}t=t.sibling}}function ar(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Bs(a))}function lr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bs(e))}function Sa(e,t,a,l){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)_f(e,t,a,l),t=t.sibling}function _f(e,t,a,l){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Sa(e,t,a,l),n&2048&&qs(9,t);break;case 1:Sa(e,t,a,l);break;case 3:Sa(e,t,a,l),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bs(e)));break;case 12:if(n&2048){Sa(e,t,a,l),e=t.stateNode;try{var s=t.memoizedProps,o=s.id,u=s.onPostCommit;typeof u=="function"&&u(o,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(g){_e(t,t.return,g)}}else Sa(e,t,a,l);break;case 31:Sa(e,t,a,l);break;case 13:Sa(e,t,a,l);break;case 23:break;case 22:s=t.stateNode,o=t.alternate,t.memoizedState!==null?s._visibility&2?Sa(e,t,a,l):Ys(e,t):s._visibility&2?Sa(e,t,a,l):(s._visibility|=2,Qn(e,t,a,l,(t.subtreeFlags&10256)!==0||!1)),n&2048&&ar(o,t);break;case 24:Sa(e,t,a,l),n&2048&&lr(t.alternate,t);break;default:Sa(e,t,a,l)}}function Qn(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,o=t,u=a,g=l,w=o.flags;switch(o.tag){case 0:case 11:case 15:Qn(s,o,u,g,n),qs(8,o);break;case 23:break;case 22:var O=o.stateNode;o.memoizedState!==null?O._visibility&2?Qn(s,o,u,g,n):Ys(s,o):(O._visibility|=2,Qn(s,o,u,g,n)),n&&w&2048&&ar(o.alternate,o);break;case 24:Qn(s,o,u,g,n),n&&w&2048&&lr(o.alternate,o);break;default:Qn(s,o,u,g,n)}t=t.sibling}}function Ys(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:Ys(a,l),n&2048&&ar(l.alternate,l);break;case 24:Ys(a,l),n&2048&&lr(l.alternate,l);break;default:Ys(a,l)}t=t.sibling}}var Qs=8192;function Jn(e,t,a){if(e.subtreeFlags&Qs)for(e=e.child;e!==null;)Mf(e,t,a),e=e.sibling}function Mf(e,t,a){switch(e.tag){case 26:Jn(e,t,a),e.flags&Qs&&e.memoizedState!==null&&T1(a,ya,e.memoizedState,e.memoizedProps);break;case 5:Jn(e,t,a);break;case 3:case 4:var l=ya;ya=go(e.stateNode.containerInfo),Jn(e,t,a),ya=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Qs,Qs=16777216,Jn(e,t,a),Qs=l):Jn(e,t,a));break;default:Jn(e,t,a)}}function Hf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Js(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];ht=l,Gf(l,e)}Hf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Rf(e),e=e.sibling}function Rf(e){switch(e.tag){case 0:case 11:case 15:Js(e),e.flags&2048&&Bl(9,e,e.return);break;case 3:Js(e);break;case 12:Js(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,to(e)):Js(e);break;default:Js(e)}}function to(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];ht=l,Gf(l,e)}Hf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Bl(8,t,t.return),to(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,to(t));break;default:to(t)}e=e.sibling}}function Gf(e,t){for(;ht!==null;){var a=ht;switch(a.tag){case 0:case 11:case 15:Bl(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Bs(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,ht=l;else e:for(a=e;ht!==null;){l=ht;var n=l.sibling,s=l.return;if(Bf(l),l===a){ht=null;break e}if(n!==null){n.return=s,ht=n;break e}ht=s}}}var Im={getCacheForType:function(e){var t=bt(lt),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return bt(lt).controller.signal}},Zm=typeof WeakMap=="function"?WeakMap:Map,ke=0,qe=null,Se=null,we=0,Te=0,Vt=null,Ol=!1,Vn=!1,nr=!1,ll=0,$e=0,zl=0,bn=0,sr=0,Xt=0,Xn=0,Vs=null,Rt=null,ir=!1,ao=0,Lf=0,lo=1/0,no=null,Pl=null,ut=0,kl=null,In=null,nl=0,or=0,cr=null,Uf=null,Xs=0,rr=null;function It(){return(ke&2)!==0&&we!==0?we&-we:C.T!==null?gr():$l()}function qf(){if(Xt===0)if((we&536870912)===0||Ee){var e=ft;ft<<=1,(ft&3932160)===0&&(ft=262144),Xt=e}else Xt=536870912;return e=Qt.current,e!==null&&(e.flags|=32),Xt}function Gt(e,t,a){(e===qe&&(Te===2||Te===9)||e.cancelPendingCommit!==null)&&(Zn(e,0),Tl(e,we,Xt,!1)),Ut(e,a),((ke&2)===0||e!==qe)&&(e===qe&&((ke&2)===0&&(bn|=a),$e===4&&Tl(e,we,Xt,!1)),ka(e))}function Kf(e,t,a){if((ke&6)!==0)throw Error(d(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||$t(e,t),n=l?Wm(e,t):dr(e,t,!0),s=l;do{if(n===0){Vn&&!l&&Tl(e,t,0,!1);break}else{if(a=e.current.alternate,s&&!$m(a)){n=dr(e,t,!1),s=!1;continue}if(n===2){if(s=t,e.errorRecoveryDisabledLanes&s)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var u=e;n=Vs;var g=u.current.memoizedState.isDehydrated;if(g&&(Zn(u,o).flags|=256),o=dr(u,o,!1),o!==2){if(nr&&!g){u.errorRecoveryDisabledLanes|=s,bn|=s,n=4;break e}s=Rt,Rt=n,s!==null&&(Rt===null?Rt=s:Rt.push.apply(Rt,s))}n=o}if(s=!1,n!==2)continue}}if(n===1){Zn(e,0),Tl(e,t,0,!0);break}e:{switch(l=e,s=n,s){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:Tl(l,t,Xt,!Ol);break e;case 2:Rt=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(n=ao+300-Pe(),10<n)){if(Tl(l,t,Xt,!Ol),Na(l,0,!0)!==0)break e;nl=t,l.timeoutHandle=yh(Yf.bind(null,l,a,Rt,no,ir,t,Xt,bn,Xn,Ol,s,"Throttled",-0,0),n);break e}Yf(l,a,Rt,no,ir,t,Xt,bn,Xn,Ol,s,null,-0,0)}}break}while(!0);ka(e)}function Yf(e,t,a,l,n,s,o,u,g,w,O,T,N,E){if(e.timeoutHandle=-1,T=t.subtreeFlags,T&8192||(T&16785408)===16785408){T={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Dt},Mf(t,s,T);var W=(s&62914560)===s?ao-Pe():(s&4194048)===s?Lf-Pe():0;if(W=_1(T,W),W!==null){nl=s,e.cancelPendingCommit=W(Ff.bind(null,e,t,s,a,l,n,o,u,g,O,T,null,N,E)),Tl(e,s,o,!w);return}}Ff(e,t,s,a,l,n,o,u,g)}function $m(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],s=n.getSnapshot;n=n.value;try{if(!Kt(s(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Tl(e,t,a,l){t&=~sr,t&=~bn,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var s=31-gt(n),o=1<<s;l[s]=-1,n&=~o}a!==0&&Xl(e,a,t)}function so(){return(ke&6)===0?(Is(0),!1):!0}function ur(){if(Se!==null){if(Te===0)var e=Se.return;else e=Se,Va=cn=null,Dc(e),Ln=null,zs=0,e=Se;for(;e!==null;)Sf(e.alternate,e),e=e.return;Se=null}}function Zn(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,b1(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),nl=0,ur(),qe=e,Se=a=Qa(e.current,null),we=t,Te=0,Vt=null,Ol=!1,Vn=$t(e,t),nr=!1,Xn=Xt=sr=bn=zl=$e=0,Rt=Vs=null,ir=!1,(t&8)!==0&&(t|=t&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=t;0<l;){var n=31-gt(l),s=1<<n;t|=e[n],l&=~s}return ll=t,Di(),a}function Qf(e,t){ve=null,C.H=Gs,t===Gn||t===Ti?(t=id(),Te=3):t===mc?(t=id(),Te=4):Te=t===qc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Vt=t,Se===null&&($e=1,Xi(e,aa(t,e.current)))}function Jf(){var e=Qt.current;return e===null?!0:(we&4194048)===we?ia===null:(we&62914560)===we||(we&536870912)!==0?e===ia:!1}function Vf(){var e=C.H;return C.H=Gs,e===null?Gs:e}function Xf(){var e=C.A;return C.A=Im,e}function io(){$e=4,Ol||(we&4194048)!==we&&Qt.current!==null||(Vn=!0),(zl&134217727)===0&&(bn&134217727)===0||qe===null||Tl(qe,we,Xt,!1)}function dr(e,t,a){var l=ke;ke|=2;var n=Vf(),s=Xf();(qe!==e||we!==t)&&(no=null,Zn(e,t)),t=!1;var o=$e;e:do try{if(Te!==0&&Se!==null){var u=Se,g=Vt;switch(Te){case 8:ur(),o=6;break e;case 3:case 2:case 9:case 6:Qt.current===null&&(t=!0);var w=Te;if(Te=0,Vt=null,$n(e,u,g,w),a&&Vn){o=0;break e}break;default:w=Te,Te=0,Vt=null,$n(e,u,g,w)}}Fm(),o=$e;break}catch(O){Qf(e,O)}while(!0);return t&&e.shellSuspendCounter++,Va=cn=null,ke=l,C.H=n,C.A=s,Se===null&&(qe=null,we=0,Di()),o}function Fm(){for(;Se!==null;)If(Se)}function Wm(e,t){var a=ke;ke|=2;var l=Vf(),n=Xf();qe!==e||we!==t?(no=null,lo=Pe()+500,Zn(e,t)):Vn=$t(e,t);e:do try{if(Te!==0&&Se!==null){t=Se;var s=Vt;t:switch(Te){case 1:Te=0,Vt=null,$n(e,t,s,1);break;case 2:case 9:if(nd(s)){Te=0,Vt=null,Zf(t);break}t=function(){Te!==2&&Te!==9||qe!==e||(Te=7),ka(e)},s.then(t,t);break e;case 3:Te=7;break e;case 4:Te=5;break e;case 7:nd(s)?(Te=0,Vt=null,Zf(t)):(Te=0,Vt=null,$n(e,t,s,7));break;case 5:var o=null;switch(Se.tag){case 26:o=Se.memoizedState;case 5:case 27:var u=Se;if(o?_h(o):u.stateNode.complete){Te=0,Vt=null;var g=u.sibling;if(g!==null)Se=g;else{var w=u.return;w!==null?(Se=w,oo(w)):Se=null}break t}}Te=0,Vt=null,$n(e,t,s,5);break;case 6:Te=0,Vt=null,$n(e,t,s,6);break;case 8:ur(),$e=6;break e;default:throw Error(d(462))}}e1();break}catch(O){Qf(e,O)}while(!0);return Va=cn=null,C.H=l,C.A=n,ke=a,Se!==null?0:(qe=null,we=0,Di(),$e)}function e1(){for(;Se!==null&&!at();)If(Se)}function If(e){var t=xf(e.alternate,e,ll);e.memoizedProps=e.pendingProps,t===null?oo(e):Se=t}function Zf(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=hf(a,t,t.pendingProps,t.type,void 0,we);break;case 11:t=hf(a,t,t.pendingProps,t.type.render,t.ref,we);break;case 5:Dc(t);default:Sf(a,t),t=Se=Vu(t,ll),t=xf(a,t,ll)}e.memoizedProps=e.pendingProps,t===null?oo(e):Se=t}function $n(e,t,a,l){Va=cn=null,Dc(t),Ln=null,zs=0;var n=t.return;try{if(qm(e,n,t,a,we)){$e=1,Xi(e,aa(a,e.current)),Se=null;return}}catch(s){if(n!==null)throw Se=n,s;$e=1,Xi(e,aa(a,e.current)),Se=null;return}t.flags&32768?(Ee||l===1?e=!0:Vn||(we&536870912)!==0?e=!1:(Ol=e=!0,(l===2||l===9||l===3||l===6)&&(l=Qt.current,l!==null&&l.tag===13&&(l.flags|=16384))),$f(t,e)):oo(t)}function oo(e){var t=e;do{if((t.flags&32768)!==0){$f(t,Ol);return}e=t.return;var a=Qm(t.alternate,t,ll);if(a!==null){Se=a;return}if(t=t.sibling,t!==null){Se=t;return}Se=t=e}while(t!==null);$e===0&&($e=5)}function $f(e,t){do{var a=Jm(e.alternate,e);if(a!==null){a.flags&=32767,Se=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){Se=e;return}Se=e=a}while(e!==null);$e=6,Se=null}function Ff(e,t,a,l,n,s,o,u,g){e.cancelPendingCommit=null;do co();while(ut!==0);if((ke&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));if(s=t.lanes|t.childLanes,s|=Wo,An(e,a,s,o,u,g),e===qe&&(Se=qe=null,we=0),In=t,kl=e,nl=a,or=s,cr=n,Uf=l,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,n1(yn,function(){return lh(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=C.T,C.T=null,n=X.p,X.p=2,o=ke,ke|=4;try{Vm(e,t,a)}finally{ke=o,X.p=n,C.T=l}}ut=1,Wf(),eh(),th()}}function Wf(){if(ut===1){ut=0;var e=kl,t=In,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=C.T,C.T=null;var l=X.p;X.p=2;var n=ke;ke|=4;try{kf(t,e);var s=wr,o=Ru(e.containerInfo),u=s.focusedElem,g=s.selectionRange;if(o!==u&&u&&u.ownerDocument&&Hu(u.ownerDocument.documentElement,u)){if(g!==null&&Xo(u)){var w=g.start,O=g.end;if(O===void 0&&(O=w),"selectionStart"in u)u.selectionStart=w,u.selectionEnd=Math.min(O,u.value.length);else{var T=u.ownerDocument||document,N=T&&T.defaultView||window;if(N.getSelection){var E=N.getSelection(),W=u.textContent.length,de=Math.min(g.start,W),Ge=g.end===void 0?de:Math.min(g.end,W);!E.extend&&de>Ge&&(o=Ge,Ge=de,de=o);var v=Mu(u,de),p=Mu(u,Ge);if(v&&p&&(E.rangeCount!==1||E.anchorNode!==v.node||E.anchorOffset!==v.offset||E.focusNode!==p.node||E.focusOffset!==p.offset)){var A=T.createRange();A.setStart(v.node,v.offset),E.removeAllRanges(),de>Ge?(E.addRange(A),E.extend(p.node,p.offset)):(A.setEnd(p.node,p.offset),E.addRange(A))}}}}for(T=[],E=u;E=E.parentNode;)E.nodeType===1&&T.push({element:E,left:E.scrollLeft,top:E.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<T.length;u++){var P=T[u];P.element.scrollLeft=P.left,P.element.scrollTop=P.top}}So=!!Ar,wr=Ar=null}finally{ke=n,X.p=l,C.T=a}}e.current=t,ut=2}}function eh(){if(ut===2){ut=0;var e=kl,t=In,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=C.T,C.T=null;var l=X.p;X.p=2;var n=ke;ke|=4;try{Cf(e,t.alternate,t)}finally{ke=n,X.p=l,C.T=a}}ut=3}}function th(){if(ut===4||ut===3){ut=0,Bt();var e=kl,t=In,a=nl,l=Uf;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?ut=5:(ut=0,In=kl=null,ah(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(Pl=null),dl(a),t=t.stateNode,jt&&typeof jt.onCommitFiberRoot=="function")try{jt.onCommitFiberRoot(Ra,t,void 0,(t.current.flags&128)===128)}catch{}if(l!==null){t=C.T,n=X.p,X.p=2,C.T=null;try{for(var s=e.onRecoverableError,o=0;o<l.length;o++){var u=l[o];s(u.value,{componentStack:u.stack})}}finally{C.T=t,X.p=n}}(nl&3)!==0&&co(),ka(e),n=e.pendingLanes,(a&261930)!==0&&(n&42)!==0?e===rr?Xs++:(Xs=0,rr=e):Xs=0,Is(0)}}function ah(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Bs(t)))}function co(){return Wf(),eh(),th(),lh()}function lh(){if(ut!==5)return!1;var e=kl,t=or;or=0;var a=dl(nl),l=C.T,n=X.p;try{X.p=32>a?32:a,C.T=null,a=cr,cr=null;var s=kl,o=nl;if(ut=0,In=kl=null,nl=0,(ke&6)!==0)throw Error(d(331));var u=ke;if(ke|=4,Rf(s.current),_f(s,s.current,o,a),ke=u,Is(0,!1),jt&&typeof jt.onPostCommitFiberRoot=="function")try{jt.onPostCommitFiberRoot(Ra,s)}catch{}return!0}finally{X.p=n,C.T=l,ah(e,t)}}function nh(e,t,a){t=aa(a,t),t=Uc(e.stateNode,t,2),e=Dl(e,t,2),e!==null&&(Ut(e,2),ka(e))}function _e(e,t,a){if(e.tag===3)nh(e,e,a);else for(;t!==null;){if(t.tag===3){nh(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Pl===null||!Pl.has(l))){e=aa(a,e),a=nf(2),l=Dl(t,a,2),l!==null&&(sf(a,l,t,e),Ut(l,2),ka(l));break}}t=t.return}}function fr(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new Zm;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(nr=!0,n.add(a),e=t1.bind(null,e,t,a),t.then(e,e))}function t1(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,qe===e&&(we&a)===a&&($e===4||$e===3&&(we&62914560)===we&&300>Pe()-ao?(ke&2)===0&&Zn(e,0):sr|=a,Xn===we&&(Xn=0)),ka(e)}function sh(e,t){t===0&&(t=La()),e=nn(e,t),e!==null&&(Ut(e,t),ka(e))}function a1(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),sh(e,a)}function l1(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(d(314))}l!==null&&l.delete(t),sh(e,a)}function n1(e,t){return Ha(e,t)}var ro=null,Fn=null,hr=!1,uo=!1,mr=!1,_l=0;function ka(e){e!==Fn&&e.next===null&&(Fn===null?ro=Fn=e:Fn=Fn.next=e),uo=!0,hr||(hr=!0,i1())}function Is(e,t){if(!mr&&uo){mr=!0;do for(var a=!1,l=ro;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var s=0;else{var o=l.suspendedLanes,u=l.pingedLanes;s=(1<<31-gt(42|e)+1)-1,s&=n&~(o&~u),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,rh(l,s))}else s=we,s=Na(l,l===qe?s:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(s&3)===0||$t(l,s)||(a=!0,rh(l,s));l=l.next}while(a);mr=!1}}function s1(){ih()}function ih(){uo=hr=!1;var e=0;_l!==0&&p1()&&(e=_l);for(var t=Pe(),a=null,l=ro;l!==null;){var n=l.next,s=oh(l,t);s===0?(l.next=null,a===null?ro=n:a.next=n,n===null&&(Fn=a)):(a=l,(e!==0||(s&3)!==0)&&(uo=!0)),l=n}ut!==0&&ut!==5||Is(e),_l!==0&&(_l=0)}function oh(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var o=31-gt(s),u=1<<o,g=n[o];g===-1?((u&a)===0||(u&l)!==0)&&(n[o]=Vl(u,t)):g<=t&&(e.expiredLanes|=u),s&=~u}if(t=qe,a=we,a=Na(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(Te===2||Te===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&At(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$t(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&At(l),dl(a)){case 2:case 8:a=cl;break;case 32:a=yn;break;case 268435456:a=hi;break;default:a=yn}return l=ch.bind(null,e),a=Ha(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&At(l),e.callbackPriority=2,e.callbackNode=null,2}function ch(e,t){if(ut!==0&&ut!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(co()&&e.callbackNode!==a)return null;var l=we;return l=Na(e,e===qe?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Kf(e,l,t),oh(e,Pe()),e.callbackNode!=null&&e.callbackNode===a?ch.bind(null,e):null)}function rh(e,t){if(co())return null;Kf(e,t,!0)}function i1(){v1(function(){(ke&6)!==0?Ha(da,s1):ih()})}function gr(){if(_l===0){var e=Hn;e===0&&(e=Ga,Ga<<=1,(Ga&261888)===0&&(Ga=256)),_l=e}return _l}function uh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ca(""+e)}function dh(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function o1(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var s=uh((n[ct]||null).action),o=l.submitter;o&&(t=(t=o[ct]||null)?uh(t.formAction):o.getAttribute("formAction"),t!==null&&(s=t,o=null));var u=new Ai("action","action",null,l,n);e.push({event:u,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(_l!==0){var g=o?dh(n,o):new FormData(n);_c(a,{pending:!0,data:g,method:n.method,action:s},null,g)}}else typeof s=="function"&&(u.preventDefault(),g=o?dh(n,o):new FormData(n),_c(a,{pending:!0,data:g,method:n.method,action:s},s,g))},currentTarget:n}]})}}for(var pr=0;pr<Fo.length;pr++){var br=Fo[pr],c1=br.toLowerCase(),r1=br[0].toUpperCase()+br.slice(1);xa(c1,"on"+r1)}xa(Uu,"onAnimationEnd"),xa(qu,"onAnimationIteration"),xa(Ku,"onAnimationStart"),xa("dblclick","onDoubleClick"),xa("focusin","onFocus"),xa("focusout","onBlur"),xa(jm,"onTransitionRun"),xa(Dm,"onTransitionStart"),xa(Em,"onTransitionCancel"),xa(Yu,"onTransitionEnd"),Ft("onMouseEnter",["mouseout","mouseover"]),Ft("onMouseLeave",["mouseout","mouseover"]),Ft("onPointerEnter",["pointerout","pointerover"]),Ft("onPointerLeave",["pointerout","pointerover"]),Xe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Xe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Xe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Xe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Xe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Xe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),u1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zs));function fh(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var s=void 0;if(t)for(var o=l.length-1;0<=o;o--){var u=l[o],g=u.instance,w=u.currentTarget;if(u=u.listener,g!==s&&n.isPropagationStopped())break e;s=u,n.currentTarget=w;try{s(n)}catch(O){ji(O)}n.currentTarget=null,s=g}else for(o=0;o<l.length;o++){if(u=l[o],g=u.instance,w=u.currentTarget,u=u.listener,g!==s&&n.isPropagationStopped())break e;s=u,n.currentTarget=w;try{s(n)}catch(O){ji(O)}n.currentTarget=null,s=g}}}}function Ae(e,t){var a=t[fl];a===void 0&&(a=t[fl]=new Set);var l=e+"__bubble";a.has(l)||(hh(t,e,2,!1),a.add(l))}function vr(e,t,a){var l=0;t&&(l|=4),hh(a,e,l,t)}var fo="_reactListening"+Math.random().toString(36).slice(2);function xr(e){if(!e[fo]){e[fo]=!0,jn.forEach(function(a){a!=="selectionchange"&&(u1.has(a)||vr(a,!1,e),vr(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[fo]||(t[fo]=!0,vr("selectionchange",!1,t))}}function hh(e,t,a,l){switch(qh(t)){case 2:var n=R1;break;case 8:n=G1;break;default:n=Tr}a=n.bind(null,t,a,e),n=void 0,!kt||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function yr(e,t,a,l,n){var s=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var o=l.tag;if(o===3||o===4){var u=l.stateNode.containerInfo;if(u===n)break;if(o===4)for(o=l.return;o!==null;){var g=o.tag;if((g===3||g===4)&&o.stateNode.containerInfo===n)return;o=o.return}for(;u!==null;){if(o=ma(u),o===null)return;if(g=o.tag,g===5||g===6||g===26||g===27){l=s=o;continue e}u=u.parentNode}}l=l.return}xs(function(){var w=s,O=Ka(a),T=[];e:{var N=Qu.get(e);if(N!==void 0){var E=Ai,W=e;switch(e){case"keypress":if(yi(a)===0)break e;case"keydown":case"keyup":E=lm;break;case"focusin":W="focus",E=Ko;break;case"focusout":W="blur",E=Ko;break;case"beforeblur":case"afterblur":E=Ko;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=yu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=Q0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=im;break;case Uu:case qu:case Ku:E=X0;break;case Yu:E=cm;break;case"scroll":case"scrollend":E=K0;break;case"wheel":E=um;break;case"copy":case"cut":case"paste":E=Z0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=Au;break;case"toggle":case"beforetoggle":E=fm}var de=(t&4)!==0,Ge=!de&&(e==="scroll"||e==="scrollend"),v=de?N!==null?N+"Capture":null:N;de=[];for(var p=w,A;p!==null;){var P=p;if(A=P.stateNode,P=P.tag,P!==5&&P!==26&&P!==27||A===null||v===null||(P=xl(p,v),P!=null&&de.push($s(p,P,A))),Ge)break;p=p.return}0<de.length&&(N=new E(N,W,null,a,O),T.push({event:N,listeners:de}))}}if((t&7)===0){e:{if(N=e==="mouseover"||e==="pointerover",E=e==="mouseout"||e==="pointerout",N&&a!==qa&&(W=a.relatedTarget||a.fromElement)&&(ma(W)||W[ja]))break e;if((E||N)&&(N=O.window===O?O:(N=O.ownerDocument)?N.defaultView||N.parentWindow:window,E?(W=a.relatedTarget||a.toElement,E=w,W=W?ma(W):null,W!==null&&(Ge=m(W),de=W.tag,W!==Ge||de!==5&&de!==27&&de!==6)&&(W=null)):(E=null,W=w),E!==W)){if(de=yu,P="onMouseLeave",v="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(de=Au,P="onPointerLeave",v="onPointerEnter",p="pointer"),Ge=E==null?N:ga(E),A=W==null?N:ga(W),N=new de(P,p+"leave",E,a,O),N.target=Ge,N.relatedTarget=A,P=null,ma(O)===w&&(de=new de(v,p+"enter",W,a,O),de.target=A,de.relatedTarget=Ge,P=de),Ge=P,E&&W)t:{for(de=d1,v=E,p=W,A=0,P=v;P;P=de(P))A++;P=0;for(var ie=p;ie;ie=de(ie))P++;for(;0<A-P;)v=de(v),A--;for(;0<P-A;)p=de(p),P--;for(;A--;){if(v===p||p!==null&&v===p.alternate){de=v;break t}v=de(v),p=de(p)}de=null}else de=null;E!==null&&mh(T,N,E,de,!1),W!==null&&Ge!==null&&mh(T,Ge,W,de,!0)}}e:{if(N=w?ga(w):window,E=N.nodeName&&N.nodeName.toLowerCase(),E==="select"||E==="input"&&N.type==="file")var Be=Ou;else if(Cu(N))if(zu)Be=Am;else{Be=ym;var ae=xm}else E=N.nodeName,!E||E.toLowerCase()!=="input"||N.type!=="checkbox"&&N.type!=="radio"?w&&ba(w.elementType)&&(Be=Ou):Be=Sm;if(Be&&(Be=Be(e,w))){Bu(T,Be,a,O);break e}ae&&ae(e,N,w),e==="focusout"&&w&&N.type==="number"&&w.memoizedProps.value!=null&&ge(N,"number",N.value)}switch(ae=w?ga(w):window,e){case"focusin":(Cu(ae)||ae.contentEditable==="true")&&(Bn=ae,Io=w,Ds=null);break;case"focusout":Ds=Io=Bn=null;break;case"mousedown":Zo=!0;break;case"contextmenu":case"mouseup":case"dragend":Zo=!1,Gu(T,a,O);break;case"selectionchange":if(Nm)break;case"keydown":case"keyup":Gu(T,a,O)}var xe;if(Qo)e:{switch(e){case"compositionstart":var Ne="onCompositionStart";break e;case"compositionend":Ne="onCompositionEnd";break e;case"compositionupdate":Ne="onCompositionUpdate";break e}Ne=void 0}else Cn?Du(e,a)&&(Ne="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Ne="onCompositionStart");Ne&&(wu&&a.locale!=="ko"&&(Cn||Ne!=="onCompositionStart"?Ne==="onCompositionEnd"&&Cn&&(xe=vu()):(Ba=O,En="value"in Ba?Ba.value:Ba.textContent,Cn=!0)),ae=ho(w,Ne),0<ae.length&&(Ne=new Su(Ne,e,null,a,O),T.push({event:Ne,listeners:ae}),xe?Ne.data=xe:(xe=Eu(a),xe!==null&&(Ne.data=xe)))),(xe=mm?gm(e,a):pm(e,a))&&(Ne=ho(w,"onBeforeInput"),0<Ne.length&&(ae=new Su("onBeforeInput","beforeinput",null,a,O),T.push({event:ae,listeners:Ne}),ae.data=xe)),o1(T,e,w,a,O)}fh(T,t)})}function $s(e,t,a){return{instance:e,listener:t,currentTarget:a}}function ho(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,s=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||s===null||(n=xl(e,a),n!=null&&l.unshift($s(e,n,s)),n=xl(e,t),n!=null&&l.push($s(e,n,s))),e.tag===3)return l;e=e.return}return[]}function d1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function mh(e,t,a,l,n){for(var s=t._reactName,o=[];a!==null&&a!==l;){var u=a,g=u.alternate,w=u.stateNode;if(u=u.tag,g!==null&&g===l)break;u!==5&&u!==26&&u!==27||w===null||(g=w,n?(w=xl(a,s),w!=null&&o.unshift($s(a,w,g))):n||(w=xl(a,s),w!=null&&o.push($s(a,w,g)))),a=a.return}o.length!==0&&e.push({event:t,listeners:o})}var f1=/\r\n?/g,h1=/\u0000|\uFFFD/g;function gh(e){return(typeof e=="string"?e:""+e).replace(f1,`
`).replace(h1,"")}function ph(e,t){return t=gh(t),gh(e)===t}function Re(e,t,a,l,n,s){switch(a){case"children":typeof l=="string"?t==="body"||t==="textarea"&&l===""||rt(e,l):(typeof l=="number"||typeof l=="bigint")&&t!=="body"&&rt(e,""+l);break;case"className":pl(e,"class",l);break;case"tabIndex":pl(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":pl(e,a,l);break;case"style":bl(e,l,s);break;case"data":if(t!=="object"){pl(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=Ca(""+l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(t!=="input"&&Re(e,t,"name",n.name,n,null),Re(e,t,"formEncType",n.formEncType,n,null),Re(e,t,"formMethod",n.formMethod,n,null),Re(e,t,"formTarget",n.formTarget,n,null)):(Re(e,t,"encType",n.encType,n,null),Re(e,t,"method",n.method,n,null),Re(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=Ca(""+l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=Dt);break;case"onScroll":l!=null&&Ae("scroll",e);break;case"onScrollEnd":l!=null&&Ae("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(d(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=Ca(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""+l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":Ae("beforetoggle",e),Ae("toggle",e),gl(e,"popover",l);break;case"xlinkActuate":pa(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":pa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":pa(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":pa(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":pa(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":pa(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":pa(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":pa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":pa(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":gl(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=en.get(a)||a,gl(e,a,l))}}function Sr(e,t,a,l,n,s){switch(a){case"style":bl(e,l,s);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(d(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"children":typeof l=="string"?rt(e,l):(typeof l=="number"||typeof l=="bigint")&&rt(e,""+l);break;case"onScroll":l!=null&&Ae("scroll",e);break;case"onScrollEnd":l!=null&&Ae("scrollend",e);break;case"onClick":l!=null&&(e.onclick=Dt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Fl.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),t=a.slice(2,n?a.length-7:void 0),s=e[ct]||null,s=s!=null?s[a]:null,typeof s=="function"&&e.removeEventListener(t,s,n),typeof l=="function")){typeof s!="function"&&s!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,l,n);break e}a in e?e[a]=l:l===!0?e.setAttribute(a,""):gl(e,a,l)}}}function xt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",e),Ae("load",e);var l=!1,n=!1,s;for(s in a)if(a.hasOwnProperty(s)){var o=a[s];if(o!=null)switch(s){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Re(e,t,s,o,a,null)}}n&&Re(e,t,"srcSet",a.srcSet,a,null),l&&Re(e,t,"src",a.src,a,null);return;case"input":Ae("invalid",e);var u=s=o=n=null,g=null,w=null;for(l in a)if(a.hasOwnProperty(l)){var O=a[l];if(O!=null)switch(l){case"name":n=O;break;case"type":o=O;break;case"checked":g=O;break;case"defaultChecked":w=O;break;case"value":s=O;break;case"defaultValue":u=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(d(137,t));break;default:Re(e,t,l,O,a,null)}}M(e,s,u,g,w,o,n,!1);return;case"select":Ae("invalid",e),l=o=s=null;for(n in a)if(a.hasOwnProperty(n)&&(u=a[n],u!=null))switch(n){case"value":s=u;break;case"defaultValue":o=u;break;case"multiple":l=u;default:Re(e,t,n,u,a,null)}t=s,a=o,e.multiple=!!l,t!=null?re(e,!!l,t,!1):a!=null&&re(e,!!l,a,!0);return;case"textarea":Ae("invalid",e),s=n=l=null;for(o in a)if(a.hasOwnProperty(o)&&(u=a[o],u!=null))switch(o){case"value":l=u;break;case"defaultValue":n=u;break;case"children":s=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(d(91));break;default:Re(e,t,o,u,a,null)}Me(e,l,n,s);return;case"option":for(g in a)if(a.hasOwnProperty(g)&&(l=a[g],l!=null))switch(g){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Re(e,t,g,l,a,null)}return;case"dialog":Ae("beforetoggle",e),Ae("toggle",e),Ae("cancel",e),Ae("close",e);break;case"iframe":case"object":Ae("load",e);break;case"video":case"audio":for(l=0;l<Zs.length;l++)Ae(Zs[l],e);break;case"image":Ae("error",e),Ae("load",e);break;case"details":Ae("toggle",e);break;case"embed":case"source":case"link":Ae("error",e),Ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(w in a)if(a.hasOwnProperty(w)&&(l=a[w],l!=null))switch(w){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Re(e,t,w,l,a,null)}return;default:if(ba(t)){for(O in a)a.hasOwnProperty(O)&&(l=a[O],l!==void 0&&Sr(e,t,O,l,a,void 0));return}}for(u in a)a.hasOwnProperty(u)&&(l=a[u],l!=null&&Re(e,t,u,l,a,null))}function m1(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,s=null,o=null,u=null,g=null,w=null,O=null;for(E in a){var T=a[E];if(a.hasOwnProperty(E)&&T!=null)switch(E){case"checked":break;case"value":break;case"defaultValue":g=T;default:l.hasOwnProperty(E)||Re(e,t,E,null,l,T)}}for(var N in l){var E=l[N];if(T=a[N],l.hasOwnProperty(N)&&(E!=null||T!=null))switch(N){case"type":s=E;break;case"name":n=E;break;case"checked":w=E;break;case"defaultChecked":O=E;break;case"value":o=E;break;case"defaultValue":u=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(d(137,t));break;default:E!==T&&Re(e,t,N,E,l,T)}}bs(e,o,u,g,w,O,s,n);return;case"select":E=o=u=N=null;for(s in a)if(g=a[s],a.hasOwnProperty(s)&&g!=null)switch(s){case"value":break;case"multiple":E=g;default:l.hasOwnProperty(s)||Re(e,t,s,null,l,g)}for(n in l)if(s=l[n],g=a[n],l.hasOwnProperty(n)&&(s!=null||g!=null))switch(n){case"value":N=s;break;case"defaultValue":u=s;break;case"multiple":o=s;default:s!==g&&Re(e,t,n,s,l,g)}t=u,a=o,l=E,N!=null?re(e,!!a,N,!1):!!l!=!!a&&(t!=null?re(e,!!a,t,!0):re(e,!!a,a?[]:"",!1));return;case"textarea":E=N=null;for(u in a)if(n=a[u],a.hasOwnProperty(u)&&n!=null&&!l.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:Re(e,t,u,null,l,n)}for(o in l)if(n=l[o],s=a[o],l.hasOwnProperty(o)&&(n!=null||s!=null))switch(o){case"value":N=n;break;case"defaultValue":E=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(d(91));break;default:n!==s&&Re(e,t,o,n,l,s)}se(e,N,E);return;case"option":for(var W in a)if(N=a[W],a.hasOwnProperty(W)&&N!=null&&!l.hasOwnProperty(W))switch(W){case"selected":e.selected=!1;break;default:Re(e,t,W,null,l,N)}for(g in l)if(N=l[g],E=a[g],l.hasOwnProperty(g)&&N!==E&&(N!=null||E!=null))switch(g){case"selected":e.selected=N&&typeof N!="function"&&typeof N!="symbol";break;default:Re(e,t,g,N,l,E)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var de in a)N=a[de],a.hasOwnProperty(de)&&N!=null&&!l.hasOwnProperty(de)&&Re(e,t,de,null,l,N);for(w in l)if(N=l[w],E=a[w],l.hasOwnProperty(w)&&N!==E&&(N!=null||E!=null))switch(w){case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(d(137,t));break;default:Re(e,t,w,N,l,E)}return;default:if(ba(t)){for(var Ge in a)N=a[Ge],a.hasOwnProperty(Ge)&&N!==void 0&&!l.hasOwnProperty(Ge)&&Sr(e,t,Ge,void 0,l,N);for(O in l)N=l[O],E=a[O],!l.hasOwnProperty(O)||N===E||N===void 0&&E===void 0||Sr(e,t,O,N,l,E);return}}for(var v in a)N=a[v],a.hasOwnProperty(v)&&N!=null&&!l.hasOwnProperty(v)&&Re(e,t,v,null,l,N);for(T in l)N=l[T],E=a[T],!l.hasOwnProperty(T)||N===E||N==null&&E==null||Re(e,t,T,N,l,E)}function bh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function g1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],s=n.transferSize,o=n.initiatorType,u=n.duration;if(s&&u&&bh(o)){for(o=0,u=n.responseEnd,l+=1;l<a.length;l++){var g=a[l],w=g.startTime;if(w>u)break;var O=g.transferSize,T=g.initiatorType;O&&bh(T)&&(g=g.responseEnd,o+=O*(g<u?1:(u-w)/(g-w)))}if(--l,t+=8*(s+o)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ar=null,wr=null;function mo(e){return e.nodeType===9?e:e.ownerDocument}function vh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Nr(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var jr=null;function p1(){var e=window.event;return e&&e.type==="popstate"?e===jr?!1:(jr=e,!0):(jr=null,!1)}var yh=typeof setTimeout=="function"?setTimeout:void 0,b1=typeof clearTimeout=="function"?clearTimeout:void 0,Sh=typeof Promise=="function"?Promise:void 0,v1=typeof queueMicrotask=="function"?queueMicrotask:typeof Sh<"u"?function(e){return Sh.resolve(null).then(e).catch(x1)}:yh;function x1(e){setTimeout(function(){throw e})}function Ml(e){return e==="head"}function Ah(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),as(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")Fs(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Fs(a);for(var s=a.firstChild;s;){var o=s.nextSibling,u=s.nodeName;s[ha]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=o}}else a==="body"&&Fs(e.ownerDocument.body);a=n}while(a);as(t)}function wh(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function Dr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Dr(a),gs(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function y1(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[ha])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=oa(e.nextSibling),e===null)break}return null}function S1(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=oa(e.nextSibling),e===null))return null;return e}function Nh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=oa(e.nextSibling),e===null))return null;return e}function Er(e){return e.data==="$?"||e.data==="$~"}function Cr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function A1(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function oa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Br=null;function jh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return oa(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Dh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Eh(e,t,a){switch(t=mo(a),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function Fs(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);gs(e)}var ca=new Map,Ch=new Set;function go(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var sl=X.d;X.d={f:w1,r:N1,D:j1,C:D1,L:E1,m:C1,X:O1,S:B1,M:z1};function w1(){var e=sl.f(),t=so();return e||t}function N1(e){var t=Ot(e);t!==null&&t.tag===5&&t.type==="form"?Yd(t):sl.r(e)}var Wn=typeof document>"u"?null:document;function Bh(e,t,a){var l=Wn;if(l&&typeof t=="string"&&t){var n=Pt(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),Ch.has(n)||(Ch.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),xt(t,"link",e),Ke(t),l.head.appendChild(t)))}}function j1(e){sl.D(e),Bh("dns-prefetch",e,null)}function D1(e,t){sl.C(e,t),Bh("preconnect",e,t)}function E1(e,t,a){sl.L(e,t,a);var l=Wn;if(l&&e&&t){var n='link[rel="preload"][as="'+Pt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Pt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Pt(a.imageSizes)+'"]')):n+='[href="'+Pt(e)+'"]';var s=n;switch(t){case"style":s=es(e);break;case"script":s=ts(e)}ca.has(s)||(e=b({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),ca.set(s,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(Ws(s))||t==="script"&&l.querySelector(ei(s))||(t=l.createElement("link"),xt(t,"link",e),Ke(t),l.head.appendChild(t)))}}function C1(e,t){sl.m(e,t);var a=Wn;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Pt(l)+'"][href="'+Pt(e)+'"]',s=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=ts(e)}if(!ca.has(s)&&(e=b({rel:"modulepreload",href:e},t),ca.set(s,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ei(s)))return}l=a.createElement("link"),xt(l,"link",e),Ke(l),a.head.appendChild(l)}}}function B1(e,t,a){sl.S(e,t,a);var l=Wn;if(l&&e){var n=Da(l).hoistableStyles,s=es(e);t=t||"default";var o=n.get(s);if(!o){var u={loading:0,preload:null};if(o=l.querySelector(Ws(s)))u.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":t},a),(a=ca.get(s))&&Or(e,a);var g=o=l.createElement("link");Ke(g),xt(g,"link",e),g._p=new Promise(function(w,O){g.onload=w,g.onerror=O}),g.addEventListener("load",function(){u.loading|=1}),g.addEventListener("error",function(){u.loading|=2}),u.loading|=4,po(o,t,l)}o={type:"stylesheet",instance:o,count:1,state:u},n.set(s,o)}}}function O1(e,t){sl.X(e,t);var a=Wn;if(a&&e){var l=Da(a).hoistableScripts,n=ts(e),s=l.get(n);s||(s=a.querySelector(ei(n)),s||(e=b({src:e,async:!0},t),(t=ca.get(n))&&zr(e,t),s=a.createElement("script"),Ke(s),xt(s,"link",e),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},l.set(n,s))}}function z1(e,t){sl.M(e,t);var a=Wn;if(a&&e){var l=Da(a).hoistableScripts,n=ts(e),s=l.get(n);s||(s=a.querySelector(ei(n)),s||(e=b({src:e,async:!0,type:"module"},t),(t=ca.get(n))&&zr(e,t),s=a.createElement("script"),Ke(s),xt(s,"link",e),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},l.set(n,s))}}function Oh(e,t,a,l){var n=(n=mt.current)?go(n):null;if(!n)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=es(a.href),a=Da(n).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=es(a.href);var s=Da(n).hoistableStyles,o=s.get(e);if(o||(n=n.ownerDocument||n,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,o),(s=n.querySelector(Ws(e)))&&!s._p&&(o.instance=s,o.state.loading=5),ca.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ca.set(e,a),s||P1(n,e,a,o.state))),t&&l===null)throw Error(d(528,""));return o}if(t&&l!==null)throw Error(d(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=ts(a),a=Da(n).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function es(e){return'href="'+Pt(e)+'"'}function Ws(e){return'link[rel="stylesheet"]['+e+"]"}function zh(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function P1(e,t,a,l){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?l.loading=1:(t=e.createElement("link"),l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2}),xt(t,"link",a),Ke(t),e.head.appendChild(t))}function ts(e){return'[src="'+Pt(e)+'"]'}function ei(e){return"script[async]"+e}function Ph(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Pt(a.href)+'"]');if(l)return t.instance=l,Ke(l),l;var n=b({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Ke(l),xt(l,"style",n),po(l,a.precedence,e),t.instance=l;case"stylesheet":n=es(a.href);var s=e.querySelector(Ws(n));if(s)return t.state.loading|=4,t.instance=s,Ke(s),s;l=zh(a),(n=ca.get(n))&&Or(l,n),s=(e.ownerDocument||e).createElement("link"),Ke(s);var o=s;return o._p=new Promise(function(u,g){o.onload=u,o.onerror=g}),xt(s,"link",l),t.state.loading|=4,po(s,a.precedence,e),t.instance=s;case"script":return s=ts(a.src),(n=e.querySelector(ei(s)))?(t.instance=n,Ke(n),n):(l=a,(n=ca.get(s))&&(l=b({},a),zr(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),Ke(n),xt(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,po(l,a.precedence,e));return t.instance}function po(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,s=n,o=0;o<l.length;o++){var u=l[o];if(u.dataset.precedence===t)s=u;else if(s!==n)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Or(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function zr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var bo=null;function kh(e,t,a){if(bo===null){var l=new Map,n=bo=new Map;n.set(a,l)}else n=bo,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var s=a[n];if(!(s[ha]||s[We]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var o=s.getAttribute(t)||"";o=e+o;var u=l.get(o);u?u.push(s):l.set(o,[s])}}return l}function Th(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function k1(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function _h(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function T1(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=es(l.href),s=t.querySelector(Ws(n));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=vo.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=s,Ke(s);return}s=t.ownerDocument||t,l=zh(l),(n=ca.get(n))&&Or(l,n),s=s.createElement("link"),Ke(s);var o=s;o._p=new Promise(function(u,g){o.onload=u,o.onerror=g}),xt(s,"link",l),a.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=vo.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Pr=0;function _1(e,t){return e.stylesheets&&e.count===0&&yo(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&yo(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&Pr===0&&(Pr=62500*g1());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&yo(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>Pr?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function vo(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)yo(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var xo=null;function yo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,xo=new Map,t.forEach(M1,e),xo=null,vo.call(e))}function M1(e,t){if(!(t.state.loading&4)){var a=xo.get(e);if(a)var l=a.get(null);else{a=new Map,xo.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<n.length;s++){var o=n[s];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(a.set(o.dataset.precedence,o),l=o)}l&&a.set(null,l)}n=t.instance,o=n.getAttribute("data-precedence"),s=a.get(o)||l,s===l&&a.set(null,n),a.set(o,n),this.count++,l=vo.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),s?s.parentNode.insertBefore(n,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var ti={$$typeof:oe,Provider:null,Consumer:null,_currentValue:ne,_currentValue2:ne,_threadCount:0};function H1(e,t,a,l,n,s,o,u,g){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rl(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rl(0),this.hiddenUpdates=rl(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=s,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=g,this.incompleteTransitions=new Map}function Mh(e,t,a,l,n,s,o,u,g,w,O,T){return e=new H1(e,t,a,o,g,w,O,T,u),t=1,s===!0&&(t|=24),s=Yt(3,null,null,t),e.current=s,s.stateNode=e,t=dc(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:l,isDehydrated:a,cache:t},gc(s),e}function Hh(e){return e?(e=Pn,e):Pn}function Rh(e,t,a,l,n,s){n=Hh(n),l.context===null?l.context=n:l.pendingContext=n,l=jl(t),l.payload={element:a},s=s===void 0?null:s,s!==null&&(l.callback=s),a=Dl(e,l,t),a!==null&&(Gt(a,e,t),ks(a,e,t))}function Gh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function kr(e,t){Gh(e,t),(e=e.alternate)&&Gh(e,t)}function Lh(e){if(e.tag===13||e.tag===31){var t=nn(e,67108864);t!==null&&Gt(t,e,67108864),kr(e,67108864)}}function Uh(e){if(e.tag===13||e.tag===31){var t=It();t=ul(t);var a=nn(e,t);a!==null&&Gt(a,e,t),kr(e,t)}}var So=!0;function R1(e,t,a,l){var n=C.T;C.T=null;var s=X.p;try{X.p=2,Tr(e,t,a,l)}finally{X.p=s,C.T=n}}function G1(e,t,a,l){var n=C.T;C.T=null;var s=X.p;try{X.p=8,Tr(e,t,a,l)}finally{X.p=s,C.T=n}}function Tr(e,t,a,l){if(So){var n=_r(l);if(n===null)yr(e,t,l,Ao,a),Kh(e,l);else if(U1(n,e,t,a,l))l.stopPropagation();else if(Kh(e,l),t&4&&-1<L1.indexOf(e)){for(;n!==null;){var s=Ot(n);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var o=fa(s.pendingLanes);if(o!==0){var u=s;for(u.pendingLanes|=2,u.entangledLanes|=2;o;){var g=1<<31-gt(o);u.entanglements[1]|=g,o&=~g}ka(s),(ke&6)===0&&(lo=Pe()+500,Is(0))}}break;case 31:case 13:u=nn(s,2),u!==null&&Gt(u,s,2),so(),kr(s,2)}if(s=_r(l),s===null&&yr(e,t,l,Ao,a),s===n)break;n=s}n!==null&&l.stopPropagation()}else yr(e,t,l,null,a)}}function _r(e){return e=Ka(e),Mr(e)}var Ao=null;function Mr(e){if(Ao=null,e=ma(e),e!==null){var t=m(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=x(t),e!==null)return e;e=null}else if(a===31){if(e=j(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ao=e,null}function qh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(xn()){case da:return 2;case cl:return 8;case yn:case Ql:return 32;case hi:return 268435456;default:return 32}default:return 32}}var Hr=!1,Hl=null,Rl=null,Gl=null,ai=new Map,li=new Map,Ll=[],L1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Kh(e,t){switch(e){case"focusin":case"focusout":Hl=null;break;case"dragenter":case"dragleave":Rl=null;break;case"mouseover":case"mouseout":Gl=null;break;case"pointerover":case"pointerout":ai.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":li.delete(t.pointerId)}}function ni(e,t,a,l,n,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:s,targetContainers:[n]},t!==null&&(t=Ot(t),t!==null&&Lh(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function U1(e,t,a,l,n){switch(t){case"focusin":return Hl=ni(Hl,e,t,a,l,n),!0;case"dragenter":return Rl=ni(Rl,e,t,a,l,n),!0;case"mouseover":return Gl=ni(Gl,e,t,a,l,n),!0;case"pointerover":var s=n.pointerId;return ai.set(s,ni(ai.get(s)||null,e,t,a,l,n)),!0;case"gotpointercapture":return s=n.pointerId,li.set(s,ni(li.get(s)||null,e,t,a,l,n)),!0}return!1}function Yh(e){var t=ma(e.target);if(t!==null){var a=m(t);if(a!==null){if(t=a.tag,t===13){if(t=x(a),t!==null){e.blockedOn=t,Ua(e.priority,function(){Uh(a)});return}}else if(t===31){if(t=j(a),t!==null){e.blockedOn=t,Ua(e.priority,function(){Uh(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=_r(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);qa=l,a.target.dispatchEvent(l),qa=null}else return t=Ot(a),t!==null&&Lh(t),e.blockedOn=a,!1;t.shift()}return!0}function Qh(e,t,a){wo(e)&&a.delete(t)}function q1(){Hr=!1,Hl!==null&&wo(Hl)&&(Hl=null),Rl!==null&&wo(Rl)&&(Rl=null),Gl!==null&&wo(Gl)&&(Gl=null),ai.forEach(Qh),li.forEach(Qh)}function No(e,t){e.blockedOn===t&&(e.blockedOn=null,Hr||(Hr=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,q1)))}var jo=null;function Jh(e){jo!==e&&(jo=e,c.unstable_scheduleCallback(c.unstable_NormalPriority,function(){jo===e&&(jo=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(Mr(l||a)===null)continue;break}var s=Ot(a);s!==null&&(e.splice(t,3),t-=3,_c(s,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function as(e){function t(g){return No(g,e)}Hl!==null&&No(Hl,e),Rl!==null&&No(Rl,e),Gl!==null&&No(Gl,e),ai.forEach(t),li.forEach(t);for(var a=0;a<Ll.length;a++){var l=Ll[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Ll.length&&(a=Ll[0],a.blockedOn===null);)Yh(a),a.blockedOn===null&&Ll.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],s=a[l+1],o=n[ct]||null;if(typeof s=="function")o||Jh(a);else if(o){var u=null;if(s&&s.hasAttribute("formAction")){if(n=s,o=s[ct]||null)u=o.formAction;else if(Mr(n)!==null)continue}else u=o.action;typeof u=="function"?a[l+1]=u:(a.splice(l,3),l-=3),Jh(a)}}}function Vh(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(o){return n=o})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function Rr(e){this._internalRoot=e}Do.prototype.render=Rr.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var a=t.current,l=It();Rh(a,l,e,t,null,null)},Do.prototype.unmount=Rr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Rh(e.current,2,null,e,null,null),so(),t[ja]=null}};function Do(e){this._internalRoot=e}Do.prototype.unstable_scheduleHydration=function(e){if(e){var t=$l();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ll.length&&t!==0&&t<Ll[a].priority;a++);Ll.splice(a,0,e),a===0&&Yh(e)}};var Xh=r.version;if(Xh!=="19.2.4")throw Error(d(527,Xh,"19.2.4"));X.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=_(t),e=e!==null?L(e):null,e=e===null?null:e.stateNode,e};var K1={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:C,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Eo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Eo.isDisabled&&Eo.supportsFiber)try{Ra=Eo.inject(K1),jt=Eo}catch{}}return oi.createRoot=function(e,t){if(!h(e))throw Error(d(299));var a=!1,l="",n=ef,s=tf,o=af;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Mh(e,1,!1,null,null,a,l,null,n,s,o,Vh),e[ja]=t.current,xr(e),new Rr(t)},oi.hydrateRoot=function(e,t,a){if(!h(e))throw Error(d(299));var l=!1,n="",s=ef,o=tf,u=af,g=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(u=a.onRecoverableError),a.formState!==void 0&&(g=a.formState)),t=Mh(e,1,!0,t,a??null,l,n,g,s,o,u,Vh),t.context=Hh(null),a=t.current,l=It(),l=ul(l),n=jl(l),n.callback=null,Dl(a,n,l),a=l,t.current.lanes=a,Ut(t,a),ka(t),e[ja]=t.current,xr(e),new Do(t)},oi.version="19.2.4",oi}var n0;function jg(){if(n0)return Ur.exports;n0=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(r){console.error(r)}}return c(),Ur.exports=Ng(),Ur.exports}var Dg=jg();const Eg=J1(Dg),ss={"01":[{id:"01-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Mangalacharan.mp3"}],"03":[{id:"03-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Gurvashtakam.mp3"},{id:"03-v2",singer:'(हिंदी में) श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Gurvashtakam.Hindi.Anuvad.mp3"}],"04":[{id:"04-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Dohavali.mp3"}],"05":[{id:"05-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/12/shri.guru.charan.padma.babluji.mp3"}],"06":[{id:"06-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Ghar.Ghar.Me.Bablu.Ji.2.aac"},{id:"06-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Ghar.Ghar.Mein.Shri.Harinaam.Ki.Dhun.Honi.Chahiye.2.mp3"}],"07":[{id:"07-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Bhakton.Mein.Gaur.Baithe.2.mp3"}],"08":[{id:"08-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Anupam.Madhurijodi.nitai.gaur.sundar.ki.m4a"}],"09":[{id:"09-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Tere.Darbar.Mein.Mujhse.Na.Jaane.Aa.Gaye.Kaise.-.Bablu.Ji.2.mp3"}],12:[{id:"12-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Hamare.Gaur.Govinda.Zamane.Se.Nirale.Hain.2.m4a"}],13:[{id:"13-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/12/Samjhte.the.ke.duniya.me.babluji.mp3"}],19:[{id:"19-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Ghar.Chhod.Ke.Na.Jaiyo.2.mp3"}],20:[{id:"20-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Dikhlao.Gaurang.Aapki.Surat.Pyari.Ji.2.mp3"}],21:[{id:"21-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Mere.Piyare.Bablu.Ji.2.aac"}],25:[{id:"25-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Premi.Ban.Sada.Tu.Prem.Se.Gun.Gaur.Gaya.Kar.2.mp3"}],28:[{id:"28-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Shravan.Sakal.Sukhdayak.He.mp3"},{id:"28-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/3.Shravan.Sakal.Sukhdayak.He.2.mp3"}],30:[{id:"30-v1",singer:"ललित कृष्ण दास (लकी प्रभुजी )",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Jab.Gaur.Hari.luckyprg.Ji.mp3"}],33:[{id:"33-v1",singer:"(1) रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Mere.Man.Bas.Gaye.Sundar.Gaur.2.mp3"},{id:"33-v2",singer:"(2) रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Mere.Man.Bas.Gaye.Sundar.Gaur.mp3"}],35:[{id:"35-v1",singer:"नाम उपलब्ध नहीं",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Chaitanya.Charanon.Mein.mp3"}],39:[{id:"39-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Na.Janu.Kaun.Hoon.Kya.Hoon.2.mp3"}],40:[{id:"40-v1",singer:"कृष्णदास प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Hare.Krishna.Hare.Ram.Naam.Mukh.Bol.Re.Krishna.Das.Prabhuji.mp3"},{id:"40-v2",singer:"नाम उपलब्ध नहीं",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Hare.Krishna.Hare.Ram.Naam.Mukh.mp3"}],41:[{id:"41-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/9.Pyare.Kirtan.Mein.Mat.Sharmaya.Karo.2.mp3"}],42:[{id:"42-v1",singer:"(1) रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/12.Apne.Ko.Humne.Saunp.Diya.2.mp3"},{id:"42-v2",singer:"(2) रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Apne.Ko.Hamne.Soup.Diya.2.2.aac"}],45:[{id:"45-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Mere.Ghar.Aao.Shri.Gaur.Hari.Pyare.2.mp3"}],51:[{id:"51-v1",singer:"(1) मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Lage.vrindavan.niko.mp3"},{id:"51-v2",singer:"(2) मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/lage.vrindavan.niko.wav"},{id:"51-v3",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Lagat.Vrindavan.Niko.Ali.Mohe.Lagat.Vrindavan.Niko.2.mp3"}],54:[{id:"54-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/mai.yugal.naam.nidhi.payi.aac"},{id:"54-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Mai.Yugal.Naam.Nidhi.Payi.2.mp3"}],55:[{id:"55-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/bhajan.bina.chola.by.guru.maharaj.mp3"},{id:"55-v2",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/BHAJAN.BIN.MAMA.JI+.aac"},{id:"55-v3",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Bhajan.Bin.Chola.Tero.Bekam.2.mp3"}],60:[{id:"60-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Baaj.Rahi.Kis.Or.Muraliya.2.mp3"}],61:[{id:"61-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/vrandavan.ke.raja.dou.mp3"}],72:[{id:"72-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/2.Utho.Jeev.Jago.Jeev.2.mp3"}],78:[{id:"78-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Shri.Shyam.Charan.Sukh.Daai.Bhajan.Karo.Bhai.Shri.Maharaj.Ji.mp3"}],79:[{id:"79-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/12/Gazab.kar.dare.ri.ya.gaura.kirtan.ware.ne.m4a.mp3"}],85:[{id:"85-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/8.Gaur.Pyare.Ko.Jo.Nahi.Jana.Hai.2.mp3"}],87:[{id:"87-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/anchal.pasar.mangoo.1.aac"}],89:[{id:"89-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Hum.Chakar.Gaur.Pyare.Ke.2.mp3"}],91:[{id:"91-v1",singer:"(1) रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Santan.Ke.Sang.Laag.Re.Teri.Achhi.Banegi.2.mp3"},{id:"91-v2",singer:"(2) रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Santan.Ke.Sang.Lag.Re.2.aac"}],95:[{id:"95-v1",singer:"(1) मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/mera.gopal.giridhari.1.aac"},{id:"95-v2",singer:"(2) मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/mera.gopal.giridhari.aac"},{id:"95-v3",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Mera.Ghopal.Bablu.Ji.2.aac"}],99:[{id:"99-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Gaur.Hari.Sharanam.2.mp3"}],100:[{id:"100-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/khak.iss.duniya.pe.daali.jaegi.aac"}],103:[{id:"103-v1",singer:"भूधारी प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Gurudev.Kripa.Bindu.Diya.Bhudhary.Prabhuji.mp3"}],110:[{id:"110-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Radhe.Tere.Charanon.Ki.Gar.Dhool.Jo.Mil.Jaye.2.mp3"}],114:[{id:"114-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Prani.Bhaj.lee.mp3"},{id:"114-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Prani.Bhaj.Le.Radhe.Shyam.2.mp3"}],115:[{id:"115-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Maine.Bindiya.Sajai.Hai.Krishna.Naam.Ki.2.mp3"}],116:[{id:"116-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Mohe.Apni.Kar.Linhi.Sanwariya.Ne.Naina.Milaike.2.m4a"}],117:[{id:"117-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/madhav.madan.murari.aac"},{id:"117-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Jai.Madhav.Madan.Murari.Radhe.Shyam.Shyama.Shyam.2.mp3"}],119:[{id:"119-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Shyama.Shyam.Saloni.Surat.2.aac"},{id:"119-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/12/Shyama.Shyam.saloni.Surat.ko.shringar.basanti.hai.ver2.m4a.mp3"}],122:[{id:"122-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Braj.Ki.Raj.Param.Pavitra.-.Bablu.Ji.2.m4a"},{id:"122-v2",singer:"भूधारी प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Braj.Ki.Raj.Param.Pavitra.Bhudhary.Prabhuji.mp3"}],126:[{id:"126-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/bhajo.re.bhaiya.ram.govind.aac"},{id:"126-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Bhajo.Re.Bhaiya.Ram.Govind.Hari.2.mp3"}],133:[{id:"133-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Gaavat.Sur.Muni.Ved.Puran.2.m4a"}],138:[{id:"138-v1",singer:"ललिता माताजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Mohe.De.Darshan.Giridhari.Re.Lalita.Mataji.mp3"}],141:[{id:"141-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/avsar.bar.bar.nhi.aave.aac"}],146:[{id:"146-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Bhakt.Bhagwan.Ka.Rishta.Wo.Hai.2.mp3"}],148:[{id:"148-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Krishna.Govind.Gopal.Gaate.Chalo.2.mp3"}],151:[{id:"151-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Har.Ek.Se.Pooch.Lijiye.Ki.Chahta.Hai.Kya.2.m4a"}],154:[{id:"154-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/nachayo.bhakton.ne.aac"},{id:"154-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Nana.Bhanti.Nachayo.Bhakton.2.mp3"}],155:[{id:"155-v1",singer:"विश्वम्भर प्रभुजी (विशु)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Hari.Ka.Bhajan.Karo.Vishu.mp3"},{id:"155-v2",singer:"(2) विश्वम्भर प्रभुजी (विशु)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Hari.Ka.Bhajan.mp3"}],157:[{id:"157-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Kon.Pave.Yako.Paar.By.Bablu.Ji.2.mp3"}],159:[{id:"159-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/He.Mere.Gurudev.Karuna.Karuna.Sindhu.Kijiye.2.mp3"},{id:"159-v2",singer:"भूधारी प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/He.Mere.Gurudev.Karuna.Karuna.Sindhu.Kijiye.Bhudhary.Prabhuji.mp3"}],175:[{id:"175-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Kesi.Pavan.Hai.Janm.Bhoomi.mp3"},{id:"175-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Kaisi.Pavan.Hai.Braj.Bhumi.By.Bablu.Ji.2.mp3"}],177:[{id:"177-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/13.Aisi.Holi.Machai.Hai.Jisne.2.mp3"}],182:[{id:"182-v1",singer:"मधुसूदन दास (मामाजी)-1",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Hori.Khelan.Aaye.Shyam.with.mridanga.1.mp3"},{id:"182-v2",singer:"मधुसूदन दास (मामाजी)-2",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Hori.Khelan.Aaye.Shyam.2.mp3"}],190:[{id:"190-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Holi.Mein.Kanha.Lal.Bhaye.2.mp3"}],205:[{id:"205-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/bajat.aaj.badhai.aac"}],209:[{id:"209-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/yasoda.ke.bhaye.nandlal.ho.aac"},{id:"209-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Yashoda.Ke.Bhaye.Nandlal.2.mp3"}],211:[{id:"211-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Baajat.Aaj.Badhai.Nand.Ghar.2.mp3"}],215:[{id:"215-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Jhula.Dare.Kunjan.Mein.Jhool.Rahe.Giridhari.2.mp3"},{id:"215-v2",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/jhola.dare.kunjan.me.2.aac"}],216:[{id:"216-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Jhoolaa.Julee.Yugal.Sarkar.aac"},{id:"216-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Jhula.Jhule.Bablu.Ji.2.aac"},{id:"216-v3",singer:"रसराज प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Jhoola.Jhoolen.Yugal.Kishor.Kinare.Yamuna.Ke.Rasraj.Prabhuji.mp3"}],217:[{id:"217-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Ab.aa.jao.kungan.me.kunj.bihari.ogg"},{id:"217-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Ab.Aa.Jao.Kunjan.Mein.Kunj.Bihari.2.mp3"}],219:[{id:"219-v1",singer:"(1) मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/jhula.jhul.rae.radhe.aur.sanwariya.mp3"},{id:"219-v2",singer:"(2) मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Jhool.jhool.rae.sanwariya.aac"}],220:[{id:"220-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/jhula.to.jhule.rani.radhika.mp3"}],227:[{id:"227-v1",singer:"(1) मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/aaj.dou.jhulat.kunj.majhar.mp3"},{id:"227-v2",singer:"(2) मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Jhoola.kunj.mazhar.mp3"}],230:[{id:"230-v1",singer:"गौरांग दास (बस्सी) प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/13/gauranga.ka.hai.mahotsav.gulabi.by.bassi.prg.mp3"}],231:[{id:"231-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/12/gaur.sundar.kodekhna.hai.to.babluji.mp3"},{id:"231-v2",singer:"गौरांग दास (बस्सी) प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/13/gaur.sundar.ko.dekhna.hai.to.by.bassi.prabhuji.mp3"}],233:[{id:"233-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Naam.Mahima.mp3"}],235:[{id:"235-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Vaishnava.Vandana.mp3"}],236:[{id:"236-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Hari.Haraye.Namah.by.Gurumaharaj.mp3"}],237:[{id:"237-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Jaya.Radhe.Jaya.Krishna.BY.Guru.Maharaj.mp3"}],238:[{id:"238-v1",singer:'(HD) श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Prem.Dhan.Lao.Kari.mp3"},{id:"238-v2",singer:'(SD) श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Prem.Dhan.Lao.Kari.Karuna.Prachur.Shri.Maharaj.Ji.mp3"},{id:"238-v3",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Prem.Dhan.Layo.Kari.Karuna.Prachur.2.mp3"}],240:[{id:"240-v1",singer:"भूधारी प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Kaun.Vidhi.Paun.Seva.Bhudhary.Prabhuji.mp3"}],241:[{id:"241-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Saparshad.Mahima.mp3"}],265:[{id:"265-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Aao.Sundar.Gaur.Tumhare.Kirtan.Mein.2.mp3"}],268:[{id:"268-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Dhoonte.hai.hoo.kaha.hai.kannhiya.mp3"}],269:[{id:"269-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Maha.Mantra.mp3"},{id:"269-v2",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज (नाम महिमा)',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Naam.Mahima.mp3"},{id:"269-v3",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज (बोलो कृष्ण)',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Bolo.Krishna.Bhajo.Krishna.BYguru.maharaj.mp3"},{id:"269-v4 ",singer:'मधुसूदन दास (मामाजी) - 1 "यशोमति नंदन" की धुन',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/mm9YashomatiNandan.Mahamantra.by.Mahesh.Prg.mp3"},{id:"269-v5",singer:"मधुसूदन दास (मामाजी) - महामंत्र 2 (Best)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/mm8M-1Mahesh.Prg.Mahamantra.Complete.mp3"},{id:"269-v6",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी) - 1",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Maha.Mantra.1.2.mp3"},{id:"269-v7",singer:"मधुसूदन दास (मामाजी) - महामंत्र 3",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/mm2FullVoice.Ecstatic.Mahamantra.by.Mahesh.Prg.mp3"},{id:"269-v8",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी) - 2",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Maha.Mantra.2.2.m4a"},{id:"269-v9",singer:'मधुसूदन दास (मामाजी) - 4 "झूला डरे कुंजन" की धुन',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/mm5JhulaDareKunjanMe.Mahamantra.By.Mahesh.Prg.mp3"},{id:"269-v10",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी) - 3",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Maha.Mantra.4.2.mp3"},{id:"269-v11",singer:"मधुसूदन दास (मामाजी) महामंत्र 5",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/mahamantra.aac"},{id:"269-v12",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी) - 4",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Maha.Mantra.5.2.mp3"}],270:[{id:"270-v1",singer:"मधुसूदन दास (मामाजी) - पंचतत्व",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/panchtava.mahamantra.aac"},{id:"270-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी) - पंचतत्व - 1",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Mahamantra.Bablu.Ji.2.aac"},{id:"270-v3",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी) - पंचतत्व - 2",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Panchtattva.Maha.Mantra.2.mp3"}],271:[{id:"271-v1",singer:"गोविंदा प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Jhool.Rahe.Jhula.Ghanshyam.Kadam.Govind.Prg.Khurai.mp3"}],274:[{id:"274-v1",singer:"मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Holi.me.barjori.me.aac"}],281:[{id:"281-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/12/kis.kisko.apna.prem.na.diya.gaur.ne.babluji.mp3"}],289:[{id:"289-v1",singer:"भूधारी प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/4/Nek.Aage.Aa.Shyam.Tope.Rang.Dalun.Bhudhary.Das.mp3"}],290:[{id:"290-v1",singer:"रसराज प्रभुजी",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/13/tyoharon.ka.tyohar.namanu.by.rasrajprg.mp3"}],301:[{id:"301-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Shad.Goswami.Ashtakam.mp3"}],302:[{id:"302-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Shachi.Tanaya.Ashtakam.mp3"}],303:[{id:"303-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Yugal.Kishor.Ashtakam.mp3"}],306:[{id:"306-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Jagannath.Ashtakam.mp3"}],307:[{id:"307-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Damodar.Ashtakam.mp3"}],310:[{id:"310-v1",singer:'(HD) श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/hd.Dashavatar.Stotra.mp3"},{id:"310-v2",singer:'(SD) श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/SD.Dasavatar.Strotra.MP3"}],315:[{id:"315-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Shikshashtakam.mp3"}],355:[{id:"355-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Mangal.Aarti.mp3"},{id:"355-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/1.Mangal.Aarti.Gaur.Kishor.2.mp3"}],357:[{id:"357-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Shringar.Aarti.mp3"}],358:[{id:"358-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Bhog.Aarti.mp3"},{id:"358-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/7.Bhog.Aarti.2.mp3"}],359:[{id:"359-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Mahaprasad.Mahima.mp3"}],360:[{id:"360-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Yashomati.Nandan.Brijvar.Nagar.mp3"},{id:"360-v2",singer:"(1) मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/Yashomati.Nandan.mp3"},{id:"360-v3",singer:"(2) मधुसूदन दास (मामाजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/2/YASOMATI.NANDAN.2.aac"},{id:"360-v4",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/10.Yashomati.Nandan.2.mp3"}],361:[{id:"361-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/11.Sandhya.Aarti.2.mp3"}],365:[{id:"365-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/15.Shayan.Aarti.2.mp3"}],366:[{id:"366-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Mangala.Tulsi.Aarti.mp3"},{id:"366-v2",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/14.Mangala.Tulsi.Aarti.2.mp3"}],412:[{id:"412-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Dhan.Mero.Nityanand.mp3"}],425:[{id:"425-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Yamuna.Pulin.Kadamba.Kanan.Mein.mp3"}],427:[{id:"427-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Avatar.Saar.Gaur.Avatar.mp3"}],429:[{id:"429-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Gaur.Na.Hote.Kaisi.Hoti.mp3"}],430:[{id:"430-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Param.Karuna.Sharan.Dou.Jan.mp3"}],432:[{id:"432-v1",singer:'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/9/Bhajahun.Re.Man.Shri.Nandanandan.Shri.Maharaj.Ji.mp3"}],452:[{id:"452-v1",singer:"रविंद्र कृष्ण दास (बबलू प्रभुजी)",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/3/Ab.To.Karuna.Karo.Vaishnav.Gosai.2.wav"}]},Zr={सूरदास:{deva:"सूरदासजी",iast:"Sūradās Jī"},तुलसीदास:{deva:"तुलसीदासजी",iast:"Tulasīdās Jī"},मीरा:{deva:"मीराबाईजी",iast:"Mīrābāī Jī"},कबीर:{deva:"कबीरदासजी",iast:"Kabīrdās Jī"},रसखान:{deva:"रसखानजी",iast:"Rasakhān Jī"},चन्द्रसखी:{deva:"चन्द्रसखीजी",iast:"Candrasakhī Jī"},चंद्रसखी:{deva:"चन्द्रसखीजी",iast:"Candrasakhī Jī"},"चंद्र सखी":{deva:"चन्द्रसखीजी",iast:"Candrasakhī Jī"},विद्यापति:{deva:"विद्यापतिजी",iast:"Vidyāpati Jī"},जयदेव:{deva:"जयदेव गोस्वामीजी",iast:"Jayadeva Gosvāmī Jī"},सूरज:{deva:"सूरजदासजी",iast:"Sūrajadās Jī"},नारायण:{deva:"नारायण दासजी",iast:"Nārāyaṇa Dās Jī"},सुखदास:{deva:"सुखदासजी",iast:"Sukhadās Jī"},ताजली:{deva:"ताज बेगम",iast:"Tāj Begam"},हरिदास:{deva:"स्वामी हरिदासजी",iast:"Svāmī Haridās Jī"},"हित हरिवंश":{deva:"हित हरिवंश महाप्रभु",iast:"Hita Harivaṃśa Mahāprabhu"},नागरिदास:{deva:"नागरिदासजी",iast:"Nāgaridās Jī"},"ललित लहैती":{deva:"ललित लहैतीजी",iast:"Lalit Lahaitī Jī"},ध्रुवदास:{deva:"ध्रुवदासजी",iast:"Dhruvadās Jī"},"रूप गोस्वामी":{deva:"रूपगोस्वामी जी",iast:"Rūpa Gosvāmī Jī"},सनातन:{deva:"सनातनगोस्वामी जी",iast:"Sanātana Gosvāmījī"},जीव:{deva:"जीवगोस्वामी जी",iast:"Jīva Gosvāmī Jī"},रघुनाथ:{deva:"रघुनाथदास गोस्वामी",iast:"Raghunātha Dāsa Gosvāmī"},कृष्णदास:{deva:"कृष्णदास कविराज गोस्वामी",iast:"Kṛṣṇadāsa Kavirāja Gosvāmī"},नरोत्तम:{deva:"नरोत्तमदास ठाकुर",iast:"Narottama Dāsa Ṭhākura"},विश्वनाथ:{deva:"विश्वनाथ चक्रवर्ती ठाकुर",iast:"Viśvanātha Cakravartī Ṭhākura"},बलदेव:{deva:"बलदेवविद्याभूषण जी",iast:"Baladeva Vidyābhūṣaṇa"},भक्तिविनोद:{deva:"भक्तिविनोद ठाकुर",iast:"Bhaktivinoda Ṭhākura"},जगन्नाथ:{deva:"जगन्नाथदास बाबाजी",iast:"Jagannātha Dāsa Bābājī Mahārāja"},"गौर किशोर":{deva:"गौरकिशोरदास बाबाजी",iast:"Gaura Kiśora Dāsa Bābājī Mahārāja"},"भक्ति सिद्धान्त":{deva:"भक्तिसिद्धान्त गोस्वामी जी",iast:"Bhaktisiddhānta Sarasvatī Gosvāmī Mahārāja"},सरस्वती:{deva:"भक्तिसिद्धान्त गोस्वामी जी",iast:"Bhaktisiddhānta Sarasvatī Gosvāmī Mahārāja"},श्रीनिवास:{deva:"श्रीनिवास आचार्य",iast:"Śrīnivāsa Ācārya"},श्यामानन्द:{deva:"श्यामानन्द प्रभु",iast:"Śyāmānanda Prabhu"},लोचन:{deva:"लोचनदासजी",iast:"Locanadās Jī"},वासुदेव:{deva:"वासुदेवघोषजी",iast:"Vāsudeva Ghoṣa Jī"},मुरारी:{deva:"मुरारीगुप्तजी",iast:"Murārigupta Jī"},गोविन्द:{deva:"गोविन्ददासजी",iast:"Govindadās Jī"},व्यास:{deva:"व्यासदासजी",iast:"Vyāsadās Jī"},नयनानन्द:{deva:"नयनानन्ददास",iast:"Nayanānanda Dāsa"},शेखर:{deva:"शेखरराय",iast:"Kavi Śekhara"},यदुनाथ:{deva:"यदुनाथ दास",iast:"Yadunātha Dāsa"},वृन्दावनदास:{deva:"वृन्दावनदास ठाकुर",iast:"Vṛndāvana Dāsa Ṭhākura"},शिवानन्द:{deva:"शिवानन्दसेन",iast:"Śivānanda Sena"},घनश्याम:{deva:"घनश्यामदास",iast:"Ghanayśyāma Dāsa"},मनोहर:{deva:"मनोहरदास",iast:"Manohara Dāsa"},राधावल्लभ:{deva:"राधावल्लभ दास जी",iast:"Rādhāvallabha Dāsa"},माधव:{deva:"माधवदास",iast:"Mādhava Dāsa"},परमानन्द:{deva:"परमानन्ददासजी",iast:"Paramānandadās Jī"},कुम्भन:{deva:"कुम्भनदासजी",iast:"Kumbhanadās Jī"},नरहरि:{deva:"नरहरि सरकार",iast:"Narahari Sarakāra"},वंशीवदन:{deva:"वंशीवदन ठाकुर",iast:"Vaṃśīvadana Ṭhākura"},विरही:{deva:"विरही जी महाराज",iast:"Śrī Virahī Mahārāja Jī"},बिरही:{deva:"विरही जी महाराज",iast:"Śrī Virahī Mahārāja Jī"},मधुसूदन:{deva:"मधुसूदनदास(मामाजी)",iast:"Madhusūdana Dās (Māmājī)"},"दास मधुसूदन":{deva:"मधुसूदनदास(मामाजी)",iast:"Madhusūdana Dās (Māmājī)"},"मधुसूदन दास":{deva:"मधुसूदनदास(मामाजी)",iast:"Madhusūdana Dās (Māmājī)"},घासीराम:{deva:"घासीराम दास जी",iast:"Ghāsīrāmadās Jī"},अभयराम:{deva:"अभयराम दास जी",iast:"Abhayarāma Dās Jī"},"कमल नैन":{deva:"कमलनैन दास जी",iast:"Kamalanainadās Jī"},"बृज निधि":{deva:"बृजनिधि जी",iast:"Bṛja Nidhi Jī"},बनवारी:{deva:"बनवारी दासजी",iast:"Banavārīdās Jī"},लोकनाथ:{deva:"लोकनाथदास गोस्वामीजी",iast:"Lokanātha Dāsa Gosvāmījī"},देवकीनंदन:{deva:"देवकीनंदन दास जी",iast:"Devakīnandanadās Jī"},"सरस माधुरी":{deva:"सरस माधुरी जी",iast:"Sarasa Mādhurī Jī"},नृसिंह:{deva:"देव नृसिंह दास जी",iast:"Deva Nṛsiṁha Dāsa"},पुरूषोत्तम:{deva:"पुरुषोत्तम दास जी",iast:"Puruṣottama Dāsa Jī"}},Cg={अ:"a",आ:"a",इ:"i",ई:"i",उ:"u",ऊ:"u",ऋ:"ri",ए:"ae",ऐ:"ae",ओ:"o",औ:"au",अं:"n",अः:"h",क:"k",ख:"kh",ग:"g",घ:"gh",ङ:"n",च:"ch",छ:"chh",ज:"j",झ:"jh",ञ:"n",ट:"t",ठ:"th",ड:"d",ढ:"dh",ण:"n",त:"t",थ:"th",द:"d",ध:"dh",न:"n",प:"p",फ:"ph",ब:"b",भ:"bh",म:"m",य:"y",र:"r",ल:"l",व:"v",श:"sh",ष:"sh",स:"s",ह:"h",क्ष:"ksh",त्र:"tr",ज्ञ:"gy",श्र:"shr","ा":"a","ि":"i","ी":"i","ु":"u","ू":"u","ृ":"ri","े":"e","ै":"ai","ो":"o","ौ":"au","ं":"n","ः":"h","्":"","़":"","ँ":"n"},s0={ā:"a",Ā:"a",ī:"i",Ī:"i",ū:"u",Ū:"u",ṛ:"ri",Ṛ:"ri",ṝ:"ri",Ṝ:"ri",ḹ:"l",Ḹ:"l",ḷ:"l",Ḷ:"l",e:"e",E:"e",ai:"ai",Ai:"ai",o:"o",O:"o",au:"au",Au:"au",ś:"sh",Ś:"sh",ṣ:"sh",Ṣ:"sh",ñ:"n",Ñ:"n",ṅ:"n",Ṅ:"n",ṇ:"n",Ṇ:"n",ṭ:"t",Ṭ:"t",ṭh:"th",Ṭh:"th",ḍ:"d",Ḍ:"d",ḍh:"dh",Ḍh:"dh",ṃ:"m",Ṃ:"m",ḥ:"h",Ḥ:"h",c:"ch",C:"ch"},Bg={अ:"a",आ:"ā",इ:"i",ई:"ī",उ:"u",ऊ:"ū",ऋ:"ṛ",ए:"e",ऐ:"ai",ओ:"o",औ:"au",अं:"ṃ",अः:"ḥ",क:"k",ख:"kh",ग:"g",घ:"gh",ङ:"ṅ",च:"c",छ:"ch",ज:"j",झ:"jh",ञ:"ñ",ट:"t",ठ:"ṭh",ड:"ḍ",ढ:"ḍh",ण:"ṇ",त:"t",थ:"th",द:"d",ध:"dh",न:"n",प:"p",फ:"ph",ब:"b",भ:"bh",म:"m",य:"y",र:"r",ल:"l",व:"v",श:"ś",ष:"ṣ",स:"s",ह:"h",क्ष:"kṣ",त्र:"tr",ज्ञ:"jñ",श्र:"śr","ा":"ā","ि":"i","ी":"ī","ु":"u","ू":"ū","ृ":"ṛ","े":"e","ै":"ai","ो":"o","ौ":"au","ं":"ṃ","ः":"ḥ","्":"","़":"","ँ":"m̐",ऽ:"'"},k0=c=>{const r=c.charCodeAt(0);return r>=2325&&r<=2361||r>=2392&&r<=2399},su=c=>{const r=c.charCodeAt(0);return r>=2366&&r<=2381||r===2402||r===2403},Zt=c=>c.toLowerCase().replace(/aa/g,"a").replace(/ae/g,"e").replace(/ai/g,"e").replace(/ee/g,"i").replace(/oo/g,"u").replace(/au/g,"o").replace(/ou/g,"o").replace(/[vw]/g,"b").replace(/sh/g,"s").replace(/z/g,"j").replace(/ph/g,"f").replace(/ri/g,"r").replace(/ru/g,"r").replace(/([a-z])\1/g,"$1").replace(/a$/,"").replace(/\s+/g," ").trim(),i0=(c,r)=>{if(c.length===0)return r.length;if(r.length===0)return c.length;if(Math.abs(c.length-r.length)>2)return 100;const f=[];for(let d=0;d<=r.length;d++)f[d]=[d];for(let d=0;d<=c.length;d++)f[0][d]=d;for(let d=1;d<=r.length;d++)for(let h=1;h<=c.length;h++)r.charAt(d-1)===c.charAt(h-1)?f[d][h]=f[d-1][h-1]:f[d][h]=Math.min(f[d-1][h-1]+1,Math.min(f[d][h-1]+1,f[d-1][h]+1));return f[r.length][c.length]},rs=(c,r)=>{if(c.includes(r))return!0;if(r.length>=3){const f=r.length>5?2:1;if(Math.abs(c.length-r.length)<=f&&i0(c,r)<=f)return!0;if(c.length>r.length){const d=c.substring(0,r.length);if(i0(d,r)<=f)return!0}}return!1},ua=c=>{let r="";const f=c.split("");for(let d=0;d<f.length;d++){const h=f[d],m=Cg[h];if(m!==void 0){if(r+=m,k0(h))if(d+1<f.length){const x=f[d+1];su(x)||(r+="a")}else r+="a"}else s0[h]!==void 0?r+=s0[h]:r+=h}return r},Po=c=>{let r="";const f=c.split("");for(let d=0;d<f.length;d++){const h=f[d],m=Bg[h];if(m!==void 0){if(r+=m,k0(h))if(d+1<f.length){const x=f[d+1];su(x)||(r+="a")}else r+="a"}else r+=h}return r},o0=c=>{if(!c)return"#";for(let r=0;r<c.length;r++){const f=c.charAt(r),d=f.charCodeAt(0);if(d>=2304&&d<=2431){if(d>=2406&&d<=2415||su(f))continue;return f}if(/[a-zA-Z]/.test(f))return f.toUpperCase()}return"#"},c0=Object.keys(Zr).sort((c,r)=>r.length-c.length),Og=c=>{const f=c.trim().split(`
`).map(h=>h.trim()).filter(h=>h.length>0).slice(-6).join(" "),d=f.match(/['"‘’]([^'"‘’]+)['"‘’]/);if(d){let h=d[1].trim();h=h.replace(/[\u200B-\u200D\uFEFF]/g,"");for(const m of c0)if(h.includes(m))return Zr[m];return{deva:h,iast:Po(h)}}for(const h of c0)if(f.includes(h))return Zr[h]},T0=(c,r,f)=>{if(!r||r.trim().length===0)return 0;if(c.songNumber&&r.trim()===c.songNumber)return 2e3;const d=r.toLowerCase().trim(),h=ua(d),m=Zt(h),x=m.split(/\s+/).filter(H=>H.length>0);let j=0;const _=(f==="iast"?c.titleIAST:c.title).toLowerCase(),L=ua(_),b=Zt(L);if(_===d||b===m)return 1e3;(_.startsWith(d)||b.startsWith(m))&&(j+=500),(_.includes(d)||b.includes(m))&&(j+=200);let S=0;const D=b.split(/\s+/);x.forEach(H=>{D.some(R=>rs(R,H))&&S++}),j+=S*50;const Q=f==="iast"?c.contentIAST:c.content;(c.searchIndex.includes(m)||Q.toLowerCase().includes(d))&&(j+=100);let U=0;return x.forEach(H=>{c.searchTokens.some(R=>rs(R,H))&&U++}),j+=U*10,j},zg=(c,r)=>{if(!r||r.trim().length===0)return 0;const f=r.toLowerCase().trim(),d=ua(f),h=Zt(d),m=h.split(/\s+/).filter(S=>S.length>0);let x=0;const j=c.title.toLowerCase(),z=ua(j),_=Zt(z);if(j===f||_===h)return 1e3;(j.startsWith(f)||_.startsWith(h))&&(x+=500),(j.includes(f)||_.includes(h))&&(x+=200);let L=0;const b=_.split(/\s+/);return m.forEach(S=>{b.some(D=>rs(D,S))&&L++}),x+=L*50,c.fileName.toLowerCase().includes(f)&&(x+=100),x},Pg=(c,r)=>{if(!r||r.trim().length===0)return 0;const f=r.toLowerCase().trim(),d=ua(f),h=Zt(d),m=h.split(/\s+/).filter(U=>U.length>0);let x=0;const j=c.title.toLowerCase(),z=ua(j),_=Zt(z);if(j===f||_===h)return 1e3;(j.startsWith(f)||_.startsWith(h))&&(x+=500),(j.includes(f)||_.includes(h))&&(x+=200);let L=0;const b=_.split(/\s+/);m.forEach(U=>{b.some(H=>rs(H,U))&&L++}),x+=L*50;const S=c.description.toLowerCase(),D=ua(S);return Zt(D).includes(h)&&(x+=100),c.date&&c.date.includes(f)&&(x+=300),x},kg=(c,r,f)=>{if(!r||r.trim().length<2)return null;const h=(f==="iast"?c.contentIAST:c.content).split(`
`),m=r.toLowerCase(),x=ua(m),j=Zt(x),z=j.split(/\s+/).filter(S=>S.length>0),_=S=>{const D=S.trim();if(!D)return 0;if(D.toLowerCase().includes(m))return 100;const Q=ua(D),U=Zt(Q);if(U.includes(j))return 80;const H=U.split(/[\s,।॥!?-]+/).filter(ee=>ee.length>0);let R=0;for(const ee of z)H.some(oe=>rs(oe,ee))&&R++;return R>0?50+Math.min(R/z.length*20,20):0};let L=null,b=0;for(const S of h){const D=_(S);D>b&&(b=D,L=S.trim())}return b>0?L:null},Co=c=>{var h;const f=c.replace(/।।/g,"॥").replace(/\|\|/g,"॥").split("###"),d=[];for(let m=1;m<f.length;m+=2){const x=f[m],j=f[m+1];if(x&&j!==void 0){let z=x.replace(/[\u200B-\u200D\uFEFF]/g,"");const _=z.trim().match(/^(\d+)[\s\.\-\)]/),L=_?_[1]:void 0;z=z.replace(/^[\s\d\u0966-\u096F\.\,\-\)\]\#\*]+/,"").trim();const b=j.trim().replace(/बिरही/g,"विरही");if(z){const S=Po(z),D=Po(b),U=((h=b.split(`
`).find(V=>V.trim().length>0))==null?void 0:h.trim())||z,H=Po(U),R=`${z} ${b}`,ee=ua(R),oe=Zt(ee),$=`${L||""} ${R.toLowerCase()} ${oe}`,G=ee.toLowerCase().split(/[\s,।॥!?-]+/).filter(V=>V.length>2).map(V=>Zt(V)),B=Array.from(new Set(G));let J=Og(b),I;L&&ss[L]?I=ss[L]:ss[z]&&(I=ss[z]),d.push({id:`bhajan-${Math.floor(m/2)}`,title:z,titleIAST:S,firstLine:U,firstLineIAST:H,content:b,contentIAST:D,searchIndex:$,searchTokens:B,author:J==null?void 0:J.deva,authorIAST:J==null?void 0:J.iast,audio:I,songNumber:L})}}}return d};var Yl=P0();const us=({text:c,highlight:r,className:f=""})=>{if(!r||!r.trim())return i.jsx("span",{className:f,children:c});const h=r.trim().split(/\s+/).filter(x=>x.length>0).map(x=>{const j=ua(x),z=Zt(j);return{term:x,normalized:z}}),m=c.split(/(\s+|[.,!?;:()।"'\-\u0964\u0965])/g);return i.jsx("span",{className:f,children:m.map((x,j)=>x?/^\s*$/.test(x)||/^[.,!?;:()।"'\-\u0964\u0965]+$/.test(x)?i.jsx("span",{children:x},j):h.some(({term:_,normalized:L})=>{if(x.toLowerCase().includes(_.toLowerCase()))return!0;const b=Zt(ua(x));return b===L?!0:b.length>2&&L.length>2?rs(b,L):!1})?i.jsx("mark",{className:"bg-yellow-300 dark:bg-yellow-600 text-black dark:text-white rounded-sm px-0.5 shadow-sm font-inherit",children:x},j):i.jsx("span",{children:x},j):null)})},Tg=({sortedKeys:c,onSelect:r,indexMode:f,onToggleMode:d,side:h="left"})=>c.length===0?null:Yl.createPortal(i.jsx("div",{className:`fixed top-[calc(5rem+env(safe-area-inset-top))] bottom-[calc(5rem+env(safe-area-inset-bottom))] landscape:top-[env(safe-area-inset-top)] landscape:bottom-[env(safe-area-inset-bottom)] z-20 flex flex-col items-start pointer-events-none ${h==="left"?"left-0 landscape:left-16":"right-0 landscape:right-20 items-end"}`,children:i.jsxs("div",{className:`h-full w-9 bg-saffron-50/90 dark:bg-slate-800/90 backdrop-blur-md shadow-sm border-saffron-200 dark:border-slate-700 flex flex-col pointer-events-auto overflow-hidden ${h==="left"?"border-r rounded-r-lg":"border-l rounded-l-lg"}`,children:[i.jsx("button",{onClick:m=>{m.stopPropagation(),d()},className:"flex-none h-9 w-full flex items-center justify-center bg-saffron-500 hover:bg-saffron-600 text-white font-bold text-lg shadow-sm z-10 transition-colors border-b border-saffron-600",title:f==="latin"?"Switch to Hindi Index":"Switch to English Index",children:i.jsx("span",{className:f==="latin"?"mt-0.5":"",children:f==="latin"?"अ":"A"})}),f==="latin"?i.jsx("div",{className:"flex-1 flex flex-col py-1 overflow-hidden",children:c.map(m=>i.jsx("button",{onClick:x=>{x.stopPropagation(),r(m)},className:"flex-1 max-h-8 w-full flex items-center justify-center text-[10px] font-bold text-slate-600 dark:text-slate-400 active:text-saffron-600 dark:active:text-saffron-400 transition-none select-none hover:bg-black/5 dark:hover:bg-white/5",children:m},m))}):i.jsxs("div",{className:"flex-1 overflow-y-auto no-scrollbar py-1 flex flex-col",children:[c.map(m=>i.jsx("button",{onClick:x=>{x.stopPropagation(),r(m)},className:"shrink-0 h-8 w-full flex items-center justify-center text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-saffron-600 dark:hover:text-saffron-400 active:bg-saffron-100 dark:active:bg-slate-700 transition-colors select-none",children:m},m)),i.jsx("div",{className:"h-8 shrink-0"})]})]})}),document.body),iu=[{id:"morning",label:"Morning Nitya Kriya",specificIds:["355","242","366","01","02","03","301","302","303","304","72","353","354","371","28","235","236","237","234","240"]},{id:"evening",label:"Evening Nitya Kriya",specificIds:["361","362","367","01","04","05","270","306","315","307","232","310"]},{id:"holi",label:"Holi / Phag",specificIds:["177","178","179","180","181","182","183","184","185","186","187","188","190","274","289","290"]},{id:"badhai",label:"Janmotsav / Badhai",specificIds:["192","193","198","205","213","206","207","210","195","204","203","206","212","200","201","202","209","211","194","438","288"]},{id:"jhula",label:"Jhulan / Sawan",specificIds:["267","208","215","216","217","218","219","220","221","222","223","224","225","226","227","228","229","271"]},{id:"aarti",label:"Aartis",specificIds:["355","356","357","358","359","360","361","362","363","364","365","366","367"],keywords:["आरती"]},{id:"ashtak",label:"Ashtakas & Stotras",specificIds:["272","273","301","302","303","304","305","306","307","308","309","315"],keywords:["अष्टक"]}];var v0;const Yr=((v0=iu.find(c=>c.id==="morning"))==null?void 0:v0.specificIds)||[];var x0;const Qr=((x0=iu.find(c=>c.id==="evening"))==null?void 0:x0.specificIds)||[],_g=c=>{const r=[],f=(c.title+" "+c.content).toLowerCase(),d=c.songNumber;return iu.forEach(h=>{let m=!1;h.specificIds&&d&&h.specificIds.includes(d)&&(m=!0),!m&&h.keywords&&h.keywords.some(x=>f.includes(x.toLowerCase()))&&(m=!0),m&&r.push(h.id)}),r},Mg=c=>{let r=c.replace(/^(\(\d+\)|\(HD\)|\(SD\))\s*/i,"").trim();return r.includes("रविंद्र")||r.includes("बबलू")?"रविंद्र कृष्ण दास (बबलू प्रभुजी)":r.includes("मधुसूदन")||r.includes("मामाजी")?"मधुसूदन दास (मामाजी खुरई)":r.includes("भक्तिशास्त्री")?'श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज':r.includes("ललित कृष्ण")||r.includes("लकी")?"ललित कृष्ण दास (लकी प्रभुजी)":r.includes("भूधारी")?"भूधारी प्रभुजी":r.includes("कृष्णदास")?"कृष्ण दास प्रभुजी":r.includes("रसराज")?"रसराज प्रभुजी":r.includes("गोविंदा")?"गोविंदा प्रभुजी":r.includes("गौरांग दास")&&r.includes("बस्सी")?"गौरांग दास (बस्सी प्रभुजी)":r.includes("ललिता")&&r.includes("माताजी")?"ललिता माताजी":r.includes("चौरसिया")?"चौरसिया प्रभुजी":r.includes("विश्वम्भर")||r.includes("विशु")?"विश्वम्भर दास (विशु प्रभुजी)":r},Nb=c=>{const r={},f=(h,m)=>{var z;const x=(z=h.singer)==null?void 0:z.trim();if(!x)return;const j=Mg(x);j!=="चौरसिया प्रभुजी"&&(r[j]||(r[j]=new Set),r[j].add(m))};Object.keys(ss).forEach(h=>{let m=null;const x=c.find(j=>j.songNumber===h);if(x)m=x.id;else{const j=c.find(z=>z.title===h);j&&(m=j.id)}m&&ss[h].forEach(z=>f(z,m))}),c.forEach(h=>{h.audio&&h.audio.forEach(m=>f(m,h.id))});const d=['श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज',"मधुसूदन दास (मामाजी खुरई)","रविंद्र कृष्ण दास (बबलू प्रभुजी)","ललिता माताजी","भूधारी प्रभुजी","ललित कृष्ण दास (लकी प्रभुजी)","रसराज प्रभुजी","गौरांग दास (बस्सी प्रभुजी)","विश्वम्भर दास (विशु प्रभुजी)"];return Object.keys(r).map(h=>({name:h,bhajanIds:Array.from(r[h])})).sort((h,m)=>{const x=d.indexOf(h.name),j=d.indexOf(m.name);return x!==-1&&j!==-1?x-j:x!==-1?-1:j!==-1?1:h.name.localeCompare(m.name,"hi")})},dt=(c="light")=>{if(typeof navigator<"u"&&navigator.vibrate)switch(c){case"heavy":navigator.vibrate(20);break;case"medium":navigator.vibrate(10);break;case"light":default:navigator.vibrate(5);break}},Hg=Ie.memo(({bhajan:c,script:r,searchQuery:f,onSelect:d})=>{const h=r==="iast"?c.titleIAST:c.title,m=kg(c,f,r),x=!!m,j=m||(r==="iast"?c.firstLineIAST:c.firstLine),z=c.author&&(r==="iast"&&c.authorIAST||c.author),_=()=>{dt("medium"),d(c)};return i.jsx("div",{className:"animate-fade-in-up",children:i.jsxs("button",{onClick:_,className:"w-full text-left p-5 bg-[#fdfbf7] dark:bg-slate-800 rounded-2xl shadow-sm border border-[#bc8d31]/20 active:scale-[0.98] transition-all duration-200 flex items-center gap-4 group hover:border-[#bc8d31]/60 hover:shadow-md",children:[i.jsxs("div",{className:"flex-1 min-w-0",children:[i.jsx("h3",{className:"text-xl font-hindi font-bold text-slate-800 dark:text-slate-100 truncate mb-1.5 leading-snug group-hover:text-[#bc8d31] transition-colors",children:i.jsx(us,{text:h,highlight:f})}),i.jsx("div",{className:"flex items-start gap-2",children:i.jsx("p",{className:`text-base font-hindi leading-snug line-clamp-2 ${x?"text-[#bc8d31]":"text-slate-500 dark:text-slate-400"}`,children:i.jsx(us,{text:j,highlight:f})})}),z&&i.jsx("div",{className:"mt-2 text-xs uppercase tracking-wide text-[#bc8d31] font-bold font-hindi",children:z})]}),i.jsx(y0,{className:"text-slate-300 dark:text-slate-600 shrink-0 group-hover:text-[#bc8d31] transition-colors",size:24})]})})}),Rg=Ie.memo(({bhajan:c,script:r,onSelect:f,paddingClass:d})=>{const h=r==="iast"?c.titleIAST:c.title,m=r==="iast"?c.firstLineIAST:c.firstLine,x=c.author&&(r==="iast"&&c.authorIAST||c.author),j=()=>{dt("medium"),f(c)};return i.jsx("li",{className:"animate-fade-in-up",children:i.jsx("button",{onClick:j,className:`w-full text-left py-5 active:bg-[#bc8d31]/5 dark:active:bg-slate-800/50 transition-all flex items-center justify-between group ${d}`,children:i.jsxs("div",{className:"flex-1 min-w-0",children:[i.jsx("h3",{className:"text-xl font-hindi font-bold text-slate-800 dark:text-slate-200 truncate leading-snug mb-1.5 group-hover:text-[#bc8d31] transition-colors",children:h}),i.jsxs("div",{className:"flex items-center gap-2 truncate",children:[x&&i.jsxs("span",{className:"text-xs uppercase tracking-wider text-[#bc8d31] font-bold shrink-0",children:[x," •"]}),i.jsx("p",{className:"text-sm text-slate-400 dark:text-slate-500 truncate font-hindi",children:m})]})]})})})}),Gg=({bhajans:c,onSelect:r,searchQuery:f,onSearchChange:d,script:h,indexMode:m,onIndexModeChange:x,azSliderSide:j,playlists:z,onCreatePlaylist:_,scrollBarSide:L="left",settingsLanguage:b="en",onSettingsLanguageChange:S})=>{const[D,Q]=y.useState("all"),[U,H]=y.useState(!1),[R,ee]=y.useState(!1),[oe,$]=y.useState(""),[ce,G]=y.useState(!1);y.useEffect(()=>{if(U){const Y=`filter-modal-${Date.now()}`;window.history.pushState({isPopup:!0,modalId:Y},"");const le=()=>{H(!1)};return window.addEventListener("popstate",le),()=>{var me;window.removeEventListener("popstate",le),((me=window.history.state)==null?void 0:me.modalId)===Y&&window.history.back()}}},[U]);const B={filterTitle:b==="hi"?"फ़िल्टर और संग्रह":"Filter & Collections",nityaKriya:b==="hi"?"नित्य क्रिया":"Nitya Kriya",morning:b==="hi"?"प्रातः (Morning)":"Morning",evening:b==="hi"?"सायं (Evening)":"Evening",collections:b==="hi"?"मेरे संग्रह":"My Collections",customList:b==="hi"?"कस्टम सूची":"Custom List",listName:b==="hi"?"सूची का नाम":"List Name",add:b==="hi"?"जोड़ें":"Add",categories:b==="hi"?"श्रेणियाँ":"Categories",allBhajans:b==="hi"?"सभी भजन":"All Bhajans",badhai:b==="hi"?"बधाई / जन्मोत्सव":"Badhai / Janmotsav",holi:b==="hi"?"होली / फाग":"Holi / Phag",jhula:b==="hi"?"झूलन / सावन":"Jhulan / Sawan",aarti:b==="hi"?"आरतियाँ":"Aartis",ashtak:b==="hi"?"अष्टक और स्तोत्र":"Ashtakas & Stotras",morningNitya:b==="hi"?"प्रातः नित्य क्रिया":"Morning Nitya Kriya",eveningNitya:b==="hi"?"सायं नित्य क्रिया":"Evening Nitya Kriya",searchPlaceholder:b==="hi"?"खोजें (Hinglish)..":"Search (Hinglish)..."},J=y.useMemo(()=>{if(D==="all")return c;if(D==="morning"){const Y=new Set(Yr);return c.filter(le=>le.songNumber&&Y.has(le.songNumber))}if(D==="evening"){const Y=new Set(Qr);return c.filter(le=>le.songNumber&&Y.has(le.songNumber))}if(D.startsWith("playlist-")){const Y=D.replace("playlist-",""),le=z.find(me=>me.id===Y);return le?c.filter(me=>le.items.includes(me.id)):[]}return c.filter(Y=>_g(Y).includes(D))},[c,D,z]),I=y.useMemo(()=>{const Y={};return[...J].sort((me,fe)=>{if(D==="morning")return Yr.indexOf(me.songNumber||"")-Yr.indexOf(fe.songNumber||"");if(D==="evening")return Qr.indexOf(me.songNumber||"")-Qr.indexOf(fe.songNumber||"");if(D!=="all"){const ue=parseInt(me.songNumber||"0"),je=parseInt(fe.songNumber||"0");if(ue>0&&je>0)return ue-je}return m==="devanagari"?me.title.localeCompare(fe.title,"hi"):me.titleIAST.localeCompare(fe.titleIAST)}).forEach(me=>{const fe=[];if(D!=="all")fe.push(Je(D));else if(m==="latin"){const ue=o0(me.title),je={ऐ:["A","E"],ए:["E"],औ:["A","O"],ओ:["O"],ज्ञ:["G","J"],क्ष:["K"],ऋ:["R"]};if(je[ue])fe.push(...je[ue]);else{const mt=me.titleIAST.charAt(0).toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),q=/^[A-Z]/.test(mt)?mt:"#";fe.push(q)}}else{const ue=o0(me.title),je={आ:"अ",ई:"इ",ऊ:"उ",ऐ:"ए",औ:"ओ"};fe.push(je[ue]||ue)}fe.forEach(ue=>{Y[ue]||(Y[ue]=[]),Y[ue].includes(me)||Y[ue].push(me)})}),Y},[J,m,D,b]),V=y.useMemo(()=>Object.keys(I).sort((Y,le)=>D!=="all"?0:Y==="#"?1:le==="#"?-1:Y.localeCompare(le,m==="devanagari"?"hi":"en")),[I,m,D]),ze=Y=>{dt("light");const le=document.getElementById(`section-${Y}`);le&&le.scrollIntoView({behavior:"smooth",block:"start"})},be=j==="left"?"pl-12 pr-4":"pr-12 pl-4",Ue=j==="left"?"pl-12 pr-4":"pr-12 pl-4";function Je(Y){if(Y.startsWith("playlist-")){const le=Y.replace("playlist-",""),me=z.find(fe=>fe.id===le);return me?me.name:B.customList}switch(Y){case"morning":return B.morningNitya;case"evening":return B.eveningNitya;case"holi":return B.holi;case"jhula":return B.jhula;case"badhai":return B.badhai;case"aarti":return B.aarti;case"ashtak":return B.ashtak;default:return B.allBhajans}}const Ce=()=>{oe.trim()&&(_(oe.trim()),$(""),ee(!1))},C=({type:Y,label:le,icon:me})=>i.jsxs("button",{onClick:()=>{Q(Y),H(!1),dt("light")},className:`w-full flex items-center justify-between p-3 rounded-xl transition-all ${D===Y?"bg-[#bc8d31]/10 dark:bg-slate-800 border border-[#bc8d31]/40":"hover:bg-[#bc8d31]/5 dark:hover:bg-slate-800 border border-transparent"}`,children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsx("div",{className:`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${D===Y?"bg-[#bc8d31]/20 text-[#bc8d31] dark:bg-slate-700":"bg-slate-100 dark:bg-slate-800 text-slate-400"}`,children:me}),i.jsx("span",{className:`font-bold text-sm ${D===Y?"text-[#bc8d31]":"text-slate-600 dark:text-slate-300"}`,children:le})]}),D===Y&&i.jsx(ql,{size:18,className:"text-[#bc8d31]"})]}),ne=D!=="all"?"sticky top-0 z-20 shadow-sm":"relative";return i.jsxs("div",{className:"relative pb-2",children:[(ce||f.trim().length>0)&&i.jsxs("div",{className:`sticky top-0 z-30 bg-[#fdfbf7]/95 dark:bg-slate-900/95 backdrop-blur-md py-2 border-b border-[#bc8d31]/20 flex items-center gap-2 ${Ue} animate-in slide-in-from-top-2 duration-200`,children:[i.jsx(os,{className:"text-[#bc8d31]",size:20}),i.jsx("input",{autoFocus:!0,className:"flex-1 bg-transparent outline-none py-2 text-slate-900 dark:text-white placeholder:text-slate-400 font-medium",placeholder:B.searchPlaceholder,value:f,onChange:Y=>d(Y.target.value)}),i.jsx("button",{onClick:()=>{d(""),G(!1)},className:"p-2 text-slate-400 hover:text-red-500 transition-colors",children:i.jsx(Ct,{size:20})})]}),!f.trim()&&!ce&&D!=="all"&&i.jsxs("div",{className:`${ne} bg-[#fdfbf7]/95 dark:bg-slate-900/95 backdrop-blur-md py-3 border-b border-[#bc8d31]/20 flex justify-between items-center ${Ue}`,children:[i.jsxs("div",{className:"flex items-center gap-2",children:[D!=="all"&&i.jsx("button",{onClick:()=>Q("all"),className:"p-1.5 bg-[#bc8d31]/10 hover:bg-[#bc8d31]/20 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-full transition-colors",children:i.jsx(Ct,{size:14,className:"text-[#bc8d31] dark:text-[#bc8d31]"})}),i.jsx("span",{className:`text-sm font-bold uppercase tracking-wider ${D!=="all"?"text-[#bc8d31]":"text-slate-500"}`,children:Je(D)})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("button",{onClick:()=>{dt("light"),G(!0)},className:"p-2 rounded-full transition-all active:scale-95 bg-[#bc8d31]/10 text-[#bc8d31] dark:bg-slate-800 hover:bg-[#bc8d31]/20",children:i.jsx(os,{size:16})}),i.jsx("button",{onClick:()=>H(!0),className:`p-2 rounded-full transition-all active:scale-95 ${D!=="all"?"bg-[#bc8d31]/10 text-[#bc8d31] dark:bg-slate-800":"bg-white dark:bg-slate-800 text-slate-500 border border-slate-200"}`,children:i.jsx(Gr,{size:16})})]})]}),!f.trim()&&!ce&&D==="all"&&V.length>0&&i.jsx("div",{className:`sticky top-0 z-20 flex justify-end h-0 overflow-visible pointer-events-none ${Ue}`,children:i.jsxs("div",{className:"py-2 pointer-events-auto flex items-center gap-2",children:[i.jsx("button",{onClick:()=>{dt("light"),G(!0)},className:"p-3 rounded-full text-[#bc8d31]/80 hover:text-[#bc8d31] hover:bg-[#bc8d31]/10 transition-colors bg-[#fdfbf7]/90 dark:bg-slate-900/90 shadow-sm border border-[#bc8d31]/20 backdrop-blur-sm",children:i.jsx(os,{size:20})}),i.jsx("button",{onClick:()=>{dt("light"),H(!0)},className:"p-3 rounded-full text-[#bc8d31]/80 hover:text-[#bc8d31] hover:bg-[#bc8d31]/10 transition-colors bg-[#fdfbf7]/90 dark:bg-slate-900/90 shadow-sm border border-[#bc8d31]/20 backdrop-blur-sm",children:i.jsx(Gr,{size:20})})]})}),f.trim()?i.jsx("div",{className:"pt-2 px-3 pb-20 space-y-3",children:c.length===0?i.jsxs("div",{className:"flex flex-col items-center justify-center h-48 text-slate-400",children:[i.jsx(il,{className:"w-12 h-12 opacity-20 mb-2"}),i.jsx("p",{children:"No matches found"})]}):c.map(Y=>i.jsx(Hg,{bhajan:Y,script:h,searchQuery:f,onSelect:r},Y.id))}):i.jsx("div",{className:"px-0 space-y-4",children:V.length===0?i.jsxs("div",{className:"flex flex-col items-center justify-center h-64 text-slate-400",children:[i.jsx(Gr,{className:"w-12 h-12 opacity-20 mb-2"}),i.jsx("p",{children:"No bhajans in this category"}),D.startsWith("playlist-")&&i.jsx("p",{className:"text-xs mt-2",children:"Add songs from the reader view"})]}):V.map(Y=>i.jsxs("div",{id:`section-${Y}`,className:"scroll-mt-28",children:[D==="all"&&i.jsx("div",{className:`sticky top-0 z-10 bg-[#fdfbf7]/95 dark:bg-slate-950/95 backdrop-blur-md py-2 border-b border-dashed border-[#bc8d31]/30 text-[#bc8d31] text-sm font-black uppercase tracking-widest flex items-center justify-between ${Ue}`,children:i.jsx("span",{className:"bg-[#bc8d31]/10 dark:bg-slate-800 w-8 h-8 flex items-center justify-center rounded-lg shadow-sm border border-[#bc8d31]/20 dark:border-slate-700",children:Y})}),i.jsx("ul",{className:"divide-y divide-slate-100 dark:divide-slate-800/50",children:I[Y].map(le=>i.jsx(Rg,{bhajan:le,script:h,onSelect:r,paddingClass:be},le.id))})]},Y))}),!f&&D==="all"&&i.jsx(Tg,{sortedKeys:V,onSelect:ze,indexMode:m,onToggleMode:()=>{dt("light"),x(m==="latin"?"devanagari":"latin")},side:j}),U&&Yl.createPortal(i.jsx("div",{className:"fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200",children:i.jsxs("div",{className:"bg-[#fdfbf7] dark:bg-slate-900 w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl shadow-2xl animate-in slide-in-from-bottom duration-300 max-h-[85vh] flex flex-col border border-[#bc8d31]/20",children:[i.jsxs("div",{className:"flex items-center justify-between p-5 border-b border-[#bc8d31]/20 bg-[#fdfbf7] dark:bg-slate-900 rounded-t-3xl",children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsx("h3",{className:"font-bold text-lg text-[#bc8d31] dark:text-white",children:B.filterTitle}),S&&i.jsxs("button",{onClick:()=>{dt("light"),S(b==="en"?"hi":"en")},className:"flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#bc8d31]/10 dark:bg-slate-800 text-[#bc8d31] dark:text-[#bc8d31] hover:bg-[#bc8d31]/20 transition-colors",children:[i.jsx(S0,{size:14}),i.jsx("span",{className:"text-xs font-bold uppercase",children:b==="en"?"HI":"EN"})]})]}),i.jsx("button",{onClick:()=>H(!1),className:"p-2 bg-[#bc8d31]/10 dark:bg-slate-800 rounded-full text-[#bc8d31] hover:bg-[#bc8d31]/20 transition-colors",children:i.jsx(Ct,{size:20})})]}),i.jsx("div",{className:`flex-1 overflow-y-auto ${L==="left"?"left-scrollbar":""} p-5 space-y-6`,children:i.jsxs("div",{dir:L==="left"?"ltr":void 0,children:[i.jsxs("div",{className:"mb-6",children:[i.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase mb-3 px-1 tracking-wider",children:B.nityaKriya}),i.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[i.jsxs("button",{onClick:()=>{Q("morning"),H(!1)},className:`p-4 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 shadow-sm ${D==="morning"?"bg-[#bc8d31]/10 border-[#bc8d31]/40 text-[#bc8d31]":"bg-white dark:bg-slate-800 border-[#bc8d31]/20 text-slate-500 hover:border-[#bc8d31]/40"}`,children:[i.jsx(A0,{size:28,className:D==="morning"?"text-[#bc8d31]":"text-[#bc8d31]/70"}),i.jsx("span",{className:"text-xs font-bold",children:B.morning})]}),i.jsxs("button",{onClick:()=>{Q("evening"),H(!1)},className:`p-4 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 shadow-sm ${D==="evening"?"bg-[#bc8d31]/10 border-[#bc8d31]/40 text-[#bc8d31]":"bg-white dark:bg-slate-800 border-[#bc8d31]/20 text-slate-500 hover:border-[#bc8d31]/40"}`,children:[i.jsx(w0,{size:28,className:D==="evening"?"text-[#bc8d31]":"text-[#bc8d31]/70"}),i.jsx("span",{className:"text-xs font-bold",children:B.evening})]})]})]}),i.jsxs("div",{className:"mb-6",children:[i.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase mb-3 px-1 tracking-wider",children:B.collections}),i.jsxs("div",{className:"flex flex-wrap gap-2",children:[z.map(Y=>i.jsx("button",{onClick:()=>{Q(`playlist-${Y.id}`),H(!1)},className:`px-4 py-2 rounded-full text-xs font-bold border transition-colors shadow-sm ${D===`playlist-${Y.id}`?"bg-[#bc8d31]/10 text-[#bc8d31] border-[#bc8d31]/40":"bg-white dark:bg-slate-800 text-slate-500 border-[#bc8d31]/20 hover:bg-[#bc8d31]/5"}`,children:Y.name},Y.id)),R?i.jsxs("div",{className:"flex gap-1 w-full animate-in fade-in mt-1",children:[i.jsx("input",{autoFocus:!0,className:"flex-1 px-4 py-2 rounded-full text-xs bg-white dark:bg-slate-800 outline-none border border-[#bc8d31]/40 text-[#bc8d31] placeholder:text-[#bc8d31]/50 shadow-sm",placeholder:B.listName,value:oe,onChange:Y=>$(Y.target.value)}),i.jsx("button",{onClick:Ce,className:"px-4 py-2 bg-[#bc8d31] text-white rounded-full text-xs font-bold shadow-md hover:brightness-110",children:B.add}),i.jsx("button",{onClick:()=>ee(!1),className:"px-2 text-slate-400 hover:text-red-500",children:i.jsx(Ct,{size:16})})]}):i.jsxs("button",{onClick:()=>ee(!0),className:"px-4 py-2 rounded-full text-xs font-bold bg-[#bc8d31]/10 text-[#bc8d31] border border-[#bc8d31]/30 flex items-center gap-1 hover:bg-[#bc8d31]/20 transition-colors",children:[i.jsx(ui,{size:14})," ",B.customList]})]})]}),i.jsxs("div",{children:[i.jsx("h4",{className:"text-xs font-bold text-slate-400 uppercase mb-3 px-1 tracking-wider",children:B.categories}),i.jsxs("div",{className:"space-y-2",children:[i.jsx(C,{type:"all",label:B.allBhajans,icon:i.jsx(cs,{size:20})}),i.jsx(C,{type:"badhai",label:B.badhai,icon:i.jsx(V1,{size:20})}),i.jsx(C,{type:"holi",label:B.holi,icon:i.jsx(X1,{size:20})}),i.jsx(C,{type:"jhula",label:B.jhula,icon:i.jsx(I1,{size:20})}),i.jsx(C,{type:"aarti",label:B.aarti,icon:i.jsx(N0,{size:20})}),i.jsx(C,{type:"ashtak",label:B.ashtak,icon:i.jsx(Z1,{size:20})})]})]})]})})]})}),document.body)]})},Lg=()=>i.jsxs("div",{className:"fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat",style:{backgroundImage:"url(/background.png)"},children:[i.jsx("div",{className:"absolute inset-3 border border-[#bc8d31]/40 rounded-sm pointer-events-none"}),i.jsx("div",{className:"absolute inset-4 border border-[#bc8d31]/30 rounded-sm pointer-events-none"}),i.jsx("style",{children:`
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
        @keyframes fill-color {
          from { fill-opacity: 0; }
          to { fill-opacity: 1; }
        }
        .animate-draw {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: dash 1.5s cubic-bezier(0.35, 0, 0.25, 1) forwards;
        }
        .animate-draw-fill {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: dash 1.5s cubic-bezier(0.35, 0, 0.25, 1) forwards, fill-color 0.8s ease-out 1s forwards;
        }
        .animate-fade-up-delay {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out 0.5s forwards;
        }
        .animate-fade-up-delay-2 {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out 0.8s forwards;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}),i.jsxs("div",{className:"relative z-10 flex flex-col items-center gap-10 w-full px-8",children:[i.jsxs("div",{className:"relative drop-shadow-xl mb-4",children:[i.jsx("div",{className:"absolute inset-0 bg-[#fdfbf7]/50 blur-2xl rounded-full scale-150 animate-pulse-slow"}),i.jsxs("svg",{viewBox:"0 0 100 220",className:"h-36 w-auto relative z-10",children:[i.jsx("path",{d:"M30 10v85q0 40 20 40t20-40V10",fill:"transparent",stroke:"#bc8d31",strokeWidth:"4",strokeLinecap:"round",className:"animate-draw",style:{filter:"drop-shadow(0 2px 4px rgba(0,0,0,0.1))"}}),i.jsx("path",{d:"M50 135 C28 135, 20 165, 50 200 C80 165, 72 135, 50 135 Z",fill:"#bc8d31",fillOpacity:"0",stroke:"#bc8d31",strokeWidth:"4",strokeLinecap:"round",className:"animate-draw-fill",style:{filter:"drop-shadow(0 2px 4px rgba(0,0,0,0.1))"}})]})]}),i.jsx("div",{className:"w-full max-w-sm p-[3px] border border-[#bc8d31]/70 shadow-lg animate-fade-up-delay bg-[#fdfbf7]/10 backdrop-blur-[2px]",children:i.jsxs("div",{className:"border border-[#bc8d31]/70 py-6 px-4 flex flex-col items-center justify-center text-center",children:[i.jsx("h1",{className:"text-5xl font-logo tracking-wide text-[#bc8d31] leading-none mb-4",children:"Shree Chaitanya"}),i.jsx("div",{className:"w-24 h-[1.5px] bg-[#bc8d31] mb-4"}),i.jsx("h2",{className:"text-sm font-sans font-semibold tracking-[0.25em] text-[#bc8d31] uppercase",children:"Prem Bhakti Sangh"})]})}),i.jsxs("div",{className:"flex gap-4 mt-8 opacity-0 animate-fade-up-delay-2",style:{animationDelay:"1.2s"},children:[i.jsx("div",{className:"w-3.5 h-3.5 bg-white border-[2.5px] border-[#bc8d31] rounded-full animate-bounce shadow-md",style:{animationDuration:"1s"}}),i.jsx("div",{className:"w-3.5 h-3.5 bg-white border-[2.5px] border-[#bc8d31] rounded-full animate-bounce shadow-md",style:{animationDelay:"0.2s",animationDuration:"1s"}}),i.jsx("div",{className:"w-3.5 h-3.5 bg-white border-[2.5px] border-[#bc8d31] rounded-full animate-bounce shadow-md",style:{animationDelay:"0.4s",animationDuration:"1s"}})]})]})]}),$r=vn("App",{web:()=>Fe(()=>import("./web-i9DPAvAE.js"),__vite__mapDeps([0,1])).then(c=>new c.AppWeb)}),Ug=({isOpen:c,onClose:r,onOpenAbout:f,onOpenDonate:d,onHome:h,onOpenDownloaded:m,onOpenPrivacy:x,onOpenOnboarding:j,scrollBarSide:z="left",settingsLanguage:_})=>{const[L,b]=y.useState(navigator.onLine),[S,D]=y.useState(!1),[Q,U]=y.useState("v3.0.0"),H={en:{title:"Shree Chaitanya Prem Bhakti Sangh",subtitle:"Official App",home:"Home",donate:"Donate",downloads:"Downloads / Offline",about:"About CPBS",privacy:"Privacy Policy",feedback:"Feedback / Queries",feedbackSub:"(replied within a day)",online:"Online",offline:"Offline Mode",howToUse:"How to use App",appTour:"App Tour",tourDesc:"Know the features",watchVideo:"Watch Video Demo",videoDesc:"Watch on YouTube",cancel:"Cancel",open:"Open"},hi:{title:"श्री चैतन्य प्रेम भक्ति संघ",subtitle:"आधिकारिक ऐप",home:"होम",donate:"सहयोग करें",downloads:"डाउनलोड्स / ऑफलाइन",about:"परिचय (CPBS)",privacy:"गोपनीयता नीति",feedback:"सुझाव / संपर्क",feedbackSub:"(एक दिन में उत्तर)",online:"ऑनलाइन",offline:"ऑफलाइन",howToUse:"उपयोग कैसे करें",appTour:"ऐप परिचय (टूर)",tourDesc:"फीचर्स और सुविधाएँ जानें",watchVideo:"वीडियो डेमो देखें",videoDesc:"यूट्यूब पर वीडियो देखें",cancel:"रद्द करें",open:"खोलें"}}[_];y.useEffect(()=>{const ee=()=>{b(navigator.onLine)};return window.addEventListener("online",ee),window.addEventListener("offline",ee),(async()=>{try{const $=await $r.getInfo();U(`v${$.version}`)}catch($){console.warn("Could not fetch app version:",$)}})(),()=>{window.removeEventListener("online",ee),window.removeEventListener("offline",ee)}},[]),y.useEffect(()=>{c||D(!1)},[c]),y.useEffect(()=>{if(S){const ee=`help-modal-${Date.now()}`;window.history.pushState({isPopup:!0,modalId:ee},"");const oe=()=>D(!1);return window.addEventListener("popstate",oe),()=>{var $;window.removeEventListener("popstate",oe),(($=window.history.state)==null?void 0:$.modalId)===ee&&window.history.back()}}},[S]);const R=()=>{window.open("https://wa.me/917049304733","_blank")};return i.jsxs(i.Fragment,{children:[i.jsx("div",{className:`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${c?"opacity-100":"opacity-0 pointer-events-none"}`,onClick:r}),i.jsxs("div",{className:`fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-[#fdfbf7] dark:bg-slate-900 z-50 shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${c?"translate-x-0":"-translate-x-full"}`,children:[i.jsxs("div",{onClick:f,className:"relative h-56 landscape:h-auto landscape:min-h-[100px] bg-gradient-to-br from-[#fdfbf7] via-[#f4ebd8] to-[#e8d5b5] dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex flex-col justify-end landscape:justify-center p-6 pt-[calc(3.5rem+env(safe-area-inset-top))] landscape:p-4 landscape:pt-[calc(1rem+env(safe-area-inset-top))] cursor-pointer hover:brightness-105 active:brightness-95 transition-all group shrink-0 border-b-[1.5px] border-[#bc8d31]/40",children:[i.jsx("div",{className:"absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-multiply dark:opacity-10 dark:mix-blend-screen",style:{backgroundImage:`url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`}}),i.jsxs("div",{className:"relative z-10 flex flex-col landscape:flex-row landscape:items-center landscape:gap-3",children:[i.jsx("div",{className:"mb-3 landscape:mb-0 transform group-hover:scale-105 transition-transform duration-300 origin-left shrink-0 drop-shadow-sm",children:i.jsxs("svg",{viewBox:"0 0 100 220",className:"h-16 w-auto landscape:h-12",children:[i.jsx("path",{d:"M30 10v85q0 40 20 40t20-40V10",fill:"transparent",stroke:"#bc8d31",strokeWidth:"10",strokeLinecap:"round"}),i.jsx("path",{d:"M50 135 C28 135, 20 165, 50 200 C80 165, 72 135, 50 135 Z",fill:"#bc8d31",stroke:"#bc8d31",strokeWidth:"4",strokeLinecap:"round"})]})}),i.jsxs("div",{className:"flex-1 min-w-0 flex flex-col",children:[i.jsx("h2",{className:"text-[#bc8d31] text-3xl landscape:text-lg tracking-wide leading-none group-hover:translate-x-1 transition-transform",style:{fontFamily:'"Kaushan Script", cursive'},children:"Shree Chaitanya"}),i.jsx("div",{className:"w-16 h-[1.5px] bg-[#bc8d31]/80 my-2 group-hover:translate-x-1 transition-transform"}),i.jsx("p",{className:"text-[#bc8d31] text-[0.65rem] font-sans font-bold tracking-[0.25em] uppercase group-hover:translate-x-1 transition-transform delay-75",children:"Prem Bhakti Sangh"})]})]})]}),i.jsx("button",{onClick:r,className:"absolute top-[calc(2.5rem+env(safe-area-inset-top))] right-4 landscape:top-2 landscape:right-2 p-2 text-[#bc8d31]/70 hover:text-[#bc8d31] hover:bg-[#bc8d31]/10 rounded-full transition-colors z-20",children:i.jsx(Ct,{className:"w-6 h-6 landscape:w-5 landscape:h-5"})}),i.jsx("div",{className:`flex-1 overflow-y-auto bg-[#fdfbf7] dark:bg-slate-950 ${z==="left"?"left-scrollbar":""}`,children:i.jsxs("div",{dir:z==="left"?"ltr":void 0,className:"p-4 space-y-1",children:[i.jsx(ls,{icon:i.jsx(j0,{}),label:H.donate,onClick:d}),i.jsx(ls,{icon:i.jsx(ol,{}),label:H.downloads,onClick:m}),i.jsx("div",{className:"h-px bg-[#bc8d31]/20 my-2 mx-2"}),i.jsx(ls,{icon:i.jsx(D0,{}),label:H.about,onClick:f}),i.jsx(ls,{icon:i.jsx($1,{}),label:H.privacy,onClick:x}),i.jsx(ls,{icon:i.jsx(F1,{}),label:H.howToUse,onClick:()=>D(!0)}),i.jsx("div",{className:"h-px bg-[#bc8d31]/20 my-2 mx-2"}),i.jsx(ls,{icon:i.jsx(W1,{}),label:H.feedback,subtext:H.feedbackSub,onClick:R})]})}),i.jsx("div",{className:"p-4 text-center text-xs text-[#bc8d31]/50 font-medium pb-[calc(1rem+env(safe-area-inset-bottom))] landscape:py-2 border-t border-[#bc8d31]/20 bg-[#fdfbf7] dark:bg-slate-950 shrink-0",children:Q})]}),S&&i.jsx("div",{className:"fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200",children:i.jsxs("div",{className:"bg-[#fdfbf7] dark:bg-slate-800 w-full max-w-xs rounded-2xl shadow-2xl p-6 animate-in zoom-in-95 relative border border-[#bc8d31]/20",children:[i.jsx("button",{onClick:()=>D(!1),className:"absolute top-4 right-4 p-1 text-slate-400 hover:text-[#bc8d31] transition-colors",children:i.jsx(Ct,{size:20})}),i.jsx("h3",{className:"text-xl font-bold text-[#bc8d31] mb-6 text-center",children:H.howToUse}),i.jsxs("div",{className:"space-y-4",children:[i.jsxs("button",{onClick:()=>{D(!1),j&&(j(),r())},className:"w-full flex items-center gap-4 p-4 bg-white dark:bg-slate-700/50 rounded-xl border border-[#bc8d31]/20 hover:border-[#bc8d31]/60 transition-all group active:scale-95 shadow-sm",children:[i.jsx("div",{className:"w-12 h-12 rounded-full bg-[#bc8d31]/10 flex items-center justify-center text-[#bc8d31] group-hover:scale-110 transition-transform",children:i.jsx(lu,{size:24})}),i.jsxs("div",{className:"text-left",children:[i.jsx("h4",{className:"font-bold text-slate-700 dark:text-slate-200 group-hover:text-[#bc8d31] transition-colors",children:H.appTour}),i.jsx("p",{className:"text-xs text-slate-500 dark:text-slate-400",children:H.tourDesc})]})]}),i.jsxs("button",{onClick:()=>{window.open("https://youtube.com/shorts/fClTshoimkI?feature=share","_blank")},className:"w-full flex items-center gap-4 p-4 bg-white dark:bg-slate-700/50 rounded-xl border border-[#bc8d31]/20 hover:border-red-400 transition-all group active:scale-95 shadow-sm",children:[i.jsx("div",{className:"w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/30 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform",children:i.jsx(_o,{size:24,className:"ml-1"})}),i.jsxs("div",{className:"text-left",children:[i.jsx("h4",{className:"font-bold text-slate-700 dark:text-slate-200 group-hover:text-red-500 transition-colors",children:H.watchVideo}),i.jsx("p",{className:"text-xs text-slate-500 dark:text-slate-400",children:H.videoDesc})]})]})]})]})})]})},ls=({icon:c,label:r,subtext:f,onClick:d})=>i.jsxs("button",{onClick:d,className:"w-full flex items-center gap-4 p-3 rounded-xl hover:bg-[#bc8d31]/5 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all text-left group border border-transparent hover:border-[#bc8d31]/20 hover:shadow-[0_2px_8px_rgba(188,141,49,0.05)]",children:[i.jsx("div",{className:"w-10 h-10 rounded-full bg-[#bc8d31]/10 dark:bg-slate-800 flex items-center justify-center text-[#bc8d31]/70 group-hover:text-[#bc8d31] dark:group-hover:text-[#bc8d31] group-hover:bg-[#bc8d31]/20 dark:group-hover:bg-slate-700 transition-all group-hover:scale-110 shrink-0",children:Ie.cloneElement(c,{size:20})}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("div",{className:"font-bold text-slate-600 dark:text-slate-300 group-hover:text-[#bc8d31] transition-colors truncate",children:r}),f&&i.jsx("div",{className:"text-xs text-slate-400 font-medium truncate group-hover:text-[#bc8d31]/70",children:f})]})]}),qg=({activeTab:c,onTabChange:r,devMode:f,settingsLanguage:d})=>{const h={en:{home:"Home",bhajans:"Bhajans",authors:"Authors",books:"Books",lectures:"Audio",library:"Library"},hi:{home:"होम",bhajans:"भजन",authors:"रचयिता",books:"ग्रंथ",lectures:"ऑडियो",library:"लाइब्रेरी"}}[d],m=x=>{c!==x&&(dt("light"),r(x))};return i.jsx("div",{className:"fixed bottom-0 left-0 right-0 z-30 pointer-events-none p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] landscape:top-0 landscape:bottom-0 landscape:right-0 landscape:left-auto landscape:w-20 landscape:h-full landscape:pb-0 landscape:pt-0 landscape:pr-[env(safe-area-inset-right)]",children:i.jsxs("nav",{className:"relative bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 backdrop-blur-xl border-2 border-[#d4af37] rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] pointer-events-auto max-w-lg mx-auto landscape:h-full landscape:w-full landscape:flex-col landscape:justify-center landscape:rounded-none landscape:border-l landscape:border-t-0 landscape:border-r-0 landscape:border-b-0 landscape:max-w-none overflow-hidden",children:[i.jsx("div",{className:"absolute inset-0 opacity-30 pointer-events-none mix-blend-multiply",style:{backgroundImage:`url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`}}),i.jsxs("div",{className:"relative flex items-center justify-around h-16 landscape:h-full landscape:flex-col landscape:gap-4 landscape:py-4",children:[i.jsx(ns,{iconUrl:"/Homeicon.png",label:h.home,active:c==="home",onClick:()=>m("home")}),i.jsx(ns,{iconUrl:"/Bhajan.png",label:h.bhajans,active:c==="songs",onClick:()=>m("songs")}),f&&i.jsx(ns,{icon:i.jsx(eg,{}),label:h.authors,active:c==="authors",onClick:()=>m("authors")}),i.jsx(ns,{iconUrl:"/Audio.png",label:h.lectures,active:c==="lectures",onClick:()=>m("lectures")}),i.jsx(ns,{iconUrl:"/Books.png",label:h.books,active:c==="books",onClick:()=>m("books")}),i.jsx(ns,{iconUrl:"/Library.png",label:h.library,active:c==="library",onClick:()=>m("library")})]})]})})},ns=({icon:c,iconUrl:r,label:f,active:d,onClick:h})=>i.jsxs("button",{onClick:h,className:`flex-1 flex flex-col items-center justify-center w-full h-full transition-all duration-300 group ${d?"text-[#1e3a8a] dark:text-blue-300":"text-slate-400 dark:text-slate-500"}`,children:[i.jsxs("div",{className:`p-1.5 rounded-2xl transition-all duration-300 relative ${d?"-translate-y-1":"group-hover:-translate-y-0.5"}`,children:[r?i.jsx("img",{src:r,alt:f,className:`w-6 h-6 transition-all duration-300 ${d?"brightness-100 drop-shadow-[0_0_8px_rgba(212,175,55,0.6)] scale-110":"brightness-75 grayscale opacity-70"}`}):Ie.cloneElement(c,{size:24,strokeWidth:d?2.5:2,className:d?"drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]":""}),d&&i.jsx("div",{className:"absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#d4af37] rounded-full shadow-[0_0_8px_rgba(212,175,55,0.8)]"})]}),i.jsx("span",{className:`text-[10px] font-bold mt-0.5 tracking-tight transition-all duration-300 ${d?"opacity-100 font-extrabold text-[#1e3a8a] dark:text-blue-200":"opacity-0 scale-0 h-0 overflow-hidden"}`,style:d?{fontFamily:'"Kaushan Script", cursive'}:{},children:f})]}),Kg="BhaktiAppDB",Yg=1,ds="files",_0=()=>new Promise((c,r)=>{const f=indexedDB.open(Kg,Yg);f.onerror=()=>r(f.error),f.onsuccess=()=>c(f.result),f.onupgradeneeded=d=>{const h=d.target.result;h.objectStoreNames.contains(ds)||h.createObjectStore(ds)}}),r0=async(c,r)=>{const f=await _0();return new Promise((d,h)=>{const j=f.transaction(ds,"readwrite").objectStore(ds).put(r,c);j.onsuccess=()=>d(),j.onerror=()=>h(j.error)})},Fr=async c=>{const r=await _0();return new Promise((f,d)=>{const x=r.transaction(ds,"readonly").objectStore(ds).get(c);x.onsuccess=()=>f(x.result||null),x.onerror=()=>d(x.error)})},u0=async c=>!!await Fr(c),Qg="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",Jg="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js",ou="pdfjs_lib_main",cu="pdfjs_lib_worker",Vg=async()=>{const c=await u0(ou),r=await u0(cu);return c&&r},d0=async c=>{if(Le.isNativePlatform()){const r=await nu.get({url:c,responseType:"blob"});if(r.status!==200)throw new Error(`Native fetch failed: ${r.status}`);const f=r.data,d=r.headers["Content-Type"]||"text/javascript",h=atob(f),m=new Array(h.length);for(let j=0;j<h.length;j++)m[j]=h.charCodeAt(j);const x=new Uint8Array(m);return new Blob([x],{type:d})}else{const r=await fetch(c);if(!r.ok)throw new Error(`Web fetch failed: ${r.status}`);return await r.blob()}},Xg=async c=>{try{c&&c("Downloading PDF Engine Core...");const r=await d0(Qg);await r0(ou,r),c&&c("Downloading PDF Worker...");const f=await d0(Jg);await r0(cu,f),c&&c("Engine downloaded successfully.")}catch(r){throw console.error("Error downloading PDF engine:",r),r}},jb=async()=>{if(window.pdfjsLib)return;const c=await Fr(ou),r=await Fr(cu);if(!c||!r)throw new Error("PDF Engine not found in offline storage.");const f=URL.createObjectURL(c),d=URL.createObjectURL(r);return new Promise((h,m)=>{const x=document.createElement("script");x.src=f,x.onload=()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc=d,h()},x.onerror=j=>m(j),document.body.appendChild(x)})},f0=c=>{if(c===0)return"0 B";const r=1024,f=["B","KB","MB","GB"],d=Math.floor(Math.log(c)/Math.log(r));return parseFloat((c/Math.pow(r,d)).toFixed(1))+" "+f[d]},Ig=({books:c,onSelect:r,searchQuery:f="",activeDownloads:d={},onDownload:h,settingsLanguage:m="en"})=>{const[x,j]=y.useState(null),[z,_]=y.useState([]),[L,b]=y.useState(!1),[S,D]=y.useState(!1),[Q,U]=y.useState(""),H={noBooks:m==="hi"?"कोई किताब नहीं मिली":"No books found",trySearch:m==="hi"?"कोई अन्य शब्द खोजें":"Try a different search term",readerReady:m==="hi"?"रीडर तैयार है":"Reader Ready",readerMissing:m==="hi"?"रीडर अनुपलब्ध":"Reader Missing",engineCached:m==="hi"?"पीडीएफ इंजन ऑफलाइन उपलब्ध है।":"PDF Engine is cached offline.",downloadEngine:m==="hi"?"ऑफलाइन पढ़ने के लिए इंजन डाउनलोड करें।":"Download engine to read offline.",loading:m==="hi"?"लोड हो रहा है...":"Loading...",downloadLib:m==="hi"?"रीडर डाउनलोड करें":"Download Reader",initializing:m==="hi"?"शुरू हो रहा है...":"Initializing...",failed:m==="hi"?"विफल। इंटरनेट जाँचें।":"Failed. Check internet.",headerTitle:m==="hi"?"ग्रंथ और साहित्य":"Books & Literature",headerDesc:m==="hi"?"ऑफलाइन पढ़ने के लिए डाउनलोड करें।":"Download to read offline. Direct Drive/GitHub Links.",offline:m==="hi"?"ऑफलाइन":"Offline",openBook:m==="hi"?"किताब खोलें":"Open Book",downloadRequired:m==="hi"?"डाउनलोड आवश्यक":"Download Required",downloadedMsg:m==="hi"?"डाउनलोड हो चुकी है, ऑफलाइन पढ़ें।":"is downloaded and ready to read offline.",mustDownload:m==="hi"?"इसे पढ़ने के लिए डाउनलोड करना आवश्यक है।":"You must download this to read it.",size:m==="hi"?"साइज़:":"Size:",cancel:m==="hi"?"रद्द करें":"Cancel",readNow:m==="hi"?"अभी पढ़ें":"Read Now",download:m==="hi"?"डाउनलोड":"Download",troubleOpening:m==="hi"?"किताब नहीं खुल रही?":"Book Not Opening?",downloadIssues:m==="hi"?"डाउनलोड में समस्या?":"Download issues?",readTitle:m==="hi"?"किताब पढ़ें":"Read Book",downloadTitle:m==="hi"?"डाउनलोड करें":"Download to Read"},R=()=>{try{const B=JSON.parse(localStorage.getItem("cpbs_downloaded_books")||"[]");_(B)}catch{}};y.useEffect(()=>(R(),window.addEventListener("storage",R),ee(),()=>window.removeEventListener("storage",R)),[]),y.useEffect(()=>{if(x){const B=`book-modal-${Date.now()}`;window.history.pushState({isPopup:!0,modalId:B},"");const J=()=>{j(null)};return window.addEventListener("popstate",J),()=>{var I;window.removeEventListener("popstate",J),((I=window.history.state)==null?void 0:I.modalId)===B&&window.history.back()}}},[x]);const ee=async()=>{const B=await Vg();b(B)},oe=async()=>{try{D(!0),U(H.initializing),await Xg(B=>U(B)),b(!0),U("")}catch(B){console.error(B),U(H.failed)}finally{D(!1)}},$=async(B,J)=>{B==null||B.stopPropagation(),!L&&!S&&oe(),h&&h(J)},ce=B=>{j(B)},G=()=>{if(!x)return;z.includes(x.id)?r(x):$(null,x),j(null)};return c.length===0?i.jsxs("div",{className:"flex flex-col items-center justify-center h-[60vh] text-slate-400 p-8 text-center animate-fade-in-up",children:[i.jsx(E0,{className:"w-16 h-16 opacity-30 mb-4 text-[#bc8d31]"}),i.jsx("p",{className:"text-lg font-medium",children:H.noBooks}),f&&i.jsx("p",{className:"text-sm opacity-70 mt-2",children:H.trySearch})]}):i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"pb-2 pt-2 px-2",children:[i.jsxs("div",{className:"mb-4 bg-[#fdfbf7] dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-[#bc8d31]/30 flex justify-between items-start gap-4 relative overflow-hidden",children:[i.jsx("div",{className:"absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-multiply dark:opacity-10 dark:mix-blend-screen",style:{backgroundImage:`url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`}}),i.jsxs("div",{className:"flex-1 min-w-0 relative z-10",children:[i.jsxs("h2",{className:"text-lg font-bold text-[#bc8d31] font-hindi flex items-center gap-2",style:{fontFamily:'"Kaushan Script", cursive'},children:[i.jsx(Kl,{className:"w-5 h-5"}),H.headerTitle]}),i.jsx("p",{className:"text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium",children:H.headerDesc})]}),!L&&i.jsxs("button",{onClick:oe,disabled:S,className:"shrink-0 flex items-center gap-1.5 px-3 py-2 bg-[#bc8d31] hover:brightness-110 text-white rounded-lg text-xs font-bold shadow-sm transition-all active:scale-95 disabled:opacity-50 relative z-10",children:[S?i.jsx(tg,{size:14,className:"animate-spin"}):i.jsx(ol,{size:14}),i.jsx("span",{children:S?H.loading:H.downloadLib})]})]}),i.jsx("div",{className:"space-y-2",children:c.map((B,J)=>{const I=z.includes(B.id),V=d[B.id],ze=V!==void 0,be=(V==null?void 0:V.progress)||0,Ue={animationDelay:`${J*40}ms`};return i.jsx("div",{className:"animate-fade-in-up opacity-0 fill-mode-forwards",style:Ue,children:i.jsxs("div",{className:"w-full flex items-center p-4 rounded-2xl border border-transparent hover:bg-[#bc8d31]/5 dark:hover:bg-slate-800/60 transition-colors gap-3 group relative",children:[i.jsx("div",{className:`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors ${I?"bg-[#bc8d31]/20 dark:bg-slate-700 text-[#bc8d31]":"bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-[#bc8d31] group-hover:bg-[#bc8d31]/10 dark:group-hover:bg-slate-700"}`,children:ze?i.jsx(Xr,{size:22,className:"animate-spin text-[#bc8d31]"}):I?i.jsx(ql,{size:22}):i.jsx(Kl,{size:22})}),i.jsxs("div",{className:"flex-1 min-w-0",onClick:()=>ce(B),children:[i.jsx("h3",{className:"font-hindi font-bold text-slate-700 dark:text-slate-200 text-base leading-snug group-hover:text-[#bc8d31] transition-colors cursor-pointer",children:i.jsx(us,{text:B.title,highlight:f})}),ze?i.jsxs("div",{className:"mt-1",children:[i.jsx("div",{className:"h-1 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mb-1",children:i.jsx("div",{className:"h-full bg-[#bc8d31] transition-all duration-300",style:{width:`${be}%`}})}),i.jsxs("p",{className:"text-[10px] text-[#bc8d31] font-mono font-bold flex justify-between",children:[i.jsxs("span",{children:[Math.round(be),"%"]}),V.total>0&&i.jsxs("span",{children:[f0(V.loaded)," / ",f0(V.total)]})]})]}):i.jsxs("p",{className:"text-xs text-slate-400 dark:text-slate-500 mt-0.5 truncate flex items-center gap-1 font-medium",children:[i.jsx(us,{text:B.fileName,highlight:f}),B.displaySize&&i.jsx("span",{className:"text-[10px] opacity-70 border-l border-slate-300 dark:border-slate-600 pl-1 ml-1",children:B.displaySize}),I&&i.jsx("span",{className:"text-[#bc8d31] flex items-center gap-0.5 ml-1 text-[9px] uppercase tracking-wider font-bold",children:H.offline})]})]}),i.jsx("div",{className:"shrink-0 flex items-center gap-2 z-10 pl-2",children:ze?i.jsx("div",{className:"w-10 h-10 flex items-center justify-center"}):I?i.jsx("button",{onClick:()=>r(B),className:"w-10 h-10 flex items-center justify-center bg-[#bc8d31] text-white hover:brightness-110 rounded-full transition-all active:scale-95 shadow-sm",title:H.readTitle,children:i.jsx(ag,{size:20})}):i.jsx("button",{onClick:Je=>$(Je,B),className:"w-10 h-10 flex items-center justify-center bg-slate-100 dark:bg-slate-700 text-slate-400 hover:text-[#bc8d31] hover:bg-[#bc8d31]/10 dark:hover:bg-slate-600 rounded-full transition-colors active:scale-95",title:H.downloadTitle,children:i.jsx(ol,{size:20})})})]})},B.id)})})]}),x&&Yl.createPortal(i.jsx("div",{className:"fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200",children:i.jsx("div",{className:"bg-[#fdfbf7] dark:bg-slate-800 w-full max-w-xs rounded-2xl shadow-2xl p-6 transform scale-100 transition-all animate-in zoom-in-95 duration-200 border border-[#bc8d31]/20",children:i.jsxs("div",{className:"flex flex-col items-center text-center",children:[i.jsx("div",{className:"w-14 h-14 rounded-full flex items-center justify-center mb-4 animate-pop bg-[#bc8d31]/10 text-[#bc8d31] border border-[#bc8d31]/30",children:z.includes(x.id)?i.jsx(Kl,{size:28}):i.jsx(ol,{size:28})}),i.jsx("h3",{className:"text-lg font-bold text-[#bc8d31] dark:text-white mb-2",children:z.includes(x.id)?H.openBook:H.downloadRequired}),i.jsx("div",{className:"text-sm text-slate-600 dark:text-slate-300 mb-6",children:z.includes(x.id)?i.jsxs("p",{children:[i.jsx("strong",{children:x.title})," ",H.downloadedMsg]}):i.jsxs("p",{children:[H.mustDownload," ",i.jsx("br",{})," ",i.jsx("strong",{children:x.title}),x.displaySize&&i.jsxs("span",{className:"block mt-2 font-bold text-xs text-[#bc8d31]",children:[H.size," ",x.displaySize]})]})}),i.jsxs("div",{className:"flex gap-3 w-full",children:[i.jsx("button",{onClick:()=>j(null),className:"flex-1 py-2.5 text-slate-600 dark:text-slate-300 font-bold bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-xl transition-colors active:scale-95 border border-slate-200 dark:border-slate-600",children:H.cancel}),i.jsx("button",{onClick:G,className:"flex-1 py-2.5 text-white font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95 bg-[#bc8d31] hover:brightness-110",children:z.includes(x.id)?H.readNow:H.download})]}),x.url&&i.jsxs("div",{className:"mt-4 pt-4 border-t border-[#bc8d31]/20 w-full",children:[i.jsx("p",{className:"text-[10px] text-slate-400 mb-2 uppercase tracking-wide font-bold",children:z.includes(x.id)?H.troubleOpening:H.downloadIssues}),i.jsxs("div",{className:"flex gap-2",children:[x.secondaryUrl&&i.jsxs("button",{onClick:()=>{window.open(x.secondaryUrl,"_blank"),j(null)},className:"flex-1 py-2.5 bg-[#bc8d31]/5 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center justify-center gap-1 hover:bg-[#bc8d31]/10 transition-colors border border-[#bc8d31]/20",children:[i.jsx(Ir,{size:14})," GitHub"]}),i.jsxs("button",{onClick:()=>{window.open(x.url,"_blank"),j(null)},className:"flex-1 py-2.5 bg-[#bc8d31]/10 dark:bg-slate-700/50 text-[#bc8d31] dark:text-[#bc8d31] rounded-xl text-xs font-bold flex items-center justify-center gap-1 hover:bg-[#bc8d31]/20 transition-colors border border-[#bc8d31]/20",children:[i.jsx(Ir,{size:14})," Drive"]})]})]})]})})}),document.body)]})},Wr="cpbs_file_sizes",ko={},Zg=c=>{if(ko[c])return ko[c];try{const r=JSON.parse(localStorage.getItem(Wr)||"{}");if(r[c])return ko[c]=r[c],r[c]}catch{}return null},M0=(c,r)=>{if(!(r<=0)){ko[c]=r;try{const f=JSON.parse(localStorage.getItem(Wr)||"{}");f[c]=r,localStorage.setItem(Wr,JSON.stringify(f))}catch{}}},$g=async c=>{try{const r=/github\.com\/([^/]+)\/([^/]+)\/releases\/download\/([^/]+)\/(.+)$/,f=c.match(r);if(!f)return null;const[d,h,m,x,j]=f,z=decodeURIComponent(j),_=`https://api.github.com/repos/${h}/${m}/releases/tags/${x}`,L=await fetch(_);if(!L.ok)return null;const b=await L.json();if(b.assets&&Array.isArray(b.assets)){b.assets.forEach(D=>{D.browser_download_url&&D.size&&M0(D.browser_download_url,D.size)});const S=b.assets.find(D=>D.name===z);return S?S.size:null}return null}catch(r){return console.warn("GitHub API check failed",r),null}},eu=async c=>{try{if(!c)return 0;const r=Zg(c);if(r)return r;if(c.includes("github.com")&&c.includes("/releases/download/")){const h=await $g(c);if(h)return h}const f=h=>{const m=h["Content-Range"]||h["content-range"]||h["Content-range"];if(m){const j=m.split("/");if(j.length>1)return parseInt(j[1],10)||0}const x=h["Content-Length"]||h["content-length"]||h["Content-length"];return parseInt(x,10)||0};let d=0;if(Le.isNativePlatform())try{const h=await nu.request({method:"GET",url:c,headers:{Range:"bytes=0-0"}});d=f(h.headers)}catch(h){console.warn("Native size fetch failed",h)}else try{const h=await fetch(c,{method:"HEAD"});if(h.ok){const m=h.headers.get("Content-Length");m&&(d=parseInt(m,10))}}catch{try{const m=`https://corsproxy.io/?${encodeURIComponent(c)}`,x=await fetch(m,{method:"HEAD"});x.ok&&(d=parseInt(x.headers.get("Content-Length")||"0",10))}catch{}}return d>0&&M0(c,d),d}catch(r){return console.warn("Failed to fetch file size:",r),0}},Fg=c=>{if(!c||isNaN(c)||c===0)return"Size Unknown";const r=1024,f=["B","KB","MB","GB"],d=Math.floor(Math.log(c)/Math.log(r));return parseFloat((c/Math.pow(r,d)).toFixed(1))+" "+f[d]},ru="cpbs-audio-cache-v1",uu="cpbs_downloaded_tracks",Mo="audio_tracks",du=c=>`track-${c}.mp3`,is=c=>{if(!c)return"";if(c.includes("drive.google.com")||c.includes("docs.google.com")){let r="";const f=c.match(/\/d\/([a-zA-Z0-9_-]+)/);if(f&&f[1])r=f[1];else{const d=c.match(/[?&]id=([a-zA-Z0-9_-]+)/);d&&d[1]&&(r=d[1])}if(r)return`https://docs.google.com/uc?export=download&id=${r}`}return c},fu=()=>{try{return JSON.parse(localStorage.getItem(uu)||"[]")}catch{return[]}},Wg=c=>fu().includes(c),ep=async()=>{if(Le.isNativePlatform())try{await Ta.mkdir({path:Mo,directory:_a.Data,recursive:!0})}catch{}},tp=async(c,r,f,d,h)=>{try{const m=is(c.url);if(f&&h&&f(0,0,h),Le.isNativePlatform()){await ep();const j=`${Mo}/${du(c.id)}`;let z=h||0;z===0&&(z=await eu(m)),z===0&&(z=5e6),f&&f(1,0,z);let _=0;const L=setInterval(()=>{if(_<z*.95){_+=z*.05;const b=_/z*100;f&&f(b,Math.floor(_),z)}},500);try{const b=await Ta.downloadFile({path:j,directory:_a.Data,url:m,recursive:!0});if(clearInterval(L),!b.path)throw new Error("Path empty");f&&f(100,z,z)}catch(b){return clearInterval(L),console.error("Native audio download failed",b),!1}}else{let j=null;const z=[m,`https://corsproxy.io/?${encodeURIComponent(m)}`,`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(m)}`];for(const L of z){if(d!=null&&d.aborted)throw new Error("Aborted");try{const b=await fetch(L,{signal:d});if(b.ok){const S=b.headers.get("content-length"),D=S?parseInt(S,10):h||0;if(!b.body)j=await b.blob();else{const Q=b.body.getReader(),U=[];let H=0;for(;;){const{done:R,value:ee}=await Q.read();if(R)break;if(U.push(ee),H+=ee.length,f){const oe=D?H/D*100:0;f(oe,H,D)}}j=new Blob(U)}break}}catch(b){if(b.name==="AbortError")throw b}}if(!j)return!1;f&&f(100,j.size,j.size),await(await caches.open(ru)).put(c.url,new Response(j))}const x=fu();if(!x.includes(c.id)){const j=[...x,c.id];localStorage.setItem(uu,JSON.stringify(j)),window.dispatchEvent(new Event("storage"))}return!0}catch(m){return m.name!=="AbortError"&&console.error("Download failed:",m),!1}},ap=async c=>{try{if(!Le.isNativePlatform()){const f=await(await caches.open(ru)).match(c);if(f){const d=await f.blob();return URL.createObjectURL(d)}}return null}catch{return null}},lp=async c=>{if(!Le.isNativePlatform())return null;try{const r=`${Mo}/${du(c)}`,f=await Ta.getUri({path:r,directory:_a.Data});return Le.convertFileSrc(f.uri)}catch{return null}},np=async(c,r)=>{try{if(Le.isNativePlatform())try{await Ta.deleteFile({path:`${Mo}/${du(c)}`,directory:_a.Data})}catch{}else try{await(await caches.open(ru)).delete(r)}catch{}const d=fu().filter(h=>h!==c);localStorage.setItem(uu,JSON.stringify(d)),window.dispatchEvent(new Event("storage"))}catch(f){console.error("Delete process failed:",f)}},sp=({katha:c,kirtan:r,onSelect:f,searchQuery:d="",activeDownloads:h={},onDownloadTrack:m,settingsLanguage:x})=>{const[j,z]=y.useState("kirtan"),[_,L]=y.useState(null),[b,S]=y.useState([]),D={en:{kathaTab:"Katha",kirtanTab:"Kirtans",noKatha:"No katha found",noKirtan:"No kirtans found",trySearch:"Try a different search term",tracks:"Tracks",audioTrack:"Audio Track",download:"Download Audio"},hi:{kathaTab:"कथा",kirtanTab:"कीर्तन",noKatha:"कोई कथा नहीं मिली",noKirtan:"कोई कीर्तन नहीं मिला",trySearch:"कोई अन्य शब्द खोजें",tracks:"ट्रैक",audioTrack:"ऑडियो ट्रैक",download:"ऑडियो डाउनलोड करें"}}[x],Q=j==="katha"?c:r,U=j==="katha"?D.noKatha:D.noKirtan,H=()=>{try{const $=JSON.parse(localStorage.getItem("cpbs_downloaded_tracks")||"[]");S($)}catch{}};y.useEffect(()=>(H(),window.addEventListener("storage",H),()=>window.removeEventListener("storage",H)),[]);const R=($,ce,G)=>{$.stopPropagation(),m&&m(ce,G)},ee=async $=>{S(ce=>ce.filter(G=>G!==$.id)),await np($.id,$.url),setTimeout(H,100)},oe=($,ce)=>{$.stopPropagation(),L(G=>G===ce?null:ce)};return i.jsxs("div",{className:"pb-2 pt-2",children:[i.jsx("div",{className:"px-4 mb-4",children:i.jsxs("div",{className:"flex bg-[#bc8d31]/10 dark:bg-slate-800 p-1 rounded-xl border border-[#bc8d31]/20",children:[i.jsxs("button",{onClick:()=>z("kirtan"),className:`flex-1 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${j==="kirtan"?"bg-[#fdfbf7] dark:bg-slate-700 text-[#bc8d31] shadow-sm border border-[#bc8d31]/20":"text-slate-500 dark:text-slate-400 hover:text-[#bc8d31] dark:hover:text-[#bc8d31]"}`,children:[i.jsx(il,{size:16})," ",D.kirtanTab]}),i.jsxs("button",{onClick:()=>z("katha"),className:`flex-1 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${j==="katha"?"bg-[#fdfbf7] dark:bg-slate-700 text-[#bc8d31] shadow-sm border border-[#bc8d31]/20":"text-slate-500 dark:text-slate-400 hover:text-[#bc8d31] dark:hover:text-[#bc8d31]"}`,children:[i.jsx(Ih,{size:16})," ",D.kathaTab]})]})}),Q.length===0?i.jsxs("div",{className:"flex flex-col items-center justify-center h-[50vh] text-slate-400 p-8 text-center animate-fade-in-up",children:[i.jsx(E0,{className:"w-16 h-16 opacity-30 mb-4 text-[#bc8d31]"}),i.jsx("p",{className:"text-lg font-medium",children:U}),d&&i.jsx("p",{className:"text-sm opacity-70 mt-2",children:D.trySearch})]}):i.jsx("div",{className:"px-2 space-y-2",children:Q.map(($,ce)=>{var I;const G={animationDelay:`${Math.min(ce*40,600)}ms`},B=_===$.id,J=$.audio&&$.audio.length>0;return i.jsx("div",{className:"animate-fade-in-up opacity-0 fill-mode-forwards",style:G,children:i.jsxs("div",{className:`rounded-2xl transition-all duration-300 border ${B?"bg-[#fdfbf7] dark:bg-slate-800 border-[#bc8d31]/40 shadow-md":"bg-transparent border-transparent hover:bg-[#bc8d31]/5 dark:hover:bg-slate-800/40"}`,children:[i.jsxs("button",{onClick:()=>f($),className:"w-full text-left p-4 flex items-center gap-4 group",children:[i.jsx("div",{className:`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors ${B?"bg-[#bc8d31]/20 dark:bg-slate-700 text-[#bc8d31]":"bg-[#bc8d31]/5 dark:bg-slate-800 text-slate-400 group-hover:text-[#bc8d31] group-hover:bg-[#bc8d31]/10 dark:group-hover:bg-slate-700"}`,children:j==="katha"?i.jsx(Ih,{size:22}):i.jsx(il,{size:22})}),i.jsxs("div",{className:"flex-1 min-w-0",children:[i.jsx("h3",{className:`font-hindi font-bold text-lg leading-snug transition-colors ${B?"text-[#bc8d31] dark:text-[#bc8d31]":"text-slate-700 dark:text-slate-200 group-hover:text-[#bc8d31]"}`,children:i.jsx(us,{text:$.title,highlight:d})}),i.jsxs("div",{className:"flex items-center gap-3 mt-1 text-xs text-slate-500 dark:text-slate-400 font-medium",children:[$.date&&$.date!=="Kirtan"&&i.jsxs("span",{className:"flex items-center gap-1",children:[i.jsx(C0,{size:12,className:"text-[#bc8d31]/70"})," ",i.jsx(us,{text:$.date,highlight:d})]}),i.jsxs("span",{className:"truncate bg-[#bc8d31]/10 text-[#bc8d31] font-bold dark:bg-slate-700 px-2 py-0.5 rounded-full border border-[#bc8d31]/20",children:[((I=$.audio)==null?void 0:I.length)||0," ",D.tracks]})]})]}),J&&i.jsx("div",{onClick:V=>oe(V,$.id),className:`h-10 w-10 flex items-center justify-center rounded-full transition-all active:scale-95 z-10 shrink-0 ${B?"bg-[#bc8d31] text-white shadow-md":"text-slate-400 hover:bg-[#bc8d31]/10 dark:hover:bg-slate-700 hover:text-[#bc8d31]"}`,children:B?i.jsx(B0,{size:20}):i.jsx(O0,{size:20})})]}),B&&J&&i.jsx("div",{className:"px-4 pb-4 pt-0 animate-fade-in",children:i.jsx("div",{className:"bg-[#bc8d31]/5 dark:bg-slate-900/50 rounded-xl p-2 space-y-1 border border-[#bc8d31]/20",children:$.audio.map(V=>{const ze=b.includes(V.id),be=h[V.id],Ue=be!==void 0,Je=(be==null?void 0:be.progress)||0;return i.jsxs("div",{onClick:Ce=>{Ce.stopPropagation(),f($,V)},className:"flex items-center justify-between p-3 rounded-lg hover:bg-white dark:hover:bg-slate-800 active:bg-white dark:active:bg-slate-800 transition-colors border border-transparent hover:border-[#bc8d31]/30 hover:shadow-sm cursor-pointer group/track",children:[i.jsxs("div",{className:"flex items-center gap-3 overflow-hidden",children:[i.jsx("div",{className:"w-8 h-8 rounded-full bg-[#bc8d31]/10 dark:bg-slate-700 flex items-center justify-center text-[#bc8d31]/60 shrink-0 group-hover/track:bg-[#bc8d31]/20 dark:group-hover/track:bg-slate-600 group-hover/track:text-[#bc8d31] transition-colors",children:i.jsx(il,{size:14})}),i.jsx("div",{className:"min-w-0",children:i.jsx("p",{className:"text-sm font-bold text-slate-700 dark:text-slate-300 truncate group-hover/track:text-[#bc8d31] transition-colors",children:V.singer||D.audioTrack})})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("button",{onClick:Ce=>{Ce.stopPropagation(),f($,V)},className:"p-2 text-[#bc8d31] hover:bg-[#bc8d31]/20 active:bg-[#bc8d31]/30 rounded-full dark:hover:bg-slate-700 transition-colors",children:i.jsx(_o,{size:16,fill:"currentColor"})}),Ue?i.jsx("div",{className:"w-8 h-8 flex items-center justify-center bg-[#bc8d31]/10 dark:bg-slate-800 rounded-full border border-[#bc8d31]/40",children:i.jsxs("span",{className:"text-[9px] font-bold text-[#bc8d31]",children:[Math.round(Je),"%"]})}):ze?i.jsx(ip,{onConfirm:()=>ee(V)}):i.jsx("button",{onClick:Ce=>R(Ce,V,$.title),className:"p-2 text-slate-400 hover:text-[#bc8d31] active:text-[#bc8d31] transition-colors",title:D.download,children:i.jsx(ol,{size:18})})]})]},V.id)})})})]})},$.id)})})]})},ip=({onConfirm:c})=>{const[r,f]=y.useState(!1);y.useEffect(()=>{if(r){const h=setTimeout(()=>f(!1),3e3);return()=>clearTimeout(h)}},[r]);const d=h=>{h.stopPropagation(),h.preventDefault(),r?(c(),f(!1)):f(!0)};return i.jsx("button",{type:"button",onClick:d,className:`p-2 rounded-full transition-all active:scale-95 flex items-center gap-2 ${r?"bg-red-500 text-white px-3":"text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-slate-800"}`,title:r?"Click to Confirm Delete":"Delete",children:r?i.jsx("span",{className:"text-xs font-bold whitespace-nowrap",children:"Confirm?"}):i.jsx(z0,{size:16})})},Aa=vn("MediaSession",{web:()=>Fe(()=>import("./web-D0mjLovF.js"),__vite__mapDeps([2,1])).then(c=>new c.MediaSessionWeb),ios:()=>Fe(()=>import("./web-D0mjLovF.js"),__vite__mapDeps([2,1])).then(c=>new c.MediaSessionWeb)}),op="/statusbaric.png",H0=y.createContext(void 0),cp=({children:c})=>{const[r,f]=y.useState(null),[d,h]=y.useState(null),[m,x]=y.useState(""),[j,z]=y.useState(""),[_,L]=y.useState(!1),[b,S]=y.useState(!1),[D,Q]=y.useState(0),[U,H]=y.useState(0),[R,ee]=y.useState(!1),[oe,$]=y.useState(()=>{try{const k=localStorage.getItem("cpbs_repeat_mode");return k==="off"||k==="one"||k==="all"?k:"one"}catch{return"one"}});y.useEffect(()=>{try{localStorage.setItem("cpbs_repeat_mode",oe)}catch(k){console.warn("Failed to save repeat mode",k)}},[oe]);const[ce,G]=y.useState([]),[B,J]=y.useState("Song List"),I=y.useRef(null),V=y.useRef(null);y.useEffect(()=>{var te,pe;const k=(pe=(te=window.cordova)==null?void 0:te.plugins)==null?void 0:pe.backgroundMode;k&&(_?(k.isActive()||k.enable(),k.configure({title:m||"CPBS Bhajans",text:(r==null?void 0:r.singer)||"Playing...",silent:!1,hidden:!1,color:"F97316",icon:"ic_launcher"})):k.isActive()&&k.configure({title:m||"CPBS Bhajans",text:"Paused",silent:!1,hidden:!1,color:"F97316",icon:"ic_launcher"}))},[_,m,r]);const ze=y.useCallback(()=>{var te,pe;V.current=null,I.current&&(I.current.pause(),I.current.removeAttribute("src"),I.current.load()),f(null),h(null),L(!1),Q(0),H(0),G([]),J("Song List");const k=(pe=(te=window.cordova)==null?void 0:te.plugins)==null?void 0:pe.backgroundMode;k&&k.isActive()&&k.disable(),Le.isNativePlatform()&&Aa.setPlaybackState({playbackState:"none"}).catch(()=>{}),"mediaSession"in navigator&&(navigator.mediaSession.playbackState="none")},[]),be=y.useCallback(()=>{var k;(k=I.current)==null||k.play().catch(te=>{te.name!=="AbortError"&&console.error("Play failed",te)})},[]),Ue=y.useCallback(()=>{var k;return(k=I.current)==null?void 0:k.pause()},[]),Je=y.useCallback(()=>ze(),[ze]),Ce=y.useCallback(k=>{(k==null?void 0:k.seekTime)!=null&&I.current&&(I.current.currentTime=k.seekTime)},[]),C=k=>{G(te=>{const pe=te.findIndex(St=>St.id===(r==null?void 0:r.id));if(pe===-1)return te;const De=[...te],yt=De[pe];return De[pe]={...k,bhajanTitle:yt.bhajanTitle,parentBhajan:yt.parentBhajan},De})},X=k=>{G(te=>[...te,k])},ne=k=>{G(te=>te.filter(pe=>pe.id!==k))},Y=()=>{G([])},le=k=>{if(k>=0&&k<ce.length){const te=ce[k],pe=te.bhajanTitle||m,De=te.parentBhajan||d||void 0;me(te,pe,De,j,ce,B)}},me=async(k,te,pe,De=op,yt,St)=>{const Ma=V.current===k.id,Ha={...k,bhajanTitle:te||k.bhajanTitle||(pe==null?void 0:pe.title),parentBhajan:pe||k.parentBhajan};if(f(Ha),V.current=k.id,x(te),z(De),pe&&h(pe),yt){const At=yt.map(at=>{var Bt;return{...at,bhajanTitle:at.bhajanTitle||(at.id===k.id?te:void 0)||((Bt=at.parentBhajan)==null?void 0:Bt.title)||St||"Unknown Title",parentBhajan:at.parentBhajan||(at.id===k.id?pe:void 0)}});G(At),J(St||"Playlist")}else!yt&&ce.length===0&&(G([Ha]),J(St||"Song List"));if(Ma){I.current&&I.current.paused&&(I.current.play().catch(console.error),L(!0));return}S(!0),L(!1);try{let At="";const at=Wg(k.id);if(Le.isNativePlatform()?at?At=await lp(k.id)||is(k.url):At=is(k.url):at?At=await ap(k.url)||is(k.url):At=is(k.url),V.current!==k.id)return;if(I.current){I.current.src=At,I.current.load();const Bt=I.current.play();Bt!==void 0&&Bt.then(()=>{V.current===k.id&&L(!0)}).catch(Pe=>{var xn;Pe.name==="AbortError"||(xn=Pe.message)!=null&&xn.includes("interrupted")||(console.error("Playback failed",Pe),V.current===k.id&&S(!1))})}}catch(At){console.error("Error setting up track",At),V.current===k.id&&S(!1)}finally{V.current===k.id&&S(!1)}},fe=y.useCallback(()=>{if(ce.length===0)return;const k=ce.findIndex(St=>St.id===V.current);if(k===-1)return;const te=(k+1)%ce.length,pe=ce[te],De=pe.bhajanTitle||m,yt=pe.parentBhajan||d||void 0;me(pe,De,yt,j,ce,B)},[ce,m,d,j,B]),ue=y.useCallback(()=>{if(ce.length===0)return;const k=ce.findIndex(St=>St.id===V.current);if(k===-1)return;let te=k-1;te<0&&(te=ce.length-1);const pe=ce[te],De=pe.bhajanTitle||m,yt=pe.parentBhajan||d||void 0;me(pe,De,yt,j,ce,B)},[ce,m,d,j,B]);y.useEffect(()=>{Le.isNativePlatform()&&(Aa.setActionHandler({action:"play"},be),Aa.setActionHandler({action:"pause"},Ue),Aa.setActionHandler({action:"stop"},Je),Aa.setActionHandler({action:"seekto"},Ce),Aa.setActionHandler({action:"nexttrack"},fe),Aa.setActionHandler({action:"previoustrack"},ue)),"mediaSession"in navigator&&(navigator.mediaSession.setActionHandler("play",be),navigator.mediaSession.setActionHandler("pause",Ue),navigator.mediaSession.setActionHandler("stop",Je),navigator.mediaSession.setActionHandler("seekto",k=>Ce(k)),navigator.mediaSession.setActionHandler("nexttrack",fe),navigator.mediaSession.setActionHandler("previoustrack",ue))},[be,Ue,Je,Ce,fe,ue]);const je=y.useCallback(async()=>{if(!r)return;const k=j.startsWith("http")?j:window.location.origin+(j.startsWith("/")?j:"/"+j);if(Le.isNativePlatform())try{await Aa.setMetadata({title:m||"Bhajan",artist:r.singer||"CPBS",album:B||"Chaitanya Prem Bhakti Sangh",artwork:[{src:k,sizes:"512x512",type:"image/png"}]}),await Aa.setPlaybackState({playbackState:_?"playing":"paused"})}catch(te){console.warn("Native MediaSession error:",te)}"mediaSession"in navigator&&(navigator.mediaSession.metadata=new MediaMetadata({title:m||"Bhajan",artist:r.singer||"CPBS",album:B||"Chaitanya Prem Bhakti Sangh",artwork:[{src:k,sizes:"512x512",type:"image/png"}]}),navigator.mediaSession.playbackState=_?"playing":"paused")},[r,m,j,_,B]),ot=()=>{$(k=>k==="off"?"one":k==="one"?"all":"off")};y.useEffect(()=>{je()},[je]);const mt=()=>{if(I.current)if(_)I.current.pause();else{const k=I.current.play();k!==void 0&&k.catch(te=>{te.name!=="AbortError"&&console.error("Toggle play failed",te)})}},q=k=>{I.current&&(I.current.currentTime=k,Q(k))},K=()=>{I.current&&(Q(I.current.currentTime),H(I.current.duration||0))},Z=()=>{V.current&&L(!0),Le.isNativePlatform()&&Aa.setPlaybackState({playbackState:"playing"}).catch(()=>{}),"mediaSession"in navigator&&(navigator.mediaSession.playbackState="playing")},F=()=>{L(!1),Le.isNativePlatform()&&Aa.setPlaybackState({playbackState:"paused"}).catch(()=>{}),"mediaSession"in navigator&&(navigator.mediaSession.playbackState="paused")},ye=()=>{if(oe==="one")I.current&&(I.current.currentTime=0,I.current.play().catch(console.error));else if(oe==="all")fe();else if(ce.length>0){const k=ce.findIndex(te=>te.id===V.current);k!==-1&&k<ce.length-1?fe():L(!1)}else L(!1)},he=k=>{var te;!((te=I.current)!=null&&te.src)||I.current.src===window.location.href||(console.error("Audio element error occurred",k.nativeEvent||k),S(!1),L(!1))};return i.jsxs(H0.Provider,{value:{currentTrack:r,currentBhajan:d,isPlaying:_,isLoading:b,progress:D,duration:U,playTrack:me,togglePlay:mt,seek:q,closePlayer:ze,trackTitle:m,trackImage:j,repeatMode:oe,toggleRepeat:ot,updateQueueItem:C,queueTitle:B,addToQueue:X,playNext:fe,playPrevious:ue,queue:ce,removeFromQueue:ne,clearQueue:Y,playQueueTrack:le,isQueueOpen:R,setQueueOpen:ee},children:[c,i.jsx("audio",{ref:I,onTimeUpdate:K,onPlay:Z,onPause:F,onEnded:ye,onError:he,style:{display:"none"}})]})},hu=()=>{const c=y.useContext(H0);if(!c)throw new Error("useAudio must be used within AudioProvider");return c},rp=({onExpand:c})=>{const{currentTrack:r,isPlaying:f,togglePlay:d,closePlayer:h,trackTitle:m,progress:x,duration:j,repeatMode:z,toggleRepeat:_}=hu(),[L,b]=y.useState(null),S=y.useRef(null);if(!r)return null;const D=j?x/j*100:0,Q=()=>{_();let U="";z==="off"?U="Looping Current Song":z==="one"?U="Looping Queue":U="Repeat Off",S.current&&clearTimeout(S.current),b(U),S.current=setTimeout(()=>b(null),1500)};return i.jsx("div",{className:"fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-2 right-2 z-40 animate-slide-in-bottom landscape:bottom-4 landscape:left-20 landscape:right-24",children:i.jsxs("div",{className:"bg-slate-900/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700 flex flex-col overflow-visible",children:[i.jsx("div",{className:"h-0.5 w-full bg-slate-800 rounded-t-xl overflow-hidden",children:i.jsx("div",{className:"h-full bg-saffron-500 transition-all duration-300 ease-linear",style:{width:`${D}%`}})}),i.jsxs("div",{className:"flex items-center justify-between p-2 pl-3 relative",children:[L&&i.jsxs("div",{className:"absolute bottom-full right-4 mb-2 px-3 py-1.5 bg-saffron-500 text-white text-[10px] font-bold rounded-lg shadow-xl animate-in fade-in slide-in-from-bottom-2 z-50 pointer-events-none",children:[L,i.jsx("div",{className:"absolute -bottom-1 right-8 w-2 h-2 bg-saffron-500 transform rotate-45"})]}),i.jsxs("div",{className:"flex items-center gap-3 flex-1 min-w-0 cursor-pointer",onClick:c,children:[i.jsx("div",{className:"w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-saffron-500 shrink-0",children:i.jsx(il,{size:20,className:f?"animate-pulse":""})}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h4",{className:"text-sm font-bold text-white truncate leading-tight",children:m||"Bhajan"}),i.jsx("p",{className:"text-xs text-slate-400 truncate",children:r.singer})]})]}),i.jsxs("div",{className:"flex items-center gap-1",children:[i.jsx("button",{onClick:U=>{U.stopPropagation(),Q()},className:`p-2.5 rounded-full transition-colors ${z!=="off"?"text-saffron-400":"text-slate-500"}`,children:z==="one"?i.jsx(lg,{size:18}):i.jsx(ng,{size:18})}),i.jsx("button",{onClick:U=>{U.stopPropagation(),d()},className:"p-2.5 text-white hover:bg-white/10 rounded-full transition-colors",children:f?i.jsx(sg,{size:20,className:"fill-current"}):i.jsx(_o,{size:20,className:"fill-current"})}),i.jsx("button",{onClick:U=>{U.stopPropagation(),h()},className:"p-2.5 text-slate-400 hover:text-red-400 hover:bg-white/5 rounded-full transition-colors",children:i.jsx(Ct,{size:20})})]})]})]})})},up=`

### 01. मंगलाचरण  ###
ॐ तद् विष्णोः परमं पदं सदा पश्यन्ति सूरयो,
 दिवीव चक्षुराततम् ।

वन्देऽहं श्रीगुरोः श्रीयुतपदकमलं श्रीगुरून् वैष्णवांश्च 
श्रीरूपं साग्रजातं सहगणरघुनाथान्वितं तं सजीवम् ।

साद्वैतं सावधूतं परिजनसहितं कृष्णचैतन्यदेवं 
श्रीराधाकृष्णपादान् सहगणललिताश्रीविशाखान्वितांश्च ॥


#॥ गुरु प्रणाम ॥#
अज्ञानतिमिरान्धस्य ज्ञानाञ्जनशलाकया । 
चक्षुरुन्मीलितं येन तस्मै श्रीगुरवे नमः ॥


#॥ श्रील गुरुदेव "भक्तिशास्त्री" जी महाराज वन्दना ॥#
नमो ॐ विष्णुपादाय गौरजनप्रियाय च । 
चक्रधरप्रसादाय भक्तिशास्त्रीति नामिने ॥

श्रीमाधवकृपापात्र-विरहीपदसेविने ।
रूपानुगप्रवराय श्रीगौराङ्गप्रियात्मने ॥

कुसिद्धान्तनिरासाय सिंहनादस्वरूपिणे । 
शुद्धभक्तिप्रचारार्थ-निरन्तररतात्मने ॥

अमानित्वस्वरूपाय सेवाविग्रहरूपिणे । 
मानदं भक्तिदं सेवाप्रदात्रे गुरवे नमः ॥


#॥ श्री गुरुदेव "विरही" जी महाराज वन्दना ॥#
नमः श्रीगुरुदेवाय कृष्णप्रेष्ठ प्रभुष्णवे ।
विप्रलम्भ रसास्वाद करुणापूर्ण मूर्तये ॥

श्री गौर करुणामूर्ति करुणाघन विग्रहम् । 
वासुदेव गुरुं वन्दे मदैकं जीवितेश्वरम् ॥

शरणं वासुदेवेति नामिनेऽति कृपालये ।
क्षमादैन्यस्वरूपाय तस्मै श्रीगुरवे नमः ॥

गौरगदाधरं सदा नितरां यः सुसेविते । 
वन्दे श्री गुरुदेवं तं लीला चिन्तन कारिणम् ॥


#॥ श्री परम गुरुदेव वन्दना ॥#
नमो ॐ विष्णुपादाय रूपानुगप्रियाय च । 
श्रीमते भक्तिदयितमाधवस्वामिनामिने ॥

कृष्णाभिन्नप्रकाशाय श्रीमूर्तये दीनतारिणे। 
क्षमागुणावताराय गुरवे प्रभवे नमः ॥

सत्तीर्थप्रीतिसद्धर्म-गुरुप्रीतिप्रदर्शिने । 
ईशोद्यानप्रभावस्य प्रकाशाय ते नमः ॥

श्रीक्षेत्रे प्रभुपादस्य स्थानोद्धारसुकीर्तये । 
सारस्वतगणानन्द-संवर्धनाय ते नमः ॥


#॥ श्री परमेष्ठि गुरुदेव श्री प्रभुपाद वन्दना ॥#

नमो ॐ विष्णुपादाय कृष्णप्रेष्ठाय भूतले । 
श्रीमते भक्तिसिद्धान्तसरस्वतीति नामिने ॥

श्रीवार्षभानवीदेवी-दयिताय कृपाब्धये । 
कृष्णसम्बन्धविज्ञान-दायिने प्रभवे नमः ॥

माधुर्योज्ज्वलप्रेमाढ्य-श्रीरूपानुगभक्तिद । 
श्रीगौरकरुणाशक्ति-विग्रहाय नमोऽस्तुते ॥

नमस्ते गौरवाणी-श्रीमूर्तये दीनतारिणे । 
रूपानुगविरुद्ध-अपसिद्धान्तध्वान्तहारिणे ॥


#॥ श्रील गौर किशोरदास जी वन्दना ॥ #
नमो गौरकिशोराय साक्षाद्वैराग्यमूर्तये । 
विप्रलम्भरसाम्बुधे पादाम्बुजाय ते नमः ॥

#॥श्री भक्ति विनोद ठाकुर  वन्दना ॥#
नमो भक्तिविनोदाय सच्चिदानन्दनामिने । 
गौरशक्तिस्वरूपाय रूपानुगवराय ते ॥


#॥ श्री जगन्नाथ दास बाबाजी वन्दना ॥ #
गौराविर्भावभूमेस्त्वं निर्देष्टा सज्जनप्रियः ।
वैष्णवसार्वभौम श्रीजगन्नाथाय ते नमः ॥


#॥ श्री वैष्णव प्रणाम ॥#
वाञ्छाकल्पतरुभ्यश्च कृपासिन्धुभ्य एव च । 
पतितानां पावनेभ्यो वैष्णवेभ्यो नमो नमः ॥


#॥ श्री गौराङ्ग प्रणाम ॥#
नमो महावदान्याय कृष्णप्रेमप्रदाय ते । 
कृष्णाय कृष्णचैतन्यनाम्ने गौरत्विषे नमः ॥


#॥ श्री पञ्चतत्त्व प्रणाम ॥ #
पञ्चतत्त्वात्मकं कृष्णं भक्तरूपस्वरूपकम् । 
भक्तावतारं भक्ताख्यं नमामि भक्तशक्तिकम् ॥


#॥ श्री राधा प्रणाम ॥# 
तप्तकाञ्चनगौराङ्गि राधे वृन्दावनेश्वरि । 
वृषभानुसुते देवि प्रणमामि हरिप्रिये ॥


#॥ श्री कृष्ण प्रणाम ॥ #
हे कृष्ण करुणासिन्धो दीनबन्धो जगत्पते । 
गोपेश गोपिकाकान्त राधाकान्त नमोऽस्तु ते ॥


#॥ श्री राधा मदन मोहन जी प्रणाम ॥#
जयतां सुरतौ पङ्गोर्मम मन्दमतेर्गती ।
मत्सर्वस्वपदाम्भोजौ राधामदनमोहनौ ॥


#॥ श्री राधा गोविन्द जी प्रणाम ॥ #
दिव्यवृन्दारण्यकल्पद्रुमाधः,
श्रीमद्रत्नागारसिंहासनस्थौ । 
श्रीश्रीराधाश्रीलगोविन्ददेवौ,
प्रेष्ठालीभिः सेव्यमानौ स्मरामि ॥


#॥ श्री राधा गोपीनाथ जी प्रणाम ॥#
श्रीमान् रासरसारम्भी वंशीवटतटस्थितः । 
कर्षन् वेणुस्वनैर्गोपीगोपीनाथः श्रियेऽस्तु नः ॥


#॥ श्री तुलसी जी प्रणाम ॥#
वृन्दायै तुलसीदेव्यै प्रियायै केशवस्य च । 
कृष्णभक्तिप्रदे देवि सत्यवत्यै नमो नमः ॥






### 02. गुरु परम्परा ###
श्रीकृष्ण-ब्रह्म देवर्षि - वादरायण संज्ञकान् ।
श्रीमध्व-श्रीपद्मनाभ-श्रीमन्नृहरि-माधवान् ॥

अक्षोभ्य-जयतीर्थ श्रीज्ञानसिन्धु-दयानिधीन् ।
श्रीविद्यानिधि-राजेन्द्र-जयधम्मान् क्रमाद्वयम् ॥

पुरुषोत्तम- ब्रह्मण्य-व्यासतीर्थांश्च संस्तुमः ।
ततो लक्ष्मीपति श्रीमन्माधवेन्द्रश्च भक्तितः ॥

तच्छिष्यान् श्रीश्वराद्वैत-नित्यानन्दान् जगद्गुरून्।
देवमीश्वर शिष्यं श्रीचैतन्यञ्च भजामहे ॥

श्रीकृष्ण - प्रेम-दानेन येन निस्तारितं जगत् ।
कलिकलुष-सन्तप्तं करुणासिन्धुना स्वयम् ॥

महाप्रभु स्वरूप श्रीदामोदरः प्रियंकरः ।
रूप-सनातनौ द्वौ च गोस्वामीप्रवरौ प्रभू ॥

श्रीजीवो रघुनाथश्च रूप प्रियो महामतिः ।
तत्प्रियः कविराजः श्रीकृष्णदास प्रभुर्मतः ॥

तस्य प्रियत्तमः श्रीलः सेवापरो नरोत्तमः ।
तदनुगतभक्तः श्रीविश्वनाथः सदुत्तमः ॥

तदाशक्तश्च गौड़ीय वेदान्ताचार्य भूषणम् ।
विद्याभूषणपाद श्रीबलदेवः सदाश्रयः ॥

वैष्णवसार्व्वभौमः श्रीजगन्नाथ प्रभुस्तथा ।
श्रीमायापुर धाम्नस्तु निर्देष्टा सज्जनप्रियः ॥

शुद्धभक्ति-प्रचारस्य मूलीभूत इहोत्तमः ।
श्रीभक्तिविनोदो देवस्तत् प्रियत्वेन विश्रुतः ॥

तदभिन्न सुहृद्वर्यो महाभागवतोत्तमः ।
श्रीगौरकिशोरः साक्षाद् वैराग्यं विग्रहाश्रितम् ॥

मायावादि-कुसिद्धान्त-धवान्तराशि-निरासकः ।
विशुद्ध भक्ति-सिद्धान्तैः स्वान्तपद्म विकाशकः ॥

देवोऽसौ परमहंसो मत्तः श्रीगौरकीर्त्तने ।
प्रचाराचारकार्येषु निरन्तरं महोत्सुकः ॥

हरिप्रियजनैर्गम्य ॐ विष्णुपाद पूर्व्वकः ।
श्रीपादो भक्तिसिद्धान्त सरस्वती महोदयः ॥

तद्वाञ्छा पूर्णेनित्यं निरतस्य सदुद्यमैः ।
सद्व्यवहारेण पुण्यो रूपानुग जनप्रियः ॥

विमुखजीवेभ्यः कृपावारिवर्षि सदाप्रभुः ।
ॐ विष्णुपाद गोस्वामी भक्तिदयित माधवः ॥

तस्य प्रियः करुणहृदयः निग्रहानुग्रह सक्षमे ।
श्रीवासुदेवशरणः हिन्दीक्षेत्र सुतारिणे ॥

नमो चक्रधर प्रसादाय वासुदेवाय प्रियाय च । 
गौर कृपा स्वरूपञ्च सेवा धर्मान् विग्रहम् ॥

सर्वे ते गौरवश्याश्च परमहंसविग्रहाः।
वयञ्च प्रणता दासास्तदुच्छिष्टग्रहग्रहाः ॥"])




### 03. गुरुआष्टकम ###
संसार दावानल लीढलोक,
 त्राणाय कारुण्य घनाघनत्वम् ।
प्राप्तस्य कल्याण गुणार्णवस्य,
 वन्दे गुरोः श्रीचरणारविन्दम् ॥ 1 ॥

महाप्रभोः कीर्तन नृत्यगीत,
 वादित्र माद्यन्मनसोरसेन ।
रोमाञ्च कम्पाश्रु तरङ्गभाजो,
 वन्दे गुरोः श्रीचरणारविन्दम् ॥ 2 ॥

श्रीविग्रहाराधन नित्यनाना,
 शृङ्गार तन्मन्दिर मार्जनादौ ।
युक्तस्य भक्तांश्च नियुञ्जतोऽपि,
 वन्दे गुरोः श्रीचरणारविन्दम् ॥ 3 ॥

चतुर्विध श्रीभगवत्प्रसाद, 
स्वाद्वन्नतृप्तान हरिभक्त संघान् ।
कृत्वैव तृप्तिं भजतः सदैव, 
वन्दे गुरोः श्रीचरणारविन्दम् ॥ 4 ॥

श्रीराधिका माधवयोरपार, 
माधुर्य लीलागुण रूपनाम्नाम् ।
प्रतिक्षणास्वादन लोलुपस्य, 
वन्दे गुरोः श्रीचरणारविन्दम् ॥ 5 ॥

निकुञ्ज यूनोरतिकेलि सिद्धये,
 या यालिभिर्युक्तिर अपेक्षणीया ।
तत्राति दाक्ष्यादति वल्लभस्य, 
वन्दे गुरोः श्रीचरणारविन्दम् ॥ 6 ॥

साक्षाद्धरित्वेन समस्तशास्त्रै, 
रुक्तस्तथा भाव्यत एव सद्भिः ।
किन्तु प्रभोर्यः प्रिय एव तस्य, 
वन्दे गुरोः श्रीचरणारविन्दम् ॥ 7 ॥

यस्य प्रसादाद् भगवत्प्रसादो, 
यस्या प्रसादान्न गतिः कुतोऽपि ।
ध्यायंस्तु वंस्तस्य यशस्त्रिसन्ध्यं, 
वन्दे गुरोः श्रीचरणारविन्दम् ॥ 8 ॥

           #॥महिमा॥#
श्रीमद्गुरोरष्टकमेतदुच्चैः, ब्राह्मे मुहूर्ते पठति प्रयत्नात् ।
यस्तेन वृन्दावननाथसाक्षात्, सेवैव लभ्या जनुषोऽन्त एव ॥ 9 ॥


#हिंदी अर्थ#
#1#
[संसार रूप दावानल से सन्तप्त जनमात्र की रक्षा करने के लिये, 
दया के भाव से बरसालु मेघ के भाव को प्राप्त होने वाले एवं कल्याण 
एवं गुणों के समुद्र स्वरूप श्रीगुरुदेव के शोभायमान
चरणारविन्द की मैं वन्दना करता हूँ।]
#2#
[महाप्रभु श्री कृष्ण चैतन्यदेव के नाम संकीर्तन,
 नृत्य एवं गाने बजाने
से प्रेमोन्मत्त मानसिक रस के द्वारा उत्पन्न रोमांच, कम्प अश्रु आदिकों की तरंगों का सेवन करने वाले श्री गुरुदेव के शोभायमान चरणारविन्द
की मैं वन्दना करता हूँ।]
#3#
[अपने इष्टदेव श्रीराधाकृष्ण के श्रीविग्रह का आराधान एवं नित्यप्रति अनेक प्रकार का श्रृंगार करना, एवं उनके मन्दिर को झाड़ना, बुहारना, धोना आदि नित्यकर्म में स्वयं लगे रहने वाले, तथा अधिकारी भक्तों को पूर्वोक्त सेवाओं में
नियुक्त करने वाले श्री गुरुदेव के शोभायमान चरणारविन्द की मैं वन्दना करता हूँ।]
#4#
[श्रीकृष्ण भक्तवृन्दों को चव्य-चोष्य-लेह्य-पेय इन चारों प्रकार के श्री भगवत् प्रसादमय सुस्वादु अन्न के द्वारा सदैव परितृप्त करके, स्वयं तृप्त होने वाले श्री गुरुदेव के शोभायमान चरणारविन्द की मैं वन्दना करता हूँ]
#5#
[अपने इष्टदेव श्रीराधाकृष्ण के अपार माधुर्य,
अपार लीलायें, अपार गुण, अपार रूप एवं
अनन्त नामावलियों को प्रतिक्षण आस्वादन करने
में लालायित रहने वाले श्री गुरुदेव के शोभायमान
चरणारविन्द की मैं वन्दना करता हूँ ]
#6#  
[निकुञ्ज विहार-परायण श्री राधाकृष्णरूप-युवक,
युगल जोड़ी की रमणक्रीड़ा की सिद्धि के लिये,
श्री ललिता-विशाखा आदि सखियों के द्वारा जो
जो युक्ति अपेक्षित है उस युक्ति में अनन्त चातुर्य
के कारण अपने इष्टदेव के अतिशय प्यारे श्री गुरुदेव
के शोभायमान चरणारविन्द की मैं वन्दना करता हूँ ]
#7#
[श्रीगुरुदेव का स्वरूप समस्त शास्त्रों के द्वारा साक्षात
श्रीहरि का स्वरूप ही बतलाया जाता है तथा सज्जनों के द्वारा अनुभव में भी उसी प्रकार से लाया जाता है, किन्तु जो अपने प्रभु के अतिशय प्यारे हैं उन्हीं श्री गुरुदेव के शोभायमान चरणारविन्द की मैं वन्दना करता हूँ ]
#8#
[जिनकी प्रसन्नता से ही भगवान् की प्रसन्नता उपलब्ध होती है, एवं जिनकी अप्रसन्नता से कहीं भी सद्‌गति नहीं होती है, उन्हीं श्रीगुरुदेव का तीनों सन्ध्याओं में ध्यान करता हुआ, एवं उनके यश की स्तुति करता हुआ मैं पूर्वोक्त गुणगान विशिष्ट उन्हीं श्री गुरुदेव के शोभायमान चरणारविन्द की वन्दना करता हूँ] 

#हिंदी में महिमा#
[ जो व्यक्ति ब्राह्म मुहूर्त में इस श्रीगुरुदेवाष्टक को
प्रयत्न पूर्वक ऊँचे स्वर से ताललय पूर्वक पढ़ता है,
वह व्यक्ति अपने देहावसान के बाद वृन्दावनाधीश्वर
की साक्षात् सेवा को प्राप्त कर लेगा।]"])







### 04. दोहे (श्री गुरु प्रणाम) ###
भक्ति भक्त भगवन्त गुरु, चतुर नाम वपु एक । 
इनके पद वन्दन किये, नाशत विघ्न अनेक ॥

भक्तिदान मोहि दीजिये, गुरु देवन के देव । 
और कछु नहिं चाहिये, निशिदिन तुम्हरी सेव ॥

गुरु बड़े गोविंद से, रे मन समुझ विचार ।
हरि भजे सो वार है, गुरु भजे सो पार ॥

हरि हीरा गुरु जौहरी, व्यासहिं दियो बताय । 
तन मन आनंद सुख मिल्यो, नाम लेत दुख जाय ॥

यह तन विष की बेलरी, गुरु अमृत की खान । 
शीष दिये सद्गुरु मिलें, तो भी सस्ता जान ॥

हरि सेवा सोलह बरस, गुरु सेवा फल चार । 
तो भी नहीं बराबरी वेदन किन्यो विचार ॥

कोटि कोटि तीरथ करो, कोटि कोटि करो धाम । 
जबलों सन्त न होइये, तब कच्चा काम ॥

तीरथ जाये एक फल, संत मिले फल चार । 
सद्‌गुरू मिलें अनेक फल, करें कबीर विचार ॥

मानुष करि गुरुदेव को, कबहुँ न मन में जान । 
श्री गुरु के निंदा बचन, श्रवण माहिं नहिं आन ॥

गुरु निन्दक जन को कहा, मुख न देखिये भूल । 
गुरु निन्दा जहां होत है, तहाँ कबहुँ न जाइये भूल ॥

गुरुचरण चित लाइये, सेविये अति सनमानि । 
'विरही' बिन गुरु कृपा के, मिले न गौर गुणखानि ॥

काल कर्म काले कुटिल अति, जीव मगन भयशोक । 
'विरही' गौर हरिजन मिले, किये मुक्त भव रोग ॥


      #॥ श्री गौर महिमा ॥#
श्री चैतन्य महाप्रभु, नित्यानन्द गुण धाम । 
संकीर्तन के पितर दोउ, पुनि पुनि करौं प्रणाम ॥

भाव राधिका माधुरी, आस्वादन सुख काज। 
जयति कृष्ण चैतन्य जय, कलि प्रगटे बृजराज ॥

को वृन्दावन जानतो, को राधा रस नाम । 
जो नवद्वीप न प्रगटते, गौर हरि सुख धाम ॥

सब अवतार शिरोमणि, सुन्दर शचि कुमार । 
जिन मारे तारे असुर, परम प्रेम दातार ॥

नाम दान ब्रज प्रेमरस, को देतो संसार । 
कलि में 'विरही' गौर को, जो न होत अवतार ॥

लता पता पशु पक्षि, कियो प्रेम संचार । 
'विरही' सम पाषाण को, तजो न शची कुमार ॥


      #॥ श्री कृष्ण प्रणाम ॥#
नन्दराय के लाडले, संतन प्राण अधार । 
व्यासदास के लिए बसहु, पहिने फूलन हार ॥

वृन्दावन बानिक बन्यो, भ्रमर करत गुंजार । 
दुल्हन प्यारी राधिका, नन्द कुमार ॥


      #॥ श्री राधा महिमा ॥#
श्री वृषभानु कुमारि के, पद वन्दौ कर जोर । 
जेहि निशिवासर उर धरें, बृजवासी नन्द किशोर ॥

वृन्दावन के वृक्ष को, मर्म न जाने कोय । 
डार पात फल फूल में, राधे-राधे होय ॥

राधे मेरी स्वामिनी, मैं राधे को दास । 
जन्म जन्म मोहि दीजिये, वृन्दावन को वास ॥


     #॥ श्री वृन्दावन महिमा ॥#
वृन्दावन सो वन नहीं, नन्द ग्राम सो ग्राम । 
वंशीवट सो वट नहीं, कृष्ण नाम सो नाम ॥

वृन्दावन की धूरि को, सुरपति नावत माथ । 
जहां जाय गोपी भये, श्री गोपेश्वर नाथ ॥


         #॥ संत महिमा ॥#
बन्दौ सन्त समान चित, हित अनहित नहिं कोई । 
अंजलि गत शुभ सुमन ज्यों, सम सुगन्ध कर दोई ॥

संत सरल चित जगत हित, जानि सुभाव सनेहु । 
बाल विनय सुनि करि कृपा, युगल-चरण रति देहु ॥"])







### 05.  गुरु चरण वंदना ###
श्री गुरु चरण पद्म, केवल भक्ति सद्म, 
      वन्दूँ मैं सावधान मन से।
जाके प्रसाद भाई, संसार पार जाई, 
      कृष्ण प्राप्ति होय जिन चरण से ॥

गुरु मुख पद्म वाणी, हृदय में एक मानी, 
      और न करो हे मन आशा।
श्री गुरु चरण रति, यही है उत्तम गति, 
      जिनकी कृपा पूरै अभिलाषा ॥

नित्य चक्षु दियो गोई, जन्म-जन्म प्रभु सोई, 
      दिव्य ज्ञान कियो प्रकाश ।
प्रेम भक्ति हो कृपा से, अविद्या विनाश जा से, 
      वेद गावें जिनको विलास ॥

श्री गुरु करुणा सिन्धु, अधम जनो के बन्धु, 
     'लोकनाथ' सर्व लोक जीवन ।
हा प्रभु करो दया, मोहे देओ पद छाया, 
      यश गावे सब त्रिभुवन ॥"])














### 06. घर घर में धुन होनी चाहिए ###
घर घर में श्री हरिनाम की धुनि होनी चाहिये ।
बाहर भीतर मन प्राण में ये धुनि होनी चाहिये ॥

कलिकाल का धर्म है, और नहीं कुछ अन्य, 
जेहि कारण श्री महाप्रभु, प्रगटे श्री चैतन्य,
स्वयं प्रेम अवतार की धुनि होनी चाहिये,
            हरि धुनि होनी चाहिये ॥घर घर..

नाम ही पूजा नाम यज्ञ है, जो न करे सोई तो अज्ञ है,
सुमिर सुमिर हो पार ये धुनि होनी चाहिये,
            हरि धुनि होनी चाहिये ॥घर घर..

वर्णाश्रम नहीं जाति विचार, सब कोई को है अधिकार,
नहीं भेद भ्रम भार ये धुनि होनी चाहिये,
            हरि धुनि होनी चाहिये ॥

देशकाल को नियम नहीं है, ज्ञान योग यम संयम नहीं है,
हर नगर ग्राम बाजार ये धुनि होनी चाहिये,
            हरि धुनि होनी चाहिये ॥

'विरही' समय न व्यर्थ गंवाओं, लघु जीवन मन मत भरमाओं,
हर पल हरक्षण हर वार ये धुनि होनी चाहिये,
            हरि धुनि होनी चाहिये ॥




### 07. भक्तों में गौर बैठे ###
भक्तों में गौर बैठे, दरबार हो रहा है। 
हर ओर कीर्तन का, इजहार हो रहा है ॥

देखा न था किसी ने, देवों को भी था दुर्लभ । 
उस प्रेम मूरति का, दीदार हो रहा है ॥

निज भाव में मगन है, या राधिका के रस में । 
रट कृष्ण नाम हरदम, बेजार हो रहा है ॥

उठ उठ के नाचता है, मस्ती में वृंदावन की। 
बेताब दिल है उसका, लाचार हो रहा है ॥

हर दिल पे जो असर है, और हो रहा है हरदम । 
हम पे भी हुआ 'विरही', हर बार हो रहा है ॥




### 08. अनुपम माधुरी जोड़ी ###
अनुपम माधुरी जोड़ी, निताई गौर सुंदर की। 
रसीली रस भरी आंखिया, निताई गौर सुंदर की ॥

मुकुट केशों का है सिर पर, तिलक माथे पे सुंदर है। 
सुरतिया स्वर्ण सी गोरी, निताई गौर सुंदर की ॥

वे नाचे नाम गा गा के, मधुर भावन काल पा । 
झांकी है अति बांकी, निताई गौर सुंदर की ॥

भुजा दोनों उठा कर के, लगाये हैं गले पापी। 
दया जीवों पे है भारी, निताई गौर सुंदर की ॥

अधम 'विरही' सा है कोई, न उनसा है अधम कोई । 
बारी है हमारी ओ, निताई गौर सुंदर की ॥




### 09. तेरे दरबार में मुझसे ###
तेरे दरबार में मुझसे न जाने आ गये कैसे? 
परम धन प्रेम संपद का खजाना पा गये कैसे?

जो हंसते थे तभी भी थे , दुखी दुनिया में कितने हम । 
यहां रोने में हंसने से, बड़ा सुख पा गये कैसे?

यूं तो है सब सुना देखा, मगर यह कौन जाने ना । 
कि अपने भाग्य में गौरांग, गुण निधि पा गये कैसे?

कहां वह संग विमुखों का, कहां तेरा जन समागम है।
ये कीर्तन रस सुधा प्याला, मधुर पिलवा गये कैसे?

न्यौछावर क्या करूं तुम पर, तेरे जन पर तेरे दर पर । 
जो तेरा तुझको दे 'विरही', बहुत शरमा गये एसे ?





### 10. गौरा प्यारे का आना गजब हो गया ###
दशा देख कलि जीव की, और बुरा जग हाल । 
आये धाम निज छोड़ के, महाप्रभु दीनदयाल ॥
       आके सबको बचाना गजब हो गया ॥

थे भक्तों के कारण वे भूतल पे आये। 
बने भक्त खुद भी ओ सबको बनाये ॥
       उनका इस ओर आना गजब हो गया।

जो थे श्याम सुंदर, भये गौर सुंदर ।
प्रिया भाव ले नाचे कीर्तन के अंदर ॥ 
       उनका दो भुज उठाना गजब हो गया ॥

ले अवतार पहले जो असुरों को मारे ।
अभी जो भी मारे, उसे भी है तारे । 
       सबको दिल से लगाना गजब हो गया ॥

है हरिनाम रस अपना सबको पिलाया। 
दिया खोल भण्डार क्या मन में आया ॥
       प्रेम अपना लुटाना गजब हो गया ॥

झरें बन पशु पक्षी गले काठ पत्थर । 
है 'विरही' कठिन मन यह पत्थर से बदतर ॥
       उसे भी रुलाना गजब हो गया ॥




### 11. गौर प्यारे की सुरतिया ###
गौरा प्यारे की सुरतिया चलो देखि आवो जी । 
बोले मीठी मधुर बतिया चलो देखि आवो जी ॥

गंगा तट की छटा निराली, देखो चित्त चुराये ।
नदियापुर की भू हरियाली, मन को अति लुभाये ॥
      हरी हरी लत्तन की पतियां, चलो देखि आवो जी ॥

भक्तन बीच सजे पुष्पन से, नाचत गौर गोपाल । 
हरि धुनि संकीर्तन शोभा, निरखत होय निहाल ॥
      सफल होंगी आंखियां, चलो देखि आवो जी ॥

राधा भाव लिये आये हैं, जग जन जीवन प्राण । 
वृन्दावन रस देत प्रेममय, दीनन दया निधान ॥
      'विरही' शीतल होगी छतियां, चलो देखि आवो जी ॥




### 12. हमारे गौर गोविंदा ###
हमारे गौर गोविन्दा, जमाने से निराले हैं। 
अजब सूरत है मूरत प्रेम की, वो भोले भाले हैं ॥

सुहाये हैं गले माला, तिलक माथे पे सुंदर है। 
उठा के दो भुजा अपनी, गले से वे लगाते हैं॥

लिया जो भाव श्रीराधा, हुये हैं गौर वे ऐसे । 
देखो ध्यान से नयनों में, सुंदर श्याम काले हैं ॥

न देखें पाप पातक पापियों के भी जरा कुछ भी । 
समुन्दर है करुण रस का, सदा दिल में उछाले हैं ॥

हरि हरि बोल धुन में मस्त नाचे ओ नचाये हैं । 
है मानुष या पशु बन के, न फिर देखे भाले हैं ॥

है तारा भेजकर अपने किसी प्यारे पे 'विरही' को । 
वे तो हैं जो मगर उनके, जो हैं वे भी निराले हैं ॥




### 13. समझते थे कि दुनिया मे ###
समझते थे कि दुनिया में अजी हमने बहुत देखा। 
मगर जब उनको देखा तो, यह जाना कुछ नहीं देखा ॥

जो पाया प्रेम पशुओं ने, अगर फिर जिसने न पाया ।
फिर क्या कहें उनको, करें किस जीव में लेखा ॥

जब सब कुछ अगर देखा, वे सुंदर गौर न देखा। 
है ऑंखें मोर पंखो सी, अगर चितचोर न देखा ॥

पतितों के हैं जो रिझवार, ओ अधमों के भी तारक । 
अजी उनको नहीं देखा, तो मानो कुछ नहीं देखा ॥

लाखों ने है यह देखा, कि वह गौरांग श्यामल है। 
है जिसने गौर को देखा, तो उसने कृष्ण ही देखा ॥

जगाई ओ मधाई और यवनों ने जिसे पाया। 
उसे 'विरही' नहीं देखा, तो फिर कुछ भी नहीं देखा ॥



### 14. कहते हैं सभी हो गया घनश्याम गौर है ###
कहते हैं सभी हो गया घनश्याम गौर है। 
दुनिया में मच गया यह, चहुं ओर शोर है॥

उत्तम हो अधम जो भी हो, ले कंठ से लगाया। 
वह तो है अपने आप मे, इतना विभोर है ॥

सुंदर है सोने सा बदन, जिसने लिया चुरा। 
किस भाव में किस रंग में, ब्रज का किशोर है॥

कहता है मुख से कृष्ण कृष्ण, किसके भाव में। 
हमको तो तभी से शक हुआ, क्यों रंग गौर है॥

चोरी की उसे है पड़ी, यह लत जो पुरानी। 
मन क्यों न चुराये वही, माखन का चोर है॥

नाचता है नचाता है हिया, मस्त रास का। 
हर ओर में इस ओर तो, मदहोशी का दौर है॥

जहां गौर है तहां और सुहाता नहीं कोई। 
'विरही' के प्राण गौर की, कुछ बात और है॥



### 15. मैं गौर के जन का दास बनूं ###
मैं गौर के जन का दास बनूं, 
यह आशा मेरे मन मे है ॥

सेवक प्यारे जो गौर के हैं, 
उनके दासों का दास बनूं ।
अस भाग्य मिले तो फिर क्या है, 
यह सेवक वृंदावन में है ॥

जो चाहे धन जन और परिजन, 
वे चाहा करें भरमाया करें।
मुझे इसकी लेश भी चाह न हो, 
मेरा सब कुछ उन चरणन में है ॥

उस बांकी झांकी पे मरते, 
सो कोटि काम ओ 'विरही' से ।
बैकुण्ठ मे भी वो भाव नहीं, 
जो माधुरी प्रिय नर्तन में है॥

पतितों को कौन लगाता गले, 
पशुओं से कीर्तन करवाता।
'विरही' को कौन फिर अपनाता, 
जो अधम सभी अधमन में है॥



### 16. क्या धूम मचा दी है तूने ###
क्या धूम मचा दी है तूने, ए नदिया वाले गौर लला। 
क्या हरि बोल धुन करवा दी, ए नदिया वाले गौर लला ॥

पतितों को कंठ लगाये हो, और यवनों को अपनाये हो। 
कलिपावन नाम कहाये हो, ए नदिया वाले गौर लला ॥

तुम आप नचे ओ नचाये हो, दोऊ भुजा विशाल उठाये हो ।
सबको रस प्रेम लुटाये हो, ए नदिया वाले गौर लला ॥

मुख चंद्र से चंद्र लजाये हैं, लाख रूप को काम लुभाये है । 
जन जन जग के गुण गाये हैं, ए नदिया वाले गौर लला ॥

वनमाला वक्ष सुहाये हैं, उज्जवल रस बृज मन भाये हैं । 
नयनों से सोई बरसाये हो, 'विरही' के ठाकुर गौर लला ॥




### 17. पतित पावन शचिनंदन ###
पतित पावन शचिनंदन, तुम्हारे द्वार आये हैं। 
अधम कलिकाल के अनेकों ही, गले तुमने लगाये हैं ॥

किया पावन सभी संसार, कर हरिनाम संकीर्तन, 
कही हरिनाम की महिमा, नहीं दूजा कोई साधन ।
प्रचारा नाम घर घर में, सभी अपने बनाये हैं ॥

हरि भक्तों पे काजी मार, कोड़ो की लगाता था. 
नहीं था नाम भावते का, न कोई भक्त पाला था।
हरि का नाम गा गा कर, यवन से भक्त बनाये हैं 

बनाया भक्त यवनों को, नजर फिर टेढ़ी क्यों हम पर.
तुम्ही हो लो पतित पावन, कहां भटकेंगे हम दर दर । 
करो दृष्टि कृपा की अब, नजर तुमसों लगाये हैं ॥




### 18. अधमन के हित आए गौरा ###
अधमन के हित आये गौरा, पापिन के हित आये । 
दीनन के हित आये गौरा, पतितन के हित आये ॥

छल-छल दोऊ नयना बरसे, प्रगट विरह हरि गाये । 
दोऊ भुजा उठाये कर से, दीन जनहिं उर लाये ॥

जिन दर्शन को देवा तरसे, बार बार सिर नाये । 
ऐसे हरि प्रगटे भूतल पे, मूरख जान न पाये ॥

जगाई मधाई पतित उद्वारे, यवन अधम अपनाये । 
वन के पशुन कराये कीर्तन, बाघन को नचवाये ॥

राधा नाम धाम प्रगटाये, अपनो रस लुटवाये ।
धन्य कलि है धन्य है 'विरही', अदभुत लीला गाये ॥




### 19. घर छोड़ के न जइयो ###
घर छोड़ के न जइयो, रहि हैं न प्राण तुम बिन । 
ये वृद्ध मातु तेरी, तुम बिन जिये न इक छिन ॥

परलोक में पिता हैं, सन्यास भ्रात तेरे । 
प्राणों के प्राण तुम हो, रहें कैसे प्राण तुम बिन ॥

विष्णु प्रिया पियारी, सुकुमारी नयन पुतरी । 
तुम नयन के हो तारे, कैसे रहेगी तुम बिन ॥

जो भक्त जन तुम्हारे, रहते हैं संग निशदिन । 
कैसे करेंगे कीर्तन, रोयेंगे द्वार तुम बिन ॥

नवद्वीप की है शोभा, नवदीप चंद्र तुम से । 
अंधियारी रैन होगी, गौरांग-चंद तुम बिन ॥

प्राण ! निमाई ! बाप ! हे विश्वम्भर। 
रोवेंगे नारी नर सब, कीर्तन के प्राण तुम बिन ॥

कल प्रात आके पूछेंगे, सब हैं कहां निमाई। 
किस किस से क्या कहूंगी, जीवन आधार तुम बिन ॥

'विरही' के प्राण जायेंगे, हे नाथ साथ तेरे । 
जीवन के धन तुम्ही हो, रहे मीन कैसे जल बिन ॥



### 20. दिखलाओ गौरांग आपकी सूरत प्यारी जी ###
दिखलाओ गौरांग आपकी सूरत प्यारी जी, प्रेम प्रचारी जी ॥

भक्तों को निज लेकर घर घर, नाम प्रेम का दान दिया, 
शरण लेय नहीं लेय शरण, उन सबका ही कल्याण किया.
अधम से अधम उधारे, अब तो हमारी बारी जी ॥ प्रेम प्रचारी...

जगाई मधाई पतित बहुत थे, उनको तुमने तारा है, 
काजी यवन सभी उद्धारे, हमको काहे बिसारा है.
पतित सबसे जानो फिर भी, देरी दारी जी ॥ प्रेम प्रचारी...

दीन दुखी अपनावो सुना हम, गले लगाते हो, 
पापी अधिक हो जो उनको तो, तुरत अपनाते हो,
हमको नहीं अपनाओ तो बदनामी भारी जी ॥ प्रेम प्रचारी...

ले सन्यास गये नदिया से, माता भक्त रुलाये थे, 
आई गई मन दया, दरश आ फिर दिखलाये थे.
एसी दया की दृष्टि करो, हम बहुत दुखारी जी ॥ प्रेम प्रचारी...

नन्दनन्दन तुम राधा भाव धर, जो नदिया अवतार लिया, 
राधा प्रेम रस वृन्दावन चख, जग मे भी प्रचार किया,
ऐसे दुर्लभ इसके जन कब, वे अधिकारी जी ॥ प्रेम प्रचारी...

लिये खोल करताल भगत जन, बीच जो आते हो. 
भुजा उठाये नाच आप जो, हरि हरि गाते हो,
'विरही' के मन वैसी मूरत, बसे तुम्हारी जी ॥ प्रेम प्रचारी...



### 21. मेरे प्यारे हैं गौर किशोर ###
मेरे प्यारे हैं गौर किशोर, छवि मतवाली है।

घुघराले सिर केश सजे हैं, तामें सोहे मालती माला, 
कोटि-चन्द्र मुख-कान्ति कीन्हे, तीनो भुवन उजाला गौरा,
कपोलन लाली है-2 , 
            छवि मतवाली है।

भक्तन संग द्वार गुण गाये, राधा भाव विभोरा गौरा, 
बाजत मधुर मृदंग ताल ध्वनि, नाचें सुंदर प्यारे गौरा,
लखे कोई ख्याली है-2 ,      
            छवि मतवाली है।

दीन पतित जन गले लगाये, दोनो भुजा उठाये गौरा, 
नाम प्रेम दे जीव उद्धारे, बाघन को नचाये गौरा,
परम गुण शाली है-2 , 
            छवि मतवाली है।

'विरही' कमल पद की छाया में, बहुत अधिक सुख पाये गौरा, 
कमलनयन शचि सुवन नाम सुन, तीनो ताप नसाये गौरा,
सब विपदा टाली है-2 ,
            छवि मतवाली है।




### 22. अनोखे गौर बनकर के ###
अनोखे गौर बन कर के, 
श्री राधा कृष्ण आये हैं। 
दो से एक ही बन कर, 
श्री राधा कृष्ण आये हैं ॥

राधा ही कृष्ण को जाने, 
कृष्ण राधा को जाने। 
परस्पर को प्रकट करने, 
श्री राधा कृष्ण आये हैं ॥

वह श्यामल रूप में जादू भरा, 
यह राधा ही जाने । 
राधा बन रूप रस पीने, 
श्री राधा कृष्ण आये हैं ॥

तद्द्वार कृष्ण में अमृत भरा, 
यह राधा ही जाने । 
राधा बन नाम रस पीने, 
राधा कृष्ण आये हैं॥

राधा बस देना ही जाने, 
श्री कृष्ण लेना ही जाने । 
उसी प्रेम रस को लुटवाने, 
श्री राधा कृष्ण आये हैं ॥




### 23. नित्यानन्द राय मेरे परम दयाल ###
नित्यानन्द राय मेरे परम दयाल । 
पतितों के बन्धु अरु दीन प्रतिपाल ॥

प्रेम मद मत्त नाचें, चलें गज चाल । 
हरि हरि गौर नाम गावें सुरसाल ॥

दीन दुखी देखी लेत, कंठ भुज डाल । 
घर घर लुटायो ब्रज प्रेम धन माल ॥

अधमों का राखे मन में बहुत खियाल । 
वंचित न करिये दुःखी 'विरही' बेहाल ॥




### 24. गौरा गा जइयो मधुर मधुर हरिनाम ###
गौरा गा जइयो मधुर मधुर हरिनाम ।

हम भूलें तुम तो ना विसारो, 
अपने नाम की ओट दे तारो, 
चांद सा मुख दिखला जइयो ॥ गौरा..

माया का अंधियार है भारी, 
पड़े हैं हम भव सिंधु मंझारी, 
नाव किनारे लगा जइयो ॥ गौरा..

मारियो जिन तिन को भी उधारियों, 
अपनो प्रेम दे जन्म सुधार्यो, 
अपराधी जीव सुधा जइयो । गौरा..

दुष्टन के संग भयो दुखारी, 
निज जन संग देवो सुखकारी, 
विमुखन संग छुड़ा जइयो । गौरा ..

सो रस रास मधुर वृन्दावन, 
जेहि लागि धारण कियो गौर तन, 
कुछ रस रहस्य बुझा जइयो ॥ गौरा..

'विरही' कपटी पतित ओ भारी, 
ता पर कृपा उचित तुम्हारी, 
नाम की लाज बचा जइयो । गौरा..




### 25. प्रेमी बन सदा तू प्रेम से ###
प्रेमी बन सदा तू प्रेम से, 
गुण गौर गाया कर । 
है मानुष जन्म ये अनमोल, 
वृथा मत गंवाया कर ॥

है भाई बन्धु जो तेरे, 
सभी स्वास्थ के साथी हैं। 
जाना है अकेला अंत ये, 
मत भूल जाया कर ॥

प्रभु के जन तेरे साथी हैं, 
सच्चे जान ले मन में । 
जो कहते हैं सो बाते भी,
कुछ कुछ मान जाया कर ॥

है ढोता बोझ दुनियां के, 
भुलाकर काम सब अपना । 
ये सपना सा है मन मे जान, 
कभी तो जाग जाया कर ॥

ये देखा सब मगर फिर भी, 
तुम्हे लालच हुआ भारी । 
ये अपना कुछ नहीं 'विरही', 
सदा हरि को रिझाया कर ॥




### 26. महामंत्र मुख से जपाकर ###
महामंत्र मुख से जपाकर जपाकर। 
सदा गौर हरि मुख कहाकर कहाकर ॥

कलिकाल में है यही इक सहारा, 
पतितों का होता है जिससे गुजारा॥
हरदम यही धुन रटाकर रटाकर, 
सदा गौर हरि मुख कहाकर कहाकर ॥
महामंत्र...

महामंत्र के गौर सुंदर हैं दाता, 
वही हैं सभी के पिता और माता॥
यही पाठ निसदिन पढ़ाकर पढ़ाकर, 
सदा गौर हरि मुख कहाकर कहाकर ॥ 
महामंत्र...

शची के दुलारे हैं दीनो के बंधु, 
हैं करुणा के आलय महाप्रेम सिंधु।
उनके चरण चित धराकर धराकर, 
सदा गौर हरि मुख कहाकर कहाकर ॥ 
महामंत्र...

'विरही' सदा से है विपदा का मारा, 
हुआ है सुखी जब मिला गौर दुबारा।
उसी दर का पूजन कियाकर कियाकर, 
सदा गौर हरि मुख कहाकर कहाकर ॥ 
महामंत्र...




### 27. हमें तो सुनावो शचिसुत की बातें ###
हमें तो सुनावो शचीसुत की बातें। 
हमें न रूचे कोई इत उत की बातें ॥

श्रवण में भनक कीर्तन की पड़ी जब। 
फीकी लगी तबसे धन जन की बातें ॥

कर्म ज्ञान योग और तप अन्य साधन। 
हमें तो लगी सब मुसीबत की बातें ॥

कहे कोई जग में किसी से ग्ले कुछ। 
हमें तो है करनी प्रभुजन से बातें ॥

श्री गौरांग गौरांग रटे जाओ प्यारे।
हरिबोल छूटेंगे कलियुग की बातें ॥

पूनम निशा को मिले गौर चंदा। 
टली सब टली अब अमावस की रातें ॥




### 28. श्रवण सकल सुखदायक हे ###
श्रवण सकल सुखदायक हे,द्विज नायक हे,
      उज्जवल तिलक सुभाल,जय जय गौर हरे।

स्फुट अरविन्द सुलोचन हे, भव मोचन हे, 
      गलदोलित वनमाल, जय जय गौर हरे।

अखिल ब्रह्मांड उजागर हे, रस सागर हे, 
      सकल निगम श्रुति सार, जय जय गौर हरे।

दिग्विजयी मद भंजन हे, जन रंजन हे, 
      सुन्दर शची कुमार, जय जय गौर हरे।

चंद्र विनिंदित वदनम हे, गुण सदनम हे,
      मृदु मृदु श्री मुख हास, जय जय गौर हरे।

कमल नयन जल धार, भाव विकार हे, 
      मनहर नृत्य विलास, जय जय गौर हरे।

दुर्जन कल्मष नाशं, प्रेम प्रकाश हे, 
      वितरित बृज रस सार, जय जय गौर हरे।

श्री मुख हरि हरि नाद, विरह विसाद हे, 
      परम प्रेम अवतार, जय जय गौर हरे।




### 29. हरे कृष्ण हरे कृष्ण (कीर्तन) ###
हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे। 
हरे राम हरे राम राम राम हरे हरे ॥

नन्द के नन्दन यशोदा-जीवन राधिका-रंजन प्रेम भरे
रंग रंगीले छैल छबीले यमुना कूल कदम्ब तरे।

मोर मुकुट गल कुंज की माला, मुख पर मुरली अधर धरे
पीताम्बर चरणन नुपुर ध्वनि सुन कुल वधु नहिं रहत घरे।

(सोई) करत कीर्तन भक्तन मांहि, बोल हरि हरि भाव भरे।
गौर गोपाल की माधुरी मूरत, निरखत जन के नयन झरे ॥

भुजा उठाये नाचे निरंतर कृष्ण कृष्ण कहि हरे हरे।
नदिया बिहारी प्रेम प्रचारी, पतित उद्वारी गौर हरे ॥

प्रिया भाव धर श्री राधावर वृन्दावन रस प्रकट करे।
गोपी प्राणधन अपनो गूढधन नाम प्रेम रस दान करे ॥

'विरही' अधम को अपनावो हरि, होय दीन गुणगान करे।
गौर गदाधर राधा माधव, नित्य निरंतर हिय बिहरे ॥




### 30. जब गौर हरि सरकार ###
जब गौर हरि सरकार, फिकिर मोहे काहे का।

जीवों के हित भूतल आये, अधम यवन जन भी अपनाये।
अस पतितन के रिझवार, फिकिर मोहे काहे का ॥

जो जन शरण कबहु नहि आये, घर घर जाय के कंठ लगाये।
नयनन बहे रसधार, फिकिर मोहे काहे का ॥

पशु पक्षी पाषाण उबारे, नाम प्रेम ब्रज रतन बिखारे।
अस करुणा पारावार, फिकिर मोहे काहे का ॥

प्रेम के ठाकुर रूप रसाला, भये न है न है कृपाला।
दीनन हित दरबार, फिकिर मोहे काहे का ॥

नाचे गायें निज नाम लुटाये, युगल रूप अपनो दर्शाये।
'विरही' अधम उधार, फिकिर मोहे काहे का ॥



### 31. जो गौर को न जाने ###
जो गौर को न जाने, तो कृष्ण कैसे पाये। 
नवद्वीप न सुहाये, बृजवास कैसे पाये ॥

लीला न गौर सुमरे, रस हाथ कैसे आये। 
जो गौर को भजे ना, राधा कृपा न पाये ॥

लेता है सुन चरित जो, रसमय शचीसुवन के। 
बैकुंठ रस न भावे, तो मुक्ति कौन चाये ॥

काजी यवन उद्वारे, करुणा किरण से अपनी। 
एसी शरण न ली जब, पाये रतन गंवाये ॥

पशुओं ने प्रेम धन सब, पाया कृपा से जिनकी। 
हो के मनुज न पाया, विरथा जनम बिताये ॥

पाषाण भी थे पिघले, रस प्रेम के विरह में। 
मन जो गले न जग में, आये भी वे न आये ॥

'विरही' की प्रार्थना है, हे गौर पतित पावन। 
हमसे पतित अधम को, मन से नहीं भुलाये ॥




### 32. हमारे मन भाए गयो री ###
हमारे मन भाय गयो री शची जू को लाला।

सुंदर हेम शरीर की कांति, 
केश सोहे घुंघराला ॥ हमारे...

यज्ञ सूत्र सोहे कन्धे पर, 
तिलक सुशोभे भाला ॥ हमारे...

हरि दासन में हरि हरि बोले, 
नाचत होय मतवाला ॥ हमारे...

राधा भाव धरे नन्दनन्दन, 
हो गये गौर गोपाला ॥ हमारे...

दीनन भुजभरि कंठ लगावत, 
एसे दीन दयाला ॥ हमारे...

ब्रज वृन्दावन रस के दाता, 
भुवन अनन्त उजाला ॥ हमारे...

राधा माधव दोऊ मिलकर ,
इक कीन्हो रूप रसाला ॥ हमारे...

'विरही' अधम उधारन स्वामी, 
दीजे दरश कृपाला ॥ हमारे...



### 33. मेरे मन बस गए सुंदर गौर ###
मेरे मन बस गये सुन्दर गौर। 
सुन्दर गौर, सुन्दर गौर, सुन्दर गौर हरि सुन्दर गौर ॥

गंगातीर श्री नदिया नगरी, भक्तन संग मन चित चोर।
मात शची गौरांग जिमावे, जीमत गौर कहे हरि बोल ॥

शिष्य पढ़ावत हरि हरि गावत, रोवत कहे कहां नन्द किशोर।
नित्यानन्द अद्वैत गदाधर, मिलि मिलि रास किये इक ठौर ॥

नगर नगर हरि कीर्तन विहरत, बीथिन बीथिन गौर किशोर।
वृन्दावन रस मन्त्र रंगीलो, नृत्यत राधा भाव विभोर ॥

मोहि जन बिसर जाउ मेरे गौरा, तुम बिन प्राण निकर जै है।
'विरही' आस दास चरणन की, बनी रहो निशि वासर मोर ॥



### 34. दया के है सागर श्री नदिया बिहारी ###
बताया हमें कर कृपा ही गुरु ने। 
दया के हैं सागर श्री नदिया बिहारी ॥
श्री नदिया बिहारी, श्री नदिया बिहारी। 
श्री नदिया बिहारी, श्री नदिया बिहारी ॥

जो पतितों को हरदम था खटका नरक का। 
मिटा सब सुना नाम नदिया बिहारी ॥

मिले सबको जीवन नया फिर से इकदम। 
पुकारें जो इकबार नदिया बिहारी ॥

हो हिन्दु यवन या हो ब्राह्मण या चण्डाल।
बनाते हैं अपना श्री नदिया बिहारी ॥

न देखा सुना एसा अवतार पहले। 
बिना चाहे दें प्रेम नदिया बिहारी ॥

है करुणा परम ऐसी आये शरण बिन। 
जा घर घर में दें प्रेम नदिया बिहारी ॥

अधम जीव पामर औ निन्दक हरि के। 
सभी को उधारे श्री नदिया बिहारी ॥

न 'विरही' को कोई कृपा कर सका जब। 
कृपा की गुरु बन श्री नदिया बिहारी ॥


### 35. चैतन्य चरणों में क्या रस भरा है ###
चैतन्य चरणों में क्या रस भरा है, 
जी भरके देखा ही क्या है।

जगाई मधाई वे थे कितने पापी, 
मारा निताई को तब भी क्षमा की।
गौर निताई में कितनी क्षमा है, 
अभी तुमने जी भर के देखा ही क्या है ॥

कीर्तन बन्द काजी ने बिल्कुल किया था, 
मिले जब प्रभु उसने कीर्तन किया था।
प्रभु के दरश में न जाने कि क्या है, 
अभी तुमने जी भरके देखा ही क्या है ॥

यवन वेद निन्दक कठिन मायावादी, 
कर्म जड़ स्मार्त सभी पर कृपा की।
दिया प्रेम एसा कभी न दिया है, 
अभी तुमने जी भर के देखा ही क्या है ॥

हिंसक वन के बाघों ने भी नाम गाया,
 पाषाण पिघले करी एसी दया।
प्रभु भाव में एसा जादू भरा है, 
अभी तुमने जी भरके देखा ही क्या है ॥

ले अवतार पहले असुरो को मारा, 
अभी जिसने मारा उसे भी है तारा।
प्रभु चित में एसा करुण रस भरा है, 
अभी तुमने जी भरके देखा ही क्या है ॥




### 36. गायेंगे कीर्तन क्या जो गौर नहीं आए ###
गायेंगे कीर्तन क्या जो गौर नहीं आये। 
सब यंत्र पड़े रहते यंत्री न जो बजाये ॥

महाराज गौर सुन्दर उपास्य कीर्तन के। 
राजा न हो प्रजा को कैसे कोई निभाये ॥

पापी अधम उधारे करुणा अपार करके। 
भव जल में डूबते हैं कैसे कोई बचाये ॥

सुनते है यश तुम्हारा पशुओं को प्रेम बांटा। 
है नर पशु तुम्हारे रस बूंद दो पिलाये ॥

पाषाण गल गये थे रस प्रेम में तुम्हारे। 
'विरही' का मन कठिन है उसको भी दो गलाये ॥



### 37. बड़े मतवाले है सरकार नदिया वाले ###
बड़े मतवाले हैं सरकार नदिया वाले। 
सबसे निराले हैं सरकार नदिया वाले ॥

दुखी देख जीवों को भूतल में आये, 
गोलोक का प्रेमधन सबको लुटाये।
बड़े दिल वाले हैं सरकार नदिया वाले ॥

जगाई मधाई से अधमों को तारा, 
नीच पतित यवनों को उधारा।
करुण चित्त वाले हैं सरकार नदिया वाले ॥

किसी को दिखाया दीदार राम का है, 
किसी ने किया दीदार श्याम का है।
अखिल रूप वाले हैं सरकार नदिया वाले ॥

श्री राधा कान्ति से तनु को छिपाया, 
धरा रूप गौराङ्ग पर छिप न पाया।
भीतर से काले हैं सरकार नदिया वाले ॥

वहीं हैं वही बृज में बंशी बजाई, 
यहां करके कीर्तन है दुनिया भुलाई।
रसिक रंग वाले हैं सरकार नदिया वाले ॥

ब्रज वृन्दावन लुप्त भू प्रगटाई, 
श्री रूप से रीति प्रीति सिखाई।
मधुर प्रेम वाले हैं सरकार नदिया वाले ॥

पशु,पक्षी,पाषाण रस में डुबाये,
तो काहे पतित 'विरही' को भुलाये।
पावन नाम वाले हैं सरकार नदिया वाले ॥



### 38. परम अदभुत छटा देखी ###
परम अदभुत छटा देखी हमारे गौर सुन्दर की।

वह राधा भाव कांति धरके  उज्ज्वल किया त्रिभुवन।
गजब की है बनी शोभा, हमारे श्याम सुन्दर की ॥

जगाई ओ मधाई मारने वालों पे भी करुणा।
अनुपम ही कृपा देखी निताई गौर सुन्दर की ॥

किया यवनों को भी पावन ओ रुलाया प्रेम में एसे।
निराली है दया ऐसी हमारे गौर सुन्दर की ॥

वे नाचे भुज उठा के बीच भक्तों के मधुर ऐसे।
करें जादू अदा ऐसी हमारे गौर सुन्दर की ॥

हरि हरि बोल के धुन क्या सुनाई है परम प्यारी।
वह गूंजे है सदा दिल में हमारे गौर सुन्दर की ॥

जो भूले जीव 'विरही' से मगर भूलें न वे प्यारे।
मुहब्बत की वफ़ा ऐसी हमारे गौर सुन्दर की ॥



### 39. न जानू कौन हूं क्या हूं ###
न जानू कौन हूं क्या हूं, परन्तु गौर तेरा हूं। 
न सेवक भक्त पूरा हूं, परन्तु गौर तेरा हूं ॥
न होता कर्म मुझ से, ज्ञान तप अरु योग का साधन। 
वेद अरु शास्त्र क्या जानू, परन्तु गौर तेरा हूं ॥

कोई धनवान हो गुणवान, कोई विद्वान हो जग में। 
कोई है महान जो भी हो, परन्तु गौर तेरा हूं ॥

कोई भव सिंधु के मझधार, कोई है पार पापों के। 
न ये जानू कहां हूं मैं, परन्तु गौर तेरा हूं ॥

किसी का इष्ट कोई हो, किसी का हो कोई सेवक। 
मुझे क्या जो करे कोई, परन्तु गौर तेरा हूं ॥

सुना सन्तो से मैने है, चराचर के हो तुम स्वामी। 
ये माने या न माने जो, परन्तु गौर तेरा हूं ॥

बहुत जन्मो से भूला हूं, तेरे को तेरे भक्तों को। 
बनाओ दास दासों का, यदि मैं गौर तेरा हूं ॥

भला क्या कर सकूं भक्ति, व प्रीति चरणों में। 
पड़ेगा मानना तुझको, कि फिर भी गौर तेरा हूं ॥

ले के नाम प्यारा जो, तेरा रस भाव में नाचू। 
भुला दो और सब मुझको, यदि मैं गौर तेरा हूं ॥

किसी भी नरक में भेजो, या कोई स्वर्ग धामों में। 
रहे तेरे जन का संग प्यारा, यदि मैं गौर तेरा हूं ॥

ये 'विरही' विरह में तेरे, जला न जाने कब से है।
ये जो भी तुम्ही जानो सब, परन्तु गौर तेरा हूं ॥



### 40. हरे कृष्ण हरे राम नाम मुख बोल ###
हरे कृष्ण हरे राम नाम मुख बोल रे। 
सब धर्म शास्त्र सार नाम मुख बोल रे ॥

जन्म जन्म से भटकत आये, 
यह दुर्लभ मानुष तन पाये।
मत कर टाल मटोल रे, 
हरे कृष्ण हरे राम नाम मुख बोल रे ॥

नाम से तरे हैं कितने पापी,
साखी वेद पुराणन थापी।
है नाम बड़ा अनमोल रे, 
हरे कृष्ण हरे राम नाम मुख बोल रे ॥

शिव शुक नारद भी मुख गावें, 
सभी सन्त आधार बतावें।
गये भेद सब खोल रे, 
हरे कृष्ण हरे राम नाम मुख बोल रे ॥

श्री शची सुन्दर गौर गुणाकर, 
तारें पापी नाम सुनाकर।
'विरही' बजाकर ढोल रे, 
हरे कृष्ण हरे राम नाम मुख बोल रे ॥



### 41. प्यारे कीर्तन में मत शर्माया करो ###
प्यारे कीर्तन में मत शर्माया करो। 
कृष्ण गोविन्द गोपाल गाया करो ॥

मिला ये मनुष्य तन बड़े भाग्य से है, 
कृपा कर हरि ने दिया साज ये है।
गुरु सन्तों की संगत में जाया करो ॥

रोज खाते हो जो माल प्यारे हरि का, 
ओ पहरते हो भूषण बसन जर जरी का।
पहले प्रभुजी को भोग लगाया करो ॥

और गाते हो गीतों को माया के प्यारे, 
जीभ जिसने है दी भूल जाते हो प्यारे।
गीत कीर्तन प्रभुजी के गाया करो ॥

गुरु उपदेश लेकर करो नित भजन, 
करो ना नकल मन की मानी सृजन।
भक्ति रीति से जीवन बिताया करो ॥

बुरा मत करो तो न होगा बुरा, 
भूलकर न पियो भांग बीडी सुरा।
तमोगुण के भोजन न खाया करो ॥

नित लगाओ तिलक जो है हिन्दु जनम, 
हो गले में जनेऊ यह द्विज का धरम।
शिखा नाइयों से मत कटवाया करो ॥

भारतीय हो तो पश्चिम की काहे नकल, 
वेष भूषा तजी अपनी खोई अकल।
दुष्ट संग से धरम मत गंवाया करो ॥

ऋषि संतो की हंसी उड़ाते हैं जो, 
पूर्वजों को भी मूर्ख बताते हैं जो।
'विरही' जीवन नरक से बचाया करो ॥



### 42. अपने को हमने सौंप दिया ###
अपने को हमने सौंप दिया, हे गौर तुम्हारे चरणों में। 
ये बिनती है हर पल छिन की, रहे ध्यान तुम्हारे चरणों में ॥

ये जीवन क्या कई जन्मों के, हे नाथ हमारे आप ही हो। 
ये जीव तो क्या है, शिव विरंचि करतार तुम्हारे चरणों में ॥

हम भूले कृपा सारी हैं प्रभो, जो सदा आप करते आये।
अर्पित हो सचमुच दिया हुआ, घर बार तुम्हारे चरणों में ॥

धन जन कुल गोत्र सभी तुम हो, सुख संपत्ति हो अरु लाभ तुम्ही। 
ये लोक और परलोक सकल का, सार तुम्हारे चरणों में ॥

हे गौर कृष्ण कारुण्य निधे, सौंदर्य निधे, माधुर्य निधे।
ये तीन भुवन क्या कोटि भुवन, दूं वार तुम्हारे चरणों मे ॥

श्री नाम तेरा मुख पर नाचे, मैं नाचूं सदा संकीर्तन में।
 हो जाय दया के प्रेममये, अवतारे तुम्हारे चरणों में ॥

उद्धार पतन अपमान मान, सब प्रेम पे तेरे न्यौछावर।
सब कर्म ज्ञान अरु योग यज्ञ, बलिहार तुम्हारे चरणों में ॥

'विरही' विरह में क्या मांगे, तुम अपने हो तो फिर क्या है। 
तुम दर्शन दो या तड़पाओ, हो प्यार तुम्हारे चरणों में ॥

दो जन्म कहीं किसी योनि में, मैं भटकू कर्मवश स्वर्ग नरक। 
जो मिले तेरे प्यारों का संग, आधार तुम्हारे चरणों में ॥



### 43. मेरे गौरांग बसों मेरे नयना ###
मेरे गौरांग बसो मेरे नयना।

चरण कमल दोउ शीतल छाया, 
तजि त्रय ताप हमें अब रहना।

छोटे से मन के मंदिर में, 
आय के आप करो शुभ अयना ॥

श्रवण श्री नाम सुधारस कीर्तन, 
तेरे जन संग चरित तेरे कहना ॥

नाचो फिरि फिरि हिये आंगन में, 
हरि हरि बोल कमल मुख बयना ॥

अन्त समय आशा 'विरही' की,
निज जन संग दरश मोय देना ॥



### 44. पापी जीवडा यों ही जनम गंवाये ###
पापी जीवड़ा यों ही जनम गंवाये।
गर्भवास में कही भजन की, 
सभी वचन बिसराये।
लोभ विवश भटकत जग मांही, 
कछु नहिं हाथ आये ॥

सुत दारा अरु सुजन सनेही, 
सो ही मन मे भाये।
हरि हरिजन पितु मातु बन्धु निज, 
कीन्हे आप पराये ॥

जनम जनम युग युग यों बीते, 
काल व्याल के खाये।
'विरही' सन्त शरण गहि अवसर,
 बीते फिर पछताये ॥



### 45. मेरे घर आवो जी गौर हरि प्यारा ###
मेरे घर आवो जी गौर हरि प्यारा। 

तुम बिन सब जग लागे खारा, महाप्रभु प्यारा।
तन मन धन सब भेंट करूं जी, जाति कुल परिवारा ॥

पतित जान तब जन अपनायो, कहि गुण परम उदारा।
तुम गुणवन्त सुसाहब सुन्दर, मो में अवगुण सारा ॥

मैं निरगुण कुछ भाव न जानू, गुणविधि बकसन हारा।
'विरही' तोहि कीर्तन मे देखत, होय नयन सुखारा ॥



### 46. गौर जन आए घर मंगल गावो री ###
गौर जन आये घर मंगल गावो री। 

जनम जनम की टरी आपदा, आवो दर्शन पावो री।
हिल मिल सखी सब चौक पुराओ, बन्दनवार बंधाओ री (सखी )॥

केसर चन्दन और अरगजा, पुष्पमाल पहराओ री।
तुलसीदल मस्तक पर दीजे, चरण धोय मुख पावो री (सखी ) ॥

तुलसीमाल तिलक छवि निरखत, अपने मन हुलसाओ री।
'विरही' मुख गुण गौर हरि सुन, युगल चरण चित्त लावो री (सखी )॥



### 47. मेरे घर आए गौरांग जी के प्यारे ###
मेरे घर आये गौरांग जी के प्यारे। 
कर कृपा अपनों पन राख्यो, 
पतित जान निस्तारे ॥

मंगल गावो चौक पुराओ,
कदली रोपो द्वारे।
भाग जगे सखी हम दीनन के, 
दोष दुःख सब टारे ॥

आंगन मेरे हरिरस बरसत, 
गावत हरिजन प्यारे। 
बाजत मृदंग हरि हरि बोलत, 
'विरही' अधम सुधारे ॥



### 48. हिलमिल गावो री मंगल चार ###
हिलमिल गावो री मंगल चार। 
श्री गौरांग चन्द्र के प्यारे आये मेरे द्वार ॥

आज भलो शुभ घड़ी दिन सुन्दर, आज परम शुभ वार।
सेवक सदन सुसाहिब आये, मंगल सब सुख सार ॥

हरि रस बरसे हरि हरि मेघा, आंगन मूसल धार।
भीजत सखी सुन मन सगरो, 'विरही' प्रेम मंझार ॥



### 49. अब तो हरि नाम लौ लागी ###
अब तो हरिनाम लौ लागी। 
सब जग को वह माखन चोरा, 
नाम धर्यो बैरागी ॥

कित छोड़ी वह मोहन मुरली, 
कित छोड़ी सब गोपी।
मूंड मुडाई डोरी कटि बांधी, 
माथे मोहन टोपी ॥

मात यशोमति माखन काढन, 
बांधे जाके पांव। 
श्याम किशोर भयो नव गौरा, 
चैतन्य जाको नांव ॥

पीताम्बर को भाव दिखावे, 
कटि कौपीन कसे।
गौर कृष्ण की दासीं मीरा, 
रसना कृष्ण बसे ॥



### 50. जय जय सुंदर गौर किशोर ###
जय जय सुंदर गौर किशोर। 

मात पिता सुत भाई बंधु, 
तुम मेरे चित चोर।
जाति पांति कुल सगे संगाती, 
तुम लगि मेरी दौर ॥

ये जग सब अपने स्वास्थ को, 
वृथा मचावत शोर।
'विरही' के प्राणधन गौर गुणाकर, 
तुम हित दियो सब छोर ॥

`,dp=`

### 51. आली म्हाने लागे वृन्दावन नीको ###
आली म्हाने लागे वृन्दावन नीको। 
घर-घर तुलसी ठाकुर पूजा, दर्शन गोविन्द जी को ॥

निर्मल नीर बहत यमुना में, भोजन दूध दही को।
रत्न सिंघासन आप विराजें, मुकुट धरयो तुलसी को ॥

कुंजन-कुंजन फिरत राधिका, शब्द सुनत मुरली को। 
'मीरा' के प्रभु गिरधर नागर, भजन बिना नर फीको ॥




### 52. हमारो मुरली वारो श्याम ###
हमारो मुरली वारों श्याम।
बिन वंशी वनमाल चंद्रिका, आन न जानो नाम ॥
गोप रूप वृन्दावन चारी, पूरन जन मन काम। 
नंदगांव बरसाना गोकुल, कुंजगली गिरिधाम ॥
याही सों हित चित्त बढो नित, दिन दिन पल छिन जाम।
'नागरिदास' द्वारिका मथुरा,रसधानी सों न काम ॥



### 53. पायो जी म्हाने राम रतन धन पायो ###
पायो जी म्हाने राम रतन धन पायो। 
वस्तु अमोलक दी मेरे सतगुरु,  कृपा कर अपनायो ॥

जनम-जनम की पूँजी पाई, जग में सभी खोवायो। 
खर्चे नही कोई चोर न लेवे , दिन-दिन बढ़त सवायो ॥

सत की नाव खेवटिया सतगुरु, भवसागर तर आयो। 
'मीरा' के प्रभु गिरधर नागर, हरष-हरष यश गायो ॥



### 54. माई युगल नाम निधि पाई ###
माई युगल नाम निधि पाई ।
सुख सम्पदा जगत की झूठी, पाई संग न जाई ॥

जो जोड़े धन अधम करम तों,सर्वस्व होत न साई।
लोभी को धन काम न आवे, अन्त नरक ले जाई ॥

कुल को धरम कहा लौ कीजे, भक्तिन मन में आई।
युगल पिया सब तजो भजो हरि, चरण कमल सुखदाई ॥




### 55. भजन बिन चोला तेरो बे काम ###
भजन बिन चोला तेरो बे काम।

मल अरु मूत्र भर्यो नर सब तन,
निष्फल है यह चाम॥
बिनु हरि भजन पवित्र न हुई हैं, 
धोवो आंठो याम॥
काया छाडि हंस उड़ जै हैं,
पड़यो रहे धन धाम॥
अपनों ही सुत लुधर दै हैं,
सोच लेऊ  परिणाम॥
रूप कुंवर सब छाड़ि बसो बृज,
भजिये श्यामा श्याम॥



### 56. चरणन की रज पाऊं किशोरी तेरे ###
चरणन की रज पाऊं किशोरी तेरे ।
बैठी रहूं कुंजन के कोने श्याम राधिका गाऊ ।
जो रज शिव सनकादिक दुर्लभ, सो रज शीश चढाऊ ।
व्यास स्वामिनी की छवि निरखत, विमल विमल जस गाऊं ।



### 57. परम धन राधे नाम आधार ###
परम धन राधे नाम आधार। राधे नाम आधार, परम धन राधे नाम आधार ॥
वेद-पुराण संत सब गावें, महिमा अपरम्पार। जो गावे सोई तर जावे, हो भव-सागर पार ॥
वृन्दावन की कुंज गलिन में, गूँजत बारम्बार। राधे-राधे जपत निरन्तर, 'विरही' करे पुकार ॥



### 58. तजो मन हरि विमुखन को संग ###
तजो मन हरि विमुखन को संग।
जिनके संग कुबुद्धि उपजत है, परत भजन में भंग।
कहा होत पय पान कराये, विष नहीं तजत भुजंग ॥
कागहि कहा कपूर चुगाये, श्वान नहाये गंग।
खर को कहा अरगजा लेपन, मरकट भूषण अंग ॥
गज को कहा सरित अन्हवाये, बहुरि धरे वह ढंग।
पाहन पतित बाण नहिं बेधत, रीतो करत निषंग ॥
सूरदास कारी कामरि पे, चढ़त न दूजो रंग ॥



### 59. मैं तो गिरधर के घर जाऊं ###
मैं तो गिरधर के घर जाऊँ।
गिरधर म्हारो साँचो प्रीतम, देखत रूप लुभाऊँ ॥
रैण पड़े तब ही उठ जाऊँ, भोर भये घर आऊँ।
रैन-दिना वा के संग खेलूँ, ज्यों त्यों ताहि रिझाऊँ ॥
जो पहिरावै सोई पहिरूँ, जो देवे सो खाऊँ।
मेरी उनकी प्रीत पुरानी, उन बिन पल न रहाऊँ ॥
जहां बैठावें उतही बैठूँ, बेचे तो बिक पाऊं।
'मीरा' के प्रभु गिरधर नागर, बार-बार बलि जाऊँ ॥



### 60. बाज रही किस ओर मुरलिया ###
बाज रही किस ओर मुरलिया बाज रही। 
सुन सुन मुरली नाचत गोपी, नाचत नन्द किशोर ॥ 
सुन सुन मुरली घर से निकली, चली श्याम की ओर।
सुन सुन मुरली नाचत गोपी, नाचत नन्द किशोर ॥
दादुर मोर पपीहा नांचे, कोयल करत किलोल।
'सूरदास' बिन नैनहीं नाचत, लगी श्याम सों डोर ॥



### 61. वृन्दावन के राजा दोऊ ###
वृन्दावन के राजा दोऊ, श्याम राधिका रानी।
तीन पदारथ करत मजूरी, मुक्ति भरत जहां पानी ॥
करनी धरनी करत जेवरी, घर छावत हैं ज्ञानी।
जोगी जती तपी सन्यासी, इन चारों के जानी ॥
पनिहां वेद पुराण मिलनियां, कहत सुनत यह बानी।
घर घर प्रेमभक्ति की महिमा,'व्यास' सबहिं  पहचानी ॥



### 62. या मोहन के मैं रूप लुभानी ###
या मोहन के मैं रूप लुभानी। 
सुन्दर बदन कमल-दल लोचन,
बाँकी चितवन मंद मुसकानि ॥
यमुना के नीरे तीरे धेनु चरावे,
वंशी में गावे कान्हा मधुरी वाणी ॥
तन मन धन गिरिधर पे वारुं,
चरण कमल 'मीरा' लपटानी ॥



### 63. मोहि लागी लगन गुरु चरणन की ###
मोहि लागी लगन गुरु चरणन की।
चरण बिना कछु नाही भावे, जग माया सब सपनन की ॥ 
भव-सागर सब सूख गयो है, फिकर नहीं मोरे तरनन की ॥
'मीरा' के प्रभु गिरधर नागर, आस गहि गुरु सरनन की ॥



### 64. हे री मैं तो प्रेम दीवानी ###
हे री मैं तो प्रेम दीवानी, मेरो दर्द न जाने कोय ॥

घायल की गति घायल जाणै, जी कोई घायल होय। 
जोहरी की गति जोहर जाणै, की जिन जौहर होय ॥

सूली ऊपर सेज हमारी, सोबण किस  विध होय।
गगन मण्डल पर सेज पियाकी, किस विध मिलणा होय ॥

दरद की मारी वन वन डोलूँ, वैद्य मिला न कोय।
'मीरा' की प्रभु पीर मिटेगी, जब वैद्य साँवरिया होय ॥



### 65. मंगल जय श्री गौर किशोर ###
मंगल जय श्री गौर किशोर।
मङ्गल श्री वृन्दावन भूषण, राधा भाव रसिक रसबोर ॥
नित्यानंद अद्वैत गदाधर, श्रीवासादि चतुर चितचोर ॥
मङ्गल महा भाव भवित तन, रूप सनातन हिये हिलोर ॥



### 66. रचो है श्री वृन्दावन में रास गोविंदा ###
रचो है श्री वृन्दावन में रास गोविंदा ।
वृन्दावन से गोपी आई राधा जी के संग ।
बैल चढ़े शंकर जी आये पार्वती के संग ।
ब्रह्मा जी की झांझ बाजे, नारद के मोचंग ।
शंकर जी की डमरु बाजे, पारवती के संग ।
ऐर फेर संखियाँ प्यारी, बीच में गोपाल ।
ताता ताता थैया थैया, नाचे नन्दलाल ।



### 67. श्री वृन्दावन ध्याना है ###
श्री वृन्दावन ध्याना है, श्री वृन्दावन ध्याना है ।
गौर श्याम चरणारविन्द सौं, अब अनुराग बढ़ाना है ॥
रहे प्राण कि जाये सखी री, नियम यही दृढ़ ठाना है ॥
'ललित लहैती' उठत बैठत, युगल नाम गुण गाना है ॥



### 68. हे गौर चंद्र मेरे आजा ###
हे गौरचंद्र मेरे आजा । हे गौरचंद्र मेरे आजा ॥

दीन दु:खी जन तुम्हें पुकारे, तुम हो केवल नाथ सहारे।
नदियापुर महाराजा, हे गौरचंद्र मेरे आजा ॥

शीतल चरण सरोज की छाया, हरे कठिन कलिकाल की माया।
धुन हरि बोल सुनाजा, हे गौरचंद्र मेरे आजा ॥

'विरही' विरह तप्त अतिभारी, दिखलाओ निज सूरत प्यारी।
हिय की आग बुझा जा, हे गौरचंद्र मेरे आजा ॥



### 69. हमारे ब्रज के रखवाले ###
हमारे ब्रज के रखवाले, कन्हैया राधिका रानी ।
मेरे नैनों के हैं तारे, कन्हैया राधिका रानी ॥

कहो प्यारे कहां जायें, भुलाकर अब शरण तेरी ।
सहारे बे सहारों के, कन्हैया राधिका रानी ॥

उबारे अनगिनत पापी, उद्वारे कई अधम हमसे ।
बिसारे क्यों हो पन अपना, कन्हैया राधिका रानी ॥

न जब तक 'श्याम' अपनायें, किशोरी न करे करुणा ।
पुकारे जायेंगे हर पल, कन्हैया राधिका रानी ॥



### 70. जय राधा माधव जय कुंज बिहारी ###
जय राधा माधव, जय कुंज बिहारी ।

जय गोपीजन वल्लभ, जय गिरवरधारी - जय गिरवर धारी ॥

जय राधा माधव, जय कुंज बिहारी ।

जय यशोदा नंदन, जय ब्रज जन रंजन, जय ब्रजजन रंजन ॥
जय यामुना तीर वनचारी, जय कुंज बिहारी ॥

जय राधा माधव, जय कुंज बिहारी ॥



### 71. दधि माखन के चोर पकड़ लिए राधा ने ###
चोरी करन गये बरसाने-२, जो तो हो गई भोर, पकड़ लये राधा ने
कोई कोई सखियां गुलचा मारे, कोई रही झकझोर, पकड़ लये राधा ने
ग्वाल बाल सब रोवन लागे, बृज मे मच गयो शोर, पकड़ लये राधा ने ॥
अबकी बार छोड़ दे ग्वालन, अब न आऊं तोरी खोर, पकड़ लये राधा ने
धोका देकर चलो गयो छलिया, गयो मटकिया फोड़, पकड़ लये राधा ने
'चन्द्रसखी' भज बाल कृष्ण छवि, छलिया नन्द किशोर, पकड़ लये राधा ने ॥



### 72. उठो जीव जागो जीव गौर चंद्र बोले ###
#1) पंचतत्व महामंत्र #
श्री कृष्ण चैतन्य प्रभु नित्यानन्द । 
श्री अद्वैत गदाधर श्रीवासादि गौर भक्त वृन्द ॥
#1.1 #
प्रभु नित्यानंद मेरे ,गुरु नित्यानंद। 
पतित पावन जय ,गौर भक्त वृन्द ॥
#1.2#
गौरा भक्त वृन्द मेरे, प्रभु नित्यानंद । 
पतित पावन जय ,गौर भक्त वृन्द ॥

#2 महामंत्र#
हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे। 
हरे राम हरे राम राम राम हरे हरे ॥

#3#
उठो जीव जागो जीव गौर चंद्र बोले।
सोवत निद्रा की गोद माया माहिं भूले ॥

भजिहौं श्री हरि बोल आयो जग भीतर।
भूल गयो रे भाई अविद्या के अन्दर ॥

तव हित करन में  लियो अवतार।
मम बिन बन्धु जग कौन है तुम्हार ॥

लायो है औषधि तव माया नाश लागि।
हरिनाम महामंत्र लेहु तुम मांगि ॥

'भक्ति विनोद' यह सुनकर जागियो।
सोई महामंत्र प्रभु चरण पड़ि मांगियो ॥



### 73. चलो मन गंगा जमुना तीर ###
चलो मन गंगा जमुना तीर ।
गंगा जमुना निर्मल पानी, शीतल होत शरीर ।
मोर मुकुट पीताम्बर सोहे, कुण्डल झलकत हीर ।
बंशी बजावत गावत कान्हा, संग लिये बलवीर ।
मीरा के प्रभु गिरधर नागर, चरण कमल पर शीश ।



### 74. तीनों लोकन ते न्यारी राधारानी हमारी ###
तीनो लोकन ते न्यारी, राधा रानी हमारी ॥

ब्रम्हा विष्णु पार न पावें,
ऋषि मुनि नित ध्यान लगावैं,
पार न पाये बिहारी, राधा रानी हमारी ।

प्रात होत जो राधा बोलत,
सुन्दर श्याम पास मे डोलत,
इंद्र लगावैं बुहारी, राधा रानी हमारी ।

सर्वेश्वरी जगत कल्याणी,
सबकी मालिक राधा रानी,
कोई न रहता भिखारी, राधा रानी हमारी ।

एक बार जो बोलत राधा,
जनम मरण की मिट जाय बाधा,
इन चरणन बलिहारी, राधा रानी हमारी ।



### 75. मैं गोवर्धन को जाऊं मेरे वीर ###
मैं गोवर्धन को जाऊं मेरे वीर, 
नाय माने मेरो मनवा ॥

सात कोस की दे परिकम्मा-२, 
मानसी गंगा नहाऊं मेरे वीर ॥

सात सेर की करी कढैया-२, 
मैं पेड़ पेड़ पे खाऊं मेरे वीर ॥

चकलेश्वर के दर्शन करके-२, 
सन्तन नोत जिमाऊं मेरे वीर ॥

'चंद्रसखी' भज बाल कृष्ण छवि-२, 
हरि चरणन चित लाऊं मेरे वीर ॥



### 76. श्री गोवर्धन महाराज ###
श्री गोवर्धन महाराज-महाराज, 
तेरे माथे मुकुट विराज रह्यो ।

तोपे पान चढ़े तोपे फूल चढ़े, 
तोपे चढ़े दूध की धार-हो धार ॥ तेरे...

तेरे कानन कुण्डल साज रहे, 
तेरी ठोड़ी पे हीरा लाल-को लाल ॥ तेरे...

तेरे गले में कंठा साज रह्यो, 
तेरी झांकी बनी विशाल-हो विशाल ॥ तेरे...

तेरी सात कोस की परिकम्मा, 
अरु चकलेश्वर विश्राम-हो विश्राम ॥ तेरे...



### 77. यही हरि भक्त कहते हैं ###
यही हरि भक्त कहते हैं, यही सद्ग्रन्थ गाते हैं।
न जाने कौन से गुण पर, दयानिधि रीझ जाते हैं॥

नहीं स्वीकार करते हैं निमंत्रण नृप दुर्योधन का।
विदुर के घर पहुँचकर भोग छिलकों का लगाते हैं॥

न आये मधुपुरी से गोपियों की दुख कथा सुनकर।
द्रौपदी की दशा पर द्वारिका से दौड़े आते हैं॥

न रोये वन गमन में श्री पिता की वेदनाओं पर।
उठाकर गीध को निज गोद में आँसू बहाते हैं॥

कठिनता से चरण धोकर मिले कुछ बिन्दु विधि हर को।
वे चरणोदक स्वयं केवट के घर जाकर लुटाते हैं॥



### 78. श्री श्याम चरण सुखदाई ###
श्री श्याम चरण सुखदाई भजन करो भाई, ये जीवन दो दिन का।

है मानव जंगल की लकड़ी, आग लगे जल जाई ॥ भजन...
है मानव कागज की पुड़िया, हवा लगे उड़ जाई ॥ भजन...
है मानव माटी का ढेला, बूँद पड़े गल जाई ॥ भजन...
है मानव पानी का बबूला, पल भर में मिट जाई ॥ भजन...



### 79. गजब करि डारे जी या गौरा कीर्तन वारे ने ###
या गौरा कीर्तन वारे ने, गजब करि डारे जी।
श्री गौर हरि मतवारे ने, गजब करि डारे जी॥

श्रीशचि सुत सुन्दर प्यारे ने, गजब करि डारे जी।
नदियापुर में जनम लियो है, त्रिभुवन बजे नगारे जी॥

जगाई मधाई अधम जनों के, जीवन आप सुधारे जी।
काजी यवन पठान पीर ओ, पापी पार उतारे जी॥

कलि पावन अवतार प्रेम मय, हरि हरि आप उचारे जी।
नाचत गावत रस बरसावत, प्रिया भाव उर धारे जी॥

वन के बाघ पशु हिंसक सब, नाचे नाम पुकारे जी।
'विरही' सन्तन के प्यारे भये, दुष्टन के रखवारे जी॥



### 80. गौरा तेरे देखे मगन होय अंखियाॅं ###
प्यारी की कान्ति जो धरि आये मोहना, संग रसिक जन सब ब्रज सखियाॅं।
गंगा के तीर रास संकीर्तन, यमुना वृन्दावन की झलकियाॅं॥ 
कोमल चरण कमल में नूपुर, ता ता थई थई नाचे धाधकियाॅं। 
केश मुकुट गल मालती माला, कानन कुण्डल नाक बुलकियाॅं॥ 
नदिया सुधाकर प्रेम मूरतिधर, "विरही" हरि ध्वनि मोहे मन पखियाॅं।



### 81. हमे भी साथ लेते जा, अरे मतवाले सन्यासी ###
हमें भी साथ लेते जा, अरे मतवाले सन्यासी।
करेंगे हम तेरी सेवा, अरे मतवाले सन्यासी॥

लगी है धुन ये क्या मथुरा ओ वृंदावन के जाने की।
जहां तुम हो वहीं मथुरा, अरे मतवाले सन्यासी॥

तेरे इन चरण कमलों को नंगा देख भूमि पर।
चुभे है दिल में कांटा सा, अरे मतवाले सन्यासी॥

तजी माता - शचि विष्णु, प्रिया रोते भगत सारे।
ये "विरही" क्या करे जाये कहां, मतवाले सन्यासी॥




### 82. परमधन हमारे नाम निमाई ###
परमधन हमारे नाम निमाई।
कृपा करी गुरुदेव दयानिधि, जब यह सम्पति पाई।
श्री चैतन्य महाप्रभु प्यारे, जाप जपत सुख दाई।
सरस माधुरी आश्रित जन की, निसि दिन करत सहाई।



### 83. मैं तो वारी जाऊं शचीकुमार ###
मैं तो वारी जाऊं शचीकुमार, तुम्हारे लटका पे॥

हरि हरि धुनि सुन मोहे जग जन। छूटे घर परिवार, तुम्हारे लटका पे।
श्री गंगा तट हरि भक्तन में। नाचो भुजा पसार, तुम्हारे लटका पे।

दीन पतित सब कंठ लगाये। ऊंच न नीच विचार, तुम्हारे लटका पे।
जगाई मधाई काजी यवन जन। कीन्हे सभी उद्धार, तुम्हारे लटका पे।

प्रेम दान दे प्रगट प्रेम निधि। प्रिया भाव उर धार, तुम्हारे लटका पे।
"विरही" पतित, पति तुम पावन अति। गौरा परम उदार, तुम्हारे लटका पे।




### 84. जय जय राधा रमण हरि बोल ###
जय जय राधा रमण हरि बोल - 2
हरि बोल - हरि बोल । जय जय...

नटनागर नवल किशोर रसिया,
प्यारो ब्रज को छैल कान्हा मन बसिया,
करे कालिन्दी कूल किलोल ॥ जय...

अंखियन काजल मृग छोना सो,
नख बेसर जादू टोना सो,
दोनो रस के भरे हैं कपोल ॥ जय...

अंगड़ाई ले मृदु मुसकन से,
कजरीली तिरछी चितवन से,
सुखदास बिका बिन मोल ॥ जय...



### 85. गौर प्यारे को जो नहिं जाना है ###
गौर प्यारे को जो नहिं जाना है। 
जानो निश्चय वृथा जग में आना है॥

कलियुग पावन करन हित, आये श्री शचिलाल।
सुन सुन कीर्तन नाम रस, पापी भये निहाल॥ 
तूं भी हो जा उन्हीं का दीवाना है॥ गौर॥ 

प्रिया भाव अरु कान्ति को लेकर, आये श्री घनश्याम।
नादिया वृन्दावन कियो, अपनो लीला धाम॥ 
तहाॅं लूटो छवि का खजाना है॥ गौर॥ 

नाचे वन के बाघ भये, पशु पक्षी रस भोर।
पिघले जड़-पाषाण पर, तूं क्यों भयो कठोर॥
फिर तो तेरा न कोई ठिकाना है॥ गौर॥ 

गौर हरि जन संग कर, अरु नाम रस पान।
राधा-माधव युगल की, सेवा में कल्यान॥ 
"विरही" अपने को धन्य बनाना है॥ गौर॥



### 86. लगन गौर से हम लगाए हुए है ###
लगन गौर से हम लगाए हुए है
जो अरसे से उर में बिठाये हुये हैं॥

निकाले भी कोई तो कैसे निकाले।
जो कण कण में अपने समाये हुये हैं॥

न देखा सुना कोई उनसा कहीं भी।
वे निज ओर सबको झुकाये हुये हैं॥

दो बाहें उठा सबको दिल से लगायें।
फरक सब तरह के मिटाये हुये हैं॥

पतितों के पावन को पतितों की चाह है।
यों दरबार अपना लगाये हुये हैं॥

हरि को तो हराने की आदत वही है।
वे 'विरही' का दिल भी चुराये हुये हैं॥



### 87. एहो विधि ना तोपे आंचल पसार मांगू ###
एहो विधि ना तोपे, आंचल पसार मांगू। 
जनम जनम दीजो, मोहे बृज बसिवो॥

जाति अहीर की, समीप नंद घर। 
श्याम के संग संग, घरी घरी हंसिवो॥

दही के दान मिस बृज गलियन में। 
श्याम के संग अंग, अंग को परसीवो॥

छीप के स्वामी गिरि, धरन श्री विट्ठल। 
शरद पूनम निशि, रास विलसवो॥




### 88. श्री गौर चंद्र प्यारे मेरे रूप ओ सनातन ###
श्री गौर चंद्र प्यारे मेरे श्रीरूप ओ सनातन। 
सेनापति थे दोनों श्रीरूप ओ सनातन॥

गज बाजि द्वार पर थे, इक दिन थे एशो इशरथ।
गोस्वामी बने ब्रज में, श्रीरूप ओ सनातन॥

थे दिव्य रत्न भूषण सिर पर मुकुट थे इक दिन।
ब्रज रज बनाये भूषण, श्रीरूप ओ सनातन॥

सोते थे स्वर्ण पलंगो कोमल शय्या पे जो नित।
ब्रज भू में आके लेटे, श्री रूप ओ सनातन॥

सुख भोग रस को त्यागे हरि प्रेम रस में पग कर।
मधुकर मधुकरी के, श्रीरूप ओ सनातन॥

गुदड़ी थी चीथड़ों की, मिट्टी का पात्र कर में।
मुख गाते राधे राधे, श्री रूप ओ सनातन॥

तजि महल ओ अटारी, ब्रज में बने भिखारी।
रसिकों के भूप थे वे, श्रीरूप ओ सनातन॥

रस भक्ति शास्त्र रचते, कुंजो में रह निरन्तर।
लीला मगन थे रहते, श्री रूप ओ सनातन॥

चरणों की धुलि 'विरही' चाहे जनम जनम में।
राधा के प्यारे परिकर, श्रीरूप ओ सनातन॥



### 89. हम चाकर गौर प्यारे के ###
हम चाकर गौर प्यारे के, हम सेवक गौर प्यारे के।
शची नन्दन मिश्र दुलारे के, हम सेवक गौर प्यारे के॥

(जिन) प्रेमदान दे सब अपनाये, वन पशु बाघन नाम लिवाये।
निज प्रेम लुटावन हारे के, हम सेवक गौर प्यारे के॥

प्रिया भाव दृग नीर बहाये, कृष्ण कृष्ण कहि नाचे गाये।
जग जीव नचावन हारे के, हम सेवक गौर प्यारे के॥

सब अवतारन के अवतारी, 'विरही' पद रज की बलिहारी।
जन कंठ लगावन हारे के, हम सेवक गौर प्यारे के॥




### 90. तेरी बंशी पे जाऊं बलिहार रसिया ###
तेरी बंशी पे जाऊं बलिहार रसिया, मैं तो नाचूंगी तेरे दरबार।

ओढ़ के आई मैं तो लाल चुनरिया,
मटकी उठा के मैं तो बनी रे गुजरिया,
मैं तो करने आई मनुहार रसिया। मैं तो...

तेरे पीछे मैं तो आई हूं अकेली,
बड़े गोप की नई नवेली,
मैं तो छोड़ आई सारा संसार रसिया। मैं तो...

जब से लागी मोही तोरी लगनवा,
विसर गया मोहे घर आंगनवा,
मैं तो छोड़ आई सारा परिवार रसिया! मैं तो...



### 91. संतन के संग लाग रे ###
           ॥दोहा॥  
कछू बने ना बाधरी, जब प्राण कंठ में आया ।
गुरू चरण अवलम्ब है, और सहारो नाय ॥
          ॥भजन॥
संतन के संग लाग रे, तेरी अच्छी बनेगी ।
अच्छी बनेगी तेरी बिगड़ी बनेगी ॥ संत के संग लाग रे...
होय तेरो बड़ो भाग रे, तेरी अच्छी बनेगी ॥

1)संतन संग कर सुक्रत (पुण्य) कमाई, राम चरण अनुराग रे -- तेरी अच्छी...

2)ध्रुव की बन गई प्रहलाद की बन गई, हरि सुमिरन में लाग रे -- तेरी अ...

3)कागा से तोय हंस करेंगे, मिटे जन्म जन्म के दाग रे -- तेरी अच्छी बनेगी..

4)मोह निद्रा में बहुत दिन सोये, जाग सके तो जाग रे -- तेरी अच्छी बनेगी ।

5)सुत, धन नारी, तीन आशायें (आसक्ति), त्याग सके तो त्याग रे -- तेरी अच्छी...

6)कहत कबीर राम सुमिरन में, तन पाग सके तो पाग रे -- तेरी अच्छी बनेगी




### 92. आनंद ही आनंद बरस रहा ###
आनंद ही आनंद बरस रहा, बलिहारी ऐसे सदगुरू की॥

धन भाग्य हमारे आज हुये, शुभ दर्शन ऐसे सदगुरू के।
पावन कीन्ही भारत भूमि, बलिहारी ऐसे सदगुरू की॥

गुरु नाम रूपी जल बरसाकर, गुरु प्रेम बगीचा लगा दिया।
खिल रही है ऐसी फुलवारी, बलिहारी ऐसे सदगुरू की॥

क्या ज्ञान छटा जिन इंद्र छटा, बरसत वाणी अमृत धारा।
वो मधुरी मधुरी हरि धुनि, बलिहारी ऐसे सदगुरू की॥



### 93. सबसों सुंदर है बरसानो ###
सबसों सुंदर है बरसानो, ब्रज में राधा रानी को ॥

जहां विराजें राधा रानी, जाको श्याम करें अगवानी,
महिमा वेदन हूं नाय जानी, पर्वत ऊपर मंदिर चमके-सब जग जानी ॥

खोर सांकरी बहुत रसीली,
दधि लै चली कुंवर गरवीली,
सखियां संग में बड़ी हठीली,
आगे मोहन गैल रोक लई, रूप लुभानी को ॥

दै जा दान कुंवारि रसिया को,
पीत पिछौरी कटि कासिया को,
कुंवारि हंसी लखि मन बसिया को,
घूंघट में तें छीन लियो, मनुवा मनमानी को ॥

गहवर वन की लता पतन में,
बिहरें राधा मोहन बन में,
फूले फूले तन में मन में,
बड़े बड़े सुर नर मुनि सुमिरें, राधा रानी को ॥



### 94. प्रभुजी मेरी लागी लगन मत तोड़ना ###
लागी लगन मत तोड़ना, प्रभुजी मोरी लागी लगन मत तोड़ना ॥
खेती बुआई मैंने तेरे नाम की (2), मेरे भरोसे मत छोड़ना ॥ प्रभु...
जल है गहरा नाव पुरानी (2), बीच भंवर मत छोड़ना ॥ प्रभु...
दासी की विनती सुन लीजो (2), हाथ पकड़ मत छोड़ना ॥ प्रभु...



### 95. मेरा गोपाल गिरधारी, ज़माने से निराला है ###
मेरा गोपाल गिरधारी, ज़माने से निराला है।
रंगीला है, रसीला है, न गोरा है न काला है ॥

कभी सपनो में आ जाता, कभी वो दूर हो जाता ।
ये तरसाने का मोहन ने, निराला ढंग निकाला है ॥

खुशी से दिल में आ जाओ, मेरे नैनो में बस जाओ ।
अरे गोपाल मंदिर ये, तुम्हारा देखाभाला है ॥

कभी ऊखल से बंध जाते, कभी ग्वालों के संग जाते ।
तुम्हारी बाल लीला ने, अजब धोखे में डाला है ॥

कभी वह रूठ जाता है कभी वह मुस्कराता है ।
इसी दर्शन के खातिर तो, बड़े नाजों से पाला है ॥

तुम्हे मैं भूलना चाहूं, मगर भूले नहीं बनता ।
तुम्हारी सांवरी सूरत ने, कुछ जादू सा डाला है ॥

तुम्हे मुझसे हजारों हैं, मगर मेरे तुम्ही तुम हो ।
तुम्ही सोचो हमारी और न कोई सुनने वाला है ॥




### 96. मेरे सदगुरु दीनदयाल ###
मेरे सदगुरु दीनदयाल, काग से हंस बनाते हैं ॥

अजब है गुरुजी का दरबार भरा यहां भक्तों का भंडार ।
शब्द अनमोल सुनाते हैं, हृदय की तपन मिटाते हैं ॥

गुरुजी भक्ति का देते ज्ञान, जीव का है इसमें कल्याण ।
नाम अमृत पिलाते हैं, संकीर्तन रास रचाते हैं ॥

गुरुजी नहीं लेते कुछ दान, वो रखते हैं भक्तों का मान ।
वो अपना माल लुटाते हैं, भक्तों को खूब छकाते हैं ॥



### 97. भई न बिरज की मोर सखी री ###
भई न बिरज की मोर सखी री मैं तो भई न....

अपने पंखों का मुकुट बनाती, धरते नंद किशोर। सखी री.

गिरवर चढ़कर टेर सुनाती, सुनते युगल किशोर। सखी री.

मात यशोदा चुगो चुगाती, भर-भर धरती कटोर। सखी री.

'मीरा' के प्रभु गिरिधर नागर, पाती दरस नित भोर। सखी री.



### 98. मुरली मनोहर नंदलाला ###
मुरली मनोहर नंदलाला, भज गोविंदा गोपाला ॥

भजो गिरधारी कहो बनवारी, प्रेम सिंधु आनंद बिहारी ।
कर में लिये मुरली वाला, भज गोविंदा गोपाला ॥

भज राधावर नागर नटवर, श्याम मुरारी गिरिधर गिरिधर ।
भज मन मोर मुकुट वाला, भज गोविंदा गोपाला ॥

भज नंद नंदन यशोमति नंदन, गोकुल बरसाना वृन्दावन।
भज बृज के गोपी ग्वाला, भज गोविंदा गोपाला ॥

माखन चोर श्री कृष्ण कन्हाई, विपिन बिहारी श्री यदुराई।
भज कन्हैया कृष्ण काला, भज गोविंदा गोपाला ॥

कालिय दह का नाग नथैया, ग्वाल बाल संग धेनु चरैया।
कांधे कारि कामरिवाला, भज गोविंदा गोपाला ॥

करुणा सागर दीनदयाला, जय केशव संतन प्रतिपाला।
'मधुसूदन दास' का रखवाला, भज गोविंदा गोपाला ॥



### 99. गौर हरि शरणम्  हमने पूछा संत से कि शांति कैसे मिले ###
हमने पूछा संत से कि शांति कैसे मिले।
बोले कमल मुख से वचन कहो गौर हरि शरणम् ॥

ताप सब कैसे कटें, कुछ ये भी तो बतलाइये,
बोले मधुर स्वर में रटो बस गौर हरि शरणम् ॥

वेद ओ वेदान्त सारे, पढ़ लिये कुछ न हुआ
बोले कि उनका सार है एक गौर हरि शरणम् ॥

जोग जप तप सब किये ना कुछ मिला न कुछ मिला,
युग है नहीं सबका वे बोले गौर हरि शरणम् ॥

पंथ मत सब देख के घबरा गया कि क्या करूं
मिट जाये घबराहट सभी कहो गौर हरि शरणम् ॥

फुरसत नहीं है ध्यान की, बतलाओ सीधा रास्ता,
बोले कि कुछ भी मत करो गा गौर हरि शरणम् ॥

जीव का कल्याण कैसे पार भव सागर से हो,
उद्धार हो जाये तेरा भज गौर हरि शरणम् ॥

पशु पक्षी और पत्थर तर गये जिस नाम से,
पापी यवन सारे तरे कह गौर हरि शरणम् ॥

'विरही' दुखों और संकटों से बच गया है एकदम
मिल गये गुरु नाम दीन्हा गौर हरि शरणम् ॥



### 100. एक बार ताज बेगम निकली हज करने को ###
एक बार ताज बेगम निकली हज करने को,
मुल्ला मौलवी और पीर साथ सभी दास हैं ॥


रास्ते में वृन्दावन बीच से ये गुजरे जब,
ताज बेगम बोली यहां किसका निवास है ॥


बोले सभी बेगम से, खुदा हिंदुओं का यहां,
अपना है खुदा बड़ा कावे में वास है ॥


ताज बेगम बोली चलो देखें पहले छोटा खुदा,
क्या है यहां करता और कैसे निवास है ॥


जाके छवि देखी जब वृन्दावन बिहारी की,
कर में लियो मुरली और मोर मुकुट वारे की
राधा संग श्याम खड़े तीन टेढ़े वारे की ॥


रह गई एकटक हो और बैठ उसी मंदिर में,
सामने सभी के श्री कृष्ण को सुनाने लगी ॥


"सुनो दिलजानी मेरे दिल की कहानी तुम,
रस्म की बिकानी बदनामी भी सहूंगी मैं।
देव पूजा ठानी ओ नमाज हूं भुलानी मैं,
तजे कलमा कुरान सारे गुनाह गरूंगी मैं" ॥


सांवरा सलोना सरताज सिर कुल्लेदार,
तेरे नेह दाग में निदाग हो रहूंगी मैं ।
नंद के कुमार कुर्बान तेरी सूरत पे,
हूं तो मुगलानी हिंदुवानी हो रहूंगी मैं ॥


खाक इस दुनिया पे डाली जायेगी,
जब लगन हरि से लगा ली जायेगी ॥


अब नहीं है सरह मेरे काम की,
श्याम मेरे हैं मैं प्यारे श्याम की,
झोपड़ी बृज में बना ली जायेगी ॥


कह दो मुल्ला मौलवी और पीर को,
पूजूंगी मैं कृष्ण की तस्वीर को,
आंख काबे से हटा ली जायेगी ॥


अब नहीं छेड़ो मुझे पछताओगे,
दिलजलों की आह में जल जाओगे,
बददुआ मेरी न खाली जायेगी ॥

अब कहीं मैं छोड़कर जाऊं नहीं,
जान दे दूंगी मरूंगी मैं यहीं,
होने दो जो होगी देखी जायेगी ॥

`,fp=`

### 101. दुनिया का बनकर देख लिया ###
दुनिया का बनकर देख लिया,
श्यामा का बनकर देख जरा ।
राधा नाम में कितनी शक्ति है,
इस राह पर चलकर देख जरा ॥

दुनिया के चक्कर में पड़कर,
कई जनम यूँ ही बरबाद किये ।
अब शरण में श्यामा की आकर,
राधा नाम सुमिर कर देख जरा ॥

राधा नाम में कितनी मस्ती है,
ये पूछो प्रेम दीवानों से ।
इस प्रेम के प्याले को पीकर,
इक बार तो पीकर देख जरा ॥

जो भक्ति मारग पर चलते हैं,
वो जग में अमर हो जाते हैं ।
ये प्यार हकीकी श्यामा का,
तू नींद से जगकर देख जरा ।



### 102. गुरुदेव विनय है दास की ###
गुरुदेव विनय है दास की,
कृपा बिंदु दो तो सुधार हो ।
जो तृण से दीन मैं बन सकूँ,
न कुछ भी मान का भार हो ॥

तरु सम बनाओ सहन कर सकूँ,
कष्ट सारे जो मिले ।
यह शक्ति दो मुझ हीन को,
चाहे जग में विपद हजार हो ॥

सबको सकूं भर मान दे,
ओ स्वयं अमानी रहूँ बना ।
गांऊ जो सुख से हरिनाम,
अपराध नष्ट हर बार हो ॥

ऐसी दया जो बनी रहे,
जीवन कृतार्थ हो नाथ हे ।
बल बुद्धि हीन ओ दीन हूँ,
करो आत्मसाथ आधार हो ॥

नहीं लेश भी कोई योग्यता,
करुणा किरण ही सार है ।
करुणा बिना जीना नहीं,
रो रो के बस बेजार हो ॥



### 103. कृपा बिंदु दिया, कर एई दासे (बंगाली) ###
गुरुदेव! कृपा बिन्दु दिया, कर एई दासे,
तृणापेक्षा अति हीन । 

सकल सहने, बल दिया कर, 
निज माने स्पृहाहीन ॥1॥

सकले सम्मान, करिते शक्ति, 
देह नाथ यथायथ । 

तबे तो गाइब, हरिनाम सुखे, 
अपराध हइबे हत ॥2॥

कबे हेन कृपा, लभिया ए जन, 
कृतार्थ हइबे नाथ । 

शक्ति बुद्धिहीन, आमि अति दीन, 
कर मोरे आत्मसाथ ॥3॥

योग्यता विचारे, किछु नाहि पाई, 
तोमार करुणा सार ।

करुणा नह'ले,
कांदिया कांदिया, प्राण ना राखिब आर ॥4॥




### 104. छोड़ो छोड़ो हरि विमुखो का संग ###
छोड़ो छोड़ो हरि विमुखों का संग, गौर गुण गाते रहो

संग हरि विमुखों का है दुखदाई, रात दिना की व्यर्थ लड़ाई ।
पर निन्दा ही सदा मन भाई, गौर भजन फिर कैसे सुहाई । 
मोड़ो मोड़ो इस मन की तरंग, गौर गुण गाते रहो ॥

गौर हरि हैं प्रेम प्रदाता, गौर जगत के पिता और माता । 
गौर नाम जिनके मन भाता, प्रेम उसी को ही मिल पाता ।
जोड़ो जोड़ो हरि नाम रस रंग, गौर गुण गाते रहो ॥

हरे कृष्ण नाम पशुओं ने गाया, श्री गौरहरि ने गले लगाया ।
पशुता पाप हर प्रेम पिलाया, कृष्ण कृष्ण कह के नचवाया । 
दौड़ो दौड़ो हरि भक्तों के संग, गौर गुण गाते रहो ॥

तृण से नीचा अपने को जानो, तरु से सहिष्णुता पहचानो । 
आप अमानी बनो नादानो, मान दूसरों को देना जानो ।
तोड़ो तोड़ो ये मन का घमण्ड, गौर गुण गाते रहो ॥

गौरांग की कितनी करुणा है भाई, त्रिताप ज्वाला शान्त कराई ।
महामंत्र दे पाप नसाई, हरि विमुखों को समझ न आई । 
फोड़ो फोड़ो दुष्पापों का भंड, गौर गुण गाते रहो ॥

श्री गुरुदेव के चरण शरण, राधाकृष्ण प्रेम मिलन भक्त सेवन,
निरन्तर श्रीनाम संकीर्तन, गौरांग कथा प्रेम नित नूतन,
ये न छोड़ो प्रभु प्रेम आनंद, गौर गुण गाते रहो ॥




### 105. मैं तो बारी जाऊं नंद जी के लाल ###
मैं तो बारी जाऊँ नन्द जी के लाल,
हरिधुन कैसे कराई?
कैसे भये शची जी के लाल,
हरि धुन कैसे कराई? ॥

दूध की मटकी मैं चूल्हे घर राखि,
दूध में आयो उबाल ॥

 मैं तो सोई थी अपने भवन में,
सुनी मृदंग की ताल ॥

कौन को भाव तेरे मन भायो,
कैसे भये गौर गोपाल ॥

द्वापर युग में तुम थे श्यामघन,
गौर हुए कलिकाल ॥

नाचे स्वयं नाम ले अपनो,
आप भये बेहाल ॥

'विरही' कलि पावन अवतारी,
प्रेम पंथ प्रतिपाल ॥



### 106. कीरत वृषभानु की दुलारी ###
कीरत वृषभानु की दुलारी,
हमारी राधा गिरधर की प्यारी ॥

गिरधर है श्याम, जैसे रैन अंधियारी,
(मेरी) राधा चंदा सी उजियारी ।
         हमारी राधा.... ॥

गली गली कुंजन में डोले बिहारी,
मेरी राधा की ऊँची अटारी ।
         हमारी राधा.... ॥

राधा के संग रास रचाये,
कर में मुरलिया धारी ।
         हमारी राधा.... ॥


राधा के चरणन पे, तन मन धन वारी,
'नारायण' बलिहारी ।
         हमारी राधा.... ॥



### 107. बहुत मन हरण है छटा मायापुर की ###
बहुत मन हरण है, छटा मायापुर की। 
तारण तरण है, धरा मायापुर की ॥

वह गंगा का तट और कुंजें सघन वन,
वे खग मृग वे तरुवर, सरोवर सुहावन ।
न्यौछावर है जिसपे छवि स्वर्गपुर की ।
         बहुत मन हरण है.... ॥

कहते रसिक जिसको, है गुप्त गोकुल,
कहें शास्त्र वैकुंठ, प्रगटा महीतल ।
नहीं जिसके कोई भी पुरी पटतर की ।
         बहुत मन हरण है.... ॥

राधा के बल्लभ, लिये भाव राधा,
प्रगट हो जहां काज निज मन का साधा ।
बड़ी जहां पे महत्ता है श्री राधावर की ।
         बहुत मन हरण है.... ॥

जहां पर है माया, प्रभु प्रेम माया, 
जगाई मधाई, जहां पलटे काया ।
मिटे जहं पे माया, अजी दुनिया भर की ।
बहुत मन हरण है.... ॥

तरे जहां काजी औ जड़ विद्या धारी, 
जहां रज के कण कण की महिमा है भारी ।
'विरही' को दो रज, द्विजवर घर के दर की ।
         बहुत मन हरण है.... ॥



### 108. मेरी आशा गौरांग, अभिलाष नदिया ###
मेरी आश गौरांग, अभिलाष नदिया। 
श्री नवदीप नदिया, श्री नवद्वीप नदिया ।
(जिसने) दीनो पतितों को, क्या-क्या है न दिया ॥

यशोदा के नंदन, बने जहां शचीसुत, 
वहीं का भरोसा, वही धाम नदिया ॥

पखारे चरण जिसकी गंगा सतत नित, 
वह दीनों का आश्रय श्री नवद्वीप नदिया ॥

जहां रज के कण कण में, हरिनाम की धुनि,
सुनाते सभी वेद नवद्वीप नदिया ॥

ये दुनिया के नश्वर स्वर्गलोक तक सब,
सनातन परम धाम श्री नवद्वीप नदिया ॥

हमें तो लगी चाह देखेंगे कब हम,
बरसता जहां प्रेम नवद्वीप नदिया ॥

जहां गौर का नाम औ गौरजन हैं,
वहीं पर प्रगट गौर वह धाम नदिया ॥

मिला जब सहारा है 'विरही' पतित को,
पतित जन को पावन है नवद्वीप नदिया ॥



### 109. मीठे रस से भरो रे, राधारानी लागे ###
मीठे रस से भरो री, राधा रानी लागे, महारानी लागे ।
मन प्यारो प्यारो यमुना जी को पानी लागे ॥

यमुना जी तो कारी कारी, राधा गोरी गोरी,
वृन्दावन में धूम मचावे बरसाने की छोरी । 
बृजधाम राधा की राजधानी लागे, महारानी लागे ।
मन प्यारो प्यारो यमुना जी को पानी लागे,
         मीठे रस से.... ॥

कान्हा नित मुरली में टेरे, सुमरे बारम्बार,
कोटिन रूप धरे मनमोहन तोउ न पावे पार ।
रूप रंग की छबीली पटरानी लागे, महारानी लागे ।
मन प्यारो प्यारो यमुना जी को पानी लागे,
         मीठे रस से....॥

न भावे मन माखन मिस्री, अब ना कोई मिठाई,
प्यारी जिवड़िया ने भावे अब राधे नाम मलाई । 
वृषभानु की लली तो गुड़‌धानी लागे, महारानी लागे ।
मन प्यारो प्यारो यमुना जी को पानी लागे,
         मीठे रस से....॥

राधे राधे नाम जपत हैं, जो नर आठ याम,
उनकी बाधा दूर करत हैं श्री राधा जु को नाम । 
राधा नाम से सफल जिंदगानी लागे, महारानी लागे ।
मन प्यारो प्यारो यमुना जी को पानी लागे,
         मीठे रस से....॥



### 110. राधे तेरे चरणों की ###
राधे तेरे चरणों की, गर धूल ही मिल जाये ।
सच कहती हूँ बस मेरी, तकदीर बदल जाये ॥

सुनते हैं तेरी रहमत, दिन रात बरसती है ।
इक बूंद ही मिल जाये, मन की कली खिल जाये ।
         राधे तेरे... ॥

ये मन बड़ा चंचल है, कैसे तेरा भजन करूँ ।
जितना इसे समझाऊँ, उतना ही मचल जाये ।
         राधे तेरे...॥

नजरों से गिराना ना, चाहे जितनी सजा देना ।
नजरों से जो गिर जाये, मुश्किल ही संभल पाये ।
         राधे तेरे...॥

श्यामा इस जीवन में, बस इतनी तमन्ना है ।
तुम सामने हो मेरे, मेरा दम ही निकल जाये ।
         राधे तेरे...॥



### 111. ब्रजराज ब्रज बिहारी, गोपाल वंशीवाले ###
ब्रजराज ब्रज बिहारी, गोपाल वंशीवाले ।
इतनी विनय हमारी, वृन्दा विपिन बसा ले ॥


कितने दरों पे भटके, कितने ही घर बनाये ।
अब तेरे दर पर आकर, जायें न फिर निकाले ॥


जोड़ी तेरी हमारी, पहले रची विधाता ।
हो तुम भी रंग के काले, तो हम भी दिल के काले ॥


बहुतों को अपना समझा, बहुतों के हो लिये हम ।
अब तेरे बन रहेंगे, अपना हमें बना ले ॥


राजी तेरी रजा में, अपनी बने या बिगड़े ।
नाचेंगे हम तो नटवर, जैसा हमें नचा ले ॥


दुनिया के यह इशारे, कहते हैं श्याम सबसे ।
दुनिया से दिल हटा ले, मोहन में मन लगा ले ॥




### 112. मन चल वृंदावन धाम ###
मन चल वृन्दावन धाम, रटेंगे राधे राधे ॥

तू नगर डगर क्यों भटके,
क्यों लोग मोह में अटके ।
सबसे पावन राधा नाम, रटेंगे राधे राधे ॥


तू विषयों में क्यों डोले,
और पाप पुण्य क्यों तोले ।
ले राधा-चरण विश्राम, रटेंगे राधे राधे ॥


आशा के फूल खिलेंगे,
जब श्यामा श्याम मिलेंगे ।
दिन रैन सुबह और शाम, रटेंगे राधे राधे ॥


जहां बैठी कीर्ति कुमारी,
संग में हैं रास बिहारी ।
जिनके चरण पलोटत श्याम, रटेंगे राधे राधे ॥




### 113. वृन्दावन धाम अपार, जपे जा राधे राधे ###
वृन्दावन धाम अपार,
जपे जा राधे राधे ॥


मन वृन्दावन में आयो,
तूने राधे नाम न गायो,
तेरे जीवन को धिक्कार ॥


श्री वृन्दावन की लीला,
न जाने संत सुशीला,
जो जाने बृज की नार ॥


मंदिर की शोभा न्यारी,
जहां बैठी राधिका प्यारी,
जहां बैठे युगल सरकार ॥


वृन्दावन रास रचायो,
शिव गोपी वेश बनायो,
वंशीवट कियो बिहार ॥


जो राधे नाम न होतो,
रस राज विचारों रोतो,
न होतो कृष्ण अवतार ॥


राधे वृषभानु दुलारी,
श्री कृष्ण चंद्र की प्यारी,
कीरत जी की सुकुमार ॥


मन राधे राधे बोलो,
अरु वृन्दावन में डोलो,
राधे सब वेदन को सार ॥


जो नर तन तेरो विरानो,
तेने अपनो करके मानो,
यूँ ही जायेगा हाथ पसार ॥


जो राधे राधे गावे,
सो प्रेम पदारथ पावे,
बाको हो जाय बेड़ा पार ॥




### 114. प्राणी भज ले राधेश्याम ###
प्राणी भजले राधे श्याम, काम तेरे कोई न आवेगो ॥

देख यह स्वार्थ को संसार,
पिता माता भ्राता सुत नार,
भजन कर हरि को बारम्बार,
तन से सुआ उड़ जाय, संग तेरे कोई न जावेगो ॥

निशदिन डसत विषय को व्याल,
कि लपटायो ऊपर मायाजाल,
भजन कर छोड़ दे सब जंजाल,
छोड़ दे सोच विचार, नहीं सिर धुन पछतावेगो ॥

देख तू काम क्रोध को मार,
दया तू ले हृदय में धार,
मिलेंगे निश्चय कृष्ण मुरार,
नहीं भव सागर माहि पड़े, ना फिर गोते खावेगो ॥

काम कुछ पहले कर आयो,
जनम तूने मानुष को पायो,
गीत गोविंद नहीं गायो,
लख चौरासी भोग जनम को वृथा गंवायेगो ॥



### 115. मैने बिंदिया सजाई है, कृष्ण नाम की ###
मैने बिंदिया सजाई है कृष्ण नाम की।
मैने मेंहदी रचाई है कृष्ण नाम की ॥


मेरे नयनो में कृष्ण मेरे प्राणों में कृष्ण,
मेरे तन में भी कृष्ण मेरे मन मे भी कृष्ण ।
मैने माला बनाई है कृष्ण नाम की ॥


मेरे मीत हैं कृष्ण, मेरे प्रीतम हैं कृष्ण,
आये सपने में कृष्ण, मेरे अपने हैं कृष्ण ।
मैने चुनरी रंगाई है, कृष्ण नाम की ॥


नभ में बादल हैं कृष्ण, यमुना जल भी कृष्ण,
मेरे काजल हैं कृष्ण, देखूँ पल पल में कृष्ण ।
मैने साड़ी मंगाई है, कृष्ण नाम की ॥


मेरी रसना पे कृष्ण, मेरे रचना में कृष्ण,
बोले पायल भी कृष्ण, बोले कंगना भी कृष्ण ।
मैने नथनी गढ़ायी है, कृष्ण नाम की ॥


मेरे ओठों पे कृष्ण, मेरे हृदय मे कृष्ण,
मेरे तन मन में कृष्ण, मेरे अंग अंग में कृष्ण ।
मैने तुलसी लगाई है, कृष्ण नाम की ॥



### 116. मोहे अपनी कर लीन्ही ###
मोहे अपनी कर लीन्ही, सांवरिया ने नैना मिला के ।
सुधबुध सब हर लीन्ही, सांवरिया ने नैना मिला के ॥


प्रेम भटी की मदवा पिला के,
मदवा पिला के हो मदवा पिला के ।
मोहे मतवारी कीन्ही,
सांवरिया ने नैना मिलाके ॥


बलि बलि जाऊं मैं तेरे रंग रसिया,
अपने ही रंग रंग लीन्ही,
सांवरिया ने नैना मिलाके ॥

झूठ कपट जग जाल छुड़ाके,
छाप तिलक निज दीन्ही,
सांवरिया ने नैना मिलाके ॥


'विरही' श्याम ने अपने रस हित,
राधिका कान्ति लीन्ही,
सांवरिया ने नैना मिलाके ॥


भटकत फिरत रही जो अब तक,
सफल मनोरथ कीन्ही,
सांवरिया ने नैना मिलाके ॥


नाचत गावत प्रेम लुटावत,
मोहे करी रस भीनी,
सांवरिया ने नैना मिलाके ॥



### 117. जय माधव मदन मुरारी ###
जय माधव मदन मुरारी,
राधे श्याम श्यामा श्याम ।
जय केशव कलिमल हारी,
राधे श्याम श्यामा श्याम ॥


सुंदर कुंडल नयन विशाला,
गल सोहे बैजंती माला ।
या छवि की बलिहारी, राधे श्याम श्यामा श्याम ॥


कबहुँ लूट लूट दधि खायो,
कबहुँ मधुबन रास रचायो ।
नृत्यत विपिन बिहारी, राधे श्याम श्यामा श्याम ॥


ग्वाल बाल संग धेनु चराई,
वन वन भ्रमत फिरे यदुराई ।
कांधे कामरि कारी, राधे श्याम श्यामा श्याम ॥


चुरा चुरा नवनीत जो खायो,
ब्रज वनितन ये नाम धरायो,
माखन चोर मुरारी, राधे श्याम श्यामा श्याम ॥


इक दिन मान इंद्र को मारो,
नख ऊपर गोवरधन धारो,
नाम पड़ो गिरधारी, राधे श्याम श्यामा श्याम ॥


दुर्योधन को भोग न खायो,
सूखो साग विदुर घर पायो,
एसे प्रेम पुजारी, राधे श्याम श्यामा श्याम ॥


करुणा कर द्रोपदी पुकारी,
पट में लिपट गये वनवारी,
निरख रहे नर नारी, राधे श्याम श्यामा श्याम ॥




### 118. मोहन हमारे मधुवन में तुम आया न करो ###
मोहन हमारे मधुवन में तुम आया न करो,
ये जादू भरी बांसुरी बजाया न करो ॥


सूरत तुम्हारी देख के सलोनी सांवरी,
सुन मुरली की राग से हम हो गई बावरी ।
माखन चुराने वाले दिल चुराया न करो,
         ये जादू भरी...॥


मोर मुकुट गल माल कटि में काछनी सोहे,
कानों में कुंडल झूम के मन मेरे को मोहे।
इस चन्द्रमा के रूप से लुभाया न करो,
         ये जादू भरी...॥


अपनी यशोदा मां की सौगंध है तुमको,
यमुना नदी के तीर पे मिलो न तुम हमको।
इस बांसुरी की तान पे बिलमाया न करो,
         ये जादू भरी... ॥


इसी तुम्हारी बांसुरी ने मोहिनी डारी,
हम सबन की विनती तुम सुनियो बनवारी ।
दरश दिखा के सांवरा अब देरी न करो,
         ये जादू भरी... ॥




### 119. श्यामा श्याम सलोनी मूर्ति को श्रृंगार बसंती है ###
श्यामा श्याम सलोनी मूरति को श्रृंगार बसंती है ॥


मोर मुकुट की लटक बसंती,
चंद्रकला की चटक बसंती ।
मुख पर मुरली मटक बसंती,
सिर पे पेंच श्रवण कुंडल छविदार बसंती है ॥


माथे चंदन लग्यो बसंती,
पट पीतांबर कस्यो बसंती ।
मो मन मोहन बस्यो बसंती,
गुंजन माल गले में फूलन हार बसंती है ॥


कनक कड़ूला हस्त बसंती,
चलें चाल अलमस्त बसंती ।
पहर रहे हैं वस्त्र बसंती,
रूनक झुनक पग नुपुर की झनकार बसंती है ॥


संग ग्वालन को टोल बसंती,
बाजे चंग चप ढोल बसंती ।
बोल रहे हैं बोल बसंती,
सब सखियन में राधे जू सरदार बसंती है ॥


बटत प्रेम परसाद बसंती,
लगो रसीलो स्वाद बसंती ।
है रही सब मरजाद बसंती,
"घासीराम" नाम श्री राधा सार बसंती है ॥




### 120. आये कलिपावन हरि गौर ###
आये कलिपावन हरि गौर,
सुनायो नाम हरि हरिबोल ॥


नदिया में अवतार लियो है,
हरि कीर्तन प्रचार कियो है ।
कलियुग में आधार दियो है,
नाम हरि हरि बोल  ॥


आप नचे और सबन नचायो,
नाम संकीर्तन रास रचायो ।
कलि जीवन को मंत्र सुनायो,
नाम हरि हरि बोल ॥


भक्तन को गिन गिन के नचायो,
पापिन को चुन चुन अपनायो ।
नीचन को नव नव के उठायो,
नाम हरि हरि बोल ॥


घर भीतर के लोग नचाये,
वन बीघन के बाघ नचाये ।
नीच ऊंच पशु पक्षी नचाये,
नाम हरि हरि बोल ॥


दिगविजयी को दीन बनायो,
न्यायाचार्य को गाय नचायो,
सन्यासी पति दास बनायो,
नाम हरि हरि बोल ॥


यवनपति की आज्ञा मिटाई,
हरि संकीर्तन ध्वजा फहराई ।
भुक्ति मुक्ति की खोल कलाई,
नाम हरि हरि बोल ॥


श्री राधा महिमा प्रगटाई,
बृज रस सीमा प्रेम लुटाई ।
प्रेम की युक्ति गाय सुनाई,
नाम हरि हरि बोल ॥




### 121. सागर से भी गहरा वन्दे, गुरुदेव का प्यार है ###
सागर से भी गहरा वन्दे,
गुरुदेव का प्यार है,
देख लगाकर गोता इकवर,
तेरा बेड़ा पार है ॥


भव सागर में इक दिन तेरी जीवन नैया डूबेगी,
खेते खेते एक दिन तो, पतवार भी तेरी टूटेगी।
जायेगा उस पार तू कैसे, सभी तरफ अंधकार है ।
देख लगाकर गोता इकवर, तेरा बेड़ा पार है ॥


सौंप दे नैया गुरुदेव को, वो ही पार लगायेंगे,
पैर पकड़ ले जाकर के तू, सोये भाग्य जगा देंगे।
पापी से भी पापी को भी, करते न इंकार है,
देख लगाकर गोता इकवर तेरा बेड़ा पार है ॥


संत समागम हरी कथा भी, गुरु कृपा से पाओगे ।
खुद आयेंगे श्याम प्रभु गर, गुरु शरण में जाओगे ।
'बनवारी' श्री गुरु कृपा बिन, जीवन तेरा बेकार है,
देख लगाकर गोता इकवर तेरा बेड़ा पार है ॥




### 122. ब्रज की रज परम पवित्र ###
ब्रज की रज परम पवित्र वास यहां राधे रानी को,
भुल्यो चतुरानन यहां, हर लियो मन त्रिपुरारी को ॥


ब्रज बीथन में डोले और हिय के कपाट खोले,
श्यामा श्याम बोले कहे शास्त्र ये सकल,
लोकलाज बिसराय बैठ कुंजन मे जाये,
श्री यमुना में न्हावे होय जीवन सफल,
प्रेमिन को कर सतसंग, रूप धरि ले ब्रजनारि को ॥




### 123. राधे राधे जपो चले आयेंगे बिहारी ###
राधे-राधे जपो चले आयेंगे बिहारी,
राधे-राधे रटो चले आयेंगे बिहारी ॥


राधा मेरी चंदा चकोर हैं बिहारी ।
राधे-राधे... ॥


राधा मेरी गंगा तो धार हैं बिहारी ।
राधे-राधे... ॥


राधा रानी मिश्री तो स्वाद हैं बिहारी ।
राधे-राधे... ॥


राधा रानी तन है तो प्राण हैं बिहारी ।
राधे-राधे... ॥


राधा रानी सागर तरंग हैं बिहारी ।
राधे-राधे... ॥


राधा रानी मोहिनी तो मोहन बिहारी ।
राधे-राधे... ॥


राधा मेरी गोरी तो सांवरे बिहारी ।
राधे-राधे... ॥


राधा रानी भोली भाली चंचल बिहारी ।
राधे-राधे... ॥


राधा रानी नथनी तो कंगन बिहारी ।
राधे-राधे... ॥


राधा रानी मुरली तो तान हैं बिहारी ।
राधे-राधे... ॥




### 124. अरे मन ये दो दिन का मेला रहेगा ###
अरे मन ये दो दिन का मेला रहेगा।
कायम न जग का झमेला रहेगा ॥


किस काम का ऊंचा महल जो तू बनायेगा,
किस काम का लाखों का तोड़ा जो तू कमायेगा ।
रथ हाथियों का झुंड भी किस काम आयेगा,
तू जैसा यहां आया था वैसा ही जायेगा ।
तेरे सफर में, सवारी के खातिर, कंधो पे ठठरी का थैला रहेगा ॥


कहता है कि ये दौलत आयेगी मेरे काम,
पर यह तो बता मूरख धन हुआ किसका गुलाम ।
उपदेश कर गये श्री कृष्णचंद्र और राम,
रहती तो नहीं दौलत रहता है सिर्फ नाम ।
छूटेगी संपत्ति यहीं की यहीं पर, तेरी कमर में न धेला रहेगा ॥


साथी हैं मित्र गंग के जल बिंदु पान तक,
साथी हैं मित्र गैंग के जल बिंदु पान तक ।
अर्धाङ्गनी बढ़ेगी तो केवल मकान तक,
बेटा भी हक निभायेगा तो अग्निदान तक ।
इससे तो आगे भजन ही है साथी, हरि के भजन बिन अकेला रहेगा ॥




### 125. मेरा आपकी कृपा से सब काम हो रहा है ###
मेरा आपकी कृपा से, सब काम हो रहा है ।
करते हो तुम कन्हैया, मेरा नाम हो रहा है ॥


पतवार के बिना ही, मेरी नाव चल रही है,
हैरान है जमाना, मंजिल भी मिल रही है,
करता नहीं हूँ कुछ भी, सब काम हो रहा है ॥


तुम साथ हो जो मेरे, किस चीज की कमी है,
किसी और चीज की अब, दरकार ही नहीं है,
तेरे नाम से बुला अब, गुलफाम हो रहा है ॥


मैं तो नहीं हूँ काबिल, तेरा पार कैसे पाऊं,
टूटी हुई वाणी से गुणगान कैसे गांऊ,
ये तेरी प्रेरणा से सब काम हो रहा है ॥




### 126. भजो रे भैया राम गोविंद हरी ###
भजो रे भैया राम गोविन्द हरी ॥


जप तप साधन कछु नहीं लागत, 
    खरचत नहीं गठरी... ॥


संतति सम्पति सुख के कारण, 
    या सों भूल परी... ॥
    
कहत कबीर राम नहीं जा मुख, 
    वा मुख धूल भरी... ॥




### 127. फूलो में सज रहे है ###
फूलों में सज रहे हैं,
वृन्दा विपिन बिहारी ।
और साथ सज रही हैं,
वृषभानु की दुलारी ॥


टेढ़ा सा मुकुट सर पर, रखा है किस अदा से ।
करुणा बरस रही है, करुणा भरी निगाह से ।
बिन मोल बिक गई हूँ, जबसे छवि निहारी ॥


बैंया गले में डाले, जब दोनो मुस्कराते,
सबको ही प्यारे लगते, सबके ही मन को भाते ।
इन दोनों पे मैं सदके, इन दोनों पे मैं वारी ॥


श्रृंगार तेरा प्यारे, शोभा कहूं क्या उसकी,
श्रृंगार तेरा प्यारे, शोभा कहूं क्या उसकी,
इतपे गुलाबी लटका, उतपे गुलाबी सारी ॥


नीलम से सोहे मोहन, स्वर्णिम सी सोहे राधा,
नीलम से सोहे मोहन, स्वर्णिम सी सोहे राधा
इक नंद का है छोरा, वृषभानु की दुलारी ॥




### 128. मन भूल मत जइयो ###
मन भूल मत जइयो, राधा रानी के चरण ।
राधारानी के चरण, महारानी के चरण ॥


वृषभानु की किशोरी, सुनि गैया हूं ते भोरी ।
प्रीति जानि के हूं थोरी, तोहे राखेगी शरण ॥


जा के श्याम उर हेर, राधे राधे राधे टेर ।
बांसुरी में बेर बेर, करें नाम से रमण ॥


भक्त प्रेमी ने बखानी, जाकी महिमा रसखानी ।
मिले भीख मनमानी, करे प्यार से वरण ॥


ए रे मन मतवारे, छोड़ दुनिया के द्वारे ।
राधा नाम के सहारे, सौंप जीवन मरण ॥




### 129. सुनो श्याम सुंदर विनती हमारी ###
सुनो श्याम सुन्दर विनती हमारी ।
दरसन को आया दरस भिखारी ॥


तेज भंवर में फंस गयी नैया,
तू ही बता अब कौन खिवैया,
कृष्ण कन्हैया गिरधारी,
हे नटनागर कुंजबिहारी ॥


हे नाथ आकर अब तो संभालो,
डूबती नैया मोरी पार लगालो,
तेरी शरण में आया मैं नटवर,
तुझे लाज रखनी होगी हमारी ॥



तुझ बिन कोई न मेरा जहां में,
जाऊं कहां अब तू ही बता दे,
मेरी लाज जावे तो जावे भले ही,
मगर नाथ होगी हाँसी तुम्हारी ॥




### 130. संकट हरेगी करेगी भली बृषभानु की लली ###
संकट हरेगी करेगी भली, वृषभानु की लली ॥


तेरे भक्तों को भारी भरोसा रहे,
जो आये शरण बाकी बैया गहे,
दुष्टों के दिल में मची खलबली, वृषभानु की लली ॥


श्रीराधा श्रीराधा श्रीराधा रटे,
राधा रटे कोटि बाधा हटे,
कीरत तपस्या करी सो फली, वृषभानु की लली ॥


त्रिभुवन पति तेने वश में करे,
जहां पग पड़े श्याम नैना धरे,
छलिया ने बहु रूप धरि धरि छली, वृषभानु की लली ॥


बरसाने वारि तुम मेरी सहाय,
दीनन दयानिधि दर्शन कराय,
प्यारी लगे वो रंगीली गली, वृषभानु की लली ॥



### 131. तेरे चरण कमल में श्याम ###
तेरे चरण कमल में श्याम, लिपट जाऊं रज बन के ।

निश दिन तेरा दर्शन पाऊं,
हरष हरष के हरि गुण गाऊं ।
मेरी नस नस बस जाओ श्याम,
बरस जाओ रस बन के ॥

छिन छिन तेरा सुमिरन होवे,
हर पल तुझ पे अर्पण होवे ।
हरी सब दिन आठों याम,
कीरुके मन के मनके ॥

श्याम सुंदर से लगन ये लागी,
प्रीत पुरानी मन मे जागी ।
हरी आ गई तेरे धाम,
सुने री तुम पतितन के ॥



### 132. मेरे गिनियो न अपराध ###
मेरे गिनियो न अपराध लाड़िली श्री राधे ।
लाड़िली श्री राधे, लाड़िली श्री राधे ।।

माना कि मैं पतित बहुत हूं -2-
हो पतित पावन तेरो नाम ।
                            लाड़िली श्री राधे......

जो तुम मेरे अवगुण देखो  -2-
तो नहिं कोई उनका हिसाब ।
                            लाड़िली श्री राधे......

अष्ट सखन में कोटि गोपिन में,
उनहूं की दासी दासिन में,
कहीं लिख लीजो मेरो नाम ।
                            लाड़िली श्री राधे......

कोटिक उमा रमा ब्रह्माणी -2-
तेरे चरणों में पावे विश्राम ।
                            लाड़िली श्री राधे......



### 133. गावत सुर मुनि वेद पुराण ###
गावत सुर मुनि वेद पुराण सुयश वृषभानु दुलारी को ।
बैकुंठ हूँ ते उत्कृष्ट वैभव बरसाने वारी को ॥
जिनकी अंश श्री रति श्रुति गौरी, कमलादिक की मूल किशोरी।
नित प्रति पद‌रज सेवत गावत श्यामा प्यारी को ॥
ब्रह्मा शंकर पार न पावें, नारद सनकादिक गुण गावें ।
योगेश्वर जन ध्यान करें, कीरति सुकुमारी को ॥
कुंजन, पुंजन रस बरसावें, रास रसिक पद दास कहावें ।
चांपत चरण निभृत निकुंज में, प्राणन प्यारी को ॥
रसमई मूरति सखियन स्वामिनी, वृंदावन रस रास विहारिणी ।
विरही की सर्वस्व रटें ,सब राधा प्यारी को ॥



### 134. हम धूम मचाने आ गए ###
धूम मचाने आ गये श्री राधे तेरे बरसाने में ।
राधे तेरे बरसाने मे, श्री श्यामा तेरे बरसाने मे ॥
श्यामा जू की गली रंगीली, दधि कीच मचाने आ गये, श्री राधे तेरे बरसाने में।
गहवर वन और खोर सांकरी, परिकम्मा लगाने आ गये, श्री राधे तेरे बरसाने मे ।
श्यामा हमारी बृज की ठकुरानी, हम दरशन के प्यासे आ गये, श्री राधे तेरे बरसाने में ।
या रज मे तेरी कृपा समायी, सोई रज लिपटाने आ गये, श्री राधे तेरे बरसाने में।



### 135. भज मन निश दिन श्याम सुंदर ###
भज मन निश दिन श्याम सुंदर ॥

सुख सागर हरि, श्री राधा वर -2- ॥ भज मन.......

सकल जगत के जीवन धन प्रभु,
करत कृपा नित, निज भक्तन पर ॥ भज मन.......



### 136. सांवरिया मीठी मीठी बाजे मधुर तेरी बांसुरिया ###
साँवरिया मीठी मीठी बाजे मधुर तेरी बांसुरिया ॥
   तेरी मुरलिया मीठी मीठी बोले,
    राज जीवन के सारे खोले,
इसमे छिपा है गीता का ज्ञान, मधुर तेरी बांसुरिया ॥
     नख ऊपर गोवर्धन धारो,
     इन्द्र को मान भंग कर डारो,
     बृज वासिन को कष्ट निवारो,
लीला धारी है मुरली वारो, मधुर तेरी बांसुरिया ॥

     राधा के संग रास रचाये,
     यमुना तट पर गऊयें चराये,
     कर में मुरली कांवर कारी,
ऐसी झांकी में बांके बिहारी, मधुर तेरी बांसुरिया ॥

प्यारो लागे वृन्दावन धाम, जहां है मेरो बांके बिहारी ।
मीठो लागे वृन्दावन धाम, जहाँ है मेरो कुंज बिहारी ।



### 137. अपना चंदा सा मुखड़ा दिखाये जा ###
अपना चन्दा सा मुखड़ा दिखाये जा ।
मोर मुकुट वाले - घुंघराली लट वाले ॥

बेदर्दी तोहे दर्द न आवे, काहे जले पे नोन लगावे ।
हो आजा प्रीत की रीत निभाये जा ॥

बांसुरी अधरन धर मुस्कावे, घायल कर क्यों नैन चुरावे ।
आजा श्याम पिया आयेजा आये जा ॥

काहे तो संग प्रीत लगाई, निष्ठुर निकला तू हरजाई ।
हो लागा प्रीत का रोग मिटाये जा ॥

टेढ़ी तोरी लकुटी कमरिया, टेढ़ो तू चितचोर सांवरिया ।
हो टेढ़ी नजरों के तीर चलाये जा ॥

तेरे बिन मोहन चैन पडे़ ना, नैनों से उल‌‌झाये नैना ।
ओ मेरी आंखियन बीच समाये जा ॥



### 138. मुझे दे दर्शन गिरधारी रे ###
मुझे दे दरशन गिरधारी रे, तेरी सांवरी सूरत पे मैं बारी रे ॥

जमुना तट हरि धेनु चरावे, मधुर मधुर सुर वेनु बजावें,
कांधे कमरिया कारी रे ॥
मोर मुकुट पीताम्बर सोहे, देख रूप मुनि गण मन मोहे,
कुण्डल की छवि न्यारी रे ॥
वृन्दावन में रास रचावें, गोप गोपिका संग मिल गावें,
नुपुर की धुन प्यारी रे ॥
भक्त हेतु हरि रूप बनाया, श्याम रंग सबके मन भाया,
चरण कमल बलिहारी रे ॥



### 139. हरि बोल मेरी रसना घड़ी घड़ी ###
हरि बोल मेरी रसना घड़ी घड़ी ।
व्यर्थ बिताती जीवन क्यों है, मुख मंडल में पड़ी पड़ी ।
नित्य निकाल गोविंद नाम की, स्वांस स्वांस की लड़ी लड़ी ॥
जाग उठे तेरी ध्वनि सुनकर, इस काया की कड़ी कड़ी।
बरसा दे प्रभु नाम सुधारस, बिंदु बिंदु से झड़ी झड़ी ॥



### 140. मैं तो राधे राधे गाऊ ###
मैं तो राधे राधे गाऊं श्याम तेरी गलियन में ।
मैं तो पग पग शीश नवाऊं, श्याम तेरी गलियन में ॥

इन गलियन तूने बंशी बजाई,
बंशी की धुन सुन मैं चली आई,
मैं तो सुध बुध सब विसराई, श्याम तेरी गलियन में ।

इन गलियन में गोपी बुलाई,
बृज गोपियन की लाज छुड़ाई,
मैं तो गोपी बन के आऊं, श्याम तेरी गलियन में ।

इन गलियन तूने रास रचाई,
तेरी लीला मन को भाई,
मैं तो नाच नाच के गाऊं, श्याम तेरी गलियन में ।

इन गलियन तूने होरी मचाई,
भर पिचकारी अंग चलाई,
मैं तो तेरे ही रंग रंग जाऊं, श्याम तेरी गलियन में ।



### 141. अवसर बार – बार नही आवे ###
अवसर बार बार नहीं आवे।
तन छूटे धन कौन कमावे, काहे कृपण कहावे।
भाई बन्धु और कुटुंब कबीला, कोई काम नहि आवे ॥
काम क्रोध के वश में मूरख, नाहक जनम गंवावे ।
'सूरदास' भगवंत भजन बिन, फिर पाछे पछतावे ॥



### 142. मोहन प्रेम बिना नहीं मिलते ###
मोहन प्रेम बिना नहीं मिलते, चाहे कर लो कोटि उपाय ॥

मिले न यमुना सरस्वती में, मिले न गंग नहाय ।
प्रेम सरोवर में जब डूबे, प्रभु की झलक दिखाय ॥
मिले न पर्वत में निर्जन में, मिले न वन भरमाय ।
प्रेम बाग में ज्यों ही घूमे, हरी ले घट पधराय ॥
मिले न पंडित को ज्ञानी को, मिले न ध्यान लगाय ।
ढाई अक्षर प्रेम पढ़ें तो, नटवर नयन समाय ॥
मिले न मंदिर में मूरति में, मिले न अलख जगाय ।
प्रेम 'बिंदु' जब दृग से टपके, तुरत प्रगट हो जाय ॥



### 143. लगन तुमसे लगा बैठे ###
लगन तुमसे लगा बैठे, जो होगा देखा जायेगा।
तुम्हे अपना बना बैठे, जो होगा देखा जायेगा ॥

कभी दु‌निया से डरते थे, तो छुप छुप याद करते थे।
अब परदा उठा बैठे, जो होगा देखा जायेगा ॥

कभी ये ख्याल था दु‌निया, हमें बद‌नाम कर देगी।
शरम अब बेच खा बैठे, जो होगा देखा जायेगा ॥

दीवाने बन गये तेरे, तो फिर दु‌निया से क्या मतलब ।
सबसे दिल हटा बैठे, जो होगा देखा जायेगा ॥

तुम्हारी बेरुखी से दिल, ये मेरा टूट जाये‌गा।
अब जीवन लुटा बैठे, जो होगा देखा जायेगा ॥

सलोनी सांवरी सूरत, गले वनमाल फूलों की ।
निगाहों में बसा बैठे, जो होगा देखा जायेगा ॥



### 144. तेरा कौन संगाती हरी बिन ###
तेरा कौन संगाती हरि बिन तेरा कौन संगाती ।
झूठी जगत जमाती हरि बिन झूठी जगत जमाती ॥

नारी सब सुख पावत पति सों, दिन प्रति हिय हरषाती ।
धन बल रूप घटत सोई नारी, कलह करत दिन राती ॥

भले दिनन के साथी सब हैं, बंधु सखा सुत नाती ।
बुरे दिनन कोउ बात न पूछत, बनत प्राण के घाती ॥

कंचन द्वार हजारन झूमत, हय हाथिन की पांती ।
काल करत जब अपना फेरा, संपति काम न आती ॥

अब ही जाग जतन कछु करले, फिर कर है केहि भांती ।
जब चेतन घृत 'बिंदु' न रहि है, बुझ है जीवन बाती ॥



### 145. बसो मेरे नैनन में नंदलाल ###
बसो मेरे नैनन में नंदलाल ।
मोहिनी मूरत सांवरी सूरत, नैना बने विशाल ।
अधर सुधारस मुरली राजत, उर बैजन्ती माल ॥
छुद्र घंटिका कटि तट शोभित, नूपुर शब्द रसाल ।
'मीरा' के प्रभु गिरधर नागर, भक्त बच्छल गोपाल ॥



### 146. भक्त भगवान का रिश्ता वो है ###
भक्त भगवान का रिश्ता वो है, जो कभी टूट सकता नहीं है ।
चाहे रूठे ये सारा जमाना, वो कभी रूठ सकता नहीं है॥
द्रोपदी ने सभा में पुकारा, नाथ साड़ी को दे दो सहारा ।
मेरे भैया के होते हुये तो, लाज कोई लूट सकता नहीं है ॥
विष का प्याला मीरा ने पिया था, विष को अमृत हरी ने किया था।
बिना भक्ति के कोई जहर तो, बूंद भर पी भी सकता नहीं है ॥
भक्ति धन जो छुपा मन के अंदर, एक तिजोरी सी है दिल के अंदर ।
चाहे लूटे ये सारा जमाना, भक्ति धन लूट सकता नहीं है ॥
मर मर के जनम फिर से लेंगे, अपने मोहन से जाकर मिलेंगे।
मैंने थामा है दामन हरी (गुरु) का, जो कभी छूट सकता नहीं है ॥



### 147. इक कोर कृपा की कर दो ###
इक कोर कृपा की कर दो, लाड़िली श्री राधे ।
दासी की झोली भर दो, लाड़िली श्री राधे ॥

मैं तो राधा श्रीराधा श्रीराधा रटूं, कभी द्वारे से लाड़िली के न हटूं ।
मेरे शीश कमल पग रख दो, लाड़िली श्री राधे ॥

मेरी आस न टू‌टने पाये कभी, चाहे तन सों प्राण भी जाये कभी ।
मोहे दरशन का वर दे दो, लाड़िली श्री राधे ॥

मोहे प्रीत की रीत सिखा दीजे, एक नाम का मंत्र बता दीजे ।
तृष्णा की वृथा सब हर दो, लाड़िली श्री राधे



### 148. कृष्ण गोविंद गोपाल गाते चलो ###
कृष्ण गोविंद गोपाल गाते चलो।
अपनी भक्ति का मारग बनाते चलो ॥
देखना इंद्रियों के न घोड़े भगें,
रात दिन इनको संयम के कोड़े लगें,
मन को विषयों के विष से बचाते चलो।

प्राण जाये मगर नाम भूलो नहीं,
दुख में तड़‌पो नहीं, सुख में फू‌लो नहीं,
ध्यान हरि के चरणों में लगाते चलो।

ध्यान धरते रहो काम करते रहो,
सब बुरी वासनाओं से डरते रहो,
प्रेम भक्ति के आंसू बहाते चलो।

दुख में कहते हैं भगवान आते नहीं,
द्रोपदी की तरह क्यों बुलाते नहीं,
टेर गज की तरह तुम लगाते चलो।

याद आयेगी प्रभु को कभी न कभी,
दास पायेगा उनको कभी न कभी,
ऐसा विश्वास मन मे जगाते चलो।



### 149. मेरो कान्हा गुलाब को फूल ###
मेरो कान्हा गुलाब को फूल, किशोरी मेरी कुसुम कली ॥

कान्हा मेरो नन्द जू को छोना -2-
श्री राधे वृषभानु लली, किशोरी मेरी कुसुम कली।

कान्हा मांगे माखन लोना  -2-
राधे मांगे मिस्री की डली, किशोरी मेरी कुसुम कली।

कान्हा खेले नन्द जू के अंगना  -2-
राधे खेले रंगीली गली, किशोरी मेरी कुसुम कली।

'बृज निधि' दर्शन की प्यासीं -2-
 वो तो भट‌कत गली गली, किशोरी मेरी कुसुम कली।



### 150. रखियो लाज हमारी, किशोरी राधे ###
राखियो लाज हमारी, किशोरी राधे ॥

नन्द‌ बाबा के कुंवर कन्हैया, तुम वृषभानु दुलारी - किशोरी राधे ॥
श्याम तो ओढे़ कारी कमरिया, तुम नीलाम्बर सारी - किशोरी राधे ॥
वृन्दावन के हैं बांके बिहारी, तुम बरसाने वारी - किशोरी राधे ॥
राधे श्याम मनोहर जोड़ी, बार बार बलिहारी - किशोरी राधे ॥
'कमल नैन' चरणों में लीजो, आयो शरण तिहारी किशोरी राधे ॥

`,hp=`

### 151. हर इक से पूछ लीजिये कि चाहते है क्या ? ###
हर इक से पूछ लीजिये कि चाहता है क्या ?
उत्तर मिलेगा सबसे हमको प्रेम चाहिये ॥
फिर मन से पू‌छिये कि वह भी चाहता है क्या?
वह भी कहेगा मुझको तो बस प्रेम चाहिये ॥
घर में  या वन में रहने की सब बात बात है।
जहां भी रहे कोई उसे तो प्रेम चाहिये ॥
झगड़े झमेलों से सभी परेशान हो चुके।
क्योंकि हर इक की आत्मा को प्रेम चाहिये ॥
प्रेम की तो बात सभी को पसन्द है।
फिर सच तो यही है धर्म भी प्रेम चाहिये ॥
क्यों भूलते हो काम को तुम प्रेम कह रहे।
तन मन ही नहीं आत्मा को प्रेम चाहिये ॥
तप, त्याग, ज्ञान, योग, मोक्ष सब उपाधियां ।
जब जीव आत्मा को केवल प्रेम चाहिये ॥
दुनि‌या में प्रेम की कहां से बात है चली ?
सबसे महाप्रभु ने कहा प्रेम चाहिये ॥
प्रेम धन अपना लुटाने आये बन‌के गौर ।
'विरही' ये देखो कृष्ण को निज प्रेम चाहिये ॥



### 152. लताओं मे गोद्रुम की जाके रहेंगे ###
लताओं मे गोद्रुम की जाके रहेंगे, नवद्वीप बन मन रमा के रहेंगे ।
सदा गौर गुण मुख से गाते रहेंगे, सदा गौर सुन्दर की बातें कहेंगे ॥

गलियों मे नदिया की घूमेंगे निशिदिन, मिले जो भी भिक्षा में पाके रहेंगे।
नहीं कोई इच्छा स्वर्ग मोक्ष की अब, सदा प्रेम रस मन डुबा के रहेंगे॥

छोड़ेंगे पाट ओ पटम्बर सभी अब, चिथड़ों की गुदड़ी बनाके रहेंगे ।
नहीं अब जरूरत महल ओ मकां की, अजी तृण की कुटिया बनाके रहेंगे ॥

पलंग और तकियों की परवा भी क्या है, यह देह धरण में लिटाके रहेंगे।
वृथा शास्त्र चर्चा और साधन नियम सब, हरिनाम रसमन पिला के रहेंगे ॥

रसिकों की पदरज श्री संकीर्तन में, ये तन धूलि धूसर बनाके रहेंगे।
श्री मृदंग वादन हरिबोल धुन सुन, यह तनमन को अपने नचा के रहेंगे।

हंसेगा कोई तो हंसे खूब जी भर, अजी हम तो दुनिया हंसाके रहेंगे।
तरु से सहनशील और दीन तृण से, न 'विरही' सा कोई बताके रहेंगे ॥



### 153. हरिनाम के हीरे मोती, मैं बिखराऊं गली गली ।। ###
हरिनाम के हीरे मोती, मैं बिखराऊं गली गली ।
ले लो रे कोई हरि के प्यारे, टेर लगाऊं गली गली ॥

दौलत के मतवालो सुनलो इक दिन ऐसा आयेगा।
धन दौलत और माल खजाना यहीं पड़ा रह जायेगा ॥
कंचन काया मिट्टी होगी, चर्चा होगी गली गली ॥ ले लो रे कोई..

इस दुनिया को कब तक पगले अपना कहता जावेगा।
हरिनाम नहीं गावेगा तो अंत समय पछतायेगा ॥
जगत का मेला दो दिन का है, अंत में होगी-चला-चली ॥ ले लो रे कोई..

क्यों करता है मेरी तेरी, तज दे इस अभिमान को ।
झूठे धंधे छोड़ दे बंदे, भज ले प्रभु के नाम को ॥
दो दिन का ये चमन खिला है, फिर मुरझाये कली कली ॥ ले लो रे कोई...

अच्छे कर्म किए जा प्राणी, बुरे बीज मत बोना रे।
मृग तृष्णा के खातिर पगले, हीरा जनम मत खोना रे।।
माया का बाजार है पगले, फिर पछताए घड़ी घड़ी ॥ ले लो रे कोई...

जिस जिसने ये मोती लूटे वो सब मालामाल हुये ।
धन दौलत के बने पुजारी, आखिर वो कंगाल हुये ॥
सोना-चांदी वालो सुन लो, बात सुनाऊं खरी खरी ॥ ले लो रे कोई..



### 154.  ।। नाना भाँति नचायो, भक्तन ने मोकूं ।। ###
नाना भाँति नचायो, भक्तन ने मोकूं ।
लोक लाज तज इनहीं काज मैंने बैकुंठहूँ बिसरायो।

                      (1)
गज ने पुकारो तब गरुण बिसारो जाय,
ग्राह करूं संहारो, सुन प्रेम की पुकार ।
जब द्रोपदी विचारी बोली आओ गिरिधारी, 
मोहे आश है तिहारी, और जाऊं काके द्वार ।
सुनी टेर फिर न करी देर मैंने, तुरतई चीर बढ़ायो ॥ ना ना भाँति …

                        (2)
नरसी भगत काज सांवरिया सेठ बनयो,
भात पहरायो लाज रखी जन की ।
प्रहलाद ने पुकारो नरसिंह रूप धारो,
हिरण्यकशिपु को मारो सुध भूलो तन की।
छोड़ मिठाई दुर्योधन की, साग विधुर घर खायो ॥ ना ना भाँति …

                             (3)
भई ध्रुव को ग्लानि, तज दीन्ही राजधानी,
मेरी माया पहचानी, मोसे मिल्यो है विहां से।
नामदेव ने बुलायो, वाको छप्पर छ्बायो । 
वेश मोहनी बनायो लियो, अमृत कलश ।
देवन सुधा पिलाय प्रेमसे, दैत्यन सींग दिखायो॥ ना ना भाँति …

                             (4)
कहीं शस्त्र मैं गहाऊं, रणछोड़ भाग जाऊं,
प्रतिज्ञा ही भुलाऊं, कहीं भीख मांगू खाय।
रूप वामन को धारि, जाय पहुँचो बलि द्वार,
तीन पैर में ही तीनों लोक, नाप लिये धाय ।
महाभारत में अर्जुन के संग, मैं सारथी कहायो ॥ ना ना भाँति …

                             (5)
मैं हूं मीरा को गोपाल, गिरधारी नंदलाल,
कंसहुं को काल, दास तुलसी को राम ।
लक्ष्मी को भरतार, सब वेदन को सार, 
बनो नंद को कुमार, सूरदास जी को श्याम ।
सोई वृषभानु किशोरी ने, चरणन को दास बनायो ॥ ना ना भाँति …

                             (6)
भक्तन हेतु कलियुग अवतार लियो,
भक्त बन नाचो सबहिन को नचाओ । 
गौर रंग रूप धार, राधा भाव अवतार,
हरि बोल हरि बोल सबहिन से कहलाओ । 
घर घर नाम की धूम मचाई (oooooohhhh) , 
पतितन को अपनायों अपनायों ॥ ना ना भाँति …



### 155. हरि का भजन करो ###
हरि का भजन करो, हरि है तुम्हारा -2-
हरि के भजन बिना, नाहीं गुजारा ।

हरिनाम ही तेरे साथ चलेगा, हरिनाम से तेरा काम बनेगा।
हरिनाम लेने वाला, हरि का है प्यारा॥

कोई कहे राधेश्याम, कोई कहे सीताराम,
कोई गिरधर गोपाला, कोई राधामाधव लाल,
वही हरि दीनबंधु, वही हरि करुणा सिंधु, नमो बारम्बारा  ॥

सुख दुख भोगे जाओ, लिखा सब मिटाते जाओ,
हरि गुण गाते जाओ, हरि को रिझाते जाओ,
वही हरि दीनबंधु, वही हरि करुणा सिंधु, प्रभु का है प्यारा  ॥

दीनो पर दया करो, बने तो सेवा भी करो,
मोह सब दूर करो, प्रेम हरि से ही करो,
यही भक्ति यही योग, यही ज्ञान सारा ॥



### 156. श्याम तेरी वंशी बजे धीरे-धीरे  ###
श्याम तेरी वंशी बजे धीरे-धीरे । बजे धीरे-धीरे श्री यमुना के तीरे॥
इत मथुरा उत गोकुल नगरी। बीच में जमना बहे धीरे धीरे  ॥
इत श्री दामा उत बलदाऊ । बीच में मोहन चले धीरे धीरे  ॥
इत में ललिता उत में विशाखा। बीच में राधा चलें धीरे धीरे  ॥



### 157. कौन पावे याको पार ###
कौन पावे याको पार, प्रेम नदिया की सदा उल्टी बहे धार ॥

धार है अजब अरु तेज है करार, करकि निगम याने प्रेम रिसवार।
जो है रस को खिलवार ॥ प्रेम...

देखो ओ सुनाऊं एक बात अनमेल, ब्रह्म निराकार रह्यो गोकुल मे खेल ।
नंद यशोदा के द्वार ॥ प्रेम...

जननी की गति देई पूतना को फेर, विष देने आई पाई मुक्ति ठेला ठेल ।
खुले बैकुण्ठ के द्वार ॥ प्रेम...

तीन पैर भूमि याने बलि लियो छल, चौखट न लांघी जाये रहयो है मचल।
याने खम्भ दियो फाड़ ॥ प्रेम...

विष्णु अवतारी विश्व पोषण करण, सोई करे चोरी यहां गोवर्धन धरण ।
निज प्रभुता बिसार ॥ प्रेम...

गोपी बने शिव याने काम लियो धैर, ठुम ठुम नाचे गौरा हंसि मुख फेर।
नन्दी बैल को सवार ॥ प्रेम...

प्रेम को प्रमुख यही वृंदावन धाम, प्रेम से ही पायो श्याम रसिया को नाम ।
या को जाने न गंवार ॥ प्रेम...



### 158. वृन्दावन बोले मोर ###
वृन्दावन बोले मोर, गोकुल मे शोर भयो भारी ॥
उड़ उड़ मोर कदम पे चढ़ गये ।
बैठे पंख मरोर, गोकुल में शोर भयो भारी ॥
टप टप पैंच गिरे जमुना में।
बीने नन्द किशोर, गोकुल मे शोर भयो भारी ।
उन पैंचन को मुकुट बनायो ।
पहिरें श्याम किशोर, गोकुल मे शोर भयो भारी ॥
धन्य धन्य ये ब्रज के मोर।
जापे रीझे माखन चोर, गोकुल में शोर भयो भारी।
नाचें देख देख घनश्यामहिं ।
कुंहकें सुंदर घोर, गोकुल में शोर भयो भारी ॥



### 159. हे मेरे गुरुदेव करुणा ###
हे मेरे गुरुदेव करुणा सिन्धु करुणा कीजिये ।
हूं अधम आधीन अशरण अब शरण में लीजिये ॥
खा रहा गोते हूं मैं भव सिन्धु की मझ‌धार में।
आसरा है दूसरा कोई न इस संसार में ॥
मुझ में है जप तप न साधन और नहीं कुछ ज्ञान है।
निर्लज्जता है एक बाकी और बस अभिमान है॥
पाप बोझ से लदी नैया भंवर में आ रही।
नाथ दौड़ो अब बचाओ, जल्द डूबी जा रही ॥
आप भी यदि छोड़ देंगे फिर कहां जाऊंगा मैं।
जन्म दुख से नाव कैसे, पार कर पाऊंगा मैं ॥
सब जगह मंजिल भटक कर ली शरण अब आपकी ।
पार करना या न करना दोनो मरजी आपकी ॥




### 160. हरि मेरे जीवन प्राण आधार ###
हरि मेरे जीवन प्राण आधार।
और आसरो नाहीं तुम बिन, तीनो लोक मंझार ॥
आप बिना मोहि कछु न सुहावे, निरख्यो सब संसार ॥
मीरा कहे मैं दास रावरी, दीजो मती बिसार ॥



### 161. मैं तो रटूं श्री राधा राधानाम ###
मैं तो रटूं श्री राधा राधानाम, बिरज की गलियन मे ।
मैं तो खोयी खोयी रहूं आठो याम, बिरज की गलियन में ॥

इत उत डोलूं कहि कहि राधा,
मिट जाये जीवन की बाधा,
हो कहीं मिल जाये घनश्याम, बिरज की गलियन में ॥

उलझि उलझि बृज की कुंजन में,
सेवा कुंज और निधिवन मे,
जीवन की हो जाये शाम, बिरज की गलियन में  ॥

अब तो आस यही जीवन की,
रज मिल जाये मोहे श्री-चरणन की,
जब निकले तन सों प्राण, बिरज की गलियन में  ॥



### 162. हे नंदलाल हे नंदलाल ###
हे नन्दलाल हे नन्दलाल, दीजिये दरशन दीनदयाल ।
प्राण जीवन धन तुम मेरे लाल, हे नन्दलाल हे नन्दलाल ॥
बोल सुनन कों व्याकुल प्राण, रूप सुधा को तडपत प्राण,
दुख हरो जू नैन विशाल, हे नन्दलाल हे नन्दलाल ।
कब निरखो नटवर छवि श्याम, कब निरखों मुख-चंद्र ललाम,
आन मिलो जसुदाजी के लाल, हे नन्दलाल हे नन्दलाल ॥



### 163. मेरा छोटा सा संसार ###
मेरा छोटा सा संसार, हरी आ जाओ इक वार ।
हरी आ जाओ, हरी आ जाओ, मेरी बिगड़ी बात बना जाओ,
मेरी विनती है बारंबार, हरी आ जाओ इक बार ।।
मेरी नैया डग मग डोल रही, यह बीच भंवर में आन पड़ी,
इसे आन लगाओ पार, हरी आ जाओ एक बार॥
मेरे जीवन में अंधियारा है, मुझे तेरा एक सहारा है,
मेरा आन करो उद्धार, हरी आ जाओ इक बार ॥
जब याद तुम्हारी आती है, हर वक्त मुझे तड़‌पाती है,
मुझे दरशन दो साकार, हरी आ जाओ इक बार ॥



### 164. बृज के नंदलाला ###
बृज के नंदलाला, राधा के सांवरिया,
सब दुख दूर हुये, जब तेरा नाम लिया।
मीरा पुकारे जब, गिरधर गोपाला,
ढल गया अमृत में विष का भरा प्याला।
कौन मिटाये उसे, जिसे तूने राखलिया,
सब दुख दूर हुये जब तेरा नाम लिया ॥
जब तेरे गोकुल पे, आया दुख भारी,
इक इशारे पे सब विपदा टारी।
उठ गया गोवर्धन, जिसे तूने थाम लिया,
सब दुख दूर हुये जब तेरा नाम लिया ॥
नैनो में श्याम बसे, मन में बनवारी,
सुध विसराय गई, मुरली की धुन प्यारी ।
मन के मंदिर में, रास रचाये छलिया,
सब दुख दूर हुये जब तेरा नाम लिया ॥



### 165. राधे राधे जपा करो ###
राधे राधे जपा करो,
कृष्ण नाम रस पिया करो ।
राधे देंगी तुमको शक्ति ।
मिलेगी तुमको कृष्ण की भक्ति ।
राधे कृपा दृष्टि बरसाया करो -
कृष्ण नाम रस पिया करो ॥
राधा रानी हैं महारानी ।
महिमा उन‌की सब जग जानी ।
राधे चरणों में प्रीति लगाया करो -
कृष्ण नाम रस पिया करो॥
राधा जू मैं शरण तुम्हारी ।
तुम्हरी कृपा से मिलें बिहारी ।
राधे की शरण में जाया करो -
कृष्ण नाम रस पिया करो ॥
बृज मण्डल में गूंज है राधे ।
कृष्ण की वो हैं प्राण अराधे ।
एसी युगल छवि पे बलिजाया करो -
कृष्ण नाम रस पिया करो ॥



### 166. तेरी बदल जाए तकदीर ###
तेरी बदल जाये तकदीर,
तू राधे राधे बोल जरा ।
मिले कृष्ण नाम जागीर,
तू राधे राधे बोल जरा ॥
जब रटेगा तू राधे राधे,
आयेगे श्याम भागे भागे ।
बंध जायेंगे बिन जंजीर,
तू राधे राधे बोल जरा ॥
राधे तो श्याम की हैं शक्ति,
जो करते राधे की भक्ति ।
हरे उनकी श्याम सब पीर,
तू राधे राधे बोल जरा ॥
मुरली की तानो में राधे,
मोहन के प्राणों में राधे।
राधा आत्मा श्याम शरीर,
तू राधे राधे बोल जरा ॥



### 167. श्याम गुण गायो नहीं ###
श्याम गुण गायो नहीं आय कर के,
जम से कहोगे क्या जाय कर के ।।
गर्भ में देखी नरक निसानी,
तब तू कौल किया था प्राणी ।
भजन करूंगा चित लाय करके,
जम से कहोगे क्या जाय कर‌के ॥
बालपने मे लाड लडायो,
मात पिता तने पालणें झुलायो ।
समय गंवायो खेल खाय करके,
जम से कहोगे क्या जाय कर‌के ॥
जीवन बीत बुढ़ापो आवे,
इन्द्री सब शीतल होय जावे ।
तब रोओगे पछताय करके,
जम से कहोगे क्या जाय करके ।।
वेद पुराण संत यों गावे,
बार बार नर देही न पावे ।
जनम सफल हरि गाय करके,
जम से कहोगे क्या जाय करके ॥



### 168. रे मन कृष्ण नाम कही लीजे ###
रे मन कृष्ण नाम कहि लीजे ।
गुरु के वचन अटल करि मानो,
साधु समागम कीजे ॥
पढ़िये गुनिये भगति भागवत,
और कहा कथी कीजे ।
कृष्ण नाम बिनु जनम बादिहि,
विरथा काहे जीजे ॥
कृष्ण नाम रस बह्यो जात है,
तृषावन्त है पीजे ।
'सूरदास' हरि सरन ताकिये,
जनम सफल कर लीजे ॥



### 169. सीताराम सीताराम ###
सीताराम सीताराम सीताराम कहिये,
जाहि विधि राखे राम ताहि विधि रहिये ॥
मुख में हो रामनाम राम सेवा हाथ मे,
तूं अकेला नाहीं प्यारे राम तेरे साथ मे ।
विधि का विधान जान हानि लाभ सहिये ।
जाहि विधि....
किया अभिमान तो फिर मान नहीं पायेगा,
होगा प्यारे वही जो श्री रामजी को भायेगा ।
फल की आशा त्याग शुभ काम करिये ।
जाहि विधि....
जिंदगी की डोर सौंप हाथ दीनानाथ के,
महलों में राखे चाहे झोपड़ी में वास दे ।
धन्यवाद निर्विवाद राम राम कहिये ।
जाहि विधि..
आशा एक रामजी से दूजी आशा छोड़ दे,
नाता एक रामजी से दूजा नाता तोड़ दे ।
साधु संग राम रंग अंग अंग रंगिये,
काम रस त्याग प्यारे राम रस पगिये ॥



### 170. श्री राधे गोविंद भज मन ###
श्री राधे गोबिंद भज मन श्री राधे ।
सुंदर होटल सी यह काया,
इसका है हरि भजन किराया ।
देकर होओ निहाल, भज मन श्री राधे ॥
करो यहां की नित्य कमाई,
किंतु वहां की सुध विसराई ।
यहां वहां का ख्याल, भज मन श्री राधे ॥
भज ले रे मन कृष्ण मुरारी,
मधुसूदन नटवर गिरधारी ।
मिले तुरत नंदलाल, भज मन श्री राधे ॥
माया नाथ से माया जोडे,
माया नाथ वहीं बस तोड़े ।
तोड़ फोड़ जग जाल, भज मन श्री राधे ॥



### 171. तेरो सब संकट मिट जाए ###
तेरो सब संकट मिट जाये,
तू पूजा कर गोवर्द्धन की ।
तेरो जनम मरण मिट जाये,
तू पूजा कर गोवर्द्धन की ॥
तू पूजा कर गोवर्द्धन की,
परकम्मा दे मेरे गिरिधर की ।
तोहे नंदलाला मिल जाये,
तू पूजा कर गोवर्द्धन की ॥
सब मिल प्रणाम पहले कीजे,
गिरिधर हृदय में धर लीजे ।
चलो मन में प्रेम बढ़ायें,
शोभा निरखो यासे वन की ॥
ये मुखारविन्द की है झांकी,
याके मुकुट लकुट भृकुटि बांकी ।
यापे दूध की धार चढ़ाये,
इच्छा पूर्ण होवे मन की ॥
अब राधाकुण्ड स्नान करो,
मन में राधाजी को ध्यान धरो ।
जो इनकी शरण मे आये,
सब व्याध मिटे तन की मन की ।।



### 172. माई री मैं तो लियो गोविंदो मोल ###
माई री मैं तो लियो गोविंदो मोल ।
कोई कहे छाने कोई कहे छुपके,
लियो बजता ढोल ॥
कोई कहे महगो कोई कहे सस्तो,
लियो री तराजू तोल ।
कोई कहे कालो कोई कहे गोरो,
लियो री अमोलक मोल ॥
कोई कहे घर में कोई कहे वन में,
राधा के संग किलोल ।
मीरा के प्रभु गिरधर नागर,
आवत प्रेम के मोल ॥



### 173. जय जय राधा रमण गिरधारी ###
जय जय राधा रमण गिरधारी,
गिरधारी श्याम बनवारी ।
चुरा-चुरा के माखन खायो,
ब्रज गोपिन पे नाम धरायो ।
वो है माखन चोर मुरारी,
गिरधारी श्याम बनवारी ॥
बृज पर इंद्र मेघ बरसायो,
नख ऊपर गिरिराज उठायो ।
गोवर्द्धन गिरधारी,
गिरधारी श्याम बनवारी ॥
वृन्दावन में रास रचायो,
कामदेव को मान घटायो ।
मोहन रास बिहारी,
गिरधारी श्याम बनवारी ॥
भक्त सुदामा चावल लाये,
तीन लोक के भूप बनाये ।
ऐसे दीन दुखारी,
गिरधारी श्याम बनवारी ॥
दुर्योधन के भोग न भाये,
रूखो साग विदुर घर खाये ।
ऐसे प्रेम पुजारी,
गिरधारी श्याम बनवारी ॥



### 174. गुरु ही गौर मिलाए सखी री ###
गुरु ही गौर मिलाये सखी री,
मेरे मन की तपन बुझाये सखी री ।
आन बसे चोरन की नगरिया,
मूंस मूंस सब खाये सखी री ।
झू‌ठे काल बिहाल जगत के,
बिरथा आये जाये सखी री ।
गुरु बिन ज्ञान भगति नहीं होवे,
कोटिन जतन कराये सखी री ।
'विरही' सतगुरू पूरण प्रेम दे,
गौरांग दरशन पाये सखी री ।



### 175. कैसी पावन है ब्रजभूमि ###
कैसी पावन है ब्रजभूमि,
जहां पर खेलत नन्दकुमार ॥
गोकुल बरसाना वृंदावन,
कुंजलता वट कदम्ब सघन वन,
निरखत हरषित मेरो तन मन,
कुण्ड सरोवर न्हावत जो जन,
पायें पदारथ चार ॥
या रज पर मैं बलि बलि जाऊं,
बार बार मैं शीष नवाऊं,
कर प्रनाम याही को ध्याऊं,
अन्त समय या रज जो पाऊं,
निश्चय होय उद्धार ॥



### 176. नख पर धारि लियो गिरिराज ###
नख पर धारि लियो गिरिराज,
नाम गिरिधारी पायो है ॥
सुरपति पूजा मेटी कृष्ण गिरिराज पुजायो है ।
सवालाख मण सामग्री को भोग लगायो है ॥
पड़ी स्वर्ग में खबर क्रोध सुरपति को छायो है ।
मूसलधार अपार बहुत पानी बरसायो है ।
पड़ी न ब्रज पर बूंद इंद्र देखत घबरा‌यो है ।
बृजवासी सब कहे धरण गिरिराज उठायो है ॥
धन धन श्री बृज चन्द्र इन्द्र को मान घटायो है ।
'घासीराम' गोवर्धन वारो, हरियश गायो है ॥



### 177. ऐसी होली मचाई है जिसने ###
ऐसी होरी मचाई है जिसने,
नदिया वाले गौर हरी ।
घर घर दर दर सब नारी नर,
कीन्हे मतवाले गौर हरी ॥

नही दीनो का दुख देखा गया,
कहा कुंकुम केसर काम है क्या ?
सब रंग का रंग हरिनाम महा,
सो सब पे डाले गौर हरी ॥

इससे न बदन ओ वसन बिगडे,
उल्टा मन काले हों उजले ।
क्या रंग निकाला अदभुत सा,
पी प्रेम प्याले गौर हरी ॥

यह नाम गुलाल न धुन्ध करे,
यह अबीर न आंख को अन्ध करे ।
माया के सारे फन्द हरे,
कर दे काले को गोर हरी ॥

फागुन में इसलिये आये थे,
कुछ रंग अनोखा लाये थे ।
घर घर में रस बरसाये थे,
'विरही' के प्यारे गौर हरी ॥



### 178. नेक ठाडो रे श्याम ###
नेक ठाडो रे श्याम तोपे रंग डारौ ॥
अबीर गुलाल मलौ मुख तेरे, 
गालन पै गुलचा मारौ ॥
चोवा चंदन और अरगजा,
घिसि घिसि के तोये डारौं ॥
'चंद्रसखी' भज बाल कृष्ण छवि,
तन मन धन तोपे वारों ॥



### 179. फाग खेलन बरसाने आए है ###
फाग खेलन बरसाने आये हैं,
नटवर नंद किशोर ॥
घेर लई सब गली रंगीली,
छाय रही छवि छटा छबीली।
ढप ढोल मृदंग बजाये हैं,
बंशी की घनघोर ॥
जुर मिल के सब सखियां आई,
उमड़ घटा अंबर में छाई ।
जिन अबीर गुलाल उड़ाये हैं,
मारत भर भर झोर ॥
ले रहे चोट ग्वाल ढालन पे,
केशर कीच मले गालन पे।
सब हरियल बांस मंगाये हैं,
चलन लगे चहुँ ओर ॥



### 180. सिर बांधे मुकुट खेले होरी ###
सिर बांधे मुकुट खेलें होरी ।
पहली होली सतयुग में खेली,
नर नारायण की जोड़ी ।
दूजी होली त्रेता में खेली,
सीताराम की है जोड़ी ।
तीजी होली द्वापर में खेली,
श्री राधाकृष्ण की है जोड़ी ।
चौथी होली कलियुग में खेली,
गौर निताई की है जोड़ी ।



### 181. आज बिरज में होरी रे रसिया ###
आज बिरज में होरी रे रसिया ।
होरी रे रसिया, बरजोरी रे रसिया ॥
कौन के हाथ कनक पिचकारी,
कौन के हाथ कमोरी रे रसिया ।
कृष्ण के हाथ कनक पिचकारी,
राधा के हाथ कमोरी रे रसिया ।
अपने अपने घर से निकसी,
कोई श्यामल कोई गोरी रे रसिया ।
उड़त गुलाल लाल भये बादर,
केशर रंग में घोरी रे रसिया ।
कौन गांव के कृष्ण कन्हाई,
कौन गांव की गोरी हो रसिया ॥
नन्दगाव से कुंवर कन्हाई,
बरसाने की गोरी हो रसिया ॥
कै मन लाल गुलाल मंगाई,
कै मन केशर घोरी रे रसिया ॥
'चंद्रसखी' भज बालकृष्ण छवि,
चिरजीवो यह जोरी रे रसिया ॥



### 182. होरी खेलन आयो श्याम ###
होरी खेलन आयो श्याम,
आज याहि रंग में बौरो री ।
कोरे कोरे कलश मंगाओ,
रंग केसर को घोरों री ।
मुख तें केसर मलो करो अब,
कारे गोरो री ॥
पास पड़ोसिन बोलि याहि,
आंगन मे घेरो री ।
पीताम्बर लेउ छीन याहि,
पहराय देव लंहगो री ॥
हरे बांस की बांसुरिया जाहि,
तोर मरोरो री ।
तारी दै दै याहि नचावो,
अपनी ओरी री ॥
'चंद्रसखी' की यही विनती,
करे निहौरा री ।
हा हा खाय परै जब पैंया,
तब याहि छोरो री ॥



### 183. बनि आयो रे रसिया होरी को ###
बनि आयो रे रसिया होरी को ।
हाथ लकुटिया कांधे कमरिया,
माथे बेंदा रोरी को ॥
गली गिरारे ऐंडोई डोले,
फेंकत हैं चित्त चोरी को ।
'चंद्र सखी' भज बालकृष्ण छवि,
रसिया राधा गोरी को ॥



### 184. मैं कैसे होरी खेलूंगी ###
मैं कैसे होरी खेलूं‌गी या सांवरिया के संग ॥
तबला बाजे सारंगी बाजे,
और बाजे मृदंग ।
श्याम सुंदर की बंशी बाजे,
राधे जू के संग ॥
साड़ी सरस सभी मेरो भीजो,
भीग गयो सब अंग।
या बृजराज को कहा भिगोंऊं,
कारी कामर अंग ॥
घर घर से बृज गोपी आई,
लिये किशोरी संग ।
चंद्रसखी हंस यों उठ बोली,
लगो श्याम के अंग ॥



### 185. रसिया को नारि बनावौ री ###
रसिया को नारि बनावौ री ।
कटि लहंगा उर मांहि कंचुकी,
चुंदरी सीस उढावौ री ॥
गाल गुलाल दृगन बिच काजर,
बेंदी भाल लगावौ री ।
'नारायण' तारी बजाय के,
निकट यशोमति जावौ री ॥



### 186. मेरी चुनरी में पड़ गयो दाग री ###
मेरी चुनरी में पड़ गयो दाग री,
कैसो चटक रंग डारो ॥
औरन को अचरा न छुअत है,
ब्याही यों ही सो लग रही आग री ॥ कैसो....
मो सो कहा कोऊ सुंदर नारी,
ये तो यों ही सो खेले आग री ॥ कैसो.....
बल बल दास आस ब्रज छोड़ो,
ऐसी होरी मे लग जाये आग री ॥ कैसो



### 187. होरी खेल रहे नंदलाल ###
होरी खेल रहे नंदलाल,
वृन्दावन की कुंज गलिन में ।॥
संग सखा श्याम के आये,
रंग भर पिचकारी लाये ।
कर रहे बुरो हाल बेहाल,
वृन्दावन की कुंज गलिन में ॥
चल गली रंगीली आये,
ढप ढोल मृदंग बजाये ।
गावें नाचें दे दे ताल,
वृन्दावन कुंज गलिन में ॥
रंग भर पिचकारी मारी,
चूनर की आब बिगारी ।
मेरे मुख पे मलो गुलाल,
वृन्दावन की कुंज गलिन में ॥
ये छवि निरखें 'बनवारी',
सब भक्त बजावें तारी ।
हो रंग डाल रहे सब ग्वाल,
वृन्दावन की कुंज गलिन में ॥



### 188. मेरो खोय गयो बाजूबंद ###
मेरो खोय गयो बाजूबन्द,
रसिया होरी मे ॥
बाजू‌बन्द मेरे बड़े रे मोल को,
तोसे बनवाऊं मैं पूरे तोल को ।
सुन नन्द के प्रचंड,
हो रसिया होरी में ॥
ऊधम तेने लाला बहुत मचायो,
लाज शरम जाने कहां रख आयो।
हो मैं तो आय गई तोसे तंग,
हो रसिया होरी मे ॥
तेरी मेरी प्रीत पुरानी,
तुमने मोहन नाय पहचानी ।
हो मोहे ले चल अपने संग,
हो रसिया होरी मे ॥



### 189. सांवरिया नंद किशोर ###
सांवरिया नंद किशोर, हा किशोर,
मेरी साड़ी पे रंग डार गयो ।।
मैने बहुत कहा एक न माना,
बरजोरी करत गया कान्हा ।
मोहे रंग गयो वो चितचोर,
मेरी साड़ी पे रंग डार गयो ।।
हरा लाल नीला रंग डाला,
केसरिया पीला मतवाला ।
मैने बड़ा लगाया जोर,
मेरी साड़ी पे रंग डार गयो ।।
होरी का बड़ा खिलाड़ी है,
मनमोहन मदन मुरारी है ।
कोई श्याम से खेलत होर,
मेरी साड़ी पे रंग डार गयो ।।



### 190. होरी में कान्हा लाल भए ###
होरी में कान्हा लाल भये होरी मे ॥
लाल भई घुंघराली अलकें,
मोर मुकुट सब लाल भये होरी मे ।।
लाल भये कजरारे नैना,
गाल गुलाबी लाल भये होरी में ।।
लाल भई मोहनी मुर‌लिया,
जगमग कुंडल लाल भये होरी में।।
लाल भई बैजन्ती माला,
फूलन के गजरा लाल भये होरी में ।।
लाल भयो पीरो पीताम्बर,
मणिमय कंगना लाल भये होरी में ।।
लाल भई गोकुल की गलियां,
मधुवन कुंजन लाल भये होरी में।।
लाल भई कारी कामरिया,
कारे कान्हा लाल भये होरी में ।।
लाल भई गऊऐं और बछडे,
श्याम सखा सब लाल भये होरी में ।।
परम अकिंचन निरख लाल छ‌वि,
सखियन के मन लाल भये होरी में ।।



### 191. नित्यानंद प्रभु जन्म बधाई ###
बजत आनंद बधाई आज,
बजत आनंद बधाई ।
पद्‌मावती पुत्र जायो है,
नगर बधाई छाई ॥
हर्ष भरी सब नारि नगर की,
देन बधावा आई ।
निरख निरख छवि नित्यानंद की,
आनंद उर उमगाई ॥
प्रेम मगन पण्डित हाड़ाई,
फूले अंग न समाई ।
विप्र बोलि मंगल विधि कीन्ही,
चौके चारू पुराई ॥
लग्न विचारि गु‌णी जब बोले,
मन ही मन मुसकाई ।
यह तो करै पतित को पावन,
देई गति सुखदाई ॥
महापुरुष बलराम प्रतापी,
सुनहु सबै मन लाई ।
'सूरज' दीन हीन जन के हित,
दया ध्वजा फहराई ॥



### 192. श्री राम जन्म बधाई ###
प्रगटे हैं चारों भैया,
अवध मे बाजे बधैया ॥
झिलमिल-झिलमिल दियरा जलत हैं,
झिलमिल होत अटरिया ॥ अवध में...
बाजत ढोल मृ‌दंग ताल ढप,
बाज रही शहनइया ॥ अवध में...
कौन लुटावे हीरा मोती,
कौन लुटावे रूपैया ॥ अवध में...
मैया लुटावे हीरा मोती,
राजा लुटावे रुपैया ॥ अवध में...



### 193. राधा जु  जन्म बधाई ###
बरसाने बजत बधाई आज, बरसाने बजत बधाई ॥
श्री वृषभान राय की रानी, कुंवारी मनोहर जाई ॥
गोपी जन सब मंगल गावत, महरि जसोदा आई।
नंदीश्वर तें आवत ही नंद, घर घर बात लुटाई ॥
छैल छबीले ग्वाल रंगीले, दधि की कीच मचाई।
लटकत फिरत गोप श्रीदामा, दीनी नंद दुहाई ॥
सुर नर मुनि सब प्रेम मुदित भये, कुसुमावलि बरसाई ।
भयो मनोरथ 'व्यास दास' को, फूल भई अधिकाई ॥



### 194. महाप्रभु जन्म बधाई ###
बजत है आज बधायो हो, श्री नदिया नगर में।
मिश्र भवन सुख छायो हो, श्री नदिया नगर में।
जगन्नाथ श्री मिश्र की रानी, अति सुंदर सुत जायो श्री नदिया..
पुर वनिता मिल कर सब आई, मंगल गीत सुनायो श्री नदिया..
शान्तिपुर से सीता के संग, श्री अद्वैत प्रभु आयो श्री नदिया..
श्रीवासादि भक्त संग ले, नाचत रंग बढ़ायो श्री नदिया..
व्योम विमान चढ़े सुर सारे, पुष्प झरी बरसायो श्री नदिया...
हरि हरि बोल परत सुनि श्रवणन, सब दुख दूर भगायो श्री नदिया..
पूरे सकल मनोरथ मन के, श्री हरि दरश दिखायो श्री नदिया...
'विरही' विरह में वृन्दावन के, श्री ब्रज चंद्रमा आयो श्री नदिया...
प्रिया भाव द्युति धारण करके, श्यामल रूप दुरायो श्री नदिया..



### 195. आज गावो आनंद की बधाई (गौर)###
आज गावो आनंद की बधाई, आनंद की बधाई, प्रगटे गौर लला ।
खुशी छाई है नदिया में आज, नदिया में आज, प्रगटे गौर लला ॥
फागुन मास संध्या सुखकारी, पूर्णिमा तिथि आई शुभकारी ।
गौर भूतल पे नदिया में आये, नदिया में आये, प्रगटे गौर लला ॥
श्री अद्वैत हुंकार भरी है, सब मिलि ध्वनि हरि बोल करी है।
सभी भक्तों को सुख भयो आज, सुख भयो आज, प्रगटे गौर लला ॥
बन्दनवार बंधी घर घर में, गंगा जल भरे स्वर्ण कलश मे ।
नदिया छाई आनंद की बहार, आनंद की बहार, प्रगटे गौर लला ॥
झांझ नगाड़ा ढोलक बाजे, सारंगी शह‌नाई बाजे ।
मिश्र पंडित ने दीनो है दान, दीन्हो है दान, प्रगटे गौर लला ॥




### 196. निमाई झूले पलना ###
निमाई झूले पलना, नेक हौले झोटा दीजो।
नदिया में जाके जनम लियो है, नीम तले है पलना ॥
नेक.......
काहे को याको बन्यो पालना, काहे के लागे फुंदना । नेक ..॥
सोने को याको बन्यो पालना, रेशम के लागे फुंदना । नेक ..॥
नर नारी चले गंगा नहाने, को हरि बोल को हलना । नेक..॥
भक्त जनन भजो गौर कृष्ण छवि, अनोखा जायो ललना । नेक..॥



### 197. नदिया में बधाय़ो छायो है ###
नदिया में बधाय़ो छायो है, नदिया में बधायो छायो है।
प्रगटे श्री चैतन्य महाप्रभु, सबको मन हरषायों है ॥
हर्ष भरी नदिया की नारी, गावत सुभग बधायो है।
हरि हरि बोलत गलियन डोलत, प्रेम न हृदय समायो है।
भक्ति गुलाल उड़त नदिया में, प्रेम रंग बरसायो है।
'सूरज' निरख मनोहर ललना, अपनो पनहिं भुलायो है॥



### 198. बधाई नीकी बाजत आज ###
बधाई नीकी बाजत आज ।
फाल्गुन शुक्ल पूर्णिमा तिथि को, प्रगटे प्रभु सुख साज ॥
संध्या समय सुहावनि सुन्दर, बाजत साज अरू बाज ।
जन्मे श्री चैतन्य महाप्रभु, सन्तन के सिरताज ॥
आये रसिक सिमिट सब पुर के, मिल मिल कियो समाज।
नाचत प्रेम मुदित जय जय कहि, मेटि लोक कुल लाज ॥
केशर चन्दन छिरक परस्पर, किये मन पूरन काज ।
"सरस माधुरी" जुग जुग जीवो , गौर हरि महाराज ॥












### 199. बजत बधाई धुनि छाई ###
बजत बधाई धुनि छाई तीन लोकन मे.
आंगन यशोदा नचत सुर ताल की।
सुत को जनम सुनि देवन आनंद भयो,
दुंदुभी बजाने सुर बरसा रसाल की ॥
फूले सब गोप आज आनंद उमंगन में,
गोपी सब सुधि बुधि भूली आज काल की ।
बृज में प्रचण्ड भयो, यशोदा घर नंद भयो,
नंद के आनंद भयो जय कन्हैया लाल की ॥

### 200. नन्दलाला प्रगट भये आज ###
नन्दलाला प्रगट भये आज, बिरज मे लड्‌डुआ बटे ।
लड्‌डुआ बटे रे, ढोल बजे रे, झीनी झीनी उडत गुलाल ॥
वंदनवार सजाओ मेरी बह‌ना, परदे लगाओ जरीदार ॥
मोतियन चौक पुराओ मेरी बहना, सोने के कलश सजाओ ।
केशर कस्तूरी की भर दो तलैया, बरसा दो मूसलधार ॥
छटी पुजाओ गीत सब गाओ, मोहरों की कर दो उछाल ।
गैया के दूध की खीर बनाओ...

`,mp=`

### 201. नन्द जी के अंगना में ###
नंद जी के अंगना में, बज रही आज बधाई ।
सौ सौ बार बधाई सखियों, लाखों बार बधाई ॥
चमत्कार सा हो गया सखियों, हो गई बात निराली ।
रात ही रात में नंद‌बाबा की, दाढ़ी हो गई काली । नंद जी..॥
न जाने किस ऋाषि मुनि ने, धागा हाथ लपेटा ।
नंदभवन अनहोनी हो गई, बेटी हो गई बेटा । नंद जी..॥
कानो कान में बात चली, सोचे हर बृज वाला ।
नंदजी गोरे यशोदा गोरी, लाला केहि विधि काला । नंद जी.॥
जनम जनम की साध पूरी हुई, लाला घर में आया।
माल खजाना हीरा मोती, दोनो हाथ लुटाया । नंद जी..॥
साठ साल के बूढ़े देखो , हो गये आज जवान ।
नाचें कूदे धूम मचावे , गावे मीठी तान । नंद जी..॥
मात यशोदा सब गोपिन को , नूतन वस्त्र लुटावे ।
ग्वाल बाल सब हिलमिल करके ,बाबा को खूब नचावे । नंद जी ..॥
सत्तर गज की पगड़ी बांधे, झूम रहे नंदराया ।
पलना में अंगूठा चूसे श्यामल कुंवर, कन्हैया । नंद जी..॥
जुग जुग जीवे लाल तुम्हारो ,ये आशीष हमारो ।
ऐसे दिए आशीष मिलिह सब , बोलो वनवारी । नंद जी.॥

### 202. नन्द जी के अंगना में ###
अरी नन्द यशोदा के द्वारे, बधाई बाज रही।
गोपी आई ग्वाल भी आये, लाये भर भर थाल,  बधाई बाज रही।
कुरता टोपी गोपी लाई, अरु दधि माखन और भात, बधाई बाज रही।
गोपी नाचे ग्वाल भी नाचे, नाचो है सब संसार, बधाई बाज रही।



### 203. बाजे बाजे रे बधाई ###
बाजे बाजे रे बधाई मैया तोरे अंगना ॥
बड़ो अनोखो लाला जायो, श्याम रंग सबके मन भायो।
बृजवासिन को मन हुलसायो, उमंग उमंग के सभी चले हैं नन्द के अंगना ॥
नंद भवन एसो सजवायो, बैकुण्ठ हूं को दियो लजायो,
सब लोकन से घनो सुहायो, टोल टोल गोपी उठ धाई गावें मंगला ॥
ब्राम्हण अपने वेद पड़त हैं, नंद बाबा जू दान करते हैं
पाग पिछोरा ग्वाल लेते हैं, गोपिन को दियो लहंगा फरिया, रतन जड़ित कंगना ॥
नाच नाच के प्रेम दिखायो, नंद भवन में धूम मचायो
दे आशीष सबन मन भायो, अरी यशोदा रानी तेरो जीवे छगना ॥



### 204. आज गाओ आनंद की बधाई ###
आज गाओ आनंद की बधाई, आनंद की बधाई, प्रगटे कृष्ण लला ।
खुशी छाई है गोकुल मे आज, गोकुल मे आज, प्रगटे कृष्ण लला ।
भादों मास रैन अंधियारी, अष्टमी तिथि आई शुभकारी।
श्याम मथुरा से गोकुल मे आये, गोकुल में आये, प्रगटे कृष्ण लला ।
ब्रह्मा नारद शिव सनकादिक, वरुण कुबेर और इंद्रादिक ।
छोड आसन दरश को आये, दरश को आये, प्रगटे कृष्ण लला ॥
मात यशोदा हर्षित भारी, सुरनर मुनि सब भये सुखारी ।
कंस राजा को दुख भयो आज, दुख भयो आज, प्रगटे कृष्ण लला ॥
बंदन‌वार बंधी घर घर मे, गंगाजल भरे स्वर्ण कलश मे ।
ब्रज छायी आनंद की बहार, आनंद की बहार, प्रगटे कृष्ण लला ॥
झांझ नगाड़ा ढोलक बाजे, सारंगी शहनाई बाजे ।
नंद राजा ने दीन्हो दान, दीन्हो दान, प्रगटे कृष्ण लला ॥



### 205. बाजत आज बधाई ###
बाजत आज बधाई, नंद घर बाजत आज बधाई ॥
मात यशोदा के लाल भयो है, त्रिभुवन को सुखदाई।
किनने जायो किनने खिलायो, काको लाल कहाई ।
देवकी जायो यशोदा खिलायो, नंद को लाल कहाई।
रतन जड़ित पलना में पौढ़े, झूलत कृष्ण कन्हाई ।
है बलिहार दास मधुसूदन, धन्य लाल तेरो माई ।



### 206. आज श्री गोकुल बजत बधाई ###
आज श्री गोकुल बजत बधाई ।
पूत सपूत नाथ त्रिभुवन का, जायो यशोमति माई ॥
पुत्र भयो यशोदा सुनि अंगना, जुर मिलि दौड़ी आई।
अति आनन्द ब्रजचंद निरखि मुख, निज निज भाग मनाई ॥
नव ब्रजनारि श्रंगार साज तन, मिलि बैठि अंगनाई।
गावत मंगल चार गारी रस, सुनि रानी हरषाई ॥
होवत आनन्द भवन भवन मे, रतन भूमि निधि छाई ।
ललित लड़ेंती पायो प्रीतम, छवि निधि कुंवर कन्हाई ॥



### 207. यशोदा के अंगना में बजत बधाई ###
यशोदा के अंगना में बजत बधाई, कि सुनो मेरे भाई ।
टेसू के रंग में लाल भई नगरी, लाल भई नगरी हो ।
लाल रंग जमुना की धारा बहाई, कि सुनो मेरे भाई ॥
उड़त अबीर सूरज भयो धीमो, सूरज भयो धीमो हो ।
दिन में कन्हैया ने चांदनी छिटकाई कि सुनो मेरे भाई ॥
भर भर छबरियां लुटाये हीरा मोती, लुटाये हीरा मोती हो ।
सांवरे कन्हैया की हो रही बधाई, कि सुनो मेरे भाई ॥
तीनों लोक की जुड़ी है लक्ष्मी, जुड़ी है लक्ष्मी हो ।
जुग जुग जिये तेरो सांवरो कन्हाई कि सुनो मेरे भाई ॥



### 208. कन्हैया झूले पलना ###
कन्हैया झूले पलना, नेक होले झोटा दीजो।
मथुरा में याने जनम लियो है ।
गोकुल में झूले पलना, नेक होले झोटा दीजो ॥
काहे को याको बनो है पालना ।
काहे के लागे फुंदना, नेक होले झोटा दीजो ॥
रतन जड़ित याको बनो है पालना ।
रेशम के लागे फुंदना, नेक होले झोटा दीजो ॥
'चंद्रसखी' भज बाल कृष्ण छवि।
चिरजीवो यह ललना, नेक होले झोटा दीजो ॥



### 209. यशोदा के भये नन्दलाल हो ###
यशोदा के भये नंद‌लाल हो, चलो सखि देखन चलिये ॥
कौना ने जायो, कौना खिलायो, कौना के लाल कहाये हो।
देवकी ज़ायो, यशोदा खिलायो, नन्द के लाल कहाये हो ॥
काहे की डोरी, काहे को पलना, झूले जाये कौन लाल हो ।
रेशम डोरी रतन् जड्‌यो पलना, झूले जाये वो लाल हो ॥
दूध दही की कीच मची है, उड़त अबीर गुलाल हो ।
'चंद्रसखी' भज बाल कृष्ण छवि, जुगजुग जिये तेरो लाल हो ॥



### 210. यशोदा माता जायो ललना ###
यशोदा माता जायो ललना, मैं वेदन में सुनि आई ।
वेदन में सुनि आई, पुराणन मे सुनि आई ॥
मथुरा में याने जनम लियो है, गोकुल बजत ब‌धाई।
याके हैं दो बाप और हैं याकी ढाई मताई ॥
लै वसु‌देव चलें गोकुल कूं, यमुना मन हरषाई ।
यमु‌ना जल जब चढ़न लगो, याने दीन्हो चरन बढ़ाई ॥
दुष्ट कंस ये खबर परी तब, पूतना बेग पठाई।
दूध पियत पूतना को याने, दीन्ही मुक्ति कराई ॥
दर्शन को ब्रह्मा जी आये, नारद वीणा बजाई ।
शंकरजी कूं आवत देखा, माता मन घबराई ॥



### 211. बधाई है बधाई है ###
बधाई है बधाई है, नन्द घर आज बधाई है ॥
मथुरा में याने जनम लियो है, गोकुल बजी बधाई है।
नन्दराय पे खबर परी है, बृज में बजत बधाई है॥
ब्रह्मा विष्णु दरश कूं धाये, सुर दुंदुभि बजाई है।
तोरण द्वार बंधे घर घर पर, वंदनवार बधाई है ॥
झांझ नगाड़ा ढोलक बाजत, बाज रही शहनाई है ।
भक्ति पावे 'मधुसू‌दन दास' खल, गावत आज बधाई है ॥



### 212. ब्रज में है रही जय जयकार ###
ब्रज में है रही जय जयकार, नन्द घर लाला जायो है।
लाला जायो है यशोदा ने, लाला जायो है ॥
जूथ के जूथ नन्द घर आवे, ग्वाल बाल सब हिल मिल गावें।
ब्रह्मानन्द समान आज सुख, सबने पायो है ॥
शिव ब्रह्मा सनकादिक आये, सिद्ध मुनि सब प्रेम से धाये।
धर ग्वालन को रूप सभी ने, मंगल गायो है॥
ब्रज चौरासी कोस में भैया, सब कहें धन्य यशोदा मैया ।
साठ बरस की आयु में सुत, एसो जायो है।॥
नन्द यशोदा भाग्य बढ़ाये, सब ही देने लगे बधाई ।
एसो अद‌भुत सुत तो काऊ, और न जायो है ॥



### 213. प्रगटे है कृष्ण कन्हैया ###
प्रगटे हैं कृष्ण कन्हैया, नन्द घर बाजे बधैया ॥
कौन लुटावे अन्न धन सोना, कौन लुटावे धेनु गैया ।
बाबा लुटावे अन्न धन सोना, मैया लुटावे धेनु गैया ॥
आंगन में सखि सोहर गावें, द्वारे मधुर शहनैया ।
चलो सखि नैन सफल कर आवें, प्रगटे कुंवर कन्हैया ॥
नन्द जू को लाल सखा ग्वालन को, बलदाऊ को भैया ।
दधि माखन की कीच मची है, नन्द बाबा की अगनैया ॥
चढ़त विमान सुमन सुर वरषे , देत है नन्द दुहैया ।
मुदित अशीष देत सब गुरुजन, चिरजीवो दोऊ भैया ॥



### 214. चलो देखि आवें, नंदघर लाला हुआ ###
चलो देखि आवें नन्द घर लाला हुआ ।
यदुवंश के कुल का उजाला हुआ ।।
सखी बृज के सब ग्वाल, होके दिल में खुशहाल,
बैंया गरदन में डाल, नाचें दे दे के ताल,
आज नन्द का नसीबा उजाला हुआ ॥
सभी हिल मिल के ग्वाल, करें जय जय गोपाल,
बाजे शंख घड़ियाल, जनम लीन्हो नन्दलाल,
झूले अंगना में पलना जहां डाला हुआ ॥
आज बृज में महराज, सारे भक्तों का काज,
जुड़ा सारा समाज, करो दरशन सब आज,
सुख नयनो को पहुंचाने वाला हुआ ॥
देखो गोकुल की ओर, सावन भादों का शोर
बोले पक्षी मन मोर, मानो बदरी की घोर
बूंदे आनन्द की बरसाने वाला हुआ॥











### 215. झूला डरे कुंजन में ###
        #दोहा#
#दोहा#
सावन मास की तीज घटा नभ
मंद सुगंध समीर चली है
यमुना कूल कदम्ब सघन घन
तान मुरलिया की लगत भली है
झूलत झूला कुंज मंझार
कन्हैया के संग वृषभान लली है
श्री गुरुदेव दिखावें झांकी
'मधुसूदन दास' पे कृपा भली है

#झूला डरे कुंजन में#
झूला डरे कुंजन में, झूल रहे गिरधारी ॥
रेशम डोर रतन की है आसन, झूल रही वृषभानु दुलारी रे ॥

कौन रचे तेरे झूला पलकियां, कौन करे श्रृंगार रे।
ग्वाल बाल मिलि डारे हैं झूला, गोपियन करे श्रृंगार रे ॥

ललिता विशाखा ने झूला झुलाये, मन ही मन हरषाये रे ।
ऊंचे झूला कन्हैया ने झूले, झोटा दे राधा प्यारी रे ॥

मोर मुकुट गल मोतियन की माला, कर मे मुरलिया धारी रे ।
श्री गुरुदेव युगल छवि निरखत, 'मधुसूदन दास' हितकारी रे ॥


### 216. झूला झूलें युगल सरकार किनारे यमुना के ###
झूला झूलें युगल सरकार किनारे यमुना के।
सावन की प्रिय ऋतु आई ,नभ श्याम बदरिया छाई ।
बूंदन  की उड़त फुहार । किनारे यमुना के...॥

राधे संग सखियाँ प्यारी, उत मुरलीधर वनवारी ।
गावें सब मिल राग मल्हार । किनारे यमुना के...॥

गोपी अरु ग्वाल झुलावें , पैंगन पे पैंग बढ़ावें ।
झूला डरो कदम्ब की डार । किनारे यमुना के...॥

ब्रह्मादिक दर्शन पावें, नारद जी वीणा बजावें।
भोले बाबा कर रहे जय जयकार । किनारे यमुना के..॥

'मधुसूदन दास' बलिहारी, गुरु चरणन लगन हमारी।
दीजे गौर जनों का साथ । किनारे यमुना के...
दीजे हरी भक्तों का साथ ..किनारे यमुना के ॥





### 217. अब आ जाओ कुंजन में ###
अब आ जाओ कुंजन में, कुंज बिहारी ।

सावन मास घटा घिर आई, झूला झूलन की ऋतु आई ।
अब आ जाओ विपिन मझारी रे,... बनवारी ॥

डार कदम्ब की पे झूला सोहत, रेशम डोर सबै मन मोहत ।
कोयल कूकत प्यारी रे,... बनवारी ॥

ग्वाल बाल मिल तुम्हे पुकारत, सब सखियन मिल बाट निहारत ।
बाट मे राधा प्यारी रे,... बनवारी ॥

मोर पपीहा टेर लगावत, राग मल्हार सबै मिलि गावत ।
कोयल कूकत प्यारी रे, ...बनवारी ॥

विरह पीर तड़‌पावत भारी, अब तो आजाओ विपिन बिहारी।
'मधुसूदन दास' हितकारी रे, ...बनवारी ॥


### 218 . झूला झूलें श्याम राधे रानी###
झूला झूलें श्याम राधे रानी

कुंज कदम्ब तीर जमुना को, दोऊ जन झूलन की ठानी
सावन मास घटा नभ छाई, गर्जत घन बरसे पानी॥

श्याम जी को भीजे पीरो पीतांबर, राधे की भीजे चुनर घानी 
पैंग बढ़ाय झूल रहे मोहन, मन हरत राधे रानी॥

गुरु चरणन की कृपा देहु मोहे
“मधुसूदन दास” के प्यारे स्वामी ॥




### 219. झूला झूल रहे राधा औ सांवरिया ###
        #दोहा#
लाग्यो सावन मास है घटा चढ़ी घनघोर
झुलत झूला कुंज में प्रिया संग चितचोर॥
        #पद#
झूला झूल रहे राधा औ सांवरिया ....

हिलमिल सब यमुना तट पहुंचे
मन में हर्ष रहीं ग्वालनिया .....झूला झूल रहे॥

बेला भी फूली चमेली भी फूली
फूल रही हैं कचनार कलियां .....झूला झूल रहे॥

डार कदम की पे झूला डारो है
डोरें बनी रेशम लरियाँ .....झूला झूल रहे॥

कबहूँ कन्हैया कूं राधे झुलावत
कबहूँ राधे कूं सांवरिया .....झूला झूल रहे॥

कबहूँ दोऊ मिलि झूला झूलत
झूला झुलाय रही ग्वालनिया .....झूला झूल रहे॥

श्री गुरुदेव (विरही) कृपानिधि के बिन
'मधुसूदनदास' को कोऊनईयाँ ...झूला झूल रहे॥





### 220. झूला तो झूले रानी राधिका ###
झूला तो झूले रानी राधिका, और झुलावे..
नंदकुमार.. महीना लाग्यो सावन को।
झूला तो झूले रानी राधिका............

घिर घिर आई घटा काली रे, आज बरसे ...
रस की धार, महीना लाग्यो सावन को।
झूला तो झूले रानी राधिका............

तीज हरियाली सखी आ गई, और छाई.....
कुंजन में मस्त बहार, महीना लाग्यो सावन को।
झूला तो झूले रानी राधिका............

ओढ़ी राधा ने हरी चूनरी, कर आयीं ...
वें सोलह श्रृंगार, महीना लाग्यो सावन को ।
झूला तो झूले रानी राधिका............

रेशम डोर चंदन की पटली, झूला डरयो...
है कदंब की डाल, महीना लाग्यो सावन को।
झूला तो झूले रानी राधिका............

झूले हिंडोला प्रिया लाल जूं,गावे सब ...
मिल राग मल्हार, महीना लाग्यो सावन को।
झूला तो झूले रानी राधिका............

भक्तन संग 'दास मधुसूदन',करत है...
जय जयकार, महीना लाग्यो सावन को
झूला तो झूले रानी राधिका............




### 221. झूलन चलो हिडोलना ###
झूलन चलो हिंडोलना, वृषभानु नंदनी ।
सावन की तीज आई, घनघोर घटा छाई ।
मेघन झरी लगाई, पड़े बूंद मंदनी ॥
सुंदर कदम्ब की डारी, झूला पड़्यो है प्यारी।
देखो कुंवर बिहारी, सब दुख निकन्दनी ॥
पहरो सुरंग सारी, मानो विनय हमारी ।
मुख-चंद्र की उजयारी, मृदु हास नन्दनी ॥
मम मानि सीख लीजे, सुनकर न देर कीजे।
हम तो विलोकि दीजे , अहो गति गयन्द‌नी ॥
शोभा लखो विपिन की, फूली लता द्रुमन की।
सुन अरज रसिक जन की, करौं चरण वन्दनी ॥



### 222. झूला झूलन चली ब्रज नारि ###
झूला झूलन चली ब्रज नारि, बागन झूला परे ॥
नन्दलाला वृषभानु दुलारी, झूलत दोनो कदम्ब की डारि ।
सखी फूलन की छायी बहार, बागन झूला परे ॥
चन्दन पलना रेशम डोरी, झूलत युगल किशोर की जोड़ी।
झुकी जाये कदम्ब की डार, बागन झूला परे ॥
मोर पपीहा पग पग बोलत, कोयल डारन डारन कूकत ।
मंदी मंदी पड़त फुहार, बागन झूला परे ॥
सुगम सुरों में साज हैं बाजत, नूपुर पगन-पगन में बाजत।
सब सखी मिल गावें मल्हार, बागन झूला परे ॥



### 223. किशोरी जब झूलन लागी रे ###
किशोरी जब झूलन लागी रे, बदरिया बरसन लागी रे ।
कदम्ब की डार सौं फूल झरत हैं, मोर पपीहा शोर करत हैं,
कोयलिया कूकन लागी रे ....॥
अंग अंग आभूषण बाजत, सप्त सुरन की तान है लागत,
पायलिया बाजन लागी रे....॥
सखियां गाती गीत सुहाने, यमुना मचले छोड़ मुहाने
कान्हा की बंसी बाजी रे....॥



### 224. झूला झूलेंगे सावन में ###
झूला झूलेंगे सावन मे राधेश्याम, चलो री सखी बरसाने ।
पर्वत ऊपर मंदिर याको, बनो हिंडोला सोने को,
हीरा मोती जड़े या मे, ओर छोर नाय कोने को,
ऐसे झूला में विराजे राधेश्याम । चलो री सखी...
राधे झूले श्याम झुलावे, शोभा बरनी न जाई,
ये जोड़ी प्रिया प्रीतम की, भक्तन के मन भाई,
ऐसी जोड़ी पे मैं जाऊं बलिहार । चलो री सखी...
बैठ बैठ के आंगन में, राग मल्हार सुनावो है,
मीठे स्वर में ऐसे बोलें, कोयल कण्ठ लगावे है,
कैसी छाय रही बरसाने अजब बहार । चलो री सखी
सावन की तीजन पे राधे, सुंदर झलक दिखावे है,
अपने भक्तजनन को राधे, अदभुत दरश करावे है,
सब मिल बोलो राधे की जयजयकार । चलो री सखी



### 225. झूला झूलन की आई बहार ###
झूला झूलन की आई बहार, चलो री सखी कुंजन में ।
कुंजन में सखी वृंदावन में।
पिया प्यारे के संग मे प्यारी, या जोरी पे जाऊं बलिहारी,
गले में बहियां डार, चलो री सखी कुंजन में ।
कोई पायल ठुमक बजावे, सुर भर भर के राग सुनावे,
मंदी पड़त फुहार, चलो सखी कुंजन में ।
शीतल पवन चले सुखदाई, चारों ओर हरियाली छाई,
ठंडी चलत बयार, चलो री सखी कुंजन में ।
झूला कदम्ब की डारी, यापे झूले वृषभानु दुलारी,
सखियां गावे मल्हार, चलो री सखी कुंजन में ।


### 226. झूला झूले कृष्ण मुरारी ###
झूला झूलें कृष्ण मुरारी, संग वृषभानु दुलारी हैं ।॥
छाई घटा घनघोर, बिजली चमकत न्यारी है।
दादुर मोर पपीहा कोयल, बोलत न्यारी है
राधा झूले कृष्ण झुलावे, सखियां बारी-बारी हैं ।
रेशम डोर हिंडोरो घाल्यो, कदम्ब की डारी हैं।
'चंद्रसखी' झूलन छवि ऊपर, जाऊं बलिहारी है।



### 227. आज दोऊ झूलत कुंज मझार ###
आज दोऊ झूलत कुंज मझार।
गौर वर्ण वृषभानु नंदनी, सांवरो नन्द कुमार ॥
सावन मास घटा घिर आई, बूंदन पड़त फुहार।
रेशम डोर रतन जड़ो झूला, कुंज कदम्ब की डार ॥
संग लाल गोपाल बने हैं, प्रिया संग बृजनार।
उमड़ घुमड़ नभ मेघा छाये, दामिनी की दमकार ॥
वरण वरण जहां फूल खिले हैं, शोभा अमित अपार।
(कपिल)विपिन निरख ता छिन की शोभा, बार बार बलिहार ॥




### 228. राधे झूलन पधारो ###
राधे झूलन पधारो, झुक आये बदरा ॥
एसो मान न कीजे, हठ तजिये आली ।
तुम तो परम सयानी हो, वृषभानु की लली ॥
साजो सोलह श्रंगार, डारो नैनन कजरा ।
पहरो पंचरंग साड़ी, ओढो श्याम चदरा ॥
तेरो रसिक प्रीतम, मद जोवत खड़्यो ।
राधे दोऊ कर जोड़ें, तेरे चरण पड़्यो ।
हारी रेशम की डोरी, जाये झूला राधा गोरी ॥



### 229. सावन में पड़ गए झूले ###
सावन के पड़ गये झू‌ले, वृन्दावन छायी बहार ॥
सोने की पट‌ली सोहे, रेशम की डोरी,
मोतियन की लड़ी अपार । सावन...
फूली है इक एक डारी, कहीं बोले कोयल काली,
जैसे गावे गीत मल्हार ॥ सावन...
इक अष्ट सखी है ठाडी, कोई नाचे दे दे ताली,
सब कर रही जयजयकार ॥ सावन...











### 230. गौरांग का है महोत्सव गुलाबी ###
गौरांग का है महोत्सव गुलाबी, है इसकी छटा क्या गुलाबी गुलाबी ।
क्या आने का दिन भी चुना है निराला,
क्या पूनम गुलाबी ओ होली गुलाबी ।
न ठण्डी न गरमी गुलाबी है मौसम,
खिले फूल है सब गुलाबी गुलाबी ।
है गाना गुलाबी बजाना गुलाबी,
है मन भी गुलाबी ओ तन भी गुलाबी
मिला सबको अवसर गुलाबी गुलाबी ।
'बिरही' विरह में पड़ा था जो अब तक..
हुआ प्रेम में है गुलाबी गुलाबी ।
है भक्तों का आना गुलाबी गुलाबी ।



### 231. गौर सुंदर को देखना है तो ###
गौर सुन्दर को देखना है तो, अजमेर में देख ले।
मोहनी मूरत का असर देखना है, अजमेर में देख ले ।
नदिया के अवतारी, ब्रज के विपिन बिहारी
दोनों एक जगह देखना है तो, अजमेर में देख ले।
हो कोई भी भाव मन में, धर के ध्यान उर में,
बहाना कोई करके उनका, अजमेर में देख ले।
गौर राधा बृज सुंदर, बिरही के प्राण है वो,
करते हैं सब पे करुणा, तू इनकी शरण कर ले।
'बिरही' दास पुकारता प्रेम चाहो, अजमेर में देख ले।












### 232.  नरसिंह प्रणाम मंत्र ###
नमस्ते नरसिंहाय प्रहलादाहलाद दायिने ।
हिरण्य कशिपो वक्षः शिला टंक नखालये ॥

इतो नृसिंहः परतो नृसिंहो, यतो यतो यामि ततो नृसिंहः ।
बहिर् नृसिंहो हृदये नृसिंहो, नृसिंहमादिं शरणं प्रपद्ये ॥

तव कर कमल वरे नखम् अद् भुत श्रृंगम्, दलित हिरण्य कशिपु तनु भृंगम् ।

केशव धृत नरहरि रूप, जय जगदीश हरे ॥
नृसिंह जय नृसिंह जय जय नृ‌सिंह, प्रह‌लादेश जय पद्मामुख पद्म भृंग ॥






### 233. प्रभु के आदेश भाई मांगो यही भिक्षा ###
प्रभु के आदेश भाई मांगू यही भिक्षा,
बोलो कृष्ण, भजो कृष्ण, करो कृष्ण शिक्षा ।

हरिनाम बिना भाई गोविन्द नाम बिने,
वृथा मनुष्य जन्म जाय रात्रि दिने ।

अपराध शून्य होय लेहो कृष्ण नाम,
कृष्ण माता, कृष्ण पिता, कृष्ण धन प्राण।

कृष्ण भजो, कृष्ण कहो, लेवो कृष्ण नाम,
जोई जन कृष्ण भजे सोई भाग्यवान ।

कृष्ण को संसार करो छाडि अनाचार,
जीवे दया, कृष्ण नाम सर्व धर्म सार ।

कृष्ण नाम हरि नाम बड़ो ही मधुर,
जो जन कृष्ण भजे सो बड़ो चतुर ।

सुनो सुनो अरे भाई नाम संकीर्तन,
जे नाम श्रवण से होय पाप विमोचन ।

कृष्ण सोई सत्य करें जोई मांगे भृत्य,
भक्त वाञ्छा पूर्ति बिना नाहिं अन्य कृत्य ।

भक्त वाञ्छा पूर्ण करें नन्द के नन्दन,
मथुरा में कंस नाश, लंका में रावण ।

कोटि अश्वमेध सम एक कृष्ण नाम,
जोई कहे सो पाखण्डी दण्डे ताहि यम ।

नाम भजो नाम चिन्तो नाम करो सार,
कृष्ण को अनन्त नाम महिमा अपार ।

शत भार सुवर्ण गो कोटि कन्या दान,
तथापि नाहि सब कृष्ण नाम के समान ।

जोई नाम सोई कृष्ण भजो निष्ठा करि,
नाम के साथ में हैं स्वयं श्री हरि ।

जगत के पिता कृष्ण जो न भजे बाप,
पितृ द्रोही पातकी को जन्म जन्म ताप ।

एक कृष्ण नाम करे सर्व पाप नाश,
प्रेम को कारण भक्ति करत प्रकाश ।

ऐसो कृष्ण नाम यदि लेवे बहु‌बार,
तब यदि प्रेम होय न बहे अश्रुधार।

तब जानो अपराध विशेष प्रचुर,
जासों प्रेम भक्ति रहे सर्वथा ही दूर ।

अतः अपराध छाडि कहो कृष्ण संकीर्तन,
तब अति शीघ्र पावो श्रीकृष्ण चरण।

सुनो सुनो अरे भाई करिये प्रार्थना,
ब्रज में राधा कृष्ण लीला करिये भावना ।

ये सब नाम महिमा जो करें स्मरण,
सिर धार वन्दों सदा तिनके चरण।

राम राघव, राम राघव, 
राम राघव, रक्ष माम्।
कृष्ण केशव, कृष्ण केशव, 
कृष्ण केशव पाहि माम् ।

हरे कृष्ण, हरे कृष्ण, कृष्ण कृष्ण हरे हरे ।
हरे राम, हरे राम, राम राम हरे हरे ॥









### 234. श्री कृष्ण-चैतन्य प्रभु दया करो मोय (प्रार्थना कीर्तन) ###
श्री कृष्ण-चैतन्य प्रभु दया करो मोय, 
तुम सो दयालु प्रभु जगत न होय।

पतित पावन हेतु लियो अवतार,
नहिं कोऊ मो सो पतित जगत मंझार ॥

हा हा प्रभु नित्यानंद प्रेमानंद सुखी, 
कोर कृपा की कीजे मैं अति दुःखी ॥

दया करो सीतापति अद्वैत गुसाई,
तब कृपा होये मिलें गौर निताई ॥

हा हा प्रभु गदाधर प्रेम के सिंधु,
श्रीवास, हरिदास दीन जन बन्धु ।

हा हा स्वरूप सनातन रूप रघुनाथ, 
भट्टयुग, श्री जीव हा प्रभु लोकनाथ ॥

दया करो श्री आचार्य प्रभु श्रीनिवास,
राम-चंद्र संग मांगे 'नरोत्तम‌दास' ॥

दया करो प्रभुपाद श्री दयित दास,
वैष्णव वन को संग मांगे ये 'अधम दास'॥

दया करो गुरुदेव पतित पावन,
सब जन संग मांगे ये 'अधम दास'॥




### 235. वृन्दावन वासी जेते वैष्णवों वैष्णव के गण वंदना ###
वृन्दावन वासी जेते वैष्णवों के गण, 
प्रथम वंदना करूं सबके चरण।

नीलाचल वासी जेते महाप्रभु गण, 
भूमि मह परि वन्दौ सबके चरण।

नवदीप वासी जेते प्रभु जी के भक्त,
सबके चरण वन्दों होय अनुरक्त ।

महाप्रभु भक्त जेते गौड देश स्थिति, 
सबके चरण वन्दौ करके प्रणति ।

जो जो देश वासी होवे गौरांग के गण, 
उद्धव बाहु करके वन्दों सबके चरण ।

भये आगे होवेंगे जो प्रभु जी के दास, 
सबके चरण बन्दों दांत लिये घास ।

ब्रह्मांड तारण की शक्ति धरें गौरजन, 
वेद पुराण गुण गायें प्रतिक्षण।

महाप्रभु जी के गण पतित पावन, 
सोई लोभ से मैं पापी लीन्ही है शरण ।

वन्दना करन की मैं कौन शक्ति धरूं, 
तमो बुद्धि दोष में तो दम्भ मात्र करूं ।

तब भी गूंगे का भाग्य मन का उल्लास, 
क्षमा कर दोष अधम करो निज दास ।

सर्व वांच्छा सिद्धि होवे यम बन्ध छूटे, 
जगत् दुर्लभ सोही प्रेम धन लूंटे।

मन की वासना पूर्ण अतिशीघ्र होवे; 
'देवकीनंदन दास' लोभ से यों कहे।
'देवकीनंदन दास' लोभ से यों कहे।
ये 'अधम' दास लोभ से यों कहे।



### 236. हरि हराये नमः (श्री नाम संकीर्तन)###
हरि हराये नमः कृष्ण यादवाय नमः 
यादवाय माधवाय केशवाय नमः ।

गोपाल गोविंद राम श्री मधुसूदन । 
गिरिधारी गोपीनाथ मदन मोहन ।

श्री चैतन्य नित्यानन्द श्री अद्वैत सीता ।
 हरि गुरु वैष्णव भागवत गीता ।
श्री रूप सनातन भट्ट रघुनाथ । 
श्री जीव गोपाल भट्ट दास रघुनाथ ।

ये छः गोसाई करूं चरण वन्दन । 
जासों होवे विघ्ननाश अभीष्ट पूरन ।
ये छः गोसाई जाके ताको हों मैं दास। 
ता सबन की चरण रेणु मेरो पञ्च ग्रास ।

तिनके चरण सेवी भक्त सँग वास । 
जनम जनम होये एई अभिलाष ।
ये छः गोसाई जब किये ब्रजवास। 
राधाकृष्ण नित्य लीला कियो प्रकाश ।

आनन्द भरे बोले हरि भजो वृन्दावन । 
श्री गुरु वैष्णव पद राखो निजमन ।

श्री गुरु वैष्णव पाद पद्म करि आश। 
नाम संकीर्तन कहें 'नरोत्तमदास'।
नाम संकीर्तन कहे ये 'अधम' दास ॥



### 237. जय राधे जय कृष्ण जय वृन्दावन। (श्री नाम संकीर्तन)###
जय राधे, जय कृष्ण, जय वृन्दावन।
श्री गोविन्द गोपीनाथ मदनमोहन॥

श्यामकुण्ड, राधाकुण्ड, गिरि-गोवर्द्धन।
कालिन्दी यमुना जय जय महावन॥

केशीघाट वन्शीवट द्वादश कानन।
जहाँ सब लीला किए श्रीनन्दनन्दन॥

श्रीनन्द यशोदा जय, जय गोपगण।
श्रीदामादि जय जय धेनुवत्स-गण॥

जय वृषभानु जय कीर्त्तिका सुन्दरी।
जय पौर्णमासी जय आभीर नागरी॥

जय जय गोपेश्वर वृन्दावन माझ।
जय जय कृष्ण सखा वटु द्विजराज॥

जय रामघाट जय रोहिणीनन्दन।
जय जय वृन्दावनवासी सर्व जन॥

जय द्विपत्नी जय नाग कन्या गण।
भक्ति सों पायो जिन गोविन्द चरण॥

श्री रासमण्डल जय, जय राधाश्याम।
जय जय रासलीला सर्व्वमनोरम॥

जय जयोज्ज्वल रस सर्व्वरस सार।
परकीया भावे जहाँ ब्रजेते प्रचार॥

श्री जान्हवापाद पद्म करि के शरण।
दीन "कृष्णदास" कहे नाम-संकीर्त्तन॥
ये 'अधम' दास कहे नाम-संकीर्त्तन॥




### 238. प्रेम धन लायो करि विरह विलाप  ###
प्रेम धन लायो करि करुणा प्रचुर । 
एसे प्रभु कहां गये आचार्य ठाकुर ॥

कहा मेरे स्वरूप रूप कहां सनातन । 
कहां दास रघुनाथ पतित पावन ।

कहां मेरे भट्ट‌युग, कहां कविराज । 
एक ही संग कहां गये गौरा नटराज ।

पाषाण में कूटू माथ अनल(आग) जरि जाऊँ। 
गौरांग गुणों की निधि कहां गये पाऊं ।

उन सब संगी संग कियो जिन विलास । 
तिन संग न पाए रोए 'नरोत्तमदास' ।





### 239. नगर कीर्त्तन के आगमन (नगर भ्रमण करि) पर ###
नगर भ्रमण करि गौर घर आयो । 
गौर घर आयो मेरो निताई घर आयो ॥

तुरत उठी शची माता गोद बिठायो।
गौर बिठायो गोदी निताई बिठायो । 

भुवन मंगल नाम जगत लुटायो ।
ऊंच नीच भेज गौरा मन नहिं लायो । 

पतित अधम जीव सबहीं अपनायो।
दीन हीन भुजभरि कण्ठ लगायो ।

ब्रह्मादि दुर्लभ प्रेम जग जन पायो।
कौन अपराध नाथ 'विरही' भुलायो ।






### 240. कौन विधि पाऊ सेवा मैं दुराचारी वैष्णव लालसा ###
कौन विधि पाऊ सेवा मैं दुराचारी।

अशेष माया में मन मग्न है गयो।
वैष्णवन में लेशमात्र प्रीति नहीं भयो ।

विषय में भूलि अन्ध भयो दिवानिशि ।
गले फांसी देत फिरत माया जो पिशाचि ।

छूटे नहि माया अरु जीति नहिं जाय। 
साधु गुरु कृपा बिना नहिं कोउ उपाय ।

अदोष-दरशी प्रभु पतित उद्धार । 
अब के तो नरोत्तम काह निस्तार ॥






### 241. सपार्षद गौर महिमा पूर्ण ###
श्री कृष्ण चैतन्य प्रभु नित्यानन्द । 
श्री अद्वैत गदाधर श्रीवासादि गौर भक्त वृन्द ॥
श्री चैतन्य नित्यानन्द अवतार महावदान्य, 
अवतार अवतारी प्रेमदाता गौर हरी ॥

स्वयं भगवान कृष्ण भागवत गाई। 
सेई प्रभु अवतीर्ण चैतन्य गोसाई ॥
श्री चैतन्य नित्यानन्द श्री अद्वैत चन्द्र । 
गदाधर श्रीवासादि, गौर भक्त वृन्द ॥

एई पंचतत्व रूप श्री कृष्ण चैतन्य । 
कृष्ण नाम प्रेम दिये, विश्व किये धन्य ॥
यशोदा नन्दन शचीसुत गौर चन्द्र । 
रोहिणी नन्दन बलराम नित्यानन्द ॥

महाविष्णु अवतार श्री अद्वैत चन्द्रः । 
गदाधर श्रीवासादि गौर भक्त वृन्द ॥
स्वरूप रूप सनातन राय रामानन्द । 
खण्डबासी नरहरि मुरारी मुकुन्द ॥

पंच पुत्र संगे नाचे राय भवानन्द । 
जिन पुत्र संग नाचे सेन शिवानन्द ॥
द्वादश गोपाल और चौसठ महान्त । 
सब मिली देवो गौर चरणारविन्द ॥





### 242. अहं हरे तव पादैक मूल भगवान के श्री चरणों में प्रार्थना ###
अहं हरे तव पादैक मूल - दासानुदासो भवितास्मि भूयः ।
मनः स्मरेतासुपतेर्गुणांस्ते, गृणीत वाक कर्म करोतु कायः ॥ 1 ॥

न नाकपृष्ठं न च पारमेष्ठ्यं, न सार्वभौम न रसाधिपत्यम् ।
न योग सिद्धीर् पुनर्भवं वा, समञ्जस त्वा विरहय्य काङ्क्षे ॥ 2 ॥

अजात पक्षा इव मातरं खगाः, स्तन्यं यथा वत्सतराः क्षुधार्ताः।
प्रियं प्रियेव व्युषितं विषण्णा, मनो अरविन्दाक्ष दिदृक्षते त्वाम् ॥ 3 ॥

ममोत्तमश्लोक जनेषु सख्यं, संसार चक्रे भ्रमतः स्वकर्मभिः ।
त्वन्माययाऽत्मात्मजदार गेहे - ष्वासक्त चित्तस्य न नाथ भूयात् ॥ 4 ॥

#हिंदी अर्थ#
#1#
(हे प्रभु । मैं एकान्त भाव से आपके श्री चरण कम‌लाश्रित,
भक्तों की सेवा करने का सुअवसर, आने वाले जन्मों में भी प्राप्त कर सकूं,
मेरा मन आपके मंगलमय गुणों का स्मरण करता रहे, वाणी आपका ही नाम गान करे,
तथा शरीर आपकी सेवा मे निमग्न रहे, ऐसी कृपाः मुझ पर कीजिये ।)
#2#
(हे भगवान ! मैं आपको छोड़‌कर स्वर्ग सुख (इंद्रका पद), ब्रह्मलोक,
भू मण्डल का साम्राज्य, रसातल का आधिपत्य, योग की सिद्धियां,
यहां तक कि मोक्ष सुख को भी नहीं चाहता।
केवल आपके विरह में आपको सदैव स्मरण करता रहूं,
यही एकमात्र कामना करता हूं)
#3#
(बिना पंख निकले पक्षियों के बच्चे जिस प्रकार अपनी मां की बाट जोहते रहते है,
भूख से व्याकुल बछड़े अपनी मां का दूध पीने के लिये जैसे लालायित रहते हैं,
और परदेश गये प्रियतम पति के लिये उसके विरह में पतिव्रता नारी मिलने को व्याकुल रहती है,
वैसे ही हे कमलनयन प्रभो, मेरा मन आपके दर्शनों के लिये व्याकुल रहे।)
#4#
(मुझे अपने कुकर्मों के फल से भले ही संसार मे बार-बार जन्म-मृत्यु के चक्कर में भटकना पड़े,
इसकी चिन्ता नहीं, परन्तु जहां-जहां भी जिस-जिस योनि में जन्म हो,
वहां-वहां मुझे आपके प्रेमी भक्तों से मित्रता व उनका संग मिलता रहे।
हे नाथ! जिन लोगों का मन आपकी माया से शरीर घर-द्वार और स्त्री,
पुत्रादि विषय सुखों में मोहित है, उनका संग व उनसे किसी प्रकार का संबंध,
मेरा कभी नहीं होवे ।)





### 243. बालकृष्ण जी की आरती ###
आरती बाल कृष्ण की कीजै, अपनो जनम सफल करि लीजै।
श्री यशोदा को परम दुलारो, बाबा की अंखियन को तारो।
गोपियन को प्राणों से प्यारो, इन पर प्राण न्यौछावर कीजे ॥
बलदाऊ को छोटो भैया, कनुआ कह कर बोलत मैया ।
परम मुदित मन लेत बलैया, अपनो सर्वस्व इन‌को दीजै ॥
श्री राधावर सुघर कन्हैया, बृजजन को नवनीत खवैया ।
देखत ही मन नयन चुरैया, यह छवि नैनन में भर लीजै ॥
तोतली बोलन मधुर सुहावे, सखन मध्य खेलत सुख पावै ।
सोई सुकृति जो इनको ध्यावै, अब इनको अपनो कर लीजै ॥





### 244. अच्युतं केशवं ###
अच्युतं केशवं रामनारायणम्, कृष्ण दामोदरं वासुदेवं हरि ।
श्री धरं माधवं गोपिका वल्लभं, जानकी नायक रामचन्द्रम् भजे ॥


### 245. (विरही) संतन के संग लाग रे###
संतन के संग लाग रे, तेरी बिगड़ी बनेगी॥
ध्रुव की बन गई, प्रहलाद की बन गई। 
गाणिका के खुल गये भाग रे॥

भालून की बन गई, वानरन की बन गई। 
हनुमन के खुल गये भाग रे॥

तुलसी की बन गई, सुरा की बन गई। 
शबरी के खुल गये भाग रे॥

द्रौपदी की बन गई, सुदामा की बन गई। 
'बिरही' के खुल गये भाग रे॥




### 246. नाम संकीर्तन (विविध मंत्र) ###
श्री कृष्ण गोविन्द हरे मुरारी, हे नाथ नारायण वासुदेव ।

जय जय राधा रमण गिरधारी - गिरधारी श्याम बनवारी ।

गिरधारी नंदलाल - मेरो मदन गोपाल ।

गोविंद मेरो है, गोपाल मेरो है। श्री बांके बिहारी नंदलाल मेरो है।

गोविंद जय जय गोपाल जय जय, राधा रमण हरि गोविंद जय जय।

राधे रानी की जय, महारानी की जय, बोलो बरसाने वाली की जय जय जय।

गोविंद गोविंद गोविंद गोविंद, गोविंद गोविंद गोपाला ।

मन भूल मत जइ‌यो, राधेरानी के चरण ।

श्री राधे गोविंद, भज मना श्रीराधे। श्रीराधे-श्याम राधे ॥

राधे राधे गोविंद जय जय । गोविंद जय जय गोपाल जय जय ।

श्री राधा रसिक बिहारी, जय रसिक बिहारी ।

राधे राधे गोविंद गोपाल राधे ।

गोविंद हरे गोपाल हरे, भज ले प्रभु दीनद‌याल हरे ।

राम राधव राम राघव, राम राघव रक्ष माम् । कृष्ण केशव कृष्ण केशव कृष्ण केशव पाहिमाम ।

गोविंदा गोपाला भज मुरली मनोहर नंदलाला ।

जय गोविंद गोविंद गोपाला। भज मुरली मनोहर नंद‌लाला ।

जय जय श्यामा जय जय श्याम, जय जय श्री वृंदावन धाम ।

हे गोपाल राधा कृष्ण गोविंद गोविंद ।

हमारो धन गौरा, श्री गोरा, श्री गौरा ।

मुरलीधरा-मन मोहना। हे राधा बल्लभ-हे राधा माधव ।

मेरी कृपामयी, मेरी दयामयी, करुणामयी श्यामा ।

गिरिराज धरण मैं तेरी शरण।

राधे गोविंद भजो राधे गोविंदा, राधे राधे राधे राधे-राधे गोविंदा । राधे गोविंद भजो वृंदावन चंद्रा, वृंदावन चंद्र भजो राधे गोविंदा ।

गोपाल मुरलिया वाले, नंदलाल मुरलिया वाले । श्री राधा बल्लभ नीलमणि, गोपाल मुरलिया वाले ।

गोपाल सांवरिया मेरे नंदलाल सांवरिया मेरे। मेरा कोई नहीं बिन तेरे, गोपाल सांवरिया मेरे।

जय जय राधारमण हरि बोल।

राधे गोविंद राधे गोविंद। राधे गोविंद राधे ॥

राधारमण गिरिधारी, नंदलाल मेरो प्यारो मोहन । राधा कुंज बिहारी, नंदलाल मेरो प्यारो मोहन ।








### 247. ब्रज के तुम गोपाल हो ###
बृज के तुम गोपाल हो, नदिया के सुंदर गौर।
भक्तन के उर माल हो, रसिकन के सिरमौर ॥
वृन्दावन को मधुर रस, जिन्ह कीन्हो प्रचार ।
बांकी झांकी मन बसो, सुंदर शचि कुमार ॥
गो अक्षरः गोविन्द तें, राधा से लियो 'दा' ।
दोऊ मिली जब एक भये, नाम पड़्‌यो गौदा (गौरा) ॥
छल छल बरसे प्रेम जल, भीजें नयन विशाल ।
मोहि तनिक रस दे करो, धन्य शचि के लाल ।॥
शचि दुलारे प्राण प्रिय, अति दीन मोहि जान ।
गुण गुण गावत मत्त फिरु, देहु एहि वरदान ।
गौरा हरि को नाम मुख, जो जन भूल न जाय ।
सो बड़‌भागि धरूँ सिर, 'बिरही' तिन पद धूल ॥
चंचलता परित्याग कर, करत कीर्तन गान।
सो चैतन्य महाप्रभु, रहें सदा हिए आन ॥
फागुन पूनो शुभ दिवस, प्रगटे नदिया धाम ।
अपनो नाम ओ प्रेम सह, अपने श्री बृजधाम ॥
बड़ी कृपा सद‌यालुता, ले जन कण्ठ लगाय ।
रे मन श्री चैतन्य सम, प्रभु और नहिं पाय ॥
भाव मय औ रस मय, करुणा के आगार ।
जय शचीनन्दन गौर हरि, विष्णु प्रिया आधार ॥



### 248. ब्रजधूलि ही प्राणों से प्यारी लगे ###
ब्रजधूलि ही प्राणों से प्यारी लगे, ब्रजमण्डल माहें बसाये रहो ।
रसिकों के सुसंग में मस्त रहूं, जग जाल से नाथ छुड़ाये रहो ॥
नित प्यारे की झांकी निहारा करें, छवि छाक सो प्यारे छकाये रहो ।
मेरे विनोद बिहारी यही विनती, मेरे नैनो से नैना मिलाये रहो ॥




### 249. दोहे-1(जय जय श्री राधारमण) ###
जय जय श्री राधारमण, जय जय नवल किशोर ।
जय गोपी चितचोर, प्रभु, जय जय माखन चोर ॥

बरसाने की राधिका, नन्दगांव के श्याम।
तिनके चरणन में करूं, कोटि कोटि प्रणाम "

मन मोहन मन मोहना, मन मोहन मन माहिं ।
या मोहन ते सोहना, तीन लोक में नाहि ॥

चलो सखि तहां चलिये, जहां बसे बृजराज ।
गो रस बेचत हरि मिलें, एक पंथ दो काज ॥

श्री राधा राधा जो रटें, ते न पड़े भव फंद।
तिनको हृदय राखि हैं, श्री बृज गोकुलचंद ॥


राधा राधा रटत ही, भव बाधा मिट जाये।
कोटि जनम की आपदा, श्री राधा नाम तें जाये ॥
कृष्ण नाम सो जप नहीं, कृष्ण नाम सो दान ।
कृष्ण नाम सो यज्ञ नहीं, कृष्ण नाम सो ध्यान ॥

सब द्वारन को छांड़ि के, गयी तिहारे द्वार।
वृषभानु की लाड़िली, मेरी ओर निहार ॥

राधा राधा नाम को, सपनेहूँ जो लेत ।
ताहि मोहन साँवरो, झट अपनो कर लेत ॥

नाम जपत कुष्ठी भला, चुई चुई पड़े जो चाम ।
कंचन देह किस काम की, जा मुख नाहिं राम ॥

बहुत गई थोड़ी रही, रे मन अब तो चेत ।
काल चिरैया चुग रही, आयु रूपी खेत ॥

एक दिन ऐसा आयेगा, यम पकड़ेगें बांह।
उनसे भी कह दीजियो, हमको फुरसत नाहि ॥

तुलसी पिछले पाप ते, हरि चर्चा न सुहाय ।
जैसे ज्वर के ताप तें, भूख विदा हो जाय ॥

नारायण अब भजन में, तू जिन देर लगाय।
न जाने इस देर में, श्वांस रहे या जाय ॥

धन यौवन जायेंगे, जा विधि उडत कपूर ।
'नारायण' गोपाल भज, क्यों चाटे जग धूल ॥

दो बातन को भूल मत, जो चाहत कल्याण ।
'नारायण' इक मौत को, दूजे श्री भगवान ॥

रात गंवायी सोय के, दिवस गंवायो खाय।
हीरा जनम अनमोल सा, कौड़ी बदले जाय ॥

कबीरा सब जग निर्धना, धनवंता नहीं कोय।
धनवंता सोई जानिये, जाके राम नाम धन होय ॥

धनि वृन्दावन धाम है, धनि वृन्दावन नाम ।
धनि वृन्दावन रसिक जन, सुमरै राधेश्याम ॥

बस वृन्दावन धाम में जो चाहत विश्राम ।
कालिन्दी जल पान कर, रट मुख राधे श्याम ॥

मुक्ति कहे गोपाल सूं, मेरी मुक्ति बताय ।
ब्रज रज उड मस्तक लगे, मुक्ति मुक्त हो जाय ॥




### 250. दोहे-2 (कछु और विचारत है नर) ###
कछु और विचारत है नर, तेरो विचार धरो ही रहेगा।
कोटि उपाय करें धन के हित, भाग्य लिखो जितनो ही मिलेगो ॥
भोर कि सांझ घरी पल मांझ, काल अचानक आई गहेगो ।
राम भज्यो न कियो कछु सुकृत, सुंदर यों पछिताई मरैगो ॥


ज्ञान घटे खल संगत से अरु, रोष घटे मन के समझाये ।
पाप घटे कछु पुण्य करें अरु, रोग घटे कुछ औषधि खाये ॥
प्रीति घटे नित मांगन से अरु, नीर घटे ऋतु ग्रीष्म के आये।
नारि प्रसंगति जोर घटे अरु, यम त्रास घटे हरि के गुण गाये ॥


श्याम सुंदर अब हम आशिक तुम्हारे बन गये ।
हम तुम्हारे बन गये और तुम हमारे बन गये ।
जब ये दिल दुनिया का था दुश्मन हजार बन गये ।
जब ये दिल तुमको दिया, हर दिल के प्यारे बन गये ।


बृज की एक रेणुका पे, चिंतामणि वारि डारों,
विश्व सेवा कुंज की बहार पे।
लतन के पतन पे कोटि कल्प वारि डारों,
रंभादि को वारि डारों गोपियन के द्वार पे ॥
बृज की पनिहारिन पे रति सति वारि डारों,
मुक्तियन को वारि डारों कालिन्दी की धार पे ।
कहत 'अभयराम' इक राधा को जानत हूं,
सब देवन को वारि डारों नंद के कुमार पे ॥


प्रेम सरोवर छोड़कर भटके क्यूं चित्त की-चाइन मे ।
जहां गेंदा गुलाब अनेक खिले, बैठे क्यूं करील की छाइन में ॥
प्रेमी कहें प्रेम को पंथ यही, रहिबो कर सुधे सुभाइन मे ।
'बिरही' ऐन तोय मिले विश्राम यहीं, वृषभान किशोरी के पाइन मे ॥

 
तजि माखन खाते रहे तुमको, मृद मोहन के अनुकूल है।
तुझे पाकर मुक्ति की मुक्ति हुई, शुभ कर्मलता फल फूल है ॥
भव व्याधि से पीड़ित प्राणियों को, हरे कृष्ण 'सजीवन मूल है।
प्रभु के पद पंकज से लिपटी, बड़ी भाग्यवती ब्रज धूल है ॥


राधानाम महाधन मेरो, नही और सम्पदा मोहे कमाना ।
छाडि अटारी अटा जग के, हमको कुटिया बृज माही बनाना ॥
संगति साधु वृन्दावनवास, और सैवे सदा यमुना महारानी ।
अब औरन की परवाह नहीं, अपनी ठकुरानी श्री राधिका रानी ॥


न तो इज्जत न शोहरत बड़ी चीज है, न दौलत हुकूमत बड़ी चीज है।
गर जहां में कोई चीज ही है बड़ी, गुरुचरणों की भक्ति बड़ी चीज है ॥
लाख पढ़ लो किताबें नहीं कुछ असर, हो न जब तक कि गुरु की वो करूणा ।
पास बैठो तो आती है यादे हरि, एसे सद‌गुरु की सेवा बड़ी चीज है ॥


बरफी सी ब्रजनारि बनी, गुजिया से गीत गूंजा से ।
पेड़ा से प्यारे बने बल्देवजी, रसखीर सी रोहिणी रूप बनी ॥
नन्द महीप बने नमकीन, गोकुल गोप सब गरम जलेबी ।
जायो यशोदा जलेबी रानी ने, रबड़ी सी रात मे लड्‌डुआ कन्हाई ॥


क्षण भंगुर जीवन की कलिका, कल प्रात को जाने खिली न खिली ।
मलयाचल शीतल मंद सुगंध, समीर भी जाने चली न चली ॥
कलिकाल कुठार लिये फिरता, तन नम्र पे चोट झिली न झिली ।
रट ले हरिनाम अरी रसना, अंत समय तूं हिली न हिली ॥


चारों हि वेद पुराण अठारहों, चौंसठ तंत्र के मंत्र विचारे ।
तीन सौ साठ महाव्रत संयम, मंगल यज्ञ पुरी पुर सारे ॥
योग नियोग प्रयोग उपासन, में हरिदत्त सभी निरधारे ।
तीनों हि लोकन के सगरे फल, मैं हरिनाम के ऊपर वारे ॥





`,gp=`


### 251. तेरा अवतार न होता ###
तेरा अवतार न होता, जुलम सब भर गये होते ।
न तुम आते जो ये प्यारे, भगत सारे किधर होते ॥
तेरी इक एक अदा की बात पे, मस्ती में झूमे सब ।
न देते तुम दरश दिलवर, तेरे चर्चे किधर होते ॥
हमारा भी वही होता जो दुष्टों का हुआ अब तक ।
इधर पड़ते भटकते और, चौरासी उधर होते ॥
अरे ओ बंशी बजैया तेरी बंशी के हो सदके ।
तेरा सेनामन होता तो 'बिरही' मर गये होते ॥







### 252. तात मिले पुनि मात मिले ###
तात मिले पुनि मात मिले, सुत भ्रात मिले जुबती सुखदाई ।
राज मिले गज बाजि मिले, सब साज मिले मनवांछित पाई ॥
लोक मिले सुरलोक मिले, विधि लोक मिले बैकुण्ठ जाई।
सुन्दर और मिले सबही सुख, सन्त समागम दुर्लभ भाई ॥




### 253. जो गिरि रूचें तो बसो ###
जो गिरि रूचें तो बसो गोवर्द्धन, गांव रूचें तो बसो नन्द‌गांव।
नगर रूचें तो चलो श्रीमधुपुरी, शोभा सागर अति अभिराम ॥
सरिता रूचें तो बसो यमुनातट, सकल मनोरथ पूरण काम ।
नन्द दास कानन जो रूचै तो, बसो व्रज भूमि वृन्दावन धाम ॥




### 254. वृन्दावन धाम को वास भलो ###
वृन्दावनधाम को वास भलो, जहां पास बहें यमुना पटरानी।
जो जन नहाय के ध्यान करें, बैकुन्ठ मिले तिनको राजधानी ।
चार वेद बखान करें, अरु ध्यान धरें मुनिवर विज्ञानी ।
यमुना यम दूतन टारत है, भव तारत हैं श्री राधिका रानी ॥

### 255. हे वृषभानु सुते ललिते ###
हे वृषभानु सुते ललिते,
मैं कौन कियो अपराध तिहारो ।

काढ दियो ब्रज मण्डल ते,
अब हूं कछु कोप रह्यो अतिभारो ॥

देहूं सदा ब्रज को वसिवो,
 वह निकुंज कुटी यमुनाजल प्यारो ।

आपनों जानि दया की निधान,
भई सो भई अब वेग संवारो ॥

### 256. अङ्गः सुधङ्ग में रोम तरङ्गः ###
अङ्गः सुधङ्ग में रोम तरङ्गः,
 कदम्ब प्रसून को नून बनावें ।

दोनो भुजान उठान सो प्रेम,
प्रिया प्रिय रूप अनन्य जतावें ॥

हे हरि माधव कृष्ण पुकार,
कहां हो हे नन्द कुमार सुनावें ।

'श्यामा' के भाव भरे नवनृत्यत,
गौर किशोर को मोर प्रणामैं ॥

### 257. बलि जाऊ सदा इन नैनन पै ###
बलि जाऊ सदा इन नैनन पै,
बलिहार छटा पर होता रहूं ।

कभी भूले न याद तुम्हारी प्रभु,
चाहे जाग्रत स्वप्न या सोता रहूं ॥



### 258. श्री कृष्ण ही कृष्ण पुकारा करूं ###
श्री कृष्ण ही कृष्ण पुकारा करूं,
आंसू से मुख को धोता रहूं ।

ब्रजराज तुम्हारे वियोग में बस,
दिनरात सदा मैं रोता रहूं ॥



### 259. भव सिंधु अपार ###
भव सिंधु अपार सुपार तरनकी,
मन में जो अभिलाष बड़ी है ।

हरि संकीर्तन नाम सुधारस,
पीवन की जो चाह खरी है ॥

'प्रेम' सुधा सागर लहरी मे,
मधुर किलोल चहो जो करी है।

शरण गहो चैतन्य शरण की,
मुख बोलो गौर हरी है॥






### 260. आंख पे तनेगा जाला ###
आंख पे तनेगा जाला, नाक से बहेगा नाला,
लाठी से पड़े‌गा पाला, ज़रा जिन्दगानी में ।

खड़े-खड़े वस्त्र में करोगे, मल मूत्र त्याग,
पड़े पड़े थुकते रहोगे ,पीकदानी में ॥

भक्ति क्या करोगे, जब शक्ति न रहेगी तब,
राम राम बोलना , तुम्हारी बंद वानी में।

अतः योग से वियोग, अरु भोग से विराग कर,
करलो भजन भगवान का, जवानी रेत रे ॥











### 261. एक बार अयोध्या में ###
एक बार अयोध्या में, दो बार द्वारिका में,
तीन बार त्रिवेणी जाय के नहाओगे।

चार बार चित्रकूट, नौ बार नासिक में,
बार बार बद्रीनाथ, जाके लौट आओगे ॥

कोटिबार काशी, केदारनाथ रामेश्वर,
जगन्नाथ आदि, जहां जहां जाओगे।

होते प्रत्याक्ष यहां दर्शन श्याम सुन्दर के,
वृंदावन सा आनंद, कहीं और नहीं पाओगे ॥
संकीर्तन सा आनंद, कहीं और नहीं पाओगे ॥





### 262. बाज है बजि रसखानि ###
बाज है बजि रसखानि बजी,
सुनके अब गोप कुमारन जी है।

न जी हैं कदाचित कामिनी काऊ,
जो कान परी वह तान अजी है॥

अजि है बचाव को कौन उपाय,
तियान पे मैन ने सेज सजी है।

सजी है मेरो कहा बस है,
जब बैरिन बांसुरी फेरि बजी है॥





### 263. वह मोद न मुक्ति के मंदिर में ###
वह मोद न मुक्ति के मंदिर में,
जो प्रमोद भरा बृजधाम में है।

इतनी छवि राशि अनंत कहां,
जितनी छवि सुंदर श्याम में है।

शशि में न सरोज सुधारस में,
न ललाम लता अभिराम में है।

इतना सुख और कहीं भी नहीं,
जितना सुख कृष्ण के नाम में है॥





### 264. दीन कहें धनवान सुखी ###
दीन कहें धनवान सुखी,
धनवान कहें सुख राजा को भारी ।

राजा कहें महाराजा सुखी,
महाराजा कहें सुख इंद्र को भारी ॥

इन्द्र कहें सुख चतुरानन को,
ब्रह्मा कहें सुख विष्णु को भारी ।

तुलसीदास विचार कहें,
हरि भजन बिना सब जीव दुखारी ॥

### 265. आवो सुंदर गौर तुम्हारे कीर्तन में###
आवो सुंदर गौर तुम्हारे कीर्तन में। 
गावो भाव विभोर तुम्हारे कीर्तन में ॥

कीर्तन तो है नाथ तुम्हारा, 
लागे तुमको अतिशय प्यारा, 
सेवक करें कर जोर। तुम्हारे कीर्तन में...

दीन पतित पापी अपनावो, 
नीच यवन भी कंठ लगाओ, 
हम भी अधम सिरमौर।तुम्हारे कीर्तन में...

कलियुग पावन नाम तुम्हारा, 
दिया है पशुओं को भी सहारा, 
'विरही' चित्त के चोर।तुम्हारे कीर्तन में...





### 266. वृंदावन प्यारो वृंदावन, श्यामा हृदय कमल सों प्रगट्यो ###
#वृन्दावन के सप्त देवालय#
श्यामा हृदय कमल सों प्रगट्यो श्याम हृदय कूं भाय ।
वृंदावन प्यारो वृंदावन, वृंदावन मेरो वृंदावन ॥

#1 श्रीराधागोविन्द देव जी मंदिर#
सब सुख सागर रूप उजागर, यह वृन्दावन धाम ।
रूप गोस्वामी प्रकट कियो जहाँ, गोविन्द रूप निधान ॥ वृंदावन प्यारो...

#2 श्रीराधामदन मोहनजी मंदिर#
बिहरत निसदिन कुंज गलिन में, ब्रजजन मन सुख धाम ।
मदनमोहन को रूप निरखि कै, सनातन ललित ललाम ॥ वृंदावन प्यारो...

#3 श्रीराधागोपीनाथ जी मंदिर#
गोपी संग जाहवा राधा, प्यारो गोपीनाथ ।
मधुपण्डित जिन कण्ठ लगायो, है रही जै जै कार ॥ वृंदावन प्यारो...

#4 श्रीराधारमणलाल जी मंदिर#
गोपाल भट्ट की हृदय वेदना, प्रगट्यो शालिग्राम ।
रूप सुधा की खान हमारो, श्री राधारमण जू लाल ॥ वृंदावन प्यारो...

#5 श्रीराधादामोदर जी मंदिर#
आतुर हैं श्री जीव उपास्यौ, दामोदर सुखधाम ।
परिकम्मा कर सब सुख पावैं, श्री गिरिराज महाराज ॥ वृंदावन प्यारो...

#6 श्रीराधाश्यामसुन्दर जी मंदिर#
निधुवन में श्यामानंद पायौ, घुंघरू प्रिया अभिराम ।
श्यामसुन्दर की सेवा में नित, विद्याभूषण प्राण ॥ वृंदावन प्यारो...

#7 श्रीराधाविनोद गोकुलानंद जी मंदिर#
लोकनाथ ने लाड़ लड़ायौ, राधाविनोद प्रिय संग ।
विश्वनाथ ने प्रकट किये श्री, ठाकुर गोकुलानन्द ॥ वृंदावन प्यारो...

गौर निताई कृपा कोर सों, प्रगट्यौ श्री ब्रजधाम ।
दुर्लभ ब्रजरस आनन्द दोनों, मंजरी भाव प्रधान ॥ वृंदावन प्यारो..

#वृन्दावन की तीन निधि#
#1 श्री राधावल्लभ जी का मंदिर#
आतुर हैं हरिवंश पुकारो, श्री राधा राधा नाम 
सघन कुंज यमुना तट आयो, श्री राधावल्लभ लाल ॥ वृंदावन प्यारो..

#2 श्री युगल किशोर जी का मंदिर#
युगल किशोर कु लाड लडायो, नवल कुंज हिय माए 
कुंज निकुंजन कि रज धारे, व्यास युगल यश गाए ॥ वृंदावन प्यारो..

#3 श्री बांके बिहारी जी का मंदिर#
भुवन चतुर्दश की सुंदरता, निधीवन करत बिहार 
श्यामा प्यारी कुंज (बांके बिहारी, और जय जय श्री हरिदास)॥ वृंदावन प्यारो..




### 267. सावन मास की तीज घटा नभ  ###
सावन मास की तीज घटा नभ,
मंद सुगंध समीर चली है ॥

यमुना कूल कदम्ब सघन घन,
तान मुरलिया की लगत भली है ॥

झूलत झूला कुंज मंझार,
कन्हैया के संग वृषभान लली है ॥

श्री गुरुदेव दिखावें झांकी,
'मधुसूदन दास' पे कृपा भली है ॥




### 268. ढूंढते हो कहां है कन्हैया, वे तो यमुना किनारे मिलेंगे ###
ढूंढते हो कहां है कन्हैया,
वे तो यमुना किनारे मिलेंगे,
या कदम डाल के नीचे बैठे,
अपनी बंसी बजाते मिलेंगे ॥1॥
#2#

उनको ढूंढो कुरुक्षेत्र में जा,
साथ अर्जुन खड़े होंगे रणमें,
रोककर रथ धनंजय का मोहन,
ज्ञान गीता सुनाते मिलेंगे॥
#3#

द्रौपदी ने या होगा बुलाया,
चीर खींचता होगा दुशासन,
फिरतो निश्चय ही कौरव सभा में,
श्याम साड़ी बढ़ाते मिलेंगे॥
#4#

या तो बैठे वो पांडव शिविर में,
मंत्रणा कर रहे होंगे कोई,
भीष्म या द्रोण कैसे मरेंगे,
भेद उनको बताते मिलेंगे॥
#5#

नृप सुयोधन ने या होगा बुलाया,
भोग छप्पन खिलाने महल में,
फिर तो निश्चय ही घर में विदुर के,
प्रेम वश छिलके खाते मिलेंगे॥
#6#

जब राणा ने प्याला जहर का,
प्राण हरने को भेजा महल में,
फिरतो मीरा के गिरधर गोपाला,
विष को अमृत बनाते मिलेंगे॥
#7#

त्रास हिरणाकुश की खत्म करने,
वाणी प्रहलाद की सत्य करने,
रूप नरसिंह का धार कर वे,
खंभ में से निकलते मिलेंगे॥
#8#

"दास मधुसूदन" की अब है बारी,
भक्ति मांगू मैं मोहन तुम्हारी,
भेज कर संत विरही गुरु को,
श्याम कृपा कराते मिलेंगे ॥




### 269. सखी झूल रहे हैं झूला घनश्याम कदम की छैयां ###
सखी झूल रहे हैं झूला घनश्याम कदम की छैयां

काहे का बनाया झूला काहे की लगाई डोरी
रेशम का बनाया झूला पत्तों की लगाई डोरी
 जैसे चंदा और चकोरी सव ब्रज वारे सब झुला....

देवो ने पुष्प लगाए इंद्रासन देक  लुभाते ब्रह्मा जी
 आए विष्णु भी आए शिव शंकर जी देखे झूला....

सखी सांवरे है सांवरिया राधा है गोरी गोरी, मैं छबी कहां तक वणनू जैसे राधा कृष्ण की जोड़ी ,झूला झूले सुध बुध भूले एक ऐसा अनोखा झूला ये केसा अनोखा झूला...

दासी के तरसे नैना दर्शान बिन चैन पड़े ना प्रभु
 हमको अपना लेना कुछ दया दृष्टि कर देना प्रभु
  तुमरे भरोसे आस लगी है हम भी देखें झूला....




### 270. पंचतत्व महामंत्र ###
श्री कृष्ण चैतन्य प्रभु नित्यानन्द । 
श्री अद्वैत गदाधर श्रीवासादि गौर भक्त वृन्द ॥

#1#
प्रभु नित्यानंद मेरे ,गुरु नित्यानंद। 
पतित पावन जय ,गौर भक्त वृन्द ॥

#2#
गौरा भक्त वृन्द मेरे, प्रभु नित्यानंद । 
पतित पावन जय ,गौर भक्त वृन्द ॥

#केवल संध्या के लिए#
श्याम सुन्दर मदन मोहन, श्रीवृन्दावन चंद्र।
जय (भजो) राधे गोविन्द जय (भजो) श्री राधे गोविन्द ॥

#महामंत्र#

हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे
हरे राम हरे राम राम राम हरे हरे




### 271. महामंत्र हरे कृष्णा ###
हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे
हरे राम हरे राम राम राम हरे हरे








### 272. दयामय तेरे दर को छोड़कर किस दर जाऊँ में ###
दयामय तेरे दर को छोड़कर किस दर जाऊँ में । 
सुनता मेरी कौन है किसे सुनाऊँ में ॥ 

जब से याद भुलाई तेरी लाखों कष्ट उठाये हैं । 
न जाने इस जीवन अन्दर कितने पाप कमाये हैं । 
हूँ शरमिन्दा आप से क्या बतलाऊँ मैं । 
दयामय तेरे दर को छोड़कर किस दर जाऊँ में ।

मेरे पास कर्म ही तुमसे प्रीति न करने देते हैं । 
जब चाहूँ मैं मिलूँ आपसे रोक मुझे लेते हैं । 
कैसे स्वामी आपके दर्शन पाऊँ मैं । 
दयामय तेरे दर को छोड़कर किस दर जाऊँ में ।

जो बीती सो बीती स्वामी बाकी उमर सम्हालूँ मैं । 
चरणों में जो बैठे आपके गीत प्रीत के गाऊँ मैं । 
कैसे स्वामी आपके दर्शन पाऊँ मैं । 
दयामय तेरे दर को छोड़कर किस दर जाऊँ में ।

तुम हो नाथ बड़ों के दाता तुम से सब वर पाते हैं । 
ऋषि मुनि और भोगी सारे तुम्हारे ही गुण गाते हैं । 
छींटा देदो ज्ञान का होश में आऊँ मैं । 
दयामय तेरे दर को छोड़कर किस दर जाऊँ में ।

मेरे प्यारे मदन मोहन जी कब दर्शन दिखलाओगे । 
कथा तुम्हारी श्याम हमारे कब हमको सुनबाओगे । 
कीर्तन भक्ति ज्ञान का लाभ उठाऊँ मैं । 
दयामय तेरे दर को छोड़कर किस दर जाऊँ में ।




### 273. गोविन्द दामोदर माधवेति हे कृष्ण हे यादव हे सखेति ###
गोविन्द मेरी यह प्रार्थना है भूलूं न में नाम कभी भी तुम्हारा, 
निष्काम होके मैं दिन-रात गाऊँ, गोविन्द दामोदर माधवेति ।
गोविन्द दामोदर माधवेति-हे कृष्ण हे यादव हे सखेति ॥

माता यशोदा हरि को जगावे, जागो उठो मोहन नैन खोलो। 
द्वारे खड़े गोप बुला रहे हैं, गोविन्द दामोदर माधवेति । 
गोविन्द दामोदर माधवेति हे कृष्ण हे यादव हे सखेति ॥

नारी, धराधाम, सुबन्धु प्यारे, सन्मित्र, सद्बान्धव, द्रव्य सारे। 
कोई न साथी, हरि को पुकारो, गोविन्द दामोदर माधवेति । 
गोविन्द दामोदर माधवेति - हे कृष्ण हे यादव हे सखेति ॥

नाता भला क्या जग से हमारा, आये यहाँ क्यों, कर क्या रहे हैं। 
सोचो-विचारो, हरि को पुकारो, गोविन्द दामोदर माधवेति । 
गोविन्द दामोदर माधवेति हे कृष्ण हे यादव हे सखेति ॥

प्यारे जरा तो मन में विचारो, क्या साथ लाये, क्या ले चलोगे। 
जावे सदा संग यही पुकारो, गोविन्द दामोदर माधवेति । 
गोविन्द दामोदर माधवेति हे कृष्ण हे यादव हे सखेति ॥

देहान्त काले, तुम सामने हो, वंशी बजाते, मनको लुभाते । 
गाता यही मैं, तन नाथ त्यागूँ, गोविन्द दामोदर माधवेति । 
गोविन्द दामोदर माधवेति- हे कृष्ण हे यादव हे सखेति ॥

सच्चे सखा हैं, हरि ही हमारे, माता-पिता शील सुबन्धु प्यारे । 
भूलो न भाई, दिन-रात गाओ, गोविन्द दामोदर माधवेति । 
गोविन्द दामोदर माधवेति हे कृष्ण हे यादव हे सखेति ॥

हे कृष्ण हे यादव हे सखेति, गोविन्द दामोदर माधवेति ।
डारि मथानी दधि में किसी ने, तब ध्यान आयो दधि चोर का ही ॥

गद-गद कंठ पुकारती है, गोविन्द दामोदर माधवेति ।
हे कृष्ण हे यादव हे सखेति, गोविन्द दामोदर माधवेति ।
है लीपती आँगन नारि कोई, गोविन्द आवे मम् गृह खेले।
ध्यानस्थ में यही पद गा रही है, गोविन्द दामोदर माधवेति ॥

माता यशोदा हरि को जगावे, जागो उठो मोहन नैन खोलो। 
द्वारे खड़े ग्वाल बुला रहे हैं, गोविन्द दामोदर माधवेति ॥

विद्यानुरागी निज पुस्तकों में, अर्थानुरागी धन संचयों में। 
ये ही निराली ध्वनि गा रहे हैं, गोविन्द दामोदर माधवेति ॥

ले के करों में दोहनि अनोखी, गौ दुग्ध काढ़े अबला नवेली। 
गौ दुग्ध धारा संग गा रही है, गोविन्द दामोदर माधवेति ॥

जागे पुजारी हरि मन्दिरों में, जाके जगावें हरिं को सवेरे। 
हे क्षीर सिन्धु अब नेत्र खोलो, गोविन्द दामोदर माधवेति ॥

सोया किसी का सुत पालने में, डोरी करों से जब खींचती है। 
हो प्रेम मग्ना उसने पुकारा, गोविन्द दामोदर माधवेति ॥

रोया किसी का सुत पालने में, हो प्रेम मग्ना उसने पुकारा। 
रोवो न गावो प्रभु संग मेरे, गोविन्द दामोदर माधवेति ॥

कोई नवेली पति का जगावे, प्राणेश जागो अब नींद त्यागो। 
बेला यही है हरि गीत गावो, गोविन्द दामोदर माधवेति ॥






### 274. होरी में बरजोरी में तैने जुलम कियो रे रंग डार, संवरिया होरी में॥ ###
देखो
होरी में बरजोरी में — (2)
तैने जुलम कियो रे रंग डार, संवरिया होरी में॥ 

#1#
भर पिचकारी मेरे सन्मुख मारी — (2) 
भींज गई मल-मल की साड़ी — (2) 
जामें जड़े हैं सलमा सितार, संवरिया होरी रे॥
होरी में बरजोरी में......

#2#
भर पिचकारी मेरे नैनों में मारी — (2) 
बिगाड़ गयी अखियां कजरारी — (2) 
मेरो बिगाड़ गयो रे श्रृंगार, संवरिया होरी में।
होरी में बरजोरी में......

#3#
घर पे लड़ेगी मेरी सास नंनदिया — (2)
भींज गई मखमल की अंगिया — (2) 
जाको मोल है रुपया हजार, संवरिया होरी में।
होरी में बरजोरी में......

#4#
अरज सुनो जी मेरी बालमुकुंदा—(2) 
काट देऊ जग के सब फंदा—(2) 
ये विनती है बार बार संवरिया होरी में।
होरी में बरजोरी में......




### 275. गौर हरि नदिया बिहारी ###
गौर हरि नदिया बिहारी ..
जय गौर हरि नदिया बिहारी 
प्रेम प्रचारी श्री गौर हरि॥

श्री राधाकृष्ण मिलित तनु वारे, 
श्री गौरांग नाम निज धारे
कलि को धर्म हरिनाम संकीर्त्तन करके, 
बतायो गौर हरि॥

नदिया धाम अवतार लियो है, 
भक्तन उर आनंद दियो है
अभिमानिन को जीत प्रेम सों भक्त, 
बनायो गौर हरि ॥

नाम रूप धरि धरनि पे आये, 
कलिपावन अवतार कहाये
तृण से दीन बनो तरु से सहिष्णु पाठ, 
पढायो गौर हरि ॥

जगाई मधाई जैसे अधम उधारे, 
हिंसक पशु मुख नाम उचारे
मनुज होय तिन जनम गँवायो, 
जिन नहि गायो गौर हरि ॥

दास "मधुसूदनदास" करत ये आस,
निज जन चरण संग दीजे वास
दासन दास बनाय हृदय में, 
प्रेम भक्ति दीजे गौर हरि ॥






### 276. ऐसो चटक मटक सो ठाकुर ###
ऐसो चटक मटक सो ठाकुर, 
तीनों लोकन हूँ में नाय ।
लोकन हूँ में नाय, तीनों लोकन हूँ में नाय ॥

तीन ठौर ते टेढ़ो दीखे, 
नटखट की चलगत यह सीखे,
टेढ़े नैन चलावे तीखे,
सब देवन को देव, तऊ ये बृज मे घेरे गाय । ऐसो...॥

ब्रह्मा मोह कियो पछतायो, 
दर्शन को शिव बृज मे आयो,
मान इंद्र को दूर भगायो,
ऐसो वैभव वारो, तऊ ये बृज मे गारी खाय । ऐसो...॥

बड़े बड़े असुरन को मार्यो, 
नाग कालिया पकड़ पछायो,
सात दिनन तक गिरवर धार्यो,
ऐसो बलि तऊ ग्वालन पे, खेलन में पिट जाय । ऐसो...॥

रूप छबीलो है बृज सुंदर, 
बिना बुलाये डोले घर घर,
प्रेमी बृज गोपिन को चाकर,
ऐसो प्रेम बढ़यो माखन की, चोरी करने जाय । ऐसो...॥





### 277. मिश्री से मीठो नाम हमारी, राधा रानी को । ###
मिश्री से मीठो नाम हमारी, राधा रानी को।
राधा रानी को हमारी, श्यामा प्यारी को।
अति मधुर रसीलो नाम हमारी, श्यामा प्यारी को ॥

बाबा हैं वृषभान कुंवर जी, मैया कीरती।
बृज में बरसाने धाम हमारी राधा रानी को ॥

तीन लोक चौदह भुवनों की, स्वामिनी श्यामाजू।
चरणन को चाकर श्याम हमारी राधा रानी को ॥

राधा राधा जपने से भव, बाधा कट जाती।
दुख दूर करन को नाम हमारी राधा रानी को ॥

ब्रह्मा विष्णु शिवशंकर सनकादिक ध्यान धरें।
गुण गावें 'तोताराम' हमारी राधा रानी को ॥





### 278. गौरांग चांद हैं नदिया के ऐसे ###
गौरांग चांद हैं नदिया के ऐसे, 
तीनों भुवन जगमगा देने वाले।
कलि के तपे तीन तापों से जग को, 
हरिनाम अमृत पिला देने वाले॥

मधुर बाल लीला में ही प्रगट था, 
है हरिनाम कीर्तन सिखा देने वाले।
करी जो विजय प्रेम से दिग्विजयी पर, 
यों ही अभिमानियों को झुका देने वाले॥

जगाई मधाई अधम से भी तारे, 
पापों को सबके भुला देने वाले।
रिपु जो धर्म के यवन वेद निंदक, 
उन्हें प्रेम में निज रुला देने वाले॥

पतित से पतित जो श्वपच भी उद्धारे, 
पतितों को हरदम पनाह देने वाले।
किया वन के पशुओं ने भी कीर्तन था, 
यह हरिनाम जादू सिखा देने वाले॥

हरि बोल की धुन है घर घर मचाई, 
हरिनाम गंगा बहा देने वाले।
किया है प्रगट नाम औ धाम राधा, 
इसी रस सुधा में डुबा देने वाले॥

कहीं ऐसे ठाकुर न देखे सुने हैं, 
निजी प्रेम दौलत लुटा देने वाले।
मिटे दुख सभी नाम गौरांग लेकर, 
'बिरही' अधम को शफा देने वाले॥



### 279. नदिया नगर बिहारी श्री गौरांग श्री गौरांग  ###
नदिया नगर बिहारी श्री गौरांग श्री गौरांग ।
कीर्तन प्रेम प्रचारी, श्री गौरांग श्री गौरांग ॥

मायापुर अवतार लियो है, 
तीनो भुवन उजियार कियो है ।
शची सुत गौर मुरारी, श्री गौरांग श्री गौरांग ॥

सुन्दर बदन विश्वम्भर नामा, 
लाजत देखि कोटि शतकामा ।
राधा भाव द्युतिधारी, श्री गौरांग श्री गौरांग ॥

अरुणाम्बर तिलक सुभाले, 
सुंदर केश सोहे घुंघराले ।
गल बनमाला धारी, श्री गौरांग श्री गौरांग ॥

कमल नयन नासा अति सुंदर,
 प्रेमाश्रु सिक्त सकल कलेवर ।
या छवि की बलिहारी, श्री गौरांग श्री गौरांग ॥

दिग्विजयी को गर्व छुड़ायो, 
पढ़े लिखे को सार बतायो ।
प्रेम भक्ति निधि भारी, श्री गौरांग श्री गौरांग ॥

चहुंदिश भगत नाम धुनि गावें, 
मधुर झांझ मृदंग बजावें ।
नाचत भुजा पसारी, श्री गौरांग श्री गौरांग ॥

पापी अधम को छोड़त नाहीं, 
प्रेम दान देते क्षण माहीं ।
दीनन के दुख हारी, श्री गौरांग श्री गौरांग ॥

जगाई मधाई देखो साक्षी, 
पाप नीचता एक न राखी ।
नित्यानंद सुखकारी, श्री गौरांग श्री गौरांग ॥

सागपात श्रीधर को खावत, 
अभिमानिन के निकट न जावत ।
ऐसे प्रेम पुजारी, श्री गौरांग श्री गौरांग ॥

काजी यवन किये सब पावन, 
गौर हरि सबके मन भावन ।
नगर कीर्तन कारी, श्री गौरांग श्री गौरांग ॥

गये पुरी हरि बन सन्यासी, 
सार्वभौम कुमति सब नाशी ।
कीन्हो चरण पुजारी, श्री गौरांग श्री गौरांग ॥

षड्भुज रूप तिन्हहिं दिखलायो, 
प्रेम भक्ति को पाठ पढ़ायो ।
कीर्तन रास बिहारी, श्री गौरांग श्री गौरांग ॥

दक्षिण देश गये परिव्राजक, 
गौर हरि सबके दुख नाशक ।
हरिपद विमुख उधारी, श्री गौरांग श्री गौरांग ॥

झारखण्ड के बाघ नचाये, 
पशु पक्षी हरिनाम लिवाये ।
अद्भुत लीलाकारी, श्री गौरांग श्री गौरांग ॥

श्री राधा महिमा दर्शायो, 
ब्रज वृंदावन को प्रगटायो ।
रसिकन के मन हारी श्री गौरांग श्री गौरांग ॥

तर प्रयाग आये श्री काशी, 
दास भये तहाँ सब सन्यासी ।
मायावाद तम हारी, श्री गौरांग श्री गौरांग ॥

जिनकी भक्ति दशों दिशि जागे, 
शब्द सुनत कलि कायर भागे ।
सुखी भये नर-नारी, श्री गौरांग श्री गौरांग ॥

'बिरही' सब गुण कौन बखाने, 
दासन दास मरम ही जाने ।
पदरज बन्यो भिखारी, श्री गौरांग श्री गौरांग ॥






### 280. कृपा करि हरिनाम अमृत पिलायो । ###
कृपा करि हरिनाम अमृत पिलायो ।
सरल सुगम पथ संतन बतायो ॥

कठिन काल कलियुग तमोगुण किवाड़ी, 
न तप ध्यान यज्ञ जोग संयम समाधि ? ॥

न पूजा धरम यम साधन नियम है, 
प्रभु नाम केवल ही दीनों का धन है ॥

जीवन बहुत कम न क्षण का भरोसा, 
हरिनाम भज प्राणी अमृत परोसा ॥

सभी शास्त्रों का, यही एक सारा, 
यही शुक सनक शम्भु नारद विचारा ॥

सभी संत हरिनाम महिमा है गायी, 
इसी से तरे हैं अजामिल से पापी ॥

श्रीकृष्ण चैतन्य परम उदारा, 
यही नाम संकीर्तन जग मे प्रचारा ॥

गुरु संत चरणों में जिनकी श्रद्धा है, 
हरिनाम सर्वस्व उन्हीं का बना है ॥

'बिरही' चरण पड़ि कहत करि जोड़ी, 
करो नाम विश्वास विनती है मोरी ॥





### 281. किस किसको अपना प्रेम न दिया श्री गौर ने । ###
किस किसको अपना प्रेम न दिया श्री गौर ने ।
कितनों को न गले लगाया प्यारे गौर ने ॥

सब ही के मन को देखो चुराया है गौर ने ।
कब ऐसे भी किया है क्या अवतार और ने ॥

पतितों के मन की जानते सब मानते हैं वे ।
सबको बुलाया पास रस पिलाया गौर ने ॥

ये किस भाव रस में होके हैं विभोर नाचते ।
तज श्याम ताई दे दिया सब ब्रज के चोर ने ॥

हम थे कहां, वे लाये कहां, सबको ज्ञात है ।
क्या प्रेम का 'विरही' चमन खिलाया गौर ने ॥

रंग छिपा था उसे था कौन जानता ।
होली पे आके रंग जो लगाया गौर ने ॥





### 282. भाव का भूखा हूं मैं बस, भाव ही एक सार है । ###
भाव का भूखा हूं मैं बस, 
भाव ही एक सार है ।
भाव से मुझको भजे तो, 
उसका बेड़ा पार है ॥

अन्न धन अरु वस्त्र भूषण, 
कुछ न मुझको चाहिये ।
आप हो जाये मेरा बस, 
पूर्ण यह सब काज है ॥

भाव बिन सूना पुकारे, 
मैं कभी सुनता नहीं ।
भाव की एक टेर ही, 
करती मुझे लाचार है ॥

भाव बिन सब कुछ दे डाले, 
मैं कुछ भी लेता नहीं ।
भाव से एक पुष्प भी दे, 
तो मुझे स्वीकार है ॥

जो भी मुझसे भाव रखकर, 
लेते हैं मेरी शरण ।
मेरे और इसके हृदय का, 
एक रहता तार है ॥

बांध लेते भक्त मुझको, 
प्रेम की जंजीर में ।
इसलिये इस भूमि पर, 
होता मेरा अवतार है ॥




### 283. जय जय मोहन मदन मुरारी । ###
जय जय मोहन मदन मुरारी ।
जय जय जय वृंदावन वासी, आनंद मंगलकारी ।
जय जय रंगनाथ श्री स्वामी, 
जय प्रभु कलिमल हारी ॥

जय जय करत सकल सुर हर्षित 
जय जय कुंजबिहारी ।
जय जय जय मधुवन बंसीवट, 
जय जय करि गिरधारी ॥

जय जय दीनबंधु करुणा कर, 
जय जय गर्व प्रहारी ।
रुपकुंवरि विनवति कर जोरे हो,
प्रभु सरन तिहारी ॥




### 284. आओ नन्द नन्दना, आओ मन मोहना ###
आओ नन्द नन्दना, आओ मन मोहना
गोपी जन प्राण धन, राधा उर चन्दना ॥

कैसे तुम द्वारिका से, द्रोपदी की टेर सुनी ।
कैसे तुम गजराज काज, नंगे पांव धाये हो ॥

कैसे तुम गणिका के, औगुन निवारे नाथ ।
कैसे तुम भीलनी के, मीठे बेर खाये हो ॥

कैसे तुम भारत मे, भीषम को प्रण राख्यो ।
कैसे तुम वसुदेवजी के, बन्धन छुड़ाये हो ॥

करुणा निधान श्याम, मेरी बेर मुंदे कान ।
अशरण शरण श्याम, सूर मन भाये हो ॥




### 285. गिरधर की वंशी प्यारी जी, गिरधर की । ###
गिरधर की वंशी प्यारी जी, गिरधर की ॥

मोर मुकुट पीताम्बर सोहे, 
कुण्डल की छवि न्यारी जी ।
यमुना तट पर धेनु चराये, 
ओढ़े कामर कारी जी ॥

गल पुष्पन की माल बिराजे, 
पिछड़े हार हजारी जी ।
कुंज गलिन मे रास रच्यो है, 
गोपियन संग बनवारी जी ॥

लूट लूट माखन दधि खावे, 
रोक लई ब्रजनारी जी ।
हाथ लकुट कांधे कामरिया, 
सांवरी सूरत जादू डारि जी ॥

प्रीति लगाकर मन हर लीन्यो, 
नटवर कुंज बिहारी जी ।
ललिता दासी जनम जनम की, 
चरण कमल बलिहारी जी ॥



### 286.सरस किशोरी वयस की छोरी ###
सरस किशोरी
सरस किशोरी वयस की छोरी
रति रस भोरी, कीजै कृपा की कोर ।
श्री राधे, कीजै कृपा की कोर॥

साधन हीन, दीन मैं राधे
तुम करुणामयी प्रेम अगाधे
काके दोर, जाय पुकारू, कौन निहारे . . .
दीन दुःखी की ओर ।। श्री राधे ...॥

करत अधन नहीं नेक उधाऊँ
भजन करन में ना मन को लगाऊँ
करी बरजोरी, लखि निज ओरी
तुम बिनु मोरी, कौन सुधारे दोर ।। श्री राधे ....॥

भलो बुरो सो हूँ तिहारो
तुम बिनु कोउ न हितु हमारो
भानुदुलारी, सुधि लो हमारी
शरण तिहारी, हौ पतितन सिरमोर ।। श्री राधे...॥

गोपी प्रेम की भिक्षा दीजै, 
कैसेहूँ मोहिं अपनी करी लीजै
तव गुण गावत, दिवस बितावत, हृदय भर आवत . . .
बढवे प्रेम विभोर ।। श्री राधे...॥

पाय तिहारो प्रेम किशोरी, 
छके प्रेमरस ब्रज की खोरी
गति गजगामिनि छवि अभिरामिनी
लखि निज स्वामिनी, बने कृपालु, चकोर ।। श्री राधे ...॥



### 287. योतो म्हारे अजब अनोखो बनो आयो । ###
योतो म्हारे अजब अनोखो बनो आयो ।
योतो सब नर नारया ने सरयो ॥

सीस जटा बिच गंगा खलके चन्द्र भाल चमकाया ।
काल कुट कंठ माँ ही वीराजे रूड़ माला फहरायो री ।
योतो म्हारे — — —॥

बूढो बीन्द बहल पर बेठ्यो भूत बराती ल्यायो री ।
डाकण साकण सकणी नाचे देखत बाल डरायो री ।
योतो म्हारे — — —॥

गोद कड़ल्या कंकण धारण बिच्छु की बीटी बणायो री ।
काना में कुण्डल फेर कसंला सरपा रो सहरो झकायो री ।
योतो म्हारे — — —॥

बाघम्बर का बिछायो री बिछौना अजगर तकीया लगायो री ।
मरड़ जनेऊ कस्या री लंगोटा गल मे नाग लटकायो री ।
योत म्होर — — —॥

पीकर भंग नैण नसा में काम देवा जलायो री ।
कहे "फतेमल" संकर की महिमा गिरजा को सरायो री ।
यो तो म्हारे — — —॥






### 288. मुबारिक बरस गांठ ###
है कलियुग में इक नाम हरि का सहारा,
हमें तो बताये यही सार चैतन्य॥

जुलम ओ सितम थे बरसते कि जिस दम,
हुए थे उसी दम प्रगट कृष्ण चैतन्य॥

रुका न कभी देख पापों को भारी।
सुखारी किया जग सभी प्रेम चैतन्य॥

हुआ है न होगा यह अवतार जैसा,
कि रो रो के देवें स्वयं प्रेम चैतन्य॥

मुबारिक हो "बिरही" हमारी तरफ से,
बरस गांठ चैतन्य ओ प्रेम चैतन्य॥







### 289. नेक आगे आ श्याम तोपे रंग डारु ###
नेक आगे आ श्याम तोपे रंग डारु, 
नेक आगे आ॥

रंग डारू तेरे मरवत वारू।
गालन पे गुलचा मारूं, नेक आगे आ॥

टेडी टेडी पगिया बांधू।
पगिया पे फुलवा वारु, नेक आगे आ ॥

"पुरूषोत्तम" प्रभू कि छवि निरखे।
तन मन धन जीवन वारु, नेक आगे आ ॥





### 290. त्यौहारों का त्यौहार###
ये दिन है पावन होली का, 
प्राकट्य प्रेम पुरुषोत्तम का।
मैं इसको सब त्यौहारों का, 
त्यौहार न मानूं तो क्या मानूं ?॥
भक्तों को दर्शन किसने दिया, 
सब अपने प्यारे रूपों का।
गौरांग को सब अवतारों का, 
अवतार न मानूं तो क्या मानूं ? ॥
प्रिया-भाव में रो रो के, 
तन मन को भिजाया जन जन के।
उस गौर कृष्ण को सब वेदों का, 
सार न मानूं तो क्या मानूं ?॥
दो भुजा उठाये पतितों को, 
जो कंठ लगाये अपनाये।
उन्हें महाप्रभु और अधम उधारन 
हार न मानूं तो क्या मानूं ?॥
पशु पक्षी झुरैं पाषाण गलें, 
जिनकी करुणा प्रताप प्रबल।
सब जीवों के जीवन धन को, 
सुख सार न मानूं तो क्या मानूं ?॥
बन के बाघों को नचवाया, 
निज नाम सुधारस पान करा।
रस प्रेम लुटावन हार को, 
परम उदार न मानूं तो क्या मानूं ?॥
'विरही' से दीन अधम जन का, 
बिन आये शरण हैं ख्याल जिन्हें।
शची लालन को दाताओं का, 
सरदार न मानूं तो क्या मानूं ?॥









`,pp=`


### 301. षड्‌गोस्वामी अष्टकम् ###
कृष्णोत्कीर्तन गान नर्तन परौ, प्रेमामृताम्भो निधी।
धीराधीरजन प्रियौ प्रियकरौ, निर्मत्सरौ पूजितौ ॥
श्री चैतन्य कृपाभरौ भुवि भुवो, भारावहन्तारकौ।
वन्दे रुप सनातनौ रघुयुगौ, श्री जीव गोपालकौ ॥1॥

नाना शास्त्र विचारणैक निपुणौ, सद्धर्म संस्थापकौ।
लोकानां हितकारिणौ त्रिभुवने, मान्यौ शरण्याकरौ ॥
राधा कृष्ण पदारविन्द भजनानन्देन, मत्तालिकौ।
वन्दे रुप सनातनौ रघुयुगौ, श्री जीव गोपालकौ ॥2॥

श्री गौरांग गुणानुवर्णन विधौ, श्रद्धा समृद्धयान्वितौ।
पापोताप निकृन्तनौ तनुभृतां, गोविन्द गानामृतैः ॥
आनन्दाम्बुधि वर्द्धनैक निपुणौ, कैवल्य निस्तारकौ।
वन्दे रुप सनातनौ रघुयुगौ, श्री जीव गोपालकौ ॥3॥

त्यक्त्वा तूर्णम शेष मण्डलपतिश्रेणीं, सदा तुच्छवत्।
भूत्वा दीन गणेशकौ करुणया, कौपीन कन्थाश्रितौ ॥
गोपी भाव रसामृताब्धि लहरी, कल्लोल मग्नौ मुहुः।
वन्दे रूप सनातनौ रघुयुगौ, श्री जीव गोपालकौ ॥4॥

कूजत् कोकिल हंस सारस गणाकीर्ण, मयूराकुले।
नाना रत्न निबद्ध मूल विटप, श्रीयुक्त वृन्दावनें ॥
राधा कृष्णमहर्निशं प्रभजतो, जीवार्थदौ यौ मुदा।
वन्दे रूप सनातनौ रघुयुगौ, श्री जीव गोपालकौ ॥5॥

संख्यापूर्वक नामगान नतिभिः, कालावसानी कृतौ।
निद्राहार विहार कादि विजितौ, चात्यन्त दीन चयौ ॥
राधाकृष्ण गुण स्मृतेर्मधुरिमा, नन्देन सम्मोहितौ।
वन्दे रूप सनातनौ रघुयुगौ, श्री जीव गोपालकौ ॥6॥

राधाकुण्ड तटे कालिन्द तनया, तीरे च वंशीवटे।
प्रेमोन्माद वशादशेष दशया, ग्रस्तौ प्रमत्तौ सदा ॥
गायन्तौ च कदा हरेर्गुणवर, भावाभिभूतौ मुदा।
वन्दे रूप सनातनौ रघुयुगौ, श्री जीव गोपालकौ ॥7॥

हे राधे ! व्रजदेविके ! च ललिते ! हे नन्दसूनो ! कुतः।
श्री गोवर्धन कल्प पादपतले, कालिन्दि कुञ्जे कुतः॥
घोषन्तौ इति सर्वतो ब्रजपुरे, खेदैर्महाविह्वलौ।
वन्दे रूप सनातनौ रघुयुगौ, श्री जीव गोपालकौ ॥8॥


#हिंदी अर्थ#
#1#
[जो श्रीकृष्ण के नाम, रूप, गुण, लीलाओं के कीर्तन,
गायन एवं नृत्य परायण, व प्रेमामृत के समुद्र सदृश
गंभीर थे; विद्वान् और मूर्ख सभी जन साधारण जीवों
के एक मात्र प्रिय और सभी जनों के प्रिय कार्य करने
वाले, मात्सर्य रहित तथा सबके पूजित (पूज्य) एवं श्री
चैतन्य महाप्रभु जी की अतिशय कृपा सेपरिपूर्ण, 
भूतल में भगवद्भक्ति का विस्तार (प्रचार) करके 
पृथ्वी का भार उतारने वाले, ऐसे श्री रूप, सनातन,
रघुनाथभट्ट, रघुनाथदास, श्रीजीव एवं श्री गोपालभट्ट
नाम के इन छः गोस्वामियों की मैं वन्दना करता हूँ]
#2#
[विविध प्रकार के शास्त्रों के निगूढ तात्पर्य विचार करने
में अतिशय निपुण और भक्ति रूपी परम धर्म को
स्थापन करने वाले, जीव मात्र के परम हित करने
में तत्पर व तीनों लोकों में सम्माननीय और शरणागतवत्सल
एवं श्रीराधा कृष्ण चरण कमलों के भजन रूपी आनन्द
में निमग्न मतवाले भौरों के समान, ऐसे श्रीरूप,
सनातन, रघुनाथभट्ट, रघुनाथदास, श्रीजीव एवं
श्री गोपालभट्ट गोस्वामियों की मैं वन्दना करता हूँ]
#3#
[श्री गौरांग महाप्रभुजी के गुणानुवाद की विधि में श्रद्धा
रूपी सम्पत्ति से ओतप्रोत, जीव मात्र के पाप तापों (त्रितापों)
को दूर करने के लिए श्रीकृष्ण के गुणानुवर्णन रूपी
अमृत की वर्षा करके आनन्द रूपी समुद्र को बढ़ाने
में अति निपुण और भक्ति का रहस्य समझाकर
मुक्ति को भी मुक्त करने वाले, ऐसे श्रीरूप,
सनातन रघुनाथभट्ट, रघुनाथदास, श्रीजीव एवं
श्री गोपालभट्ट गोस्वामियों की मैं वन्दना करता हूँ]
#4#
[सारे मण्डलों (राज्य वैभव) के आधिपत्य के सिंहासन
को अलौकिक वैराग्य से अतिशीघ्र ही तुच्छ वस्तु की
तरह सदा के लिए छोड़कर अति ही दीन होकर
कृपापूर्वक कौपीन (लंगोटी) और कंथा (गूदड़ी)
को धारण करके गोपीभाव से रस (आनन्द) अमृत
सागर की तरंगों में प्रेमाविष्ट रहने वाले ऐसे श्रीरूप
सनातनादि उन छः गोस्वामी प्रभुगण की मैं वन्दना करता हूँ]
#5#
[श्री वृन्दावन में कलरव करने वाले कोकिल, हंस,
सारस आदि विहंग वृन्दों से व्याप्त और मोरों के नृत्य
व कोलाहल से आकुल एवं अनेक प्रकार के रत्नों
से जड़ित मूल वाले वृक्षों से सुशोभित श्रीराधाकृष्ण
का दिन रात भजन करने वाले तथा समस्त जीवों
को प्रसन्नता से भक्ति रूपी परम पुरुषार्थ देने
वाले उन श्री रूप, सनातनादि छः- गोस्वामीगण
की मैं वन्दना करता हूँ]
#6#
[अपने सम्पूर्ण समय को संख्यापूर्वक नाम जप, नाम
संकीर्तन अनुशीलन आदि में व्यतीत करने वाले, निद्रा,
आहार, विहार आदि पर विजय प्राप्त करने वाले, तथा
अपने को अत्यन्त दीन मानकर, श्री राधाकृष्ण के गुणों
की स्मृति के माधुर्य रूपी आनन्द में निमग्न रहने वाले
उन श्री रूप, सनातनादि छः गोस्वामी प्रभु जनों की मैं वन्दना करता हूँ]
#7#
[जो कभी श्रीराधाकुण्ड के तट पर, कभी यमुनाजी के
किनारे और कभी वंशीवट पर विरह की व्याकुलता से
ग्रस्त हो, प्रेमोन्माद के वशीभूत हो, पागलों की तरह
विचरण करने वाले और कभी श्री हरि की श्रेष्ठ गुणावली
को (भावापन्न) आनन्द में गाते हुए भाव विभोर हो जाने
वाले, मैं उन श्री रूप सनातन आदि छः गोस्वामी प्रभुगण
की वन्दना करता हूँ।]
#8#
[जो श्रीरूप सनातनादि गोस्वामी गण, हा हा!
करके पुकारते कि हे ! ब्रज की आराध्यादेवि! 
श्री राधे जू ! आप कहाँ हो ? हे ललिते !
हे ब्रजराज नन्द कुमार ! आप कहाँ हो ? 
श्री गोवर्द्धन के कल्पवृक्षों के नीचे विराजे हो
अथवा यमुना जी के सुरम्य तट पर स्थित वनों
में भ्रमण कर रहे हो क्या? इस प्रकार विरह 
व्याकुल पीड़ा से अति कातर हो, समस्त ब्रजमण्डल
में विचरण करने वाले उन षड्‌गोस्वामी वृन्द की मैं वन्दना करता हूँ]




### 302. शचितन्याष्टकम् ###
उज्ज्वल वरण गौर वर देहं, विलसति निरवधि भाव विदेहं।
त्रिभुवन पावनं कृपया लेशं, तं प्रणमामि च श्रीशचीतनयम् ॥1॥

गद गद अन्तर भाव विकारं, दुर्जन तर्जन नाद विशालं।
भवभय भञ्जन कारण करुणं, तं प्रणमामि च श्री शचीतनयम् ॥2॥

अरुणाम्बर धर चारू कपोलं, इन्दु विनिन्दित नखचय रुचिरं।
जल्पत निज गुणनाम विनोदं, तं प्रणमामि च श्री शचीतनयम् ॥3॥

विगलित नयन कमल जलधारं, भूषण नवरस भाव विकारं।
गति अति मन्थर नृत्य विलासं, तं प्रणमामि च श्री शचीतनयम् ॥4॥

चंचल चारु चरण गति रुचिरं, मंजीर रंजित पदयुग मधुरं।
चंद्र विनिन्दित शीतल वदनं, तं प्रणमामि च श्री शचीतनयम् ॥5॥

धृत कटि डोर कमण्डलु दण्डं, दिव्य कलेवर मण्डित मुण्डं।
दुर्जन कल्मष खण्डन दण्डं, तं प्रणमामि च श्री शचीतनयम ॥6॥

भूषण भू रंजित अलका वलितं, कम्पित बिम्बाधर वर रुचिरं।
मलयज विरचित उज्ज्वल तिलक, तं प्रणमामि च श्री शचीतनयम ॥7॥

निन्दित अरुण कमलदल लोचनं, आजानुलम्बित श्री भुज युगलं।
कलेवर कैशोर नर्तक वेशं, तं प्रणमामि च श्री शचीतनयम् ॥8॥


#हिंदी अर्थ#
#1#
[जो उज्ज्वल वरण (ब्राह्मण वंश एवं सन्यास आश्रम ग्रहण कर)
 सुन्दर सोने से गौर वर्ण वाले हैं तथा निरन्तर विविध भावों (अष्ट सात्विक)
 से अपने शरीर की सुध-बुध खोए रहते हैं, जो अपनी कृपा कटाक्ष के
 बिन्दु मात्र से त्रिभुवन को पावन करने वाले हैं उन श्री शचीनंदन को मैं प्रणाम करता हूँ।]
#2#
[जिनका हृदय माधुर्य भाव से गद्गद् रहता है,
 जिन के उच्च हरिनाम लेने से दुष्ट भयभीत हो जाते हैं,
 जो (भवभय भञ्जन के हेतु हैं), संसार बंधन
 छिन्न - भिन्न कर देने वाले हैं उन श्री शचीनंदन को मैं प्रणाम करता हूँ।]
#3#
[जो अरुणाम्बरधारी हैं, जिनके सुन्दर कपोलों
 से अरुणिम आभा छिटक रही है जिनके चरण
 नखों की कांति चन्द्रमा को लज्जित कर रही है,
 जो अपने ही नाम- गुणों का आस्वादन करने
 वाले हैं उन श्री शचीनंदन को मैं प्रणाम करता हूँ।]
 #4#
[जिनके नेत्रकमल प्रेमाश्रुओं से भीगे रहते हैं,
 सुदीप्त नव रसों के भाव जिनके आभूषण हैं,
 नृत्य विलास से जिनकी गति अत्यन्त धीमी है,
 उन श्री शची लाला को मैं प्रणाम करता हूँ।]
#5#
[जिनके सुन्दर चरणों की चंचल गति अत्यन्त सुन्दर है,
 जिनके युगल चरणों में नूपुर शोभा पा रहे हैं,
 जिनका शरीर चन्द्रमा की शीतलता हरण कर रहा है,
 उन श्री शची दुलारे को मैं प्रणाम करता हूँ।]
#6#
[जिन्होंने कर में दण्ड एवं कमण्डलु तथा कटि
 में डोर धारण कर रखी है, जिनका दिव्य देह उज्ज्वल
 रस से अलंकृत है, ऐसे दुष्टों के पापों को काटने वाले
 दण्डधारी श्री शचीनंदन को मैं प्रणाम करता हूँ।]
#7#
[धरा-धूल ही जिनके केशों का आभूषण है,
 जिनके बिम्बाफल जैसे रक्तिम होंठ (हरिनाम की मधुर ध्वनि से)
 कम्पायमान हैं, जिनके माथे पर चंदन चर्चित उज्ज्वल तिलक
 शोभायमान है, ऐसे शचीनंदन गौराङ्ग महाप्रभु को मेरा प्रणाम है।]
#8#
[जिनके नेत्रों की लालिमा कमलों को लज्जित कर रही है,
 जिनके बाहु-युगल घुटनों तक सुशोभित हैं, तथा जिनका
 किशोर वयस शरीर नर्त्तक वेश में शोभा पा रहा है,
 उन श्री शचीनंदन को मैं प्रणाम करता हूँ।]






### 303. युगल किशोराष्टकम् ###
नवजलधर विद्युतद्यौत वर्णौ प्रसन्नौ, 
वदन नयन पद्मौ चारू चन्द्रावतांसौ।
अलक तिलक भालौ केशवेश प्रफुल्लौ, 
भज भजतु मनो रे राधिका कृष्ण चन्द्रौ ॥1॥

वसन हरित नीलौ चन्दनालेपनांगौ, 
मणि मरकत दीप्तौ स्वर्णमाला प्रयुक्तौ।
कनक वलय हस्तौ रासनाट्य प्रसक्तौ, 
भज भजतु मनो रे राधिका कृष्ण चन्द्रौ ॥2॥

अति मधुर सुवेशौ रंगभंगी त्रिभंगौ, 
मधुर मृदुल हास्यौ कुण्डला कीर्ण कर्णौ।
नटवर वर रम्यौ नृत्य गीतानुरक्तौ, 
भज भजतु मनो रे राधिका कृष्ण चन्द्रौ ॥3॥

विविध गुण विदग्धौ वन्दनीयौ सुवेशौ, 
मणिमय मकराद्यैः भूषणैः स्फुरन्तौ, 
स्मित नमित कटाक्षौ धर्म कर्म प्रदत्तौ, 
भज भजतु मनो रे राधिका कृष्ण चन्द्रौ ॥4॥

कनक मुकुट चूडा पुष्पितोद् भूषिताङ्गो, 
सकल वन निविष्टौ सुन्दरानन्द पुञ्जौ।
चरण कमल दिव्यौ देव देवादि सेव्यौ, 
भज भजतु मनो रे राधिका कृष्ण चन्द्रौ ॥5॥

अति सुवलित गात्रौ गन्ध माल्यैर्विराजौ, 
कति कति रमणीनां सेव्यमानौ सुवेशौ।
मुनि सुरगण मान्यौ वेद शास्त्रादि विज्ञौ, 
भज भजतु मनो रे राधिका कृष्ण चन्द्रौ ॥6॥

अति सुमधुर मूर्ती दुष्ट दर्प प्रशान्तौ, 
सुर वर वरदौ द्वौ सर्व सिद्धि प्रदानौ।
अति रसवश मग्नौ गीत वाद्य प्रतानौ, 
भज भजतु मनो रे राधिका कृष्ण चन्द्रौ ॥7॥

अगम निगम सारौ सृष्टि संहार कारौ, 
वयसि नव किशोरौ नित्य वृन्दावनस्थौ।
शमन भय विनाशौ, पापि निस्तारयन्तौ, 
भज भजतु मनो रे राधिका कृष्ण चन्द्रौ ॥8॥

#॥महत्त्व॥#
इदं मनोहर स्तोत्रं श्रद्धया यः पठेन्नरः। 
राधिका कृष्ण चन्द्रौ च सिद्धिदौ नात्र संशयः ॥


#हिंदी अर्थ#
#1#
[नवीन जलधाराओं पर चमकती बिजली के समान जिनका वर्ण है,
जो सदा प्रसन्न मुख वाले हैं, जिनके मुख और नेत्र कमल के समान हैं,
जिनके शिर पर चंद्रमा शोभायमान है और जिनकी अलकें एवं तिलक मनोहर हैं,
हे मन! बार-बार श्री राधिका-कृष्ण चन्द्र का भजन करो।]

#2#
[जो हरित और नील वस्त्र धारण किए हैं,
जिनके अंगों पर चंदन का लेप है,
जो मणि-मरकत के समान दीप्तिमान हैं और स्वर्णमालाओं से सुशोभित हैं,
जो रास-नृत्य में लीन रहते हैं—
हे मन! बार-बार श्री राधिका-कृष्ण चन्द्र का भजन करो।]

#3#
[अत्यन्त मधुर वेशधारी, त्रिभंग रूप से शोभायमान,
कोमल मधुर हास्य से युक्त, कानों में कुंडल धारण किए हुए,
श्रेष्ठ नटवर के समान रमणीय, नृत्य और गीत में अनुरक्त—
हे मन! बार-बार श्री राधिका-कृष्ण चन्द्र का भजन करो।]

#4#
[अनेक दिव्य गुणों से परिपूर्ण, अत्यन्त चतुर एवं वन्दनीय,
मणिमय मकराकार आदि आभूषणों से सुशोभित,
मुस्कान और कृपाभरी कटाक्ष से धर्म और कर्म के फल प्रदान करने वाले—
हे मन! बार-बार श्री राधिका-कृष्ण चन्द्र का भजन करो।]

#5#
[स्वर्णमय मुकुट और पुष्पों से अलंकृत अंगों वाले,
सम्पूर्ण वनों (वृन्दावन) में विचरण करने वाले,
परमानन्द के सुन्दर सागर,
जिनके चरणकमल देवताओं के भी आराध्य हैं—
हे मन! बार-बार श्री राधिका-कृष्ण चन्द्र का भजन करो।]

#6#
[सुगठित एवं ललित शरीर वाले,
सुगन्धित पुष्पमालाओं से विराजमान,
अनेक रमणियाँ जिनकी सेवा में तत्पर रहती हैं,
मुनि और देवगण जिनकी वंदना करते हैं, वेद-शास्त्रों के ज्ञाता—
हे मन! बार-बार श्री राधिका-कृष्ण चन्द्र का भजन करो।]

#7#
[अत्यन्त मधुर मूर्ति वाले, दुष्टों के अहंकार को शांत करने वाले,
श्रेष्ठ देवताओं को वर देने वाले,
समस्त सिद्धियाँ प्रदान करने वाले,
गीत-वाद्य और रस में पूर्णतः मग्न—
हे मन! बार-बार श्री राधिका-कृष्ण चन्द्र का भजन करो।]

#8#
[श्रुति-स्मृति (वेद-शास्त्र) के सारस्वरूप,
सृष्टि और संहार के कारण,
नव किशोर रूप में सदा वृन्दावन में स्थित,
भय और पाप का नाश करने वाले, पापियों का उद्धार करने वाले—
हे मन! बार-बार श्री राधिका-कृष्ण चन्द्र का भजन करो।]

#॥हिंदी महत्त्व॥#
[जो मनुष्य इस मनोहर स्तोत्र का श्रद्धा-पूर्वक पाठ करता है,
उसे श्री राधिका-कृष्ण चन्द्र अवश्य ही सिद्धि प्रदान करते हैं—
इसमें कोई संशय नहीं है।]




### 304. युगलाष्टकम् ###
कृष्ण प्रेममयी राधा, राधाप्रेममयो हरिः।
जीवने निधने नित्यं, राधाकृष्णौ गतिर्मम ॥1॥

कृष्णस्य द्रविणं राधा, राधाया द्रविणं हरिः।
जीवने निधने नित्यं, राधाकृष्णौ गतिर्मम ॥2॥

कृष्णप्राणमयी राधा, राधाप्राणमयो हरिः।
जीवने निधने नित्यं, राधाकृष्णौ गतिर्मम ॥3॥

कृष्णद्रवमयी राधा, राधाद्रवमयो हरिः।
जीवने निधने नित्यं, राधाकृष्णौ गतिर्मम ॥4॥

कृष्णगृहस्थिता राधा, राधागृहस्थितो हरिः।
जीवने निधने नित्यं, राधाकृष्णौ गतिर्मम ॥5॥

कृष्णचित्तस्थिता राधा, राधाचित्तस्थितो हरिः।
जीवने निधने नित्यं, राधाकृष्णौ गतिर्मम ॥6॥

नीलाम्बरधरा राधा, पीताम्बरधरो हरिः।
जीवने निधने नित्यं, राधाकृष्णौ गतिर्मम ॥7॥

वृन्दावनेश्वरी राधा, कृष्णो वृन्दावनेश्वरः।
जीवने निधने नित्यं, राधाकृष्णौ गतिर्मम ॥8॥

#हिंदी अर्थ#
#1#
[राधा प्रेममय श्रीकृष्ण एवं कृष्ण प्रेममयी श्रीराधा, 
जीवन में, मरण में, सर्वदा ही श्रीयुगल राधाकृष्ण मेरी गति हैं।]

#2#
[राधा की सम्पत्ति कृष्ण और कृष्ण की सम्पत्ति राधा, 
जीवन में, मरण में, सर्वदा ही युगल राधाकृष्ण मेरी गति हैं।]

#3#
[कृष्ण जिनके प्राण हैं - ऐसी राधा तथा राधा जिनकी प्राणेश्वरी हैं वे श्रीकृष्ण, 
जीवन में, मरण में, सर्वदा ही युगल राधाकृष्ण मेरी गति हैं।]

#4#
[कृष्ण रस से परिपूरित राधा तथा राधारस में निमग्न कृष्ण, 
जीवन में, मरण में, सर्वदा ही युगल राधाकृष्ण मेरी गति हैं।]

#5#
[राधा हृदय में वास करने वाले श्रीकृष्ण तथा कृष्ण-हृदय में विलास करने वाली श्रीराधा
 जीवन में, मरण में, सर्वदा ही युगल राधाकृष्ण मेरी गति हैं।]

#6#
[श्री कृष्ण की चेतना में व्याप्त तथा राधा की चेतना में स्थित श्रीकृष्ण, 
जीवन में, मरण में, सर्वदा ही युगल राधाकृष्ण मेरी गति हैं।]

#7#
[नीलवसनधारी राधिका एवं पीताम्बर से सुशोभित श्रीकृष्ण, 
जीवन में, मरण में, सर्वदा ही युगल राधाकृष्ण मेरी गति हैं।]

#8#
[वृन्दावन की अधीश्वरी श्रीराधा तथा वृन्दावन के स्वामी श्री कृष्ण, 
जीवन में, मरण में, सर्वदा ही युगल राधाकृष्ण मेरी गति हैं।]





### 305. चैतन्याष्टकम् ###
सदोपास्यः श्रीमान् धृत-मनुज-काटौः प्रणयितां
बहद्धि गार्वाणैर्गिरिश-परमेष्ठिप्रभृतिभिः।
स्वभक्तेभ्यः शुद्धां निज-भजन-मुद्रामुपदिशन्
स चैतन्यः किं मे पुनरपि दृशोर्यास्यति पदम् ॥1॥

सुरेशानां दुर्गं गतिरतिशयेनोपनिषदां
मुनीनां सर्वस्वं प्रणतपटलीनां मधुरिमा।
विनियसः प्रेम्णो निखिल-पशुपालाम्बुज-दृशां
स चैतन्यः कि मे पुनरपि दृशोर्यास्यति पदम् ॥2॥

स्वरूपं बिभ्राणो जगदतुलमद्वैत-दयितः
प्रपन्न-श्रीवासो जनित-परमानन्द गरिमा।
हरिर्दीनोद्धारी गजपति कृपोत्सेक-तरलः
स चैतन्यः किं मे पुनरपि दृशोर्यास्यति पदम् ॥3॥

रसोद्दामा कामार्बुद-मधुर-धामोज्ज्वल-तनु
र्यतीनामुत्तं सस्तरणि-कर-विद्योति-वसनः।
हिरण्यानां लक्ष्मी भरमभिभवन्नाङ्गिक-रुचा
स चैतन्यः किं मे पुनरपि दृशोर्यास्यति पदम् ॥4॥

हरे कृष्णेत्युच्चैः स्फुरित-रसनो नाम गणना
कृत-ग्रन्थिश्रेणी-सुभग-कटिसूत्रोज्ज्वल-करः।
विशालाक्षो दीर्घार्गल-युगल-खेलाञ्चित-भुजः
स चैतन्यः किं मे पुनरपि दृशोर्यास्यति पदम् ॥5॥

पयोराशेस्तीरे स्फुरदुपवनाली-कलनया
मुहुर्वृन्दारण्य-स्मरण-जनित-प्रेम-विवशः।
क्वचित् कृष्णावृत्ति-प्रचल-रसनो भक्ति रसिकः
स चैतन्यः किं मे पुनरपि दृशोर्यास्यति पदम् ॥6॥

रथारूढ़स्यारादधिपदवि नीलाचल-पते -
रदभ-प्रेमोर्मि-स्फुरित-नटनोल्लास-विवशः।
सहर्षं गायद्भिः परिवृत-तनुर्वैष्णव-जनैः
स चैतन्यः किं मे पुनरपि दृशोर्यास्यति पदम् ॥7॥

भुवंसिञ्चन्नश्रु-सुतिभिरभितः सानद्र-पुलकैः
परीतांगो नीप-स्तबक-नव-किञ्जल्क-
घन-स्वेद-स्तोम-स्तिमित-तनुरुत्कीर्त्तन-सुखी
स चैतन्यः किं मे पुनरपि दृशोर्यास्यति पदम् ॥8॥

अधीते गौरांग-स्मरण-पदवी-मंगलतरं
क्रती-यो विश्वम्भ-स्फुरद्मलधीरष्टकमिदम्।
परानन्दे सद्यस्द्दमल-पदाम्भोज-युगले
परिस्फारा तस्य स्फुरतुनितरां प्रेमलहरी ॥9॥

#हिंदी अर्थ#
#1#
[जो मनुष्य का शरीर धारण करने वाले और अपने में प्रेम धारण करने वाले शिव, 
ब्रह्मा आदि देवताओं के द्वारा सदैव उपासनीय और परमशोभायमान हैं, 
एवं जो स्वरूप दामोदर आदि अपने भक्तों के लिए अपने भजन की विशुद्ध 
परिपाटी का उपदेश देते हुए विराजमान हैं, वे श्री चैतन्य महाप्रभु क्या फिर कभी मेरे नेत्रगोचर होगे ?]

#2#
[जो इन्द्रादिक देवताओं के लिए दुर्ग अर्थात् निर्भय स्थान के समान हैं 
एवं उपनिषदों के लिए भी प्राप्यस्वरुप हैं, और जो मुनियों के दोनों लोकों
के धनस्वरूप हैं, व दासों के दास्यभक्ति के माधुर्यरूप हैं तथा समस्त
ब्रजांगनाओं के कृष्ण विषयक प्रेम के सार स्वरूप हैं, क्या वे श्री चैतन्य
महाप्रभु फिर कभी मेरे नेत्रों के सामने दृष्टिगोचर होगे ?]

#3#
[जो श्री चैतन्यदेव संसार में अनुपम और स्वरूपगोस्वामी अर्थात् श्रीजीव
गोस्वामी के पितृपाद तथा स्वरूप दामोदर नामक अपने प्रिय पार्षद को
अपनी कृपासुधा से परिपुष्ट करते रहे हैं एवं श्री अद्वैताचार्य के परम
प्रिय हैं और श्रीवास पण्डित जिनके शरणागत हो गए हैं तथा परमानन्दपुरी 
नाम के अपने काका गुरु में जिनका गुरुभाव है और सांसारिक अविद्या का
अपहरण करने के कारण जो हरि कहलाते हैं और जो त्रिताप से सन्तप्त दीन दुःखी जीवों का उद्धार करने वाले और उत्कलदेश के अधिपति प्रतापरुद्र नामक राजा के प्रति कृपामयी धारा से अभिषेक करने के लिए व्यग्र हो रहे हैं, क्या वे श्री चैतन्य महाप्रभु फिर कभी मेरे आँखों के आगे आएँगे ?]

#4#
[जो श्रीचैतन्यदेव भक्ति के परम मधुर रसों के आस्वादनीय सुखों से 
उन्मत्त रहते हैं एवं जिनका श्री विग्रह करोड़ों कामदेवों से मधुर मनोहर
 तेज से परमोज्ज्वल, अर्थात् मोहित करने वाला है और जो 
 सन्यासियों के मुकुटमणि हैं एवं जिन के वस्त्र प्रातः कालीन 
 सूर्य की किरणों के समान अरुणवर्ण वाले हैं और जो अपने 
 श्रीविग्रह की कान्ति के द्वारा सुवर्ण समुदाय की अतिशय शोभा 
 का तिरस्कार करते हुए विराजमान हैं, क्या वे श्री चैतन्य महाप्रभु 
 मेरे सामने फिर कभी दिखाई देंगे ?]

#5#
[जिन श्री चैतन्यदेव की जिह्वारूपी रंगस्थली पर 'हरे कृष्ण' महामंत्र
सब प्रकार से नट की तरह, स्वयं नृत्य करता रहता है और वायां
हाथ उच्चारित किए हुए नामों की गिनती के लिए की हुई ग्रन्थि
से सुन्दर कटिसूत्र के द्वारा सुशोभित है तथा जिनके दोनों नेत्र
कान तक विशाल हैं और दोनों भुजाएँ जानु पर्यन्त लम्बी हैं,
क्या वे श्री चैतन्य महाप्रभु कभी मुझे दर्शन देंगे ?]

#6#
[जो जगन्नाथपुरी के निकटवर्ती समुद्र के तीर पर स्फूर्ति दायक
उपवनों को देखकर बारम्बार वृन्दावन की याद में व्याकुल रहते
हैं और जिनकी जिह्वा हर स्थान पर श्रीकृष्ण के नामों को लेकर 
प्रतिक्षण चलती रहती है, क्या वे श्री चैतन्यदेव फिर कभी मेरे नयन गोचर होंगे ?]

#7#
[श्री जगन्नाथदेव के निकटवर्ती मार्ग में अतिशय प्रेम की तरंगों
से स्फूर्ति पाने वाले जो नृत्योल्लास के अधीन हैं, अर्थात् श्री
जगन्नाथ की रथ यात्रा में रथ के सामने प्रेम में विभोर होकर
नृत्य करते रहते हैं, और आनन्द से नाम संकीर्त्तन करने वाले
वैष्णवों के द्वारा चारों ओर से घिरे हुए हैं, क्या वे 
श्री चैतन्यमहाप्रभु कभी मेरे नयनपथ के पथिक होंगे ?]

#8#
[अपने नेत्रों की जल धाराओं से (द्वारा) जो भूमि का अभिषेक
करते रहते हैं, और जिनका, केशर से व्याप्त नवकमल सा
श्रीअंग, कदम्ब-पुष्प जैसे घने रोमांच तथा गाढ़े पसीने से 
गीला बना रहता है, एवं जो खड़े होकर भुजा उठाकर उदण्ड
कीर्त्तन करने में सुखी रहते हैं ऐसे श्री चैतन्य महाप्रभु क्या कभी फिर मेरे दृष्टिगोचर होंगे?]

#9#
[विशुद्ध बुद्धि सौभाग्यशाली जो कोई व्यक्ति, सुदृढ़ विश्वास से
इस परम मंगलमय श्रीचैतन्याष्टक का पाठ करता है, उसके हृदय
में श्री चैतन्य महाप्रभु जी के अमल युगल चरणारविन्द स्फुरित
हो जाते हैं और परमानन्द रूपी प्रेमवन्या हमेशा लहराती रहती है।]




### 306. जगन्नाथाष्टकम् ###
कदाचित् कालिन्दीतट विपिन-संगीत-तरलो
मुदाभीरीनारी-वदनकमलास्वाद-मधुपः।
रमा-शम्भु-ब्रह्मामरपति-गणेशार्चितपदो
जगन्नाथः स्वामी नयनपथगामी भवतु मे ॥1॥


भुजे सव्ये वेणुं शिरसि शिखिपिच्छं कटि तटे
दुकूलं नेत्रान्ते सहचरि-कटाक्षं विदधते।
सदा श्रीमदृन्दावन-वसति-लीला परिचयो
जगन्नाथः स्वामी नयनपथगामी भवतु मे ॥2॥


महाम्भोधेस्तीरे कनकरुचिरे नीलशिखरे
वसन् प्रासादान्तः सहज-बलभद्रेण बलिना।
सुभद्रा-मध्यस्थः सकल-सुर-सेवावसरदो
जगन्नाथः स्वामी नयनपथगामी भवतु मे ॥3॥


कृपा-पारावारः सजल-जलद-श्रेणि-रुचिरो
रमावाणीरामः स्फुरदमल-पंके रुहमुखः।
सुरेन्द्रैराराध्यः श्रुतिगणशिखा-गीत-चरितो
जगन्नाथः स्वामी नयनपथगामी भवतु मे ॥4॥


रथारूढ़ो गच्छन् पथि मिलित-भूदेव-पटलैः
स्तुति-प्रादुर्भावं प्रतिपदमुपाकर्ण्य सदयः।
दयासिन्धुर्बन्धुः सकल जगतां सिन्धु सुतया
जगन्नाथः स्वामी नयनपथगामी भवतु मे ॥5॥


परंब्रह्मापीड़ः कुवलय-दलोत्फुल्ल-नयनो
निवासी नीलाद्रौ निहित-चरणोऽनन्त शिरसि।
रसानन्दीराधा-सरस-वपुरालिंगन-सुखो
जगन्नाथः स्वामी नयनपथगामी भवतु मे ॥6॥


न वै याचे राज्यं न च कनक-माणिक्य-विभवं
न याचेऽहं रम्यां सकल-जन-काम्यां वर वधूम्।
सदा काले काले प्रमथपतिना गीतचरितो
जगन्नाथः स्वामी नयनपथगामी भवतु मे ॥7॥


हरत्वं संसारं द्रुततरमसारं सुरपते।
हरत्वं पापानां विततिमपरां यादवपते !
अहो दीनेऽनाथे निहित-चरणो निश्चितमिदं
जगन्नाथः स्वामी नयनपथगामी भवतु मे ॥8॥

#महत्व#
जगन्नाथाष्टकं पुण्यं यः पठेत् प्रयतः शुचि।
सर्वपाप विशुद्धात्मा विष्णुलोकं स गच्छति ॥9॥


#हिंदी अर्थ#
#1#
[कभी यमुनाजी के तट पर श्री वृन्दावन में वेणुगीत में
अधीर गोपवनिताओं के मुखकमल के आनन्दपूर्वक
आस्वादन करने वाले भ्रमरस्वरूप तथा लक्ष्मी, शिव,
ब्रह्मा, इन्द्र और गणेश आदि देवताओं के द्वारा जिनके
श्री चरणकमल पूजित होते रहते हैं, वे ही श्री जगन्नाथदेव
मेरे नेत्र मार्ग के आगे दृष्टिगोचर होवें।]

#2#
[वायीं भुजा में वेणु, सिर पर मोर पंख,
कमर में पीताम्बर एवं अपने नेत्रों में सहचरियों
के कटाक्ष को धारण करने वाले तथा श्रीवृन्दावन
के विहार की लीलाओं से जो सदैव परिचित हैं,
वे ही श्रीजगन्नाथदेव मेरे नेत्रमार्ग के पथिक बन जाएँ।]

#3#
[महासमुद्र के तीर पर सुवर्ण के समान सुन्दर
नीलाचल के शिखर में अपने बड़े भाई बलिष्ठ श्री
बलदेवजी के साथ अपने मन्दिर में निवास करनेवाले
तथा सुभद्राजी जिनके मध्य में विराजमान हैं और जो
सारे देवताओं को अपनी सेवा का अवसर देते रहते हैं,
ऐसे श्री जगन्नाथ प्रभु मेरे दृष्टिगोचर हो जाएँ।]

#4#
[जो अपार करुणामय हैं, जल से भरे घने मेघ के समान
श्यामसुन्दर हैं और लक्ष्मी तथा सरस्वती के साथ विहार करने
वाले हैं एवं जिनका श्रीमुख खिले हुए निर्मल कमल के समान
है और जो समस्त देवेन्द्रों के आराधनीय हैं तथा जिनके दिव्य
चरित्र श्रुतियों में सबसे ऊपर गाए गए हैं वे ही श्री जगन्नाथ
स्वामी मेरे नेत्र मार्ग के पथिक बन जाएँ।]

#5#
[रथ में बैठकर चलते समय, मार्ग में मिलने वाले ब्राह्मणों के
द्वारा पद-पद पर अपने प्राकट्य की स्तुतियों को सुनकर जो
दया से युक्त हो जाते हैं, इसी कारणा जो दया के सिन्धु एवं
समस्त जगत के बन्धु कहलाते हैं, वे ही श्री जगन्नाथदेव श्रीलक्ष्मीदेवी
के सहित मेरे नेत्रमार्ग के पथिक बन जाएँ॥]

#6#
[जो मुकुटमणि स्वरूप परं ब्रह्म हैं, एवं जिनके दोनों नेत्र नीलकमलदल
के समान खिले हुए हैं, एवं जो नीलाचल में निवास करने वाले हैं,
और शेषजी के सिर पर अपने श्रीचरणों को स्थापित करने वाले हैं,
तथा भक्ति रस से ही आनन्दित होने वाले हैं, वे ही श्रीजगन्नाथदेव
मेरे नेत्र मार्ग के पथिक बन जाएँ।]

#7#
[(प्रसन्न होने पर) श्री जगन्नाथ भगवान् से मैं राज्य, स्वर्ण, मणि
माणिक्य वैभव को भी नहीं माँगता एवं सब लोगों के वांछनीय सुन्दरी
नारी को भी मैं नहीं चाहता, किन्तु जिनके चारु चरित्र शिवजी के
द्वारा समय-समय पर सदैव गाए जाते हैं, वे ही श्रीजगन्नाथदेव सर्वदा
मेरे नयमों में निवास करते रहें।]

#8#
[हे सुरपते ! तुम मेरे असार संसार को शीघ्र ही हर लो, हे यादवपते।
तुम मेरे भारी पापों की श्रेणीं को नष्ट कर दो, अहा ! जो दीन एवं
अनाथ के ऊपर ही अपने श्रीचरण को स्थापित करते हैं, ऐसी जिनकी
निश्चित प्रतिज्ञा है, वे ही श्री जगन्नाथ (स्वामी) भगवान् 
मेरे नेत्रों में निरन्तर निवास करें।]

#हिंदी में महत्व#
[जो व्यक्ति पवित्र एवं सावधान होकर
पुण्यमय श्री जगन्नाथाष्टक का पाठ करेगा,
वह व्यक्ति सब पापों से रहित विशुद्ध चित्तवाला
होकर विष्णु लोक को प्राप्त कर लेगा।]


### 307. दामोदराष्टकम् ###
नमामीश्वरं सच्चिदानन्दरूपं
लसत्कुण्डलं गोकुले भ्राजमानम्।
यशोदाभियोलूखलाद्धावमानं,
परामृष्टमत्यंततो द्रुत्य गोप्या ॥1॥

रुदन्तं मुहुर्नेत्रयुग्मं मृजन्तं,
करांभोजयुग्मेन सातङ्क‌नेत्रम्।
मुहुःश्वासकंप-त्रिरेखाङ्ककण्ठ,
स्थितग्रैवदामोदरं भक्तिबद्धम् ॥2॥

इतीदृक्-स्वलीलाभिरानन्दकुण्डे,
स्वघोषं निमञ्जन्तमाख्यापयन्तम्।
तदीयेशितज्ञेषु भक्तैर्जितत्वं,
पुनः प्रेमतस्तं शतावृत्ति वन्दे ॥3॥

वरं देव ! मोक्षं न मोक्षावधिं वा,
न चान्यं वृणेऽहं वरेशादपीह।
इदं ते वपुर्नाथ ! गोपालबालं,
सदा मे मनस्याविरास्तां किमन्यैः ॥4॥

इदं ते मुखाम्भोजमव्यक्त नीलै-
वृतं कुन्तलैः स्निग्ध - वक्रैश्च गोप्या।
मुहुश्चुम्बितं विम्बरक्ताधरं मे,
मनस्याविरास्तामलं लक्ष लाभैः ॥5॥

नमो देव ! दामोदरानन्त विष्णो !,
प्रसीद प्रभो ! दुःखजलाब्धिमग्नम्।
कृपादृष्टि-वृष्ट्यातिदीनं वतानुः,
गृहाणेश ! मामज्ञमेध्यक्षिदृश्यः ॥6॥

कुवेरात्मजौ बद्ध-मूत्यैव यद्वत्,
त्वया मोचितौ भक्तिभाजौ कृतौ च।
तथा प्रेम-भक्तिं स्वकां मे प्रयच्छ,
न मोक्षे ग्रहो मेऽस्ति दामोदरेह ॥7॥

नमस्तेऽस्तु-दाम्ने स्फुरद्दीप्तिधाम्ने,
त्वदीयोदरायाथ विश्वस्य धाम्ने।
नमो राधिकायै त्वदीयप्रियायै,
नमोऽनन्तलीलाय देवाय तुभ्यम् ॥8॥

#हिंदी अर्थ#
#1#
[मैं उन सच्चिदानन्दस्वरूप श्री दामोदर भगवान् को
नमस्कार करता हूँ जो कि सर्वशक्तिमान् परमेश्वर हैं
एवं सत् चित् आनन्द स्वरूप श्रीविग्रह वाले हैं। जिनके
दोनों कानों में कुण्डल शोभा पा रहे हैं तथा जो स्वयं
गोकुल में विशेष शोभायमान हैं और जो यशोदा के
भय से (माखन चोरी के समय) ओखली के ऊपर
से दौड़ रहे हैं और मां यशोदा ने भी जिनके पीछे
शीघ्रतापूर्वक दौड़कर जिनकी पीठ को पकड़ लिया है।]

#2#
[जो माता के हाथ में लाठी को देखकर रोते रोते अपने
दोनों कर कमलों से अपने दोनों नेत्रों को बारम्बार पोंछ
रहे हैं एवं नेत्रों से भयभीत लग रहे हैं और लम्बे लम्बे
श्वासों से लगातार कांप रहे हैं तथा तीन रेखाओं से अंकित
जिनके कण्ठ में स्थित मोतियों के हार भी हिल रहे हैं,
मैं उन भक्तिरूपी रस्सी में बँधने वाले दामोदर भगवान्
को नमस्कार करता हूँ।]

#3#
[जो इस प्रकार की बाल्य लीलाओं के द्वारा अपने सारे
ब्रज को आनन्द-सरोवर में गोता लगवा रहे हैं एवं अपने
ऐश्वर्य को जानने वाले ज्ञानियों के निकट, भक्तों के द्वारा
अपने पराजय के भाव को प्रकाशित करते हैं, मैं उन्हीं
दामोदर भगवान् को प्रेमपूर्वक सैकड़ों बार प्रणाम करता हूँ।]

#4#
[हे देव ! आप सब प्रकार के वरदान देने में समर्थ हैं,
तो भी मैं आपसे मोक्ष, अथवा मोक्ष से भी श्रेष्ठ श्रीवैकुण्ठलोक,
अथवा और वरणीय दूसरी किसी वस्तु की प्रार्थना नहीं करता हूँ।
मैं तो केवल यही प्रार्थना करता हूँ कि हे नाथ! मेरे हृदय में
तो आपका यह बालगोपाल स्वरूप श्रीविग्रह सदैव प्रगट होता
रहे, इससे भिन्न दूसरे वरदानों से मुझे क्या प्रयोजन है।]

#5#
[हे देव ! आपका यह जो मुखारविन्द श्यामता लिए हुए स्निग्ध
और घुंघराले केशों से ढका हुआ है तथा विम्बफल के समान
रक्तवर्ण के अधरोष्ठ से युक्त है एवं माँ यशोदा जिसको बारम्बार
चूमती रहती हैं। वही मुखारविन्द मेरे मन मन्दिर में प्रकट होकर
विराजित रहे, दूसरे लाखों प्रकार के लाभों से मुझे कोई प्रयोजन नहीं है।]

#6#
[हे देव ! हे दामोदर ! हे अनन्त ! हे सर्वव्यापक प्रभो !
आपके लिए मेरा नमस्कार है। आप मेरे ऊपर प्रसन्न हो जाइये।
मैं दुःखसमूह रूपी समुद्र में डूबा जा रहा हूँ। अतः हे सर्वेश्वर !
अपनी कृपा दृष्टि रूपी अमृत वृष्टि के द्वारा अत्यन्त दीन एवं
मतिहीन मुझको अनुगृहीत कर दीजिए एवं मेरे नेत्रों के सामने
साक्षात् प्रगट हो जाइये।]

#7#
[हे दामोदर ! आपने ऊखल से बँधे हुए श्रीविग्रह के द्वारा ही,
नलकूबर एवं मणिग्रीव नामक कुवेर के पुत्रों को जिस प्रकार विमुक्त
एवं भक्तियुक्त कर दिया था, उसी प्रकार मेरे लिए भी अपनी प्रेमभक्ति
दे दीजिए। क्योंकि मेरा आग्रह तो आपकी इस प्रेम भक्ति में ही है, किन्तु मोक्ष में नहीं है।]

#8#
[हे देव ! प्रकाशमान दीप्ति समूह के आश्रय स्वरूप आपके उदर
में बँधी हुई रज्जु के लिए एवं जगत् के आधार स्वरूप आपके उदर
को भी मेरा बारम्बार प्रणाम है। आपकी परम प्रेयसी श्रीराधिका के
लिए मेरा प्रणाम है तथा अनन्त लीलावाले देवाधिदेव आपके लिए
भी मेरा कोटि-कोटि प्रणाम है ]


### 308. चौराग्रगण्यपुरुषाष्टकम् ###
व्रजे प्रसिद्धं नवनीत चौरं,
गोपांगनानां च दुकूल चौरम्।
अनेक-जन्मार्जित-पापचौरं,
चौराग्रगण्यं पुरुषं नमामि ॥1॥

श्रीराधिकाया हृदयस्य चौरं,
नवाम्बुदश्यामलकान्ति चौरम्।
पदाश्रितानां च समस्त चौरं,
चौराग्रगण्यं पुरुषं नमामि ॥2॥

पदाश्रितं यः, अकिश्चनीकृत्य,
करोति भिक्षु पथि गेहहीनम्।
के नाप्यहो भीषण चौर ईदृग्,
दृष्टः श्रुतो व न जगत्-त्रयोऽपि ॥3॥

यदीयानामापि हरत्यशेषं,
गिरिप्रसारानपि पापराशीन्।
आश्चर्यरूपो ननु चौर ईदृग्,
दृष्टः श्रुतो वा न मया कदापि ॥4॥

धनं च मानं च तथेन्द्रियाणि,
प्राणांश्च हत्वा मम सर्वमेव।
पलायसे कुत्र धृतोऽद्य चौर,
त्वं भक्तिदाम्नासि मया निरुद्धः ॥5॥

छिनत्सि घोरे यमपाशबन्धं,
भिनत्सि भीमं भवपाशबन्धम्।
छिनत्सि सर्वस्य समस्तबन्धं,
नैवात्मनो भक्तकृतं तु बन्धम् ॥6॥

मन्मानसे तामसराशि घोरे,
कारागृहे दुःखमये निबद्धः।
लभस्व हे चौर ! हरे ! चिराय,
स्वचौर्यदोषोचितमेव दण्डम् ॥7॥

कारागृहे वस सदा हृदये मदीये,
मद्भक्ति पाशदृढ़बन्धननिश्चलः सन्।
त्वां कृष्ण हे ! प्रलयकोटिशतान्तरेऽपि,
सर्वस्य चौर ! हृदयान्नहि मोचयामि ॥8॥

#हिंदी अर्थ#
#1#
[व्रज में पृसिद्ध माखन चुराने वाले एवं गोपियों के वस्त्र (चीर) चुराने वाले, अपने भक्तों के अनेक जन्मों में किए गए पापों को चुराने वाले, उस चौराग्रगण्य पुरुष (चोरों के सरदार) को मैं नमस्कार करता हूँ।]

#2#
[श्रीमतिराधिका के हृदय को चुराने वाले, नए जलधर (बादलों) की श्यामकान्ति चुराने वाले तथा अपने श्रीचरणाश्रितों के समस्त पाप-ताप चुराने वाले, चोरों के सरदार (श्रीकृष्ण) को मैं प्रणाम करता हूँ।]

#3#
[जो अपने चरणाश्रितों को निष्किञ्चन बनाकर मार्ग में घूमने वाले बिना घरद्वार के भिखारी बना देता है, ओहो! ऐसा भयंकर चोर तो तीनों लोकों में न किसी ने देखा है और न ही सुना है।]

#4#
[जिसका नाम मात्र लेना भी पर्वत के समान विशाल पापों को जड़ से नष्ट कर देता है, ऐसा आश्चर्य रूप वाला चोर तो मैंने कभी भी कहीं न देखा है न सुना है।]

#5#
[हे चोर ! मेरे धन, मान, इन्द्रियाँ, प्राण तथा सब कुछ हरण कर कहाँ भागकर जा रहे हो ? क्योंकि मेरे द्वारा भक्ति रूपी रस्सी से आज तुम्हें रोक लिया गया है।]

#6#
[हे चोर शिरोमणे ! (आप भी कैसे हो!) यमराज के भयंकर पाशबन्धन को काट देते हो, संसार के भयंकर भव बन्धन को छिन्न-भिन्न कर देते हो और समस्त जीवों के सारे बन्धनों को भी काट देते हो, किन्तु अपने प्रेमीभक्त के द्वारा बनाए प्रेम बन्धन को नहीं काट पाते।]

#7#
[मेरा सर्वस्व चुराने वाले, हे चोर शिरोमणे ! मैंने आज तुमको अज्ञानरूपी महान अन्धकार से भी अधिक भयंकर और दुःखों के घर मेरे मन रूपी कारागार में कैद कर लिया है इसलिये अपनी चोरी करने के अपराध का उचितदण्ड दीर्घकाल तक प्राप्त करते रहो।]

#8#
[मेरा सर्वस्व चुराने वाले हे श्री कृष्ण ! मेरी भक्ति-पाश के सुदृढ़ बन्धन में निश्चिन्त होकर, मेरे हृदय रूपी कारागार में निरन्तर निवास करते रहो, क्योंकि मैं तुम्हें अपने हृदय रूपी कारागार से करोड़ों कल्पों में भी नहीं छोडूंगा।]


### 309. चौराष्टकम् ###
आदौ वकी प्राणमलौघचौरं,
बाल्ये प्रसिद्धं नवनीतचौरम्।
व्रजे चरन्तं च मृदो हि चौरं,
चौराधिपं कृष्णमहं नमामि ॥1॥

विधेः सुरेन्द्रस्य च गर्व चौरं,
गोगोपगोपीजनचित्त चौरम्।
श्रीराधिकायाहृदयस्य चौरं,
चौराधिपं कृष्णमहं नमामि ॥2॥

नागाधिराजस्य विषस्य चौरं,
श्रीसूर्यकन्याखिलकष्टचौरम्।
गोपीजनाज्ञान-दुकूल-चौरं,
चौराधिपं कृष्णमहं नमामि ॥3॥

वत्सासुरादेर्बलमान-चौरं,
पित्रोस्तथाबन्धनदुःखचौरम्।
कुब्जार्चनव्याज-मनोज-चौरं,
चौराधिपं कृष्णमहं नमामि ॥4॥

निशाचराणामथ जीव चौरं,
जीवात्मनः कल्मषसंघचौरम्।
उपासकानां च विपत्तिचौरं,
चौराधिपं कृष्णमहं नमामि ॥5॥

सुहत्सुदाम्नोह्यधनत्वचौरं,
शोकस्य गत्वा विदुरस्य चौरम्।
कृष्णापटाकर्षकगर्वचौरं,
चौराधिपं कृष्णमहं नमामि ॥6॥

युद्धे हि पार्थस्य विमोहचौरं,
पुरःस्थितानां च बलस्य चौरम्।
दिने च मायाबलसूर्य-चौरं,
चौराधिपं कृष्णमहं नमामि ॥7॥

चित्तस्य शीलस्यजनस्य चौरं,
अनेक जन्मार्जितपाप चौरम्।
दास्यं गतानां च समस्त चौरं,
चौराधिपं कृष्णमहं नमामि ॥8॥

#हिंदी अर्थ#
#1#
[सबसे प्रथम पूतना के प्राण व पापराशि को चुराने वाले, बाल्यकाल में माखन चुरानेवाले, ब्रजभूमि में विचरण करते समय मृत्तिका (मिट्टी) चुराने वाले ऐसे प्रसिद्ध चौराधिसम्राट श्रीकृष्ण को मैं नमस्कार करता हूँ।]

#2#
[ब्रह्मा और इन्द्र के घमण्ड को चुराने वाले, गो, गोप व गोपियों के चित्त को चुराने वाले, श्रीमतिराधिका के हृदय को चुराने वाले चौराधिपति श्रीकृष्ण को मैं प्रणाम करता हूँ।]

#3#
[सर्पराज कालियनाग के विष को चुराने वाले, श्री यमुनाजी के समस्त कष्टों को चुराने वाले तथा गोपियों के अज्ञानरूपी चीर को चुराने वाले ऐसे चौराधिपति श्रीकृष्ण को मेरा नमस्कार है।]

#4#
[वत्सासुरादि दैत्यों के बल और अभिमान को चुराने वाले, कंस के कारागार में बन्द माता पिता के बन्धन रूपी दुःख को चुराने वाले और अपने पूजन के बहाने कुब्जा के मनोज को चुराने वाले चौराधिपति श्री कृष्ण को मैं प्रणाम करता हूँ।]

#5#
[निशाचरों के प्राणों को चुराने वाले, जीवात्माओं के पाप समूहों को चुराने वाले तथा अपने उपासकों की विपत्तियों को चुराने वाले चौराधिपति श्रीकृष्ण को मेरा नमस्कार है।]

#6#
[अपने मित्र सुदामा की निर्धनता को चुराने वाले, विदुर के घर जाकर उनके शोक को चुराने वाले और द्रोपदी के चीर हरने वाले दुष्ट दुःशासन के गर्व को चुरानेवाले चौराधिपति श्रीकृष्ण को मैं प्रणाम करता हूँ।]

#7#
[महाभारत युद्ध में गीता ज्ञान देकर अर्जुन के विशाल मोह को चुराने वाले, युद्धस्थल में अपने सामने खड़े हुए सैनिकों के बल को चुराने वाले एवं जयद्रथ वध के दिन अपनी माया बल से सूर्य को चुराने वाले चौराधि सम्राट श्रीकृष्ण को मैं प्रणाम करता हूँ।]

#8#
[भक्तों के चित्त और शील को चुराने वाले, अनेक जन्मों के संग्रहीत पापों को चुराने वाले एवं अपने सेवकों के सारे पाप-ताप चुराने वाले चौराधिपति श्रीकृष्ण को मैं नमस्कार करता हूँ।]


### 310. श्री दशावतार स्तोत्रम् ###
प्रलयपयोधिजले धृतवानसि वेदं,
विहित वहित्र-चरित्रमखेदम्।
केशव ! धृतमीनशरीर ! जय जगदीश हरे ॥1॥

क्षितिरिह विपुलतरे तिष्ठति तव पृष्ठे,
धरणि धरणकिण-चक्रगरिष्ठे।
केशव ! धृतमीनशरीर ! जय जगदीश हरे ॥2॥

वसति दशन शिखरे धरणी तव लग्ना,
शशिनि कलंककलेव निमग्ना।
केशव ! धृतशूकररूप ! जय जगदीश हरे ॥3॥

तव करकमलवरे नखमद्भुत श्रृंगं,
दलित हिरण्यकशिपुतनु भृंगम्।
केशव ! धृतनरहरिरूप ! जय जगदीश हरे ॥4॥

छलयसि विक्रमणे बलिमद्भुत वामन,
पदनख नीरजनित जन पावन।
केशव ! धृतवामनरूप ! जय जगदीश हरे ॥5॥

क्षत्रियरुधिरमये जगदपगतपापं,
स्नपयसि पयसि शमितभवतापम्।
केशव ! धृतभृगुपतिरूप ! जय जगदीश हरे ॥6॥

वितरसि दिक्षु रणे दिक्पतिकमनीयं,
दशमुख मौलिवलिं रमणीयम्।
केशव ! धृतरामशरीर ! जय जगदीश हरे ॥7॥

वहसि वपुषि विशदे वसनं जलदाभं,
हलहतिभीतिमिलित-यमुनाभं।
केशव ! धृतहलधररूप ! जय जगदीश हरे ॥8॥

निन्दसि यज्ञविधेरहह श्रुतिजातम्,
सदयहृदयदर्शितपशुघातम्।
केशव ! धृतबुद्धशरीर ! जय जगदीश हरे ॥9॥

म्लेच्छनिवहनिधने कलयसि करवालम्,
धूमकेतुमिव किमपि करालम्।
केशव ! धृतकल्किशरीर ! जय जगदीश हरे ॥10॥

श्रीजयदेवकवेरिदमुदितमुदारम्,
श्रृणु सुखदं सुभदं भवसारम्।
केशव ! धृतदशविधरूप ! जय जगदीश हरे ॥11॥

#हिंदी अर्थ#
#1#
[प्रलयकालीन समुद्र के जल में हयग्रीव नाम के दैत्य को मारकर वेदों का उद्धार तो तुमने ही किया है एवं उसी समय सप्त ऋषियों के सहित सत्यव्रत नामक राजर्षि को अनायास धारण करने के लिए नौका का सा चरित्र करने वाले, हे केशव ! हे मीन का शरीर धारण करने वाले भक्तों का क्लेश हरने वाले जगदीश आपकी जय हो।]

#2#
[पृथ्वी के धारण करने से या समुद्रमंथन के समय मन्दराचल के धारण करने से सूखे व्रण समूह से अति ही कठिन एवं अत्यन्त विशाल आपके पृष्ठ भाग पर पृथ्वी धारण करने के लिए, हे केशव ! आपने कच्छप का शरीर धारण किया, ऐसे भक्तों को सुख देने वाले जगदीश्वर आपकी जय हो।]

#3#
[आपने दाँतों के अग्रभाग में रखी हुई पृथ्वी, चन्द्रमा में निमग्न हुई कलंक की कला के समान निवास कर (स्थित कर) हे केशव ! हे वाराह रूप धारण करने वाले जगदीश्वर आपकी जय हो।]

#4#
[हे केशव ! आपके श्रेष्ठ कर-कमल में विचित्र अग्रभाग वाला एक नख है, जिसने हिरण्यकशिपु के शरीर रूपी भ्रमर को विदीर्ण कर दिया था। ऐसे भक्तों का कष्ट हरने के लिए श्रीनृसिंह रूप धारण करने वाले, श्रीहरि आपकी जय हो।]

#5#
[हे केशव ! बलि महाराज द्वारा दान दी हुई पृथ्वी को नापते समय (बलि) को छलने के लिए, अद्भुत वामन रूप धारण करने वाले तथा उसी रूप के श्रीचरण नख से प्रकट हुए गंगाजल से सदा जग-जीवों को पवित्र करने वाले, भक्तों का अहंकार हरने वाले ऐसे श्रीवामन रूप धारण करने वाले हे जगदीश्वर ! आपकी जय हो।]

#6#
[अभक्त ब्राह्मण रूपी क्षत्रियों के रुधिर मय जल में (कुरुक्षेत्र में) सारे संसार को स्नान कराकर उनको पाप एवं सन्ताप से रहित बनाने वाले, श्रीपरशुराम रूप धारण करने वाले, हे केशव ! हे जगदीश्वर आपकी जय हो]

#7#
[लंका की रणभूमि में दशों दिक्पालों को वाञ्छित रावण के सुन्दर क्रीटों से सजे मस्तकों का उपहार वितरण करने वाले, श्रीरामचन्द्र का श्री विग्रह धारण करने वाले, हे हरि ! हे जगदीश्वर आपकी जय हो।]

#8#
[हे हल को धारण करने वाले श्रीकृष्ण ! आपने गौर शरीर पर मेघ के समान नीलाम्बर धारण किया है, जो हल के डर से आई हुई यमुना के सदृश प्रतीत होता है, हे जगदीश ! हे हरि ! आपकी जय हो।]

#9#
[बुद्ध रूप धारण करने वाले श्रीकृष्ण ! आपने पशु-हिंसा विषयक श्रुतियों की निन्दा की है, दयायुक्त अन्तःकरण वाले जगदीश, हे हरि ! आपकी जय हो।]

#10#
[हे हरि, हे जगदीश ! आपने म्लेच्छों के वध के लिए धूमकेतु के समान अपूर्व तलवार धारण की है, हे कल्कि अवतारी श्रीकृष्ण आपकी जय हो ]

#11#
[हे दशविध रूप धारण करने वाले श्रीकृष्ण ! आपकी जय हो, और हे भक्तजनो ! श्री जयदेव कविरचित यह मनोहर, सुख तथा कल्याण देने वाला संसार का तत्त्व स्वरूप स्तोत्र श्रवण करो ]


### 311. मङ्गलगीतम् ###
श्रितकमलाकुचमण्डल ! धृत कुण्डल ! ए !
कलितललितवनमाल ! जय जय देव ! हरे ॥1॥

दिनमणिमण्डलमण्डन ! भवखण्डन ! ए!
मुनिजनमानस हंस ! जय जय देव ! हरे ॥2॥

कालियविषधरगञ्जन ! जनरञ्जन ! ए !
यदुकुलनलिनदिनेश ! जय जय देव ! हरे ॥3॥

मधु-मुर-नरक-विनाशन ! गरुड़ासन ! ए!
सुरकुलकेलिनिदान ! जय जय देव ! हरे ॥4॥

अमलकमलदललोचन ! भवमोचन ! ए !
त्रिभुवन-भवन-निधान ! जय जय देव ! हरे ॥5॥

जनकसुताकृतभूषण ! जित दूषण ! ए !
समरशमितदशकण्ठ ! जय जय देव ! हरे ॥6॥

अभिनवजलधरसुन्दर ! धृत मन्दर ! ए!
श्रीमुखचन्द्रचकोर ! जय जय देव ! हरे 7॥

तव चरणे प्रण ! वयमिति भावय ए!
कुरु कुशलं प्रणतेषु ! जय जय देव ! हरे ॥8॥

श्रीजयदेवकवेरिदं, कुरुते मुदम्।
मङ्गलमुज्ज्वलगीतं ! जय जय देव ! हरे ॥9॥

#हिंदी अर्थ#
#1#
[हे कमला के अर्थात् सर्वलक्ष्मीमयी श्रीराधिका के पयोधरमण्डल (स्तनमण्डल) का आश्रय लेने वाले ! हे मकराकृत कुण्डल व मनोहर वनमाला धारण करने वाले, देव ! हरे ! आपकी बार-बार जय हो।]

#2#
[हे सूर्यमण्डल को विभूषित करने वाले ! भव बन्धन का छेदन करने वाले ! मननशील मुनियों के मनरूपी सरोवर में विहरण करने वाले हंस स्वरूप देव हरे ! आपकी बारम्बार जय हो ]

#3#
[हे कालियनाग के मद का मर्दन कर, ब्रजवासियों का मनोरञ्जन करने वाले ! यदुकुलरूपी कमल को विकसित करने के लिए सूर्य सदृश हे देव ! हे हरि ! आपकी अनेक बार जय हो।]

#4#
[मधुदैत्य, मुर दैत्य एवं नरकासुर का विनाश करने वाले ! हे गरुड़ पर बैठनेवाले और देवताओं की क्रीड़ा के आदिस्वरूप ! हे देव ! हे हरि आपकी बारम्बार जय हो।]

#5#
[हे निर्मल कमलदल के समान विशाल नेत्रों वाले ! संसार सागर से उद्धार करने वाले ! त्रिभुवन रूप भवन के आधार स्वरूप हे देव ! हे हरि आपकी बारम्बार जय हो।]

#6#
[हे देव ! रामावतार में जानकी जी को विभूषित करने व दूषण नाम के राक्षस को जीतने वाले तथा युद्ध में रावण को परास्त करने वाले हे हरि ! आपकी बारम्बार जय हो, जय हो।]

#7#
[नए मेघ के समान वर्णवाले श्री श्यामसुन्दर ! मन्दराचल को धारण करने वाले तथा श्रीराधा के मुखचन्द्र पर आसक्त होने वाले चकोर स्वरूप हे देव ! हे हरि ! आपकी जय हो, जय हो।]

#8#
[हे जयदेव के संकट हरने वाले प्रभो ! हम सब भक्त आपके श्रीचरणों में विनम्र भाव से पड़े हुए हैं, यह विचार कर आप अपने विनम्र भक्तों का कल्याणविधान कीजिए नाथ।]

#9#
[श्री जयदेव कवि द्वारा विनिर्मित यह मंगलमय निर्मलगीत आपकी प्रसन्नता सम्पादन करता रहे अथवा इसके श्रवण कीर्तन करने वाले भक्तों को हर्षित करता रहे, ऐसे हे हरि ! हे देव ! आपकी बारम्बार जय हो।]


### 312 गोवर्धनवास प्रार्थनादशकम् ###
निजपतिभुजदण्डच्छत्रभावं प्रपद्य,
प्रतिहतमदधृष्टोद्दण्डदेवेन्द्रगर्व।
अतुलपृथुल शैलश्रेणिभूप ! प्रियं मे,
निज-निकट-निवासं देहि गोवर्धन ! त्वम् ॥1॥

प्रमदमदनलीलाः कन्दरे कन्दरे ते,
रचयति नवयूनोर्द्धन्द्रमस्मिन्नमन्दम्।
इति किल कलनार्थ लग्नकस्तद्वयोर्मे,
निज-निकट-निवासं देहि गोवर्धन ! त्वम् ॥2॥

अनुपम-मणिवेदी-रत्नसिंहासनोर्वी,
रुहझर-दरसानुद्रोणि-संघेषु रंगैः।
सहबल-सखिभिः संखलयन् स्वप्रियं मे,
निज-निकट-निवासं देहि गोवर्धन ! त्वम् ॥3॥

रसनिधि-नवयूनोः साक्षिणीं दान केले,
द्युतिपरिमलविद्धां श्यामवेदीं प्रकाश्य।
रसिकवरकुलानां मोदमास्फालयन्मे,
निज-निकट-निवासं देहि गोवर्धन ! त्वम् ॥4॥

हरिदयितमपूर्वं राधिका-कुण्डमात्म,
प्रियसखमिह कण्ठे नर्मणाऽऽलिंग्य गुप्तः।
नवयुवयुग-खेलास्तत्र पश्यन् रहो मे,
निज-निकट-निवासं देहि गोवर्धन ! त्वम् ॥5॥

स्थल-जल-तल-शष्पैर्भूरुहच्छायया च,
प्रतिपदमनुकालं हन्त संवर्धयन् गाः।
त्रिजगति निजगोत्रं सार्थकं ख्यापयन्मे,
निज-निकट-निवासं देहि गोवर्धन ! त्वम् ॥6॥

सुरपतिकृत-दीर्घद्रोहतो गोष्ठरक्षां,
तव नव-गृहरूपस्यान्तरे कुर्वतैव।
अघबक-रिपुणोच्चैर्दत्तमान ! द्रुतं मे,
निज-निकट-निवासं देहि गोवर्धन ! त्वम् ॥7॥

गिरिनृप ! हरिदास श्रेणिवर्येति-नामा-,
मृतमिदमुदितं श्रीराधिकावक्त्रचन्द्रात्।
व्रजनव-तिलकत्वे क्लृप्त ! वेदैः स्फुटं में,
निज-निकट-निवासं देहि गोवर्धन ! त्वम् ॥8॥

#हिंदी अर्थ#
#1#
[अपने स्वामी श्रीकृष्ण के भुजा रूपी दण्ड के ऊपर छत्र की भाँति रहकर, ऐश्वर्य के मद से धृष्ट एवं उदण्ड इन्दु के गर्व को चूर्ण करने वाले हे अतुलनीय पर्वतों से भी श्रेष्ठ श्री गोवर्धन ! आप मुझे अपने निकट निवास दीजिए।]

#2#
[नवयुवक के समान श्रीराधाकृष्ण की युगल जोड़ी आपकी प्रत्येक कन्दरा में आनंदमयी लीलाओं को जो विशेष भाव से होती रहती हैं, मुझे उन लीलाओं को देखने के लिए हे गोवर्धन, ! आप मुझे अपने निकट ही निवास दे दीजिए।]

#3#
[अपने प्यारे श्रीकृष्ण को अपनी अनुपम मणिमयी वेदियों पर, रत्नमय सिंहासन पर, वृक्षों के नीचे एवं झरनों में, दरारों में, शिखरों के ऊपर तथा गुफाओं की श्रेणी में, बलदेव एवं श्रीदामा आदि सखाओं को कौतुकपूर्वक क्रीड़ा करते हुए प्रसन्न करते रहते हो, इसलिए हे गोवर्धन ! आप मुझे अपने निकट ही निवास स्थान दे दीजिए।]

#4#
[रसमय नवयुवक श्रीराधाकृष्ण की दानकेलि की साक्षिणीं और कान्ति तथा मनोहर गन्ध से युक्त श्यामवेदी को प्रकाशित करके रसिक श्रेष्ठ श्रीकृष्ण भक्तों के आनन्द को बढ़ाते हुए विद्यमान होने के कारण हे गोवर्धन मुझे अपने निकट में निवास स्थान दे दीजिए।]

#5#
[श्री गोवर्धन के निकट बहुत से स्थान हैं, वहां पर रहने की इच्छा है? तो कहा है - मुझे अपने पास राधाकुण्ड में निवास दे दीजिए। क्योंकि श्रीराधाकुण्ड श्रीकृष्ण का अतिशय प्रिय है। इसलिए अनुपम है और आपका प्यारा सखा है। इसी कारण आप उस राधाकुण्ड को परिहास पूर्वक गले लगाकर उसी राधाकुण्ड में गुप्त होकर नवयुवक श्रीराधाकृष्ण की लीलाओं को देखते रहते हैं। मेरे लिए भी वहीं पर उन लीलाओं को देखने के लिए, अपने निकट हे गोवर्धन ! निवास स्थल दे दीजिए।]

#6#
[स्थल, जल, तल, तृण एवं वृक्षों की छाया से प्रतिक्षण पग-पग पर गायों की वृद्धि करते हुए 'गाः - वर्धयतीति' इस व्युत्पति के अनुसार अपने गोवर्धन नाम को तीनों लोकों में विख्यात करते रहते हो, इसलिए आपके निकट निवास होने से गोचारण के लिए जाने वाले श्रीकृष्ण का दर्शन सुलभ होने से हे गोवर्धन ! अपने निकट मुझे निवास दे दीजिए।]

#7#
[नये गृहरूप आपके भीतर स्थापित किये हुए ब्रज की, इन्द्र के द्वारा किये गये विशाल द्रोह से रक्षा करते हुए अघासुर-वकासुर का वध करने वाले श्रीकृष्ण ने आपके लिए विशेष सम्मान दिया है। श्रीकृष्ण का यह स्वभाव है कि अपने द्वारा सम्मानित जन के निकट निवास करने वाले अयोग्य जन पर भी कृपा कर देते हैं; इसलिए हे गोवर्धन ! मुझे अपने निकट में निवास दे दीजिए।]

#8#
[हे गिरिराजजी महाराज ! आप हरिदासों की श्रेणी में श्रेष्ठ हो, यह नाम रूपी अमृत प्रगट हुआ है, इसलिए सारे वेदों ने आपको ब्रज के अभिनव तिलक रूप से प्रतिष्ठित किया है, यह बात स्पष्ट है। इसलिए 'अधिकस्याधिकं फलम्' इस न्याय के अनुसार श्रेष्ठतम के निकट निवास करना ही उत्तम है। इसलिए हे गोवर्धन ! मुझे अपने निकट में ही निवास स्थान प्रदान कर दीजिये]


### 313. राधिकाष्टकम् ###
कुंकुमाक्त-काञ्चनाब्ज-गर्वहारि-गौरभा,
पीतनाञ्चिताब्जगन्ध-कीर्त्तिनिन्दि-सौरभा।
बल्लवेश-सूनु-सर्ववाञ्छितार्थ-साधिका,
महामात्मपादपद्म-दास्यदास्तु राधिका ॥1॥

कौरविन्दकान्ति-निन्दि-चित्रपट्टशाटिका,
कृष्ण-मत्तभृंग-केलि-फुल्ल पुष्पवाटिका।
कृष्ण-नित्य-संगमार्थ्य-पद्मबन्धु-राधिका,
महामात्मपादपद्म-दास्यदास्तु राधिका ॥2॥

सौकुमार्य-सृष्ट-पल्लवालि-कीर्त्ति-निग्रहा,
चन्द्र-चन्दनोत्पलेन्दु-सेव्य-शीतविग्रहा।
स्वाभिमर्श-बल्लवीश कामताप-बाधिका,
महामात्मपादपद्म-दास्यदास्तु राधिका ॥3॥

विश्ववन्द्य-यौवताभिवन्दितापि या रमा,
रूप-नव्य-यौवनादि-सम्पदा न यत्समा।
शीलहाई-लीलया च सा यतोऽस्ति नाधिका,
महामात्मपादपद्म-दास्यदास्तु राधिका ॥4॥

रासलास्य-गीतनर्म-सत्कलालि-पण्डिता,
प्रेमरम्य-रूप-वेश-सद्गुणालि-मण्डिता।
विश्वनव्यगोपयोषिदालितोऽपि याधिका,
महामात्मपादपद्म-दास्यदास्तु राधिका ॥5॥

नित्यनव्यरूप-केलि-कृष्णभाव-सम्पदा,
कृष्ण-रागबन्धगोप-यौवतेषु कम्पदा।
कृष्णरूपवेश-केलिमग्न-सत्समाधिका,
महामात्मपादपद्म-दास्यदास्तु राधिका ॥6॥

स्वेद-कम्प-कण्टकाश्रु-गद्गदादि-संचिता-,
मर्ष-हर्ष-वामतादि-भावभूषणाञ्चिता।
कृष्ण-नेत्र-तोषि-रत्न-मण्डनालि-दाधिका,
महामात्मपादपद्म-दास्यदास्तु राधिका ॥7॥

या क्षणार्द्ध कृष्णविप्रयोग-सन्ततोदिता-,
नेकदैन्य-चापलादि-भाववृन्द-मोदिता।
यत्नलब्ध-कृष्णसंग-निर्गताखिलाधिका,
महामात्मपादपद्म-दास्यदास्तु राधिका ॥8॥

अष्टकेन यस्त्वनेन नौति कृष्णवल्लभा,
दर्शनेऽपि शैलजादि-योषिदालि-दुर्लभाम्।
कृष्णसंग-नन्दितात्म-दास्य-सीधु-भाजनं,
तं करोति नन्दितालि-सञ्चयाशु सा जनम् ॥9॥

#हिंदी अर्थ#
#1#
[जिनके अंग की गौरकान्ति कुंकुमलिप्त स्वर्णकमल के गर्व को हरण कर लेती है, जिनका अंग-सौरभ कुंकुमयुक्त पद्म के सुगन्ध की कीर्ति का तिरस्कार करता है, तथा जो व्रजराज-नन्दन श्रीकृष्ण की समस्त वांछित विषयों की पूर्ति करने वाली हैं, वे ही श्रीराधिका मुझे अपने चरणकमलों का दास्य प्रदान करें।]

#2#
[जिनकी कौशेय साड़ी प्रवाल (मूंगा) का तिरस्कार करती है, जो कृष्णरूप मत्त भ्रमर के निमित्त पुष्पवन स्वरूपा हैं तथा जो कृष्णमिलन के लिए नित्य पद्मबन्धु सूर्यदेव की आराधना किया करतीं हैं, वे ही श्रीराधिका मुझे अपने चरण कमल का दास्य प्रदान करें।]

#3#
[जिन्होंने अपनी सुकुमारता द्वारा पल्लव श्रेणियों की कीर्ति के अपमान की सृष्टि की है, जिनके सुशीतल अंग की सेवा चन्द्र, चन्दन, कमल और कर्पूरादि समस्त शीतल वस्तुएँ करती हैं तथा जो अपने अंग के स्पर्श द्वारा गोपीपति श्रीकृष्ण के कन्दर्पताप को निवारण करती हैं, वे ही श्रीराधिका मुझे अपने चरणकमलों का दास्य प्रदान करें।]

#4#
[जिस लक्ष्मी के रूप, नव-यौवनादि सम्पत्ति का अवलोकन करके विश्व की रमणीगण उनका अभिवादन करती हैं ऐसी सद्भाग्यवती लक्ष्मी भी रूप, यौवन, शील, गुण, लीलादि सम्पत्ति में जिनके समान नहीं हैं, तथा इस जगत् में जिनसे अधिक रूप-गुण सम्पन्ना कोई रमणी नहीं है, वे ही श्रीराधिका मुझे अपने चरणकमलों का दास्य प्रदान करें।]

#5#
[ जो रास में नृत्य, गीत, परिहास, वैदग्धी की नाना विधाओं में परम पण्डिता हैं, जो प्रेम के द्वारा रमणीय रूप-वेश व सद्‌गुणावली से सुशोभिता हैं और जो विश्वविख्यात नवीन व्रजसुन्दरियों से भी अधिक हैं, वे ही श्रीराधिका मुझे अपने चरणकमलों का दास्य प्रदान करें।]

#6#
[ जो अपने नित्य नवीन रूप, केलि व कृष्णभाव (कृष्ण में प्रेमभाव या अपने में श्रीकृष्ण के प्रेमभाव) सम्पत्ति के द्वारा श्रीकृष्ण में बद्ध प्रेमवती व्रजबालाओं को कम्पित कर देती हैं (स्वपक्षाओं को हर्ष से और विपक्षाओं को दुःख से) तथा श्रीकृष्ण के वेश-रूप व केलि में जिनके चित्त की नित्य समाधि लगी रहती है, वे ही श्रीराधिका मुझे अपने चरणकमलों का दास्य प्रदान करें।]

#7#
[ जो स्वेद, कम्प, पुलक, अश्रु, गद्गद स्वरादि सात्विक विकारों द्वारा संयुक्त हैं, क्रोध, हर्ष व वामता आदि भावभूषणों से विभूषित हैं तथा जिन्होंने श्रीकृष्ण के लोचनानन्द-दायक, रत्नालंकारों को धारण कर रखा है, वे ही श्रीराधिका मुझे अपने चरणकमलों का दास्य प्रदान करें।]

#8#
[जो क्षणार्द्ध काल के लिए श्रीकृष्ण के वियोग में अतिशय दुःखित हो जाती हैं और उस समय दैन्य, चापल्यादि संचारी भावों द्वारा आमोदित हो जाती हैं तथा दूती प्रेरणादि प्रयत्न द्वारा श्रीकृष्ण का संग प्राप्त करके अपनी समस्त मनोव्यथा को जो शान्त करतीं हैं, वे ही श्रीराधिका मुझे अपने चरणकमलों का दास्य प्रदान करें।]

#9#
[जो व्यक्ति इस अष्टक द्वारा पार्वती आदि देवियों के लिए भी दुर्लभ-दर्शन श्रीराधा की स्तुति करता है, श्रीराधिका अपनी सखियों को आनन्दित करती हुई एवं स्वयं भी श्रीकृष्ण के सहित आनन्दित होती हैं। उस व्यक्ति को शीघ्र ही अपने दास्यामृत का पात्र बना लेती हैं।]


### 314. कृष्णाष्टकम् ###
भजे व्रजैकमण्डनं समस्तपाप-खण्डनं,
स्वभक्तचितरञ्जनं सदैव नन्दनन्दनम्।
सुपिच्छगुच्छमस्तकं सुनादवेणुहस्तकं,
अनंगरंगसागरं नमामि कृष्णनागरम् ॥1॥

मनोजगर्वमोचनं विशाललोललोचनं,
विधूतगोपशोचनं नमामि पद्मलोचनम्।
करारविन्द भूधरं स्मितावलोकसुन्दरं,
महेन्द्रमानदारणं नमामि कृष्णवारणम् ॥2॥

कदम्बसूनकुण्डलं सुचारुगण्डमण्डलं,
व्रजांगनैकवल्लभं नमामि कृष्णदुर्लभम्।
यशोदया समोदया सगोपया सनन्दया,
युतं सुखैकदायकं नमामि गोपनायकम् ॥3॥

सदैव पादपंकजं मदीयमानसे निजं,
दधानमुत्तमालकं नमामि नन्दबालकम्।
समस्तदोषशोषणं समस्त-लोकपोषणं,
समस्तगोपमानसं नमामि कृष्णलालसम् ॥4॥

भुवो भरावतारकं भवाब्धिकर्णधारकं,
यशोमतीकिशोरकं नमामि दुग्धचोरकम्।
दृगन्तक्रान्त भंगिनं सदा सदालिसंगिनं,
दिने दिने नवं नवं नमामि नन्दसम्भवम् ॥5॥

गुणाकरं सुखाकरं कृपाकरं कृपावरं,
सुरद्विषन्निकन्दनं नमामि गोपनन्दनम्।
नवीनगोपनागरं नवीनकेलि-लम्पटं,
नमामि मेघसुन्दरं तड़ित्प्रभालसत्पटम् ॥6॥

समस्त गोपनन्दनं हृदम्बुजैकमोहनं,
नमामि कुञ्जमध्यगं प्रसन्न भानुशोभनम्।
निकामकामदायकं दृगन्त-चारुसायकं,
रसालवेणुगायकं नमामि कुञ्जनायकम् ॥7॥

विदग्धगोपिकामनो-मनोज्ञतल्पशायिनं,
नमामि मुञ्जकानने प्रवद्धवहिपायिनम्।
यदा तदा यथा तथा तथैव कृष्णसत्कथा,
मया सदैव गीयतां तथा कृपा विधीयताम् ॥8॥

प्रमाणिकाष्टकद्वयं जपत्यधीत्य यः पुमान्,
भवेत्स नन्दनन्दने भवे भवे सुभक्तिमान् ॥9॥

#हिंदी अर्थ#
#1#
[श्री व्रज के एक मात्र भूषण स्वरूप श्री नन्दनन्दन का मैं सदा ही स्मरण करता हूँ, जो समस्त पापों के नाशक हैं। जिनके मस्तक पर मोर पुच्छ का मुकुट है एवं हाथ में जिन्होंने मधुर ध्वनिकारी वेणु धारण कर रखा है, जो अनंग केलि के सागर हैं, उन चतुर शिरोमणि श्री कृष्ण को मैं प्रणाम करता हूँ।]

#2#
[जिनके विशाल चंचल लोचन कामदेव के गर्व को तथा गोपवृन्द के समस्त दुःख-शोक को विनाश करने वाले हैं, उन कमलनयन श्री कृष्ण को मैं प्रणाम करता हूँ, जिन्होंने श्रीगिरिराज को कर-कमल पर धारण किया एवं सुन्दर मन्द-मुसकानपूर्ण दृष्टि से इन्द्र का मान चूर-चूर कर दिया, उन श्री कृष्ण की मैं वन्दना करता हूँ।]

#3#
[कदम्ब-पुष्प के कुण्डलों से जिनके सुचारु कपोल शोभित हो रहे हैं, व्रजांगनाओं के एक मात्र प्राण-वल्लभ, सुरनरमुनि दुर्लभ उन श्री कृष्ण को मैं प्रणाम करता हूँ। गोपियों और श्रीनन्दराज के सहित श्री यशोदा को सहर्ष सुख प्रदान करने वाले गोपनायक श्रीकृष्ण को मैं नमस्कार करता हूँ।]

#4#
[मुक्ता-मालाधारी श्रीनन्दकुमार के चरणकमलों को सदा अपने हृदय पर धारण करते हुए मैं उन्हें नमस्कार करता हूँ। समस्त दोषहारी, समस्त लोक-रक्षक समस्त गोपों के हृदय अनुरागमूर्ति श्रीकृष्ण को मैं प्रणाम करता हूँ।]

#5#
[पृथ्वी का भार हरने के लिये अवतीर्ण, भवसागर के कर्णधार, यशोमति-किशोर दधिचोर को मेरा प्रणाम है। नेत्रकटाक्षभंगी द्वारा सदा नित्य-व्रजांगनाओं के संगी, हर क्षण नव-नव-अनुभूतियुक्त श्रीनन्दनन्दन को मेरा प्रणाम है। ]

#6#
[गुण-निधान, सुख-निधान, कृपा-निधान एवं कृपावर प्रदाता, असुर- विनाशक श्रीनन्दलाल की मैं वन्दना करता हूँ। नवीन गोपनागर, नवीन के लिलम्पट, सुन्दर जलधर शरीर पर विद्युतप्रभा युक्त पीताम्बरधारी श्री कृष्ण को मैं प्रणाम करता हूँ।]

#7#
[समस्त गोपबालक-हृदयकमल आकर्षक, निकुंज में प्रफुल्लित रमणियों से शोभित श्री राधारमण को मेरा प्रणाम है। सुन्दर नेत्रकटाक्ष वाणों से अत्यधिक प्रेमप्रदान करने वाले एवं मधुर वेणुगायक श्री कुँजनायक की मैं वन्दना करता हूँ।]

#8#
[विदग्ध गोपिकाओं की मनोहर मनशय्या पर शयन करने वाले तथा मुञ्जवन में लगी भारी अग्नि को पान करने वाले उन श्रीकृष्ण की लीला-कथा को जब कभी, जैसे-तैसे मैं सदा गायन करता रहूँ और तभी उसी प्रकार उनकी कृपा को प्राप्त करता रहूँ।]

#9#
[इस श्रीकृष्णाष्टक को जो व्यक्ति मननपूर्वक नित्य पाठ करता है, वह जहाँ भी रहे उसे वहाँ भगवान् श्री नन्दनन्दन-कृष्ण में विशुद्ध भक्ति की प्राप्ति होती है।]


### 315. श्री शिक्षाष्टकम् ###
चेतोदर्पणमार्जनं भव-महादावाग्नि-निर्वापणं
श्रेयः कैरव-चन्द्रिका-वितरणं विद्यावधू-जीवनम्।
आनन्दाम्बुधि-वर्द्धनं प्रतिपदं पूर्णामृतास्वादनं
सर्वात्म-स्नपनं परं विजयते श्रीकृष्ण-संकीर्तनम् ॥१॥

#2#
नाम्नामकारि बहुधा निज-सर्व-शक्ति-
स्तत्रार्पिता नियमितः स्मरणे न कालः।
एतादृशी तव कृपा भगवन्ममापि
दुर्दैव-मीदृशमिहाजनि नानुरागः ॥२॥

#3#
तृणादपि सुनीचेन तरोरिव सहिष्णुना।
अमानिना मानदेन कीर्त्तनीयः सदा हरिः ॥३॥

#4#
न धनं न जनं न सुन्दरीं, कवितां वा जगदीश कामये।
मम जन्मनि जन्मनीश्वरे, भवताद्भक्तिरहैतुकी त्वयि ॥४॥

#5#
अयि नन्दतनुज! किंकरं पतितं मां विषमे भवाम्बुधौ।
कृपया तव पादपंकजस्थितधूलीसदृशं विचिन्तय ॥५॥

#6#
नयनं गलदश्रुधारया वदनं गदगद रुद्धयागिरा।
पुलकैर्निचितं वपुः कदा तव नामग्रहणे भविष्यति ॥६॥

#7#
युगायितं निमेषेण चक्षुषा प्रावृषायितम्।
शून्यायितं जगत्सर्वं गोविन्दविरहेण मे ॥७॥

#8#
आश्लिष्य वा पादरतां पिनष्टु
मामदर्शनान्मर्महतां करोतु वा।
यथा तथा वा विदधातु लम्पटो
मत्प्राणनाथस्तु स एव नापरः ॥८॥

#हिंदी अर्थ#
#1#
[श्रीकृष्ण-संकीर्तन की परम विजय हो, जो चित्त रूपी दर्पण को स्वच्छ करने वाला है, भव-महादावाग्नि (जन्म-मृत्यु रूपी संसार की अग्नि) को बुझाने वाला है, कल्याण रूपी कुमुद को खिलाने वाली चन्द्रिका (चाँदनी) का वितरण करने वाला है, विद्या-वधू का जीवन है, आनन्द के समुद्र को बढ़ाने वाला है, पग-पग पर पूर्ण अमृत का आस्वादन कराने वाला है और समस्त आत्मा को शीतल (स्नान) कराने वाला है।]

#2#
[हे भगवन्! आपने अपने नामों में अपनी समस्त शक्तियाँ अर्पित कर दी हैं और उनके स्मरण में कोई काल का नियम भी नहीं रखा है। आपकी ऐसी कृपा है, किन्तु मेरा ऐसा दुर्भाग्य है कि ऐसे सुलभ नाम में भी मेरा अनुराग उत्पन्न नहीं हुआ।]

#3#
[तृण से भी अधिक दीन बनकर, वृक्ष से भी अधिक सहनशील होकर, स्वयं मान-रहित होकर और दूसरों को मान देकर निरन्तर श्रीहरि का कीर्तन करना चाहिए।]

#4#
[हे जगदीश! मुझे धन, जन, सुन्दरी स्त्री अथवा कविता (पाण्डित्य) की कामना नहीं है। मेरी तो जन्म-जन्मान्तर में आप ही के चरणों में अहैतुकी भक्ति बनी रहे।]

#5#
[हे नन्द-नन्दन! मैं आपका नित्य सेवक (किंकर) हूँ, किन्तु अपने कर्म-दोष से इस विषम भव-सागर में गिर पड़ा हूँ। कृपया आप मुझे अपने चरण-कमलों की धूलि के कण के समान समझकर अंगीकार कीजिये।]

#6#
[हे प्रभो! कब आपका नाम लेते समय मेरे नेत्रों से अश्रुधारा बहने लगेगी, कब मेरा कण्ठ गद्गद वाणी से रुद्ध हो जाएगा और कब मेरा शरीर रोमांचित हो उठेगा?]

#7#
[हे गोविन्द! आपके विरह में मेरे लिए एक पल भी युग के समान हो गया है, नेत्रों से वर्षा ऋतु की तरह आँसू बरस रहे हैं और समस्त जगत् मुझे शून्य प्रतीत हो रहा है।]

#8#
[वह लम्पट (श्रीकृष्ण) चाहे मुझे आलिंगन करें या पैरों तले कुचल डालें, अथवा दर्शन न देकर मुझे मर्माहत कर दें, वे जैसा चाहें वैसा करें, किन्तु वे ही मेरे प्राणनाथ हैं, और कोई नहीं।]


# शिक्षाष्टक के पद - १ (पीतवरण कलि पावन गौरा) #
पीतवरण कलि पावन गौरा।
गावत ऐसे भाव विभोरा ॥
चित्तदर्पण - परिमार्जन कारी।
कृष्णकीर्त्तन जय चित्त विहारी ॥
हेला - भवदाव - निर्वापण वृत्ति।
कृष्ण कीर्त्तन जय क्लेश निवृत्ति ॥
श्रेयः कुमुद विधु - ज्योत्स्नाप्रकाश।
कृष्ण कीर्त्तन जय भक्तिविलास ॥
विशुद्ध - विद्यावधू - जीवनरूप।
कृष्ण - कीर्त्तन जय सिद्ध स्वरूप ॥
आनन्दपयोनिधि - वर्द्धन कीर्ति।
कृष्ण कीर्त्तन जय प्लावन मूर्ति ॥
पद पद पीयूष - स्वाद - प्रदाता।
कृष्ण कीर्त्तन जय प्रेम विधाता ॥
'भक्तिविनोद' स्वात्मस्नपनविधान।
कृष्ण-कीर्त्तन जय प्रेम-निदान।


# शिक्षाष्टक के पद - २ (तुम दयासागर उधारत प्राणी)#
तुम दयासागर उधारत प्राणी।
नाम अनेक सिखाय जग आनी ॥
सकल शक्ति भरि नाम तुम्हार।
ग्रहण न राखियो काल विचार ॥
नाम चिन्तामणि तुम्हरे समान।
जग वितरित कियो करुणा निधान ॥
तव दया ऐसे परम उदार।
अतिशय मंद प्रभु भाग्य हमारा ॥
जनमियो नहिं नाम अनुराग मोर।
'भक्तिविनोद' चित्त दुःख से विभोर ॥


# शिक्षाष्टक के पद - ३ (कृष्ण कीर्त्तन यदि मनसा तुम्हार)#
कृष्ण कीर्त्तन यदि मनसा तुम्हार।
परम यतन तामें लहो अधिकार ॥
तृणाधिक दीन हीन अकिंचन छार।
अपन को मान सदा तजि अहंकार ॥
वृक्ष सम क्षमागुण करहू साधन।
प्रतिहिंसा तजि आन करहु पालन ॥
जीवन निर्वाह में काहु दुःख न करिये।
पर उपकार में निज सुख परिहरिये ॥
हो के सर्वगुण गुणी महाशय।
प्रतिष्ठा छोड़ करो अमानी हृदय ॥
कृष्ण अधिष्ठान सर्व जीवे जान सदा।
करहु सम्मान सबहिं आदर सर्वदा ॥
दैन्य, दया, मान, दान, प्रतिष्ठा वर्जन।
चार गुण से गुणी होय करहु कीर्त्तन ॥
'भक्तिविनोद' प्रभु पद कहे रोय।
एसो अधिकार कब मिले प्रभु मोय ॥



# शिक्षाष्टक के पद - ४ (प्रभु तव पद युग मेरो निवेदन)#
प्रभु तव पद युग मेरो निवेदन।
नहीं मांगूँ देह-सुख विद्या, धन, जन ॥
नहीं मांगूँ स्वर्ग और मोक्ष नहिं चाहूँ।
विभूति कामना हेतु तोहि नहिं ध्याहूँ ॥
कर्म, गुण दोष फल से जो जो जन्म पाऊँ।
जन्म-जन्म तहाँ तव नाम गुण गाऊँ ॥
यही मात्र आशा तव चरण हमारी।
अहैतुकी भक्ति अनुक्षण पाऊँ तुम्हारी ॥
विषय में प्रीति जैसे हे नाथ हमारे।
तैसे ही प्रीति होय चरण तुम्हारे ॥
सुख, दुःख में रहे सोइ भक्ति सम भाव।
दिन-दिन वृद्धि होय नाम के प्रभाव ॥
पशु, पक्षी होय रहूँ स्वर्ग नरक में।
तव भक्ति रहे 'भक्ति विनोद' हृदय में ॥





# शिक्षाष्टक के पद - ५ (अनादि कर्म से पड़ि भव निधि माहिं)#
अनादि कर्म से पड़ि भव निधि माहिं।
कोउ उपाय देखों तरण को नाहिं ॥
विषय विष दहे मन हिय नहिं सुख।
आशा बंधन अति अविरत होय दुःख ॥
काम क्रोध आदि लुटेरों का है दल।
ज्ञान, कर्म, ठग मोहे फेंका है सिन्धु जल ॥
ऐसे विकट समय अहे दीनबन्धु।
कृपा करि उठावो मोहे कृष्ण कृपासिन्धु।
पतित किंकर पाद-पद्म धूलि कीजिये।
'भक्तिविनोद' को आश्रय दीजिये।
मैं नित्यदास भूलि माया में तोहि।
बन्धन से दयामय छुड़ावहु मोहि ॥





# शिक्षाष्टक के पद - ६ (भाव विकार होय नहि नाम से तेरो) #
भाव विकार होय नहि नाम से तेरो।
अपराध फलहि चित्त बज्र भयो मेरो ॥
हताश हो जोर से हरि हरि गाऊँ।
बहु दुःख होय उर चैन न पाऊँ ॥
दीन दयामय करुणा निधान।
भाव बिन्दु देहु राखो पराण ॥
कब अस हो ले नाम तुम्हारा।
बहि है नयनन धर धर धारा ॥
गद्गद स्वर में कण्ठ जो गाये।
आध आध मुख बोल सुनाये ॥
पुलक से भरि है शरीर हमार।
हो स्वेद, कम्प, स्तम्भ बार बार ॥
विवर्ण शरीर में छूटे ज्ञान।
नाम समाश्रय धरों पुनि प्राण ॥
प्रभु मेरो कब ऐसा दिन होय।
'भक्तिविनोद' हीनमति अति रोय ॥




# शिक्षाष्टक के पद - ७ (गावत गावत नाम दशा भई मेरे)#
(क)
गावत गावत नाम दशा भई मेरे।
मैं नित्य कृष्णदास मन महँ स्फुरे।
जान लियो मायापाश जड़ जग जात।
गोविन्द विरह दुःख पायो बहु भांत ॥
नीक नहिं लागे ये संसार बिहाल।
कहाँ जाय कृष्ण मिलें चिन्ता विशाल ॥
रोवत रोवत मन अति तरसे।
वर्षाधारा मम आँखिन बरसे ॥
निमेष एक शतयुग सम जाय।
गोविन्द विरह और सहा नहीं जाय ॥

(ख)
शून्य धरातल, चहुँदिशि दीखत, उदास प्राण दहे।
करों यतन का, कछु नहिं जानों, जीवन नाहिं रहे ॥
ब्रजवासी जन, मेरो प्राण राखो, दिखाओ श्रीराधानाथ।
'भक्तिविनोद', करत विनती, लीजे अपने साथ ॥
श्रीकृष्ण विरह और उर नहिं सहे।
छूटि हैं प्राण दो चार दिन रहे ॥

(ग)
गावत गोविन्द नाम, उपजियो भाव ग्राम, देख्यो यमुना कूल।
वृषभानु सुता संग, नटवर, श्याम रंग, बाँसुरी बजाय नीप मूल ॥
देख्यो युगल धन, अस्थिर भयो मन, मूर्छा भई रहियो न ज्ञान।
नहीं जाना फिर कब, गई मम मूर्छा जब, और नहीं हुए दर्शन ॥

(घ)
सखि हे ! कौन विध राखौं प्राण?
निमेष इक जाय युग के समान ॥
श्रावण सी धारा, अँखियाँ बरषें, संसार दीखत सूना।
गोविन्द विरह में, प्राण रहें ना, अति कठिन है जीना ॥
'भक्तिविनोद' व्याकुल अति, पुनः नामाश्रय करूँ।
पुकारे राधानाथ, दीजे दर्शन, प्राण राखो नहिं मरूँ ॥



# शिक्षाष्टक के पद - ८ (बन्धुगण ! सुनो वचन मोर) #
(क)
बन्धुगण ! सुनो वचन मोर।
भाव में विभोर, रहिये जब जब, दीखता सो चित्त चोर ॥
भरि के नयन, चाहूँ जब निरखन, होय आँखि अगोचर।
पुनि नहिं देखौं, रोवत प्राण, दुःख से फाटत उर ॥
जगत के बन्धु सोई, कब लेवें मोहे साथ।
यथा तथा राखें मोहि, मेरे तो प्राण नाथ ॥
दर्शन आनन्द दान, सुखी व, बोलें मोहे प्रीति वचन।
पुनः अदर्शन दिया, दग्ध करें मोर हिया, प्राण से मारे प्राणधन ॥
जैसो हो ताको सुख सोई सुख मम।
निज सुख दुःख मोर सर्वदा हो सम ॥
'भक्तिविनोद' संयोग वियोग में, प्राणेश्वर श्याम राय।
वाके सुख सुखी, सोही प्राणनाथ, कबहुँ न होंय पराये ॥

(ख)
योगपीठ पर स्थित, अष्ट सखि राजत, वृन्दारण्य कदम्ब कानन।
राधा सह वंशीधारी, विश्वजन चित्तहारी, प्राण मोरे रहे जिन चरन ॥
सखि-आज्ञा अनुसरि करिहौं सेवन।
पाल्य दासी होऊँ ध्याऊँ युगल चरन ॥
कबहुँ कृपा करि, मेरो हाथ धरि, बोलें मधुर बोल।
ताम्बुल पावत, माला पहरत, दोउ करें कुतुहल ॥
कबहुँक छल से होय अदर्शन।
न देखि युगल दहे मेरो मन ॥
जहाँ तहाँ रहें, मेरो धन दोउ, मोहि जानि पद दासी।
मिलन को आनन्द, विरह यातना, समहिं सकल सुख राशी ॥
जीवन मरण में राधाकृष्ण प्रान।
मोहे राखें मारें सुखी रहें सुख खान ॥
'भक्तिविनोद', आन नाहिं जाने, निज सखि पद पड़ि रहे।
राधिका गण में रहि निरन्तर, युगल चरण सुख चाहे ॥

`,bp=`

### 351. संक्षिप्त जय ध्वनि ###
जय श्री श्री गुरु गौराङ्ग गान्धर्विका गिरिधारी जू की जय
जय पतित पावन श्री श्री गुरुदेव महाराज की जय
जय श्री रूपानुग गुरु वैष्णव वृन्द की जय
जय श्री रूप-रघुनाथ षड्गोस्वामी वृन्द की जय
जय श्री पंचतत्त्वात्मक श्री गौर सुन्दर जू की जय
जय श्री गौर राधा ब्रजसुन्दर जू की जय
जय श्री नवद्वीप, श्री ब्रज वृन्दावन धाम की जय
जय श्री हरिनाम संकीर्तन की जय
जय श्री अनंत कोटि वैष्णव भक्त वृन्द की जय
जय श्री गौर प्रेमानन्दे हरि हरि बोल
जय जय श्री राधे श्याम
निताई गौर हरि बोल
(नोट- इनके अतिरिक्त जिस दिन जो पवित्र तिथि हो या किसी सन्त महापुरुष की आविर्भाव तिरोभाव तिथि आदि हो, उसकी भी जय देनी चाहिये।)




### 352. आत्म निवेदन ###
मेरा कहने को प्रभु रहा ( रहे ) नहीं कुछ और ।
मात पिता भ्राता तुम्हीं, मित्र सभी के ठौर ॥

दारा कन्या मित्र सुत, सभी तुम्हारे दास ।
तुम्हरे ही संबंध से मैं सब करूँ प्रयास ॥

धन जन तेरा ही प्रभु, तेरा ही घर द्वार ।
तेरे नाते मैं करूँ, सेवा सकल तुम्हार ॥

तुम्हरी सेवा हेतु ही, धन अर्जन व्यापार ।
तुम्हरे नाते व्यय करूँ, तुम्हरे ही संसार ॥

भला बुरा जानू नहीं, सेवा करूँ तुम्हार ।
तुम्हरे इस संसार का, विषयी पहरेदार ॥

दरश श्रवण की भावना, भूख प्यास और ज्ञान ।
तुम्हरी इच्छा से सभी, इन्द्रिय चालन मान ॥

अपने सुख के हेतु मैं, करूँ नहीं कुछ कार ।
तेरे 'भक्ति विनोद' को, तेरा ही सुख सार ॥





### 353. माधवगोस्वामी-पादपद्मस्तवकैकादशकम् ###
शतसज्जन वन्दित पादयुगं,
 युगधर्म प्रचारक धूर्यजनं ।
जनतासु सुभाषण शक्तिधरं,
 प्रणमामि च माधव देव पदम् ॥1॥

अतिदीर्घ मनोहर गौरतनुं,
 मृदुमंद सुहास्य युतास्य धरं ।
उरुलम्बित हस्तसु रूपयुतं, 
प्रणमामि च माधव देव पदम् ॥2॥

शिशुकालसु पाठ्यसु यत्नपरं, 
जननी सविधे श्रुत शास्त्रमतं ।
परमार्थकृते परिहीन गृहं, 
प्रणमामि च माधव देव पदम् ॥3॥

प्रभुपादपदेऽर्पित देह मतिं,
 गुरुकार्य कृते यति वेश धरं ।
प्रणतेषु सदाहितकारी वरं, 
प्रणमामि च माधव देव पदम् ॥4॥

प्रभुपादमनोमत कार्यरतं, 
सुसमादृत भक्तिविनोद पदं ।
रघुरूप सनातन लब्धपथं,
 प्रणमामि च माधव देव पदम् ॥5॥

तरुधिकृत मार्जन शक्तिधरं,
 लघु सेवन मात्रकहृष्ट हृदं ।
हरिकीर्तन सन्तत दत्त मतिं, 
प्रणमामि च माधव देव पदम् ॥6॥

मठमन्दिर निर्मित कीर्तिधरं,
 गुरुगौर कथासु च नित्य रतं ।
स्वयमाचरणे पर धैर्य परं, 
प्रणमामि च माधव देव पदम् ॥7॥

करुणाद्रं हृदाहृत विष्णु जनं,
 जननन्दित वन्दित कृत्य कुलं ।
निज देश-विदेश सुवन्द्य पदं, 
प्रणमामि च माधव देव पदम् ॥8॥

गुरु पंक्ति सुरक्षण यत्न परं,
 गुरुसोदरगौरव दान रतं ।
अनुरक्तसु सेवक वाक्य धरं, 
प्रणमामि च माधव देव पदम् ॥9॥

भगवद्व्जनेह्यनुराग परं,
 व्रत पालन कर्म सुदाढ्य युतं ।
प्रभुपाद पदोददृत कारि जनं, 
प्रणमामि च माधव देव पदम् ॥10॥

कृपयाक्षमतामपराधि जनं, 
कलुषायुत सक्तसुदीन नरं ।
सुपथे परिचालय सर्व दिनं,
 प्रणमामि च माधव देव पदम् ॥11॥




### 354. भक्तिसिद्धान्त सरस्वती गोस्वामी प्रभुपादपद्मस्तवकः ###
सुजनार्बुद राधितपादयुगं
 युगधर्मधुरन्धर-पात्रवरम् ।
वरदाभयदायक-पूज्यपदं, 
प्रणमामि सदा प्रभुपादपदम् ॥1॥

भजनोर्जित सज्जन संघपतिं
 पतिताधिक कारुणिकैकगतिम् ।
गतिवञ्चित वञ्चकाचिन्त्यपदं
 प्रणमामि सदा प्रभुपादपदम् ॥2॥

अतिकोमल काञ्चन दीर्घतनुं
 तनुनिन्दित हेममृणालमदम् ।
मदनार्बुद वन्दित चन्द्रपदं
 प्रणमामि सदा प्रभुपादपदम् ॥3॥

निजसेवक तारकरञ्जविधुं 
विधुताहृत-हुंकृतसिंहवरम् ।
वरणागतवालिश शन्दपदं 
प्रणमामि सदा प्रभुपादपदम् ॥4॥

विपुलीकृतवैभवगौरभुवं भुवनेषु 
विकीर्तित-गौरदयम् ।
दयनीयगणार्पित-गौरपदं,
 प्रणमामि सदा प्रभुपादपदम् ॥5॥

चिरगौरजनाश्रय विश्वगुरुं 
गुरु गौरकिशोरक दास्यपरम् ।
परमाद्भुत भक्तिविनोदपदं, 
प्रणमामि सदा प्रभुपादपदम् ॥6॥

रघुरूप सनातन कीर्तिधरं 
धरणीतलकीर्तित जीवकविम् ।
कविराज-नरोत्तमसख्यपदं, 
प्रणमामि सदा प्रभुपादपदम् ॥7॥

कृपया हरिकीर्तनमूर्त्तिधरं 
धरणीभरहारक-गौरजनम् ।
जनकाधिक वत्सलस्निग्धपदं,
 प्रणमामि सदा प्रभुपादपदम् ॥8॥

शरणागत किंकरकल्पतरुं 
तरुधिककृत धीरवदान्यवरम् ।
वरदेन्द्रगणार्चित दिव्यपदं,
 प्रणमामि सदा प्रभुपादपदम् ॥9॥

परहंसवरं परमार्थपतिं 
पतितोद्धरणे कृतवेशयतिम् ।
यतिराजगणैः परिसेव्यपदं, 
प्रणमामि सदा प्रभुपादपदम् ॥10॥

वृषभानुसुता दयितानुचरं 
चरणाश्रित-रेणुधरस्तमहम् ।
महदद्भुत पावन शक्तिपदं, 
प्रणमामि सदा प्रभुपादपदम् ॥11॥





### 355. मंगल आरती  गौर किशोर ###
मंगल आरती गौर किशोर, 
मंगल नित्यानन्द रस भोर ।

मंगल सीतानाथ जन संग, 
मंगल गावें भक्त रस रंग ॥

मंगल गदाधर श्रीवास, 
मंगल नाचत श्री हरिदास ।

मंगल बाजत खोल करताल, 
मंगल आरती परम रसाल ॥

मंगल नरहरि चँवर डुलावें, 
मंगल संजय मुकुन्द गावें ।

मंगल देखत सब प्रिय दास, 
मंगल श्रीपद 'विरही' आश ॥



### 356. मंगल आरती  युगल किशोर ###
मंगल आरती युगल किशोर, 
मंगल प्रिय सखि गावत भोर ।
मंगल उठे श्री राधा श्याम, 
मंगल कुँज भवन अभिराम ॥

मंगल रतन पलँग पर राजे, 
मंगल मधुर मनोहर साजे ।
मंगल नीरद विद्युत माला, 
मंगल दुहुँ अंग भुवन उजाला ॥

मंगल ललिता विशाखा प्यारी, 
मंगल आरती जाउँ बलिहारी ।
मंगल वीणा बाजे करताल, 
मंगल मधुर मृदंग रसाल ॥

मंगल रूप मञ्जरी दे माला, 
मंगल दुहुँ चन्द्र कुञ्ज उजाला ।
मंगल गावत शुक पिक मोर, 
मंगल चंद्र मुख भूले चकोर ॥

मंगल दरशन परशन पायो, 
मंगल पद यश 'विरही' गायो ॥




### 357. श्री शृंगार आरती ###
आरती गौर किशोर की कीजे । 
शची सुत जन चित चोर की कीजे ॥

कोटिक चन्द्र वदन की शोभा । 
निरखत कोटि मदन मन लोभा ॥
तन, मन, धन न्यौछावर कीजे । आरती...

रतन सिंहासन आप विराजे । 
गावत भगत चहूँ दिशि राजे ॥
दर्शन नयन सुधा रस पीजे । आरती....

घंटा, शंख बाजे करताल । 
बाजत मधुर मृदंग रसाल ॥
'विरही' जन्म सफल कर लीजे । आरती....




### 358. राजभोग आरती ###
भजो भक्त वत्सल श्री गौर हरी, 
श्री गौर हरि सोई गोष्ठ विहारी, 
नन्द यशोमति चित्तहारी ।

वेला भयो आओ अब प्यारे मन मोहन । 
भोग मंदिर बैठि करिये भोजन ॥
नन्द के निदेश बैठे गिरिवर धारी ।
बलदेव संग सखा बैठे बारी-बारी ॥

शुक्ता शाकादि भाजि नालिता कुष्माण्ड । 
दाल, शाक, दुग्ध, तुम्बी, दधि, मोचा खण्ड ॥
मूंग बड़ा, उरद बड़ा, रोटी, घृत भात । 
शष्कुली पिष्टक क्षीर पुरी पायस साथ ॥

कर्पूर अमृत केलि रम्भा क्षीर सार । 
अमृत रसाल अम्ल द्वादश प्रकार ॥
लुचि चीनी मालपुवा लड्डू रसावली । 
भोजन करत कृष्ण होत कौतुहली ॥

राधिका के पक्व अन्न विविध व्यंजन । 
परम आनंद कृष्ण करत भोजन ॥
छल बल से लड्डू खाये श्री मधु मंगल । 
बगल बजायो अरु बोले हरि बोल ॥

राधिकादि सब देखें भरिया नयन । 
तृप्त होये खायो कृष्ण, यशोदा भवन ॥
भोजन करि पियो कृष्ण सुवासित वारी । 
धोय लिये मुख सब जन बारी-बारी ॥

हस्त मुख धोय लिये सब सखा गण । 
आनन्द विश्राम करें बलदेव संग ॥
जम्बुल रसाल लायो ताम्बुल मसाला । 
सो आरोगी निद्रा पाये श्री नन्द गोपाला ॥

विशालाक्ष मोरपंख चँवर डुलायें । 
कोमल शैय्या पै कृष्ण सुख निद्रा जाये ॥
यशोमति आज्ञा सुन धनिष्ठान लाये । 
श्री कृष्ण प्रसाद राधा बहु प्रीति पायो ॥

ललितादि सखीगण अवशेष पायें । 
मन ही मन सुख सों राधा कृष्ण गुण गायें ॥
हरि लीला एक मात्र जिनका प्रमोद । 
भोग आरती गावत सोई 'भक्तिविनोद' ॥




### 359. महाप्रसादे गोविन्दे प्रसाद-सेवनकालिक कीर्तन ###
महाप्रसादे गोविन्दे नाम-ब्रह्मणि वैष्णवे ।
स्वल्प पुण्य वतान्-राजन् विश्वासो नैव जायते ॥

शरीर अविद्या-जाल, जड़ेन्द्रिय ताहे काल, 
जीवे फेले विषय-सागरे ।
तार मध्ये जिह्वा अति, लोभमय सुदुर्मति, 
ताके जेता कठिन संसारे ।

कृष्ण बड़ो दयामय, करिवारे जिह्वा जय, 
स्वप्रसाद अन्न दिल भाई ।
सेइ अन्नामृत पाओ, राधाकृष्ण गुण गाओ, 
प्रेमे डाको चैतन्य-निताई ॥



### 360. यशोमति नन्दन ब्रजवर नागर श्री नाम कीर्तन ###
यशोमति-नन्दन, ब्रजवर नागर,
 गोकुल-रञ्जन कान्ह ।
गोपी-प्राण-धन, मदन मनोहर, 
कालीय-दमन-विधान ॥

अमल हरिनाम अमिय-विलासा ।
विपिन-पुरन्दर, नवीन-नागरवर,
 वंशीवदन सुवासा ॥

ब्रज-जन-पालन अरिकुल-नाशन, 
नन्द गोधन रखवाला ॥
गोविन्द माधव, नवनीत-तस्कर,
 सुन्दर नन्द गोपाला ॥

यमुना-तटचर, गोपी-वसनहर, 
रास-रसिक कृपामय ॥
श्री राधा वल्लभ, वृन्दावन-नटवर,
 'भक्ति विनोद' आश्रय ॥




### 361. संध्या आरती  गौर आरती ###
जय जय गौर चन्द्र आरती की शोभा ।
जान्हवी तट बने जगमन लोभा ॥
दाहिने श्री नित्यानन्द वायें गदाधर ।
निकट अद्वैत श्री निवास छत्रधर ॥

विराजित गौर-चन्द्र रतन सिंहासन ।
आरती करत ब्रह्मा आदि देवगण ॥
नरहरि आदि प्रिय चँवर डुलायें ।
सञ्जय, मुकुन्द, वासु, घोष आदि गावें ॥

शंख, बाजे घण्टा बाजे, बाजे करताल ।
मधुर मृदंग बाजे परम रसाल ॥
बहु कोटि चन्द्र निन्दे वदन उज्ज्वल ।
गल देशे वनमाला करे झलमल ॥

शिव, शुक, नारद प्रेम से गद्गद् ।
'भक्तिविनोद' देखें गौराङ्ग सम्पद ॥




### 362. संध्या आरती युगल किशोर आरती ###
जय जय राधा कृष्ण युगल मिलन, 
आरती करत ललितादि सखी गण ॥
मदन मोहन रूप त्रिभंग सुन्दर, 
पीताम्बर मोर पंख मुकुट मनोहर ॥

ललित माधव बायें वृषभानु कन्या, 
नील वसन गौरी रूप गुणहिं धन्या ॥
बहु विध अलंकार करें झलमल, 
हरि मन विमोहन वदन उज्ज्वल ॥

विशाखादि सखी गण नाना राग गायें, 
प्रिय नर्म सखी सब चमर डुलायें ॥
श्री राधा माधव पद पंकज पास, 
'भक्तिविनोद' सखी पद करें आस ॥




### 363. प्रार्थना श्री चैतन्य चन्द्र कृपालु ###
श्री चैतन्य चन्द्र कृपालु भज मन कठिन कलि कल्मष हरं ।
श्री नाम रस निज प्रेम दाता ब्रह्म पर परमेश्वरं ॥

परम पावन भाव भूषण तड़ित अरुणाम्बर धरं ।
उर माल सुन्दर चरण नूपुर प्रेयसी कान्ति कलेवरं ॥

आजानुलम्बित बाहु युगल विशाल वक्ष परिसरं ।
सिर केश मुकुट सुतिलक चारु यज्ञ सूत्र मनोहरं ॥

मधुर मधुर भुवन मंगल नृत्यत नृत्य सुनटवरं ।
नयन नीरज नित्य नवल नेह करुणारस भरं ॥

बोल हरि हरि बोल बोलत नाम हरि विश्वम्भरं ।
दीन बन्धु दयालु देव दीन जन करुणाकरं ॥

दीन वेष महानदाता दैन्य भाव निरन्तरं ।
पतित पावन अघनसावन यवन म्लेच्छ मल हरं ॥

करुण कोमल चरित परम उदार भाव सु उर धरं ।
वृन्दा विपिन रस रास रसिक रसाल रूप सुनागरं ॥

सब तजि जो भजि श्री गौर सुन्दर श्री नवद्वीप सुधाकरं ।
सो पायें राधा कृष्ण युगल सुप्रेम 'विरही' दुःखहरं ॥





### 364. प्रार्थना जय जयति नित्यानन्द ###
जय जयति नित्यानन्द जीवन,
 नाथ मुनि मन रञ्जनम् ।
जय जयति आनन्द-कन्द
 नदियाचन्द्र कलिभय भञ्जनम् ॥

जग जीव कलि अति दुःखित
 लखिप्रगटे विश्वम्भर आय के ।
हरि नाम संकीर्त्तन कराये, 
पतित-जन अपनाय के ॥

हे गौर हम तुम्हरी शरण, तुम्हरी शरण, तुम्हरी शरण ।
तुम बिन न कोई है हमारो,अधम तारण शची सुवन ॥

पावनकरण द्विजराज हे,जनकाज अतिकरुणा किये।
अद्वैत श्रीवासादि जन ले, ब्रह्म दुर्लभ रस दिये ॥

जब ले गदाधर संग रंग, श्री भाव वृन्दावन रचे ।
वह पुलक अश्रु भाव गद्गद्, नाम रस अपने नचे ॥

वही भावभर वही चाव'विरही',मन बसो नित प्राणधन ।
तुम बिन न कोई है हमारो, अधमतारण शची सुवन ॥

श्री राधे राधे बोल मीठा, नाम श्रुति भावे सदा ।
मन ध्यान राधा नाम मुख कर, प्रेम ध्यावें सर्वदा ॥

कहो गौर गौर कृष्ण कृष्ण, गौर कृष्ण न भूलि हौं ।
सो प्राण जो करें गौरशिक्षा,तिनके पद की धूलि हौं ॥

हे गौर हम तुम्हारी शरण,तुम्हरी शरण, तुम्हरी शरण ।
तुम बिन नकोई है हमारो, अधम तारण शची सुवन ॥




### 365. राधा कृष्ण प्राण मोर युगल किशोर शयन आरती ###
राधा कृष्ण प्राण मोर युगल किशोर ।
जीवन मरण गति और नहिं मोर ॥

कालिन्दी के कूल केलि कदम्ब को वन ।
रतन वेदी ऊपर बिठाऊँ दोउ जन ॥

श्याम गौरी अंग देऊँ चुवा चन्दन गन्ध ।
चँवर डुलाऊँ कब हेरूँ मुख चन्द ॥

गूँथि मालती माल देऊँ गल युगल ।
अधर में देऊँ मधुर कर्पूर ताम्बुल ॥

ललिता विशाखादि जेति सखीवृन्द ।
आज्ञा ले करिहौं सेवा श्री चरणारविन्द ॥

श्री कृष्ण चैतन्य चन्द्र दासानुदास ।
सेवा अभिलाष करै 'नरोत्तमदास' ॥




### 366. श्री तुलसी वन्दना मंगला आरती###
नमो नमः वृन्दे कृष्ण प्रेयसी नमो नमः ।
राधा कृष्ण सेवा पाऊँ एइ अभिलाषी ॥

जो तुम्हारी शरण आवे, मन वांछित फल पावे,
कृपा करि करो ताहे वृन्दावन वासी ॥ नमो नमः ॥

मेरे मन अभिलाष, दीजे निकुँज वास,
नयनन हेरूँ सदा युगल रूप राशी ॥ नमो नमः ॥

मोर निवेदन धरो, सखी अनुगा करो,
सेवा अधिकार दिये करो नित्य दासी ॥ नमो नमः ॥

कहे दीन 'कृष्ण दास' ऐसो मम पूरे आश,
श्री राधागोविन्द प्रेम मिले सुख राशी ॥ नमो नमः ॥

यानि कानि च पापानि ब्रह्म हत्यादिकानि च
तानि तानि प्रणश्यंति प्रदक्षिणा पदे पदे ।।नमो नमः ॥




### 367. श्री तुलसी जी की संध्या आरती ###
नमो नमः तुलसी महारानी, वृन्दे महारानी ॥ नमो ॥
नमोरे नमोरे मैया नमो नारायणी ॥ नमो ॥

जाको दरश-परश अघ नाशे,
महिमा वेद पुरान बखानी ॥ नमो ॥

जाको पत्र मंजरी कोमल,
श्रीपति चरण कमल लपटानी ॥ नमो ॥

धन्य तुलसी पूरण तप किये,
श्री शालिगराम महापटरानी ॥ नमो ॥

धूप दीप नैवेद्य आरती,
फूलन की बरखा बरखानी ॥ नमो ॥

छप्पन भोग छत्तीसहुं व्यंजन,
बिन तुलसी प्रभु एक न मानी ॥ नमो ॥

शिव शुकनारद अरु ब्रह्मादिक,
ढूँढ़त फिरत महामुनिज्ञानी ॥ नमो ॥

'चंद्रसखी' मैया तेरो यश गावें,
भक्तिदान दीजे महारानी ॥ नमो ॥

यानि कानि च पापानि ब्रह्म हत्यादिकानि च
तानि तानि प्रणश्यंति प्रदक्षिणः पदे पदे ॥ नमो ॥


### 368. वृन्दावन के गोस्वामियों और उनके श्री विग्रहों का जयगान ###
जय जय राधा माधव, राधा माधव राधे
जयदेव जी के प्राण धन हे ।

जय जय राधा मदनगोपाल, राधा मदनगोपाल राधे
सीतानाथ जी के प्राणधन हे ।

जय जय राधा गोविन्द, राधा गोविन्द राधे
रूप गोस्वामी जी के प्राणधन हे ।

जय जय राधा मदनमोहन, राधा मदनमोहन राधे
सनातन जी के प्राणधन हे ।

जय जय राधा गोपीनाथ, राधा गोपीनाथ राधे
मधुपण्डित जी के प्राणधन हे ।

जय जय राधा राधा दामोदर, राधा दामोदर राधे
जीव गोस्वामी जी के प्राणधन हे ।

जय जय राधा रमण, राधा रमण राधे
गोपाल भट्ट जी के प्राणधन हे ।

जय जय राधा विनोद, राधा विनोद राधे
लोकनाथ जी के प्राणधन हे ।

जय जय राधा गोकुलानंद, राधा गोकुलानंद राधे
विश्वनाथ जी के प्राणधन हे ।

जय जय राधा गिरिधारी, राधा गिरिधारी राधे
दास गोस्वामी जी के प्राणधन हे ।

जय जय राधा श्यामसुन्दर, राधा श्यामसुन्दर राधे
श्यामानन्द जू के प्राणधन हे ।

जय जय राधा बांकेबिहारी, राधा बांकेबिहारी राधे
स्वामी हरिदास जी के प्राणधन हे ।

जय जय राधा राधाकान्त, राधा राधाकान्त राधे
वक्रेश्वर जी के प्राणधन हे ।

जय जय गान्धर्विका गिरिधारी, गान्धर्विका गिरिधारी राधे
'सरस्वती' जी के प्राणधन हे ।

जय जय राधा नयननाथ, राधा नयननाथ राधे
माधव गोस्वामी जी के प्राणधन हे ।

जय गौर राधा ब्रजसुन्दर, गौर राधा ब्रजसुन्दर राधे
'विरही' जी के प्राणधन हे ।

जय गौर राधा गोपीनाथ, गौर राधा गोपीनाथ राधे
'गुरुदेव' जी के प्राणधन हे ।

जय गौर राधा गोविन्द, गौर राधा गोविन्द राधे
'आचर्य' जी के प्राणधन हे ।


### 369. आत्म समर्पण अपने को हमने सौंप दिया ###
अपने को हमने सौंप दिया,
 हे गौर तुम्हारे चरणों में।
ये विनती है हर पल छिन की, 
रहे ध्यान तुम्हारे चरणों में॥

ये जीवन क्या कई जन्मों से,
हे नाथ हमारे आपही हो।
ये जीव तो क्या है, 
शिवविरंचि करतार तुम्हारे चरणों में॥

हम भूले कृपा सारी है प्रभो, 
जो सदा आप करते आये।
अर्पित हो सचमुच दिया हुआ,
घर द्वार तुम्हारे चरणों में॥

धन जन कुल गोत्र सभी तुम हो,
 सुख सम्पत्ति हो अरु लाभ तुम्हीं।
ये लोक और परलोक सकल 
का सार तुम्हारे चरणों में॥

हे गौर कृष्ण कारुण्यनिधे, 
सौन्दर्यनिधे, माधुर्यनिधे।
ये तीन भुवन क्या कोटि भुवन,
 दूँ वार तुम्हारे चरणों में॥

श्री नाम तेरा मुख पर नाचे, 
मैं नाचूँ सदा संकीर्तन में।
हो जाय दया हे प्रेममये, 
अवतार तुम्हारे चरणों में॥

उद्धार पतन अपमान मान, 
सब प्रेम पे तेरे न्यौछावर।
सब कर्म ज्ञान अरु योग याग,
बलिहार तुम्हारे चरणों में॥

दो जन्म कहीं किसी योनि में, 
मैं भटकूँ कर्मवश स्वर्ग नरक।
जो मिले तेरे प्यारों का सँग, 
आधार तुम्हारे चरणों में॥

ये 'विरही' विरह में क्या माँगे, 
तुम अपने हो तो फिर क्या है।
तुम दर्शन दो या तड़फाओ, 
हो प्यार तुम्हारे चरणों में॥



`,vp=`

### 370. ठाकुर वैष्णव गण वैष्णव-विज्ञप्ति ###
ठाकुर वैष्णव गण! करूँ यह निवेदन,
हौं बड़ो अधम दुराचार ।
विकट संसार निधि, तामें जो डुबायो विधि,
केश पकड़ि मोहे करो पार ॥
विधि ऐसो बलवान, नहीं सुने धरम ज्ञान,
सदा ही करम फाँस डारे ।
न देखूँ उपाय लेश, जहाँ देखूँ सब क्लेश,
अनाथ कातर है पुकारे ॥
काम, क्रोध, लोभ, मोह, मद, अभिमान सह,
खींचे निज ओर नहीं माने ।
ऐसो है ये मेरो मन, जैसे फिरे अंध जन,
सुपथ कुपथ नहीं जाने ॥
लियो नहीं सत्त मत्त, असद् में रह्यो चित्त,
नहिं भयो तव पद आश ।
कहे 'नरोत्तमदास' देख सुन पायो त्रास,
तारो मोहे राखो जिन पास ॥





### 371. विभावरी शेष प्रभात श्रीनाम-कीर्त्तन ###
विभावरी शेष, आलोक प्रवेश,
निद्रा छाड़ि उठ जीव ।
बोल हरि हरि, मुकुन्द मुरारि, राम कृष्ण हयग्रीव ॥१॥
नृसिंह, वामन, श्रीमधुसूदन, ब्रजेन्द्रनन्दन श्याम ।
पूतना-घातन, कैटभ-शातन, जय दाशरथि- राम ॥२॥
यशोदा-दुलाल, गोविन्द-गोपाल, वृन्दावन-पुरन्दर ।
गोपीप्रियजन, राधिका-रमण, भुवन- सुन्दरवर ॥३॥
रावणान्तकर, माखन - तस्कर, गोपीजन -वस्त्रहारी ।
ब्रजेर राखाल, गोपवृन्दपाल, चित्तहारी वंशीधारी ॥४॥
योगीन्द्र-वन्दन, श्रीनन्दनन्दन, ब्रजजन - भयहारी ।
नवीन नीरद, रूपमनोहर मोहनवंशीविहारी ॥५॥
यशेदा-नन्दन, कंस -निसूदन, निकुज्जरास बिलासी ।
कदम्ब कानन, रासपरायण, वृन्दाविपिन - निवासी ॥६॥
आनन्द - वर्द्धन, प्रेम-निकेतन, फुलशरयोजक काम ।
गोपाङ्गनागण, चित्त-विनोदन, समस्त-गुणगण-धाम ॥७॥
यामुन - जीवन, केलिफरायण, मानसचन्द्र - चकोर ।
नाम-सुधारस, गाओ कृष्ण यश, राख बचन मन मोर ॥८॥





### 372. अरुणोदय कीर्त्तन ###
उदित अरुण पूरब तिमिर भागे,
द्विजमणि सुन्दर गौराङ्ग जागे,
भक्त समूह लीन्हो साथे,
जावत नगर ब्राजे ।
ताथइ ताथइ बाजत खोल,
घन घन ता पे झांझ को रोल,
प्रेम से ढल ढल सोना को अंग,
चरणन नूपुर बाजे ॥
मुकुन्द माधव यादव हरि,
कहे बोलो रे बोलो वदन भरि,
बृथा नींद वश गई सब राति,
दिवस शरीर साजे ।
पायो रे दुर्लभ मानुष तन,
करते हो क्या कुछ सोचा न मन,
अब न भजे यदि यशोदा सुत,
अन्त में मनवा लाजे ॥
उदित तपन होवत अस्त,
इते दिन खोये होय के व्यस्त,
तब काहे अब आलस करते,
नाहिं भजो ब्रज - राजे ।
जीवन अनित्य जानिये सार,
ता पे बहु विधि विपद भार,
हरिनाम आश्रय यतन से करके,
रहिये अपने काजे ॥
कृष्ण नाम सुधा करके पान,
जुड़ाओ 'भक्तिविनोद' प्राण,
हरिनाम के सम कछु नहिं और,
चौदह भुवन मांझे ।
जीवों के कल्याण साधन काम,
प्रगटियो जगत् मधुर नाम,
अविद्या तम हित भानु रूप से,
हृदय - गगन विराजे ॥


### 373. राधा जु आरति ###
जय जय राधेजी मैं शरण तुम्हारी ।
ऐसे आरति जाऊँ बलिहारी ॥
पाट पटम्बर ओढ़े नील सारी ।
सीथक सिन्दूर जाऊँ बलिहारी ॥
वेश बनायो प्रिय सहचरी ।
रत्न सिंहासन बैठियो गौरी ॥
चहुँ दिश सखि-गण दें करतारी ।
आरति करती ललिता पियारी ॥
रत्न जड़ित मणि माणिक मोती ।
झलमल अभरण प्रति अंग ज्योती ॥
चहुँदिशि सहचरी मंगल गाय
प्रिय नर्म सखीगण चमर डुलाय ॥
सोपद पंकज सेवन आशा ।
दास 'मनोहर' करत भरोसा ॥


### 374. राधा जु शोभा ( आरति ) ###
वृषभानु नन्दिनी की शोभा बनि ।
वरण किरण छवि जैसे दामिनि ॥
चरण कमल पर, नखर निशाकर,
मंजित रंजित मधुर ध्वनि ।
किये विधि अद्भुत, उरु युग निर्मित,
क्षीण कटि नीलम वसन कासिनी ॥
किये मुख चन्द, जिनि कोटी चन्द,
काम कमान भौहें मृगनयनी ।
श्याम भुजंगिनी, वेणी की लावनी,
आनन्द मति गति दुःख हरनी ॥


### 375. श्री नाम कीर्त्तन -1 ###
जय नन्दनन्दन गोपीजन वल्लभ, राधानायक नागर श्याम ।
सो शचीनन्दन नदीया पुरन्दर, सुरमुनिगण मन मोहन धाम ॥
जय निजकान्ता कान्ति कलेवर, जय निज प्रेयसी भाव विनोद ।
जय ब्रजसहचरी लोचन मंगल, जय नदीया वधु नयन आमोद ॥
जय जय श्रीदाम सुदाम, सुवलार्जुन प्रेम प्रवर्द्धन नवघन रूप ।
जय रामादि सुन्दर प्रिय सहचर, जय जय मोहन गौर अनूप ॥
जय अतिबल, बलराम प्रियानुज, जय जय नित्यानन्द आनन्द ।
जय जय सज्जन गण भय-भञ्जन 'गोविन्ददास' आश अनुबन्ध ॥


### 376. श्री नाम कीर्त्तन -2  ###
जय जय राधेकृष्ण राधेकृष्ण राधे गोविन्द ।
जय जय श्यामसुन्दर मदनमोहन वृन्दावन चन्द्र ॥
जय जय राधारमण रासविहारी श्रीगोकुलानन्द ।
जय जय राधाकांत राधाविनोद श्री राधागोविन्द ॥
जय जय रासेश्वरी विनोदिनी भानुकुल चन्द्र ।
जय जय ललिता विशाखा आदि जेती सखी वृन्द ॥
जय जय श्री रूपमञ्जरी आदि मञ्जरी अनंग ॥
जय जय पौर्णमासी कुन्दलता अरु वीरावृन्द ।
कृपा करि देह युगल चरणारविन्द ॥


### 377. श्रीनाम-कीर्त्तन -4###
राधावल्लभ माधव ब्रजपति मुकुन्द ।
गोपीनाथ मदनमोहन रास रसानन्द ॥
आनन्द सुखद कुञ्जविहारी गोविन्द ।
रसिक शेखर कृष्ण ब्रजजनानन्द ॥
राधामाधव कुञ्जविहारी ।
गोपीजन वल्लभ गिरिवरधारी ॥
यशोदानन्दन, ब्रजजन रञ्जन ।
यामुन--तीर - वन - चारी ॥
राधावल्लभ राधा विनोद ।
राधामाधव राधा प्रमोद ॥१॥
राधारमण, राधानाथ,
राधा वरण मोद ।
राधा रसिक, राधाकान्त,
राधा मिलन मोद ॥२॥
जय यशोदानन्दन कृष्णगोपाल गोविन्द ।
जय मदन-मोहन हरे अनन्त मुकुन्द ॥१॥
जय अच्युत माधव राम वृन्दावनचन्द्र ।
जय मुरली-वदन श्याम गोपी जनानन्द ॥२॥


### 378. गौर-गोविन्द आरति ###
भाले गौर गदाधर आरति निहारी ।
नदिया पूरब दिशि जाऊँ बलिहारी ॥
कल्पतरु तरे रत्नसिंहासन-ऊपरी ।
सखी मांझ विराजत किशोर किशोरी ॥
पुरट जड़ित किते मणि गज मोती ।
झमकि झमकि लगे प्रति अंग ज्योती ॥
नील नीरद सोहे विद्युत माला ।
दुहुँ अङ्ग मिलि शोभा भुवन उजाला ॥
शंख बाजे घंटा बाजे बाजे करताल ।
मधुर मृदङ्ग बाजे परम रसाल ॥
विशाखादि सखी वृन्द दुहुँ गुण गावें ।
प्रिय नर्म सखी गण चमर डुलावें ॥
अनंग मञ्जरी चुवा चन्दन देवे ।
मालती की माला रूप मञ्जरी पहरावे ।
पञ्च प्रदीप जले करपूर बाती ॥
ललिता सुन्दरी करे युगल आरती ॥
देवी, लक्ष्मी, श्रुति सब धरणी लोटायें ।
गोपीजन अधिकार सो नहिं पायें ॥
'भक्तिविनोद' रही सुरभि की कुञ्जन ।
आरति दरश सुख करे प्रेम भुञ्जन ॥


### 379. प्रार्थना-लालसामयी ###
गौराङ्ग बोलत जो होय पुलक शरीर ।
हरि हरि बोलत जो नयन बहे नीर ॥
कब नित्यानन्द चन्द्र करि हैं करुणा ?
हरि हैं सकल मम संसार वासना ॥
विषय छांड़ि कब शुद्ध होगो मन?
नयन-भरि देखि हौं श्रीवृन्दावन ॥
रूप, रघुनाथ पद कमल रहे आश ।
प्रार्थना करत सदा 'नरोत्तमदास' ॥


### 380. देशराग ###
देखो देखो देखो मेरो नित्यानन्द ।
भुवन मोहन रूप प्रेमानन्द ॥
प्रेमदाता मेरो निताइ चान्द ।
जगत में डारियो प्रेम की फान्द ॥
सुन्दर सोने को वर्ण निताइ ।
देखत जोहि मोहित भाई ॥
सबको दर्शन लालच भारी ।
देखत जो घर जावत ना री ॥
बोले निताइ बोलो गौर हरि ।
प्रेम में नाचे दो भुज पसारी ॥
नाचे निताइ गौर रस रास ।
वंचित यह 'राधावल्लभ-दास' ॥




### 381. पठ-मञ्जरी ###
निताइ मोर जीवन धन निताइ मेरो जाति ।
निताइ के बिन मेरो और नहिं गति ॥
माया के सुख के मुख में भरि देऊं छाई ।
नगर-नगर मांगि खाऊँ भजिहौं निताइ ॥
जो देश निताइ विमुख सो देश न जाऊँ ।
निताइ विरोधी संग प्रभु! नहीं पाऊँ ॥
गंगा जिनको पद-जल शिव शिर धरे ।
ऐसे निताइ भजन बिन दुःखी जीव मरे ॥
'लोचन' कहे मेरो निताइ जो जन न माने ।
वाको भजन विनती कृष्ण नहिं सुने काने ॥




### 382. निताइ गुणमणि श्री नित्यानन्द गुण वर्णन ###
निताइ गुणमणि मेरो निताइ गुणमणि ।
प्रेम बाढ़ लाके सब डुबा दी धरणी ॥
सोई प्रेम की बाढ़ निताई सभी देश में लाये ।
दीन हीन भगत जन सब ही तो डुबाये ॥
कोउ नाहिं बाचे पतित पामर अभागे ।
ब्रह्मा को दुर्लभ प्रेम सब कोई मांगे ॥
करुणासिन्धु नित्यानन्द भक्ति गंगा लाये ।
जाकी प्रेमामृत बाढ़ घर घर फिराये ॥
'लोचन' कहे मेरो निताइ जिन नहिं भजियो ।
आत्मघात कियो तिन जानियो सुनियो ॥


### 383. अदोष दरशि मेरो प्रभु नित्यानन्द ###
अदोष दरशि मेरो प्रभु नित्यानन्द ।
भजियो न ऐसो प्रभु चरणारविन्द ॥
हाय! रे न जानूँ मैं कैसो असुर ।
पाइके न भजियो ऐसो दयालु ठाकुर ॥
हाय! रे अभागा प्राण कौन सुख चाय ।
बोल के निताइ नाम मर नहिं जाय ॥
निताइ करुणा सुन पाषाण पिघले ।
हाय! रे दारुण हिया काहे नहिं गले ॥
निताइ चैतन्य अपराध नहिं धरें ।
जहाँ तहाँ जिन प्रेम भक्ति दान करें ॥
जड़ भये चैतन्य न यह मन जागो ।
'कृष्णदास' कहत मैं बड़ोई अभागो ॥


### 384. घनाश्री ###
वन्दे प्रभु नित्यानन्द, केवल आनन्द कन्द,
झलमल आभरण साजे ।
दोउ ओर श्रुति मूले, मकर कुण्डल झूले,
गले दिव्य कौस्तुभ विराजे ॥
सुवलित भुजदण्ड, जिनि करि बरखण्ड,
तामें शोभित हेम दण्ड ।
अरुण अम्बर पहरे, सिंह की चाल विचरे,
देख कांपें असुर पाषण्ड ॥
देख अंग शुद्ध स्वर्ण, दोउ नयन रक्त वर्ण,
जा से झरें हैं मकरन्द ।
सुमेरु पर्वत में ऐसे, गंगाधरा बहे जैसे,
देख देख सुर गण आनन्द ॥
सर्व अंग पुलक छटा, जैसे बनी कदम्ब घटा,
उछलत कांपे वसुमति ।
गर्जन जभी करें, भय से पाखण्डी मरें,
देख ब्रह्मलोक करें स्तुति ॥
चैतन्य को प्रेम रतन, जीवों को देत यतन,
सबहीं पावें परम आनन्द ।
कहे 'वृन्दावनदास' अपना करम दोष,
भजियो नहिं निताइ पद द्वन्द ॥


### 385. आनन्द कन्द निताइ चन्द ,तोड़ी ###
आनन्द कन्द निताइ चन्द, अरुण नयन बयन छन्द,
करुण-कपूर सघन झूर, हरि हरि बोल बोले रे ।
नटन रंग, भगत संग, विविध भाष रसत रंग,
ईषत हास मधुर भाष सघन दोल रे ॥
पतित कोर जपत गौर ये दिन रजनी आनन्द भोर,
प्रेम रतन करिया यतन जग जने करे दान रे ।
कीर्त्तन मांझ रसिक राज जैसे स्वर्ण गिरि विराज,
ब्रज विहार रस विखा मधुर-मधुर गान रे ॥
धूलि धूसर धरणि ऊपर, कबहुँ लुटत प्रेम में भर,
कबहुँ चलत कबहुँ गिरत कबहुँ अट्टहास रे ।
कबहुँ स्वेद कबहुँ खेद कबहुँ पुलक स्वर विभेद,
कबहुँ लम्फ कबहुँ जम्फ कबहुँ छाड़े श्वास रे ॥
करुणासिन्धु अखिल बन्धु कलियुग तम-कुलक इन्दु,
जगत् लोचन दुःख विमोचन निताइ पुराई आश रे ।
अन्ध अधम दीन दुर्जन प्रेम दान पायो जगजन,
सबहि पावत केवल वंचित यह 'राधावल्लभदास' रे ॥


### 386. राग ###
सोना को वदन डगमगि अंग ।
का सुर-नदी बहे नयन तरंग ॥
नाचत गौरा परम आनन्द ।
चहुँ दिग् घेरि गावत निज वृन्द ॥
कर करताल बाजत मधुर मृदंग ।
हेरत सुरध्वनि उथले तरंग ॥
भावा-वेश में गद्गद भाष ।
बलिहारी 'वासु' मधुर मुख हास ॥


### 387. कानड़ा ###
निरुपम हेम ज्योति जिन वरण ।
संगीत-रंगित रंजित चरण ॥
नाचत गौर हरि गुण मणिया ।
चहुँ दिग् हरि-हरि धनि-धनि ध्वनिया ॥
शरद इन्दु निन्दे सुन्दर वयना ।
अनुक्षण प्रेम भरे दोउ नयना ॥
विपुल पुलक परिपूरित देहा ।
अपने ब्रज रस नव - नव नेहा ॥
जग भरि पूरत प्रेमानन्द ।
सो रस वञ्चित दास गोविन्द ॥


### 388. मंगल गुर्जरी ###
विनोद बन्धन नाचे शचि नन्दन चहुं दिशि रूप प्रकाश ।
वाम में पंडित प्रिय गदाधर दक्षिण नरहरि दास ॥
गौराङ्ग अंग कनक कदम्ब जस ऐसो पुलकि आभा ।
आनन्द विभोर ठाकुर नित्यानन्द देखे गौराङ्ग शोभा ॥
जाको अनुभव सोइ समझइ, कहन न जाय प्रकाश ।
श्रीकृष्णचैतन्य ठाकुर नित्यानन्द, गुणगाय 'वृन्दावनदास'


### 389. घनाश्री ###
पूनो को शशिमुख का मन्त्र जापे ।
बिम्ब विड़म्बित अधर काहे काम्पे ॥
गौरा नाचे नटन रंगिया ।
जग जीव मन बान्धे प्रेम धन दिया ॥
चन्द्र रोवत मुख चन्द्र देखिया ।
तपन रोवत आँखि जलद हेरिया ॥
उज्ज्वल काञ्चन नवाञ्चल गौरा ।
वक्ष पर बहत प्रेम जल धारा ॥
कहे 'नयनानन्द' भरे मन-उल्लास ।
पुनः का देखिहौं गौर गदाधर पास ॥


### 390. श्रीराग -1 ###
गौर चन्द्र नाचे मोर गौर चन्द्र नाचे ।
भागवत गण सब चलत पाछे पाछे ॥
कनक बदन बनि गौर अंग छटा ।
झलमल करे मुख चन्दन को फोटा ॥
बसु रामानन्द श्रीनिवास आदि साजे ।
गदाधर नरहरि दोउ ओर राजे ॥
भगत मण्डल माँझ नाचे गौर राय ।
नदिय के लोग सब दरश हेतु धाय ॥


### 391. मधुर मधुर गौर किशोर करण कामोद ###
मधुर मधुर गौर किशोर मधुर मधुर नाट ।
मधुर मधुर सब सहचर मधुर मधुर हाट ॥
मधुर मधुर मृदङ्ग बाजत मधुर मधुर तान ।
मधुर रस मतवाले भगत गावत मधुर गान ॥
मधुर हेलन मधुर झूमन मधुर मधुर गति ।
मधुर मधुर वचन सुन्दर मधुर मधुर प्रीति ॥
मधुर अधर जैसे शशधर मधुर मधुर हास ।
आरति रीति चरित मधुर मधुर मधुर भास ॥
मधुर युगल नयन कमल मधुर दृष्टि फिराय ।
मधुर प्रेम को मधुर बादर वंचित 'शेखर राय' ॥


### 392. तथा राग ###
श्रीकृष्णचैतन्य गौरा शचीजू के लाल ।
वे ही हैं पूरब थे गोकुल गोपाल ॥
कोई कहें जानकी वल्लभ थे राम ।
कोई कहे नन्दलाल थे घनश्याम ॥
पहले ये काला था गोपी प्रेम भोरा ।
चिन्तत राधा को वरण सोइ भयो गोरा ॥
छल छल अरुण नयन अनुरागी ।
भाव अस्थिर उर भयो वैरागी ॥
संन्यासी वैरागी होय, भ्रमियो देश देश ।
कहुँ नहिं पायो राधा प्रेम को उद्देश ॥
'गोविन्द दासिया' कहे किशोरी किशोरा ।
स्वरूप रामनन्द मन सोइ रस भोरा ॥


### 393. मलार ###
नाचे गौरा प्रेम भोरा, घन घन बोले हरि ।
कबहुँ वृन्दावन करि स्मरण कबहुँ कहे प्राणेश्वरि ॥
जावक वरण वसन कटि काछे गौरा अङ्ग सुहाय ।
कबहुँ कबहुँ यमुना-यमुना कहि सुरधनि तट धाये ॥
ताता थई-थई मृदङ्ग बाजत झन-झन करताल ।
नयनाम्बुज से बहत सुरनदी गल दोले वनमाल ॥
आनन्दकन्द श्रीगौरचन्द्र दीन जनहिं करें दाया ।
'गोविन्ददास' करम आस सो पद पंकज छाया ॥


### 394. तोड़ी ###
नाचे रे भल गौर किशोर रँगिया ।
हेम किरणियाँ, गौर सुन्दर तनु, प्रेम भरे डोलत डगमगिया ॥
वृन्दावन यमुना, पुलिन गोवर्द्धन, सुमिर-सुमिर पड़े ढुलिया ।
मुरली मुरली पुकारत घन घन रहत मुरली मुख हेरिया ॥
राधा भाव में राधा वरण भयो सुन्दर श्याम त्रिभंगिया ।
राधा कहत जाने श्री गदाधर वाम ओर नित संगिया ॥


### 395. पठ मञ्जरी ###
नाचय चैतन्य चिन्तामणि ।
वक्ष पे पड़े धारा मुक्ता गांथनि ॥
प्रेम में गद्गद भूमि लुठत जाय ।
हुँकार देकर कबहुं उठत धाय ॥
घन घन श्वास छोड़े भुज को पसारी ।
पतित जनों से बुलवाय हरि ॥
हरिनाम करे गान जपे अनुक्षण ।
समझ नहिं परे कुछ विचित्र लक्षण ॥
अपार महिमा गुण जगजन गाय ।
बसु रामानन्द तासों प्रेम धन चाय ॥


### 396. सुहइ ###
मेरो गौराङ्ग जाने प्रेम को मर्म ।
राधा चिन्तन करि भयो राधा वर्ण ॥
"रा" कहत होय प्रेम पूर्ण कलेवर ।
"धा" के कहे बहे दोउ नयन ढर ढर ॥
धारा धरणी सघन बहि जावत ।
पुलक पूरित तनु राधा नाम गावत ॥
मन निमग्न प्रिया भाव प्रकाश ।
एक मुख का कहे 'यदुनाथ दास' ॥


### 397. तोड़ी ###
सुनि वृन्दावन गुण रस उन्मत मन बाहु
उठाय बोले हरि ।
फिरत नाचत गौर राय अश्रु धारा बहत जाय
नयन युग प्रेम की गगरी ॥
रस परिपाटी नट नाम संकीर्त्तन भट्ट
प्रेम रंगी संगी गण संग ।
मूर्ति मनोहर भाव से गर गर
विलसत सहित उपांग ॥
पुरुष प्रकृति पर मन्मथ मनोहर
कैवल्य लावण्य सुख सीमा ।
रस को सागर गौर बहुत गम्भीर धीर
नहिं राखि काहु की गरिमा ।
उन्नत कंधर श्री गौर सुन्दर पुलकित अंग प्रकाश ।
चूवा चन्दन अंग विलेपन 'वासु' मांगे प्रेम विलास ॥


### 398. श्रीराग -2 ###
जीवों के भाग्य अवनि आयो गौर हरि ।
भुवन मोहन-रूप सोना वरण धरि ॥
कलियुग वासी जीव अचेतन ।
हरिनाम देकर किये सब चेतन ॥
नित्यानन्द, अद्वैत, गदाधर ।
सकल भगत बीच साजे नटवर ।
खोल करताल मजीरा घन रोल ।
भावावेश गौरा बोले हरि बोल ॥
भुज उठाय नाचे शची नन्दन ।
रमाइ सुन्दर नाचे श्रीरघुनन्दन ॥
श्रीनिवास, हरिदास और वक्रेश्वर ।
द्विज हरिदास नाचे पंडित शंकर ॥
जय जय जय ध्वनि जगत् प्रकाश ।
आनन्द मगन 'वृन्दावन दास' ॥
कलि घोर-तिमिर, विषय विष जरत जग,
धर्म करम भये दूर ।
बिन यतन चिन्तामणि, विधि ने मिलायो आनि,
गौरा बड़ो दया को ठाकुर ॥
भाई रे भाई गौर गुण कहे नहिं जायें ।
बहु शत आनत बहु चतुरानन,
वर्णत पार न पायें ॥
चार वेद षड दर्शन पढ़ि के जो गौराङ्ग न भजि हैं ।
वृथा सब अध्ययन, नयन विहीन जन,
दर्पण अन्ध का सजि हैं ॥
वेद-विद्या सब, कुछ नहिं जाके,
सो जो गौराङ्ग जाने सार ।
'नयनानन्द' भने सोही सकल जाने,
सब सिद्धि तिन कर मझार ॥


### 399. तोड़ी ###
जय जय अद्वैताचार्य दयामय ।
करत हुँकार गौर अवतार लाय ॥
प्रेमदाता सीतानाथ करुणा सागर ।
जाके प्रेम रस आयो गौराङ्ग ठाकुर ॥
जा पे करुण करि कृपा दृष्टि चाय ।
प्रेम वश में सो जन चैतन्य गुण गाय ॥
तिनके चरण जिन लियो है शरण ।
सो जन पायो गौर-प्रेम महाधन ॥
ऐसो दया की निधि काहे विसरायो ।
'लोचन' कहे निज माथ बज्र गिरायो ॥


### 400. पठ मञ्जरी ###
जय जय पण्डित गोसाई ।
जिनकी कृपा से चैतन्य निधि पाई ॥
गौराङ्ग चन्द्र में ऐसो जु प्रीति ।
गदाधर प्राणनाथ भइ गौर ख्याति ॥
गौर गत प्राण जाना जाय नहिं प्रेम ।
कृष्ण सेवा हेत तजत क्षेत्रवास नेम ॥
गडाइ गौराङ्ग, गौराङ्ग गदाधर ।
श्रीराम जानकी जैसे एक कलेवर ॥
जैसे एक प्राण राधा वृन्दावन चन्द्र ।
तैसे प्रेम श्रीगौराङ्ग गदाधर चन्द्र ॥
कहे 'शिवानन्द' देखो जाके अनुराग ।
श्याम तनु गौर होय रह्यो प्रेम मांग ॥


### 401. श्रीराग -3###
जय जय प्रभु मोर ठाकुर हरिदास ।
जिन कियो हरिनाम महिमा प्रकाश ॥
गौर भक्त गण बीच सर्व अग्रगण्य ।
जाको गुण गाय रोवे आपनि श्रीचैतन्य ॥
अद्वैताचार्य प्रभु की प्रेम सीमा ।
तिनहिं जानियो हरिदास की महिमा ॥
नित्यानन्द जाको प्राण सम जाने ।
चरण परस से महि देह धन्य माने ॥


### 402. रूप गोस्वामी जी की महिमा ###
जो कलि रूप शरीर न धारत ।
तो ब्रज प्रेम महानिधि कोठरी कौन कपाट उघाड़त ॥
नीर क्षीर हंस पान विधायन कौन पृथक करि पावत ।
को सब तजि भजि श्री वृन्दावन को रस ग्रन्थन विरचत ॥
जब ऋतु वन फूल फलत नाना विध मन-राजी अरविन्द ।
सो मधुकर बिन पान कौन जानत विद्यमान करि बन्ध ॥
को जानत मथुरा वृन्दाबन को जानत ब्रज नीति ।
को जानत राधा माधव रति को जानत सोइ प्रीति ॥
जाकर चरण प्रसाद सकल जन गाय गवाय सुख पावत ।
चरण कमल शरणागत माधव तव महिमा उर मांगत ॥


### 403. सारङ्ग ###
जय रसिक शिरोमणि सनातन रूप ।
श्री ब्रज प्रेम भगति रस कूप ॥
राधा कृष्ण भजन हित लागि ।
श्रीवृन्दावन परम वैरागी ॥
श्री गोपाल भट्ट रघुनाथ ।
मिलके सकल रसिक जन साथ ॥
सब मिल ब्रज रस रीति प्रचारी ।
युगल भजन धन जगत् विखारी ॥
अनुक्षण गौरचन्द्र गुण गाय ।
भरे प्रेम उर नाहिं समाय ॥
कहुँ नहिं देखे ऐसे उदास ।
मनोहर सतत चरण करे आश ॥


### 404 सनातन गोस्वामी महिमा ###
जय जय प्रभु श्रील सनातन नाम ।
भरियो भुवन महा पद गुण ग्राम ॥
तजियो सकल सुख सम्पद अपार ।
श्रीकृष्ण चैतन्य चरण कियो सार ॥
श्रीवृन्दावन भूमि कियो वास ।
लुप्त लीलास्थल कीन्ह प्रकाश ॥
श्री राधा मदनमोहन सेवा परिचारि ।
श्रीमद्भागवत अर्थ विचारि ॥
युगल भजन लीला गुण नाम ।
रचि रस-ग्रन्थ सकल सुख धाम ॥
गौर-प्रेम में सतत विभोर ।
वृन्दावन विचरत चहुँ ओर ॥
पुलक गात भर नयनहिं नीर ।
राधा-श्याम कहे पड़त अधीर ॥
भाव विभूषित सकल शरीर ।
अनुक्षण विहरत यमुना के तीर ॥
जाके करुणा वृन्दावन पाई ।
भावे मनोहर सोइ गुसाईं ॥


### 405 रूप सनातन विरह ###
साधु-सिरोमणि रूप सनातन ।
जिनकी भक्ति एक सर निबही प्रीति कृष्ण राधा तन ॥
जाको काज संवार्यो चित्त दै हित कीनौ छिन तातन ।
जाके विषय-वासना देखी मनसा करी न बातन ॥
श्रीवृन्दावन की सहज माधुरी रोम-रोम सुख गातन ।
सब तजि कुँजकेलि भज अहर्निसि अति अनुराग सदा तन ॥
तृन हूं ते नीचे तरु हूं ते सहकर अमानी मान सुहातन ।
असि धारा व्रत और निवाह्यौ तिन मन कृष्ण कथा तन ॥
करुणासिन्धु कृष्णचैतन्य की कृपा फली दुहुं भ्रातन ।
तिन बिनु 'व्यास' अनाथ भये सब सेवत सूखे पातन ॥


### 406. श्रीनिवासाचार्य गुण वर्णन ###
जय जय श्री श्रीनिवास गुण धाम ।
दीन हीन तारण, प्रेम रसायन, ऐसो मधुरिम नाम ॥
काञ्चन वरण हरण तनु सुललित,
कौषिक वसन विराजै ।
प्रेम नाम करि कहत भागवत,
सोइ वरण तनु साजै ॥
निज निज भगत पार्षद संगहि,
प्रकट सुचरणारविन्द ।
निरवधि वदनहि नाम विराजत,
राधे कृष्ण गोविन्द ॥
युगल भजन लीला आस्वादन,
ग्रन्थ कल्पतरु हाथ ।
तुम बिन अधम शरण को देवत,
'गोविन्द दास' अनाथ ॥


### 407. उदार श्रील नरोत्तमदास ठाकुर ###
जय श्री नरोत्तम परम उदार ।
जगजन रंजन, कनक कंज रुचि,
जनु मकरन्द वरिषे अनिवार ॥
झलमल विपुल, पुलक-मन मण्डित,
निरुपम वदन निरत मृदु हास ।
ढल - मल नयन, करुण रस रंजित,
हरइ श्रवण मन वचन विलास ॥
निरुपम तिलक, ललाट मधुर तर,
तुलसी माला कुल कण्ठ उजोर ।
सुवलिनी बाहु, ललित कर पल्लव,
परिसर उर उपमा नहिं थोर ॥
कटि तट क्षीण, नील नव अम्बर,
पीन प्रवर उरु गढ़ल सुढ़ार ।
कोमलचरण कमल, अति शीतल,
विलसत नरहिर हृदय मँझार ॥


### 408. गोविन्द कविराज प्रभु ###
जय गोविन्द विदित महि माझ ।
प्रेम रतन धन वितरण पण्डित,
निरुपम मधुर चरित कविराज ॥
परम विचित्र काव्य विन्यास,
का रचन सुकोशल नहे अवगाह ।
तिक्षण वाण सम वेधइ हिय शिर,
घुमड़ रसिक गण सुनइ उच्छाह ॥
वृन्दाविपिन समाज राजतहिं,
श्रीमद् जीव जगत् जन प्राण ।
प्रमुदित चित्त प्रशंसि परस्पर,
करु नित्य गीत अमिय रसपान ॥
श्रील नरोत्तम, रामचन्द्र सह,
उमड़त हिय सुख कहन न जाय ।
गावइ अखिल लोक अति उन्मत,
'नरहरि ' कुमति विमुख भयो ताय ॥


### 409. श्यामानन्द प्रभु महिमा ###
जय जय सुखमय श्यामानन्द ।
अविरत गौर प्रेम रस निमग्न,
झलकत तनु नव पुलक आनन्द ॥
श्याम गौर चरित-चय विलपत,
वदन सुमाधुरी हरये प्राण ।
निरुपम हरि परिकर गुण सुनइते,
झर झर झरइ सुकमल नयन ॥
उमड़त हिय अनिवार चुयत घन,
स्वेद विन्दु सह तिलक उजोर ।
अपरुप नित्य मधुर तर कीर्तन,
तुलसी माल उर चंचल थोर ॥
सुमधुर गीत धुनत अनुमोदन,
भुज भंगिम कर तरल ललाम ।
पद तल ताल धरत कत भाँतिक,
मरि मरि निछनि दास 'घनश्याम' ॥


### 410. रसिकमुरारी प्रभु गण वर्णन ###
जय जय रसिक सु रसिक मुरारी ।
करुणामय कलिकलुष विभञ्जन,
निर्मल गुण गण जन मनोहारी ॥
प्रबल प्रताप पूज्य परमाद्‌भुत,
भक्ति प्रकाशक सुखद सुधीर ।
डगमग प्रेम हेम सम उज्ज्वल,
झलकत अतिशय बलित शरीर ॥
श्यामानन्द चरण चित-चिन्तन,
अनुक्षण संकीर्त्तन रस पान ।
जाकर सब रस गौर चन्द्र बिनु,
का कहौं स्वप्ने ना जानये आन ॥
अपरूप कीर्ति लसत त्रिजगत् मधि,
कविवर काव्य विहित अनुपाम ।
निपट उदार चरित चारु कछु,
समुझि ना सकत पतित 'घनश्याम' ॥


### 411. राग गौरी ###
साँचे मन्दिर हरि के सन्त ।
जिहि में मोहन सदा विराजत तिनहिं न छोड़त अन्त ॥
जिनि महँ रुचिकर भोग भोगावत पाँचों स्वाद वदन्त ।
जिनि महँ बोलत हँसत कृपा करि चितवत नैन सुपन्त ॥
अपने मन भागवत सुनावत रति दै रस वरषन्त ।
जिनमें वसि सन्देह दूरि करि देह धर्म परयन्त ॥
जहाँ न सन्त तहाँ न भागवत भक्त सुसील अनन्त ।
जहाँ न 'व्यास' तहाँ न रास रस वृन्दावन कौ मन्त ॥
भावत हरि प्यारे के प्यारे ।
जिनके दरस परस हरि पाये उघरे भाग हमारे ॥
दूरि भये दुःख दोष हृदै के कपट कपाट उघारे ।
भवसागर बूड़त हमसे अपराधी बहुत उचारे ॥
भूत पितर देई देवा सों झगरे सकल निवारे ।
सुक मुख वचन रचन कहि कोटिक बिगरे 'व्यास' सुधारे ॥


### 412. धन मेरो नित्यानन्द, स्वनिष्ठा ###
धन मेरो नित्यानन्द, पति मम गौर चन्द्र,
प्राण मेरे युगलकिशोर ।
अद्वैत आचार्य बल, गदाधर मेरो कुल,
नरहरि हिय की हिलोर ॥
वैष्णवन पद धूलि, सोइ मम स्नान केलि-
तर्पण वैष्णव जन नाम ।
किया है विचार मन, भक्ति रस चाखन,
मध्यस्थ भागवत प्रमाण ॥
वैष्णव उच्छिष्ट, जा में मेरो मन निष्ठ,
वैष्णव नाम से उल्लास ।
वृन्दावन चबूतरा, तामें मेरो मन घिरा,
कहे दीन 'नरोत्तम दास' ॥


### 413. मन को सीख ###
भजो रे भजो रे मेरो मन अति मन्द ।
( भजन बिन गति नाई रे )
( भज ) ब्रजवन में राधा कृष्ण चरणारविन्द ॥
( ज्ञान कर्म छाड़ि रे )
( भज ) गौर, गदाधर, अद्वैत गुरु नित्यानन्द ।
( गौर कृष्ण अभेद जानि रे )
( गुरु कृष्ण प्रिय मानि रे )
( स्मर ) श्रीनिवास, हरिदास, मुरारी, मुकुन्द ॥
( गौर प्रेम भरे स्मर रे )
( स्मर ) रूप, सनातन, जीव, रघुनाथ द्वन्द ।
( मन यदि भजन करो हे )
( स्मर ) राघव, गोपाल भट्ट, स्वरूप रामानन्द ।
( कृष्ण प्रेम यदि चाहो हे )
( स्मर ) गोष्ठी सह कर्णपूर, सेन शिवानन्द ।
( सदा स्मर स्मर हे )
( स्मर ) रूपानुग रसिक जन भजन आनन्द ।
( ब्रजवास यदि चाहो हे )
राधा कृष्ण बोलो बोलो बोलो सब भाई ।
( यह ) शिक्षा दियो, जग भ्रमियो, फिरे नाचत गौर निताई ॥
( वृथा ) मायाजाल में पड़ियो भूल के, ऊपर नीचे डुबकी खाइ ।
( जीव ) कृष्णदास, यह विश्वास, करिये तो फिर दुःख नाइ ॥
( कृष्ण ) बोलो जब, पुलक तब, प्रेम से अंखियाँ वरषे आइ ।
( राधा ) कृष्ण बोलो, संग चलो, यही मात्र भिक्षा चाइ ॥
( जाय ) सकल विपद, 'भक्तिविनोद' बोलें जभी श्रीनाम गाई ॥



### 414. गावत गौर चन्द्र जीव उद्धारे ###
गावत गौर चन्द्र जीव उद्धारे, हरे कृष्ण हरे ॥ध्रुव ॥
हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे, हरे कृष्ण हरे ।
हरे राम हरे राम राम राम हरे हरे, हरे कृष्ण हरे ॥
बोल रसना उच्च स्वरे ।
श्री नन्द नन्दन, यशोदा जीवन, श्री राधारमण प्रेम भरे ॥
प्रेम भरे बोलो भाई, श्री राधारमण नाम प्रेम भरे बोलो ।
श्रीमधुसूदन, गोपी प्राणधन, मुरली वादन नृत्य कर ॥
नाचत नाचत बोलो भाई, मुरली वदन नाम नाचत नाचत बोलो रे ।
अघ निसून, पूतन घातन, ब्रह्म विमोहन ऊर्द्ध करे ।
भुज उठाय बोलो भाई ।
ब्रह्म विमोहन नाम भुज उठाय बोलो भाई ॥





### 415. श्रीनाम कीर्तन - 3###
गावत मधुर गौर भाव भरे ।
हरे कृष्ण हरे कृष्ण, कृष्ण कृष्ण हरे हरे ।
हरे राम हरे राम, राम राम हरे हरे ॥
घर में रहो, वन में रहो, सदा हरि हरि कहो ।
सुख में दुःख में, भूलो मती, मुख से हरिनाम गहो रे ॥
माया जाल बद्ध भये, वृथा बुरे काज किये,
अब तन चेतन पायो, राधा माधव नाम बोलो रे ॥
जीवन भयो है शेष, भजो नहीं हृषीकेश,
'भक्ति विनोदोपदेश' नाम रस में मत्त रहो रे ॥


### 416. मन रे चेत ###
एक बार सोच मन, आशा वश भ्रमत भ्रमत,
पायो कौन सुख या जीवन में ।
कौन तुम कहाँ से हे, कौन काज यहाँ आये,
यहाँ कौन काम किये, जाओ कहाँ शरीर पतन पे ॥
काहे सुख दुःख भय, अहंता ममता मय, तुच्छ जय पराजय,
क्रोध हिंसा द्वेष अन्य जन से
'भक्ति-विनोद' कहे, करो गौर पदाश्रय, चिदानन्द रस मय,
बन राधा-कृष्ण के भजन से ॥




### 417. अंग उपांग अस्त्र पारिषद ###
अंग उपांग अस्त्र पारिषद संग में ।
नाचे भाव-मूर्ति गौरा रंग में ॥
गावत कलियुग पावन नाम ।
भ्रमत शचीसुत नदिया धाम ॥
( हरे ) हरये नमः कृष्ण यादवाय नमः ।
गोपाल गोविन्द राम श्री मधुसूदन ॥
हरे कृष्ण हरे ॥ ध्रु ॥
निताइ कैसो नाम लायो रे ।
नाम लायो, नाम बाजार में, श्रद्धा मूल्य बिकायो रे ।
हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे ।
हरे राम हरे राम राम राम हरे हरे ॥
( निताइ ) जीव दशा, मलिन देखि रे, नाम लायो ब्रजधाम से रे ।
ये नाम शिव जपे, पाचों मुख से, मधुर ये हरि नाम ।
ये नाम नारद जपे वीणा स्वर से, मधुर ये हरि नाम ॥
नामाभास से अजामिल बैकुण्ठ गयो रे ।
ये नाम बोलता बोलत ब्रज चलो रे ॥
( 'भक्ति विनोद' बोले )


### 418. परम धन 'राधा' ###
राधा भजन यदि मति नहिं भजऊ ।
कृष्ण भजन सब अकारण गयऊ ॥
आतप रहित सूरज नहिं जानूँ ।
राधा रहित माधव नहिं मानूँ ॥
केवल माधव सेवत अज्ञानी ॥
राधा अनादर करत अभिमानी ॥
कबहुँ न करिये ताकर संग ।
चाहत चित्त यदि ब्रज रस रंग ॥
राधिका दासी जो होय अभिमान ।
शीघ्र मिलत तब गोकुल प्राण ॥
ब्रह्मा, शिव, नारद, श्रुति नारायणी ॥
राधिका पद-रज पूजत मानी ॥
उमा, रमा, रुक्मणी, शची, ब्रह्माणी ।
राधा-अंश सब कहें मुनि वाणी ॥
अस राधा सेवन है जिनको व्रत ।
'भक्ति-विनोद' तिन पद रज चहत ॥


### 419. राधा जु का रास मण्डल त्याग ###
श्री ब्रज विपिन यमुना के कूल ।
मंच मनोहर शोभित फूल ॥
देखि लता मुख, भागत दुःख ।
पक्षी बोलत उपजत सुख ॥
सुगन्ध वायु बहत बहु धीरे ।
अलि कुल मधु लोभ से फिरें ॥
बासन्ती राका उडुप तदा ।
कौमदी बितरे सादर सदा ॥
अस सु समय रसिकवर ।
विरचियो रास मुरलीधर ॥
शतकोटी गोपी बीच में हरि ।
राधा सह नाचत आनन्द करि ॥
माधव मोहिनी गावत गीत ।
हर लियो सकल जगत् चित्त ॥
स्थावर जंगम मोहलियो सती ।
हरण करी चन्द्रावली की मती ॥
मथ के ब्रजकिशोर हृदय ।
छिप गयो राधा ताहि समय ॥
'भक्तिविनोद' परमाद कोह से ।
रास भंजियो आज राधा विछोह से ॥










`,xp=`







### 420. राधिका जु महिमा ###
शतकोटी गोपी माधव मन ।
राख सकत नहिं करि बहु यतन ॥
वेणु गीत गावत राधिका नाम ।
आओ आओ राधे पुकारत श्याम ॥
छोड़ के श्रीरास मण्डल तब ।
राधा को ढूँढन जावत जब ॥
रोवत बोलत कुञ्ज में कान्ह ।
दरश दिये राधा राखो प्राण ॥
निरजन कुञ्ज में राधा को पायो ।
मिल के तब हरि प्राण जुड़ायो ॥
कहत तुम बिन कौन को रास ।
तुम्हार लागि मम ब्रज वास ॥
अस श्रीराधिका चरण तले ।
'भक्तिविनोद' रोय के बोले ॥
तव परिकर महँ मोहे गनि ।
किंकरी करिके राखो अपनी ॥
.......


### 421. राधा दास्य ###
राधा कमल पद, सब सुख सम्पद,
यतन से जो न आराधे ।
राधा पदांकित धाम, मधुर वृन्दावन नाम,
यदि नहिं आश्रय साधे ॥
राधा भाव गम्भीर, चित्त जाको महाधीर,
तिन संग न कियो जीवन में ।
तब कैसे श्यामानन्द, रससिन्धु स्नानानन्द,
तोय मिलें सोचि देख मन में ॥



### 422. राधिका उज्ज्वल रस की आचार्या###
राधिका उज्ज्वल रस की आचार्या ।
राधामाधव शुद्ध प्रेम विचार्या ॥
यतन से सेवे जो राधा-पद धन को ।
सोइ पावे कृष्ण-पद अमूल्य रतन को ॥
राधा-पद बिन कबहुँ कृष्ण नहिं मिलें ।
राधा दासी पाय कृष्ण सर्व वेद बोलें ॥
छोड़त धन, जन, कलत्र, सुत, मित्र, छोड़त करम ज्ञान ।
राधा-पद पंकज, मधुर रस सेवन, 'भक्ति विनोद' प्रमाण ॥




### 423. राधाकुण्ड तट कुंज कुटीर###
राधाकुण्ड तट कुंज कुटीर ।
गोवर्द्धन पर्वत यमुना तीर ॥
कुसुम सरोवर मानस गङ्गा ।
कालिन्द नन्दिनी विपुल तरङ्गा ॥
वंशीवट गोकुल धीर समीर ।
वृन्दावन तरु लतिका कनीर ॥
खग मृग कूल मलय वातास ।
मयूर भ्रमर मुरली विलास ॥
वेणु, श्रृङ्ग, पद चिह्न मेघमाला ।
बसन्त शशांक शंख करताला ।
युगल विलास अनुकूल जानूँ ।
लीला विलास उद्दीपक मानूँ ॥
ये सब छोड़त कहीं नहीं जाऊँ ।
ये सब छोड़त पराण हराऊँ ॥
'भक्तिविनोद' कहे सुनु कान्ह ।
तुमरो उद्दीपक हमरो प्राण ॥


### 424. सिद्धि-लालसा ###
देखत देखत भूलि हौं कब मैं अपनों स्थूल परिचय ?
नयन से हेरहुँ ब्रजपुर शोभा, नित्य चिदानन्द मय ॥
वृषभानुपुर में जनम लेहूँ यावट विवाह सोहै ।
वृज गोपी भाव होय सुभाव आन भाव नहिं रहै ॥
निज सिद्ध देह निज सिद्ध नाम निज रूप स्ववसन ।
राधा कृपा बल से पाऊँगो कब कृष्ण प्रेम प्रकरण ॥
यमुना सलिल जायके कब बूझि हौं युगल रस ।
प्रेम मुग्ध होय बावरी प्राय गावहूँ श्रीराधा यश ॥


### 425. यमुना पुलिन कदंब कानन में लीला-कीर्तन ###
यमुना पुलिन कदंब कानन में का देख्यो सखी आज ?
श्याम वंशी धारी मणि मंच ऊपर करि लीला रस राज ॥
कृष्ण केलि सुधा वरषन ।
अष्ट दलोपरि श्रीराधा श्रीहरि अष्ट सखि परिजन ॥
सुगीत नर्तन, सब सखी गण तोषत युगल धन ।
कृष्ण लीला लखि प्रकृति सुन्दरी विस्तारत शोभा वन ॥
घर न जाइहौं वन प्रवेसिहौं सो लीला लोभ धरे ।
तजि कुल लाज भजि ब्रजराज 'विनोद' विनती करे ॥


### 426. सिद्धि-लालसा ###
कब श्रीगौर वन में सुरधुनी तीर, हा राधे कृष्ण बोले ।
रोवत भ्रमत देह सुख छोड़ि, नाना लता तरु तले ॥
श्वपच घर में माँग के खाव हूँ, पीऊँ सरस्वती जल ।
पुलिन पुलिन लोटत धूलि में करूँ कृष्ण कोलाहल ॥
धाम वासी जन चरण प्रणति करि माँगू कृपा लेश ।
वैष्णव चरण धूलि बदन रचि धरि के अवधूत वेष ॥
गौड़ ब्रज वन में भेद न देखि हौं होऊँगो ब्रजवासी ।
धाम को स्वरूप नयन स्फूरि हैं होऊँगो श्रीराधा दासी ।





### 427. अवतार सार गौर अवतार ###
अवतार सार, गौर अवतार, काहे न भजियो ताहे ।
नीर तीर वास, गयो ना पियास, आपन करम माहे ॥
कंटक को तरु सेवत, निशि दिन, आशा अमृत पान ।
प्रेम कल्पतरु गौराङ्ग मेरो लीजो काहे विष मान ॥
सौरभ के आश, सूंघत पलाश, नासा पोस्यों कीट ।
इक्षु दण्ड जानि, काठ चूसत, का विधि पावो मीठ ॥
हार जानि कै, कंठ में पहिरो शमन किंकर साँप ।
शीतल मानि कै , अग्नि में परि पावत बज्र ताप ॥
संसार भजत, भूलत गौराङ्ग, सुनत न संतन गाथा ।
यह अरु पर, दोउ काल खोवत, खायउ आपन माथा ॥



### 428. वृषभानु सुता चरण सेवन ###
वृषभानु सुता चरण सेवन कब होऊँ पाल्य दासी ।
श्रीराधा सुख सतत साधन में रहि हौं सदा पियासी ॥
श्रीराधा सुख में श्रीकृष्ण सङ्ग में कबहुं न होवहुं कामी ।
सखीगण मम परम सुहृद युगल प्रेम के गुरु ।
तद अनुगा हो सेवी हौं राधा के चरण कल्पतरु ॥
राधा पक्ष छांड़ि जे जन ते जन रहे जहाँ मन जाको ।
मैं तो श्रीराधिका पक्षपाती सदा कबहुँ न हेरिहों ताको ॥





### 429. गौर न होते, कैसी होती###
गौर न होते, कैसी होती, का विधि रहती देह ।
कौन जनातो जग में ब्रजरस, राधाकृष्ण सुनेह ॥
मधुर वृन्दा-विपिन माधुरी, प्रवेश चातुरी सार ।
ब्रज गोपिन को भाव प्रेम रस, को देतो संसार ॥
गौर हरि गुन गावो पुनः-पुन, सरल भाव धर ध्यान ।
भावसागर में ऐसे दयालु, देखे सुने न आन ॥
गलियो न हृदय गौर नाम से, काहे धरियो देह ।
'वासु' का उर पाषाण से गढ़ि, कठिन बनायो येह ॥



### 430. परम करुणा, शरण दोउ जन, निताइ गौरचन्द्र###
परम करुणा, शरण दोउ जन, निताइ गौरचन्द्र ।
सर्व अवतार, सार शिरोमणि, केवल आनन्द कन्द ॥
भजिये भजिये, चैतन्य निताइ, सुदृढ़ विश्वास करि ।
छाँड़ि के विषय, सो रस महँ पड़ि, रसना कहिये हरि हरि ॥
देखिये चाहे, त्रिभुवन नाहे, ऐसो प्रेममय दाता ।
पशु पक्षी रोवें, पाषाण पिघलें, सुन जिनकी गुण गाथा ॥
संसार में फँस पड़ा रहा मैं, सा पद नहिं कियो आश ।
अपने करम से भोगूँ भव दुःख, कहत 'लोचनदास' ॥




### 431. हरि हरि कब होऊँ वृन्दावन वासी ###
हरि हरि कब होऊँ वृन्दावन वासी ।
निरखिहौं नयन युगल रूप राशी ॥
तजि के शयन सुख विचित्र पलंग ।
कब ब्रज धूलि धूसर होय अङ्ग ॥
षड़ रस भोजन दूर परिहरि ।
ब्रज घर घर माँग खाऊँ माधुकरि ॥
परिक्रमा करि भ्रमि हौं वन वन में ।
विश्राम करूँ जाय यमुना पुलिन में ॥
ताप दूरि करि हौं शीतल वंशीवटहिं ।
कुञ्जन में बैठि हौं वैष्णव निकटहिं ॥
'नरोत्तमदास' कहे करि परिहार ।
कब धौं ऐसी दशा होवे हमार ॥


### 432. भजहु रे मन श्रीनन्द नन्दन ###
भजहु रे मन! श्रीनन्द नन्दन, अभय चरणारविन्द रे ।
दुर्लभ मानव जनम सत्संग, तरहु ये भव सिन्धु रे ॥
भजहु ..........
शीत, आतप, वात, वरिषण, ये दिन यामिनी जागि रे ।
बिफले से बिनु कृपण दुर्जन, चपल सुख लव लागि रे ।
भजहु रे मन! .......
ये धन, यौवन, पुत्र, परिजन, इसमें क्या परतीति रे ।
कमल दल जल जीवन टलमल, भजहु हरि पद नीति रे ॥
भजहु .......
श्रवण, कीर्तन, स्मरण, वन्दन, पाद सेवन, दास्य रे ।
पूजन, सख्यजन, आत्मनिवेदन, गोविन्द दास अभिलाष रे ॥
भजहु रे मन! .......


### 433. कृष्ण का रूप कीर्तन ###
ब्रजराज के नन्दन नीलमणि ।
अति सुन्दर तिलक भाल बनि ॥
शिखि पुच्छ की बन्धनी वामें टली ।
फूल दाम निहारति काम ढली ॥
अति कुञ्चित कुन्तल लम्बी चली ।
मुख नील सरोरुह वेड़ि अली ॥
भुजदण्ड विखण्डित हेम मणि ।
नव वारिद विद्युत स्थिर जनि ॥
अति चञ्चल लम्बित पीत धटी ।
कल किङ्किणि संयुत पीत कटी ॥
पद नूपुर बाजत पंच रसे ।
वेणु रवहिं वियापित दिग्दशे ॥
योगी योग भुले भूनि ध्यान टले ।
धाय कामिनी कानन त्यजि कुले ॥
गज सर्प सजे गिरिराज चले ।
सुख रूप सुवीरुध पुष्प फले ॥
सुरासुर लज्जित शान्त मने ।
पद सेवक देव नृसिंह भणे ॥


### 434. गौर रूप कीर्तन ###
द्विजराज के नन्दन गौर मणि ।
अति सुन्दर तिलक भाल बनि ॥
फूल मालती माल गले पहरी ।
मुख कमल बदत श्रीहरि हरि ॥
मुख चन्द्र विनिन्दित चन्द्र कोटि ।
अरु लाजत हेरी छवि काम कोटि ॥
भुजदण्ड प्रसारत हेम मणि ।
नृत्यत धर चंचल पग धरणी ॥
पद नूपुर भर रस पञ्च ध्वनि ।
देह काञ्चन द्युति श्रम बिन्दु सनि ॥
स्वभक्त भृङ्ग वृन्द मधि राजे ।
संकीर्तन रास रसिक साजे ॥
बजे मृदङ्ग झांझ अति सुरसाला ।
नाचे नित्यानन्द सह शची लाला ॥
योगी योग भूले मुनि ध्यान तजे ।
पाय नामामृत रस गौर भजे ॥
कुल धर्म, कर्म जग जन भूले ॥
कलि भय नाशे सुकृत फूले ॥
दुःखी जीव लखि करुणा भारी ।
आये नदियापुर श्री वनवारी ॥
धरि राधाभाव-द्युति, नीलमणि ।
सिखवत जग ब्रजरस प्रीति घनि ॥
'विरही' अति दीन दुःखी जानी ।
रस प्रेम सुधा दो चखा अपनी ॥


### 435. नदिया गोद्रुम में नित्यानन्द , नगर कीर्तन ###
नदिया गोद्रुम में नित्यानन्द महाजन ।
नाम-बाजार खोलियो जीवों के कारण ॥
( श्रद्धावान जन हे श्रद्धावान जन हे )
प्रभु की आज्ञा से भाई मागूँ यह भिक्षा ।
बोलो कृष्ण भजो कृष्ण सुनो कृष्ण शिक्षा ॥
अपराध तजि गावो शुद्ध कृष्ण नाम ।
कृष्ण माता कृष्ण पिता कृष्ण धन प्राण ॥
कृष्ण का संसार करो तजो अनाचार ।
जीव दया, कृष्ण नाम सर्व धर्म सार ॥


### 436. बेलोयार ###
नाचत नीके गौर वर रत्ना ।
भक्त कल्पतरु कलिमल मथना ॥
गर-गर भाव तनु पुलकित सघन ।
निज गुण निगूढ़ प्रेम रस मगन ॥
भाव विभोर लोर झर नयना ।
निरविधि हरि हरि बोलत वयना ॥
श्रीपद कुसुम सुकोमल अरुणा ।
लुण्ठत भूमि करत अस करुणा ॥
अज भव आदि सेवित चरण ।
'शेखर' राखिये अशरण शरण ॥


### 437. सुहइ ###
सहजइ काञ्चन गौर ।
वदन-मनोहर वयस किशोर ॥
ता पे धरियो नटवर वेश ।
प्रति अंग तरंगित भावावेश ॥
नाचत नवद्वीप चन्द्र ।
जग मन निमग्न प्रेमानन्द ॥
विपुल पुलक अवलम्ब ।
विकसित भयो तहाँ भाव कदम्ब ॥
नयनन से पड़ती घन लोर ।
क्षणहि हँसत रोवत कर शोर ॥
रस भर गद्गद बोल ।
चरण परस महि आनन्द हिलोर ॥
पूरी सकल जगत् जन आश ।
वंचित भयो क्यों 'गोविन्द दास' ॥




### 438. छायो नदिया नगर बधायो ###
छायो नदिया नगर बधायो, माड़ लागत परम सुहायो ।
प्रकटे श्रीशचीनन्दन गौरा, सबको मन उमगायो ॥
हरि हरि गावत नदिया वासी, नारिन मंगल गायो ।
सब सुर मिलि निज लोकन तें, सुमन झरी बरषायो ॥
ब्रह्मा वेद पढ़त कर स्तव, अरु नारद वीणा बजायो ।
होय दिगम्बर भोला डोलत, नाचत रङ्ग बढ़ायो ॥
जगन्नाथ सुत हित सुख पूरण, दीन सबहिं मन भायो ।
'विरही' गौर निमाई निरखत, अपनो आप भुलायो ॥
( २ )
फागुन पूनौ सुभ दिन आयो, लागत माई परम सुहायो ।
( श्री ) शची रानी सुन्दर सुत जायो, पुर नारी मिल मंगल गायो ॥
आंगन मोतिन चौक पुरायो, फूलन बन्दनवार बन्धायो ।
गौर रूप लखि जगत् भुलायो, अंगहि कोटि अनंग लजायो ॥
आनन्द तन मन सुधि विसरायो, 'विरही' अधम बिन मोल बिकायो ॥
( ३ )
आज परम मंगल दिन माड़ ।
विश्व भरण विश्वम्भर प्रकटे, प्रेमहि विश्व भराइ ॥
चन्द्र ग्रहण के ब्याज हरि हरि, जग जन नाम गवाइ ।
नाचत, आवत मृदंग बजावत, हरिजन मिलि समुदाइ ॥
मंगल मंगल जग मंगल हरि, रस झरि भरि वरषाइ ।
'विरही' दीन जनन की सुधि करि, आये भूतल धाइ ॥
( ४ )
मिश्र पुरन्दर मन्दिर सुन्दर आज बधाई बाजे ।
भुवन अनन्त पति अगतिन के गति, प्रगटे पतितन काजे ॥
मधुर श्याम घन राधिका रञ्जन, सुन्दर गौर वर साजे ।
श्रीनन्दनन्दन भए शचीनन्दन, श्रीशची गोद बिराजे ॥
वृन्दावन की महा मधुरिमा, प्रगटावन जग मांझे ।
'विरही' भानु नन्दिनी को ऋण, शोधन कीर्तन व्याजे ॥


### 439. राग देव गन्धार ###
बधाई बाजत रङ्ग भरी ॥टेक॥
श्री जगन्नाथ घर प्रकटे सुन्दर गौर हरी ।
शुभ नक्षत्र फागुन शुभ पूनो, शुभ दिन सुभग घरी ॥
परमानन्द भयो है तिहुँ पुर, सुर बरसत सब फूल झरी ।
पढ़त वेद ध्वनि द्विजवर सब नान्दी मुख श्राद्ध करी ॥
प्रफुल्लित श्रीशचि मात परस सुख, सागर माझ तरी ।
देत दान याचक जन को, मणि भूषण-वसन जरी ॥


### 440. पद बधाई ###
आज अति नदिया नगर में, घर घर आनन्द माई ।
शची गर्भ प्राची दिशि प्रकटे, गौर चन्द्र सुख दाई ॥
तिमिर अज्ञान मिटो त्रिभुवन को, सुजस चाँदनी छाई ।
भक्त कुमुद प्रफुल्लित भये शीतल, जग रवि ताप नशाई ॥
अद्भुत विधु पूनो फागुन को, निशि दिन उदित रहाई ।
घटे न बाढ़े कला परिपूरन, प्रेम अमिय बरसाई ॥
इनहिं निहार गगन शशि लज्जित, मन में तुच्छ कहाई ।
जियहिं सिहाइ कहत पुनि ऐसे, नख छवि किंचित पाई ॥
स्वर्ग सोम दरशत तिहि कालहिं, जगत् न चेत रहाई ।
नयन चकोर भये सन्तन के, निरखत रूप सदाई ॥
दशधा रस पीवत निशि बासर, भूले आनन्द माई ।
जगन्नाथ द्विजवर भागन की, कहाँ लौं करौं बड़ाई ॥
शेष सहस मुख अज भव गावत, गुननिधि पार न पाई ।
वृन्दावनदास कहा मति वरणें, प्रभु महिमा सरसाई ॥


### 441. होरी सारङ्ग ###
बड़ भागन यह फ़ागुन आयो ॥ बड़ भागन०॥
श्री गौराङ्ग महाप्रभु प्यारो हरि भक्तन हित प्रगटायो ॥
कलियुग के कलमष मेटन को, शची मात सुन्दर सुत जायो ।
सूरज सुयश उदय भयो भारी, तेज प्रताप जगत् छायो ॥
पूरन भए मनोरथ सबके, जगन्नाथ सुत जस गायो ।
'सरस माधुरी' मदन मनोहर, लालन को दर्शन पायो ॥


### 442. राग बिहार परज ###
जै-जै श्रीगौर किशोर की ॥
चन्द्र वदन लखि लजत मदन मन रसिकन के चितचोर की ॥
अलबेली अति बाँकी झाँकी चपल दृगन रस कोर की ।
'सरस माधुरी' ललित त्रिभङ्गी अद्भुत अङ्ग मरोर की ॥


### 443. राग सोरठ पद विनय ###
गौर हरि हम ओर निहारो ।
दास आपने जान जगद्गुरु भव सागर ते स्वामी तारो ॥
जन्म मरन के संकट मेटो हँस मेटो भय सकल निबारो ।
प्रेम भक्ति दे दान प्रानपति निज जन जान हमें प्रतिपालो ॥
अधम उधारन पतित तारन विरद दयानिधि आप विचारो ।
'सरस माधुरी' मङ्गल कर्ता है प्रसिद्ध जग नाम तुमारो ॥


### 444. राग ठुमरी पद जिला खमाच ###
गौर किशोर नाम भज भाई ॥ गौर किशोर०॥
जिनकी कृपा पतित भये पावन, कीरति सकल विश्व में छाई ॥
अधम शिरोमणि नीच यवन कुल तार दिये हैं जगाई मधाई ।
'सरस माधुरी' शरण लेहु प्रभु सबहिं बात बिगड़ी बन जाई ॥


### 445. राग सारङ्ग ###
श्री चैतन्य शरण जिन पाइ ॥ श्री चैतन्य ०॥
सोइ सोइ भये कृतारथ सहजहिं प्रभु कृपाल लीने अपनाइ ॥
हरि हरि बोल नाम की महिमा सबही विश्व बीच फैलाइ ।
'सरस माधुरी' पतितन तारन नाचत प्रमुदित भुजा उठाइ ॥


### 446. राग खमाच ###
हमारे प्यारे श्रीमत प्रभु कृष्णचैतन्य ।
आचारज शिरमौर सर्व जग तिन समान नहिं अन्य ॥
पतितन तारन कमर कसी जिन अतुलित गुन सौ जन्य ।
सरस माधुरी चरन शरण लई सोई भये जन धन्य ॥


### 447. राग श्याम कल्याण ###
दृगन भरि गौर रूप लख लीजै ।
कोटि इन्दु कान्ति सखीरी मुख पर वारन कीजै ॥
अपनों तन मन और सरबर धन न्यौछावर कर दीजै ।
'सरस माधुरी' शोभा को नित नैन निरख के जीजै ॥


### 448. राग पीलू वरवा ###
श्रीगौराङ्ग महाप्रभु साँचे ॥
अधमन के उधारन कारन हरि हरि बोल जगत् में नाचे ॥
किये कृतारथ अधम अनेकन कृष्ण नाम बोल यह याचे ।
'सरस माधुरी' रस के दाता निस दिन मेरे मन में राँचे ॥


### 449. राग जङ्गला सारङ्ग ###
श्रीचैतन्य तनक हँसि हेरो ।
रसना सों हरि हरि नित बोलों करो अनुग्रह नाथ सवेरो ॥
समय वृथा बीतत सुमिरन बिनु तुम बिन कौन हरे दुःख मेरो ।
'सरस माधुरी' कहत कर जोर करिये मोहि चरन को चेरो ॥


### 450. राग झंझोरी व श्याम कल्याण ###
बलि जैये चैतन्य चन्द्र की ॥
मदन मनोहर रूप अनूपम मूर्ति परमानन्द की ॥
मंद हसन मंद दसन वसन द्युति देखो आनन्द कन्द की ।
'सरस माधुरी' नख शिख शोभा निरख चरन रज बन्द की ॥


### 451. दैन्य और प्रपत्ति ###
हरि हे दयाल मोर जय राधा-नाथ ।
बार बार यही बार गहो मम हाथ ॥
बहु योनि भ्रमियो नाथ अब लियो शरण ।
अपने गुण से कृपा करो अधम तारण ॥
जगत् करण तुम ही जगत् के जीवन ।
तुम ही कहो कौन को हूँ हे राधारमण ॥
भुवन मंगल तुम भुवनों के पति ।
तुम यदि त्यागो नाथ का होय गति ॥
देख्यो विचार करि ये जगत् मंझारे ।
तुम बिना कोउ नहिं ये दास उद्धारे ॥


### 452. अब तो करुणा करो वैष्णव गुसाईं , वैष्णव-प्रार्थना ###
अब तो करुणा करो वैष्णव गुसाईं ।
पतित पावन तुम बिन कोउ नाहीं ॥
पाप नाश होय जासे कौन निकट जाऊँ ।
तुम सों दयाल प्रभु और कहाँ पाऊँ ॥
गङ्गा के परश करे पाछे होय पावन ।
दरश से पवित्र करो ऐसे परम गुन ॥
हरि अपराध से तो तारे हरिनाम ।
तव अपराध से नहीं कहीं कोई ठाम ॥
तुम्हारे हृदय में करें गोविन्द विश्राम ।
गोविन्द कहें मेरे वैष्णवजन प्राण ॥
प्रति जन्म आशा करूँ पद धूलि धन ।
अबकी बार अपना लीजिये 'दास नरोत्तम' ॥


### 453. उच्छवास ###
कब मेरो शुभ दिन होगो उदय ।
वृन्दावन धाम मम होय आश्रम ॥
छूटेगी संसार ज्वाला विषय वासना ।
वैष्णव संगति कर पूरेगी कामना ॥
धूरि धूसर होऊँ हरि संकीर्त्तन में ।
मत्त होय पड़ि रहौं वैष्णवचरण में ॥
कब श्रीयमुना तीर कदम्ब कानन ।
हेरूँ युगल रूप हृदय नयन ॥
कब सखि कृपा करि युगल सेवन ।
नियुक्त करि रखें मोहि अपने चरण ॥
कब श्रीयुगल लीला करूँ दर्शन ।
प्रेमानन्द भरि होऊँ देखि अचेतन ॥
पुनः पाय चेत उठि करि हौं स्मरण ।
जो-जो देखि कृष्ण लीला भरि अश्रुपूर्ण ॥
काकुती विनती करि वैष्णव सदन में ।
माँगि हौं भक्ति बिन्दु देवो मो दुर्जन में ॥
( श्री ) अनंग मंजरी जू के चरण शरण ।
ये 'भक्ति-विनोद' आश करे अनुक्षण ॥


### 454. जय जय श्रीकृष्णचैतन्य नित्यानन्द श्री नाम-संकीर्तन ###
जय जय श्रीकृष्णचैतन्य नित्यानन्द ।
जयाद्वैत चन्द्र जय गौर-भक्त वृन्द ॥
जय जय शचीसुत गौराङ्ग सुन्दर ।
जय नित्यानन्द पद्मावती के कुँवर ॥
जय जय सीतानाथ अद्वैत गोसाई ।
जिनकी कृपा से पाइ चैतन्य-निताइ ॥
जय जय गदाधर प्रेम के सागर ।
गौराङ्ग के प्रियत्तम पण्डित प्रवर ॥
श्री वंशीवदन जय गौर प्रियत्तम ।
श्रीवास पण्डित जय-जय भक्त गण ॥
सबकी चरण रेणु शिर रहे मोर ।
जाके प्रभाव नाशे कलि महा घोर ॥
जय जय गुरु गोसाईं शरण तुम्हार ।
जिनकी कृपा से तरूँ ये भव संसार ॥
जय जय रसिकेन्द्र श्री स्वरूप गोसाई ।
प्रभु के निकट जाकी बहुत बड़ाई ॥
जय रूप सनातन भट्ट-रघुनाथ ।
श्रीजीव गोपालभट्ट दास-रघुनाथ ॥
जय जय नीलाचल चन्द्र जगन्नाथ ।
मो पापी को कृपा करि करो आत्मसात ॥
जय श्रीगोपालदेव भक्तवत्सल ।
नवघन जैसे तनु परम उज्ज्वल ॥
जय जय गोपीनाथ प्रभु प्राण मोर ।
पुरी गोसाईं हित जाको नाम 'क्षीरचोर' ॥
जय राधे जय कृष्ण जय वृन्दावन ।
जय जय श्रीरासमण्डल सर्व्वोत्तम ॥
श्रीरास-नागरी जय जय नन्दलाल ।
जय जय मोहन श्री मदनगोपाल ॥
जय जय वंशीवट जय श्रीपुलिना ।
जय जय श्रीकालिन्दी जय श्रीयमुना ॥
जय रे द्वादशवन कृष्णलीला स्थान ।
ताल वन खजुर-वन भाण्डीर-वन नाम ।
जय जय बेलवन खदिर बहुला ।
जय जय कुमुद-काम्य वन कृष्णलीला ॥
जय जय निभृत-निकुञ्ज रम्य स्थान ।
जय जय श्रीवनादि भद्र-वन नाम ॥
जय जय श्यामकुण्ड जय ललिताकुण्ड ।
जय जय राधाकुण्ड प्रताप-प्रचण्ड ॥
जय जय मानसगङ्गा जय गोवर्द्धन ।
जय जय दान घाट-लीला सर्वोत्तम ॥
जय जय वृषभानुपुर नाम ग्राम ।
जहाँ संकेत-राधाकृष्णलीला स्थान ॥
जय जय विमलाकुण्ड जय नन्दीश्वर ।
जय जय कृष्ण केलि पावन-सरोवर ॥
जय जय रोहिणीनन्दन बलराम ।
जय जय राधाकृष्ण स्वयं रसधाम ॥
जय जय मधुवन मधुपान-स्थान ।
जहाँ मधुपान किये मत्त बलराम ॥
जय जय रामघाट परम निर्जन ।
जहाँ रासलीला कीन्हों रोहिणीनन्दन ॥
जय जय नन्दघाट जयाक्षय वट ।
जय जय चीरघाट यमुना निकट ॥
जय जय वृषभानु अभिमन्यु जय ।
कृष्ण प्राण तुल्य श्रीदामादि जय जय ॥
जय जय पौर्णमासी वलि योगमाया ।
राधाकृष्ण लीला किये काया आच्छादिया ॥
जय श्रीसरला वंशी त्रिलोकाकर्षिणी ।
कृष्णाधार स्थिता नित्य-आनन्दरूपिणी ॥
जय जय ललितादि सर्व्वसखी गण ।
जा सबन के प्रेमाधीन श्रीनन्दनन्दन ॥
जय जय ब्रज गोपश्रेष्ठ नन्दराज ।
जय जय ब्रजेश्वरी-श्रेष्ठा गोपीमाझ ॥
जय जय सर्व्वश्रेष्ठ श्रीवृन्दावन ।
वेद अगोचर स्थान कन्दर्प मोहन ॥
जय जय रत्नवेदी रत्नसिंहासन ।
जय जय राधाकृष्ण संग सखीगण ॥
सुनो सुनो अरे भाई! करिये प्रार्थना ।
ब्रज में राधाकृष्ण लीला कीजिये भावना ॥
ये सब रसलीला जो करें स्मरण ।
शिर धरि वन्दौं सदा तिनके चरण ॥
आनन्द से बोलो हरि भजो वृन्दावन ।
श्रीगुरु वैष्णव पद राखि निज मन ॥
श्रीगुरु-वैष्णव-पाद-पद्म करूँ आश ।
नाम संकीर्त्तन कहे 'नरोत्तमदास' ॥


### 455. महाप्रभुजी का शतनाम गान ###
( १ )
जगन्नाथ सुत महाप्रभु विश्वम्भर ।
मायापुर शशी नवद्वीप - सुधाकर ॥
शचीसुत गौरहरि निमाइ-सुन्दर ।
राधाभाव कान्ति-आच्छादित नटवर ॥
नामानन्द-चपल बालक मातृभक्त ।
ब्रह्माण्डवदन तर्की कौतुकानुरक्त ॥
( २ )
विद्यार्थी - उडुपति चौरद्वे मोहन ।
तैर्थिक-सर्वस्व ग्राम्यबालिका-कीड़न ॥
लक्ष्मी प्रति वरदाता उद्धत बालक ।
श्रीशची के पति-पुत्र-शोक-निवारक ॥
लक्ष्मीपति पूर्वदेश - सर्वक्लेशहर ।
दिग्विजयी-दर्पहारी विष्णुप्रियेश्वर ॥
आर्य धर्म-पाल पितृ-गयापिण्डदाता ।
पुरीशिष्य मध्वाचार्य-सम्प्रदाय-पाता ॥
कृष्णानामोन्मत्त कृष्णतत्त्व- अध्यापक ।
नाम संकीर्तन युगधर्म-प्रवर्त्तक ॥
अद्वैत-बान्धव श्रीनिवास-गृहधन ।
नित्यानन्द-प्राण गदाधर के जीवन ॥
( ३ )
अन्तर्द्वीप - शशधर सीमन्त-विजय ।
गोद्रुम-विहारी मध्यद्वीप-लीलाश्रय ॥
कोलद्वीप-पति ऋतुद्वीप-महेश्वर ।
जन्हु - मोदद्रुम - रुद्रद्वीप के ईश्वर ॥
नवखण्ड-रङ्गनाथ जान्हवीजीवन ।
जगाइ-माधाइ आदि दुर्वृत्त तारण ॥
नगर कीर्तनसिंह काजी-उद्धारण ।
शुद्धनाम प्रचारक भक्तार्तिहरण ॥
नारायणी-कृपासिन्धु जीवों के नियन्ता ।
अधम-पड़ुया-दण्डी भक्तदोष-हन्ता ॥
श्रीकृष्णचैतन्यचन्द्र भारती-तारण ।
परिव्राज-शिरोमणि उत्कल-पावन ॥
( ४ )
अम्बुलिङ्ग - भुवनेश - कपोतेश - पति ।
क्षीरचोर गोपाल-दर्शन-सुखी यति ॥
निर्दण्डि-संन्यासी सार्वभौम-कृपामय ।
स्वानन्द-आस्वादानन्दी सर्वसुखाश्रय ॥
पुरट - सुन्दर वासुदेव-त्राणकर्त्ता ।
रामानन्द-सखा भट्टकुल-क्लेशहर्त्ता ॥
( ५ )
बौद्ध-जैन-मायावादि कुतर्क-खण्डन ।
दक्षिण-पावन, भक्ति ग्रन्थ-उद्धारण ॥
आलाल-दर्शनानन्दी रथाग्र-नर्तकः ।
गजपति-त्राण देवानन्द-उद्धारक ॥
कुलिया-प्रकाशे दुष्ट पड़ुया त्राण ।
रूप-सनातन-बन्धु सर्व जीव प्राण ॥
( ६ )
वृन्दावनानन्दमूर्ति बलभद्र - सङ्गी ।
यवन-उद्धारी भट्ट वल्लभ रङ्गी ॥
काशीवासी-संन्यासी-उद्धारी प्रेम दाता ।
मर्कट वैरागी-दण्डी आचाण्डाल-त्राता ।
भक्तों के गौरवकारी भक्त प्राण धन ।
हरिदास- रघुनाथ- स्वरूप-जीवन ॥
नदीया नगर निताइ नाच नाच गायेरे ।
'भक्तिविनोद' बलि चरणकमल जायेरे ॥


### 456. श्रीकृष्ण का विंशोत्तरशत नाम संकीर्तन ###
( १ )
यशोमती-स्तन्यपायी श्रीनन्दनन्दन ।
इन्द्रनीलमणि ब्रज-जन को जीवन ॥
श्रीगोकुल-निशाचरी पूतना-घातन ।
दुष्ट-तृणावर्त-हन्ता शकट-भञ्जन ॥
नवनीत चोर, दधिहरण-दयाल ।
यमल-अर्जुन-भञ्जी गोविन्द गोपाल ॥
( २ )
दामोदर वृन्दावन-गोवत्स-राखाल ।
वत्सासुरान्तक हरि निज-जनपाल ॥
बकशत्रु, अघहन्ता, ब्रह्मविमोहन ।
धेनुक-नाशय कृष्ण कालियदमन ॥
पीताम्बर मोरपुच्छधारी वेनुधर ।
भाण्डीर कानन, लोल दावानल-हर ॥
( ३ )
नटवर गुहाचर शरतविहारी ।
बल्लवीवल्लभ देव गोपीवस्त्र हारी ॥
यज्ञपत्नीगण प्रति करुणा के सिन्धु ।
गोवर्द्धनधृक् माधव ब्रजवासि-बन्धु ॥
इन्द्र दर्पहारी, नन्द रक्षिता, मुकुन्द ।
श्रीगोपीवल्लभ रासक्रीड़ा पूर्णानन्द ॥
( ४ )
श्रीराधावल्लभ राधामाधव सुन्दर ।
ललित-विशाखा-आदि सखी-प्राणेश्वर ॥
नवजलधर कान्ति मदनमोहन ।
वनमाली स्मेरमुख गोपी प्राणधन ॥
त्रिभङ्गी मुरलीधर यामुन-नागर ।
राधाकुण्ड-रङ्गनेता रस के सागर ॥
( ५ )
चन्द्रावली-प्राणनाथ कौतुकाभिलाषी ।
राधामान-सुलम्पट मिलन-प्रयासी ॥
मानस-गङ्गा को दानी प्रसूनतस्कर ।
गोपीसह हठकारी ब्रजवनेश्वर ॥
गोकुल-सम्पद गोप दुःख-निवारण ।
दुर्मद-दमन भक्त - सन्तापहरण ॥
( ६ )
सुदर्शन-मोचन श्रीशङ्ख चूड़ान्तक ।
रामानुज श्यामचाँद मुरलीवादक ॥
गोपीगीत-श्रोता मधुसूदन मुरारी ।
अरिष्टघातक राधाकुण्डादि-विहारी ॥
व्योमन्तक पञ्चनेत्र केशीनिसूदन ।
रङ्गक्रीड़ा कंसहन्ता मल्लप्रहरण ॥
( ७ )
वसुदेव-सुत वृष्णिवंश-कीर्तिध्वज ।
दीननाथ मथुराश देवकीगर्भज ॥
कुब्जा-कृपाय विष्णु शौरि नारायण ।
द्वारकेश नरकघ्न श्रीयदुनन्दन ॥
श्रीरुक्मिणीकान्त सत्यापति सुरपाल ।
पाण्डव-बान्धव शिशुपालादि को काल ॥
( ८ )
जगदीश जनार्दन केशवार्तत्राण ।
सर्व-अवतार-बीज विश्वेर निदान ॥
मायेश्वर योगेश्वर ब्रह्मतेजाधार ।
सर्वात्मा के आत्मा प्रभु प्रकृति के पार ॥
पतित पावन जगन्नाथ सर्वेश्वर ।
वृन्दावनचन्द्र सर्व रसों के आकर ॥
नगर नगर गौर हरि गाये ।
'भक्तिविनोद' बलि-बलि जाये ॥


### 457. राधे जय जय माधव-दयिते ,श्रीराधिका-स्तवः ###
राधे जय जय माधव-दयिते ।
गोकुलतरुणी मण्डल-महिते ॥ध्रुव०॥
दामोदर - रतिवर्द्धन - वेशे ।
हरि - निष्कुट वृन्दाविपिनेशे ॥
वृषभानू दधि - नवशशिलेखे ।
ललितासखि गुणरमित-विशाखे ॥
करुणां कुरु मयि करुणा-भरिते ।
सनक - सनातन - वर्णित - चरिते ॥



#अर्थ#
"हे माधव प्रिये ! आपकी जय हो, जय हो । हे गोकुल तरुणी
( गोपी कुल ) मण्डल में पूजित, दामोदर रति वर्द्धन वेशधारिणी, हे कृष्ण
के गृहाराम स्वरूप श्री वृन्दावन की अधीश्वरी तुम्ह श्री वृषभानुराज रूपी
समुद्र में नवोदित चन्द्रमा जैसे, ऐसे स्वरूप वाली तुम्ह ललिता की प्रिय
सखी एवं सौहार्द गुण से विशाखा को वश में करने वाली, करुणा रस से
सर्वदा परिपूर्ण हो, सनक सनातन भी तुम्हारे गुण वर्णन करते हैं । हे श्री
राधे ! आप मुझ पर करुणा करें ।"


### 458. श्रीकृष्ण-स्तवः ###
श्रील रूपगोस्वामी कृत

( कृष्ण ) देव भवन्तं वन्दे ।
मन्मानसधुकरमर्पय निजपदपङ्कज-मकरन्दे ॥ध्रुव०॥
यद्यपि समाधिषु विधिरपि पश्यति न तव नखाग्रमरीचिम् ।
इदमिच्छामि निशम्य तवाच्युत तदपि कृपादद्भुतवीचिम् ॥
भक्तिरुदञ्चति यद्यपि माधव न त्वयि मम तिलमात्री ।
परमेश्वरता तदपि तवाधिक दुर्घटनाविधत्री ॥
अयमविलोतयाद्य सनातन कलिताद्भुत-रसभारम् ।
निवसतु नित्यमिहामृतनिन्दिनि विन्दन्मधुरिमसारम् ॥


#अर्थ#
"हे देव ! मैं आपकी वन्दना करता हूँ । मेरे मन रूपी भँवरे को
आपके खिले हुये चरणकमलों के मधुपान में लगाइये । हे अच्युत ! यद्यपि
चतुर्मुख ब्रह्मा भी समाधि योग में तुम्हारे नखों की कान्ति को दर्शन करने में
असमर्थ है, तथापि मैं आपकी अद्भुत कृपा तरंग को सुनकर यह इच्छा
करता हूँ । हे माधव ! यद्यपि आप में मेरी तिलमात्र ( जरा भी ) भक्ति का
उदय नहीं है, तब भी आप में जो परमेश्वरता विद्यमान है उससे दुर्घट कार्य
की घटना भी असम्भव नहीं है । इसलिये मेरा मन मधुकर मधुपान में लुब्ध
होकर आपके चरण कमलों में निश्चल रूप से वास करे । तब तो माधुर्य सार
अवश्य ही प्राप्त करेगा । हे सनातन ! क्योंकि आपके चरण कमल के मधु के
आगे अमृत भी तुच्छ है ।


### 459. नन्दोत्सवादि भैरव-राग ###
पुत्रमुदारमसूत यशोदा ।
समजनि बल्लवततिरतिमोदा ॥ध्रुव०॥
कोऽप्युपनयति विविधमुपहारम् ।
नृत्यति कोऽपि जनो बहुवारम् ॥
कोऽपि मधुरमुपगायति गीतम् ।
विकिरति कोऽपि सदधि नवनीतम् ॥
कोऽपि तनोति मनोरथपूर्तिम् ।
पश्यति कोऽपि सनातनमूर्तिम् ॥


#अर्थ#
"यशोदादेवी ने सर्व शुभलक्षण वाले पुत्र को जन्म दिया । तब
गोपगण अति आनन्दित हुए । फिर किसी ने विविध उपहार अर्पण किये ।
कोई आनन्द से बार-बार नृत्य करने लगे और कोई मधुर स्वर से गीत गाने
लगे । कोई लोग दधि मक्खन दूसरों के ऊपर फेंकने लगे । इस तरह कोई
अपना मनोरथ पूर्ण करने लगे और दूसरे कुछ गोप सनातन-मूर्ति
श्रीकृष्णका दर्शन करने लगे ।"


### 460. आसावरी ###
श्रीनन्दम् देवर्षिः प्रोत्साहयति

सूनुरद्भुतसुन्दरोऽजनि नन्दराज तवायम् ।
देहि गोष्ठजनाय वाञ्छितमुत्सवोचितदायम् ॥ध्रुव०॥
विप्रवृन्दमभूदलंकृतिगोधनैरपि पूर्णम् ।
गायनानपि मद्विधान्ब्रजनाथ तोषय तूर्णम् ॥
तावकात्मजवी क्षणक्षणनन्दि मद्विधचित्तम् ।
यन्न कैरपि लब्धमर्थिभि रेतदिच्छति वित्तम् ॥
श्री सनातनचितमानसकेलिनीलमराले ।
मादृशां रतिरत्र तिष्ठतु सर्वदा तव बाले ॥


#अर्थ#
"देवर्षि नारद आदि गायकरूप से नन्द महाराज को अभिवादन
करके बोले, हे ब्रजनाथ नन्दराज ! आपके अति सुन्दर पुत्र ने जन्म ग्रहण
किया है, सो आप सब ब्रजवासी गण को उत्सवोचित वस्तु अर्पण करके
मनोरथ पूर्ण कीजिये । आपके पुत्र के दर्शन के अतिशय आनन्द से हमारा
चित्त और कुछ नहीं चाहता । किन्तु किसी याचक ने जो भी पदार्थ कभी
नहीं पाया सो धन आप मुझ जैसे जन को दीजिये । श्रीसनातन के मन रूपी
सरोवर में क्रीड़ासक्त नीलहंस स्वरूप आपके इस बालक में सर्वदा हम
लोगों की रति रहे ।"


### 461. दोलोत्सव ( झूलन-उत्सव ) ###
आसावरी

विलसति दोलोपरि वनमाली ।
तरलसरोरुहशिरसि यथाली ॥ध्रुव०॥
निपतति परितो वन्दनपाली ॥
तं दोलयति मुदा सुहृदाली ॥
जनयति गोपीजन-करताली ।
कापि पुरो नृत्यति पशुपाली ॥
अयमारण्यकमण्डनशाली ।
जयति सनातनरसपरिपाली ॥


#अर्थ#
"चंचल पद्म के ऊपर विलास करने वाले भ्रमर की तरह पद्माकार
झूले के ऊपर श्रीकृष्ण शोभित हो रहे हैं । कोई एक प्रिय सखी श्रीकृष्ण को
झुला रही है । झूले के चारों ओर फल्गू चूर्ण सब पड़ रहा है । तुङ्गविद्या
आदि के ताली बजाने से श्रीकृष्ण को कौतुक हो रहा है । विशाखा आदि
सखी श्रीकृष्ण के आगे नृत्य करती है, श्रीकृष्ण अपने मनोहर नृत्य से
गोपीगण के चित्त को वशीभूत करते हैं । जिनका अंग वन के भूषणों से
भूषित है और जो नित्य सिद्ध रस के पोषक हैं उन श्रीकृष्ण की जय हो ।"


### 462. बसन्त-पञ्चमी ###
( बसन्त राग )

जय जय सुन्दर नन्दकुमार ।
सौरभसंकटवृन्दावनतटविहितबसन्तविहार ॥ ध्रु०॥
अभिनवकुङ्‌भलगुच्छसमुज्ज्वलकुञ्चितकुन्तलभार ।
प्रणयिजनेरितवन्दनसहकृत चूर्णितवरघनसार ॥
अधरविराजितमन्दतरस्मितलोचितनिजपरिवार ।
चटुलदृगञ्चलरचितरसोच्चलराथामदनविकार ।
निजवल्लभजनसुहृत - सनातनचित्तविहरदवतार ॥


#अर्थ#
"हे परम सुन्दर नन्दकुमार ! आपकी जय हो, आपकी जय हो ।
आप सौरभयुक्त वृन्दावन के तटप्रदेश में बसन्तविहार का विधान करते हैं ।
आपके केशकलाप अभिनवमुकुल गुच्छदार समुज्ज्वल और कुञ्चित हो रहे
हैं । प्रणयीजन के द्वारा डाले गये अवीरादि से मिश्रित कपूर की शोभा उसमें
हो रही है । आप अधरव्यापी ईषत्हास्य द्वारा अपने परिजन को लुब्ध कर
रहे हैं एवं चंचल दृगंचल के कटाक्ष से अनुरागिनी श्रीराधा के अनुराग
विकार को उत्पन्न कर रहे हैं । आप की भुवनमोहन मनोहर गति के द्वारा
मणिमाला चञ्चल हो रही है । आप अपने प्रिय जन के सुहृत् हैं और उनके
चित्त में आपका अवतार सर्वदा ही विराजमान रहता है ।"


### 463. बसन्त रास ###
ललितलवङ्ग लतापरिशीलनकोमल मलय समीरे ।
मधुकरनिकर करम्बित कोकिल कूजित कुञ्ज कुटीरे ॥
विहरति हरिरिह सरस बसन्ते ।
नृत्यति युवतिजनेन समं सखि विरहिजनस्य दुरन्ते ॥१॥
उन्मद मदन मनोरथ पथिक वधुजन जनित विलापे ।
अलि कुल सङ्‌कुल कुसुम समूह निराकुल वकुल कलापे ॥२॥
मृग मद सौरभभरवंश वदन वदल माल तमाले ।
युवजन हृदय विदारण मनसिज नख रुचि किंशुकजाले ॥३॥
मदन महीपति कनक दण्ड रुचि केसर कुसुम विकासे ।
मिलितशिली मुख पाटल पटल कृत स्मर तूण विलासे ॥४॥
विगलित लज्जित जगदवलोकन तरुण वरुण कृत हासे ।
विरहि निकृन्तनकुन्त मुखाकृति केतकिदन्तुरिताशे ॥५॥
माधविकापरिमलललिते नव मालति जाति सुगन्धौ ।
मुनिमन सामपि मोहनकारिणि तरुणाकारणबन्धौ ॥६॥
स्फुरदतिमुक्तलतापरिरम्भण मुकुलित पुलकित चूते ।
वृन्दावनविपिने परिसर परिगत यमुनाजल पूते ॥७॥
श्रीजयदेवभणितमिदमुदयति हरिचरणस्मृतिसारम् ।
सरसवसन्त समयवनवर्णन मनुगत मदन विकारम् ॥८॥


### 464. सरस्वति गीतकम् ###
प्रणतसकल सुख दायक ब्रजनायक हे!
वल्लभ राजकुमार ।
स्फुटसरसिरुहलोचन, भय मोचन हे ।
पालित निज परिवार ॥
जय जय प्राण सखे ॥
ब्रजतरुणी-नवनागर रस सागर हे,
रचित महारति रंग ।
रसिक युवति-परिहासक कृतरासक हे,
ललिता नंग तरंग ॥
मणिमय, वेणु लसन्मुख, नत-सन्मुख हे!
मृदु-मृदु हास विलास ।
कुलवनिता व्रत भञ्जन रिपु गञ्जन हे,
नवरति केलि निवास ॥
मधुर-मधुर-रस नूतन हत पूतन हे,
नवघन नील शरीर ।
तपनसुता-तट-सन्नट रति लम्पट हे,
धृतवर मणिगण हीर ॥
स्फुरदरुणाधर-पल्लव ब्रजवल्लभ हे,
राधा मानसहंस ।
श्रीलसरस्वति गीतकं हरि भावदं
मंगलमिह विदधाधु॥


### 465. श्री वृन्दावन रस लालस ###
बरसीमन्त - रसामृत - सरणी - धृत - सिन्दूर - सुरेखां ।
श्रीवृषभानुकुलाम्बुधि - सम्भव - सुभगसुधाकरलेखाम् ॥
स्फुरतु मनो मन निरवधि राधाम् ॥
मधुपति रूप गुण श्रवणोदित-सहज मनोभव-बाधाम् ।
सुरुचिर कबरी विराजित कोमल-परिमल-मल्लिसुमालां ॥
मदचल खञ्जन-खेलन गञ्जन लोचन कमलविशालाम् ।
मद करिराज-विराजदनूत्तम-चलित ललित गति भंगी ।
अति सुकुमार-कनक नव चम्पक गौर मधुर मधुरांगीम् ॥
मणि केयूर ललितवलयावलि मण्डितमृदुभुजबल्लीं ।
प्रति पदमद्भुत रूप चमत्कृति मोहन युवतीम तल्लीम् ॥
मृदु-मृदु हास ललित मुखमण्डल कृत शशिविम्ब विडम्बां ।
किङ्किणिजाल-खचित-पृथुसुन्दर-नवरसराशि नितम्बाम् ।
चित्रित-कञ्चुलिका-स्थगितोद्‌भट-कुचहाटकघट शोभां ।
स्फुरदरुणाधरस्वादुसुधारस-कृत-हरि-मानसलोभाम् ॥
सुन्दर-चिबुक-विराजित-मोहन-मेचक-विन्दुविलासां ।
सकनकरत्नखचित पृथुमौक्तिक-रुचिरुचिरोज्ज्वलनासार्म् ।
उज्ज्वल राग रसामृत - सागर - सारतनुं सुखरूपां ।
नवनवायमानसहज सुन्दर रुचि रुचिरवरभूपं ॥
नूपुरहार-मनोहर कुण्डल-कृतरुचिमरुणदुकूलाम् ।
पथि-पथि मदन मदाकुल-गोकुलचन्द्र-कलितपदमूलाम् ॥
रसिक सरस्वति - गीतमहाद्भुत राधारूप रहस्यं ।
वृन्दावनरसलालस - मनसाभिमुपगेयमवश्यम् ॥



### 466. नवद्वीप धाम अष्टकम् ###
नवातिनील-नीरद-प्रभा-विचित्र-गात्रकम्,
सुतीक्ष्ण-दंष्ट्र-भीषणं सुचक्र-धृक्-कलेवरम् ।
स्व-पार्षदैः सु-संवृतं सु-भक्त-कल्प-पादपम्,
नमामि गौर-सुन्दरं सु-नव्य-द्वीप-नायकम् ॥ 1 ॥

#हिंदी अर्थ#
[अत्यंत नीले मेघ की आभा के समान विचित्र शरीर वाले, 
तीक्ष्ण दंतों वाले (नृसिंह रूप की स्फूर्ति में), हाथ में चक्र 
धारण किए हुए, अपने पार्षदों से घिरे हुए और भक्तों के लिए 
कल्पवृक्ष स्वरूप, उन नवद्वीप के नायक श्री गौर सुंदर को मैं 
प्रणाम करता हूँ।]






















`,yp=`


### 501 ###





`,Sp=`


### 500. ### 




`,Bo=up+dp+fp+hp+mp+gp+pp+bp+vp+xp+yp+Sp,ci=[{id:"1",title:"प्रेम भक्ति चंद्रिका",fileName:"PDF",url:"https://drive.google.com/file/d/1nkO7moHZd6uVOH3L0HS6zuNAaEb_is0B/view?usp=sharing",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Shri.Prem.Bhakti.Chandrika.pdf",sizeBytes:28835840,displaySize:"27.5 MB"},{id:"2",title:"गौरपार्षद एवं गौडीय वैष्णव-आचार्यों का संक्षिप्त जीवन चरित्र",fileName:"PDF",url:"https://drive.google.com/file/d/1E3V8RcwedaWm-nMKWnhjZflkRU0ikpti/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Shri.Gaur-Parshad.and.Gaudiya.Vaishnava.Acharyas.pdf",sizeBytes:67108864,displaySize:"64 MB"},{id:"3",title:"गौरपार्षद एवं गौडीय वैष्णव-आचार्यों का संक्षिप्त जीवन चरित्र भाग 2",fileName:"PDF",url:"https://drive.google.com/file/d/1JSj18hh0Jja3Ox36QbEKnpuOhmqZAZcw/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Shri.Gaur.Parshad.-.Part.2.pdf",sizeBytes:42467328,displaySize:"40.5 MB"},{id:"4",title:"उपदेशामृत",fileName:"PDF",url:"https://drive.google.com/file/d/1o7GyR5nB1_5dStg61zEuZMG21VzRibjz/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Upadeshamrit.pdf",sizeBytes:40370176,displaySize:"38.5 MB"},{id:"5",title:"गीत रसामृत",fileName:"PDF",url:"https://drive.google.com/file/d/1RwDL9da_tZCiNs5csg_EYLnBxyK3vyFU/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Geet.Rasamrit.pdf",sizeBytes:30408704,displaySize:"29 MB"},{id:"6",title:"गुरुदेव श्री विरही जी महाराज जीवन चरित्र",fileName:"PDF",url:"https://drive.google.com/file/d/1TvPu0nnNWk8WKH88TJJa-MYU0hbDcq2q/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Gurudev.Shri.Virahi.Ji.Maharaj.-.Life.Biography.pdf",sizeBytes:80740352,displaySize:"77 MB"},{id:"7",title:"गौरांग भजन माला",fileName:"PDF",url:"https://drive.google.com/file/d/1B9EcKW8yp0Z1abaOThpy12Iv7WOikeF9/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Gauranga.Bhajan.Mala.pdf",sizeBytes:71303168,displaySize:"68 MB"},{id:"8",title:"गौरांग भजन माला भाग 3",fileName:"PDF",url:"https://drive.google.com/file/d/17JizBU2G7gz2LFDJ69g7CvtADoQjYab1/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Gauranga.Bhajan.Mala.-.Part.3.pdf",sizeBytes:17301504,displaySize:"16.5 MB"},{id:"9",title:"गौड़ीय गीति गुच्छ",fileName:"PDF",url:"https://drive.google.com/file/d/1a2KthvrokOfJ8yiR_Pm_RQja2_9isFbi/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Gaudiya.Geeti.Guccha.pdf",sizeBytes:716800,displaySize:"700 KB"},{id:"10",title:"दिगदर्शिका",fileName:"PDF",url:"https://drive.google.com/file/d/1N8wasyTXxEwAVVxfJmgvRyzYrJsOCvtp/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Digdarshika.pdf",sizeBytes:33554432,displaySize:"32 MB"},{id:"11",title:"नाम रसामृत",fileName:"PDF",url:"https://drive.google.com/file/d/1QDG4UW20MhJ_dvXlW7VykxonhoITkihx/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Naam.Rasamrit.pdf",sizeBytes:44040192,displaySize:"42 MB"},{id:"12",title:"प्रेम रसामृत",fileName:"PDF",url:"https://drive.google.com/file/d/1LztKnaXMnmIwn0ztMdZ7BCh8JqGOmWVn/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Prem.Rasamrit.pdf",sizeBytes:34603008,displaySize:"33 MB"},{id:"13",title:"भजन गीति",fileName:"PDF",url:"https://drive.google.com/file/d/1qGMpe6JoHfIBFXj4L4EmPRu7oQkbWcQR/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Bhajan.Geeti.pdf",sizeBytes:512e3,displaySize:"500 KB"},{id:"14",title:"भजन संकलन भूषण",fileName:"PDF",url:"https://drive.google.com/file/d/1QfOnQG7ay0ezejb5MbDLoxJzJBrywv9g/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Bhajan.Sankalan.Bhushan.pdf",sizeBytes:95420416,displaySize:"91 MB"},{id:"15",title:"राजा प्रभुजी डायरी",fileName:"PDF",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Raja.prabhu.ji.Diary.2.pdf",secondaryUrl:"https://drive.google.com/file/d/1eROU2tzcZI4cQSX5jpfNqU6n4eMLNqBk/view?usp=drive_link",sizeBytes:136314880,displaySize:"130  MB"},{id:"16",title:"शिक्षाष्टकम्",fileName:"PDF",url:"https://drive.google.com/file/d/15_2OuwHE9LNVs8rbOjRIaF_zQNg26kc_/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Shikshashtakam.pdf",sizeBytes:36700160,displaySize:"35 MB"},{id:"17",title:"अष्टकावली",fileName:"PDF",url:"https://drive.google.com/file/d/1eTLa9XT85W7nZ-0yFuuMvc2rXUpIaiT-/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Ashtakavalli.pdf",sizeBytes:14155776,displaySize:"13.5 MB"},{id:"18",title:"श्रीमद भगवद्गीता यथारूप",fileName:"PDF",url:"https://drive.google.com/file/d/1uHxgt1wcCzG0zH2HMkAyJijWf2Mnk-wo/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Shrimad.Bhagavad.Gita.-.As.It.Is.pdf",sizeBytes:16777216,displaySize:"16 MB"},{id:"19",title:"सपार्षद गौर महिमा",fileName:"PDF",url:"https://drive.google.com/file/d/1FO1zwEha2b1D-ON5D9ybR2TqNh2FL5HR/view?usp=drive_link",secondaryUrl:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/5/Saparshad.Gaur.Mahima.pdf",sizeBytes:153600,displaySize:"150 KB"}],ri=[{id:"gesabaad-katha",title:'श्रील गुरुदेव "भक्ति शास्त्री" जी महाराज - गैसाबाद भागवत कथा',description:'श्रील गुरुदेव "भक्ति शास्त्री" जी महाराज द्वारा गैसाबाद में आयोजित श्रीमद्भागवत कथा।',date:"",audio:[{id:"g03",singer:"भाग 1",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.03.mp3"},{id:"g04",singer:"भाग 2",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.04.mp3"},{id:"g05",singer:"भाग 3",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.05.mp3"},{id:"g06",singer:"भाग 4",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.06.mp3"},{id:"g07",singer:"भाग 5",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.07.mp3"},{id:"g08",singer:"भाग 6",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.08.mp3"},{id:"g09",singer:"भाग 7",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.09.mp3"},{id:"g10",singer:"भाग 8",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.10.mp3"},{id:"g11",singer:"भाग 9",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.11.mp3"},{id:"g12",singer:"भाग 10",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.12.mp3"},{id:"g13",singer:"भाग 11",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.13.mp3"},{id:"g14",singer:"भाग 12",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.14.mp3"},{id:"g15",singer:"भाग 13",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/7/gaisabad.bhagwat.15.mp3"}]},{id:"jhansi-katha",title:'श्रील गुरुदेव "भक्ति शास्त्री" जी महाराज - झाँसी भागवत कथा',description:'श्रील गुरुदेव "भक्ति शास्त्री" जी महाराज द्वारा झाँसी में आयोजित श्रीमद्भागवत कथा।',date:"",audio:[{id:"d1",singer:"प्रथम दिवस",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/6/Day-1_Pratham_Divas.m4a"},{id:"d2",singer:"द्वितीय दिवस",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/6/Day-2_Dwitiya_Divas.m4a"},{id:"d3",singer:"तृतीय दिवस",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/6/Day-3_Tritiya_Divas.m4a"},{id:"d4",singer:"चतुर्थ दिवस",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/6/Day-4_Chaturth_Divas.m4a"},{id:"d5",singer:"पंचम दिवस",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/6/Day-5_Pancham_Divas.m4a"},{id:"d6",singer:"षष्ठम दिवस",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/6/Day-6_Shashtham_Divas.m4a"},{id:"d7",singer:"सप्तम दिवस",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/6/Day-7_Saptam_Divas.m4a"}]},{id:"hare-krishna-das-katha",title:'श्री "हरे कृष्ण दास" जी महाराज (वर्तमान आचार्य)',description:"श्री चैतन्य प्रेम भक्ति संघ के वर्तमान आचार्य श्री हरे कृष्ण दास जी महाराज के हरि कथा प्रवचन।",date:"",audio:[{id:"hkd-01",singer:"सत्संग 1",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/10/HARE.krishna.DAS.aac"},{id:"hkd-02",singer:"सत्संग 2",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/10/HARE.krshna.DAS.2.aac"}]},{id:"hinauta-katha",title:'श्रील गुरुदेव "भक्ति शास्त्री" जी महाराज - हिनौता भागवत कथा',description:`श्रील गुरुदेव "भक्ति शास्त्री" जी महाराज द्वारा हिनौता में आयोजित श्रीमद्भागवत कथा।

कथा प्रसंग:
भाग 1: श्रीमद् भागवत कथा श्रवण करने का असली फल क्या है
भाग 2: भगवान कौन है एवं भागवत ग्रंथ की महिमा क्या है
भाग 3: कलि का आगमन - कलियुग के निवास स्थान
भाग 4: शुकदेव गोस्वामी और महाराज परीक्षित का मिलन - मुख्य प्रश्न
भाग 5: चतुर्श्लोकी भागवत - सृष्टि का मूल स्रोत भगवान श्री कृष्ण
भाग 6: विदुर और मैत्रेय मुनि संवाद - वराह अवतार
भाग 7: कपिल भगवान और माता देवहूति संवाद - ध्रुव चरित्र
भाग 8: भगवान की कृपा किस पर होती है - पृथु महाराज से राज धर्म
भाग 9: पुरंजन उपाख्यान - जीव और भगवान का सम्बन्ध - प्रियव्रत वंश
भाग 10: भरत महाराज के जीवन से शिक्षा
भाग 11: वृत्रासुर की प्रार्थना - प्रह्लाद महाराज की शिक्षा - नृसिंह अवतार
भाग 12: मय दानव और शिव कथा - युधिष्ठिर नारद संवाद - वर्णाश्रम धर्म
भाग 13: गजेंद्र मोक्ष - समुद्र मंथन - कूर्म मोहिनी और वामन अवतार
भाग 14: बलि महाराज का आत्म निवेदन - मत्स्य अवतार - अंबरीष भक्ति
भाग 15: सौभरि ऋषि - गंगा अवतरण - रघुवंश और श्री राम
भाग 16: भगवान राम का प्राकट्य
भाग 17: माया से मुक्ति कैसे पायें - चंद्रवंश - ययाति - कंस इतिहास
भाग 18: कृष्ण जन्म कथा - नंद महोत्सव
भाग 19: पूतना वध - शकटासुर - ब्रह्मांड दर्शन - दामोदर लीला
भाग 20: ब्रह्मा विमोहन - कालिया मर्दन - चीर हरण रहस्य - गोवर्धन लीला
भाग 21: ब्राह्मण पत्नी भक्ति - रास लीला रहस्य
भाग 22-25: कथा विश्राम`,date:"",audio:[{id:"h01",singer:"भाग 1",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/01.-.Part.1.-.Shrimad.Bhagavat.Katha.Shravan.Karne.Ka.Asli.Phal.Kya.Hai.mp3"},{id:"h02",singer:"भाग 2",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/03.-.Part.2.-.Bhagavan.Kaun.Hai.Evam.Bhagavat.Granth.Ki.Mahima.Kya.Hai.mp3"},{id:"h03",singer:"भाग 3",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/02.-.Part.3.-.Kali.Ka.Agaman.-.Kaliyug.Ke.Nivas.Sthan.mp3"},{id:"h04",singer:"भाग 4",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/04.-.Part.4.-.Shukadeva.Goswami.Aur.Maharaj.Parikshit.Ka.Milan.-.Mukhya.Prashna.mp3"},{id:"h05",singer:"भाग 5",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/05.-.Part.5.-.Chatur.Shloki.Bhagavat.-.Srishti.Ka.Mool.Strot.Bhagavan.Shri.Krishna.mp3"},{id:"h06",singer:"भाग 6",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/06.-.Part.6.-.Vidura.Aur.Maitreya.Muni.Samvad.-.Varaha.Avatar.mp3"},{id:"h07",singer:"भाग 7",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/07.-.Part.7.-.Kapila.Bhagavan.Aur.Mata.Devahuti.Samvad.-.Dhruva.Charitra.mp3"},{id:"h08",singer:"भाग 8",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/08.-.Part.8.-.Bhagavan.Ki.Kripa.Kis.Par.Hoti.Hai.-.Prithu.Maharaj.Se.Raj.Dharma.mp3"},{id:"h09",singer:"भाग 9",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/09.-.Part.9.-.Puranjana.Upakhyan.-.Jiva.Aur.Bhagavan.Ka.Sambandh.-.Priyavrata.Vansh.mp3"},{id:"h10",singer:"भाग 10",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/10.-.Part.10.-.Bharata.Maharaj.Ke.Jeevan.Se.Shiksha.mp3"},{id:"h11",singer:"भाग 11",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/11.-.Part.11.-.Vritrasura.Ki.Prarthana.-.Prahlad.Maharaj.Ki.Shiksha.-.Nrisimha.Avatar.mp3"},{id:"h12",singer:"भाग 12",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/12.-.Part.12.-.Maya.Danava.Aur.Shiva.Katha.-.Yudhishthira.Narada.Samvad.-.Varnashrama.Dharma.mp3"},{id:"h13",singer:"भाग 13",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/13.-.Part.13.-.Gajendra.Moksha.-.Samudra.Manthan.-.Kurma.Mohini.Aur.Vamana.Avatar.mp3"},{id:"h14",singer:"भाग 14",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/14.-.Part.14.-.Bali.Maharaj.Ka.Atma.Nivedan.-.Matsya.Avatar.-.Ambarisha.Bhakti.mp3"},{id:"h15",singer:"भाग 15",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/15.-.Part.15.-.Saubhari.Rishi.-.Ganga.Avataran.-.Raghuvansha.Aur.Shri.Rama.mp3"},{id:"h16",singer:"भाग 16",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/16.-.Part.16.-.Bhagavan.Rama.Ka.Prakatya.mp3"},{id:"h17",singer:"भाग 17",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/17.-.Part.17.-.Maya.Se.Mukti.Kaise.Payen.-.Chandravansha.-.Yayati.-.Kamsa.Itihasa.mp3"},{id:"h18",singer:"भाग 18",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/18.-.Part.18.-.Krishna.Janma.Katha.-.Nanda.Mahotsava.mp3"},{id:"h19",singer:"भाग 19",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/19.-.Part.19.-.Putana.Vadh.-.Shakatasura.-.Brahmanda.Darshan.-.Damodara.Lila.mp3"},{id:"h20",singer:"भाग 20",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/20.-.Part.20.-.Brahma.Vimohana.-.Kaliya.Mardana.-.Chira.Harana.Rahasya.-.Govardhana.Lila.mp3"},{id:"h21",singer:"भाग 21",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/21.-.Part.21.-.Brahmana.Patni.Bhakti.-.Rasa.Lila.Rahasya.mp3"},{id:"h22",singer:"भाग 22",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/22.-.Shrimad.Bhagwat.Katha.22.mp3"},{id:"h23",singer:"भाग 23",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/23.-.Shrimad.Bhagwat.Katha.24.mp3"},{id:"h24",singer:"भाग 24",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/24.-.Shrimad.Bhagwat.Katha.26.mp3"},{id:"h25",singer:"भाग 25",url:"https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/11/25.-.Shrimad.Bhagwat.Katha.25.mp3"}]}],mu="cpbs-book-cache-v3",gu="cpbs_downloaded_books",Ho="books",Ap=async()=>{if(Le.isNativePlatform())try{await Ta.mkdir({path:Ho,directory:_a.Data,recursive:!0})}catch{}},To=c=>{if(!c)return"";const r=c.match(/\/d\/([a-zA-Z0-9_-]+)/);if(r&&r[1])return`https://drive.google.com/uc?export=download&id=${r[1]}`;const f=c.match(/[?&]id=([a-zA-Z0-9_-]+)/);return f&&f[1]?`https://drive.google.com/uc?export=download&id=${f[1]}`:c},wp=async c=>{try{if(Le.isNativePlatform()){const r=await nu.request({method:"HEAD",url:c}),f=r.headers["Content-Length"]||r.headers["content-length"];return f?parseInt(f,10):0}else{const f=(await fetch(c,{method:"HEAD"})).headers.get("Content-Length");return f?parseInt(f,10):0}}catch(r){return console.warn("Failed to get file size",r),0}},pu=()=>{try{return JSON.parse(localStorage.getItem(gu)||"[]")}catch{return[]}},Db=c=>pu().includes(c),Np=async(c,r,f)=>{try{if(r&&r(0,0,c.sizeBytes||0),Le.isNativePlatform()){await Ap();const h=`${Ho}/${c.id}.pdf`,m=async j=>{const z=To(j);let _=c.sizeBytes||0;_===0&&(_=await wp(z)),_===0&&(_=15e6),r&&r(1,0,_);let L=0;const b=setInterval(()=>{if(L<_*.9){L+=_*.05;const S=L/_*100;r&&r(S,Math.floor(L),_)}},250);try{const S=await Ta.downloadFile({path:h,directory:_a.Data,url:z,recursive:!0});return clearInterval(b),r&&r(100,_,_),!!S.path}catch(S){return clearInterval(b),console.warn(`Native download failed for ${j}`,S),!1}};let x=!1;if(c.url&&(x=await m(c.url)),!x&&c.secondaryUrl&&(x=await m(c.secondaryUrl)),!x)return!1}else{const h=[];if(c.url){const z=To(c.url);h.push(z),h.push(`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(z)}`)}if(c.secondaryUrl){const z=To(c.secondaryUrl);h.push(z)}let m=null;for(const z of h){if(f!=null&&f.aborted)throw new Error("Aborted");try{const _=await fetch(z,{signal:f});if(!_.ok)continue;let L=c.sizeBytes||0;if(L===0){const b=_.headers.get("content-length");L=b?parseInt(b,10):0}if(!_.body)m=await _.blob(),r&&L&&r(100,L,L);else{const b=_.body.getReader(),S=[];let D=0;for(;;){const{done:Q,value:U}=await b.read();if(Q)break;if(S.push(U),D+=U.length,r){const H=L?D/L*100:0;r(H,D,L||D)}}m=new Blob(S)}if(m)break}catch(_){if(_.name==="AbortError")throw _}}if(!m)return!1;const x=await caches.open(mu),j=`book-${c.id}`;await x.put(j,new Response(m,{headers:{"Content-Type":"application/pdf"}}))}const d=pu();return d.includes(c.id)||(localStorage.setItem(gu,JSON.stringify([...d,c.id])),window.dispatchEvent(new Event("storage"))),!0}catch(d){return console.error("Save Book Error:",d),!1}},Eb=async c=>{try{if(Le.isNativePlatform())try{const r=`${Ho}/${c}.pdf`,f=await Ta.getUri({path:r,directory:_a.Data});return Le.convertFileSrc(f.uri)}catch{return null}else{const r=await caches.open(mu),f=`book-${c}`,d=await r.match(f);if(d){const h=await d.blob();return URL.createObjectURL(h)}}return null}catch{return null}},Cb=async c=>{try{if(Le.isNativePlatform())try{await Ta.deleteFile({path:`${Ho}/${c}.pdf`,directory:_a.Data})}catch{}else try{const d=await caches.open(mu),h=`book-${c}`;await d.delete(h)}catch{}const f=pu().filter(d=>d!==c);localStorage.setItem(gu,JSON.stringify(f)),window.dispatchEvent(new Event("storage"))}catch(r){console.error("Delete book failed:",r)}},jp=({message:c,type:r="info",onClose:f,duration:d=3e3})=>{y.useEffect(()=>{const x=setTimeout(f,d);return()=>clearTimeout(x)},[f,d]);const h={success:i.jsx(og,{className:"text-green-500 shrink-0",size:20}),info:i.jsx(D0,{className:"text-blue-500 shrink-0",size:20}),error:i.jsx(ig,{className:"text-red-500 shrink-0",size:20})},m={success:"bg-green-50 dark:bg-green-900/90 border-green-100 dark:border-green-800",info:"bg-blue-50 dark:bg-blue-900/90 border-blue-100 dark:border-blue-800",error:"bg-red-50 dark:bg-red-900/90 border-red-100 dark:border-red-800"};return i.jsx("div",{className:"fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-0 right-0 z-[100] flex justify-center px-4 pointer-events-none animate-toast-in",children:i.jsxs("div",{className:`flex items-start gap-3 p-4 rounded-2xl shadow-2xl border backdrop-blur-md w-auto max-w-full sm:max-w-sm pointer-events-auto ${m[r]}`,children:[i.jsx("div",{className:"shrink-0 mt-0.5",children:h[r]}),i.jsx("div",{className:"flex-1 min-w-0",children:i.jsx("p",{className:"text-sm font-bold text-slate-800 dark:text-white break-words whitespace-pre-wrap leading-snug",children:c})}),i.jsx("button",{onClick:f,className:"p-1 -mr-2 -mt-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-white/20 rounded-full shrink-0",children:i.jsx(Ct,{size:16})})]})})},R0=y.createContext(void 0),Dp=({children:c})=>{const[r,f]=y.useState(null),d=y.useCallback((h,m="info")=>{f({message:h,type:m})},[]);return i.jsxs(R0.Provider,{value:{showToast:d},children:[c,r&&i.jsx(jp,{message:r.message,type:r.type,onClose:()=>f(null)})]})},Ro=()=>{const c=y.useContext(R0);if(!c)throw new Error("useToast must be used within ToastProvider");return c},Ep=vn("Share",{web:()=>Fe(()=>import("./web-DL9usMCy.js"),__vite__mapDeps([3,1])).then(c=>new c.ShareWeb)}),h0="35",Cp="https://github.com/Damodar29/CPBS-DAILY/",G0=y.createContext(void 0),Bp=({children:c})=>{const{showToast:r}=Ro(),[f,d]=y.useState(!0),[h,m]=y.useState([]),[x,j]=y.useState(()=>{try{return JSON.parse(localStorage.getItem("cpbs_all_books")||"")||ci}catch{return ci}}),[z,_]=y.useState(()=>{try{return JSON.parse(localStorage.getItem("cpbs_all_lectures")||"")||ri}catch{return ri}}),[L,b]=y.useState([]),[S,D]=y.useState(()=>{try{return JSON.parse(localStorage.getItem("cpbs_playlists")||"")||[]}catch{return[]}}),[Q,U]=y.useState(()=>{try{return JSON.parse(localStorage.getItem("cpbs_history")||"")||[]}catch{return[]}}),[H,R]=y.useState(()=>{try{return JSON.parse(localStorage.getItem("cpbs_bookmarks")||"{}")}catch{return{}}}),[ee,oe]=y.useState({}),$=y.useRef({}),[ce,G]=y.useState(null);y.useEffect(()=>localStorage.setItem("cpbs_all_books",JSON.stringify(x)),[x]),y.useEffect(()=>localStorage.setItem("cpbs_all_lectures",JSON.stringify(z)),[z]),y.useEffect(()=>localStorage.setItem("cpbs_playlists",JSON.stringify(S)),[S]),y.useEffect(()=>localStorage.setItem("cpbs_history",JSON.stringify(Q)),[Q]),y.useEffect(()=>localStorage.setItem("cpbs_bookmarks",JSON.stringify(H)),[H]),y.useEffect(()=>{if(!S.some(K=>K.isDefault||K.name==="Favorites")&&!f){const K={id:"pl-default-fav",name:"Favorites",items:[],createdAt:Date.now(),isDefault:!0};D(Z=>[K,...Z])}},[S,f]);const B=y.useCallback(async(q=!1)=>{const K=Date.now(),Z=`${Cp}?t=${K}`,F=[`https://api.allorigins.win/raw?url=${encodeURIComponent(Z)}`,`https://corsproxy.io/?${encodeURIComponent(Z)}`,Z];for(const ye of F)try{const he=await fetch(ye,{cache:"no-store"});if(he.ok){const k=await he.text();if(k.includes("{")&&k.includes("}"))try{const pe=new Function(`return [${k}];`)(),De=Array.isArray(pe[0])?pe[0]:pe;if(Array.isArray(De))return b(De),q&&r("Events updated successfully","success"),!0}catch(te){console.warn("Parse error for",ye,te)}}}catch{console.warn(`Fetch strategy failed: ${ye}`)}return q&&r("Could not fetch latest events. Check internet.","error"),!1},[r]);y.useEffect(()=>{const q=Date.now();if(localStorage.getItem("cpbs_data_version")!==h0){const F=Co(Bo);m(F),localStorage.setItem("cpbs_all_bhajans",JSON.stringify(F)),j(ci),localStorage.setItem("cpbs_all_books",JSON.stringify(ci)),_(ri),localStorage.setItem("cpbs_all_lectures",JSON.stringify(ri)),localStorage.setItem("cpbs_data_version",h0)}else{const F=localStorage.getItem("cpbs_all_bhajans");if(F)try{m(JSON.parse(F))}catch{m(Co(Bo))}else m(Co(Bo))}const Z=Date.now()-q;setTimeout(()=>d(!1),Math.max(0,1500-Z))},[]);const J=q=>{const K={id:`pl-${Date.now()}`,name:q,items:[],createdAt:Date.now()};D(Z=>[...Z,K]),r(`Created playlist: ${q}`,"success")},I=(q,K)=>{D(Z=>Z.map(F=>F.id===q?{...F,name:K}:F)),r("Playlist renamed","success")},V=q=>{D(K=>K.filter(Z=>Z.id!==q)),r("Playlist deleted","info")},ze=(q,K)=>{D(Z=>Z.map(F=>F.id===q&&!F.items.includes(K)?{...F,items:[...F.items,K]}:F))},be=(q,K)=>{D(Z=>Z.map(F=>F.id===q?{...F,items:F.items.filter(ye=>ye!==K)}:F))},Ue=(q,K)=>{U(Z=>{const F=Z.filter(ye=>!(ye.id===q&&ye.type===K));return[{id:q,type:K,timestamp:Date.now()},...F].slice(0,50)})},Je=()=>{U([]),r("History cleared","success")},Ce=(q,K)=>{R(Z=>({...Z,[q]:K})),r(`Bookmark saved at page ${K}`,"success")},C=q=>{R(K=>{const Z={...K};return delete Z[q],Z}),r("Bookmark removed","info")},X=async q=>{if(ee[q.id]!==void 0)return;r("Checking file size...","info");const K=To(q.url||q.secondaryUrl||"");let Z=q.sizeBytes||0;Z===0&&(Z=await eu(K)),G({isOpen:!0,itemTitle:q.title,url:K,sizeBytes:Z,type:"book",onCancel:()=>G(null),onConfirm:()=>{G(null),ne(q,Z)}})},ne=async(q,K)=>{const Z=new AbortController;$.current[q.id]=Z,oe(he=>({...he,[q.id]:{progress:0,loaded:0,total:K,title:q.title,type:"book"}}));const F={...q,sizeBytes:K||q.sizeBytes};await Np(F,(he,k,te)=>{oe(pe=>({...pe,[q.id]:{progress:he,loaded:k,total:te,title:q.title,type:"book"}}))},Z.signal)?r(`Downloaded: ${q.title}`,"success"):Z.signal.aborted||r(`Failed: ${q.title}`,"error"),delete $.current[q.id],setTimeout(()=>{oe(he=>{const k={...he};return delete k[q.id],k})},1e3)},Y=async(q,K)=>{if(ee[q.id]!==void 0)return;r("Checking file size...","info");const Z=is(q.url),F=await eu(Z);G({isOpen:!0,itemTitle:`${K} (${q.singer})`,url:Z,sizeBytes:F,type:"audio",onCancel:()=>G(null),onConfirm:()=>{G(null),le(q,K,F)}})},le=async(q,K,Z)=>{const F=new AbortController;$.current[q.id]=F,oe(he=>({...he,[q.id]:{progress:0,loaded:0,total:Z,title:K,type:"audio"}})),await tp(q,K,(he,k,te)=>{oe(pe=>({...pe,[q.id]:{progress:he,loaded:k,total:te,title:K,type:"audio"}}))},F.signal,Z)?r(`Downloaded: ${K}`,"success"):F.signal.aborted||r("Download Failed","error"),delete $.current[q.id],setTimeout(()=>{oe(he=>{const k={...he};return delete k[q.id],k})},1e3)},me=q=>{$.current[q]&&($.current[q].abort(),delete $.current[q],oe(K=>{const Z={...K};return delete Z[q],Z}),r("Download cancelled","info"))},fe=q=>{try{const K=JSON.parse(q);if(K.isUserBackup)return je(q);let Z=[...h],F=!1;if(K.deleted&&Array.isArray(K.deleted)){const ye=new Set(K.deleted);Z=Z.filter(he=>!ye.has(he.id)),F=!0}if(K.bhajans&&Array.isArray(K.bhajans)){const ye=new Map(Z.map(he=>[he.id,he]));K.bhajans.forEach(he=>ye.set(he.id,he)),Z=Array.from(ye.values()),F=!0}if(K.added||K.modified){const ye=[...K.added||[],...K.modified||[]],he=new Map(Z.map(k=>[k.id,k]));ye.forEach(k=>he.set(k.id,k)),Z=Array.from(he.values()),F=!0}return F&&(m(Z),localStorage.setItem("cpbs_all_bhajans",JSON.stringify(Z))),K.books&&j(K.books),K.lectures&&_(K.lectures),K.events&&b(K.events),r("Content Imported Successfully","success"),!0}catch{return r("Invalid JSON Data","error"),!1}},ue=async()=>{try{const q={isUserBackup:!0,timestamp:Date.now(),dateString:new Date().toLocaleDateString(),data:{playlists:S,bookmarks:H,settings:{fontSize:localStorage.getItem("cpbs_fontsize"),script:localStorage.getItem("cpbs_script"),language:localStorage.getItem("cpbs_settings_lang"),scrollSide:localStorage.getItem("cpbs_scrollbar_side"),sliderSide:localStorage.getItem("cpbs_slider_side"),themeColor:localStorage.getItem("cpbs_theme_color"),textBold:localStorage.getItem("cpbs_text_bold"),lineGap:localStorage.getItem("cpbs_line_gap"),viewFormat:localStorage.getItem("cpbs_view_format")},personalizedSongs:Object.keys(localStorage).filter(ye=>ye.startsWith("cpbs_personal_")).reduce((ye,he)=>(ye[he]=localStorage.getItem(he),ye),{})}},K=`CPBS_Backup_${new Date().toISOString().slice(0,10)}.json`,Z=JSON.stringify(q,null,2);if(!Le.isNativePlatform()){const ye=new Blob([Z],{type:"application/json"}),he=URL.createObjectURL(ye),k=document.createElement("a");k.href=he,k.download=K,k.click(),URL.revokeObjectURL(he),r("Backup downloaded","success");return}await Ta.writeFile({path:K,data:Z,directory:_a.Cache,encoding:xg.UTF8});const F=await Ta.getUri({directory:_a.Cache,path:K});await Ep.share({title:"Backup CPBS Data",text:"Save this file to Google Drive (Folder: CPBS) to backup your playlists and settings.",url:F.uri,dialogTitle:"Backup to Drive"})}catch(q){console.error("Backup failed",q),r("Backup failed. See console.","error")}},je=q=>{try{const K=JSON.parse(q);if(!K.isUserBackup||!K.data)return r("Invalid Backup File","error"),!1;const{playlists:Z,settings:F,personalizedSongs:ye,bookmarks:he}=K.data;return Z&&(D(Z),localStorage.setItem("cpbs_playlists",JSON.stringify(Z))),he&&(R(he),localStorage.setItem("cpbs_bookmarks",JSON.stringify(he))),F&&(F.fontSize&&localStorage.setItem("cpbs_fontsize",F.fontSize),F.script&&localStorage.setItem("cpbs_script",F.script),F.language&&localStorage.setItem("cpbs_settings_lang",F.language),F.scrollSide&&localStorage.setItem("cpbs_scrollbar_side",F.scrollSide),F.sliderSide&&localStorage.setItem("cpbs_slider_side",F.sliderSide),F.themeColor&&localStorage.setItem("cpbs_theme_color",F.themeColor),F.textBold&&localStorage.setItem("cpbs_text_bold",F.textBold),F.lineGap&&localStorage.setItem("cpbs_line_gap",F.lineGap),F.viewFormat&&localStorage.setItem("cpbs_view_format",F.viewFormat)),ye&&Object.entries(ye).forEach(([k,te])=>{typeof te=="string"&&localStorage.setItem(k,te)}),window.confirm("Restore successful! App needs to restart to apply settings. Restart now?")?window.location.reload():r("Data restored. Restart manually to see theme changes.","success"),!0}catch(K){return console.error(K),r("Failed to restore data.","error"),!1}},ot=()=>{localStorage.removeItem("cpbs_all_bhajans"),localStorage.removeItem("cpbs_all_books"),localStorage.removeItem("cpbs_all_lectures"),localStorage.removeItem("cpbs_data_version");const q=Co(Bo);m(q),j(ci),_(ri),b([]),r("Data reset successfully","success")},mt=(q,K,Z)=>{m(F=>{const ye=F.map(he=>he.id===q?{...he,title:K,content:Z}:he);return localStorage.setItem("cpbs_all_bhajans",JSON.stringify(ye)),ye}),r("Saved locally","success")};return i.jsx(G0.Provider,{value:{bhajans:h,setBhajans:m,books:x,setBooks:j,lectures:z,setLectures:_,events:L,setEvents:b,playlists:S,historyItems:Q,activeDownloads:ee,isLoading:f,bookmarks:H,downloadConfirmation:ce,fetchEvents:B,createPlaylist:J,renamePlaylist:I,deletePlaylist:V,addToPlaylist:ze,removeFromPlaylist:be,addToHistory:Ue,clearHistory:Je,downloadBook:X,downloadTrack:Y,cancelDownload:me,importData:fe,resetData:ot,saveBhajanLocally:mt,backupUserData:ue,restoreUserData:je,setBookmark:Ce,removeBookmark:C},children:c})},bu=()=>{const c=y.useContext(G0);if(!c)throw new Error("useData must be used within DataProvider");return c},Jr=c=>{if(c===0)return"0 B";const r=1024,f=["B","KB","MB","GB"],d=Math.floor(Math.log(c)/Math.log(r));return parseFloat((c/Math.pow(r,d)).toFixed(1))+" "+f[d]},Op=()=>{const{activeDownloads:c,cancelDownload:r}=bu(),[f,d]=y.useState(!1),[h,m]=y.useState(null);y.useEffect(()=>{if(f){const b=`dl-manager-${Date.now()}`;window.history.pushState({isPopup:!0,modalId:b},"");const S=()=>d(!1);return window.addEventListener("popstate",S),()=>{var D;window.removeEventListener("popstate",S),((D=window.history.state)==null?void 0:D.modalId)===b&&window.history.back()}}},[f]);const x=Object.keys(c),j=x.length>0;if(!j&&!f)return null;const z=b=>{m(b)},_=b=>{r(b),m(null),x.length<=1&&d(!1)},L=b=>{switch(b){case"book":return i.jsx(Kl,{size:16});case"audio":return i.jsx(il,{size:16});case"image":return i.jsx(cg,{size:16});default:return i.jsx(ol,{size:16})}};return i.jsxs(i.Fragment,{children:[!f&&j&&i.jsx("div",{className:"fixed bottom-[calc(13rem+env(safe-area-inset-bottom))] left-4 landscape:left-20 z-[70] animate-in fade-in slide-in-from-bottom-4",children:i.jsxs("button",{onClick:()=>d(!0),className:"bg-white dark:bg-slate-800 text-saffron-600 dark:text-saffron-400 p-3 rounded-full shadow-lg border border-saffron-100 dark:border-slate-700 flex items-center justify-center relative hover:scale-105 transition-transform",children:[i.jsx(ol,{size:24,className:"animate-bounce"}),i.jsx("span",{className:"absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white dark:border-slate-800",children:x.length})]})}),f&&Yl.createPortal(i.jsx("div",{className:"fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 pb-[calc(2rem+env(safe-area-inset-bottom))] animate-in fade-in",children:i.jsxs("div",{className:"bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-2xl flex flex-col max-h-[60vh] landscape:max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom duration-300",children:[i.jsxs("div",{className:"p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50",children:[i.jsxs("h3",{className:"font-bold text-lg dark:text-white flex items-center gap-2",children:[i.jsx(ol,{size:20,className:"text-saffron-500"}),"Downloads (",x.length,")"]}),i.jsx("button",{onClick:()=>d(!1),className:"p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors",children:i.jsx(Ct,{size:20,className:"text-slate-500"})})]}),i.jsx("div",{className:"flex-1 overflow-y-auto p-2 space-y-2",children:x.length===0?i.jsxs("div",{className:"text-center py-8 text-slate-400",children:[i.jsx(ql,{size:32,className:"mx-auto mb-2 text-green-500"}),i.jsx("p",{children:"All downloads complete."})]}):x.map(b=>{const S=c[b],D=h===b;return i.jsxs("div",{className:"bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-3 shadow-sm transition-all",children:[i.jsxs("div",{className:"flex justify-between items-start mb-2",children:[i.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[i.jsx("div",{className:"p-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg text-slate-500 dark:text-slate-400",children:L(S.type)}),i.jsx("span",{className:"font-bold text-sm text-slate-800 dark:text-slate-200 truncate block max-w-[180px]",children:S.title})]}),D?i.jsxs("div",{className:"flex gap-3 animate-in fade-in items-center ml-2",children:[i.jsx("button",{onClick:()=>m(null),className:"px-4 py-2 text-xs bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-lg font-bold transition-colors text-slate-700 dark:text-slate-300",children:"No"}),i.jsx("button",{onClick:()=>_(b),className:"px-4 py-2 text-xs bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold shadow-md transition-transform active:scale-95",children:"Yes"})]}):i.jsx("button",{onClick:()=>z(b),className:"p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors",children:i.jsx(Ct,{size:18})})]}),i.jsx("div",{className:"relative h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden",children:i.jsx("div",{className:"absolute top-0 left-0 h-full bg-saffron-500 transition-all duration-300",style:{width:`${S.progress}%`}})}),i.jsxs("div",{className:"flex justify-between mt-1 text-[10px] font-mono text-slate-400",children:[i.jsx("span",{children:S.total>0?`${Jr(S.loaded)} / ${Jr(S.total)}`:Jr(S.loaded)}),i.jsxs("span",{children:[Math.round(S.progress),"%"]})]})]},b)})})]})}),document.body)]})},zp=({confirmation:c})=>{if(y.useEffect(()=>{if(c!=null&&c.isOpen){const d=`dl-confirm-${Date.now()}`;window.history.pushState({isPopup:!0,modalId:d},"");const h=()=>{c.onCancel&&c.onCancel()};return window.addEventListener("popstate",h),()=>{var m;window.removeEventListener("popstate",h),((m=window.history.state)==null?void 0:m.modalId)===d&&window.history.back()}}},[c]),!c||!c.isOpen)return null;const r=c.sizeBytes===0,f=()=>c.type==="audio"?i.jsx(il,{size:24}):i.jsx(Kl,{size:24});return Yl.createPortal(i.jsx("div",{className:"fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in duration-200",children:i.jsx("div",{className:"bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-2xl p-6 transform scale-100 transition-all animate-in zoom-in-95 duration-200",children:i.jsxs("div",{className:"flex flex-col items-center text-center",children:[i.jsx("div",{className:`w-14 h-14 rounded-full flex items-center justify-center mb-4 ${r?"bg-orange-100 text-orange-500":"bg-saffron-100 text-saffron-600"}`,children:r?i.jsx(rg,{size:28}):f()}),i.jsx("h3",{className:"text-lg font-bold text-slate-800 dark:text-white mb-1 line-clamp-2",children:c.itemTitle}),i.jsx("p",{className:"text-xs text-slate-500 dark:text-slate-400 mb-6 font-medium",children:r?"Size unknown. Proceed with caution.":`File Size: ${Fg(c.sizeBytes)}`}),i.jsxs("div",{className:"flex gap-3 w-full",children:[i.jsx("button",{onClick:c.onCancel,className:"flex-1 py-3 text-slate-600 dark:text-slate-300 font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors active:scale-95",children:"Cancel"}),i.jsxs("button",{onClick:c.onConfirm,className:"flex-1 py-3 text-white font-bold bg-saffron-500 hover:bg-saffron-600 rounded-xl shadow-lg shadow-saffron-500/30 transition-all active:scale-95 flex items-center justify-center gap-2",children:[i.jsx(ol,{size:18}),"Download"]})]})]})})}),document.body)},Pp=()=>{const{queue:c,queueTitle:r,currentTrack:f,isPlaying:d,removeFromQueue:h,clearQueue:m,playQueueTrack:x,addToQueue:j,isQueueOpen:z,setQueueOpen:_}=hu(),{bhajans:L}=bu(),{showToast:b}=Ro(),[S,D]=y.useState(!1),[Q,U]=y.useState(""),[H,R]=y.useState(null);y.useEffect(()=>{if(z){const G=`queue-modal-${Date.now()}`;window.history.pushState({isPopup:!0,modalId:G},"");const B=()=>_(!1);return window.addEventListener("popstate",B),()=>{var J;window.removeEventListener("popstate",B),((J=window.history.state)==null?void 0:J.modalId)===G&&window.history.back()}}},[z]);const ee=y.useMemo(()=>Q.trim()?L.filter(B=>B.audio&&B.audio.length>0).map(B=>({bhajan:B,score:T0(B,Q,"devanagari")})).filter(B=>B.score>0).sort((B,J)=>J.score-B.score).slice(0,20).map(B=>B.bhajan):[],[L,Q]),oe=(G,B)=>{if(c.some(I=>I.id===B.id)){b("Song is already in the queue","info");return}const J={...B,bhajanTitle:G.title,parentBhajan:G};j(J),b(`Added to queue: ${G.title}`,"success")},$=()=>{_(!1),D(!1),U(""),R(null)},ce=(G,B)=>{G.stopPropagation(),R(J=>J===B?null:B)};return c.length===0&&!z?null:i.jsxs(i.Fragment,{children:[!z&&i.jsx("div",{className:"fixed bottom-[calc(9rem+env(safe-area-inset-bottom))] left-4 landscape:left-20 z-[70] animate-in fade-in slide-in-from-bottom-4",children:i.jsxs("button",{onClick:()=>_(!0),className:"bg-white dark:bg-slate-800 text-saffron-600 dark:text-saffron-400 p-3 rounded-full shadow-lg border border-saffron-100 dark:border-slate-700 flex items-center justify-center relative hover:scale-105 transition-transform group",children:[d?i.jsx(Zh,{size:24,className:"animate-pulse"}):i.jsx(cs,{size:24}),i.jsx("span",{className:"absolute -top-1 -right-1 bg-saffron-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-white dark:border-slate-800",children:c.length})]})}),z&&Yl.createPortal(i.jsx("div",{className:"fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 pb-[calc(2rem+env(safe-area-inset-bottom))] animate-in fade-in",children:i.jsxs("div",{className:"bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl flex flex-col max-h-[75vh] landscape:max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom duration-300 border border-slate-100 dark:border-slate-800",children:[i.jsxs("div",{className:"p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50 shrink-0",children:[i.jsxs("div",{children:[i.jsx("h3",{className:"font-bold text-lg dark:text-white flex items-center gap-2",children:S?i.jsxs(i.Fragment,{children:[i.jsx(ui,{size:20,className:"text-saffron-500"}),"Add to Queue"]}):i.jsxs(i.Fragment,{children:[i.jsx(cs,{size:20,className:"text-saffron-500"}),"Current Queue"]})}),!S&&i.jsxs("p",{className:"text-xs text-slate-500 dark:text-slate-400 font-medium",children:[r," • ",c.length," tracks"]})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[!S&&c.length>0&&i.jsx(kp,{onClear:()=>{m(),_(!1)}}),i.jsx("button",{onClick:$,className:"p-2 bg-slate-200 dark:bg-slate-800 rounded-full hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300",children:i.jsx(Ct,{size:20})})]})]}),S?i.jsxs("div",{className:"flex-1 flex flex-col overflow-hidden",children:[i.jsx("div",{className:"p-3 border-b border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800",children:i.jsxs("div",{className:"relative",children:[i.jsx(os,{className:"absolute left-3 top-3 text-slate-400",size:18}),i.jsx("input",{autoFocus:!0,className:"w-full bg-slate-100 dark:bg-slate-700 rounded-xl py-2.5 pl-10 pr-10 outline-none text-slate-800 dark:text-white focus:ring-2 focus:ring-saffron-500 transition-all",placeholder:"Search song to add...",value:Q,onChange:G=>U(G.target.value)}),Q&&i.jsx("button",{onClick:()=>U(""),className:"absolute right-3 top-3 text-slate-400",children:i.jsx(Ct,{size:16})})]})}),i.jsx("div",{className:"flex-1 overflow-y-auto p-0 scroll-container bg-slate-50 dark:bg-slate-900/50",children:Q?ee.length>0?i.jsx("ul",{className:"divide-y divide-slate-100 dark:divide-slate-800",children:ee.map(G=>{var V,ze,be,Ue,Je;const B=G.audio&&G.audio.length>1,J=H===G.id,I=(V=G.audio)!=null&&V[0]?c.some(Ce=>Ce.id===G.audio[0].id):!1;return i.jsxs("li",{className:"bg-white dark:bg-slate-800",children:[i.jsxs("div",{className:`w-full flex items-center justify-between p-3 hover:bg-saffron-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer ${J?"bg-saffron-50 dark:bg-slate-700/50":""}`,onClick:B?Ce=>ce(Ce,G.id):()=>oe(G,G.audio[0]),children:[i.jsxs("div",{className:"flex-1 min-w-0",children:[i.jsx("div",{className:"font-bold text-slate-800 dark:text-white text-sm",children:G.title}),i.jsx("div",{className:"text-xs text-slate-500 flex items-center gap-1",children:B?i.jsxs("span",{children:[(ze=G.audio)==null?void 0:ze.length," Versions"]}):i.jsx("span",{children:(Ue=(be=G.audio)==null?void 0:be[0])==null?void 0:Ue.singer})})]}),i.jsx("div",{className:"flex items-center gap-2",children:B?i.jsx("div",{className:"p-2 text-slate-400",children:J?i.jsx(B0,{size:20}):i.jsx(O0,{size:20})}):i.jsx("button",{className:`p-2 rounded-full transition-colors ${I?"bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400":"bg-saffron-100 dark:bg-slate-700 text-saffron-600 dark:text-saffron-400 hover:bg-saffron-200"}`,children:I?i.jsx(ql,{size:18}):i.jsx(ui,{size:18})})})]}),B&&J&&i.jsx("ul",{className:"bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pl-4 py-1",children:(Je=G.audio)==null?void 0:Je.map((Ce,C)=>{const X=c.some(ne=>ne.id===Ce.id);return i.jsx("li",{className:"border-b border-slate-100 dark:border-slate-800 last:border-0 pr-3",children:i.jsxs("button",{onClick:()=>oe(G,Ce),className:"w-full text-left py-2 flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors group rounded-lg px-2 my-1",children:[i.jsxs("div",{className:"flex items-center gap-3 overflow-hidden",children:[i.jsx("div",{className:"w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 shrink-0",children:i.jsx("span",{className:"text-[10px] font-bold",children:C+1})}),i.jsx("span",{className:"text-sm text-slate-600 dark:text-slate-300 truncate font-medium",children:Ce.singer})]}),i.jsx("div",{className:`p-1.5 rounded-full transition-colors ${X?"text-green-500 bg-green-50 dark:bg-green-900/20":"text-slate-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 group-hover:border-saffron-300 group-hover:text-saffron-500"}`,children:X?i.jsx(ql,{size:14}):i.jsx(ui,{size:14})})]})},`${G.id}-t-${C}`)})})]},G.id)})}):i.jsx("div",{className:"p-8 text-center text-slate-400",children:"No songs found"}):i.jsxs("div",{className:"p-8 text-center text-slate-400 flex flex-col items-center",children:[i.jsx(os,{size:32,className:"mb-2 opacity-20"}),i.jsx("p",{className:"text-sm",children:"Type to search for songs to add"}),i.jsx("button",{onClick:()=>D(!1),className:"mt-4 text-xs font-bold text-saffron-600",children:"Back to Queue"})]})})]}):i.jsxs("div",{className:"flex-1 flex flex-col overflow-hidden",children:[i.jsx("div",{className:"flex-1 overflow-y-auto p-0 scroll-container",children:i.jsx("ul",{className:"divide-y divide-slate-100 dark:divide-slate-800",children:c.map((G,B)=>{var I;const J=(f==null?void 0:f.id)===G.id;return i.jsxs("li",{className:`flex items-center justify-between p-3 pl-4 transition-colors ${J?"bg-saffron-50 dark:bg-slate-800/80":"hover:bg-slate-50 dark:hover:bg-slate-800/30"}`,children:[i.jsxs("button",{onClick:()=>x(B),className:"flex-1 flex items-center gap-3 text-left min-w-0",children:[i.jsx("div",{className:`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${J?"bg-saffron-500 text-white":"bg-slate-100 dark:bg-slate-800 text-slate-400"}`,children:J&&d?i.jsx(Zh,{size:14,className:"animate-pulse"}):i.jsx("span",{className:"text-xs font-bold font-mono",children:B+1})}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h4",{className:`text-sm font-bold truncate leading-tight ${J?"text-saffron-700 dark:text-saffron-400":"text-slate-800 dark:text-slate-200"}`,children:G.bhajanTitle||((I=G.parentBhajan)==null?void 0:I.title)||"Unknown Title"}),i.jsx("p",{className:"text-[10px] text-slate-500 dark:text-slate-400 truncate",children:G.singer||"Unknown Singer"})]})]}),i.jsx("button",{onClick:V=>{V.stopPropagation(),h(G.id)},className:"p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors ml-2",children:i.jsx(Ct,{size:16})})]},`${G.id}-${B}`)})})}),i.jsx("div",{className:"p-3 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900",children:i.jsxs("button",{onClick:()=>D(!0),className:"w-full py-3 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 font-bold flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors hover:border-saffron-300 hover:text-saffron-600",children:[i.jsx(ui,{size:18})," Add More Songs"]})})]})]})}),document.body)]})},kp=({onClear:c})=>{const[r,f]=y.useState(!1);y.useEffect(()=>{if(r){const h=setTimeout(()=>f(!1),3e3);return()=>clearTimeout(h)}},[r]);const d=()=>{r?(c(),f(!1)):f(!0)};return i.jsx("button",{onClick:d,className:`p-2 rounded-full transition-all active:scale-95 flex items-center gap-2 ${r?"bg-red-500 text-white px-3":"text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"}`,title:r?"Confirm Clear":"Clear Queue",children:r?i.jsx("span",{className:"text-xs font-bold whitespace-nowrap",children:"Clear All?"}):i.jsx(z0,{size:18})})},fi={saffron:{50:"#fff7ed",100:"#ffedd5",200:"#fed7aa",300:"#fdba74",400:"#fb923c",500:"#f97316",600:"#ea580c",700:"#c2410c",800:"#9a3412",900:"#7c2d12"},deepBlue:{50:"#eef4ff",100:"#e0ebff",200:"#c7d8fe",300:"#a3c0fc",400:"#7a9ef8",500:"#4f7df3",600:"#2d58e3",700:"#2344c3",800:"#1e389e",900:"#1e327f"},red:{50:"#fef2f2",100:"#fee2e2",200:"#fecaca",300:"#fca5a5",400:"#f87171",500:"#ef4444",600:"#dc2626",700:"#b91c1c",800:"#991b1b",900:"#7f1d1d"},amber:{50:"#fffbeb",100:"#fef3c7",200:"#fde68a",300:"#fcd34d",400:"#fbbf24",500:"#f59e0b",600:"#d97706",700:"#b45309",800:"#92400e",900:"#78350f"},lime:{50:"#f7fee7",100:"#ecfccb",200:"#d9f99d",300:"#bef264",400:"#a3e635",500:"#84cc16",600:"#65a30d",700:"#4d7c0f",800:"#3f6212",900:"#365314"},emerald:{50:"#ecfdf5",100:"#d1fae5",200:"#a7f3d0",300:"#6ee7b7",400:"#34d399",500:"#10b981",600:"#059669",700:"#047857",800:"#065f46",900:"#064e3b"},teal:{50:"#f0fdfa",100:"#ccfbf1",200:"#99f6e4",300:"#5eead4",400:"#2dd4bf",500:"#14b8a6",600:"#0d9488",700:"#0f766e",800:"#115e59",900:"#134e4a"},cyan:{50:"#ecfeff",100:"#cffafe",200:"#a5f3fc",300:"#67e8f9",400:"#22d3ee",500:"#06b6d4",600:"#0891b2",700:"#0e7490",800:"#155e75",900:"#164e63"},sky:{50:"#f0f9ff",100:"#e0f2fe",200:"#bae6fd",300:"#7dd3fc",400:"#38bdf8",500:"#0ea5e9",600:"#0284c7",700:"#0369a1",800:"#075985",900:"#0c4a6e"},blue:{50:"#eff6ff",100:"#dbeafe",200:"#bfdbfe",300:"#93c5fd",400:"#60a5fa",500:"#3b82f6",600:"#2563eb",700:"#1d4ed8",800:"#1e40af",900:"#1e3a8a"},indigo:{50:"#eef2ff",100:"#e0e7ff",200:"#c7d2fe",300:"#a5b4fc",400:"#818cf8",500:"#6366f1",600:"#4f46e5",700:"#4338ca",800:"#3730a3",900:"#312e81"},violet:{50:"#f5f3ff",100:"#ede9fe",200:"#ddd6fe",300:"#c4b5fd",400:"#a78bfa",500:"#8b5cf6",600:"#7c3aed",700:"#6d28d9",800:"#5b21b6",900:"#4c1d95"},purple:{50:"#faf5ff",100:"#f3e8ff",200:"#e9d5ff",300:"#d8b4fe",400:"#c084fc",500:"#a855f7",600:"#9333ea",700:"#7e22ce",800:"#6b21a8",900:"#581c87"},fuchsia:{50:"#fdf4ff",100:"#fae8ff",200:"#f5d0fe",300:"#f0abfc",400:"#e879f9",500:"#d946ef",600:"#c026d3",700:"#a21caf",800:"#86198f",900:"#701a75"},pink:{50:"#fdf2f8",100:"#fce7f3",200:"#fbcfe8",300:"#f9a8d4",400:"#f472b6",500:"#ec4899",600:"#db2777",700:"#be185d",800:"#9d174d",900:"#831843"},rose:{50:"#fff1f2",100:"#ffe4e6",200:"#fecdd3",300:"#fda4af",400:"#fb7185",500:"#f43f5e",600:"#e11d48",700:"#be123c",800:"#9f1239",900:"#881337"}},Tp=c=>{const r=fi[c]||fi.blue,f=document.documentElement;Object.keys(r).forEach(d=>{f.style.setProperty(`--color-primary-${d}`,r[d])})},L0=y.createContext(void 0),_p=({children:c})=>{const[r,f]=y.useState(()=>{const V=localStorage.getItem("cpbs_theme_mode");return V==="light"||V==="dark"||V==="auto"?V:"auto"}),[d,h]=y.useState(()=>{if(typeof localStorage<"u"){const ze=localStorage.getItem("cpbs_theme_mode");if(ze==="dark")return!0;if(ze==="light")return!1}const V=new Date().getHours();return V>=18||V<6});y.useEffect(()=>{const V=()=>{let be=!1;if(r==="auto"){const Ue=new Date().getHours();be=Ue>=18||Ue<6}else be=r==="dark";h(be),localStorage.setItem("cpbs_theme_mode",r),document.documentElement.classList.toggle("dark",be)};V();let ze;return r==="auto"&&(ze=setInterval(V,6e4)),()=>clearInterval(ze)},[r]);const m=V=>{f(V?"dark":"light")},[x,j]=y.useState(()=>{const V=localStorage.getItem("cpbs_fontsize");return V&&parseInt(V,10)||20});y.useEffect(()=>localStorage.setItem("cpbs_fontsize",x.toString()),[x]);const[z,_]=y.useState(()=>{const V=localStorage.getItem("cpbs_ui_scale");return V?parseFloat(V):1});y.useLayoutEffect(()=>{localStorage.setItem("cpbs_ui_scale",z.toString()),document.documentElement.style.fontSize=`${z*100}%`},[z]);const[L,b]=y.useState(()=>localStorage.getItem("cpbs_script")||"devanagari");y.useEffect(()=>localStorage.setItem("cpbs_script",L),[L]);const[S,D]=y.useState(()=>localStorage.getItem("cpbs_awake")!=="false");y.useEffect(()=>localStorage.setItem("cpbs_awake",String(S)),[S]);const[Q,U]=y.useState(()=>localStorage.getItem("cpbs_settings_lang")||"en");y.useEffect(()=>localStorage.setItem("cpbs_settings_lang",Q),[Q]);const[H,R]=y.useState(()=>localStorage.getItem("cpbs_scrollbar_side")||"left");y.useEffect(()=>localStorage.setItem("cpbs_scrollbar_side",H),[H]);const[ee,oe]=y.useState(()=>localStorage.getItem("cpbs_slider_side")||"left");y.useEffect(()=>localStorage.setItem("cpbs_slider_side",ee),[ee]);const[$,ce]=y.useState(!1),[G,B]=y.useState(()=>localStorage.getItem("cpbs_index_mode")||"devanagari");y.useEffect(()=>localStorage.setItem("cpbs_index_mode",G),[G]);const[J,I]=y.useState(()=>localStorage.getItem("cpbs_theme_color")||"blue");return y.useLayoutEffect(()=>{Tp(J),localStorage.setItem("cpbs_theme_color",J)},[J]),i.jsx(L0.Provider,{value:{fontSize:x,setFontSize:j,uiScale:z,setUiScale:_,script:L,setScript:b,darkMode:d,setDarkMode:h,keepAwake:S,setKeepAwake:D,settingsLanguage:Q,setSettingsLanguage:U,scrollBarSide:H,setScrollBarSide:R,azSliderSide:ee,setAzSliderSide:oe,devMode:$,setDevMode:ce,indexMode:G,setIndexMode:B,themeColor:J,setThemeColor:I,themeMode:r,setThemeMode:f,handleThemeChange:m},children:c})},U0=()=>{const c=y.useContext(L0);if(!c)throw new Error("useSettings must be used within SettingsProvider");return c},Oo=7,Mp=({onComplete:c})=>{const[r,f]=y.useState(1),{themeColor:d,setThemeColor:h,uiScale:m,setUiScale:x,darkMode:j,handleThemeChange:z,themeMode:_,setThemeMode:L,settingsLanguage:b,setSettingsLanguage:S}=U0(),D={skip:b==="hi"?"छोड़ें":"Skip",next:b==="hi"?"अगला":"Next",back:b==="hi"?"पीछे":"Back",finish:b==="hi"?"शुरू करें":"Get Started",step1Title:b==="hi"?"भाषा चुनें":"Select Language",step1Desc:b==="hi"?"आप ऐप को किस भाषा में देखना पसंद करेंगे?":"Which language do you prefer for the interface?",step2Title:b==="hi"?"दिखावट चुनें":"Appearance",step2Desc:b==="hi"?"अपने पढ़ने के अनुभव को अनुकूलित करें।":"Customize your reading experience.",uiSize:b==="hi"?"अक्षर का आकार":"UI & Text Size",themeColor:b==="hi"?"रंग थीम":"Theme Color",step3Title:b==="hi"?"भजन और पठन":"Bhajan Reader",step3Desc:b==="hi"?"भजन पढ़ने के लिए विशेष सुविधाएँ।":"Powerful features for reading Bhajans.",step4Title:b==="hi"?"ऑडियो और कीर्तन":"Audio & Kirtan",step4Desc:b==="hi"?"आनंदमयी कीर्तन और कथा सुनें।":"Listen to blissful Kirtans and Katha.",step5Title:b==="hi"?"ग्रंथ और पुस्तकें":"Books & Literature",step5Desc:b==="hi"?"आध्यात्मिक ग्रंथों का विशाल संग्रह।":"Vast collection of spiritual books.",step6Title:b==="hi"?"दैनिक दर्शन और पंचांग":"Daily Connect",step6Desc:b==="hi"?"नित्य दर्शन, वैष्णव कैलेंडर और सूचनाएं।":"Daily Darshan, Calendar & Updates.",step7Title:b==="hi"?"लाइब्रेरी और संगठन":"Library & Organize",step7Desc:b==="hi"?"अपनी पसंदीदा सूचियाँ बनाएं।":"Create playlists and organize favorites."},Q=()=>{r<Oo?f(R=>R+1):c()},U=()=>{r>1&&f(R=>R-1)},H=Object.keys(fi);return i.jsxs("div",{className:"fixed inset-0 z-[100] bg-white dark:bg-slate-950 flex flex-col animate-in fade-in duration-300 isolate",children:[i.jsxs("div",{className:"flex-none flex justify-between items-center p-6 landscape:p-4 landscape:py-2 pt-[calc(1.5rem+env(safe-area-inset-top))] landscape:pt-[calc(0.5rem+env(safe-area-inset-top))] bg-white dark:bg-slate-950 z-10 relative",children:[i.jsx("div",{className:"flex gap-2",children:Array.from({length:Oo}).map((R,ee)=>i.jsx("div",{className:`h-1.5 rounded-full transition-all duration-300 ${ee+1===r?"w-8 bg-saffron-500":"w-2 bg-slate-200 dark:bg-slate-800"}`},ee))}),i.jsx("button",{onClick:c,className:"text-sm font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-white dark:bg-slate-950 px-2 py-1 rounded-lg",children:D.skip})]}),i.jsx("div",{className:"flex-1 overflow-y-auto px-6 landscape:px-8 pb-8 scroll-container relative z-0 flex flex-col",children:i.jsxs("div",{className:"w-full max-w-md landscape:max-w-5xl mx-auto my-auto pt-4 md:pt-10 landscape:pt-0",children:[r===1&&i.jsxs("div",{className:"w-full grid grid-cols-1 landscape:grid-cols-2 gap-8 landscape:gap-16 items-center animate-in slide-in-from-right duration-300",children:[i.jsxs("div",{className:"text-center landscape:text-left space-y-4",children:[i.jsx("div",{className:"w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto landscape:mx-0 text-blue-600 dark:text-blue-400 mb-4 shadow-sm",children:i.jsx(S0,{size:40})}),i.jsx("h2",{className:"text-3xl font-bold text-slate-800 dark:text-white font-hindi leading-tight",children:D.step1Title}),i.jsx("p",{className:"text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed",children:D.step1Desc})]}),i.jsxs("div",{className:"grid grid-cols-1 gap-4 w-full",children:[i.jsxs("button",{onClick:()=>S("hi"),className:`p-6 rounded-2xl border-2 flex items-center justify-between transition-all group ${b==="hi"?"border-saffron-500 bg-saffron-50 dark:bg-slate-800 dark:border-saffron-500 shadow-md ring-1 ring-saffron-500 dark:ring-saffron-400":"border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-saffron-200 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"}`,children:[i.jsxs("div",{className:"text-left",children:[i.jsx("span",{className:"text-xl font-bold block text-slate-800 dark:text-white group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors",children:"हिन्दी"}),i.jsx("span",{className:"text-sm text-slate-500 dark:text-slate-400",children:"Hindi"})]}),b==="hi"&&i.jsx("div",{className:"bg-saffron-500 text-white p-1 rounded-full animate-pop",children:i.jsx(ql,{size:20})})]}),i.jsxs("button",{onClick:()=>S("en"),className:`p-6 rounded-2xl border-2 flex items-center justify-between transition-all group ${b==="en"?"border-saffron-500 bg-saffron-50 dark:bg-slate-800 dark:border-saffron-500 shadow-md ring-1 ring-saffron-500 dark:ring-saffron-400":"border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-saffron-200 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"}`,children:[i.jsxs("div",{className:"text-left",children:[i.jsx("span",{className:"text-xl font-bold block text-slate-800 dark:text-white group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors",children:"English"}),i.jsx("span",{className:"text-sm text-slate-500 dark:text-slate-400",children:"English"})]}),b==="en"&&i.jsx("div",{className:"bg-saffron-500 text-white p-1 rounded-full animate-pop",children:i.jsx(ql,{size:20})})]})]})]}),r===2&&i.jsxs("div",{className:"w-full grid grid-cols-1 landscape:grid-cols-2 gap-8 landscape:gap-16 items-center animate-in slide-in-from-right duration-300",children:[i.jsxs("div",{className:"text-center landscape:text-left space-y-4",children:[i.jsx("div",{className:"w-20 h-20 bg-saffron-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto landscape:mx-0 text-saffron-600 dark:text-saffron-400 mb-4 shadow-sm",children:i.jsx(ug,{size:40})}),i.jsx("h2",{className:"text-3xl font-bold text-slate-800 dark:text-white font-hindi leading-tight",children:D.step2Title}),i.jsx("p",{className:"text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed",children:D.step2Desc})]}),i.jsxs("div",{className:"space-y-6 w-full",children:[i.jsxs("div",{className:"bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800",children:[i.jsxs("div",{className:"flex justify-between mb-2",children:[i.jsx("span",{className:"text-xs font-bold uppercase text-slate-400",children:D.uiSize}),i.jsxs("span",{className:"text-xs font-bold text-saffron-600 dark:text-saffron-400",children:[Math.round(m*100),"%"]})]}),i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsx(si,{size:16,className:"text-slate-400"}),i.jsx("input",{type:"range",min:"0.85",max:"1.15",step:"0.05",value:m,onChange:R=>x(parseFloat(R.target.value)),className:"flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-saffron-500"}),i.jsx(si,{size:24,className:"text-slate-800 dark:text-white"})]})]}),i.jsx("div",{className:"flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl",children:["auto","light","dark"].map(R=>i.jsxs("button",{onClick:()=>{R==="auto"?L("auto"):z(R==="dark")},className:`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all ${R==="auto"&&_==="auto"||R==="light"&&_==="light"||R==="dark"&&_==="dark"?"bg-white dark:bg-slate-800 text-saffron-600 shadow-sm":"text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"}`,children:[R==="auto"?i.jsx(dg,{size:14}):R==="light"?i.jsx(A0,{size:14}):i.jsx(w0,{size:14}),R.toUpperCase()]},R))}),i.jsxs("div",{children:[i.jsx("span",{className:"text-xs font-bold uppercase text-slate-400 mb-3 block",children:D.themeColor}),i.jsx("div",{className:"flex flex-wrap gap-3 justify-center sm:justify-start",children:H.map(R=>i.jsx("button",{onClick:()=>h(R),className:`w-10 h-10 rounded-full flex items-center justify-center transition-transform ${d===R?"scale-110 ring-2 ring-offset-2 ring-slate-300 dark:ring-slate-600":"hover:scale-105"}`,style:{backgroundColor:fi[R][500]},children:d===R&&i.jsx(ql,{size:16,className:"text-white drop-shadow-md"})},R))})]})]})]}),r===3&&i.jsxs("div",{className:"w-full grid grid-cols-1 landscape:grid-cols-2 gap-8 landscape:gap-16 items-center animate-in slide-in-from-right duration-300",children:[i.jsxs("div",{className:"text-center landscape:text-left space-y-4",children:[i.jsx("div",{className:"w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto landscape:mx-0 text-green-600 dark:text-green-400 mb-4 shadow-sm",children:i.jsx(Kl,{size:40})}),i.jsx("h2",{className:"text-3xl font-bold text-slate-800 dark:text-white font-hindi leading-tight",children:D.step3Title}),i.jsx("p",{className:"text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed",children:D.step3Desc})]}),i.jsxs("div",{className:"space-y-3 w-full",children:[i.jsx(Nt,{icon:i.jsx(lu,{size:18}),title:"Book Mode",desc:"Pinch to zoom & pan like a real book."}),i.jsx(Nt,{icon:i.jsx(si,{size:18}),title:"Text Formatting",desc:"Adjust size, spacing & alignment."}),i.jsx(Nt,{icon:i.jsx(j0,{size:18}),title:"Favorites",desc:"Save bhajans to playlists instantly."}),i.jsx(Nt,{icon:i.jsx(si,{size:18}),title:"Dual Script",desc:"Switch between Hindi & English text."})]})]}),r===4&&i.jsxs("div",{className:"w-full grid grid-cols-1 landscape:grid-cols-2 gap-8 landscape:gap-16 items-center animate-in slide-in-from-right duration-300",children:[i.jsxs("div",{className:"text-center landscape:text-left space-y-4",children:[i.jsx("div",{className:"w-20 h-20 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto landscape:mx-0 text-purple-600 dark:text-purple-400 mb-4 shadow-sm",children:i.jsx(il,{size:40})}),i.jsx("h2",{className:"text-3xl font-bold text-slate-800 dark:text-white font-hindi leading-tight",children:D.step4Title}),i.jsx("p",{className:"text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed",children:D.step4Desc})]}),i.jsxs("div",{className:"space-y-3 w-full",children:[i.jsx(Nt,{icon:i.jsx(il,{size:18}),title:"Background Play",desc:"Audio continues when screen is off."}),i.jsx(Nt,{icon:i.jsx($h,{size:18}),title:"Multiple Singers",desc:"Choose different versions of songs."}),i.jsx(Nt,{icon:i.jsx(cs,{size:18}),title:"Katha & Kirtan",desc:"Exclusive recordings of Gurudev."})]})]}),r===5&&i.jsxs("div",{className:"w-full grid grid-cols-1 landscape:grid-cols-2 gap-8 landscape:gap-16 items-center animate-in slide-in-from-right duration-300",children:[i.jsxs("div",{className:"text-center landscape:text-left space-y-4",children:[i.jsx("div",{className:"w-20 h-20 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto landscape:mx-0 text-orange-600 dark:text-orange-400 mb-4 shadow-sm",children:i.jsx(Kl,{size:40})}),i.jsx("h2",{className:"text-3xl font-bold text-slate-800 dark:text-white font-hindi leading-tight",children:D.step5Title}),i.jsx("p",{className:"text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed",children:D.step5Desc})]}),i.jsxs("div",{className:"space-y-3 w-full",children:[i.jsx(Nt,{icon:i.jsx(Fh,{size:18}),title:"Bookmarks",desc:"Save your page reading progress."}),i.jsx(Nt,{icon:i.jsx(Kl,{size:18}),title:"Offline PDF",desc:"Download books to read anytime."}),i.jsx(Nt,{icon:i.jsx(si,{size:18}),title:"Zoom & View",desc:"High quality PDF viewer built-in."})]})]}),r===6&&i.jsxs("div",{className:"w-full grid grid-cols-1 landscape:grid-cols-2 gap-8 landscape:gap-16 items-center animate-in slide-in-from-right duration-300",children:[i.jsxs("div",{className:"text-center landscape:text-left space-y-4",children:[i.jsx("div",{className:"w-20 h-20 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto landscape:mx-0 text-yellow-600 dark:text-yellow-400 mb-4 shadow-sm",children:i.jsx(fg,{size:40})}),i.jsx("h2",{className:"text-3xl font-bold text-slate-800 dark:text-white font-hindi leading-tight",children:D.step6Title}),i.jsx("p",{className:"text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed",children:D.step6Desc})]}),i.jsxs("div",{className:"space-y-3 w-full",children:[i.jsx(Nt,{icon:i.jsx(hg,{size:18}),title:"Daily Darshan",desc:"Latest photos from temples & centers."}),i.jsx(Nt,{icon:i.jsx(C0,{size:18}),title:"Vaishnav Calendar",desc:"Ekadashi & Festival reminders."}),i.jsx(Nt,{icon:i.jsx(N0,{size:18}),title:"Daily Information",desc:"Updates, news & announcements."})]})]}),r===7&&i.jsxs("div",{className:"w-full grid grid-cols-1 landscape:grid-cols-2 gap-8 landscape:gap-16 items-center animate-in slide-in-from-right duration-300",children:[i.jsxs("div",{className:"text-center landscape:text-left space-y-4",children:[i.jsx("div",{className:"w-20 h-20 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center mx-auto landscape:mx-0 text-pink-600 dark:text-pink-400 mb-4 shadow-sm",children:i.jsx(cs,{size:40})}),i.jsx("h2",{className:"text-3xl font-bold text-slate-800 dark:text-white font-hindi leading-tight",children:D.step7Title}),i.jsx("p",{className:"text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed",children:D.step7Desc})]}),i.jsxs("div",{className:"space-y-3 w-full",children:[i.jsx(Nt,{icon:i.jsx(cs,{size:18}),title:"Playlists",desc:"Create custom lists of Bhajans."}),i.jsx(Nt,{icon:i.jsx($h,{size:18}),title:"Singers Tab",desc:"Browse songs by specific singers."}),i.jsx(Nt,{icon:i.jsx(Fh,{size:18}),title:"History",desc:"Quickly access recently viewed items."})]})]})]})}),i.jsxs("div",{className:"flex-none p-6 landscape:p-4 landscape:py-2 pb-[calc(2rem+env(safe-area-inset-bottom))] landscape:pb-[calc(1rem+env(safe-area-inset-bottom))] bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex gap-4 z-10 relative",children:[r>1&&i.jsx("button",{onClick:U,className:"px-6 py-4 landscape:py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors",children:D.back}),i.jsxs("button",{onClick:Q,className:"flex-1 py-4 landscape:py-3 bg-saffron-500 hover:bg-saffron-600 text-white rounded-xl font-bold shadow-lg shadow-saffron-500/30 transition-all active:scale-95 flex items-center justify-center gap-2",children:[r===Oo?D.finish:D.next,r!==Oo&&i.jsx(y0,{size:20})]})]})]})},Nt=({icon:c,title:r,desc:f})=>i.jsxs("div",{className:"flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-saffron-200 dark:hover:border-saffron-900 transition-colors group",children:[i.jsx("div",{className:"w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shadow-sm border border-slate-100 dark:border-slate-700 group-hover:text-saffron-500 dark:group-hover:text-saffron-400 transition-colors",children:c}),i.jsxs("div",{children:[i.jsx("h4",{className:"font-bold text-slate-800 dark:text-white leading-tight group-hover:text-saffron-700 dark:group-hover:text-saffron-400 transition-colors",children:r}),i.jsx("p",{className:"text-xs text-slate-500 dark:text-slate-400 mt-0.5",children:f})]})]}),Hp=[{id:"kota",title:"Kota",subtitle:"Shri Krishna Chaitanya Prem Bhakti Dham",type:"github",tag:"kota"},{id:"harrai",title:"Harrai",subtitle:"Shri Gaur Radha Gopinath Mandir",type:"github",tag:"harrai"},{id:"sagar",title:"Guru Dham Sagar",subtitle:"Bhuteshwar Path",type:"github",tag:"sagar"},{id:"damoh",title:"Damoh",subtitle:"Shri Gaur Radha Raman Mandir",type:"github",tag:"damoh"}],m0="https://github.com/Damodar29/CPBS-DAILY/releases/download/kota/",Rp=async c=>{if(c.type==="github"&&c.tag)try{const r=`https://api.github.com/repos/Damodar29/CPBS-DAILY/releases/tags/${c.tag}`,f=await fetch(r);if(!f.ok)return console.warn(`GitHub API Error: ${f.status}`),[];const d=await f.json();return!d.assets||!Array.isArray(d.assets)?[]:d.assets.filter(h=>/\.(jpg|jpeg|png|webp)$/i.test(h.name)).map(h=>({id:String(h.id),date:h.created_at?h.created_at.split("T")[0]:new Date().toISOString().split("T")[0],title:h.name.replace(/\.[^/.]+$/,"").replace(/-/g," "),imageUrl:h.browser_download_url}))}catch(r){return console.error("Error fetching GitHub release:",r),[]}if(c.type==="legacy"){const r=Date.now(),f=[];f.push(`${m0}i.jpg`);for(let m=2;m<=50;m++)f.push(`${m0}i-${m}.jpg`);const d=f.map((m,x)=>new Promise(j=>{const z=new Image,_=`${m}?t=${r}`;z.onload=()=>j({id:`legacy-${x}`,date:new Date().toISOString().split("T")[0],title:`Darshan ${x+1}`,imageUrl:_}),z.onerror=()=>j(null),z.src=_}));return(await Promise.all(d)).filter(m=>m!==null)}return[]},Gp="/vaishnav.calender.png",Lp="/donate.png",Up="/our.centers.png",qp="/daily.information.png",Kp="/aboutUs.png",Yp="/ytlogo.png",Qp="/music.png",Jp="/fblogo.png",Vp="/instlogo.png",Xp="/touse.png",Ip="/gallryic.png",Zp="/activityic.png",$p=({onOpenDailyQuotes:c,onOpenDailyInfo:r,onOpenEvents:f,onOpenDailyDarshan:d,onOpenSevaCenter:h,onOpenActivities:m,onOpenDonate:x,onOpenBhajanList:j,onOpenAbout:z,onOpenOnboarding:_,settingsLanguage:L})=>{const{showToast:b}=Ro(),S=L==="hi",[D,Q]=y.useState(!1),[U,H]=y.useState(null),R={dailyDarshan:S?"दैनिक दर्शन":"Daily Darshan",dailyQuotes:S?"नित्य वाणी":"Daily Quotes",vaishnavCalendar:S?"वैष्णव कैलेंडर":"Vaishnav Calendar",ourCenters:S?"हमारे केंद्र":"Our Centers",donate:S?"सहयोग करें":"Donate",youtube:S?"यूट्यूब":"YouTube",instagram:S?"इंस्टाग्राम":"Instagram",facebook:S?"फेसबुक":"Facebook",bhajans:S?"भजन सूची":"Bhajan List",howToUse:S?"ऐप कैसे उपयोग करें":"How to Use App",aboutUs:S?"परिचय (About)":"About Us",appTour:S?"ऐप परिचय (टूर)":"App Tour",tourDesc:S?"फीचर्स और सुविधाएँ जानें":"Know the features",watchVideo:S?"वीडियो डेमो देखें":"Watch Video Demo",videoDesc:S?"यूट्यूब पर वीडियो देखें":"Watch on YouTube",helpTitle:S?"सहायता / हेल्प":"Help & Guide",openLink:S?"लिंक खोलें?":"Open Link?",linkDesc:S?"आप ऐप से बाहर जा रहे हैं:":"You are leaving the app to visit:",cancel:S?"रद्द करें":"Cancel",open:S?"खोलें":"Open",gallery:S?"गैलरी":"Gallery",ourActivities:S?"हमारी गतिविधियाँ":"Our Activities",comingSoon:S?"जल्द आ रहा है":"Coming Soon"},ee=G=>{dt("light"),G()},oe=()=>{dt("light"),b(R.comingSoon,"info")},$=(G,B,J,I)=>{dt("light"),H({url:G,title:B,icon:J,colorClass:I})},ce=()=>{U&&(window.open(U.url,"_blank"),H(null))};return y.useEffect(()=>{if(D){const G=`help-modal-${Date.now()}`;window.history.pushState({isPopup:!0,modalId:G},"");const B=()=>Q(!1);return window.addEventListener("popstate",B),()=>{var J;window.removeEventListener("popstate",B),((J=window.history.state)==null?void 0:J.modalId)===G&&window.history.back()}}},[D]),y.useEffect(()=>{if(U){const G=`link-modal-${Date.now()}`;window.history.pushState({isPopup:!0,modalId:G},"");const B=()=>H(null);return window.addEventListener("popstate",B),()=>{var J;window.removeEventListener("popstate",B),((J=window.history.state)==null?void 0:J.modalId)===G&&window.history.back()}}},[U]),i.jsx("div",{className:"relative min-h-full",children:i.jsxs("div",{className:"relative z-10 pb-4 pt-2 px-3 space-y-5",children:[i.jsx("div",{className:"w-full relative max-w-5xl mx-auto",children:i.jsx(Fp,{onOpenDailyDarshan:d,labels:{darshan:R.dailyDarshan}})}),i.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 max-w-7xl mx-auto",children:[i.jsx(ra,{title:R.dailyQuotes,imageUrl:qp,onClick:()=>ee(c)}),i.jsx(ra,{title:R.donate,imageUrl:Lp,onClick:()=>ee(x)}),i.jsx(ra,{title:R.ourCenters,imageUrl:Up,onClick:()=>ee(h)}),i.jsx(ra,{title:R.vaishnavCalendar,imageUrl:Gp,onClick:()=>ee(f)}),i.jsx(ra,{title:R.ourActivities,imageUrl:Zp,onClick:()=>ee(m)}),i.jsx(ra,{title:R.gallery,imageUrl:Ip,onClick:oe}),i.jsx(ra,{title:R.youtube,imageUrl:Yp,onClick:()=>$("https://www.youtube.com/channel/UC3i5l3jbvNcnvd72DP1oPsA",R.youtube,i.jsx(gg,{size:24}),"bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400")}),i.jsx(ra,{title:R.instagram,imageUrl:Vp,onClick:()=>$("https://www.instagram.com/chaitanya_prem_bhakti/?hl=en",R.instagram,i.jsx(pg,{size:24}),"bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400")}),i.jsx(ra,{title:R.facebook,imageUrl:Jp,onClick:()=>$("https://www.facebook.com/chaitanyaprembhakti/",R.facebook,i.jsx(bg,{size:24}),"bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400")}),i.jsx(ra,{title:R.bhajans,imageUrl:Qp,onClick:()=>ee(j)}),i.jsx(ra,{title:R.howToUse,imageUrl:Xp,onClick:()=>{dt("light"),Q(!0)}}),i.jsx(ra,{title:R.aboutUs,imageUrl:Kp,onClick:()=>ee(z)})]}),D&&Yl.createPortal(i.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200",children:i.jsxs("div",{className:"bg-white dark:bg-slate-900 w-full max-w-xs rounded-3xl shadow-2xl p-6 relative border border-white/20",children:[i.jsx("button",{onClick:()=>Q(!1),className:"absolute top-4 right-4 p-2 bg-slate-100 rounded-full text-slate-500",children:i.jsx(Ct,{size:18})}),i.jsxs("div",{className:"text-center mb-6",children:[i.jsx("div",{className:"w-16 h-16 bg-[#bc8d31]/10 text-[#bc8d31] rounded-full flex items-center justify-center mx-auto mb-3",children:i.jsx(mg,{size:32})}),i.jsx("h3",{className:"text-xl font-bold text-slate-800",children:R.helpTitle})]}),i.jsxs("div",{className:"space-y-4",children:[i.jsxs("button",{onClick:()=>{Q(!1),_()},className:"w-full flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:border-[#bc8d31]/50 transition-all",children:[i.jsx("div",{className:"w-12 h-12 rounded-full bg-[#bc8d31]/10 flex items-center justify-center text-[#bc8d31]",children:i.jsx(lu,{size:24})}),i.jsxs("div",{className:"text-left",children:[i.jsx("h4",{className:"font-bold text-slate-700",children:R.appTour}),i.jsx("p",{className:"text-xs text-slate-500",children:R.tourDesc})]})]}),i.jsxs("button",{onClick:()=>{window.open("https://youtube.com/shorts/fClTshoimkI?feature=share","_blank")},className:"w-full flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:border-[#bc8d31]/50 transition-all",children:[i.jsx("div",{className:"w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600",children:i.jsx(_o,{size:24,className:"ml-1"})}),i.jsxs("div",{className:"text-left",children:[i.jsx("h4",{className:"font-bold text-slate-700",children:R.watchVideo}),i.jsx("p",{className:"text-xs text-slate-500",children:R.videoDesc})]})]})]})]})}),document.body),U&&Yl.createPortal(i.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200",children:i.jsx("div",{className:"bg-white w-full max-w-xs rounded-3xl shadow-2xl p-6 border border-white/10",children:i.jsxs("div",{className:"flex flex-col items-center text-center",children:[i.jsx("div",{className:`w-16 h-16 rounded-full flex items-center justify-center mb-5 shrink-0 ${U.colorClass} shadow-inner`,children:U.icon}),i.jsx("h3",{className:"text-xl font-bold text-slate-800 mb-2",children:R.openLink}),i.jsxs("p",{className:"text-sm text-slate-600 mb-8",children:[R.linkDesc," ",i.jsx("br",{}),i.jsx("strong",{className:"text-base text-slate-800 mt-1 block",children:U.title})]}),i.jsxs("div",{className:"flex gap-3 w-full",children:[i.jsx("button",{onClick:()=>H(null),className:"flex-1 py-3.5 text-slate-600 font-bold bg-slate-100 rounded-xl",children:R.cancel}),i.jsxs("button",{onClick:ce,className:"flex-1 py-3.5 text-white font-bold bg-[#bc8d31] hover:bg-[#a67a26] rounded-xl flex items-center justify-center gap-2",children:[R.open," ",i.jsx(Ir,{size:16})]})]})]})})}),document.body)]})})},Fp=({onOpenDailyDarshan:c,labels:r})=>{const[f,d]=y.useState(0),[h,m]=y.useState([{url:"https://github.com/Damodar29/CPBS-DAILY/releases/download/kota/1.Gaur.Radha.Govind.Dev.Ji.jpeg",type:"darshan"},{url:"https://github.com/Damodar29/CPBS-DAILY/releases/download/kota/2.Radha.Rani.Ji.jpeg",type:"darshan"},{url:"https://github.com/Damodar29/CPBS-DAILY/releases/download/kota/3.Thakur.Ji-2.jpeg",type:"darshan"}]),x=Ie.useRef({x:0,y:0}),j=Ie.useRef({x:0,y:0});y.useEffect(()=>{let b=!0;return(async()=>{try{const D=Hp.map(R=>Rp(R)),Q=await Promise.all(D),U=[],H=Q.flat();for(const R of H){if(U.length>=3)break;U.push({url:R.imageUrl,type:"darshan"})}b&&U.length>0&&m(U.slice(0,3))}catch(D){console.error("Failed to fetch carousel content",D)}})(),()=>{b=!1}},[]),y.useEffect(()=>{const b=setInterval(()=>{d(S=>(S+1)%h.length)},4e3);return()=>clearInterval(b)},[h]);const z=b=>{x.current={x:b.targetTouches[0].clientX,y:b.targetTouches[0].clientY}},_=b=>{j.current={x:b.targetTouches[0].clientX,y:b.targetTouches[0].clientY}},L=()=>{if(!x.current.x||!j.current.x)return;const b=x.current.x-j.current.x;b>50?d(S=>(S+1)%h.length):b<-50&&d(S=>(S-1+h.length)%h.length),x.current={x:0,y:0},j.current={x:0,y:0}};return i.jsxs("div",{className:"relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-lg border-[1.5px] border-[#bc8d31]/60 bg-white group touch-pan-y",onTouchStart:z,onTouchMove:_,onTouchEnd:L,children:[h.map((b,S)=>i.jsxs("div",{className:`absolute inset-0 transition-opacity duration-700 ease-in-out ${S===f?"opacity-100":"opacity-0"}`,children:[i.jsx("img",{src:b.url,alt:b.type,className:"w-full h-full object-cover object-center"}),i.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"})]},`${S}-${b.type}`)),i.jsxs("div",{className:"absolute bottom-3 left-4 right-4 flex justify-between items-end",children:[i.jsx("h3",{className:"text-white font-serif font-bold text-lg drop-shadow-md tracking-wide",style:{fontFamily:'"Kaushan Script", cursive'},children:r.darshan}),i.jsx("div",{className:"flex gap-1.5 mb-1.5",children:h.map((b,S)=>i.jsx("div",{className:`w-1.5 h-1.5 rounded-full transition-colors ${S===f?"bg-[#bc8d31]":"bg-white/50"}`},S))})]}),i.jsx("button",{onClick:c,className:"absolute inset-0 w-full h-full z-10","aria-label":"Open Content"})]})},ra=({title:c,onClick:r,imageUrl:f})=>i.jsxs("button",{onClick:r,className:"flex flex-col items-center gap-2 w-full group active:scale-95 transition-transform",children:[i.jsxs("div",{className:"relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md border-[1.5px] border-[#bc8d31]/50 bg-gradient-to-br from-[#fdfbf7] to-[#f4ebd8] hover:shadow-xl hover:border-[#bc8d31]/80 transition-all",children:[i.jsx("div",{className:"absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-multiply",style:{backgroundImage:`url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`}}),i.jsx("div",{className:"absolute inset-0 p-0",children:i.jsx("img",{src:f,alt:c,className:"w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100 mix-blend-multiply"})}),i.jsx("div",{className:"absolute inset-1 border border-[#bc8d31]/30 rounded-xl pointer-events-none"})]}),i.jsx("span",{className:"text-[#bc8d31] font-bold text-sm md:text-base tracking-wide leading-tight text-center px-1",style:{fontFamily:'"Kaushan Script", cursive'},children:c})]}),Wp=({onOpenMenu:c,onOpenSettings:r})=>i.jsxs("header",{className:"fixed top-0 left-0 right-0 z-30 pt-[env(safe-area-inset-top)] h-16 bg-[#fdfbf7] dark:bg-slate-900 shadow-sm border-b-[1.5px] border-[#bc8d31]/30 landscape:h-full landscape:w-20 landscape:pt-0 landscape:pl-[env(safe-area-inset-left)] landscape:flex-col landscape:right-auto landscape:border-r-[1.5px] landscape:border-b-0 transition-all duration-300",children:[i.jsx("div",{className:"absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-multiply dark:opacity-10 dark:mix-blend-screen",style:{backgroundImage:`url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`}}),i.jsxs("div",{className:"relative w-full h-full flex items-center justify-between px-4 max-w-5xl mx-auto landscape:flex-col landscape:py-6 landscape:px-0",children:[i.jsx("button",{onClick:()=>{dt("light"),c()},className:"p-1.5 text-[#bc8d31] hover:bg-[#bc8d31]/10 rounded-xl transition-colors group","aria-label":"Open menu",children:i.jsxs("div",{className:"flex flex-col gap-1.5",children:[i.jsx("div",{className:"w-6 h-0.5 bg-[#bc8d31] rounded-full shadow-sm group-hover:scale-105 transition-transform"}),i.jsx("div",{className:"w-6 h-0.5 bg-[#bc8d31] rounded-full shadow-sm group-hover:scale-105 transition-transform"}),i.jsx("div",{className:"w-6 h-0.5 bg-[#bc8d31] rounded-full shadow-sm group-hover:scale-105 transition-transform"})]})}),i.jsxs("div",{className:"flex flex-col items-center justify-center gap-[2px] landscape:hidden mt-1",children:[i.jsx("div",{className:"h-5 w-auto relative flex items-center justify-center drop-shadow-sm mb-0.5",children:i.jsxs("svg",{viewBox:"0 0 100 220",className:"h-full w-auto",children:[i.jsx("path",{d:"M30 10v85q0 40 20 40t20-40V10",fill:"transparent",stroke:"#bc8d31",strokeWidth:"12",strokeLinecap:"round"}),i.jsx("path",{d:"M50 135 C28 135, 20 165, 50 200 C80 165, 72 135, 50 135 Z",fill:"#bc8d31",stroke:"#bc8d31",strokeWidth:"8",strokeLinecap:"round"})]})}),i.jsxs("div",{className:"flex flex-col items-center justify-center leading-none select-none",children:[i.jsx("span",{className:"text-[1.1rem] text-[#bc8d31] leading-none tracking-wide",style:{fontFamily:'"Kaushan Script", cursive'},children:"Shree Chaitanya"}),i.jsx("div",{className:"w-12 h-[1px] bg-[#bc8d31]/60 my-[3px]"}),i.jsx("span",{className:"text-[0.5rem] font-sans font-bold tracking-[0.25em] text-[#bc8d31] uppercase",children:"Prem Bhakti Sangh"})]})]}),i.jsx("div",{className:"hidden landscape:flex flex-col items-center gap-1",children:i.jsx("span",{className:"text-[#bc8d31] font-bold text-xl font-serif",children:"CPBS"})}),i.jsx("button",{onClick:()=>{dt("light"),r()},className:"p-1.5 text-[#bc8d31] hover:bg-[#bc8d31]/10 rounded-full transition-colors group","aria-label":"Open settings",children:i.jsx(vg,{size:24,strokeWidth:2,className:"drop-shadow-sm group-hover:rotate-45 transition-transform duration-500"})})]})]});var di;(function(c){c.Dark="DARK",c.Light="LIGHT",c.Default="DEFAULT"})(di||(di={}));var g0;(function(c){c.None="NONE",c.Slide="SLIDE",c.Fade="FADE"})(g0||(g0={}));const zo=vn("StatusBar"),eb=vn("TextZoom",{ios:()=>Fe(()=>import("./ios-BXqBLL4R.js"),[]).then(c=>new c.TextZoomIOS)});var p0;(function(c){c[c.Sunday=1]="Sunday",c[c.Monday=2]="Monday",c[c.Tuesday=3]="Tuesday",c[c.Wednesday=4]="Wednesday",c[c.Thursday=5]="Thursday",c[c.Friday=6]="Friday",c[c.Saturday=7]="Saturday"})(p0||(p0={}));const tu=vn("LocalNotifications",{web:()=>Fe(()=>import("./web-DIvAhJZB.js"),__vite__mapDeps([4,1])).then(c=>new c.LocalNotificationsWeb)}),au=vn("BigPictureNotification"),tb=c=>{const r=c.getMonth(),f=c.getDate(),d=new Date(2024,r,f),h=new Date(2024,0,0),m=d.getTime()-h.getTime(),x=1e3*60*60*24;return Math.floor(m/x)},b0=c=>{const r=tb(c),f=String(r).padStart(3,"0"),d=c.getDate(),m=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"][c.getMonth()];return`https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/1/${f}.${d}.${m}.JPG`},Vr={async requestPermissions(){return Le.isNativePlatform()?(await tu.requestPermissions()).display==="granted":!0},async createChannel(){Le.isNativePlatform()&&await tu.createChannel({id:"daily_quote",name:"Daily Quote",description:"Daily spiritual quotes",importance:4,visibility:1,sound:"default",vibration:!0})},async scheduleDailyQuote(){if(Le.isNativePlatform())try{if(!await this.requestPermissions())return;const r=new Date,f=new Date(r);f.setHours(9,0,0,0),r.getTime()>=f.getTime()&&f.setDate(f.getDate()+1);const d=b0(f);await au.schedule({title:"Daily Quote - Nitya Vani",body:"Tap to view today's divine quote",imageUrl:d,at:f.getTime()}),console.log(`[Scheduled] Quote for ${f.toDateString()} at ${f.toLocaleTimeString()}`)}catch(c){console.error("Failed to schedule daily quote",c)}},async sendTestNotification(){try{if(!await this.requestPermissions()){alert("Notification permissions not granted");return}const r=new Date,f=b0(r);Le.isNativePlatform()?await au.show({title:"Daily Quote - Nitya Vani (Test)",body:`Today is ${r.toLocaleDateString()}. Tap to view the quote!`,imageUrl:f}):(console.log("BigPicture notification not supported on web"),alert("BigPicture notification is only for Android native"))}catch(c){console.error("Test notification failed",c);const r=c instanceof Error?c.message:JSON.stringify(c);alert(`Failed to send test notification:
${r}`)}}},ab=Ie.lazy(()=>Fe(()=>import("./BhajanReader-CMzTaLba.js"),__vite__mapDeps([5,6,1,7])).then(c=>({default:c.BhajanReader}))),lb=Ie.lazy(()=>Fe(()=>import("./BookReader-ZbRlapqw.js"),__vite__mapDeps([8,6,7,1])).then(c=>({default:c.BookReader}))),nb=Ie.lazy(()=>Fe(()=>import("./SettingsScreen-Cyy0EUVw.js"),__vite__mapDeps([9,6,7,1])).then(c=>({default:c.SettingsScreen}))),sb=Ie.lazy(()=>Fe(()=>import("./AboutScreen-Bhy-rLRK.js"),__vite__mapDeps([10,6,7,1])).then(c=>({default:c.AboutScreen}))),ib=Ie.lazy(()=>Fe(()=>import("./DonateScreen-D2sWY5S6.js"),__vite__mapDeps([11,6,1,7])).then(c=>({default:c.DonateScreen}))),ob=Ie.lazy(()=>Fe(()=>import("./DownloadedList-xUD-xqYd.js"),__vite__mapDeps([12,6,7,1])).then(c=>({default:c.DownloadedList}))),cb=Ie.lazy(()=>Fe(()=>import("./DailyQuotes-ChsL3xQH.js"),__vite__mapDeps([13,6,1,7])).then(c=>({default:c.DailyQuotes}))),rb=Ie.lazy(()=>Fe(()=>import("./EventsScreen-BQIT3NXG.js"),__vite__mapDeps([14,6,7,1])).then(c=>({default:c.EventsScreen}))),ub=Ie.lazy(()=>Fe(()=>import("./DailyDarshanScreen-CnTJG5nP.js"),__vite__mapDeps([15,6,1,7])).then(c=>({default:c.DailyDarshanScreen}))),db=Ie.lazy(()=>Fe(()=>import("./SevaCenterScreen-DfUZQuY2.js"),__vite__mapDeps([16,6,7,1])).then(c=>({default:c.SevaCenterScreen}))),fb=Ie.lazy(()=>Fe(()=>import("./CategoryList-BZyi4wHV.js"),__vite__mapDeps([17,6,7,1])).then(c=>({default:c.CategoryList}))),hb=Ie.lazy(()=>Fe(()=>import("./QuotePopup-ykFvTIWe.js"),__vite__mapDeps([18,6,7,1])).then(c=>({default:c.QuotePopup}))),mb=Ie.lazy(()=>Fe(()=>import("./LibraryScreen-2iwkLrMZ.js"),__vite__mapDeps([19,6,7,1])).then(c=>({default:c.LibraryScreen}))),gb=Ie.lazy(()=>Fe(()=>import("./PrivacyPolicyScreen-TdkPI1X-.js"),__vite__mapDeps([20,6,7,1])).then(c=>({default:c.PrivacyPolicyScreen}))),pb=Ie.lazy(()=>Fe(()=>import("./DailyInformationScreen-ChC3liJX.js"),__vite__mapDeps([21,6,1,7])).then(c=>({default:c.DailyInformationScreen}))),bb=Ie.lazy(()=>Fe(()=>import("./ActivitiesScreen-DKIOsaGB.js"),__vite__mapDeps([22,6,7,1])).then(c=>({default:c.ActivitiesScreen}))),vb=()=>i.jsx(Dp,{children:i.jsx(_p,{children:i.jsx(Bp,{children:i.jsx(cp,{children:i.jsx(xb,{})})})})}),xb=()=>{const{fontSize:c,setFontSize:r,uiScale:f,setUiScale:d,script:h,setScript:m,darkMode:x,handleThemeChange:j,themeMode:z,setThemeMode:_,keepAwake:L,setKeepAwake:b,settingsLanguage:S,setSettingsLanguage:D,scrollBarSide:Q,setScrollBarSide:U,azSliderSide:H,setAzSliderSide:R,devMode:ee,setDevMode:oe,indexMode:$,setIndexMode:ce,themeColor:G,setThemeColor:B}=U0(),{bhajans:J,setBhajans:I,books:V,setBooks:ze,lectures:be,setLectures:Ue,events:Je,setEvents:Ce,playlists:C,historyItems:X,activeDownloads:ne,isLoading:Y,createPlaylist:le,renamePlaylist:me,deletePlaylist:fe,addToPlaylist:ue,removeFromPlaylist:je,addToHistory:ot,clearHistory:mt,downloadBook:q,downloadTrack:K,importData:Z,resetData:F,saveBhajanLocally:ye,downloadConfirmation:he}=bu(),{currentBhajan:k,closePlayer:te}=hu(),{showToast:pe}=Ro(),[De,yt]=y.useState("home"),[St,Ma]=y.useState(["home"]),[Ha,At]=y.useState("none"),[at,Bt]=y.useState(""),[Pe,xn]=y.useState(""),[da,cl]=y.useState(null),[yn,Ql]=y.useState(void 0),[hi,fs]=y.useState(void 0),[Jl,Ra]=y.useState(null),[jt,Lt]=y.useState(!1),[gt,hs]=y.useState(!1),[Sn,ms]=y.useState(!1),[Ga,ft]=y.useState(!1),[wa,fa]=y.useState(!1),[Na,$t]=y.useState(!1),[Vl,La]=y.useState(!1),[rl,Ut]=y.useState(!1),[An,Xl]=y.useState(!1),[Il,Zl]=y.useState(!1),[ul,dl]=y.useState(!1),[$l,Ua]=y.useState(!1),[qt,We]=y.useState(!1),[ct,ja]=y.useState(!1),[fl,wn]=y.useState(!1),[hl,Nn]=y.useState(()=>{try{return!localStorage.getItem("cpbs_intro_completed")}catch{return!1}});y.useRef(null);const ha=y.useRef(null),gs=y.useRef(0),ma=y.useRef({x:0,y:0}),Ot=y.useRef({x:0,y:0}),ga=y.useRef(0),Da=y.useRef(null);y.useEffect(()=>{(async()=>{try{await eb.set({value:1})}catch{}if(Le.isNativePlatform()){const ge=()=>{var se,Me;const re=(Me=(se=window.cordova)==null?void 0:se.plugins)==null?void 0:Me.backgroundMode;re&&re.setDefaults({title:"CPBS Bhajans",text:"Playing in background",silent:!1,hidden:!1})};window.cordova?ge():document.addEventListener("deviceready",ge,!1);try{await Vr.requestPermissions(),await Vr.createChannel(),await Vr.scheduleDailyQuote(),await tu.addListener("localNotificationActionPerformed",re=>{const se=re.notification.extra;(se==null?void 0:se.type)==="daily_quote"&&(window.history.pushState({isPopup:!0,view:"quotes"},""),Ut(!0))}),await au.addListener("notificationActionPerformed",re=>{re.action==="open_quotes"&&(window.history.pushState({isPopup:!0,view:"quotes"},""),Ut(!0))})}catch(re){console.error("Notification setup failed",re)}}})()},[]);const Ke=y.useMemo(()=>{const M=["home","songs"];return ee&&M.push("authors"),M.push("lectures","books","library"),M},[ee]);y.useEffect(()=>{const M=setTimeout(()=>{xn(at)},250);return()=>{clearTimeout(M)}},[at]),y.useEffect(()=>{if(hl)return;const M=setTimeout(()=>{const ge=new Date,re=ge.toISOString().split("T")[0],se=ge.getHours(),Me=localStorage.getItem("cpbs_quote_last_seen_date"),rt=localStorage.getItem("cpbs_quote_last_seen_afternoon");if(Me!==re||se>=16&&rt!==re){const bl=(()=>{const en=ge.getMonth(),vl=ge.getDate(),Ca=new Date(2024,en,vl),Dt=new Date(2024,0,0),qa=Ca.getTime()-Dt.getTime(),Ka=1e3*60*60*24,Wt=Math.floor(qa/Ka),va=String(Wt).padStart(3,"0"),wt=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"][ge.getMonth()];return`https://github.com/Damodar29/CPBS-APP-ORIGNAL-PHASE-1/releases/download/1/${va}.${vl}.${wt}.JPG`})(),ba=new Image;ba.src=bl,ba.onload=()=>{wn(!0),localStorage.setItem("cpbs_quote_last_seen_date",re),se>=16&&localStorage.setItem("cpbs_quote_last_seen_afternoon",re)},ba.onerror=()=>{console.log("Quote image failed to preload, skipping popup.")}}},2e3);return()=>clearTimeout(M)},[hl]),y.useEffect(()=>{const M=document.querySelector('meta[name="theme-color"]'),ge=fi[G][500];if(da){const re=x?"#0f172a":"#fdfbf7";if(M&&M.setAttribute("content",re),Le.isNativePlatform()){zo.setBackgroundColor({color:re}).catch(()=>{});const se=x?di.Dark:di.Light;zo.setStyle({style:se}).catch(()=>{})}}else M&&M.setAttribute("content",ge),Le.isNativePlatform()&&(zo.setBackgroundColor({color:ge}).catch(()=>{}),zo.setStyle({style:di.Dark}).catch(()=>{}))},[x,da,G]);const jn=y.useRef({hasSelectedBhajan:!!da,hasSelectedBook:!!Jl,isSettingsOpen:wa,isAboutOpen:Na,isDonateOpen:Vl,isSideMenuOpen:Ga,isSearchFocused:gt,searchQuery:at,isDailyQuotesOpen:rl,isDailyInfoOpen:An,isEventsOpen:Il,isDailyDarshanOpen:ul,isSevaCenterOpen:$l,isActivitiesOpen:qt,isPrivacyOpen:ct,showQuotePopup:fl,activeTab:De,showLandscapeSearch:Sn,tabHistory:St,showOnboarding:hl});y.useEffect(()=>{jn.current={hasSelectedBhajan:!!da,hasSelectedBook:!!Jl,isSettingsOpen:wa,isAboutOpen:Na,isDonateOpen:Vl,isSideMenuOpen:Ga,isSearchFocused:gt,searchQuery:at,activeTab:De,isDailyQuotesOpen:rl,isDailyInfoOpen:An,isEventsOpen:Il,isDailyDarshanOpen:ul,isSevaCenterOpen:$l,isActivitiesOpen:qt,isPrivacyOpen:ct,showQuotePopup:fl,showLandscapeSearch:Sn,tabHistory:St,showOnboarding:hl}},[da,Jl,wa,Na,Vl,Ga,gt,at,De,rl,An,Il,ul,$l,qt,ct,fl,Sn,St,hl]),y.useEffect(()=>{const M=ge=>{const se=(ge.state||{}).view,{isSettingsOpen:Me,isAboutOpen:rt,isDonateOpen:Ea,isSideMenuOpen:Wl,isDailyQuotesOpen:bl,isDailyInfoOpen:ba,isEventsOpen:en,isDailyDarshanOpen:vl,isSevaCenterOpen:Ca,isActivitiesOpen:Dt,isPrivacyOpen:qa,hasSelectedBhajan:Ka,hasSelectedBook:Wt}=jn.current;Me&&se!=="settings"&&fa(!1),rt&&se!=="about"&&$t(!1),Ea&&se!=="donate"&&La(!1),Wl&&se!=="menu"&&ft(!1),bl&&se!=="quotes"&&Ut(!1),ba&&se!=="info"&&Xl(!1),en&&se!=="events"&&Zl(!1),vl&&se!=="darshan"&&se!=="darshan-category"&&se!=="darshan-image"&&dl(!1),Ca&&se!=="seva"&&Ua(!1),Dt&&se!=="activities"&&We(!1),qa&&se!=="privacy"&&ja(!1),Ka&&se!=="reader"&&(cl(null),Ql(void 0),Lt(!1)),Wt&&se!=="book"&&Ra(null)};return window.addEventListener("popstate",M),()=>window.removeEventListener("popstate",M)},[]);const Fl=y.useCallback(()=>{var xs,xl,ea;const{hasSelectedBhajan:M,hasSelectedBook:ge,isSettingsOpen:re,isAboutOpen:se,isDonateOpen:Me,isSideMenuOpen:rt,isSearchFocused:Ea,searchQuery:Wl,isDailyQuotesOpen:bl,isDailyInfoOpen:ba,isEventsOpen:en,isDailyDarshanOpen:vl,isSevaCenterOpen:Ca,isActivitiesOpen:Dt,isPrivacyOpen:qa,showQuotePopup:Ka,showLandscapeSearch:Wt,tabHistory:va,showOnboarding:vs}=jn.current;if(vs)return!0;if(Wt)return ms(!1),!0;if(Ka)return wn(!1),!0;const wt=(kt,Ya,Ba)=>{var En;return kt?(((En=window.history.state)==null?void 0:En.view)===Ya?window.history.back():Ba(),!0):!1};if(M)return((xs=window.history.state)==null?void 0:xs.view)==="reader"?window.history.back():(cl(null),Ql(void 0),Lt(!1)),!0;if(ge)return((xl=window.history.state)==null?void 0:xl.view)==="book"?window.history.back():Ra(null),!0;if(wt(bl,"quotes",()=>Ut(!1))||wt(ba,"info",()=>Xl(!1)))return!0;if(vl){const kt=(ea=window.history.state)==null?void 0:ea.view;return kt==="darshan"||kt==="darshan-category"||kt==="darshan-image"?window.history.back():dl(!1),!0}if(wt(Ca,"seva",()=>Ua(!1))||wt(Dt,"activities",()=>We(!1))||wt(qa,"privacy",()=>ja(!1))||wt(en,"events",()=>Zl(!1))||wt(Me,"donate",()=>La(!1))||wt(re,"settings",()=>fa(!1))||wt(se,"about",()=>$t(!1))||wt(rt,"menu",()=>ft(!1)))return!0;if(Wl.trim().length>0||Ea)return Bt(""),hs(!1),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),!0;if(va.length>1){const kt=[...va];kt.pop();const Ya=kt[kt.length-1];return Ma(kt),yt(Ya),At("left"),!0}return!1},[]);y.useEffect(()=>{try{window.history.replaceState({view:"root"},"")}catch{}const M=$r.addListener("backButton",({canGoBack:ge})=>{var se;if((se=window.history.state)!=null&&se.isPopup){window.history.back();return}if(Fl()){ga.current=0;return}ga.current+=1,Da.current&&clearTimeout(Da.current),Da.current=setTimeout(()=>{ga.current=0},2500),ga.current===2?pe(S==="hi"?"बाहर निकलने के लिए फिर से दबाएं":"Press back again to exit"):ga.current>=3&&(te(),setTimeout(()=>{$r.exitApp()},100))});return()=>{M.then(ge=>ge.remove())}},[Fl,S,pe,te]);const Xe=y.useCallback(()=>{Fl()},[Fl]),Ft=M=>{if(M===De)return;Bt(""),hs(!1);const ge=Ke.indexOf(De),re=Ke.indexOf(M);At(re>ge?"right":"left"),yt(M),Ma(se=>[...se,M]),ha.current&&(ha.current.scrollTop=0)},Go=M=>{ma.current={x:M.targetTouches[0].clientX,y:M.targetTouches[0].clientY},Ot.current={x:0,y:0}},mi=M=>{Ot.current={x:M.targetTouches[0].clientX,y:M.targetTouches[0].clientY}},gi=M=>{if(Ot.current.x===0&&Ot.current.y===0)return;const ge=ma.current.x-Ot.current.x,re=ma.current.y-Ot.current.y;if(Math.abs(ge)>50&&Math.abs(ge)>Math.abs(re)*1.5){const se=Ke.indexOf(De);ge>0?se<Ke.length-1&&Ft(Ke[se+1]):se>0&&Ft(Ke[se-1])}ma.current={x:0,y:0},Ot.current={x:0,y:0}},ml=(M,ge,re)=>{dt("medium"),window.history.pushState({view:"reader"},""),ha.current&&(gs.current=ha.current.scrollTop),ot(M.id,"song"),cl(M),Ql(ge),fs(re),Lt(!1),hs(!1)},gl=(M,ge)=>{dt("medium");const re=J.find(Me=>Me.id===M.id);if(re){let Me;if(ge&&re.audio){const rt=re.audio.findIndex(Ea=>Ea.id===ge.id);rt!==-1&&(Me=[...re.audio.slice(rt),...re.audio.slice(0,rt)])}ml(re,Me,M.title);return}window.history.pushState({view:"lecture"},""),ot(M.id,"lecture");let se;if(ge&&M.audio){const Me=M.audio.findIndex(rt=>rt.id===ge.id);Me!==-1&&(se=[...M.audio.slice(Me),...M.audio.slice(0,Me)].map(Ea=>({...Ea,bhajanTitle:M.title,parentBhajan:void 0})))}else M.audio&&M.audio.length>0&&(se=M.audio.map(Me=>({...Me,bhajanTitle:M.title,parentBhajan:void 0})));cl({id:M.id,title:M.title,titleIAST:M.title,firstLine:M.description.substring(0,30),firstLineIAST:M.description.substring(0,30),content:M.description,contentIAST:M.description,searchIndex:"",searchTokens:[],audio:M.audio,author:M.date?`Date: ${M.date}`:void 0}),Ql(se),fs(M.title)},pl=M=>{dt("medium"),window.history.pushState({view:"book"},""),ot(M.id,"book"),M.url&&Ra(M)},pa=M=>{M.fileName?pl(M):M.description&&M.date?gl(M):ml(M)},zt=()=>`bhajan-${J.reduce((ge,re)=>{const se=re.id.match(/(\d+)/),Me=se?parseInt(se[0],10):0;return!isNaN(Me)&&Me>ge?Me:ge},0)+1}`,pi=()=>{window.history.pushState({view:"reader"},""),Lt(!0),cl({id:zt(),title:"New",titleIAST:"New",content:"",contentIAST:"",firstLine:"",firstLineIAST:"",searchIndex:"",searchTokens:[]}),Ql(void 0),fs(void 0)},bi=y.useMemo(()=>Pe.trim()?J.map(M=>({bhajan:M,score:T0(M,Pe,h)})).filter(M=>M.score>0).sort((M,ge)=>ge.score-M.score).map(M=>M.bhajan):J,[J,Pe,h]),ps=y.useMemo(()=>Pe.trim()?V.map(M=>({book:M,score:zg(M,Pe)})).filter(M=>M.score>0).sort((M,ge)=>ge.score-M.score).map(M=>M.book):V,[Pe,V]),{filteredKatha:vi,filteredKirtan:Dn}=y.useMemo(()=>{const M=J.filter(re=>re.audio&&re.audio.length>0).map(re=>({id:re.id,title:h==="iast"?re.titleIAST:re.title,description:h==="iast"?re.contentIAST:re.content,date:"Kirtan",audio:re.audio}));if(!Pe.trim())return{filteredKatha:be,filteredKirtan:M};const ge=re=>re.map(se=>({lecture:se,score:Pg(se,Pe)})).filter(se=>se.score>0).sort((se,Me)=>Me.score-se.score).map(se=>se.lecture);return{filteredKatha:ge(be),filteredKirtan:ge(M)}},[Pe,J,be,h]),Lo=()=>{localStorage.setItem("cpbs_intro_completed","true"),Nn(!1)};if(Y)return i.jsx(Lg,{});const Pt=()=>i.jsx("div",{className:"fixed inset-0 z-[60] bg-paper dark:bg-slate-900 flex items-center justify-center",children:i.jsx(Xr,{className:"w-10 h-10 text-saffron-500 animate-spin"})}),bs=S==="hi"?"खोजें (Hinglish)..":"Search (Hinglish)...";return i.jsxs("div",{className:"flex flex-col h-[100dvh] bg-paper dark:bg-slate-950 overflow-hidden transition-colors duration-500 relative",children:[i.jsx("div",{className:"absolute inset-0 z-0 pointer-events-none",children:i.jsx("img",{src:"/background.png",alt:"",className:"w-full h-full object-cover opacity-40 dark:opacity-20"})}),!da&&k&&i.jsx(rp,{onExpand:()=>ml(k)}),i.jsx(Op,{}),i.jsx(Pp,{}),i.jsx(zp,{confirmation:he}),i.jsx(Ug,{isOpen:Ga,onClose:Xe,onOpenAbout:()=>{window.history.pushState({isPopup:!0,view:"about"},""),$t(!0),ft(!1)},onOpenDonate:()=>{window.history.pushState({isPopup:!0,view:"donate"},""),La(!0),ft(!1)},onHome:()=>{Ma(["home"]),yt("home"),Xe()},onOpenDownloaded:()=>{window.history.replaceState({view:"downloaded"},""),Ft("downloaded"),ft(!1)},onOpenDailyQuotes:()=>{window.history.pushState({isPopup:!0,view:"quotes"},""),Ut(!0),ft(!1)},onOpenDailyInfo:()=>{window.history.pushState({isPopup:!0,view:"info"},""),Xl(!0),ft(!1)},onOpenEvents:()=>{window.history.pushState({isPopup:!0,view:"events"},""),Zl(!0),ft(!1)},onOpenDailyDarshan:()=>{window.history.pushState({isPopup:!0,view:"darshan"},""),dl(!0),ft(!1)},onOpenSevaCenter:()=>{window.history.pushState({isPopup:!0,view:"seva"},""),Ua(!0),ft(!1)},onOpenPrivacy:()=>{window.history.pushState({isPopup:!0,view:"privacy"},""),ja(!0),ft(!1)},onOpenOnboarding:()=>{window.history.pushState({isPopup:!0,view:"onboarding"},""),Nn(!0),ft(!1)},scrollBarSide:Q,settingsLanguage:S}),i.jsxs(y.Suspense,{fallback:i.jsx(Pt,{}),children:[hl&&i.jsx(Mp,{onComplete:Lo}),wa&&i.jsx(nb,{isOpen:wa,onClose:Xe,uiScale:f,onUiScaleChange:d,script:h,onScriptChange:m,darkMode:x,onThemeChange:j,themeMode:z,onThemeModeChange:_,keepAwake:L,onKeepAwakeChange:b,settingsLanguage:S,onSettingsLanguageChange:D,scrollBarSide:Q,onScrollBarSideChange:U,azSliderSide:H,onAzSliderSideChange:R,indexMode:$,themeColor:G,onThemeColorChange:B,devMode:ee,onDevModeChange:oe,onResetData:F,allBhajans:J,onImportData:Z,onAddBhajan:pi,books:V,lectures:be,events:Je,onUpdateBhajans:I,onUpdateBooks:ze,onUpdateLectures:Ue,onUpdateEvents:Ce}),Na&&i.jsx(sb,{isOpen:Na,onClose:Xe,onOpenDonate:()=>{window.history.pushState({isPopup:!0,view:"donate"},""),La(!0),$t(!1)},onOpenSevaCenter:()=>{window.history.pushState({isPopup:!0,view:"seva"},""),Ua(!0),$t(!1)},settingsLanguage:S}),Vl&&i.jsx(ib,{isOpen:Vl,onClose:Xe,settingsLanguage:S}),rl&&i.jsx(cb,{onBack:Xe,scrollBarSide:Q,devMode:ee}),An&&i.jsx(pb,{onBack:Xe,scrollBarSide:Q,settingsLanguage:S}),Il&&i.jsx(rb,{onBack:Xe,scrollBarSide:Q,settingsLanguage:S,events:Je}),ul&&i.jsx(ub,{onBack:Xe,scrollBarSide:Q}),$l&&i.jsx(db,{onBack:Xe,scrollBarSide:Q,settingsLanguage:S,onOpenDonate:()=>{window.history.pushState({isPopup:!0,view:"donate"},""),La(!0),Ua(!1)}}),qt&&i.jsx(bb,{onBack:Xe,settingsLanguage:S}),ct&&i.jsx(gb,{onBack:Xe,scrollBarSide:Q,settingsLanguage:S}),fl&&i.jsx(hb,{onClose:()=>wn(!1),onOpenFull:()=>{window.history.pushState({isPopup:!0,view:"quotes"},""),wn(!1),Ut(!0)}}),da&&i.jsx(ab,{bhajan:da,onBack:Xe,fontSize:c,onChangeFontSize:r,searchQuery:Pe,script:h,darkMode:x,onToggleTheme:()=>j(!x),keepAwake:L,devMode:ee,scrollBarSide:Q,onSave:ye,autoEdit:jt,activeDownloads:ne,onDownloadTrack:K,playlists:C,onAddToPlaylist:ue,onRemoveFromPlaylist:je,onCreatePlaylist:le,contextQueue:yn,queueName:hi,settingsLanguage:S}),Jl&&i.jsx(lb,{book:Jl,onBack:Xe,scrollBarSide:Q}),De==="downloaded"&&i.jsx("div",{className:"fixed inset-0 z-40 bg-white dark:bg-slate-900 animate-slide-in-bottom",children:i.jsx(ob,{allBhajans:J,onSelect:pa,onBack:Xe,script:h,scrollBarSide:Q})})]}),i.jsx(Wp,{onOpenMenu:()=>{window.history.pushState({isPopup:!0,view:"menu"},""),ft(!0)},onOpenSettings:()=>{window.history.pushState({isPopup:!0,view:"settings"},""),fa(!0)}}),Sn&&i.jsxs("div",{className:"fixed top-2 left-20 right-20 z-40 bg-white/95 dark:bg-slate-800/95 p-2 rounded-xl shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2 border border-slate-200 dark:border-slate-700",children:[i.jsx(os,{className:"text-slate-400 ml-2",size:20}),i.jsx("input",{autoFocus:!0,className:"flex-1 bg-transparent outline-none py-2 text-slate-900 dark:text-white",placeholder:bs,value:at,onChange:M=>Bt(M.target.value),onBlur:()=>{at||ms(!1)}}),i.jsx("button",{onClick:()=>ms(!1),className:"p-2 text-slate-400 hover:text-red-500",children:i.jsx(Ct,{size:20})})]}),i.jsx("main",{ref:ha,className:`relative z-10 flex-1 overflow-y-auto w-full max-w-3xl mx-auto scroll-container pt-[calc(4rem+env(safe-area-inset-top))] pb-[calc(6rem+env(safe-area-inset-bottom))] landscape:pt-[env(safe-area-inset-top)] landscape:pb-[env(safe-area-inset-bottom)] landscape:pl-[calc(4rem+env(safe-area-inset-left))] landscape:pr-[calc(5rem+env(safe-area-inset-right))] landscape:max-w-none ${Q==="left"?"left-scrollbar":""}`,onTouchStart:Go,onTouchMove:mi,onTouchEnd:gi,children:i.jsxs("div",{dir:Q==="left"?"ltr":void 0,className:`min-h-full ${Ha==="right"?"animate-slide-in-right":Ha==="left"?"animate-slide-in-left":""}`,children:[De==="home"&&i.jsx($p,{onOpenDailyQuotes:()=>{window.history.pushState({isPopup:!0,view:"quotes"},""),Ut(!0)},onOpenDailyInfo:()=>{window.history.pushState({isPopup:!0,view:"info"},""),Xl(!0)},onOpenEvents:()=>{window.history.pushState({isPopup:!0,view:"events"},""),Zl(!0)},onOpenDailyDarshan:()=>{window.history.pushState({isPopup:!0,view:"darshan"},""),dl(!0)},onOpenSevaCenter:()=>{window.history.pushState({isPopup:!0,view:"seva"},""),Ua(!0)},onOpenActivities:()=>{window.history.pushState({isPopup:!0,view:"activities"},""),We(!0)},onOpenDonate:()=>{window.history.pushState({isPopup:!0,view:"donate"},""),La(!0)},onOpenBhajanList:()=>Ft("songs"),onOpenAbout:()=>{window.history.pushState({isPopup:!0,view:"about"},""),$t(!0)},onOpenOnboarding:()=>{window.history.pushState({isPopup:!0,view:"onboarding"},""),Nn(!0)},settingsLanguage:S}),De==="songs"&&i.jsx(Gg,{bhajans:bi,onSelect:M=>ml(M,void 0,"Song List"),searchQuery:at,onSearchChange:Bt,script:h,indexMode:$,onIndexModeChange:ce,azSliderSide:H,playlists:C,onCreatePlaylist:le,scrollBarSide:Q,settingsLanguage:S,onSettingsLanguageChange:D}),i.jsxs(y.Suspense,{fallback:i.jsx("div",{className:"p-10 flex justify-center",children:i.jsx(Xr,{className:"animate-spin text-saffron-500"})}),children:[De==="authors"&&i.jsx(fb,{bhajans:bi,onSelect:M=>ml(M,void 0,"Authors List"),script:h}),De==="books"&&i.jsx(Ig,{books:ps,onSelect:pl,searchQuery:Pe,activeDownloads:ne,onDownload:q,settingsLanguage:S}),De==="lectures"&&i.jsx(sp,{katha:vi,kirtan:Dn,onSelect:gl,searchQuery:Pe,activeDownloads:ne,onDownloadTrack:K,settingsLanguage:S}),De==="library"&&i.jsx(mb,{historyItems:X,books:V,lectures:be,bhajans:J,onClearHistory:mt,onOpenBook:pl,onOpenLecture:gl,onOpenBhajan:ml,script:h,searchQuery:Pe,playlists:C,onCreatePlaylist:le,onDeletePlaylist:fe,onRemoveFromPlaylist:je,scrollBarSide:Q,settingsLanguage:S,onSettingsLanguageChange:D})]})]},De)}),i.jsx(qg,{activeTab:De==="downloaded"?"songs":De,onTabChange:Ft,devMode:ee,settingsLanguage:S})]})},q0=document.getElementById("root");if(!q0)throw new Error("Could not find root element to mount to");const yb=Eg.createRoot(q0);yb.render(i.jsx(Ie.StrictMode,{children:i.jsx(vb,{})}));export{ci as B,Hp as D,us as H,Zr as K,ri as L,Vr as N,fi as T,bu as a,Ro as b,Db as c,jb as d,Cb as e,Xg as f,Eb as g,T0 as h,Wg as i,i as j,Po as k,ua as l,zg as m,Pg as n,fu as o,pu as p,np as q,Yl as r,Zt as s,dt as t,hu as u,Rp as v,Nb as w,Mg as x};
