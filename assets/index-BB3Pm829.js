var cv=Object.defineProperty;var dv=(r,d,c)=>d in r?cv(r,d,{enumerable:!0,configurable:!0,writable:!0,value:c}):r[d]=c;var Np=(r,d,c)=>dv(r,typeof d!="symbol"?d+"":d,c);(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))u(m);new MutationObserver(m=>{for(const y of m)if(y.type==="childList")for(const p of y.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&u(p)}).observe(document,{childList:!0,subtree:!0});function c(m){const y={};return m.integrity&&(y.integrity=m.integrity),m.referrerPolicy&&(y.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?y.credentials="include":m.crossOrigin==="anonymous"?y.credentials="omit":y.credentials="same-origin",y}function u(m){if(m.ep)return;m.ep=!0;const y=c(m);fetch(m.href,y)}})();var ad={exports:{}},Rs={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tp;function fv(){if(Tp)return Rs;Tp=1;var r=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function c(u,m,y){var p=null;if(y!==void 0&&(p=""+y),m.key!==void 0&&(p=""+m.key),"key"in m){y={};for(var b in m)b!=="key"&&(y[b]=m[b])}else y=m;return m=y.ref,{$$typeof:r,type:u,key:p,ref:m!==void 0?m:null,props:y}}return Rs.Fragment=d,Rs.jsx=c,Rs.jsxs=c,Rs}var Rp;function mv(){return Rp||(Rp=1,ad.exports=fv()),ad.exports}var l=mv(),nd={exports:{}},Me={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ep;function hv(){if(Ep)return Me;Ep=1;var r=Symbol.for("react.transitional.element"),d=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),y=Symbol.for("react.consumer"),p=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),I=Symbol.for("react.suspense"),w=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),T=Symbol.for("react.view_transition"),J=Symbol.iterator;function Q(S){return S===null||typeof S!="object"?null:(S=J&&S[J]||S["@@iterator"],typeof S=="function"?S:null)}var q={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},D=Object.assign,le={};function Z(S,V,F){this.props=S,this.context=V,this.refs=le,this.updater=F||q}Z.prototype.isReactComponent={},Z.prototype.setState=function(S,V){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,V,"setState")},Z.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function ie(){}ie.prototype=Z.prototype;function X(S,V,F){this.props=S,this.context=V,this.refs=le,this.updater=F||q}var ae=X.prototype=new ie;ae.constructor=X,D(ae,Z.prototype),ae.isPureReactComponent=!0;var re=Array.isArray;function se(){}var Se={H:null,A:null,T:null,S:null},z=Object.prototype.hasOwnProperty;function he(S,V,F){var _=F.ref;return{$$typeof:r,type:S,key:V,ref:_!==void 0?_:null,props:F}}function ne(S,V){return he(S.type,V,S.props)}function ce(S){return typeof S=="object"&&S!==null&&S.$$typeof===r}function me(S){var V={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(F){return V[F]})}var Ie=/\/+/g;function Ee(S,V){return typeof S=="object"&&S!==null&&S.key!=null?me(""+S.key):V.toString(36)}function O(S){switch(S.status){case"fulfilled":return S.value;case"rejected":throw S.reason;default:switch(typeof S.status=="string"?S.then(se,se):(S.status="pending",S.then(function(V){S.status==="pending"&&(S.status="fulfilled",S.value=V)},function(V){S.status==="pending"&&(S.status="rejected",S.reason=V)})),S.status){case"fulfilled":return S.value;case"rejected":throw S.reason}}throw S}function L(S,V,F,_,ee){var pe=typeof S;(pe==="undefined"||pe==="boolean")&&(S=null);var ve=!1;if(S===null)ve=!0;else switch(pe){case"bigint":case"string":case"number":ve=!0;break;case"object":switch(S.$$typeof){case r:case d:ve=!0;break;case x:return ve=S._init,L(ve(S._payload),V,F,_,ee)}}if(ve)return ee=ee(S),ve=_===""?"."+Ee(S,0):_,re(ee)?(F="",ve!=null&&(F=ve.replace(Ie,"$&/")+"/"),L(ee,V,F,"",function(da){return da})):ee!=null&&(ce(ee)&&(ee=ne(ee,F+(ee.key==null||S&&S.key===ee.key?"":(""+ee.key).replace(Ie,"$&/")+"/")+ve)),V.push(ee)),1;ve=0;var de=_===""?".":_+":";if(re(S))for(var xe=0;xe<S.length;xe++)_=S[xe],pe=de+Ee(_,xe),ve+=L(_,V,F,pe,ee);else if(xe=Q(S),typeof xe=="function")for(S=xe.call(S),xe=0;!(_=S.next()).done;)_=_.value,pe=de+Ee(_,xe++),ve+=L(_,V,F,pe,ee);else if(pe==="object"){if(typeof S.then=="function")return L(O(S),V,F,_,ee);throw V=String(S),Error("Objects are not valid as a React child (found: "+(V==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":V)+"). If you meant to render a collection of children, use an array instead.")}return ve}function G(S,V,F){if(S==null)return S;var _=[],ee=0;return L(S,_,"","",function(pe){return V.call(F,pe,ee++)}),_}function te(S){if(S._status===-1){var V=S._result,F=V();F.then(function(_){(S._status===0||S._status===-1)&&(S._status=1,S._result=_,F.status===void 0&&(F.status="fulfilled",F.value=_))},function(_){(S._status===0||S._status===-1)&&(S._status=2,S._result=_,F.status===void 0&&(F.status="rejected",F.reason=_))}),S._status===-1&&(S._status=0,S._result=F)}if(S._status===1)return S._result.default;throw S._result}var ue=typeof reportError=="function"?reportError:function(S){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var V=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof S=="object"&&S!==null&&typeof S.message=="string"?String(S.message):String(S),error:S});if(!window.dispatchEvent(V))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",S);return}console.error(S)};function Y(S){var V=Se.T,F={};F.types=V!==null?V.types:null,Se.T=F;try{var _=S(),ee=Se.S;ee!==null&&ee(F,_),typeof _=="object"&&_!==null&&typeof _.then=="function"&&_.then(se,ue)}catch(pe){ue(pe)}finally{V!==null&&F.types!==null&&(V.types=F.types),Se.T=V}}function B(S){var V=Se.T;if(V!==null){var F=V.types;F===null?V.types=[S]:F.indexOf(S)===-1&&F.push(S)}else Y(B.bind(null,S))}var we={map:G,forEach:function(S,V,F){G(S,function(){V.apply(this,arguments)},F)},count:function(S){var V=0;return G(S,function(){V++}),V},toArray:function(S){return G(S,function(V){return V})||[]},only:function(S){if(!ce(S))throw Error("React.Children.only expected to receive a single React element child.");return S}};return Me.Activity=g,Me.Children=we,Me.Component=Z,Me.Fragment=c,Me.Profiler=m,Me.PureComponent=X,Me.StrictMode=u,Me.Suspense=I,Me.ViewTransition=T,Me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Se,Me.__COMPILER_RUNTIME={__proto__:null,c:function(S){return Se.H.useMemoCache(S)}},Me.addTransitionType=B,Me.cache=function(S){return function(){return S.apply(null,arguments)}},Me.cacheSignal=function(){return null},Me.cloneElement=function(S,V,F){if(S==null)throw Error("The argument must be a React element, but you passed "+S+".");var _=D({},S.props),ee=S.key;if(V!=null)for(pe in V.key!==void 0&&(ee=""+V.key),V)!z.call(V,pe)||pe==="key"||pe==="__self"||pe==="__source"||pe==="ref"&&V.ref===void 0||(_[pe]=V[pe]);var pe=arguments.length-2;if(pe===1)_.children=F;else if(1<pe){for(var ve=Array(pe),de=0;de<pe;de++)ve[de]=arguments[de+2];_.children=ve}return he(S.type,ee,_)},Me.createContext=function(S){return S={$$typeof:p,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null},S.Provider=S,S.Consumer={$$typeof:y,_context:S},S},Me.createElement=function(S,V,F){var _,ee={},pe=null;if(V!=null)for(_ in V.key!==void 0&&(pe=""+V.key),V)z.call(V,_)&&_!=="key"&&_!=="__self"&&_!=="__source"&&(ee[_]=V[_]);var ve=arguments.length-2;if(ve===1)ee.children=F;else if(1<ve){for(var de=Array(ve),xe=0;xe<ve;xe++)de[xe]=arguments[xe+2];ee.children=de}if(S&&S.defaultProps)for(_ in ve=S.defaultProps,ve)ee[_]===void 0&&(ee[_]=ve[_]);return he(S,pe,ee)},Me.createRef=function(){return{current:null}},Me.forwardRef=function(S){return{$$typeof:b,render:S}},Me.isValidElement=ce,Me.lazy=function(S){return{$$typeof:x,_payload:{_status:-1,_result:S},_init:te}},Me.memo=function(S,V){return{$$typeof:w,type:S,compare:V===void 0?null:V}},Me.startTransition=Y,Me.unstable_useCacheRefresh=function(){return Se.H.useCacheRefresh()},Me.use=function(S){return Se.H.use(S)},Me.useActionState=function(S,V,F){return Se.H.useActionState(S,V,F)},Me.useCallback=function(S,V){return Se.H.useCallback(S,V)},Me.useContext=function(S){return Se.H.useContext(S)},Me.useDebugValue=function(){},Me.useDeferredValue=function(S,V){return Se.H.useDeferredValue(S,V)},Me.useEffect=function(S,V){return Se.H.useEffect(S,V)},Me.useEffectEvent=function(S){return Se.H.useEffectEvent(S)},Me.useId=function(){return Se.H.useId()},Me.useImperativeHandle=function(S,V,F){return Se.H.useImperativeHandle(S,V,F)},Me.useInsertionEffect=function(S,V){return Se.H.useInsertionEffect(S,V)},Me.useLayoutEffect=function(S,V){return Se.H.useLayoutEffect(S,V)},Me.useMemo=function(S,V){return Se.H.useMemo(S,V)},Me.useOptimistic=function(S,V){return Se.H.useOptimistic(S,V)},Me.useReducer=function(S,V,F){return Se.H.useReducer(S,V,F)},Me.useRef=function(S){return Se.H.useRef(S)},Me.useState=function(S){return Se.H.useState(S)},Me.useSyncExternalStore=function(S,V,F){return Se.H.useSyncExternalStore(S,V,F)},Me.useTransition=function(){return Se.H.useTransition()},Me.version="19.3.1",Me}var Op;function Sd(){return Op||(Op=1,nd.exports=hv()),nd.exports}var j=Sd(),td={exports:{}},Es={},ld={exports:{}},id={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ip;function pv(){return Ip||(Ip=1,(function(r){function d(O,L){var G=O.length;O.push(L);e:for(;0<G;){var te=G-1>>>1,ue=O[te];if(0<m(ue,L))O[te]=L,O[G]=ue,G=te;else break e}}function c(O){return O.length===0?null:O[0]}function u(O){if(O.length===0)return null;var L=O[0],G=O.pop();if(G!==L){O[0]=G;e:for(var te=0,ue=O.length,Y=ue>>>1;te<Y;){var B=2*(te+1)-1,we=O[B],S=B+1,V=O[S];if(0>m(we,G))S<ue&&0>m(V,we)?(O[te]=V,O[S]=G,te=S):(O[te]=we,O[B]=G,te=B);else if(S<ue&&0>m(V,G))O[te]=V,O[S]=G,te=S;else break e}}return L}function m(O,L){var G=O.sortIndex-L.sortIndex;return G!==0?G:O.id-L.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var y=performance;r.unstable_now=function(){return y.now()}}else{var p=Date,b=p.now();r.unstable_now=function(){return p.now()-b}}var I=[],w=[],x=1,g=null,T=3,J=!1,Q=!1,q=!1,D=!1,le=typeof setTimeout=="function"?setTimeout:null,Z=typeof clearTimeout=="function"?clearTimeout:null,ie=typeof setImmediate<"u"?setImmediate:null;function X(O){for(var L=c(w);L!==null;){if(L.callback===null)u(w);else if(L.startTime<=O)u(w),L.sortIndex=L.expirationTime,d(I,L);else break;L=c(w)}}function ae(O){if(q=!1,X(O),!Q)if(c(I)!==null)Q=!0,re||(re=!0,ce());else{var L=c(w);L!==null&&Ee(ae,L.startTime-O)}}var re=!1,se=-1,Se=5,z=-1;function he(){return D?!0:!(r.unstable_now()-z<Se)}function ne(){if(D=!1,re){var O=r.unstable_now();z=O;var L=!0;try{e:{Q=!1,q&&(q=!1,Z(se),se=-1),J=!0;var G=T;try{a:{for(X(O),g=c(I);g!==null&&!(g.expirationTime>O&&he());){var te=g.callback;if(typeof te=="function"){g.callback=null,T=g.priorityLevel;var ue=te(g.expirationTime<=O);if(O=r.unstable_now(),typeof ue=="function"){g.callback=ue,X(O),L=!0;break a}g===c(I)&&u(I),X(O)}else u(I);g=c(I)}if(g!==null)L=!0;else{var Y=c(w);Y!==null&&Ee(ae,Y.startTime-O),L=!1}}break e}finally{g=null,T=G,J=!1}L=void 0}}finally{L?ce():re=!1}}}var ce;if(typeof ie=="function")ce=function(){ie(ne)};else if(typeof MessageChannel<"u"){var me=new MessageChannel,Ie=me.port2;me.port1.onmessage=ne,ce=function(){Ie.postMessage(null)}}else ce=function(){le(ne,0)};function Ee(O,L){se=le(function(){O(r.unstable_now())},L)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(O){O.callback=null},r.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Se=0<O?Math.floor(1e3/O):5},r.unstable_getCurrentPriorityLevel=function(){return T},r.unstable_next=function(O){switch(T){case 1:case 2:case 3:var L=3;break;default:L=T}var G=T;T=L;try{return O()}finally{T=G}},r.unstable_requestPaint=function(){D=!0},r.unstable_runWithPriority=function(O,L){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var G=T;T=O;try{return L()}finally{T=G}},r.unstable_scheduleCallback=function(O,L,G){var te=r.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?te+G:te):G=te,O){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=G+ue,O={id:x++,callback:L,priorityLevel:O,startTime:G,expirationTime:ue,sortIndex:-1},G>te?(O.sortIndex=G,d(w,O),c(I)===null&&O===c(w)&&(q?(Z(se),se=-1):q=!0,Ee(ae,G-te))):(O.sortIndex=ue,d(I,O),Q||J||(Q=!0,re||(re=!0,ce()))),O},r.unstable_shouldYield=he,r.unstable_wrapCallback=function(O){var L=T;return function(){var G=T;T=L;try{return O.apply(this,arguments)}finally{T=G}}}})(id)),id}var _p;function gv(){return _p||(_p=1,ld.exports=pv()),ld.exports}var sd={exports:{}},Va={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up;function yv(){if(Up)return Va;Up=1;var r=Sd();function d(x){var g="https://react.dev/errors/"+x;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var T=2;T<arguments.length;T++)g+="&args[]="+encodeURIComponent(arguments[T])}return"Minified React error #"+x+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(){}var u={d:{f:c,r:function(){throw Error(d(522))},D:c,C:c,L:c,m:c,X:c,S:c,M:c},p:0,findDOMNode:null},m=Symbol.for("react.portal"),y=Symbol.for("react.recoverable"),p=Symbol.for("react.optimistic_key");function b(x,g,T){var J=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:J==null?null:J===p?p:""+J,children:x,containerInfo:g,implementation:T}}var I=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function w(x,g){if(x==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Va.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,Va.browser=function(x){return{$$typeof:y,_reason:x}},Va.createPortal=function(x,g){var T=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(d(299));return b(x,g,null,T)},Va.flushSync=function(x){var g=I.T,T=u.p;try{if(I.T=null,u.p=2,x)return x()}finally{I.T=g,u.p=T,u.d.f()}},Va.preconnect=function(x,g){typeof x=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,u.d.C(x,g))},Va.prefetchDNS=function(x){typeof x=="string"&&u.d.D(x)},Va.preinit=function(x,g){if(typeof x=="string"&&g&&typeof g.as=="string"){var T=g.as,J=w(T,g.crossOrigin),Q=typeof g.integrity=="string"?g.integrity:void 0,q=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;T==="style"?u.d.S(x,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:J,integrity:Q,fetchPriority:q}):T==="script"&&u.d.X(x,{crossOrigin:J,integrity:Q,fetchPriority:q,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Va.preinitModule=function(x,g){if(typeof x=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var T=w(g.as,g.crossOrigin);u.d.M(x,{crossOrigin:T,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&u.d.M(x)},Va.preload=function(x,g){if(typeof x=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var T=g.as,J=w(T,g.crossOrigin);u.d.L(x,T,{crossOrigin:J,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Va.preloadModule=function(x,g){if(typeof x=="string")if(g){var T=w(g.as,g.crossOrigin);u.d.m(x,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:T,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else u.d.m(x)},Va.requestFormReset=function(x){u.d.r(x)},Va.unstable_batchedUpdates=function(x,g){return x(g)},Va.useFormState=function(x,g,T){return I.H.useFormState(x,g,T)},Va.useFormStatus=function(){return I.H.useHostTransitionStatus()},Va.version="19.3.1",Va}var Dp;function bv(){if(Dp)return sd.exports;Dp=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(d){console.error(d)}}return r(),sd.exports=yv(),sd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mp;function vv(){if(Mp)return Es;Mp=1;var r=gv(),d=Sd(),c=bv();function u(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)a+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function y(e){for(var a=e,n=a;n&&!n.alternate;)a=n,(a.flags&4098)!==0&&(e=a.return),n=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function p(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function b(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function I(e){if(y(e)!==e)throw Error(u(188))}function w(e){var a=e.alternate;if(!a){if(a=y(e),a===null)throw Error(u(188));return a!==e?null:e}for(var n=e,t=a;;){var i=n.return;if(i===null)break;var s=i.alternate;if(s===null){if(t=i.return,t!==null){n=t;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===n)return I(i),e;if(s===t)return I(i),a;s=s.sibling}throw Error(u(188))}if(n.return!==t.return)n=i,t=s;else{for(var o=!1,f=i.child;f;){if(f===n){o=!0,n=i,t=s;break}if(f===t){o=!0,t=i,n=s;break}f=f.sibling}if(!o){for(f=s.child;f;){if(f===n){o=!0,n=s,t=i;break}if(f===t){o=!0,t=s,n=i;break}f=f.sibling}if(!o)throw Error(u(189))}}if(n.alternate!==t)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:a}function x(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=x(e),a!==null)return a;e=e.sibling}return null}function g(e,a,n,t,i,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,t,i,s)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&g(e.child,a,n,t,i,s))return!0;e=e.sibling}return!1}function T(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function J(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function Q(e){var a=[null,null],n=T(e);return n===null||q(a,e,n.child,{foundSelf:!1}),a}function q(e,a,n,t){for(;n!==null;){if(n===a)t.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(t.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&q(e,a,n.child,t))return!0;n=n.sibling}return!1}function D(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var le=null,Z=null;function ie(e,a,n){return e===n?!0:e===a?(le=e,!0):!1}function X(e,a,n){return e===n?(Z=e,!1):e===a?(Z!==null&&(le=e),!0):!1}function ae(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,a,n){for(var t=0,i=e;i;i=n(i))t++;i=0;for(var s=a;s;s=n(s))i++;for(;0<t-i;)e=n(e),t--;for(;0<i-t;)a=n(a),i--;for(;t--;){if(e===a||a!==null&&e===a.alternate)return e;e=n(e),a=n(a)}return null}var se=Object.assign,Se=Symbol.for("react.element"),z=Symbol.for("react.transitional.element"),he=Symbol.for("react.portal"),ne=Symbol.for("react.fragment"),ce=Symbol.for("react.strict_mode"),me=Symbol.for("react.profiler"),Ie=Symbol.for("react.consumer"),Ee=Symbol.for("react.context"),O=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),Y=Symbol.for("react.activity"),B=Symbol.for("react.legacy_hidden"),we=Symbol.for("react.memo_cache_sentinel"),S=Symbol.for("react.view_transition"),V=Symbol.for("react.recoverable"),F=Symbol.iterator;function _(e){return e===null||typeof e!="object"?null:(e=F&&e[F]||e["@@iterator"],typeof e=="function"?e:null)}var ee=Symbol.for("react.client.reference");function pe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ee?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ne:return"Fragment";case me:return"Profiler";case ce:return"StrictMode";case L:return"Suspense";case G:return"SuspenseList";case Y:return"Activity";case S:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case he:return"Portal";case Ee:return e.displayName||"Context";case Ie:return(e._context.displayName||"Context")+".Consumer";case O:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case te:return a=e.displayName||null,a!==null?a:pe(e.type)||"Memo";case ue:a=e._payload,e=e._init;try{return pe(e(a))}catch{}}return null}var ve=Array.isArray,de=d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe=c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,da={pending:!1,data:null,method:null,action:null},Ya=[],pa=-1;function sa(e){return{current:e}}function We(e){0>pa||(e.current=Ya[pa],Ya[pa]=null,pa--)}function Be(e,a){pa++,Ya[pa]=e.current,e.current=a}var aa=sa(null),wa=sa(null),$e=sa(null),Xe=sa(null);function Ua(e,a){switch(Be($e,a),Be(wa,e),Be(aa,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?Mh(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Mh(a),e=Ch(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}We(aa),Be(aa,e)}function Ne(){We(aa),We(wa),We($e)}function La(e){var a=e.memoizedState;a!==null&&(pi._currentValue=a.memoizedState,Be(Xe,e)),a=aa.current;var n=Ch(a,e.type);a!==n&&(Be(wa,e),Be(aa,n))}function Ke(e){wa.current===e&&(We(aa),We(wa)),Xe.current===e&&(We(Xe),pi._currentValue=da)}var ya,gn;function Sa(e){if(ya===void 0)try{throw Error()}catch(n){var a=n.stack.trim().match(/\n( *(at )?)/);ya=a&&a[1]||"",gn=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ya+e+gn}var k=!1;function W(e,a){if(!e||k)return"";k=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var t={DetermineComponentFrameRoot:function(){try{if(a){var P=function(){throw Error()};if(Object.defineProperty(P.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(P,[])}catch(oe){var N=oe}Reflect.construct(e,[],P)}else{try{P.call()}catch(oe){N=oe}P=!1;try{var M=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),P=!0,new e}finally{P&&(M!==void 0?Object.defineProperty(e.prototype,"props",M):delete e.prototype.props)}}}else{try{throw Error()}catch(oe){N=oe}(P=e())&&typeof P.catch=="function"&&P.catch(function(){})}}catch(oe){if(oe&&N&&typeof oe.stack=="string")return[oe.stack,N.stack]}return[null,null]}};t.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(t.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(t.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=t.DetermineComponentFrameRoot(),o=s[0],f=s[1];if(o&&f){var v=o.split(`
`),E=f.split(`
`);for(i=t=0;t<v.length&&!v[t].includes("DetermineComponentFrameRoot");)t++;for(;i<E.length&&!E[i].includes("DetermineComponentFrameRoot");)i++;if(t===v.length||i===E.length)for(t=v.length-1,i=E.length-1;1<=t&&0<=i&&v[t]!==E[i];)i--;for(;1<=t&&0<=i;t--,i--)if(v[t]!==E[i]){if(t!==1||i!==1)do if(t--,i--,0>i||v[t]!==E[i]){var C=`
`+v[t].replace(" at new "," at ");return e.displayName&&C.includes("<anonymous>")&&(C=C.replace("<anonymous>",e.displayName)),C}while(1<=t&&0<=i);break}}}finally{k=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Sa(n):""}function Ue(e,a){switch(e.tag){case 26:case 27:case 5:return Sa(e.type);case 16:return Sa("Lazy");case 13:return e.child!==a&&a!==null?Sa("Suspense Fallback"):Sa("Suspense");case 19:return Sa("SuspenseList");case 0:case 15:return W(e.type,!1);case 11:return W(e.type.render,!1);case 1:return W(e.type,!0);case 31:return Sa("Activity");case 30:return Sa("ViewTransition");default:return""}}function Re(e){try{var a="",n=null;do a+=Ue(e,n),n=e,e=e.return;while(e);return a}catch(t){return`
Error generating stack: `+t.message+`
`+t.stack}}var je=Object.prototype.hasOwnProperty,ua=r.unstable_scheduleCallback,$a=r.unstable_cancelCallback,ba=r.unstable_shouldYield,K=r.unstable_requestPaint,be=r.unstable_now,_e=r.unstable_getCurrentPriorityLevel,yn=r.unstable_ImmediatePriority,$t=r.unstable_UserBlockingPriority,Rn=r.unstable_NormalPriority,zs=r.unstable_LowPriority,Ri=r.unstable_IdlePriority,Ru=r.log,Ei=r.unstable_setDisableYieldValue,Kt=null,fa=null;function bn(e){if(typeof Ru=="function"&&Ei(e),fa&&typeof fa.setStrictMode=="function")try{fa.setStrictMode(Kt,e)}catch{}}var Ia=Math.clz32?Math.clz32:Eu,Oi=Math.log,Ls=Math.LN2;function Eu(e){return e>>>=0,e===0?32:31-(Oi(e)/Ls|0)|0}var un=256,Fa=262144,Xa=4194304;function vn(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Yt(e,a,n){var t=e.pendingLanes;if(t===0)return 0;var i=0,s=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var f=t&134217727;return f!==0?(t=f&~s,t!==0?i=vn(t):(o&=f,o!==0?i=vn(o):n||(n=f&~e,n!==0&&(i=vn(n))))):(f=t&~s,f!==0?i=vn(f):o!==0?i=vn(o):n||(n=t&~e,n!==0&&(i=vn(n)))),i===0?0:a!==0&&a!==i&&(a&s)===0&&(s=i&-i,n=a&-a,s>=n||s===32&&(n&4194048)!==0)?a:i}function Xt(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function Ii(e,a){(a&8)!==0&&(a|=a&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=a;0<n;){var t=31-Ia(n),i=1<<t;a|=e[t],n&=~i}return a}function Fs(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xa(){var e=Xa;return Xa<<=1,(Xa&62914560)===0&&(Xa=4194304),e}function pt(e){for(var a=[],n=0;31>n;n++)a.push(e);return a}function Zn(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Bs(e,a,n,t,i,s){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var f=e.entanglements,v=e.expirationTimes,E=e.hiddenUpdates;for(n=o&~n;0<n;){var C=31-Ia(n),P=1<<C;f[C]=0,v[C]=-1;var N=E[C];if(N!==null)for(E[C]=null,C=0;C<N.length;C++){var M=N[C];M!==null&&(M.lane&=-536870913)}n&=~P}t!==0&&gt(e,t,0),s!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=s&~(o&~a))}function gt(e,a,n){e.pendingLanes|=a,e.suspendedLanes&=~a;var t=31-Ia(a);e.entangledLanes|=a,e.entanglements[t]=e.entanglements[t]|1073741824|n&261930}function Qt(e,a){var n=e.entangledLanes|=a;for(e=e.entanglements;n;){var t=31-Ia(n),i=1<<t;i&a|e[t]&a&&(e[t]|=a),n&=~i}}function _i(e,a){var n=a&-a;return n=(n&42)!==0?1:Rl(n),(n&(e.suspendedLanes|a))!==0?0:n}function Rl(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function El(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ui(){var e=xe.p;return e!==0?e:(e=window.event,e===void 0?32:vp(e.type))}function De(e,a){var n=xe.p;try{return xe.p=e,a()}finally{xe.p=n}}var Da=Math.random().toString(36).slice(2),ma="__reactFiber$"+Da,Ge="__reactProps$"+Da,Ln="__reactContainer$"+Da,Zt="__reactEvents$"+Da,Ou="__reactListeners$"+Da,Iu="__reactHandles$"+Da,Gs="__reactResources$"+Da,Jt="__reactMarker$"+Da,Ol="__reactLoad$"+Da;function Il(e){delete e[ma],delete e[Ge],delete e[Ou],delete e[Iu]}function Jn(e){var a;if(a=e[ma])return a;for(var n=e.parentNode;n;){if(a=n[Ln]||n[ma]){if(n=a.alternate,a.child!==null||n!==null&&n.child!==null)for(e=Wh(e);e!==null;){if(n=e[ma])return n;e=Wh(e)}return a}e=n,n=e.parentNode}return null}function yt(e){if(e=e[ma]||e[Ln]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function Wt(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(u(33))}function bt(e){var a=e[Gs];return a||(a=e[Gs]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Na(e){e[Jt]=!0}function Hs(e){e[Ol]=void 0}var Ps=new Set,qs={};function Wn(e,a){vt(e,a),vt(e+"Capture",a)}function vt(e,a){for(qs[e]=a,e=0;e<a.length;e++)Ps.add(a[e])}var Di=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Vs={},$s={};function _u(e){return je.call($s,e)?!0:je.call(Vs,e)?!1:Di.test(e)?$s[e]=!0:(Vs[e]=!0,!1)}var Qe=!1;function Mi(){var e=Qe;return Qe=!1,e}function el(e,a,n){if(_u(a))if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var t=a.toLowerCase().slice(0,5);if(t!=="data-"&&t!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,n)}}function _l(e,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,n)}}function En(e,a,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(a,n,t)}}function Qa(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ks(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Uu(e,a,n){var t=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,s=t.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return i.call(this)},set:function(o){n=""+o,s.call(this,o)}}),Object.defineProperty(e,a,{enumerable:t.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Ci(e){if(!e._valueTracker){var a=Ks(e)?"checked":"value";e._valueTracker=Uu(e,a,""+e[a])}}function Ys(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var n=a.getValue(),t="";return e&&(t=Ks(e)?e.checked?"true":"false":e.value),e=t,e!==n?(a.setValue(e),!0):!1}var zi=/[\n"\\]/g;function Za(e){return e.replace(zi,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function Ul(e,a,n,t,i,s,o,f){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),a!=null?o==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+Qa(a)):e.value!==""+Qa(a)&&(e.value=""+Qa(a)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),a!=null?o==="number"&&e.value==a?Dl(e,Qa(e.value)):Dl(e,Qa(a)):n!=null?Dl(e,Qa(n)):t!=null&&e.removeAttribute("value"),i==null&&s!=null&&(e.defaultChecked=!!s),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+Qa(f):e.removeAttribute("name")}function Li(e,a,n,t,i,s,o,f){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),a!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||a!=null)){Ci(e);return}n=n!=null?""+Qa(n):"",a=a!=null?""+Qa(a):n,f||a===e.value||(e.value=a),e.defaultValue=a}t=t??i,t=typeof t!="function"&&typeof t!="symbol"&&!!t,e.checked=f?e.checked:!!t,e.defaultChecked=!!t,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),Ci(e)}function Dl(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function h(e,a,n,t){if(e=e.options,a){a={};for(var i=0;i<n.length;i++)a["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=a.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&t&&(e[n].defaultSelected=!0)}else{for(n=""+Qa(n),a=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,t&&(e[i].defaultSelected=!0);return}a!==null||e[i].disabled||(a=e[i])}a!==null&&(a.selected=!0)}}function $(e,a,n){if(a!=null&&(a=""+Qa(a),a!==e.value&&(e.value=a),n==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=n!=null?""+Qa(n):""}function ge(e,a,n,t){if(a==null){if(t!=null){if(n!=null)throw Error(u(92));if(ve(t)){if(1<t.length)throw Error(u(93));t=t[0]}n=t}n==null&&(n=""),a=n}n=Qa(a),e.defaultValue=n,t=e.textContent,t===n&&t!==""&&t!==null&&(e.value=t),Ci(e)}function fe(e,a){if(a){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=a;return}}e.textContent=a}var Ye=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function On(e,a,n){var t=a.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?t?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":t?e.setProperty(a,n):typeof n!="number"||n===0||Ye.has(a)?a==="float"?e.cssFloat=n:e[a]=(""+n).trim():e[a]=n+"px"}function Fn(e,a,n){if(a!=null&&typeof a!="object")throw Error(u(62));if(e=e.style,n!=null){for(var t in n)!n.hasOwnProperty(t)||a!=null&&a.hasOwnProperty(t)||(t.indexOf("--")===0?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="",Qe=!0);for(var i in a)t=a[i],a.hasOwnProperty(i)&&n[i]!==t&&(On(e,i,t),Qe=!0)}else for(var s in a)a.hasOwnProperty(s)&&On(e,s,a[s])}function Fi(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ug=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Dg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xs(e){return Dg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Bn(){}var Du=null;function Mu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ml=null,Cl=null;function Rd(e){var a=yt(e);if(a&&(e=a.stateNode)){var n=e[Ge]||null;e:switch(e=a.stateNode,a.type){case"input":if(Ul(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),a=n.name,n.type==="radio"&&a!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Za(""+a)+'"][type="radio"]'),a=0;a<n.length;a++){var t=n[a];if(t!==e&&t.form===e.form){var i=t[Ge]||null;if(!i)throw Error(u(90));Ul(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(a=0;a<n.length;a++)t=n[a],t.form===e.form&&Ys(t)}break e;case"textarea":$(e,n.value,n.defaultValue);break e;case"select":a=n.value,a!=null&&h(e,!!n.multiple,a,!1)}}}var Cu=!1;function Ed(e,a,n){if(Cu)return e(a,n);Cu=!0;try{var t=e(a);return t}finally{if(Cu=!1,(Ml!==null||Cl!==null)&&(Xr(),Ml&&(a=Ml,e=Cl,Cl=Ml=null,Rd(a),e)))for(a=0;a<e.length;a++)Rd(e[a])}}function Bi(e,a){var n=e.stateNode;if(n===null)return null;var t=n[Ge]||null;if(t===null)return null;n=t[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(t=!t.disabled)||(e=e.type,t=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!t;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,a,typeof n));return n}var et=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zu=!1;if(et)try{var Gi={};Object.defineProperty(Gi,"passive",{get:function(){zu=!0}}),window.addEventListener("test",Gi,Gi),window.removeEventListener("test",Gi,Gi)}catch{zu=!1}var kt=null,Lu=null,Qs=null;function Od(){if(Qs)return Qs;var e,a=Lu,n=a.length,t,i="value"in kt?kt.value:kt.textContent,s=i.length;for(e=0;e<n&&a[e]===i[e];e++);var o=n-e;for(t=1;t<=o&&a[n-t]===i[s-t];t++);return Qs=i.slice(e,1<t?1-t:void 0)}function Zs(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Js(){return!0}function Id(){return!1}function Ja(e){function a(n,t,i,s,o){this._reactName=n,this._targetInst=i,this.type=t,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(n=e[f],this[f]=n?n(s):s[f]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Js:Id,this.isPropagationStopped=Id,this}return se(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Js)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Js)},persist:function(){},isPersistent:Js}),a}var St={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ws=Ja(St),Hi=se({},St,{view:0,detail:0}),Mg=Ja(Hi),Fu,Bu,Pi,er=se({},Hi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Pi&&(Pi&&e.type==="mousemove"?(Fu=e.screenX-Pi.screenX,Bu=e.screenY-Pi.screenY):Bu=Fu=0,Pi=e),Fu)},movementY:function(e){return"movementY"in e?e.movementY:Bu}}),_d=Ja(er),Cg=se({},er,{dataTransfer:0}),zg=Ja(Cg),Lg=se({},Hi,{relatedTarget:0}),Gu=Ja(Lg),Fg=se({},St,{animationName:0,elapsedTime:0,pseudoElement:0}),Bg=Ja(Fg),Gg=se({},St,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Hg=Ja(Gg),Pg=se({},St,{data:0}),Ud=Ja(Pg),qg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$g={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kg(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=$g[e])?!!a[e]:!1}function Hu(){return Kg}var Yg=se({},Hi,{key:function(e){if(e.key){var a=qg[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Zs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Vg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hu,charCode:function(e){return e.type==="keypress"?Zs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Zs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Xg=Ja(Yg),Qg=se({},er,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Dd=Ja(Qg),Zg=se({},St,{submitter:0}),Jg=Ja(Zg),Wg=se({},Hi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hu}),ey=Ja(Wg),ay=se({},St,{propertyName:0,elapsedTime:0,pseudoElement:0}),ny=Ja(ay),ty=se({},er,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ly=Ja(ty),iy=se({},St,{newState:0,oldState:0,source:0}),sy=Ja(iy),ry=[9,13,27,32],Pu=et&&"CompositionEvent"in window,qi=null;et&&"documentMode"in document&&(qi=document.documentMode);var uy=et&&"TextEvent"in window&&!qi,Md=et&&(!Pu||qi&&8<qi&&11>=qi),Cd=" ",zd=!1;function Ld(e,a){switch(e){case"keyup":return ry.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var zl=!1;function oy(e,a){switch(e){case"compositionend":return Fd(a);case"keypress":return a.which!==32?null:(zd=!0,Cd);case"textInput":return e=a.data,e===Cd&&zd?null:e;default:return null}}function cy(e,a){if(zl)return e==="compositionend"||!Pu&&Ld(e,a)?(e=Od(),Qs=Lu=kt=null,zl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return Md&&a.locale!=="ko"?null:a.data;default:return null}}var dy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bd(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!dy[e.type]:a==="textarea"}function Gd(e,a,n,t){Ml?Cl?Cl.push(t):Cl=[t]:Ml=t,a=au(a,"onChange"),0<a.length&&(n=new Ws("onChange","change",null,n,t),e.push({event:n,listeners:a}))}var Vi=null,$i=null;function fy(e){Eh(e,0)}function ar(e){var a=Wt(e);if(Ys(a))return e}function Hd(e,a){if(e==="change")return a}var Pd=!1;if(et){var qu;if(et){var Vu="oninput"in document;if(!Vu){var qd=document.createElement("div");qd.setAttribute("oninput","return;"),Vu=typeof qd.oninput=="function"}qu=Vu}else qu=!1;Pd=qu&&(!document.documentMode||9<document.documentMode)}function Vd(){Vi&&(Vi.detachEvent("onpropertychange",$d),$i=Vi=null)}function $d(e){if(e.propertyName==="value"&&ar($i)){var a=[];Gd(a,$i,e,Mu(e)),Ed(fy,a)}}function my(e,a,n){e==="focusin"?(Vd(),Vi=a,$i=n,Vi.attachEvent("onpropertychange",$d)):e==="focusout"&&Vd()}function hy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ar($i)}function py(e,a){if(e==="click")return ar(a)}function gy(e,a){if(e==="input"||e==="change")return ar(a)}function yy(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var on=typeof Object.is=="function"?Object.is:yy;function Ki(e,a){if(on(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var n=Object.keys(e),t=Object.keys(a);if(n.length!==t.length)return!1;for(t=0;t<n.length;t++){var i=n[t];if(!je.call(a,i)||!on(e[i],a[i]))return!1}return!0}function $u(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Kd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yd(e,a){var n=Kd(e);e=0;for(var t;n;){if(n.nodeType===3){if(t=e+n.textContent.length,e<=a&&t>=a)return{node:n,offset:a-e};e=t}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Kd(n)}}function Xd(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Xd(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Qd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=$u(e.document);a instanceof e.HTMLIFrameElement;){try{var n=typeof a.contentWindow.location.href=="string"}catch{n=!1}if(n)e=a.contentWindow;else break;a=$u(e.document)}return a}function Ku(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var by=et&&"documentMode"in document&&11>=document.documentMode,Ll=null,Yu=null,Yi=null,Xu=!1;function Zd(e,a,n){var t=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Xu||Ll==null||Ll!==$u(t)||(t=Ll,"selectionStart"in t&&Ku(t)?t={start:t.selectionStart,end:t.selectionEnd}:(t=(t.ownerDocument&&t.ownerDocument.defaultView||window).getSelection(),t={anchorNode:t.anchorNode,anchorOffset:t.anchorOffset,focusNode:t.focusNode,focusOffset:t.focusOffset}),Yi&&Ki(Yi,t)||(Yi=t,t=au(Yu,"onSelect"),0<t.length&&(a=new Ws("onSelect","select",null,a,n),e.push({event:a,listeners:t}),a.target=Ll)))}function al(e,a){var n={};return n[e.toLowerCase()]=a.toLowerCase(),n["Webkit"+e]="webkit"+a,n["Moz"+e]="moz"+a,n}var Fl={animationend:al("Animation","AnimationEnd"),animationiteration:al("Animation","AnimationIteration"),animationstart:al("Animation","AnimationStart"),transitionrun:al("Transition","TransitionRun"),transitionstart:al("Transition","TransitionStart"),transitioncancel:al("Transition","TransitionCancel"),transitionend:al("Transition","TransitionEnd")},Qu={},Jd={};et&&(Jd=document.createElement("div").style,"AnimationEvent"in window||(delete Fl.animationend.animation,delete Fl.animationiteration.animation,delete Fl.animationstart.animation),"TransitionEvent"in window||delete Fl.transitionend.transition);function nl(e){if(Qu[e])return Qu[e];if(!Fl[e])return e;var a=Fl[e],n;for(n in a)if(a.hasOwnProperty(n)&&n in Jd)return Qu[e]=a[n];return e}var Wd=nl("animationend"),ef=nl("animationiteration"),af=nl("animationstart"),vy=nl("transitionrun"),ky=nl("transitionstart"),Sy=nl("transitioncancel"),nf=nl("transitionend"),tf=new Map,Zu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Zu.push("scrollEnd");function In(e,a){tf.set(e,a),Wn(a,[e])}var xy=0;function at(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Mn.identifierPrefix;var n=xy++;return e="_"+e+"t_"+n.toString(32)+"_",a.autoName=e}function lf(e){if(e==null||typeof e=="string")return e;var a=null,n=ii;if(n!==null)for(var t=0;t<n.length;t++){var i=e[n[t]];if(i!=null){if(i==="none")return"none";a=a==null?i:a+(" "+i)}}return a??e.default}function nt(e,a){return e=lf(e),a=lf(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var nr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},kn=[],Bl=0,Ju=0;function tr(){for(var e=Bl,a=Ju=Bl=0;a<e;){var n=kn[a];kn[a++]=null;var t=kn[a];kn[a++]=null;var i=kn[a];kn[a++]=null;var s=kn[a];if(kn[a++]=null,t!==null&&i!==null){var o=t.pending;o===null?i.next=i:(i.next=o.next,o.next=i),t.pending=i}s!==0&&sf(n,i,s)}}function lr(e,a,n,t){kn[Bl++]=e,kn[Bl++]=a,kn[Bl++]=n,kn[Bl++]=t,Ju|=t,e.lanes|=t,e=e.alternate,e!==null&&(e.lanes|=t)}function Wu(e,a,n,t){return lr(e,a,n,t),ir(e)}function tl(e,a){return lr(e,null,null,a),ir(e)}function sf(e,a,n){e.lanes|=n;var t=e.alternate;t!==null&&(t.lanes|=n);for(var i=!1,s=e.return;s!==null;)s.childLanes|=n,t=s.alternate,t!==null&&(t.childLanes|=n),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(i=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,i&&a!==null&&(i=31-Ia(n),e=s.hiddenUpdates,t=e[i],t===null?e[i]=[a]:t.push(a),a.lane=n|536870912),s):null}function ir(e){if(50<gs)throw gs=0,Yr=null,Error(u(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var Gl={};function Ay(e,a,n,t){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=t,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nn(e,a,n,t){return new Ay(e,a,n,t)}function eo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function tt(e,a){var n=e.alternate;return n===null?(n=nn(e.tag,a,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=a,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,a=e.dependencies,n.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function rf(e,a){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,a=n.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function sr(e,a,n,t,i,s){var o=0;if(t=e,typeof t=="function")eo(t)&&(o=1);else if(typeof t=="string")o=Zb(e,n,aa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(t){case Y:return e=nn(31,n,a,i),e.elementType=Y,e.lanes=s,e;case ne:return ll(n.children,i,s,a);case ce:o=8,i|=24;break;case me:return e=nn(12,n,a,i|2),e.elementType=me,e.lanes=s,e;case L:return e=nn(13,n,a,i),e.elementType=L,e.lanes=s,e;case G:return e=nn(19,n,a,i),e.elementType=G,e.lanes=s,e;case B:case S:return e=i|32,e=nn(30,n,a,e),e.elementType=S,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ee:o=10;break e;case Ie:o=9;break e;case O:o=11;break e;case te:o=14;break e;case ue:o=16,t=null;break e}o=29,n=Error(u(130,e===null?"null":typeof e,"")),t=null}return a=nn(o,n,a,i),a.elementType=e,a.type=t,a.lanes=s,a}function ll(e,a,n,t){return e=nn(7,e,t,a),e.lanes=n,e}function ao(e,a,n){return e=nn(6,e,null,a),e.lanes=n,e}function uf(e){var a=nn(18,null,null,0);return a.stateNode=e,a}function no(e,a,n){return a=nn(4,e.children!==null?e.children:[],e.key,a),a.lanes=n,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var of=new WeakMap;function Sn(e,a){if(typeof e=="object"&&e!==null){var n=of.get(e);return n!==void 0?n:(a={value:e,source:a,stack:Re(a)},of.set(e,a),a)}return{value:e,source:a,stack:Re(a)}}var Hl=[],Pl=0,rr=null,Xi=0,xn=[],An=0,xt=null,Gn=1,Hn="";function lt(e,a){Hl[Pl++]=Xi,Hl[Pl++]=rr,rr=e,Xi=a}function cf(e,a,n){xn[An++]=Gn,xn[An++]=Hn,xn[An++]=xt,xt=e;var t=Gn;e=Hn;var i=32-Ia(t)-1;t&=~(1<<i),n+=1;var s=32-Ia(a)+i;if(30<s){var o=i-i%5;s=(t&(1<<o)-1).toString(32),t>>=o,i-=o,Gn=1<<32-Ia(a)+i|n<<i|t,Hn=s+e}else Gn=1<<s|n<<i|t,Hn=e}function ur(e){e.return!==null&&(lt(e,1),cf(e,1,0))}function to(e){for(;e===rr;)rr=Hl[--Pl],Hl[Pl]=null,Xi=Hl[--Pl],Hl[Pl]=null;for(;e===xt;)xt=xn[--An],xn[An]=null,Hn=xn[--An],xn[An]=null,Gn=xn[--An],xn[An]=null}function df(e,a){xn[An++]=Gn,xn[An++]=Hn,xn[An++]=xt,Gn=a.id,Hn=a.overflow,xt=e}var Ma=null,oa=null,Fe=!1,At=null,jn=!1,lo=Error(u(519));function jt(e){var a=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Qi(Sn(a,e)),lo}function ff(e){var a=e.stateNode,n=e.type,t=e.memoizedProps;switch(a[ma]=e,a[Ge]=t,n){case"dialog":Pe("cancel",a),Pe("close",a);break;case"iframe":case"object":case"embed":Pe("load",a);break;case"video":case"audio":for(n=0;n<bs.length;n++)Pe(bs[n],a);break;case"source":Pe("error",a);break;case"img":case"image":case"link":Pe("error",a),Pe("load",a);break;case"details":Pe("toggle",a);break;case"input":Pe("invalid",a),Li(a,t.value,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name,!0);break;case"select":Pe("invalid",a);break;case"textarea":Pe("invalid",a),ge(a,t.value,t.defaultValue,t.children)}n=t.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||a.textContent===""+n||t.suppressHydrationWarning===!0||Uh(a.textContent,n)?(t.popover!=null&&(Pe("beforetoggle",a),Pe("toggle",a)),t.onScroll!=null&&Pe("scroll",a),t.onScrollEnd!=null&&Pe("scrollend",a),t.onClick!=null&&(a.onclick=Bn),a=!0):a=!1,a||jt(e,!0)}function or(e){for(Ma=e.return;Ma;)switch(Ma.tag){case 5:case 31:case 13:jn=!1;return;case 27:case 3:jn=!0;return;default:Ma=Ma.return}}function ql(e){if(e!==Ma)return!1;if(!Fe)return or(e),Fe=!0,!1;var a=e.tag,n;if((n=a!==3&&a!==27)&&((n=a===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Mc(e.type,e.memoizedProps)),n=!n),n&&oa&&jt(e),or(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));oa=Jh(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));oa=Jh(e)}else a===27?(a=oa,Bt(e.type)?(e=qc,qc=null,oa=e):oa=a):oa=Ma?Nn(e.stateNode.nextSibling):null;return!0}function il(){oa=Ma=null,Fe=!1}function io(){var e=At;return e!==null&&(sn===null?sn=e:sn.push.apply(sn,e),At=null),e}function Qi(e){At===null?At=[e]:At.push(e)}var so=sa(null),sl=null,it=null;function wt(e,a,n){Be(so,a._currentValue),a._currentValue=n}function st(e){e._currentValue=so.current,We(so)}function cr(e,a,n){for(;e!==null;){var t=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,t!==null&&(t.childLanes|=a)):t!==null&&(t.childLanes&a)!==a&&(t.childLanes|=a),e===n)break;e=e.return}}function ro(e,a,n,t){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var s=i.dependencies;if(s!==null){var o=i.child;s=s.firstContext;e:for(;s!==null;){var f=s;s=i;for(var v=0;v<a.length;v++)if(f.context===a[v]){s.lanes|=n,f=s.alternate,f!==null&&(f.lanes|=n),cr(s.return,n,e),t||(o=null);break e}s=f.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(u(341));o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),cr(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),cr(i.return,n,e),o=i.child,o=o!==null?o.sibling:null):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function rl(e,a,n,t){e=null;for(var i=a,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(u(387));if(o=o.memoizedProps,o!==null){var f=i.type;on(i.pendingProps.value,o.value)||(e!==null?e.push(f):e=[f])}}else if(i===Xe.current){if(o=i.alternate,o===null)throw Error(u(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(pi):e=[pi])}i=i.return}return e!==null&&ro(a,e,n,t),a.flags|=262144,e!==null}function dr(e){for(e=e.firstContext;e!==null;){if(!on(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ul(e){sl=e,it=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ba(e){return mf(sl,e)}function fr(e,a){return sl===null&&ul(e),mf(e,a)}function mf(e,a){var n=a._currentValue;if(a={context:a,memoizedValue:n,next:null},it===null){if(e===null)throw Error(u(308));it=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else it=it.next=a;return n}var jy=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(n,t){e.push(t)}};this.abort=function(){a.aborted=!0,e.forEach(function(n){return n()})}},wy=r.unstable_scheduleCallback,Ny=r.unstable_NormalPriority,Ta={$$typeof:Ee,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function uo(){return{controller:new jy,data:new Map,refCount:0}}function Zi(e){e.refCount--,e.refCount===0&&wy(Ny,function(){e.controller.abort()})}function hf(e,a){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<a.length;e++){var t=a[e];n.indexOf(t)===-1&&n.push(t)}}}var Ji=null;function Ty(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var Wi=null,oo=0,ol=0,Vl=null;function Ry(e,a){if(Wi===null){var n=Wi=[];oo=0,ol=Nc(),Vl={status:"pending",value:void 0,then:function(t){n.push(t)}}}return oo++,a.then(pf,pf),a}function pf(){if(--oo===0&&(Ji=null,Wi!==null)){Vl!==null&&(Vl.status="fulfilled");var e=Wi;Wi=null,ol=0,Vl=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function Ey(e,a){var n=[],t={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){t.status="fulfilled",t.value=a;for(var i=0;i<n.length;i++)(0,n[i])(a)},function(i){for(t.status="rejected",t.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),t}var gf=de.S;de.S=function(e,a){if(uh=be(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&Ry(e,a),Ji!==null)for(var n=oi;n!==null;)hf(n,Ji),n=n.next;if(n=e.types,n!==null){for(var t=oi;t!==null;)hf(t,n),t=t.next;if(ol!==0){t=Ji,t===null&&(t=Ji=[]);for(var i=0;i<n.length;i++){var s=n[i];t.indexOf(s)===-1&&t.push(s)}}}gf!==null&&gf(e,a)};var cl=sa(null);function co(){var e=cl.current;return e!==null?e:ra.pooledCache}function mr(e,a){a===null?Be(cl,cl.current):Be(cl,a.pool)}function yf(){var e=co();return e===null?null:{parent:Ta._currentValue,pool:e}}var $l=Error(u(460)),fo=Error(u(474)),hr=Error(u(542)),pr={then:function(){}};function bf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function vf(e,a,n){switch(n=e[n],n===void 0?e.push(a):n!==a&&(a.then(Bn,Bn),a=n),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Sf(e),e===void 0&&!("reason"in a)?Error(u(600)):e;default:if(typeof a.status=="string")a.then(Bn,Bn);else{if(e=ra,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=a,e.status="pending",e.then(function(t){if(a.status==="pending"){var i=a;i.status="fulfilled",i.value=t}},function(t){if(a.status==="pending"){var i=a;i.status="rejected",i.reason=t}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Sf(e),e}throw fl=a,$l}}function dl(e){try{var a=e._init;return a(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(fl=n,$l):n}}var fl=null;function kf(){if(fl===null)throw Error(u(459));var e=fl;return fl=null,e}function Sf(e){if(e===$l||e===hr)throw Error(u(483))}var Kl=null,es=0;function gr(e){var a=es;return es+=1,Kl===null&&(Kl=[]),vf(Kl,e,a)}function Nt(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function yr(e,a){throw a.$$typeof===Se?Error(u(525)):(e=Object.prototype.toString.call(a),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function xf(e){function a(R,A){if(e){var U=R.deletions;U===null?(R.deletions=[A],R.flags|=16):U.push(A)}}function n(R,A){if(!e)return null;for(;A!==null;)a(R,A),A=A.sibling;return null}function t(R){for(var A=new Map;R!==null;)R.key===null?A.set(R.index,R):A.set(R.key,R),R=R.sibling;return A}function i(R,A){return R=tt(R,A),R.index=0,R.sibling=null,R}function s(R,A,U){return R.index=U,e?(U=R.alternate,U!==null?(U=U.index,U<A?(R.flags|=2,A):U):(R.flags|=134217730,A)):(R.flags|=1048576,A)}function o(R){return e&&R.alternate===null&&(R.flags|=134217730),R}function f(R,A,U,H){return A===null||A.tag!==6?(A=ao(U,R.mode,H),A.return=R,A):(A=i(A,U),A.return=R,A)}function v(R,A,U,H){var ye=U.type;return ye===ne?(R=C(R,A,U.props.children,H,U.key),Nt(R,U),R):A!==null&&(A.elementType===ye||typeof ye=="object"&&ye!==null&&ye.$$typeof===ue&&dl(ye)===A.type)?(A=i(A,U.props),Nt(A,U),A.return=R,A):(A=sr(U.type,U.key,U.props,null,R.mode,H),Nt(A,U),A.return=R,A)}function E(R,A,U,H){return A===null||A.tag!==4||A.stateNode.containerInfo!==U.containerInfo||A.stateNode.implementation!==U.implementation?(A=no(U,R.mode,H),A.return=R,A):(A=i(A,U.children||[]),A.return=R,A)}function C(R,A,U,H,ye){return A===null||A.tag!==7?(A=ll(U,R.mode,H,ye),A.return=R,A):(A=i(A,U),A.return=R,A)}function P(R,A,U){if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return A=ao(""+A,R.mode,U),A.return=R,A;if(typeof A=="object"&&A!==null){switch(A.$$typeof){case z:return U=sr(A.type,A.key,A.props,null,R.mode,U),Nt(U,A),U.return=R,U;case he:return A=no(A,R.mode,U),A.return=R,A;case ue:return A=dl(A),P(R,A,U)}if(ve(A)||_(A))return A=ll(A,R.mode,U,null),A.return=R,A;if(typeof A.then=="function")return P(R,gr(A),U);if(A.$$typeof===Ee)return P(R,fr(R,A),U);yr(R,A)}return null}function N(R,A,U,H){var ye=A!==null?A.key:null;if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return ye!==null?null:f(R,A,""+U,H);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case z:return U.key===ye?v(R,A,U,H):null;case he:return U.key===ye?E(R,A,U,H):null;case ue:return U=dl(U),N(R,A,U,H)}if(ve(U)||_(U))return ye!==null?null:C(R,A,U,H,null);if(typeof U.then=="function")return N(R,A,gr(U),H);if(U.$$typeof===Ee)return N(R,A,fr(R,U),H);yr(R,U)}return null}function M(R,A,U,H,ye){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return R=R.get(U)||null,f(A,R,""+H,ye);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case z:return R=R.get(H.key===null?U:H.key)||null,v(A,R,H,ye);case he:return R=R.get(H.key===null?U:H.key)||null,E(A,R,H,ye);case ue:return H=dl(H),M(R,A,U,H,ye)}if(ve(H)||_(H))return R=R.get(U)||null,C(A,R,H,ye,null);if(typeof H.then=="function")return M(R,A,U,gr(H),ye);if(H.$$typeof===Ee)return M(R,A,U,fr(A,H),ye);yr(A,H)}return null}function oe(R,A,U,H){for(var ye=null,Ve=null,Ae=A,Oe=A=0,Oa=null;Ae!==null&&Oe<U.length;Oe++){Ae.index>Oe?(Oa=Ae,Ae=null):Oa=Ae.sibling;var Ze=N(R,Ae,U[Oe],H);if(Ze===null){Ae===null&&(Ae=Oa);break}e&&Ae&&Ze.alternate===null&&a(R,Ae),A=s(Ze,A,Oe),Ve===null?ye=Ze:Ve.sibling=Ze,Ve=Ze,Ae=Oa}if(Oe===U.length)return n(R,Ae),Fe&&lt(R,Oe),ye;if(Ae===null){for(;Oe<U.length;Oe++)Ae=P(R,U[Oe],H),Ae!==null&&(A=s(Ae,A,Oe),Ve===null?ye=Ae:Ve.sibling=Ae,Ve=Ae);return Fe&&lt(R,Oe),ye}for(Ae=t(Ae);Oe<U.length;Oe++)Oa=M(Ae,R,Oe,U[Oe],H),Oa!==null&&(e&&(Ze=Oa.alternate,Ze!==null&&Ae.delete(Ze.key===null?Oe:Ze.key)),A=s(Oa,A,Oe),Ve===null?ye=Oa:Ve.sibling=Oa,Ve=Oa);return e&&Ae.forEach(function(Vt){return a(R,Vt)}),Fe&&lt(R,Oe),ye}function ke(R,A,U,H){if(U==null)throw Error(u(151));for(var ye=null,Ve=null,Ae=A,Oe=A=0,Oa=null,Ze=U.next();Ae!==null&&!Ze.done;Oe++,Ze=U.next()){Ae.index>Oe?(Oa=Ae,Ae=null):Oa=Ae.sibling;var Vt=N(R,Ae,Ze.value,H);if(Vt===null){Ae===null&&(Ae=Oa);break}e&&Ae&&Vt.alternate===null&&a(R,Ae),A=s(Vt,A,Oe),Ve===null?ye=Vt:Ve.sibling=Vt,Ve=Vt,Ae=Oa}if(Ze.done)return n(R,Ae),Fe&&lt(R,Oe),ye;if(Ae===null){for(;!Ze.done;Oe++,Ze=U.next())Ze=P(R,Ze.value,H),Ze!==null&&(A=s(Ze,A,Oe),Ve===null?ye=Ze:Ve.sibling=Ze,Ve=Ze);return Fe&&lt(R,Oe),ye}for(Ae=t(Ae);!Ze.done;Oe++,Ze=U.next())Ze=M(Ae,R,Oe,Ze.value,H),Ze!==null&&(e&&(Oa=Ze.alternate,Oa!==null&&Ae.delete(Oa.key===null?Oe:Oa.key)),A=s(Ze,A,Oe),Ve===null?ye=Ze:Ve.sibling=Ze,Ve=Ze);return e&&Ae.forEach(function(ov){return a(R,ov)}),Fe&&lt(R,Oe),ye}function ze(R,A,U,H){if(typeof U=="object"&&U!==null&&U.type===ne&&U.key===null&&U.props.ref===void 0&&(U=U.props.children),typeof U=="object"&&U!==null){switch(U.$$typeof){case z:e:{for(var ye=U.key;A!==null;){if(A.key===ye){if(ye=U.type,ye===ne){if(A.tag===7){n(R,A.sibling),H=i(A,U.props.children),Nt(H,U),H.return=R,R=H;break e}}else if(A.elementType===ye||typeof ye=="object"&&ye!==null&&ye.$$typeof===ue&&dl(ye)===A.type){n(R,A.sibling),H=i(A,U.props),Nt(H,U),H.return=R,R=H;break e}n(R,A);break}else a(R,A);A=A.sibling}U.type===ne?(H=ll(U.props.children,R.mode,H,U.key),Nt(H,U),H.return=R,R=H):(H=sr(U.type,U.key,U.props,null,R.mode,H),Nt(H,U),H.return=R,R=H)}return o(R);case he:e:{for(ye=U.key;A!==null;){if(A.key===ye)if(A.tag===4&&A.stateNode.containerInfo===U.containerInfo&&A.stateNode.implementation===U.implementation){n(R,A.sibling),H=i(A,U.children||[]),H.return=R,R=H;break e}else{n(R,A);break}else a(R,A);A=A.sibling}H=no(U,R.mode,H),H.return=R,R=H}return o(R);case ue:return U=dl(U),ze(R,A,U,H)}if(ve(U))return oe(R,A,U,H);if(_(U)){if(ye=_(U),typeof ye!="function")throw Error(u(150));return U=ye.call(U),ke(R,A,U,H)}if(typeof U.then=="function")return ze(R,A,gr(U),H);if(U.$$typeof===Ee)return ze(R,A,fr(R,U),H);yr(R,U)}return typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint"?(U=""+U,A!==null&&A.tag===6?(n(R,A.sibling),H=i(A,U),H.return=R,R=H):(n(R,A),H=ao(U,R.mode,H),H.return=R,R=H),o(R)):n(R,A)}return function(R,A,U,H){try{es=0;var ye=ze(R,A,U,H);return Kl=null,ye}catch(Ae){if(Ae===$l||Ae===hr)throw Ae;var Ve=nn(29,Ae,null,R.mode);return Ve.lanes=H,Ve.return=R,Ve}finally{}}}var ml=xf(!0),Af=xf(!1),Tt=!1;function mo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ho(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Rt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Et(e,a,n){var t=e.updateQueue;if(t===null)return null;if(t=t.shared,(Je&2)!==0){var i=t.pending;return i===null?a.next=a:(a.next=i.next,i.next=a),t.pending=a,a=ir(e),sf(e,null,n),a}return lr(e,t,a,n),ir(e)}function as(e,a,n){if(a=a.updateQueue,a!==null&&(a=a.shared,(n&4194048)!==0)){var t=a.lanes;t&=e.pendingLanes,n|=t,a.lanes=n,Qt(e,n)}}function po(e,a){var n=e.updateQueue,t=e.alternate;if(t!==null&&(t=t.updateQueue,n===t)){var i=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?i=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?i=s=a:s=s.next=a}else i=s=a;n={baseState:t.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:t.shared,callbacks:t.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=a:e.next=a,n.lastBaseUpdate=a}var go=!1;function ns(){if(go){var e=Vl;if(e!==null)throw e}}function ts(e,a,n,t){go=!1;var i=e.updateQueue;Tt=!1;var s=i.firstBaseUpdate,o=i.lastBaseUpdate,f=i.shared.pending;if(f!==null){i.shared.pending=null;var v=f,E=v.next;v.next=null,o===null?s=E:o.next=E,o=v;var C=e.alternate;C!==null&&(C=C.updateQueue,f=C.lastBaseUpdate,f!==o&&(f===null?C.firstBaseUpdate=E:f.next=E,C.lastBaseUpdate=v))}if(s!==null){var P=i.baseState;o=0,C=E=v=null,f=s;do{var N=f.lane&-536870913,M=N!==f.lane;if(M?(qe&N)===N:(t&N)===N){N!==0&&N===ol&&(go=!0),C!==null&&(C=C.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var oe=e,ke=f;N=a;var ze=n;switch(ke.tag){case 1:if(oe=ke.payload,typeof oe=="function"){P=oe.call(ze,P,N);break e}P=oe;break e;case 3:oe.flags=oe.flags&-65537|128;case 0:if(oe=ke.payload,N=typeof oe=="function"?oe.call(ze,P,N):oe,N==null)break e;P=se({},P,N);break e;case 2:Tt=!0}}N=f.callback,N!==null&&(e.flags|=64,M&&(e.flags|=8192),M=i.callbacks,M===null?i.callbacks=[N]:M.push(N))}else M={lane:N,tag:f.tag,payload:f.payload,callback:f.callback,next:null},C===null?(E=C=M,v=P):C=C.next=M,o|=N;if(f=f.next,f===null){if(f=i.shared.pending,f===null)break;M=f,f=M.next,M.next=null,i.lastBaseUpdate=M,i.shared.pending=null}}while(!0);C===null&&(v=P),i.baseState=v,i.firstBaseUpdate=E,i.lastBaseUpdate=C,s===null&&(i.shared.lanes=0),Ct|=o,e.lanes=o,e.memoizedState=P}}function jf(e,a){if(typeof e!="function")throw Error(u(191,e));e.call(a)}function wf(e,a){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)jf(n[e],a)}var Ot=sa(null),br=sa(0);function Nf(e,a){e=dt,Be(br,e),Be(Ot,a),dt=e|a.baseLanes}function yo(){Be(br,dt),Be(Ot,Ot.current)}function bo(){dt=br.current,We(Ot),We(br)}var Ga=sa(null),Ka=null;function It(e){var a=e.alternate;Be(Ha,Ha.current&1),Be(Ga,e),Ka===null&&(a===null||Ot.current!==null||a.memoizedState!==null)&&(Ka=e)}function vo(e){Be(Ha,Ha.current),Be(Ga,e),Ka===null&&(Ka=e)}function Tf(e){e.tag===22?(Be(Ha,Ha.current),Be(Ga,e),Ka===null&&(Ka=e)):_t()}function _t(){Be(Ha,Ha.current),Be(Ga,Ga.current)}function cn(e){We(Ga),Ka===e&&(Ka=null),We(Ha)}var Ha=sa(0);function ls(e,a){Be(Ga,Ga.current),Be(Ha,a)}function ko(e){We(Ha),We(Ga),Ka===e&&(Ka=null)}function vr(e){for(var a=e;a!==null;){if(a.tag===13){var n=a.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Hc(n)||Pc(n)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var rt=0,Ce=null,ia=null,Ra=null,kr=!1,Yl=!1,hl=!1,Sr=0,is=0,Xl=null,Oy=0;function va(){throw Error(u(321))}function So(e,a){if(a===null)return!1;for(var n=0;n<a.length&&n<e.length;n++)if(!on(e[n],a[n]))return!1;return!0}function xo(e,a,n,t,i,s){return rt=s,Ce=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,de.H=e===null||e.memoizedState===null?cm:dm,hl=!1,s=n(t,i),hl=!1,Yl&&(s=Ef(a,n,t,i)),Rf(e),s}function Rf(e){de.H=Rr;var a=ia!==null&&ia.next!==null;if(rt=0,Ra=ia=Ce=null,kr=!1,is=0,Xl=null,a)throw Error(u(300));e===null||Ea||(e=e.dependencies,e!==null&&dr(e)&&(Ea=!0))}function Ef(e,a,n,t){Ce=e;var i=0;do{if(Yl&&(Xl=null),is=0,Yl=!1,25<=i)throw Error(u(301));if(i+=1,Ra=ia=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}de.H=Ly,s=a(n,t)}while(Yl);return s}function Iy(){var e=de.H,a=e.useState()[0];return a=typeof a.then=="function"?ss(a):a,e=e.useState()[0],(ia!==null?ia.memoizedState:null)!==e&&(Ce.flags|=1024),a}function Ao(){var e=Sr!==0;return Sr=0,e}function jo(e,a,n){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~n}function wo(e){if(kr){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}kr=!1}rt=0,Ra=ia=Ce=null,Yl=!1,is=Sr=0,Xl=null}function Wa(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ra===null?Ce.memoizedState=Ra=e:Ra=Ra.next=e,Ra}function Aa(){if(ia===null){var e=Ce.alternate;e=e!==null?e.memoizedState:null}else e=ia.next;var a=Ra===null?Ce.memoizedState:Ra.next;if(a!==null)Ra=a,ia=e;else{if(e===null)throw Ce.alternate===null?Error(u(467)):Error(u(310));ia=e,e={memoizedState:ia.memoizedState,baseState:ia.baseState,baseQueue:ia.baseQueue,queue:ia.queue,next:null},Ra===null?Ce.memoizedState=Ra=e:Ra=Ra.next=e}return Ra}function xr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ss(e){var a=is;return is+=1,Xl===null&&(Xl=[]),e=vf(Xl,e,a),a=Ce,(Ra===null?a.memoizedState:Ra.next)===null&&(a=a.alternate,de.H=a===null||a.memoizedState===null?cm:dm),e}function Ar(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ss(e);if(e.$$typeof===V)return;if(e.$$typeof===Ee)return Ba(e)}throw Error(u(438,String(e)))}function No(e){var a=null,n=Ce.updateQueue;if(n!==null&&(a=n.memoCache),a==null){var t=Ce.alternate;t!==null&&(t=t.updateQueue,t!==null&&(t=t.memoCache,t!=null&&(a={data:t.data.map(function(i){return i.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),n===null&&(n=xr(),Ce.updateQueue=n),n.memoCache=a,n=a.data[a.index],n===void 0)for(n=a.data[a.index]=Array(e),t=0;t<e;t++)n[t]=we;return a.index++,n}function ut(e,a){return typeof a=="function"?a(e):a}function jr(e){var a=Aa();return To(a,ia,e)}function To(e,a,n){var t=e.queue;if(t===null)throw Error(u(311));t.lastRenderedReducer=n;var i=e.baseQueue,s=t.pending;if(s!==null){if(i!==null){var o=i.next;i.next=s.next,s.next=o}a.baseQueue=i=s,t.pending=null}if(s=e.baseState,i===null)e.memoizedState=s;else{a=i.next;var f=o=null,v=null,E=a,C=!1;do{var P=E.lane&-536870913;if(P!==E.lane?(qe&P)===P:(rt&P)===P){var N=E.revertLane;if(N===0)v!==null&&(v=v.next={lane:0,revertLane:0,gesture:null,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null}),P===ol&&(C=!0);else if((rt&N)===N){E=E.next,N===ol&&(C=!0);continue}else P={lane:0,revertLane:E.revertLane,gesture:null,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null},v===null?(f=v=P,o=s):v=v.next=P,Ce.lanes|=N,Ct|=N;P=E.action,hl&&n(s,P),s=E.hasEagerState?E.eagerState:n(s,P)}else N={lane:P,revertLane:E.revertLane,gesture:E.gesture,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null},v===null?(f=v=N,o=s):v=v.next=N,Ce.lanes|=P,Ct|=P;E=E.next}while(E!==null&&E!==a);if(v===null?o=s:v.next=f,!on(s,e.memoizedState)&&(Ea=!0,C&&(n=Vl,n!==null)))throw n;e.memoizedState=s,e.baseState=o,e.baseQueue=v,t.lastRenderedState=s}return i===null&&(t.lanes=0),[e.memoizedState,t.dispatch]}function Ro(e){var a=Aa(),n=a.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var t=n.dispatch,i=n.pending,s=a.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do s=e(s,o.action),o=o.next;while(o!==i);on(s,a.memoizedState)||(Ea=!0),a.memoizedState=s,a.baseQueue===null&&(a.baseState=s),n.lastRenderedState=s}return[s,t]}function Of(e,a,n){var t=Ce,i=Aa(),s=Fe;if(s){if(n===void 0)throw Error(u(407));n=n()}else n=a();var o=!on((ia||i).memoizedState,n);if(o&&(i.memoizedState=n,Ea=!0),i=i.queue,Io(Uf.bind(null,t,i,e),[e]),e=i.getSnapshot!==a||o||Ra!==null&&(Ra.memoizedState.tag&1)!==0,Ql(e?9:8,{destroy:void 0},_f.bind(null,t,i,n,a),null),e){if(t.flags|=2048,ra===null)throw Error(u(349));s||(rt&127)!==0||If(t,a,n)}return n}function If(e,a,n){e.flags|=16384,e={getSnapshot:a,value:n},a=Ce.updateQueue,a===null?(a=xr(),Ce.updateQueue=a,a.stores=[e]):(n=a.stores,n===null?a.stores=[e]:n.push(e))}function _f(e,a,n,t){a.value=n,a.getSnapshot=t,Df(a)&&Mf(e)}function Uf(e,a,n){return n(function(){Df(a)&&Mf(e)})}function Df(e){var a=e.getSnapshot;e=e.value;try{var n=a();return!on(e,n)}catch{return!0}}function Mf(e){var a=tl(e,2);a!==null&&rn(a,e,2)}function Eo(e){var a=Wa();if(typeof e=="function"){var n=e;if(e=n(),hl){bn(!0);try{n()}finally{bn(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ut,lastRenderedState:e},a}function Cf(e,a,n,t){return e.baseState=n,To(e,ia,typeof t=="function"?t:ut)}function _y(e,a,n,t,i){if(Tr(e))throw Error(u(485));if(e=a.action,e!==null){var s={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){s.listeners.push(o)}};de.T!==null?n(!0):s.isTransition=!1,t(s),n=a.pending,n===null?(s.next=a.pending=s,zf(a,s)):(s.next=n.next,a.pending=n.next=s)}}function zf(e,a){var n=a.action,t=a.payload,i=e.state;if(a.isTransition){var s=de.T,o={};o.types=s!==null?s.types:null,de.T=o;try{var f=n(i,t),v=de.S;v!==null&&v(o,f),Lf(e,a,f)}catch(E){Oo(e,a,E)}finally{s!==null&&o.types!==null&&(s.types=o.types),de.T=s}}else try{s=n(i,t),Lf(e,a,s)}catch(E){Oo(e,a,E)}}function Lf(e,a,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(t){Ff(e,a,t)},function(t){return Oo(e,a,t)}):Ff(e,a,n)}function Ff(e,a,n){a.status="fulfilled",a.value=n,Bf(a),e.state=n,a=e.pending,a!==null&&(n=a.next,n===a?e.pending=null:(n=n.next,a.next=n,zf(e,n)))}function Oo(e,a,n){var t=e.pending;if(e.pending=null,t!==null){t=t.next;do a.status="rejected",a.reason=n,Bf(a),a=a.next;while(a!==t)}e.action=null}function Bf(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function Gf(e,a){return a}function Hf(e,a){if(Fe){var n=ra.formState;if(n!==null){e:{var t=Ce;if(Fe){if(oa){a:{for(var i=oa,s=jn;i.nodeType!==8;){if(!s){i=null;break a}if(i=Nn(i.nextSibling),i===null){i=null;break a}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){oa=Nn(i.nextSibling),t=i.data==="F!";break e}}jt(t)}t=!1}t&&(a=n[0])}}return n=Wa(),n.memoizedState=n.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gf,lastRenderedState:a},n.queue=t,n=rm.bind(null,Ce,t),t.dispatch=n,t=Eo(!1),s=Co.bind(null,Ce,!1,t.queue),t=Wa(),i={state:a,dispatch:null,action:e,pending:null},t.queue=i,n=_y.bind(null,Ce,i,s,n),i.dispatch=n,t.memoizedState=e,[a,n,!1]}function Pf(e){var a=Aa();return qf(a,ia,e)}function qf(e,a,n){if(a=To(e,a,Gf)[0],e=jr(ut)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var t=ss(a)}catch(o){throw o===$l?hr:o}else t=a;a=Aa();var i=a.queue,s=i.dispatch;return n!==a.memoizedState&&(Ce.flags|=2048,Ql(9,{destroy:void 0},Uy.bind(null,i,n),null)),[t,s,e]}function Uy(e,a){e.action=a}function Vf(e){var a=Aa(),n=ia;if(n!==null)return qf(a,n,e);Aa(),a=a.memoizedState,n=Aa();var t=n.queue.dispatch;return n.memoizedState=e,[a,t,!1]}function Ql(e,a,n,t){return e={tag:e,create:n,deps:t,inst:a,next:null},a=Ce.updateQueue,a===null&&(a=xr(),Ce.updateQueue=a),n=a.lastEffect,n===null?a.lastEffect=e.next=e:(t=n.next,n.next=e,e.next=t,a.lastEffect=e),e}function $f(){return Aa().memoizedState}function wr(e,a,n,t){var i=Wa();Ce.flags|=e,i.memoizedState=Ql(1|a,{destroy:void 0},n,t===void 0?null:t)}function Nr(e,a,n,t){var i=Aa();t=t===void 0?null:t;var s=i.memoizedState.inst;ia!==null&&t!==null&&So(t,ia.memoizedState.deps)?i.memoizedState=Ql(a,s,n,t):(Ce.flags|=e,i.memoizedState=Ql(1|a,s,n,t))}function Kf(e,a){wr(8390656,8,e,a)}function Io(e,a){Nr(2048,8,e,a)}function Dy(e){Ce.flags|=4;var a=Ce.updateQueue;if(a===null)a=xr(),Ce.updateQueue=a,a.events=[e];else{var n=a.events;n===null?a.events=[e]:n.push(e)}}function Yf(e){var a=Aa().memoizedState;return Dy({ref:a,nextImpl:e}),function(){if((Je&2)!==0)throw Error(u(440));return a.impl.apply(void 0,arguments)}}function Xf(e,a){return Nr(4,2,e,a)}function Qf(e,a){return Nr(4,4,e,a)}function Zf(e,a){if(typeof a=="function"){e=e();var n=a(e);return function(){typeof n=="function"?n():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Jf(e,a,n){n=n!=null?n.concat([e]):null,Nr(4,4,Zf.bind(null,a,e),n)}function _o(){}function Wf(e,a){var n=Aa();a=a===void 0?null:a;var t=n.memoizedState;return a!==null&&So(a,t[1])?t[0]:(n.memoizedState=[e,a],e)}function em(e,a){var n=Aa();a=a===void 0?null:a;var t=n.memoizedState;if(a!==null&&So(a,t[1]))return t[0];if(t=e(),hl){bn(!0);try{e()}finally{bn(!1)}}return n.memoizedState=[t,a],t}function Uo(e,a,n){return n===void 0||(rt&1073741824)!==0&&(qe&261930)===0?e.memoizedState=a:(e.memoizedState=n,e=ch(),Ce.lanes|=e,Ct|=e,n)}function am(e,a,n,t){return on(n,a)?n:Ot.current!==null?(e=Uo(e,n,t),on(e,a)||(Ea=!0),e):(rt&106)===0||(rt&1073741824)!==0&&(qe&261930)===0?(Ea=!0,e.memoizedState=n):(e=ch(),Ce.lanes|=e,Ct|=e,a)}function nm(e,a,n,t,i){var s=xe.p;xe.p=s!==0&&8>s?s:8;var o=de.T,f={};f.types=o!==null?o.types:null,de.T=f,Co(e,!1,a,n);try{var v=i(),E=de.S;if(E!==null&&E(f,v),v!==null&&typeof v=="object"&&typeof v.then=="function"){var C=Ey(v,t);rs(e,a,C,hn(e))}else rs(e,a,t,hn(e))}catch(P){rs(e,a,{then:function(){},status:"rejected",reason:P},hn())}finally{xe.p=s,o!==null&&f.types!==null&&(o.types=f.types),de.T=o}}function My(){}function Do(e,a,n,t){if(e.tag!==5)throw Error(u(476));var i=tm(e).queue;nm(e,i,a,da,n===null?My:function(){return lm(e),n(t)})}function tm(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:da,baseState:da,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ut,lastRenderedState:da},next:null};var n={};return a.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ut,lastRenderedState:n},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function lm(e){var a=tm(e);a.next===null&&(a=e.alternate.memoizedState),rs(e,a.next.queue,{},hn())}function Mo(){return Ba(pi)}function im(){return Aa().memoizedState}function sm(){return Aa().memoizedState}function Cy(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var n=hn();e=Rt(n);var t=Et(a,e,n);t!==null&&(rn(t,a,n),as(t,a,n)),a={cache:uo()},e.payload=a;return}a=a.return}}function zy(e,a,n){var t=hn();n={lane:t,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Tr(e)?um(a,n):(n=Wu(e,a,n,t),n!==null&&(rn(n,e,t),om(n,a,t)))}function rm(e,a,n){var t=hn();rs(e,a,n,t)}function rs(e,a,n,t){var i={lane:t,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Tr(e))um(a,i);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=a.lastRenderedReducer,s!==null))try{var o=a.lastRenderedState,f=s(o,n);if(i.hasEagerState=!0,i.eagerState=f,on(f,o))return lr(e,a,i,0),ra===null&&tr(),!1}catch{}finally{}if(n=Wu(e,a,i,t),n!==null)return rn(n,e,t),om(n,a,t),!0}return!1}function Co(e,a,n,t){if(t={lane:2,revertLane:Nc(),gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Tr(e)){if(a)throw Error(u(479))}else a=Wu(e,n,t,2),a!==null&&rn(a,e,2)}function Tr(e){var a=e.alternate;return e===Ce||a!==null&&a===Ce}function um(e,a){Yl=kr=!0;var n=e.pending;n===null?a.next=a:(a.next=n.next,n.next=a),e.pending=a}function om(e,a,n){if((n&4194048)!==0){var t=a.lanes;t&=e.pendingLanes,n|=t,a.lanes=n,Qt(e,n)}}var Rr={readContext:Ba,use:Ar,useCallback:va,useContext:va,useEffect:va,useImperativeHandle:va,useLayoutEffect:va,useInsertionEffect:va,useMemo:va,useReducer:va,useRef:va,useState:va,useDebugValue:va,useDeferredValue:va,useTransition:va,useSyncExternalStore:va,useId:va,useHostTransitionStatus:va,useFormState:va,useActionState:va,useOptimistic:va,useMemoCache:va,useCacheRefresh:va,useEffectEvent:va},cm={readContext:Ba,use:Ar,useCallback:function(e,a){return Wa().memoizedState=[e,a===void 0?null:a],e},useContext:Ba,useEffect:Kf,useImperativeHandle:function(e,a,n){n=n!=null?n.concat([e]):null,wr(4194308,4,Zf.bind(null,a,e),n)},useLayoutEffect:function(e,a){return wr(4194308,4,e,a)},useInsertionEffect:function(e,a){wr(4,2,e,a)},useMemo:function(e,a){var n=Wa();a=a===void 0?null:a;var t=e();if(hl){bn(!0);try{e()}finally{bn(!1)}}return n.memoizedState=[t,a],t},useReducer:function(e,a,n){var t=Wa();if(n!==void 0){var i=n(a);if(hl){bn(!0);try{n(a)}finally{bn(!1)}}}else i=a;return t.memoizedState=t.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},t.queue=e,e=e.dispatch=zy.bind(null,Ce,e),[t.memoizedState,e]},useRef:function(e){var a=Wa();return e={current:e},a.memoizedState=e},useState:function(e){e=Eo(e);var a=e.queue,n=rm.bind(null,Ce,a);return a.dispatch=n,[e.memoizedState,n]},useDebugValue:_o,useDeferredValue:function(e,a){var n=Wa();return Uo(n,e,a)},useTransition:function(){var e=Eo(!1);return e=nm.bind(null,Ce,e.queue,!0,!1),Wa().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,n){var t=Ce,i=Wa();if(Fe){if(n===void 0)throw Error(u(407));n=n()}else{if(n=a(),ra===null)throw Error(u(349));(qe&127)!==0||If(t,a,n)}i.memoizedState=n;var s={value:n,getSnapshot:a};return i.queue=s,Kf(Uf.bind(null,t,s,e),[e]),t.flags|=2048,Ql(9,{destroy:void 0},_f.bind(null,t,s,n,a),null),n},useId:function(){var e=Wa(),a=ra.identifierPrefix;if(Fe){var n=Hn,t=Gn;n=(t&~(1<<32-Ia(t)-1)).toString(32)+n,a="_"+a+"R_"+n,n=Sr++,0<n&&(a+="H"+n.toString(32)),a+="_"}else n=Oy++,a="_"+a+"r_"+n.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:Mo,useFormState:Hf,useActionState:Hf,useOptimistic:function(e){var a=Wa();a.memoizedState=a.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=n,a=Co.bind(null,Ce,!0,n),n.dispatch=a,[e,a]},useMemoCache:No,useCacheRefresh:function(){return Wa().memoizedState=Cy.bind(null,Ce)},useEffectEvent:function(e){var a=Wa(),n={impl:e};return a.memoizedState=n,function(){if((Je&2)!==0)throw Error(u(440));return n.impl.apply(void 0,arguments)}}},dm={readContext:Ba,use:Ar,useCallback:Wf,useContext:Ba,useEffect:Io,useImperativeHandle:Jf,useInsertionEffect:Xf,useLayoutEffect:Qf,useMemo:em,useReducer:jr,useRef:$f,useState:function(){return jr(ut)},useDebugValue:_o,useDeferredValue:function(e,a){var n=Aa();return am(n,ia.memoizedState,e,a)},useTransition:function(){var e=jr(ut)[0],a=Aa().memoizedState;return[typeof e=="boolean"?e:ss(e),a]},useSyncExternalStore:Of,useId:im,useHostTransitionStatus:Mo,useFormState:Pf,useActionState:Pf,useOptimistic:function(e,a){var n=Aa();return Cf(n,ia,e,a)},useMemoCache:No,useCacheRefresh:sm,useEffectEvent:Yf},Ly={readContext:Ba,use:Ar,useCallback:Wf,useContext:Ba,useEffect:Io,useImperativeHandle:Jf,useInsertionEffect:Xf,useLayoutEffect:Qf,useMemo:em,useReducer:Ro,useRef:$f,useState:function(){return Ro(ut)},useDebugValue:_o,useDeferredValue:function(e,a){var n=Aa();return ia===null?Uo(n,e,a):am(n,ia.memoizedState,e,a)},useTransition:function(){var e=Ro(ut)[0],a=Aa().memoizedState;return[typeof e=="boolean"?e:ss(e),a]},useSyncExternalStore:Of,useId:im,useHostTransitionStatus:Mo,useFormState:Vf,useActionState:Vf,useOptimistic:function(e,a){var n=Aa();return ia!==null?Cf(n,ia,e,a):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:No,useCacheRefresh:sm,useEffectEvent:Yf};function zo(e,a,n,t){a=e.memoizedState,n=n(t,a),n=n==null?a:se({},a,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Lo={enqueueSetState:function(e,a,n){e=e._reactInternals;var t=hn(),i=Rt(t);i.payload=a,n!=null&&(i.callback=n),a=Et(e,i,t),a!==null&&(rn(a,e,t),as(a,e,t))},enqueueReplaceState:function(e,a,n){e=e._reactInternals;var t=hn(),i=Rt(t);i.tag=1,i.payload=a,n!=null&&(i.callback=n),a=Et(e,i,t),a!==null&&(rn(a,e,t),as(a,e,t))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var n=hn(),t=Rt(n);t.tag=2,a!=null&&(t.callback=a),a=Et(e,t,n),a!==null&&(rn(a,e,n),as(a,e,n))}};function fm(e,a,n,t,i,s,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(t,s,o):a.prototype&&a.prototype.isPureReactComponent?!Ki(n,t)||!Ki(i,s):!0}function mm(e,a,n,t){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(n,t),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(n,t),a.state!==e&&Lo.enqueueReplaceState(a,a.state,null)}function pl(e,a){var n=a;if("ref"in a){n={};for(var t in a)t!=="ref"&&(n[t]=a[t])}if(e=e.defaultProps){n===a&&(n=se({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function hm(e){nr(e)}function pm(e){console.error(e)}function gm(e){nr(e)}function Er(e,a){try{var n=e.onUncaughtError;n(a.value,{componentStack:a.stack})}catch(t){setTimeout(function(){throw t})}}function ym(e,a,n){try{var t=e.onCaughtError;t(n.value,{componentStack:n.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Fo(e,a,n){return n=Rt(n),n.tag=3,n.payload={element:null},n.callback=function(){Er(e,a)},n}function bm(e){return e=Rt(e),e.tag=3,e}function vm(e,a,n,t){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var s=t.value;e.payload=function(){return i(s)},e.callback=function(){ym(a,n,t)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){ym(a,n,t),typeof i!="function"&&(zt===null?zt=new Set([this]):zt.add(this));var f=t.stack;this.componentDidCatch(t.value,{componentStack:f!==null?f:""})})}function Fy(e,a,n,t,i){if(n.flags|=32768,t!==null&&typeof t=="object"&&typeof t.then=="function"){if(a=n.alternate,a!==null&&rl(a,n,i,!0),n=Ga.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ka===null?Qr():n.alternate===null&&ka===0&&(ka=3),n.flags&=-257,n.flags|=65536,n.lanes=i,t===pr?n.flags|=16384:(a=n.updateQueue,a===null?n.updateQueue=new Set([t]):a.add(t),Ac(e,t,i)),!1;case 22:return n.flags|=65536,t===pr?n.flags|=16384:(a=n.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([t])},n.updateQueue=a):(n=a.retryQueue,n===null?a.retryQueue=new Set([t]):n.add(t)),Ac(e,t,i)),!1}throw Error(u(435,n.tag))}return Ac(e,t,i),Qr(),!1}if(Fe)return a=Ga.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=i,t!==lo&&(e=Error(u(422),{cause:t}),Qi(Sn(e,n)))):(t!==lo&&(a=Error(u(423),{cause:t}),Qi(Sn(a,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,t=Sn(t,n),i=Fo(e.stateNode,t,i),po(e,i),ka!==4&&(ka=2)),!1;var s=Error(u(520),{cause:t});if(s=Sn(s,n),ps===null?ps=[s]:ps.push(s),ka!==4&&(ka=2),a===null)return!0;t=Sn(t,n),n=a;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Fo(n.stateNode,t,e),po(n,e),!1;case 1:if(a=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(zt===null||!zt.has(s))))return n.flags|=65536,i&=-i,n.lanes|=i,i=bm(i),vm(i,e,n,t),po(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Bo=Error(u(461)),Ea=!1;function _a(e,a,n,t){a.child=e===null?Af(a,null,n,t):ml(a,e.child,n,t)}function km(e,a,n,t,i){n=n.render;var s=a.ref;if("ref"in t){var o={};for(var f in t)f!=="ref"&&(o[f]=t[f])}else o=t;return ul(a),t=xo(e,a,n,o,s,i),f=Ao(),e!==null&&!Ea?(jo(e,a,i),ot(e,a,i)):(Fe&&f&&ur(a),a.flags|=1,_a(e,a,t,i),a.child)}function Sm(e,a,n,t,i){if(e===null){var s=n.type;return typeof s=="function"&&!eo(s)&&s.defaultProps===void 0&&n.compare===null?(a.tag=15,a.type=s,xm(e,a,s,t,i)):(e=sr(n.type,null,t,a,a.mode,i),e.ref=a.ref,e.return=a,a.child=e)}if(s=e.child,!Yo(e,i)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ki,n(o,t)&&e.ref===a.ref)return ot(e,a,i)}return a.flags|=1,e=tt(s,t),e.ref=a.ref,e.return=a,a.child=e}function xm(e,a,n,t,i){if(e!==null){var s=e.memoizedProps;if(Ki(s,t)&&e.ref===a.ref)if(Ea=!1,a.pendingProps=t=s,Yo(e,i))(e.flags&131072)!==0&&(Ea=!0);else return a.lanes=e.lanes,ot(e,a,i)}return Go(e,a,n,t,i)}function Am(e,a,n,t){var i=t.children,s=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.mode==="hidden"){if((a.flags&128)!==0){if(s=s!==null?s.baseLanes|n:n,e!==null){for(t=a.child=e.child,i=0;t!==null;)i=i|t.lanes|t.childLanes,t=t.sibling;t=i&~s}else t=0,a.child=null;return jm(e,a,s,n,t)}if((n&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&mr(a,s!==null?s.cachePool:null),s!==null?Nf(a,s):yo(),Tf(a);else return t=a.lanes=536870912,jm(e,a,s!==null?s.baseLanes|n:n,n,t)}else s!==null?(mr(a,s.cachePool),Nf(a,s),_t(),a.memoizedState=null):(e!==null&&mr(a,null),yo(),_t());return _a(e,a,i,n),a.child}function us(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function jm(e,a,n,t,i){var s=co();return s=s===null?null:{parent:Ta._currentValue,pool:s},a.memoizedState={baseLanes:n,cachePool:s},e!==null&&mr(a,null),yo(),Tf(a),e!==null&&rl(e,a,t,!0),a.childLanes=i,null}function Or(e,a){return a=Ir({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function wm(e,a,n){return ml(a,e.child,null,n),e=Or(a,a.pendingProps),e.flags|=2,cn(a),a.memoizedState=null,e}function By(e,a,n){var t=a.pendingProps,i=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(Fe){if(t.mode==="hidden")return e=Or(a,t),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},us(null,e);if(vo(a),(e=oa)?(e=Zh(e,jn),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:xt!==null?{id:Gn,overflow:Hn}:null,retryLane:536870912,hydrationErrors:null},n=uf(e),n.return=a,a.child=n,Ma=a,oa=null)):e=null,e===null)throw jt(a);return a.lanes=536870912,null}return Or(a,t)}var s=e.memoizedState;if(s!==null){var o=s.dehydrated;if(vo(a),i)if(a.flags&256)a.flags&=-257,a=wm(e,a,n);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(u(558));else if(Ea||rl(e,a,n,!1),i=(n&e.childLanes)!==0,Ea||i){if(Ot.current===null){if(t=ra,t!==null&&(o=_i(t,n),o!==0&&o!==s.retryLane))throw s.retryLane=o,tl(e,o),rn(t,e,o),Bo;Qr()}a=wm(e,a,n)}else e=s.treeContext,oa=Nn(o.nextSibling),Ma=a,Fe=!0,At=null,jn=!1,e!==null&&df(a,e),a=Or(a,t),a.flags|=134221824;return a}return e=tt(e.child,{mode:t.mode,children:t.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Zl(e,a){var n=a.ref;if(n===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(u(284));(e===null||e.ref!==n)&&(a.flags|=4194816)}}function Go(e,a,n,t,i){return ul(a),n=xo(e,a,n,t,void 0,i),t=Ao(),e!==null&&!Ea?(jo(e,a,i),ot(e,a,i)):(Fe&&t&&ur(a),a.flags|=1,_a(e,a,n,i),a.child)}function Nm(e,a,n,t,i,s){return ul(a),a.updateQueue=null,n=Ef(a,t,n,i),Rf(e),t=Ao(),e!==null&&!Ea?(jo(e,a,s),ot(e,a,s)):(Fe&&t&&ur(a),a.flags|=1,_a(e,a,n,s),a.child)}function Tm(e,a,n,t,i){if(ul(a),a.stateNode===null){var s=Gl,o=n.contextType;typeof o=="object"&&o!==null&&(s=Ba(o)),s=new n(t,s),a.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Lo,a.stateNode=s,s._reactInternals=a,s=a.stateNode,s.props=t,s.state=a.memoizedState,s.refs={},mo(a),o=n.contextType,s.context=typeof o=="object"&&o!==null?Ba(o):Gl,s.state=a.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(zo(a,n,o,t),s.state=a.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(o=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),o!==s.state&&Lo.enqueueReplaceState(s,s.state,null),ts(a,t,s,i),ns(),s.state=a.memoizedState),typeof s.componentDidMount=="function"&&(a.flags|=4194308),t=!0}else if(e===null){s=a.stateNode;var f=a.memoizedProps,v=pl(n,f);s.props=v;var E=s.context,C=n.contextType;o=Gl,typeof C=="object"&&C!==null&&(o=Ba(C));var P=n.getDerivedStateFromProps;C=typeof P=="function"||typeof s.getSnapshotBeforeUpdate=="function",f=a.pendingProps!==f,C||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(f||E!==o)&&mm(a,s,t,o),Tt=!1;var N=a.memoizedState;s.state=N,ts(a,t,s,i),ns(),E=a.memoizedState,f||N!==E||Tt?(typeof P=="function"&&(zo(a,n,P,t),E=a.memoizedState),(v=Tt||fm(a,n,v,t,N,E,o))?(C||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(a.flags|=4194308)):(typeof s.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=t,a.memoizedState=E),s.props=t,s.state=E,s.context=o,t=v):(typeof s.componentDidMount=="function"&&(a.flags|=4194308),t=!1)}else{s=a.stateNode,ho(e,a),o=a.memoizedProps,C=pl(n,o),s.props=C,P=a.pendingProps,N=s.context,E=n.contextType,v=Gl,typeof E=="object"&&E!==null&&(v=Ba(E)),f=n.getDerivedStateFromProps,(E=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==P||N!==v)&&mm(a,s,t,v),Tt=!1,N=a.memoizedState,s.state=N,ts(a,t,s,i),ns();var M=a.memoizedState;o!==P||N!==M||Tt||e!==null&&e.dependencies!==null&&dr(e.dependencies)?(typeof f=="function"&&(zo(a,n,f,t),M=a.memoizedState),(C=Tt||fm(a,n,C,t,N,M,v)||e!==null&&e.dependencies!==null&&dr(e.dependencies))?(E||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(t,M,v),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(t,M,v)),typeof s.componentDidUpdate=="function"&&(a.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(a.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(a.flags|=1024),a.memoizedProps=t,a.memoizedState=M),s.props=t,s.state=M,s.context=v,t=C):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(a.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(a.flags|=1024),t=!1)}return s=t,Zl(e,a),t=(a.flags&128)!==0,s||t?(s=a.stateNode,n=t&&typeof n.getDerivedStateFromError!="function"?null:s.render(),a.flags|=1,e!==null&&t?(a.child=ml(a,e.child,null,i),a.child=ml(a,null,n,i)):_a(e,a,n,i),a.memoizedState=s.state,e=a.child):e=ot(e,a,i),e}function Rm(e,a,n,t){return il(),a.flags|=256,_a(e,a,n,t),a.child}var Ho={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Po(e){return{baseLanes:e,cachePool:yf()}}function qo(e,a,n){return e=e!==null?e.childLanes&~n:0,a&&(e|=mn),e}function Em(e,a,n){var t=a.pendingProps,i=!1,s=(a.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(Ha.current&2)!==0),o&&(i=!0,a.flags&=-129),o=(a.flags&32)!==0,a.flags&=-33,e===null){if(Fe){if(i?It(a):_t(),(e=oa)?(e=Zh(e,jn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:xt!==null?{id:Gn,overflow:Hn}:null,retryLane:536870912,hydrationErrors:null},n=uf(e),n.return=a,a.child=n,Ma=a,oa=null)):e=null,e===null)throw jt(a);return Pc(e)?a.lanes=32:a.lanes=536870912,null}return s=t.children,t=t.fallback,i?(_t(),i=a.mode,s=Ir({mode:"hidden",children:s},i),t=ll(t,i,n,null),s.return=a,t.return=a,s.sibling=t,a.child=s,t=a.child,t.memoizedState=Po(n),t.childLanes=qo(e,o,n),a.memoizedState=Ho,us(null,t)):(It(a),Vo(a,s))}var f=e.memoizedState;if(f!==null){var v=f.dehydrated;if(v!==null)return Gy(e,a,s,o,t,v,f,n)}return i?(_t(),i=t.fallback,s=a.mode,f=e.child,v=f.sibling,t=tt(f,{mode:"hidden",children:t.children}),t.subtreeFlags=f.subtreeFlags&1206910976,v!==null?i=tt(v,i):(i=ll(i,s,n,null),i.flags|=2),i.return=a,t.return=a,t.sibling=i,a.child=t,us(null,t),t=a.child,i=e.child.memoizedState,i===null?i=Po(n):(s=i.cachePool,s!==null?(f=Ta._currentValue,s=s.parent!==f?{parent:f,pool:f}:s):s=yf(),i={baseLanes:i.baseLanes|n,cachePool:s}),t.memoizedState=i,t.childLanes=qo(e,o,n),a.memoizedState=Ho,us(e.child,t)):(It(a),n=e.child,e=n.sibling,n=tt(n,{mode:"visible",children:t.children}),n.return=a,n.sibling=null,e!==null&&(o=a.deletions,o===null?(a.deletions=[e],a.flags|=16):o.push(e)),a.child=n,a.memoizedState=null,n)}function Vo(e,a){return a=Ir({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Ir(e,a){return e=nn(22,e,null,a),e.lanes=0,e}function _r(e,a,n){return ml(a,e.child,null,n),e=Vo(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function Gy(e,a,n,t,i,s,o,f){if(n)return a.flags&256?(It(a),a.flags&=-257,_r(e,a,f)):a.memoizedState!==null?(_t(),a.child=e.child,a.flags|=128,null):(_t(),s=i.fallback,o=a.mode,i=Ir({mode:"visible",children:i.children},o),s=ll(s,o,f,null),s.flags|=2,i.return=a,s.return=a,i.sibling=s,a.child=i,ml(a,e.child,null,f),i=a.child,i.memoizedState=Po(f),i.childLanes=qo(e,t,f),a.memoizedState=Ho,us(null,i));if(It(a),Pc(s)){if(t=s.nextSibling&&s.nextSibling.dataset,t)var v=t.dgst;return t=v,t!==""&&(i=Error(u(419)),i.stack="",i.digest=t,Qi({value:i,source:null,stack:null})),_r(e,a,f)}if(Ea||rl(e,a,f,!1),t=(f&e.childLanes)!==0,Ea||t){if(Ot.current!==null)return _r(e,a,f);if(t=ra,t!==null&&(i=_i(t,f),i!==0&&i!==o.retryLane))throw o.retryLane=i,tl(e,i),rn(t,e,i),Bo;return Hc(s)||Qr(),_r(e,a,f)}return Hc(s)?(a.flags|=192,a.child=e.child,null):(e=o.treeContext,oa=Nn(s.nextSibling),Ma=a,Fe=!0,At=null,jn=!1,e!==null&&df(a,e),a=Vo(a,i.children),a.flags|=134221824,a)}function Om(e,a,n){e.lanes|=a;var t=e.alternate;t!==null&&(t.lanes|=a),cr(e.return,a,n)}function Im(e){for(var a=null;e!==null;){var n=e.alternate;n!==null&&vr(n)===null&&(a=e),e=e.sibling}return a}function Ur(e,a,n,t,i,s){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:t,tail:n,tailMode:i,treeForkCount:s}:(o.isBackwards=a,o.rendering=null,o.renderingStartTime=0,o.last=t,o.tail=n,o.tailMode=i,o.treeForkCount=s)}function $o(e){var a=e.child;for(e.child=null;a!==null;){var n=a.sibling;a.sibling=e.child,e.child=a,a=n}}function Ko(e,a,n){var t=a.pendingProps,i=t.revealOrder,s=t.tail;t=t.children;var o=Ha.current;if(a.flags&128)return ls(a,o),null;var f=(o&2)!==0;if(f?(o=o&1|2,a.flags|=128):o&=1,ls(a,o),i==="backwards"&&e!==null?($o(e),_a(e,a,t,n),$o(e)):_a(e,a,t,n),t=Fe?Xi:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Om(e,n,a);else if(e.tag===19)Om(e,n,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=Im(a.child),n===null?(i=a.child,a.child=null):(i=n.sibling,n.sibling=null,$o(a)),Ur(a,!0,i,null,s,t);break;case"unstable_legacy-backwards":for(n=null,i=a.child,a.child=null;i!==null;){if(e=i.alternate,e!==null&&vr(e)===null){a.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Ur(a,!0,n,null,s,t);break;case"together":Ur(a,!1,null,null,void 0,t);break;case"independent":a.memoizedState=null;break;default:n=Im(a.child),n===null?(i=a.child,a.child=null):(i=n.sibling,n.sibling=null),Ur(a,!1,i,n,s,t)}return a.child}function _m(e,a,n){var t=a.pendingProps;return wt(a,a.type,t.value),_a(e,a,t.children,n),a.child}function ot(e,a,n){if(e!==null&&(a.dependencies=e.dependencies),Ct|=a.lanes,(n&a.childLanes)===0)if(e!==null){if(rl(e,a,n,!1),(n&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(u(153));if(a.child!==null){for(e=a.child,n=tt(e,e.pendingProps),a.child=n,n.return=a;e.sibling!==null;)e=e.sibling,n=n.sibling=tt(e,e.pendingProps),n.return=a;n.sibling=null}return a.child}function Yo(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&dr(e)))}function Hy(e,a,n){switch(a.tag){case 3:Ua(a,a.stateNode.containerInfo),wt(a,Ta,e.memoizedState.cache),il();break;case 27:case 5:La(a);break;case 4:Ua(a,a.stateNode.containerInfo);break;case 10:wt(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,vo(a),null;break;case 13:var t=a.memoizedState;if(t!==null){if(t.dehydrated!==null)return It(a),a.flags|=128,null;t=rl(e,a,n,!1);var i=a.child.childLanes;return t||(n&i)!==0?Em(e,a,n):(It(a),e=ot(e,a,n),e!==null?e.sibling:null)}It(a);break;case 19:if(a.flags&128)return Ko(e,a,n);if(i=(e.flags&128)!==0,t=(n&a.childLanes)!==0,t||(rl(e,a,n,!1),t=(n&a.childLanes)!==0),i){if(t)return Ko(e,a,n);a.flags|=128}if(i=a.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ls(a,Ha.current),t)break;return null;case 22:return a.lanes=0,Am(e,a,n,a.pendingProps);case 24:wt(a,Ta,e.memoizedState.cache)}return ot(e,a,n)}function Um(e,a,n){if(e!==null)if(e.memoizedProps!==a.pendingProps)Ea=!0;else{if(!Yo(e,n)&&(a.flags&128)===0)return Ea=!1,Hy(e,a,n);Ea=(e.flags&131072)!==0}else Ea=!1,Fe&&(a.flags&1048576)!==0&&cf(a,Xi,a.index);switch(a.lanes=0,a.tag){case 16:e:{var t=a.pendingProps;if(e=dl(a.elementType),a.type=e,typeof e=="function")eo(e)?(t=pl(e,t),a.tag=1,a=Tm(null,a,e,t,n)):(a.tag=0,a=Go(null,a,e,t,n));else{if(e!=null){var i=e.$$typeof;if(i===O){a.tag=11,a=km(null,a,e,t,n);break e}else if(i===te){a.tag=14,a=Sm(null,a,e,t,n);break e}else if(i===Ee){a.tag=10,a.type=e,a=_m(null,a,n);break e}}throw a=pe(e)||e,Error(u(306,a,""))}}return a;case 0:return Go(e,a,a.type,a.pendingProps,n);case 1:return t=a.type,i=pl(t,a.pendingProps),Tm(e,a,t,i,n);case 3:e:{if(Ua(a,a.stateNode.containerInfo),e===null)throw Error(u(387));t=a.pendingProps;var s=a.memoizedState;i=s.element,ho(e,a),ts(a,t,null,n);var o=a.memoizedState;if(t=o.cache,wt(a,Ta,t),t!==s.cache&&ro(a,[Ta],n,!0),ns(),t=o.element,s.isDehydrated)if(s={element:t,isDehydrated:!1,cache:o.cache},a.updateQueue.baseState=s,a.memoizedState=s,a.flags&256){a=Rm(e,a,t,n);break e}else if(t!==i){i=Sn(Error(u(424)),a),Qi(i),a=Rm(e,a,t,n);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(oa=Nn(e.firstChild),Ma=a,Fe=!0,At=null,jn=!0,n=Af(a,null,t,n),a.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(il(),t===i){a=ot(e,a,n);break e}_a(e,a,t,n)}a=a.child}return a;case 26:return Zl(e,a),e===null?(n=lp(a.type,null,a.pendingProps,null))?a.memoizedState=n:Fe||(a.stateNode=zh(a.type,a.pendingProps,$e.current,a)):a.memoizedState=lp(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return La(a),e===null&&Fe&&(t=a.stateNode=ep(a.type,a.pendingProps,$e.current),Ma=a,jn=!0,i=oa,Bt(a.type)?(qc=i,oa=Nn(t.firstChild)):oa=i),_a(e,a,a.pendingProps.children,n),Zl(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&Fe&&((i=t=oa)&&(t=Cb(t,a.type,a.pendingProps,jn),t!==null?(a.stateNode=t,Ma=a,oa=Nn(t.firstChild),jn=!1,i=!0):i=!1),i||jt(a)),La(a),i=a.type,s=a.pendingProps,o=e!==null?e.memoizedProps:null,t=s.children,Mc(i,s)?t=null:o!==null&&Mc(i,o)&&(a.flags|=32),a.memoizedState!==null&&(i=xo(e,a,Iy,null,null,n),pi._currentValue=i),Zl(e,a),_a(e,a,t,n),a.child;case 6:return e===null&&Fe&&((e=n=oa)&&(n=zb(n,a.pendingProps,jn),n!==null?(a.stateNode=n,Ma=a,oa=null,e=!0):e=!1),e||jt(a)),null;case 13:return Em(e,a,n);case 4:return Ua(a,a.stateNode.containerInfo),t=a.pendingProps,e===null?a.child=ml(a,null,t,n):_a(e,a,t,n),a.child;case 11:return km(e,a,a.type,a.pendingProps,n);case 7:return t=a.pendingProps,Zl(e,a),_a(e,a,t,n),a.child;case 8:return _a(e,a,a.pendingProps.children,n),a.child;case 12:return _a(e,a,a.pendingProps.children,n),a.child;case 10:return _m(e,a,n);case 9:return i=a.type._context,t=a.pendingProps.children,ul(a),i=Ba(i),t=t(i),a.flags|=1,_a(e,a,t,n),a.child;case 14:return Sm(e,a,a.type,a.pendingProps,n);case 15:return xm(e,a,a.type,a.pendingProps,n);case 19:return Ko(e,a,n);case 31:return By(e,a,n);case 22:return Am(e,a,n,a.pendingProps);case 24:return ul(a),t=Ba(Ta),e===null?(i=co(),i===null&&(i=ra,s=uo(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=n),i=s),a.memoizedState={parent:t,cache:i},mo(a),wt(a,Ta,i)):((e.lanes&n)!==0&&(ho(e,a),ts(a,null,null,n),ns()),i=e.memoizedState,s=a.memoizedState,i.parent!==t?(i={parent:t,cache:t},a.memoizedState=i,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=i),wt(a,Ta,t)):(t=s.cache,wt(a,Ta,t),t!==i.cache&&ro(a,[Ta],n,!0))),_a(e,a,a.pendingProps.children,n),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),t=a.pendingProps,t.name!=null&&t.name!=="auto"?a.flags|=e===null?18882560:18874368:Fe&&ur(a),e!==null&&e.memoizedProps.name!==t.name?a.flags|=4194816:Zl(e,a),_a(e,a,t.children,n),a.child;case 29:throw a.pendingProps}throw Error(u(156,a.tag))}function ct(e){e.flags|=4}function Xo(e,a,n,t,i){var s;if((s=(e.mode&32)!==0)&&(s=n===null?up(a,t):up(a,t)&&(t.src!==n.src||t.srcSet!==n.srcSet)),s){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(hh())e.flags|=8192;else throw fl=pr,fo}else e.flags&=-16777217}function Dm(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!op(a))if(hh())e.flags|=8192;else throw fl=pr,fo}function Dr(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?xa():536870912,e.lanes|=a,ni|=a)}function os(e,a){if(!Fe)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:t.sibling=null;break;default:for(a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e.tail=null:n.sibling=null}}function ca(e){var a=e.alternate!==null&&e.alternate.child===e.child,n=0,t=0;if(a)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,t|=i.subtreeFlags&1206910976,t|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,t|=i.subtreeFlags,t|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=t,e.childLanes=n,a}function Py(e,a,n){var t=a.pendingProps;switch(to(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ca(a),null;case 1:return ca(a),null;case 3:return n=a.stateNode,t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),st(Ta),Ne(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ql(a)?ct(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,io())),ca(a),null;case 26:var i=a.type,s=a.memoizedState;return e===null?(ct(a),s!==null?(ca(a),Dm(a,s)):(ca(a),Xo(a,i,null,t,n))):s?s!==e.memoizedState?(ct(a),ca(a),Dm(a,s)):(ca(a),a.flags&=-16777217):(e=e.memoizedProps,e!==t&&ct(a),ca(a),Xo(a,i,e,t,n)),null;case 27:if(Ke(a),n=$e.current,i=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==t&&ct(a);else{if(!t){if(a.stateNode===null)throw Error(u(166));return ca(a),a.subtreeFlags&=-33554433,null}e=aa.current,ql(a)?ff(a):(e=ep(i,t,n),a.stateNode=e,ct(a))}return ca(a),a.subtreeFlags&=-33554433,null;case 5:if(Ke(a),i=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==t&&ct(a);else{if(!t){if(a.stateNode===null)throw Error(u(166));return ca(a),a.subtreeFlags&=-33554433,null}if(s=aa.current,ql(a))ff(a);else{var o=ks($e.current);switch(s){case 1:s=o.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=o.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=o.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof t.is=="string"?o.createElement("select",{is:t.is}):o.createElement("select"),t.multiple?s.multiple=!0:t.size&&(s.size=t.size);break;default:s=typeof t.is=="string"?o.createElement(i,{is:t.is}):o.createElement(i)}}s[ma]=a,s[Ge]=t;e:for(o=a.child;o!==null;){if(o.tag===5||o.tag===6)s.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===a)break e;for(;o.sibling===null;){if(o.return===null||o.return===a)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}a.stateNode=s;e:switch(qa(s,i,t),i){case"button":case"input":case"select":case"textarea":t=!!t.autoFocus;break e;case"img":t=!0;break e;default:t=!1}t&&ct(a)}}return ca(a),a.subtreeFlags&=-33554433,Xo(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,n),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==t&&ct(a);else{if(typeof t!="string"&&a.stateNode===null)throw Error(u(166));if(e=$e.current,ql(a)){if(e=a.stateNode,n=a.memoizedProps,t=null,i=Ma,i!==null)switch(i.tag){case 27:case 5:t=i.memoizedProps}e[ma]=a,e=!!(e.nodeValue===n||t!==null&&t.suppressHydrationWarning===!0||Uh(e.nodeValue,n)),e||jt(a,!0)}else e=ks(e).createTextNode(t),e[ma]=a,a.stateNode=e}return ca(a),null;case 31:if(n=a.memoizedState,e===null||e.memoizedState!==null){if(t=ql(a),n!==null){if(e===null){if(!t)throw Error(u(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[ma]=a}else il(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;ca(a),e=!1}else n=io(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return a.flags&256?(cn(a),a):(cn(a),null);if((a.flags&128)!==0)throw Error(u(558))}return ca(a),null;case 13:if(t=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ql(a),t!==null&&t.dehydrated!==null){if(e===null){if(!i)throw Error(u(318));if(i=a.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(u(317));i[ma]=a}else il(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;ca(a),i=!1}else i=io(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return a.flags&256?(cn(a),a):(cn(a),null)}return cn(a),(a.flags&128)!==0?(a.lanes=n,a):(n=t!==null,e=e!==null&&e.memoizedState!==null,n&&(t=a.child,i=null,t.alternate!==null&&t.alternate.memoizedState!==null&&t.alternate.memoizedState.cachePool!==null&&(i=t.alternate.memoizedState.cachePool.pool),s=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),s!==i&&(t.flags|=2048)),n!==e&&n&&(a.child.flags|=8192),Dr(a,a.updateQueue),ca(a),null);case 4:return Ne(),e===null&&Oc(a.stateNode.containerInfo),a.flags|=67108864,ca(a),null;case 10:return st(a.type),ca(a),null;case 19:if(ko(a),t=a.memoizedState,t===null)return ca(a),null;if(i=(a.flags&128)!==0,s=t.rendering,s===null)if(i)os(t,!1);else{if(ka!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(s=vr(e),s!==null){for(a.flags|=128,os(t,!1),e=s.updateQueue,a.updateQueue=e,Dr(a,e),a.subtreeFlags=0,e=n,n=a.child;n!==null;)rf(n,e),n=n.sibling;return ls(a,Ha.current&1|2),Fe&&lt(a,t.treeForkCount),a.child}e=e.sibling}t.tail!==null&&be()>$r&&(a.flags|=128,i=!0,os(t,!1),a.lanes=4194304)}else{if(!i)if(e=vr(s),e!==null){if(a.flags|=128,i=!0,e=e.updateQueue,a.updateQueue=e,Dr(a,e),os(t,!0),t.tail===null&&t.tailMode!=="collapsed"&&t.tailMode!=="visible"&&!s.alternate&&!Fe)return ca(a),null}else 2*be()-t.renderingStartTime>$r&&n!==536870912&&(a.flags|=128,i=!0,os(t,!1),a.lanes=4194304);t.isBackwards?(s.sibling=a.child,a.child=s):(e=t.last,e!==null?e.sibling=s:a.child=s,t.last=s)}if(t.tail!==null){e=t.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return t.rendering=e,t.tail=e.sibling,t.renderingStartTime=be(),e.sibling=null,s=Ha.current,s=i?s&1|2:s&1,t.tailMode==="visible"||t.tailMode==="collapsed"||!n||Fe?ls(a,s):(n=s,Be(Ga,a),Be(Ha,n),Ka===null&&(Ka=a)),Fe&&lt(a,t.treeForkCount),e}return ca(a),null;case 22:case 23:return cn(a),bo(),t=a.memoizedState!==null,e!==null?e.memoizedState!==null!==t&&(a.flags|=8192):t&&(a.flags|=8192),t?(n&536870912)!==0&&(a.flags&128)===0&&(ca(a),a.subtreeFlags&6&&(a.flags|=8192)):ca(a),n=a.updateQueue,n!==null&&Dr(a,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),t=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),t!==n&&(a.flags|=2048),e!==null&&We(cl),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),a.memoizedState.cache!==n&&(a.flags|=2048),st(Ta),ca(a),null;case 25:return null;case 30:return a.flags|=33554432,ca(a),null}throw Error(u(156,a.tag))}function qy(e,a){switch(to(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return st(Ta),Ne(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return Ke(a),null;case 31:if(a.memoizedState!==null){if(cn(a),a.alternate===null)throw Error(u(340));il()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(cn(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(u(340));il()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return ko(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return Ne(),null;case 10:return st(a.type),null;case 22:case 23:return cn(a),bo(),e!==null&&We(cl),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return st(Ta),null;case 25:return null;default:return null}}function Mm(e,a){switch(to(a),a.tag){case 3:st(Ta),Ne();break;case 26:case 27:case 5:Ke(a);break;case 4:Ne();break;case 31:a.memoizedState!==null&&cn(a);break;case 13:cn(a);break;case 19:ko(a);break;case 10:st(a.type);break;case 22:case 23:cn(a),bo(),e!==null&&We(cl);break;case 24:st(Ta)}}function cs(e,a){try{var n=a.updateQueue,t=n!==null?n.lastEffect:null;if(t!==null){var i=t.next;n=i;do{if((n.tag&e)===e){t=void 0;var s=n.create,o=n.inst;t=s(),o.destroy=t}n=n.next}while(n!==i)}}catch(f){ta(a,a.return,f)}}function Ut(e,a,n){try{var t=a.updateQueue,i=t!==null?t.lastEffect:null;if(i!==null){var s=i.next;t=s;do{if((t.tag&e)===e){var o=t.inst,f=o.destroy;if(f!==void 0){o.destroy=void 0,i=a;var v=n,E=f;try{E()}catch(C){ta(i,v,C)}}}t=t.next}while(t!==s)}}catch(C){ta(a,a.return,C)}}function Cm(e){var a=e.updateQueue;if(a!==null){var n=e.stateNode;try{wf(a,n)}catch(t){ta(e,e.return,t)}}}function zm(e,a,n){n.props=pl(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(t){ta(e,a,t)}}function Pn(e,a){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var t=e.stateNode;break;case 30:var i=e.stateNode,s=at(e.memoizedProps,i);(i.ref===null||i.ref.name!==s)&&(i.ref=qh(s)),t=i.ref;break;case 7:if(e.stateNode===null){var o=new pn(e);g(e.child,!1,Db,o,void 0,void 0),e.stateNode=o}t=e.stateNode;break;default:t=e.stateNode}typeof n=="function"?e.refCleanup=n(t):n.current=t}}catch(f){ta(e,a,f)}}function Pa(e,a){var n=e.ref,t=e.refCleanup;if(n!==null)if(typeof t=="function")try{t()}catch(i){ta(e,a,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){ta(e,a,i)}else n.current=null}function Mr(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var n=0;n<a.length;n++)Qh(e.stateNode,a[n])}function Lm(e){for(var a=e.return;a!==null&&(Zo(a)&&Qh(e.stateNode,a.stateNode),!Qo(a));)a=a.return}function ds(e){for(var a=e.return;a!==null&&(Zo(a)&&Mb(e.stateNode,a.stateNode),!Qo(a));)a=a.return}function Qo(e){return e.tag===5||e.tag===3||e.tag===27}function Zo(e){return e&&e.tag===7&&e.stateNode!==null}function Jo(e){var a=e.type,n=e.memoizedProps,t=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":n.autoFocus&&t.focus();break e;case"img":n.src?t.src=n.src:n.srcSet&&(t.srcset=n.srcSet)}}catch(i){ta(e,e.return,i)}}function Wo(e,a,n){try{var t=e.stateNode;gb(t,e.type,n,a),t[Ge]=a}catch(i){ta(e,e.return,i)}}function Fm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Bt(e.type)||e.tag===4}function ec(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Bt(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ac(e,a,n,t){var i=e.tag;if(i===5||i===6)i=e.stateNode,a?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,a):(a=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,a.appendChild(i),n=n._reactRootContainer,n!=null||a.onclick!==null||(a.onclick=Bn)),Mr(e,t),Qe=!0;else if(i!==4&&(i===27&&(Mr(e,t),t=null,Bt(e.type)&&(n=e.stateNode,a=null)),e=e.child,e!==null))for(ac(e,a,n,t),e=e.sibling;e!==null;)ac(e,a,n,t),e=e.sibling}function Cr(e,a,n,t){var i=e.tag;if(i===5||i===6)i=e.stateNode,a?n.insertBefore(i,a):n.appendChild(i),Mr(e,t),Qe=!0;else if(i!==4&&(i===27&&(Mr(e,t),t=null,Bt(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Cr(e,a,n,t),e=e.sibling;e!==null;)Cr(e,a,n,t),e=e.sibling}function Bm(e){var a=e.stateNode,n=e.memoizedProps;try{for(var t=e.type,i=a.attributes;i.length;)a.removeAttributeNode(i[0]);qa(a,t,n),a[ma]=e,a[Ge]=n}catch(s){ta(e,e.return,s)}}var zr=!1,dn=null;function Gm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(zr=!0)}var qn=null;function Hm(){var e=qn;return qn=null,e}var tn=0;function Jl(e,a,n,t,i){return tn=0,Pm(e.child,a,n,t,i)}function Pm(e,a,n,t,i){for(var s=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(t!==null){var f=Lc(o);t.push(f),f.view&&(s=!0)}else s||Lc(o).view&&(s=!0);zr=!0,Hh(o,tn===0?a:a+"_"+tn,n),tn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Pm(e.child,a,n,t,i)&&(s=!0));e=e.sibling}return s}function Vn(e,a){for(;e!==null;)e.tag===5?Ph(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Vn(e.child,a)),e=e.sibling}function Lr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Lr(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(u(544));var n=a.name;a=nt(a.default,a.share),a!=="none"&&(Jl(e,n,a,null,!1)||Vn(e.child,!1))}e=e.sibling}}function nc(e,a){if(e.tag===30){var n=e.stateNode,t=e.memoizedProps,i=at(t,n),s=nt(t.default,n.paired?t.share:t.enter);s!=="none"?Jl(e,i,s,null,!1)?(Lr(e),n.paired||a||si(e,t.onEnter)):Vn(e.child,!1):Lr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)nc(e,a),e=e.sibling;else Lr(e)}function tc(e){if(dn!==null&&dn.size!==0){var a=dn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,t=n.name;if(t!=null&&t!=="auto"){var i=a.get(t);if(i!==void 0){var s=nt(n.default,n.share);if(s!=="none"&&(Jl(e,t,s,null,!1)?(s=e.stateNode,i.paired=s,s.paired=i,si(e,n.onShare)):Vn(e.child,!1)),a.delete(t),a.size===0)break}}}tc(e)}e=e.sibling}}}function lc(e){if(e.tag===30){var a=e.memoizedProps,n=at(a,e.stateNode),t=dn!==null?dn.get(n):void 0,i=nt(a.default,t!==void 0?a.share:a.exit);i!=="none"&&(Jl(e,n,i,null,!1)?t!==void 0?(i=e.stateNode,t.paired=i,i.paired=t,dn.delete(n),si(e,a.onShare)):si(e,a.onExit):Vn(e.child,!1)),dn!==null&&tc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)lc(e),e=e.sibling;else dn!==null&&tc(e)}function qm(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=at(a,e.stateNode);a=nt(a.default,a.update),e.flags&=-5,a!=="none"&&Jl(e,n,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&qm(e);e=e.sibling}}function ic(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,Vn(e.child,!1))}ic(e)}e=e.sibling}}function Fr(e){if(e.tag===30)e.stateNode.paired=null,Vn(e.child,!1),ic(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Fr(e),e=e.sibling;else ic(e)}function Vm(e){for(e=e.child;e!==null;)e.tag===30?Vn(e.child,!1):(e.subtreeFlags&33554432)!==0&&Vm(e),e=e.sibling}function sc(e,a,n,t,i,s,o){for(var f=!1;a!==null;){if(a.tag===5){var v=a.stateNode;if(s!==null&&tn<s.length){var E=s[tn],C=Lc(v);(E.view||C.view)&&(f=!0);var P;if(P=(e.flags&4)===0)if(C.clip)P=!0;else{P=E.rect;var N=C.rect;P=P.y!==N.y||P.x!==N.x||P.height!==N.height||P.width!==N.width}P&&(e.flags|=4),C.abs?C=!E.abs:(E=E.rect,C=C.rect,C=E.height!==C.height||E.width!==C.width),C&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Hh(v,tn===0?n:n+"_"+tn,i),f&&(e.flags&4)!==0||(qn===null&&(qn=[]),qn.push(v,tn===0?t:t+"_"+tn,a.memoizedProps)),tn++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&o?e.flags|=a.flags&32:sc(e,a.child,n,t,i,s,o)&&(f=!0));a=a.sibling}return f}function $m(e,a){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=e.stateNode,i=at(n,t),s=nt(n.default,n.update),o;o=e.memoizedState,e.memoizedState=null,t=e;var f=e.child;tn=0,i=sc(t,f,i,i,s,o,!1),(e.flags&4)!==0&&i&&si(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&$m(e);e=e.sibling}}var Ca=!1,ea=!1,$n=!1,rc=!1,Km=typeof WeakSet=="function"?WeakSet:Set,za=null,Kn=!1,fs=!1,Br=!1,uc=!1;function Vy(e,a,n){if(e=e.containerInfo,Uc=gi,e=Qd(e),Ku(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var s=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{t.nodeType,o.nodeType}catch{t=null;break e}var f=0,v=-1,E=-1,C=0,P=0,N=e,M=null;a:for(;;){for(var oe;N!==t||s!==0&&N.nodeType!==3||(v=f+s),N!==o||i!==0&&N.nodeType!==3||(E=f+i),N.nodeType===3&&(f+=N.nodeValue.length),(oe=N.firstChild)!==null;)M=N,N=oe;for(;;){if(N===e)break a;if(M===t&&++C===s&&(v=f),M===o&&++P===i&&(E=f),(oe=N.nextSibling)!==null)break;N=M,M=N.parentNode}N=oe}t=v===-1||E===-1?null:{start:v,end:E}}else t=null}t=t||{start:0,end:0}}else t=null;for(Dc={focusedElem:e,selectionRange:t},gi=!1,n=(n&335544064)===n,za=a,a=n?9270:1024;za!==null;){if(e=za,n&&(t=e.deletions,t!==null))for(s=0;s<t.length;s++)n&&lc(t[s]);if(e.alternate===null&&(e.flags&2)!==0)n&&Gm(e),Gr(n);else{if(e.tag===22){if(t=e.alternate,e.memoizedState!==null){t!==null&&t.memoizedState===null&&n&&lc(t),Gr(n);continue}else if(t!==null&&t.memoizedState!==null){n&&Gm(e),Gr(n);continue}}t=e.child,(e.subtreeFlags&a)!==0&&t!==null?(t.return=e,za=t):(n&&qm(e),Gr(n))}}dn=null}function Gr(e){for(;za!==null;){var a=za,n=e,t=a.alternate,i=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&t!==null){n=void 0,i=t.memoizedProps,t=t.memoizedState;var s=a.stateNode;try{var o=pl(a.type,i);n=s.getSnapshotBeforeUpdate(o,t),s.__reactInternalSnapshotBeforeUpdate=n}catch(f){ta(a,a.return,f)}}break;case 3:if((i&1024)!==0){if(t=a.stateNode.containerInfo,n=t.nodeType,n===9)Gc(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Gc(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&t!==null&&(n=at(t.memoizedProps,t.stateNode),i=a.memoizedProps,i=nt(i.default,i.update),i!=="none"&&Jl(t,n,i,t.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(u(163))}if(t=a.sibling,t!==null){t.return=a.return,za=t;break}za=a.return}}function Ym(e,a,n){var t=n.flags;switch(n.tag){case 0:case 11:case 15:Yn(e,n),t&4&&cs(5,n);break;case 1:if(Yn(e,n),t&4)if(e=n.stateNode,a===null)try{e.componentDidMount()}catch(o){ta(n,n.return,o)}else{var i=pl(n.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(i,a,e.__reactInternalSnapshotBeforeUpdate)}catch(o){ta(n,n.return,o)}}t&64&&Cm(n),t&512&&Pn(n,n.return);break;case 3:if(Yn(e,n),t&64&&(e=n.updateQueue,e!==null)){if(a=null,n.child!==null)switch(n.child.tag){case 27:case 5:a=n.child.stateNode;break;case 1:a=n.child.stateNode}try{wf(e,a)}catch(o){ta(n,n.return,o)}}break;case 27:a===null&&t&4&&Bm(n);case 26:case 5:Yn(e,n),a===null&&t&4&&Jo(n),t&512&&Pn(n,n.return);break;case 12:Yn(e,n);break;case 31:Yn(e,n),t&4&&Jm(e,n);break;case 13:Yn(e,n),t&4&&Wm(e,n),t&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=tb.bind(null,n),Lb(e,n))));break;case 22:if(t=n.memoizedState!==null||Ca,!t){var s=a!==null&&a.memoizedState!==null||ea;a=Ca,i=ea,Ca=t,(ea=s)&&!i?(t=2,(n.subtreeFlags&8772)!==0&&(t|=1),Dn(e,n,t)):Yn(e,n),Ca=a,ea=i}break;case 30:Yn(e,n),t&512&&Pn(n,n.return);break;case 7:t&512&&Pn(n,n.return);default:Yn(e,n)}}function oc(e,a){for(e=e.child;e!==null;)Xm(e,a),e=e.sibling}function Xm(e,a){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(a){var t=n.style;typeof t.setProperty=="function"?t.setProperty("display","none","important"):t.display="none"}else{var i=e.stateNode,s=e.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null;i.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(v){ta(e,e.return,v)}cc(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,Qe=!0}catch(v){ta(e,e.return,v)}break;case 18:try{var f=e.stateNode;a?Gh(f,!0):Gh(e.stateNode,!1)}catch(v){ta(e,e.return,v)}break;case 22:case 23:e.memoizedState===null&&oc(e,a);break;default:oc(e,a)}}function cc(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,t=a;switch(n.tag){case 4:Xm(n,t);break e;case 22:n.memoizedState===null&&cc(n,t);break e;default:cc(n,t)}}e=e.sibling}}function Qm(e){var a=e.alternate;a!==null&&(e.alternate=null,Qm(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Il(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ha=null,ln=!1;function _n(e,a,n){for(n=n.child;n!==null;)Zm(e,a,n),n=n.sibling}function Zm(e,a,n){if(fa&&typeof fa.onCommitFiberUnmount=="function")try{fa.onCommitFiberUnmount(Kt,n)}catch{}switch(n.tag){case 26:ea||Pa(n,a),_n(e,a,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ea&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ea||Pa(n,a),ds(n);var t=ha,i=ln;Bt(n.type)&&(ha=n.stateNode,ln=!1),_n(e,a,n),ap(n.stateNode,n.type,n.memoizedProps),ha=t,ln=i;break;case 5:ea||Pa(n,a),ds(n);case 6:if(n.tag===6&&ds(n),t=ha,i=ln,ha=null,_n(e,a,n),ha=t,ln=i,ha!==null)if(ln)try{(ha.nodeType===9?ha.body:ha.nodeName==="HTML"?ha.ownerDocument.body:ha).removeChild(n.stateNode),Qe=!0}catch(s){ta(n,a,s)}else try{ha.removeChild(n.stateNode),Qe=!0}catch(s){ta(n,a,s)}break;case 18:ha!==null&&(ln?(e=ha,Bh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),yi(e)):Bh(ha,n.stateNode));break;case 4:t=ha,i=ln,ha=n.stateNode.containerInfo,ln=!0,_n(e,a,n),ha=t,ln=i;break;case 0:case 11:case 14:case 15:Ut(2,n,a),ea||Ut(4,n,a),_n(e,a,n);break;case 1:ea||(Pa(n,a),t=n.stateNode,typeof t.componentWillUnmount=="function"&&zm(n,a,t)),_n(e,a,n);break;case 21:_n(e,a,n);break;case 22:ea=(t=ea)||n.memoizedState!==null,_n(e,a,n),ea=t;break;case 30:Pa(n,a),_n(e,a,n);break;case 7:ea||Pa(n,a),_n(e,a,n);break;default:_n(e,a,n)}}function Jm(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{yi(e)}catch(n){ta(a,a.return,n)}}}function Wm(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{yi(e)}catch(n){ta(a,a.return,n)}}function $y(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Km),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Km),a;default:throw Error(u(435,e.tag))}}function Hr(e,a){var n=$y(e);a.forEach(function(t){if(!n.has(t)){n.add(t);var i=lb.bind(null,e,t);t.then(i,i)}})}function en(e,a,n){var t=a.deletions;if(t!==null)for(var i=0;i<t.length;i++){var s=t[i],o=e,f=a,v=f;e:for(;v!==null;){switch(v.tag){case 27:if(Bt(v.type)){ha=v.stateNode,ln=!1;break e}break;case 5:ha=v.stateNode,ln=!1;break e;case 3:case 4:ha=v.stateNode.containerInfo,ln=!0;break e}v=v.return}if(ha===null)throw Error(u(160));Zm(o,f,s),ha=null,ln=!1,o=s.alternate,o!==null&&(o.return=null),s.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)eh(a,e,n),a=a.sibling}var Un=null;function eh(e,a,n){var t=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(var s=0;s<t.length;s++){var o=t[s];o.ref.impl=o.nextImpl}en(a,e,n),an(e),i&4&&(Ut(3,e,e.return),cs(3,e),Ut(5,e,e.return));break;case 1:en(a,e,n),an(e),i&512&&(ea||t===null||Pa(t,t.return)),i&64&&Ca&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:if(s=Un,en(a,e,n),an(e),i&512&&(ea||t===null||Pa(t,t.return)),i&4)if(i=t!==null?t.memoizedState:null,n=e.memoizedState,t===null)if(n===null)if(e.stateNode===null)if(Ca)e.stateNode=zh(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,n=e.memoizedProps,i=s.ownerDocument||s;a:switch(a){case"title":t=i.getElementsByTagName("title")[0],(!t||t[Jt]||t[ma]||t.namespaceURI==="http://www.w3.org/2000/svg"||t.hasAttribute("itemprop"))&&(t=i.createElement(a),i.head.insertBefore(t,i.querySelector("head > title"))),qa(t,a,n),t[ma]=e,Na(t),a=t;break e;case"link":if(s=rp("link","href",i).get(a+(n.href||""))){for(o=0;o<s.length;o++)if(t=s[o],t.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&t.getAttribute("rel")===(n.rel==null?null:n.rel)&&t.getAttribute("title")===(n.title==null?null:n.title)&&t.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(o,1);break a}}t=i.createElement(a),qa(t,a,n),i.head.appendChild(t);break;case"meta":if(s=rp("meta","content",i).get(a+(n.content||""))){for(o=0;o<s.length;o++)if(t=s[o],t.getAttribute("content")===(n.content==null?null:""+n.content)&&t.getAttribute("name")===(n.name==null?null:n.name)&&t.getAttribute("property")===(n.property==null?null:n.property)&&t.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&t.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(o,1);break a}}t=i.createElement(a),qa(t,a,n),i.head.appendChild(t);break;default:throw Error(u(468,a))}t[ma]=e,Na(t),a=t}e.stateNode=a}else Ca||Yc(s,e.type,e.stateNode);else e.stateNode=sp(s,n,e.memoizedProps);else i!==n?(i===null?(a=t.stateNode,a===null||ea||a.parentNode.removeChild(a)):i.count--,n===null?Ca||Yc(s,e.type,e.stateNode):sp(s,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Wo(e,e.memoizedProps,t.memoizedProps);break;case 27:en(a,e,n),an(e),i&512&&(ea||t===null||Pa(t,t.return)),t!==null&&i&4&&Wo(e,e.memoizedProps,t.memoizedProps);break;case 5:if(s=$n,$n=!1,en(a,e,n),$n=s,an(e),i&512&&(ea||t===null||Pa(t,t.return)),e.flags&32){a=e.stateNode;try{fe(a,""),Qe=!0}catch(C){ta(e,e.return,C)}}i&4&&e.stateNode!=null&&(a=e.memoizedProps,Wo(e,a,t!==null?t.memoizedProps:a)),i&1024&&(rc=!0);break;case 6:if(en(a,e,n),an(e),i&4){if(e.stateNode===null)throw Error(u(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a,Qe=!0}catch(C){ta(e,e.return,C)}}break;case 3:if(Qe=!1,tu=null,s=Un,Un=Ss(a.containerInfo),en(a,e,n),Un=s,an(e),i&4&&t!==null&&t.memoizedState.isDehydrated)try{yi(a.containerInfo)}catch(C){ta(e,e.return,C)}rc&&(rc=!1,ah(e)),Qe=!1;break;case 4:i=$n,$n=Ca,t=Mi(),s=Un,Un=Ss(e.stateNode.containerInfo),en(a,e,n),an(e),Un=s,Qe&&fs&&(Br=!0),Qe=t,$n=i;break;case 12:en(a,e,n),an(e);break;case 31:en(a,e,n),an(e),i&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Hr(e,a)));break;case 13:en(a,e,n),an(e),e.child.flags&8192&&e.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Vr=be()),i&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Hr(e,a)));break;case 22:s=e.memoizedState!==null,o=t!==null&&t.memoizedState!==null;var f=Ca,v=ea,E=$n;Ca=f||s,$n=E||s,ea=v||o,en(a,e,n),ea=v,$n=E,Ca=f,an(e),i&8192&&(a=e.stateNode,a._visibility=s?a._visibility&-2:a._visibility|1,!s||t===null||o||Ca||ea||(a=o||ea,n=Ca,t=ea,Ca=s||Ca,ea=a,Dt(e,2),Ca=n,ea=t),!s&&$n||oc(e,s)),i&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Hr(e,n))));break;case 19:en(a,e,n),an(e),i&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Hr(e,a)));break;case 30:i&512&&(ea||t===null||Pa(t,t.return)),i=Mi(),s=fs,o=(n&335544064)===n,f=e.memoizedProps,fs=o&&nt(f.default,f.update)!=="none",en(a,e,n),an(e),o&&t!==null&&Qe&&(e.flags|=4),fs=s,Qe=i;break;case 21:break;case 7:i&512&&(ea||t===null||Pa(t,t.return)),t&&t.stateNode!==null&&(t.stateNode._fragmentFiber=e);default:en(a,e,n),an(e)}}function an(e){var a=e.flags;if(a&2){try{for(var n,t=e.return;t!==null;){if(Fm(t)){n=t;break}t=t.return}t=null;for(var i=e.return;i!==null;){if(Zo(i)){var s=i.stateNode;t===null?t=[s]:t.push(s)}if(Qo(i))break;i=i.return}var o=t;if(n==null)throw Error(u(160));switch(n.tag){case 27:var f=n.stateNode,v=ec(e);Cr(e,v,f,o);break;case 5:var E=n.stateNode;n.flags&32&&(fe(E,""),n.flags&=-33);var C=ec(e);Cr(e,C,E,o);break;case 3:case 4:var P=n.stateNode.containerInfo,N=ec(e);ac(e,N,P,o);break;default:throw Error(u(161))}}catch(M){ta(e,e.return,M)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function ah(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;ah(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,gi=!0,a.reset(),gi=!1),e=e.sibling}}function Wl(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)nh(a,e),a=a.sibling;else $m(a)}function nh(e,a){var n=e.alternate;if(n===null)nc(e,!1);else switch(e.tag){case 3:if(uc=Kn=!1,Hm(),Wl(a,e),!Kn&&!Br){if(e=qn,e!==null)for(var t=0;t<e.length;t+=3){n=e[t];var i=e[t+1];Ph(n,e[t+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),uc=!0}qn=null;break;case 5:Wl(a,e);break;case 4:t=Kn,Kn=!1,Wl(a,e),Kn&&(Br=!0),Kn=t;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?nc(e,!1):Wl(a,e));break;case 30:t=Kn,i=Hm(),Kn=!1,Wl(a,e),Kn&&(e.flags|=4);var s=e.memoizedProps,o=e.stateNode;a=at(s,o),o=at(n.memoizedProps,o);var f=nt(s.default,s.update);f==="none"?a=!1:(s=n.memoizedState,n.memoizedState=null,n=e.child,tn=0,a=sc(e,n,a,o,f,s,!0),tn!==(s===null?0:s.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(si(e,e.memoizedProps.onUpdate),qn=i):i!==null&&(i.push.apply(i,qn),qn=i),Kn=(e.flags&32)!==0?!0:t;break;default:Wl(a,e)}}function Yn(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Ym(e,a.alternate,a),a=a.sibling}function Dt(e,a){for(e=e.child;e!==null;){var n=e,t=a;switch(n.tag){case 0:case 11:case 14:case 15:Ut(4,n,n.return),Dt(n,t);break;case 1:Pa(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&zm(n,n.return,i),Dt(n,t);break;case 27:(t&2)!==0&&ap(n.stateNode,n.type,n.memoizedProps);case 5:Pa(n,n.return),n.tag!==5&&n.tag!==27||ds(n),Dt(n,t);break;case 6:ds(n);break;case 26:Pa(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||ea||i.parentNode.removeChild(i),Dt(n,t);break;case 22:n.memoizedState===null&&Dt(n,t);break;case 30:Pa(n,n.return),Dt(n,t);break;case 7:Pa(n,n.return);default:Dt(n,t)}e=e.sibling}}function Dn(e,a,n){for(n=(a.subtreeFlags&8772)!==0?n:n&-2,a=a.child;a!==null;){var t=a.alternate,i=e,s=a,o=s.flags,f=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:Dn(i,s,n),cs(4,s);break;case 1:if(Dn(i,s,n),t=s,i=t.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(C){ta(t,t.return,C)}if(t=s,i=t.updateQueue,i!==null){var v=t.stateNode;try{var E=i.shared.hiddenCallbacks;if(E!==null)for(i.shared.hiddenCallbacks=null,i=0;i<E.length;i++)jf(E[i],v)}catch(C){ta(t,t.return,C)}}f&&o&64&&Cm(s),Pn(s,s.return);break;case 27:(n&2)!==0&&Bm(s);case 5:s.tag!==5&&s.tag!==27||Lm(s),Dn(i,s,n),f&&t===null&&o&4&&Jo(s),Pn(s,s.return);break;case 6:Lm(s);break;case 26:v=s.stateNode,s.memoizedState!==null||v===null||Ca||Yc(Ss(v.ownerDocument),s.type,v),Dn(i,s,n),f&&t===null&&o&4&&Jo(s),Pn(s,s.return);break;case 12:Dn(i,s,n);break;case 31:Dn(i,s,n),f&&o&4&&Jm(i,s);break;case 13:Dn(i,s,n),f&&o&4&&Wm(i,s);break;case 22:s.memoizedState===null&&Dn(i,s,n),Pn(s,s.return);break;case 30:Dn(i,s,n),Pn(s,s.return);break;case 7:Pn(s,s.return);default:Dn(i,s,n)}a=a.sibling}}function dc(e,a){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Zi(n))}function fc(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Zi(e))}function wn(e,a,n,t){var i=(n&335544064)===n;if(a.subtreeFlags&(i?10262:10256))for(a=a.child;a!==null;)th(e,a,n,t),a=a.sibling;else i&&Vm(a)}function th(e,a,n,t){var i=(n&335544064)===n;i&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Fr(a);var s=a.flags;switch(a.tag){case 0:case 11:case 15:wn(e,a,n,t),s&2048&&cs(9,a);break;case 1:wn(e,a,n,t);break;case 3:wn(e,a,n,t),i&&uc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,a.alternate!==null&&(s=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==s&&(a.refCount++,s!=null&&Zi(s)));break;case 12:if(s&2048){wn(e,a,n,t),s=a.stateNode;try{var o=a.memoizedProps,f=o.id,v=o.onPostCommit;typeof v=="function"&&v(f,a.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(E){ta(a,a.return,E)}}else wn(e,a,n,t);break;case 31:wn(e,a,n,t);break;case 13:wn(e,a,n,t);break;case 23:break;case 22:o=a.stateNode,f=a.alternate,a.memoizedState!==null?(i&&f!==null&&f.memoizedState===null&&Fr(f),o._visibility&2?wn(e,a,n,t):ms(e,a)):(i&&f!==null&&f.memoizedState!==null&&Fr(a),o._visibility&2?wn(e,a,n,t):(o._visibility|=2,ei(e,a,n,t,(a.subtreeFlags&10256)!==0||!1))),s&2048&&dc(f,a);break;case 24:wn(e,a,n,t),s&2048&&fc(a.alternate,a);break;case 30:i&&(s=a.alternate,s!==null&&(Vn(s.child,!0),Vn(a.child,!0))),wn(e,a,n,t);break;default:wn(e,a,n,t)}}function ei(e,a,n,t,i){for(i=i&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var s=e,o=a,f=n,v=t,E=o.flags;switch(o.tag){case 0:case 11:case 15:ei(s,o,f,v,i),cs(8,o);break;case 23:break;case 22:var C=o.stateNode;o.memoizedState!==null?C._visibility&2?ei(s,o,f,v,i):ms(s,o):(C._visibility|=2,ei(s,o,f,v,i)),i&&E&2048&&dc(o.alternate,o);break;case 24:ei(s,o,f,v,i),i&&E&2048&&fc(o.alternate,o);break;default:ei(s,o,f,v,i)}a=a.sibling}}function ms(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var n=e,t=a,i=t.flags;switch(t.tag){case 22:ms(n,t),i&2048&&dc(t.alternate,t);break;case 24:ms(n,t),i&2048&&fc(t.alternate,t);break;default:ms(n,t)}a=a.sibling}}var gl=8192;function yl(e,a,n){if(e.subtreeFlags&gl)for(e=e.child;e!==null;)lh(e,a,n),e=e.sibling}function lh(e,a,n){switch(e.tag){case 26:yl(e,a,n),e.flags&gl&&(e.memoizedState!==null?Jb(n,Un,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&dp(n,e)));break;case 5:yl(e,a,n),e.flags&gl&&(e=e.stateNode,(a&335544128)===a&&dp(n,e));break;case 3:case 4:var t=Un;Un=Ss(e.stateNode.containerInfo),yl(e,a,n),Un=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=gl,gl=16777216,yl(e,a,n),gl=t):yl(e,a,n));break;case 30:if((e.flags&gl)!==0&&(t=e.memoizedProps.name,t!=null&&t!=="auto")){var i=e.stateNode;i.paired=null,dn===null&&(dn=new Map),dn.set(t,i)}yl(e,a,n);break;default:yl(e,a,n)}}function ih(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function hs(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var t=a[n];za=t,rh(t,e)}ih(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)sh(e),e=e.sibling}function sh(e){switch(e.tag){case 0:case 11:case 15:hs(e),e.flags&2048&&Ut(9,e,e.return);break;case 3:hs(e);break;case 12:hs(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Pr(e)):hs(e);break;default:hs(e)}}function Pr(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var t=a[n];za=t,rh(t,e)}ih(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Ut(8,a,a.return),Pr(a);break;case 22:n=a.stateNode,n._visibility&2&&(n._visibility&=-3,Pr(a));break;default:Pr(a)}e=e.sibling}}function rh(e,a){for(;za!==null;){var n=za;switch(n.tag){case 0:case 11:case 15:Ut(8,n,a);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var t=n.memoizedState.cachePool.pool;t!=null&&t.refCount++}break;case 24:Zi(n.memoizedState.cache)}if(t=n.child,t!==null)t.return=n,za=t;else e:for(n=e;za!==null;){t=za;var i=t.sibling,s=t.return;if(Qm(t),t===n){za=null;break e}if(i!==null){i.return=s,za=i;break e}za=s}}}var Ky={getCacheForType:function(e){var a=Ba(Ta),n=a.data.get(e);return n===void 0&&(n=e(),a.data.set(e,n)),n},cacheSignal:function(){return Ba(Ta).controller.signal}},Yy=typeof WeakMap=="function"?WeakMap:Map,Je=0,ra=null,He=null,qe=0,na=0,fn=null,Mt=!1,ai=!1,mc=!1,dt=0,ka=0,Ct=0,bl=0,qr=0,mn=0,ni=0,ps=null,sn=null,hc=!1,Vr=0,uh=0,$r=1/0,Kr=null,zt=null,ga=0,Mn=null,vl=null,Xn=0,pc=0,gc=null,oh=null,ti=null,li=null,ii=null,gs=0,Yr=null;function hn(){return(Je&2)!==0&&qe!==0?qe&-qe:de.T!==null?Nc():Ui()}function ch(){if(mn===0)if((qe&536870912)===0||Fe){var e=Fa;Fa<<=1,(Fa&3932160)===0&&(Fa=262144),mn=e}else mn=536870912;return e=Ga.current,e!==null&&(e.flags|=32),mn}function si(e,a){if(a!=null){var n=e.stateNode,t=n.ref;t===null&&(t=n.ref=qh(at(e.memoizedProps,n))),li===null&&(li=[]),li.push(a.bind(null,t))}}function rn(e,a,n){(e===ra&&(na===2||na===9)||e.cancelPendingCommit!==null)&&(ri(e,0),Lt(e,qe,mn,!1)),Zn(e,n),((Je&2)===0||e!==ra)&&(e===ra&&((Je&2)===0&&(bl|=n),ka===4&&Lt(e,qe,mn,!1)),Qn(e))}function dh(e,a,n){if((Je&6)!==0)throw Error(u(327));var t=!n&&(a&127)===0&&(a&e.expiredLanes)===0||Xt(e,a),i=t?Zy(e,a):bc(e,a,!0),s=t;do{if(i===0){ai&&!t&&Lt(e,a,0,!1);break}else{if(n=e.current.alternate,s&&!Xy(n)){i=bc(e,a,!1),s=!1;continue}if(i===2){if(s=a,e.errorRecoveryDisabledLanes&s)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){a=o;e:{var f=e;i=ps;var v=f.current.memoizedState.isDehydrated;if(v&&(ri(f,o).flags|=256),o=bc(f,o,!1),o!==2&&o!==6){if(mc&&!v){f.errorRecoveryDisabledLanes|=s,bl|=s,i=4;break e}s=sn,sn=i,s!==null&&(sn===null?sn=s:sn.push.apply(sn,s))}i=o}if(s=!1,i!==2)continue}}if(i===1){ri(e,0),Lt(e,a,0,!0);break}e:{switch(t=e,s=i,s){case 0:case 1:throw Error(u(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:Lt(t,a,mn,!Mt);break e;case 2:sn=null;break;case 3:case 5:break;default:throw Error(u(329))}if((a&62914560)===a&&(i=Vr+300-be(),10<i)){if(Lt(t,a,mn,!Mt),Yt(t,0,!0)!==0)break e;Xn=a,t.timeoutHandle=zc(fh.bind(null,t,n,sn,Kr,hc,a,mn,bl,ni,Mt,s,"Throttled",-0,0),i);break e}fh(t,n,sn,Kr,hc,a,mn,bl,ni,Mt,s,null,-0,0)}}break}while(!0);Qn(e)}function fh(e,a,n,t,i,s,o,f,v,E,C,P,N,M){e.timeoutHandle=-1;var oe=a.subtreeFlags,ke=(s&335544064)===s;if(P=null,(ke||oe&8192||(oe&16785408)===16785408)&&(P={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bn},dn=null,lh(a,s,P),ke&&(oe=P,ke=e.containerInfo,ke=(ke.nodeType===9?ke:ke.ownerDocument).__reactViewTransition,ke!=null&&(oe.count++,oe.waitingForViewTransition=!0,oe=js.bind(oe),ke.finished.then(oe,oe))),oe=(s&62914560)===s?Vr-be():(s&4194048)===s?uh-be():0,oe=Wb(P,oe),oe!==null)){Xn=s,e.cancelPendingCommit=oe(kh.bind(null,e,a,s,n,t,i,o,f,v,E,C,P,null,N,M)),Lt(e,s,o,!E);return}kh(e,a,s,n,t,i,o,f,v,E,C,P)}function Xy(e){for(var a=e;;){var n=a.tag;if((n===0||n===11||n===15)&&a.flags&16384&&(n=a.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var t=0;t<n.length;t++){var i=n[t],s=i.getSnapshot;i=i.value;try{if(!on(s(),i))return!1}catch{return!1}}if(n=a.child,a.subtreeFlags&16384&&n!==null)n.return=a,a=n;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Lt(e,a,n,t){a=Ii(e,a),a&=~qr,a&=~bl,e.suspendedLanes|=a,e.pingedLanes&=~a,t&&(e.warmLanes|=a),t=e.expirationTimes;for(var i=a;0<i;){var s=31-Ia(i),o=1<<s;t[s]=-1,i&=~o}n!==0&&gt(e,n,a)}function Xr(){return(Je&6)===0?(ys(0),!1):!0}function yc(){if(He!==null){if(na===0)var e=He.return;else e=He,it=sl=null,wo(e),Kl=null,es=0,e=He;for(;e!==null;)Mm(e.alternate,e),e=e.return;He=null}}function ri(e,a){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,vb(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Xn=0,yc(),ra=e,He=n=tt(e.current,null),qe=a,na=0,fn=null,Mt=!1,ai=Xt(e,a),mc=!1,ni=mn=qr=bl=Ct=ka=0,sn=ps=null,hc=!1,dt=Ii(e,a),tr(),n}function mh(e,a){Ce=null,de.H=Rr,a===$l||a===hr?(a=kf(),na=3):a===fo?(a=kf(),na=4):na=a===Bo?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,fn=a,He===null&&(ka=1,Er(e,Sn(a,e.current)))}function hh(){var e=Ga.current;return e===null?!0:(qe&4194048)===qe?Ka===null:(qe&62914560)===qe||(qe&536870912)!==0?e===Ka:!1}function ph(){var e=de.H;return de.H=Rr,e===null?Rr:e}function gh(){var e=de.A;return de.A=Ky,e}function Qr(){ka=4,Mt||(qe&4194048)!==qe&&Ga.current!==null||(ai=!0),(Ct&134217727)===0&&(bl&134217727)===0||ra===null||Lt(ra,qe,mn,!1)}function bc(e,a,n){var t=Je;Je|=2;var i=ph(),s=gh();(ra!==e||qe!==a)&&(Kr=null,ri(e,a)),a=!1;var o=ka;e:do try{if(na!==0&&He!==null){var f=He,v=fn;switch(na){case 8:yc(),o=6;break e;case 3:case 2:case 9:case 6:Ga.current===null&&(a=!0);var E=na;if(na=0,fn=null,ui(e,f,v,E),n&&ai){o=0;break e}break;default:E=na,na=0,fn=null,ui(e,f,v,E)}}Qy(),o=ka;break}catch(C){mh(e,C)}while(!0);return a&&e.shellSuspendCounter++,it=sl=null,Je=t,de.H=i,de.A=s,He===null&&(ra=null,qe=0,tr()),o}function Qy(){for(;He!==null;)yh(He)}function Zy(e,a){var n=Je;Je|=2;var t=ph(),i=gh();ra!==e||qe!==a?(Kr=null,$r=be()+500,ri(e,a)):ai=Xt(e,a);e:do try{if(na!==0&&He!==null){a=He;var s=fn;a:switch(na){case 1:na=0,fn=null,ui(e,a,s,1);break;case 2:case 9:if(bf(s)){na=0,fn=null,bh(a);break}a=function(){na!==2&&na!==9||ra!==e||(na=7),Qn(e)},s.then(a,a);break e;case 3:na=7;break e;case 4:na=5;break e;case 7:bf(s)?(na=0,fn=null,bh(a)):(na=0,fn=null,ui(e,a,s,7));break;case 5:var o=null;switch(He.tag){case 26:o=He.memoizedState;case 5:case 27:var f=He;if(o?op(o):f.stateNode.complete){na=0,fn=null;var v=f.sibling;if(v!==null)He=v;else{var E=f.return;E!==null?(He=E,Zr(E)):He=null}break a}}na=0,fn=null,ui(e,a,s,5);break;case 6:na=0,fn=null,ui(e,a,s,6);break;case 8:yc(),ka=6;break e;default:throw Error(u(462))}}Jy();break}catch(C){mh(e,C)}while(!0);return it=sl=null,de.H=t,de.A=i,Je=n,He!==null?0:(ra=null,qe=0,tr(),ka)}function Jy(){for(;He!==null&&!ba();)yh(He)}function yh(e){var a=Um(e.alternate,e,dt);e.memoizedProps=e.pendingProps,a===null?Zr(e):He=a}function bh(e){var a=e,n=a.alternate;switch(a.tag){case 15:case 0:a=Nm(n,a,a.pendingProps,a.type,void 0,qe);break;case 11:a=Nm(n,a,a.pendingProps,a.type.render,a.ref,qe);break;case 5:wo(a);var t=a;t===Ma&&(Fe?(or(t),t.tag===5&&t.stateNode!=null&&(oa=t.stateNode)):(or(t),Fe=!0));default:Mm(n,a),a=He=rf(a,dt),a=Um(n,a,dt)}e.memoizedProps=e.pendingProps,a===null?Zr(e):He=a}function ui(e,a,n,t){it=sl=null,wo(a),Kl=null,es=0;var i=a.return;try{if(Fy(e,i,a,n,qe)){ka=1,Er(e,Sn(n,e.current)),He=null;return}}catch(s){if(i!==null)throw He=i,s;ka=1,Er(e,Sn(n,e.current)),He=null;return}a.flags&32768?(Fe||t===1?e=!0:ai||(qe&536870912)!==0?e=!1:(Mt=e=!0,(t===2||t===9||t===3||t===6)&&(t=Ga.current,t!==null&&t.tag===13&&(t.flags|=16384))),vh(a,e)):Zr(a)}function Zr(e){var a=e;do{if((a.flags&32768)!==0){vh(a,Mt);return}e=a.return;var n=Py(a.alternate,a,dt);if(n!==null){He=n;return}if(a=a.sibling,a!==null){He=a;return}He=a=e}while(a!==null);ka===0&&(ka=5)}function vh(e,a){do{var n=qy(e.alternate,e);if(n!==null){n.flags&=32767,He=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!a&&(e=e.sibling,e!==null)){He=e;return}He=e=n}while(e!==null);ka=6,He=null}function kh(e,a,n,t,i,s,o,f,v,E,C,P){e.cancelPendingCommit=null;do Jr();while(ga!==0);if((Je&6)!==0)throw Error(u(327));if(a!==null){if(a===e.current)throw Error(u(177));e===ra&&(He=ra=null,qe=0),vl=a,Mn=e,Xn=n,gc=i,oh=t,Wy(e,a,n,o,f,v,P)}}function Wy(e,a,n,t,i,s,o){var f=a.lanes|a.childLanes;if(pc=f,f|=Ju,Bs(e,n,f,t,i,s),li=null,(n&335544064)===n?(ii=Ty(e),t=10262):(ii=null,t=10256),(a.subtreeFlags&t)!==0||(a.flags&t)!==0?(e.callbackNode=null,e.callbackPriority=0,ib(Rn,function(){return xc(),null})):(e.callbackNode=null,e.callbackPriority=0),zr=!1,t=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||t){t=de.T,de.T=null,i=xe.p,xe.p=2,s=Je,Je|=4;try{Vy(e,a,n)}finally{Je=s,xe.p=i,de.T=t}}ga=1,zr?ti=wb(o,e.containerInfo,ii,vc,kc,ab,Sc,xc,eb):(vc(),kc(),Sc())}function eb(e){if(ga!==0){var a=Mn.onRecoverableError;a(e,{componentStack:null})}}function ab(){ga===3&&(ga=0,nh(vl,Mn),ga=4)}function vc(){if(ga===1){ga=0;var e=Mn,a=vl,n=Xn,t=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||t){t=de.T,de.T=null;var i=xe.p;xe.p=2;var s=Je;Je|=4;try{fs=Br=!1,eh(a,e,n),n=Dc;var o=Qd(e.containerInfo),f=n.focusedElem,v=n.selectionRange;if(o!==f&&f&&f.ownerDocument&&Xd(f.ownerDocument.documentElement,f)){if(v!==null&&Ku(f)){var E=v.start,C=v.end;if(C===void 0&&(C=E),"selectionStart"in f)f.selectionStart=E,f.selectionEnd=Math.min(C,f.value.length);else{var P=f.ownerDocument||document,N=P&&P.defaultView||window;if(N.getSelection){var M=N.getSelection(),oe=f.textContent.length,ke=Math.min(v.start,oe),ze=v.end===void 0?ke:Math.min(v.end,oe);!M.extend&&ke>ze&&(o=ze,ze=ke,ke=o);var R=Yd(f,ke),A=Yd(f,ze);if(R&&A&&(M.rangeCount!==1||M.anchorNode!==R.node||M.anchorOffset!==R.offset||M.focusNode!==A.node||M.focusOffset!==A.offset)){var U=P.createRange();U.setStart(R.node,R.offset),M.removeAllRanges(),ke>ze?(M.addRange(U),M.extend(A.node,A.offset)):(U.setEnd(A.node,A.offset),M.addRange(U))}}}}for(P=[],M=f;M=M.parentNode;)M.nodeType===1&&P.push({element:M,left:M.scrollLeft,top:M.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<P.length;f++){var H=P[f];H.element.scrollLeft=H.left,H.element.scrollTop=H.top}}gi=!!Uc,Dc=Uc=null}finally{Je=s,xe.p=i,de.T=t}}e.current=a,ga=2}}function kc(){if(ga===2){ga=0;var e=Mn,a=vl,n=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||n){n=de.T,de.T=null;var t=xe.p;xe.p=2;var i=Je;Je|=4;try{Ym(e,a.alternate,a)}finally{Je=i,xe.p=t,de.T=n}}ga=3}}function Sc(){if(ga===4||ga===3){ga=0;var e=ti;ti=null,K();var a=Mn,n=vl,t=Xn,i=oh,s=(t&335544064)===t?10262:10256;if((n.subtreeFlags&s)!==0||(n.flags&s)!==0?ga=5:(ga=0,vl=Mn=null,Sh(a,a.pendingLanes)),s=a.pendingLanes,s===0&&(zt=null),El(t),n=n.stateNode,fa&&typeof fa.onCommitFiberRoot=="function")try{fa.onCommitFiberRoot(Kt,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=de.T,s=xe.p,xe.p=2,de.T=null;try{for(var o=a.onRecoverableError,f=0;f<i.length;f++){var v=i[f];o(v.value,{componentStack:v.stack})}}finally{de.T=n,xe.p=s}}if(i=li,o=ii,ii=null,i!==null&&(li=null,o===null&&(o=[]),e!==null))for(v=0;v<i.length;v++)n=(0,i[v])(o),n!==void 0&&e.finished.finally(n);(Xn&3)!==0&&Jr(),Qn(a),s=a.pendingLanes,(t&261930)!==0&&(s&42)!==0?a===Yr?gs++:(gs=0,Yr=a):(gs=0,Yr=null),ys(0)}}function Sh(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Zi(a)))}function Jr(){return ti!==null&&(ti.skipTransition(),ti=null),vc(),kc(),Sc(),xc()}function xc(){if(ga!==5)return!1;var e=Mn,a=pc;pc=0;var n=El(Xn),t=de.T,i=xe.p;try{xe.p=32>n?32:n,de.T=null,n=gc,gc=null;var s=Mn,o=Xn;if(ga=0,vl=Mn=null,Xn=0,(Je&6)!==0)throw Error(u(331));var f=Je;if(Je|=4,sh(s.current),th(s,s.current,o,n),Je=f,ys(0,!1),fa&&typeof fa.onPostCommitFiberRoot=="function")try{fa.onPostCommitFiberRoot(Kt,s)}catch{}return!0}finally{xe.p=i,de.T=t,Sh(e,a)}}function xh(e,a,n){a=Sn(n,a),a=Fo(e.stateNode,a,2),e=Et(e,a,2),e!==null&&(Zn(e,2),Qn(e))}function ta(e,a,n){if(e.tag===3)xh(e,e,n);else for(;a!==null;){if(a.tag===3){xh(a,e,n);break}else if(a.tag===1){var t=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof t.componentDidCatch=="function"&&(zt===null||!zt.has(t))){e=Sn(n,e),n=bm(2),t=Et(a,n,2),t!==null&&(vm(n,t,a,e),Zn(t,2),Qn(t));break}}a=a.return}}function Ac(e,a,n){var t=e.pingCache;if(t===null){t=e.pingCache=new Yy;var i=new Set;t.set(a,i)}else i=t.get(a),i===void 0&&(i=new Set,t.set(a,i));i.has(n)||(mc=!0,i.add(n),e=nb.bind(null,e,a,n),a.then(e,e))}function nb(e,a,n){var t=e.pingCache;t!==null&&t.delete(a),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ra===e&&(qe&n)===n&&((ka===4||ka===3&&(qe&62914560)===qe&&300>be()-Vr)&&(Je&2)===0?ri(e,0):qr|=n,ni===qe&&(ni=0)),Qn(e)}function Ah(e,a){a===0&&(a=xa()),e=tl(e,a),e!==null&&(Zn(e,a),Qn(e))}function tb(e){var a=e.memoizedState,n=0;a!==null&&(n=a.retryLane),Ah(e,n)}function lb(e,a){var n=0;switch(e.tag){case 31:case 13:var t=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:t=e.stateNode;break;case 22:t=e.stateNode._retryCache;break;default:throw Error(u(314))}t!==null&&t.delete(a),Ah(e,n)}function ib(e,a){return ua(e,a)}var oi=null,ci=null,jc=!1,Wr=!1,wc=!1,Ft=0;function Qn(e){e!==ci&&e.next===null&&(ci===null?oi=ci=e:ci=ci.next=e),Wr=!0,jc||(jc=!0,rb())}function ys(e,a){if(!wc&&Wr){wc=!0;do for(var n=!1,t=oi;t!==null;){if(e!==0){var i=t.pendingLanes;if(i===0)var s=0;else{var o=t.suspendedLanes,f=t.pingedLanes;s=(1<<31-Ia(42|e)+1)-1,s&=i&~(o&~f),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,Th(t,s))}else s=qe,s=Yt(t,t===ra?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),(s&3)===0||Xt(t,s)||(n=!0,Th(t,s));t=t.next}while(n);wc=!1}}function sb(){jh()}function jh(){Wr=jc=!1;var e=0;Ft!==0&&bb()&&(e=Ft);for(var a=be(),n=null,t=oi;t!==null;){var i=t.next,s=wh(t,a);s===0?(t.next=null,n===null?oi=i:n.next=i,i===null&&(ci=n)):(n=t,(e!==0||(s&3)!==0)&&(Wr=!0)),t=i}ga!==0&&ga!==5||ys(e),Ft!==0&&(Ft=0)}function wh(e,a){for(var n=e.suspendedLanes,t=e.pingedLanes,i=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var o=31-Ia(s),f=1<<o,v=i[o];v===-1?((f&n)===0||(f&t)!==0)&&(i[o]=Fs(f,a)):v<=a&&(e.expiredLanes|=f),s&=~f}if(a=ra,n=qe,n=Yt(e,e===a?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),t=e.callbackNode,n===0||e===a&&(na===2||na===9)||e.cancelPendingCommit!==null)return t!==null&&t!==null&&$a(t),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Xt(e,n)){if(a=n&-n,a===e.callbackPriority)return a;switch(t!==null&&$a(t),El(n)){case 2:case 8:n=$t;break;case 32:n=Rn;break;case 268435456:n=Ri;break;default:n=Rn}return t=Nh.bind(null,e),n=ua(n,t),e.callbackPriority=a,e.callbackNode=n,a}return t!==null&&t!==null&&$a(t),e.callbackPriority=2,e.callbackNode=null,2}function Nh(e,a){if(ga!==0&&ga!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Jr()&&e.callbackNode!==n)return null;var t=qe;return t=Yt(e,e===ra?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),t===0?null:(dh(e,t,a),wh(e,be()),e.callbackNode!=null&&e.callbackNode===n?Nh.bind(null,e):null)}function Th(e,a){if(Jr())return null;dh(e,a,!0)}function rb(){kb(function(){(Je&6)!==0?ua(yn,sb):jh()})}function Nc(){if(Ft===0){var e=ol;e===0&&(e=un,un<<=1,(un&261888)===0&&(un=256)),Ft=e}return Ft}function Rh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Xs(e)}function ub(e,a,n,t,i){if(a==="submit"&&n&&n.stateNode===i){var s=Rh((i[Ge]||null).action),o=t.submitter;o&&(a=(a=o[Ge]||null)?Rh(a.formAction):o.getAttribute("formAction"),a!==null&&(s=a,o=null));var f=new Ws("action","action",null,t,i);e.push({event:f,listeners:[{instance:null,listener:function(){if(t.defaultPrevented){if(Ft!==0){var v=new FormData(i,o);Do(n,{pending:!0,data:v,method:i.method,action:s},null,v)}}else typeof s=="function"&&(f.preventDefault(),v=new FormData(i,o),Do(n,{pending:!0,data:v,method:i.method,action:s},s,v))},currentTarget:i}]})}}for(var Tc=0;Tc<Zu.length;Tc++){var Rc=Zu[Tc],ob=Rc.toLowerCase(),cb=Rc[0].toUpperCase()+Rc.slice(1);In(ob,"on"+cb)}In(Wd,"onAnimationEnd"),In(ef,"onAnimationIteration"),In(af,"onAnimationStart"),In("dblclick","onDoubleClick"),In("focusin","onFocus"),In("focusout","onBlur"),In(vy,"onTransitionRun"),In(ky,"onTransitionStart"),In(Sy,"onTransitionCancel"),In(nf,"onTransitionEnd"),vt("onMouseEnter",["mouseout","mouseover"]),vt("onMouseLeave",["mouseout","mouseover"]),vt("onPointerEnter",["pointerout","pointerover"]),vt("onPointerLeave",["pointerout","pointerover"]),Wn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Wn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Wn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Wn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Wn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Wn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),db=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bs));function Eh(e,a){a=(a&4)!==0;for(var n=0;n<e.length;n++){var t=e[n],i=t.event;t=t.listeners;e:{var s=void 0;if(a)for(var o=t.length-1;0<=o;o--){var f=t[o],v=f.instance,E=f.currentTarget;if(f=f.listener,v!==s&&i.isPropagationStopped())break e;s=f,i.currentTarget=E;try{s(i)}catch(C){nr(C)}i.currentTarget=null,s=v}else for(o=0;o<t.length;o++){if(f=t[o],v=f.instance,E=f.currentTarget,f=f.listener,v!==s&&i.isPropagationStopped())break e;s=f,i.currentTarget=E;try{s(i)}catch(C){nr(C)}i.currentTarget=null,s=v}}}}function Pe(e,a){var n=a[Zt];n===void 0&&(n=a[Zt]=new Set);var t=e+"__bubble";n.has(t)||(Oh(a,e,2,!1),n.add(t))}function Ec(e,a,n){var t=0;a&&(t|=4),Oh(n,e,t,a)}var eu="_reactListening"+Math.random().toString(36).slice(2);function Oc(e){if(!e[eu]){e[eu]=!0,Ps.forEach(function(n){n!=="selectionchange"&&(db.has(n)||Ec(n,!1,e),Ec(n,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[eu]||(a[eu]=!0,Ec("selectionchange",!1,a))}}function Oh(e,a,n,t){switch(vp(a)){case 2:var i=tv;break;case 8:i=lv;break;default:i=Qc}n=i.bind(null,a,n,e),i=void 0,!zu||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(i=!0),t?i!==void 0?e.addEventListener(a,n,{capture:!0,passive:i}):e.addEventListener(a,n,!0):i!==void 0?e.addEventListener(a,n,{passive:i}):e.addEventListener(a,n,!1)}function Ic(e,a,n,t,i){var s=t;if((a&1)===0&&(a&2)===0&&t!==null)e:for(;;){if(t===null)return;var o=t.tag;if(o===3||o===4){var f=t.stateNode.containerInfo;if(f===i)break;if(o===4)for(o=t.return;o!==null;){var v=o.tag;if((v===3||v===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;f!==null;){if(o=Jn(f),o===null)return;if(v=o.tag,v===5||v===6||v===26||v===27){t=s=o;continue e}f=f.parentNode}}t=t.return}Ed(function(){var E=s,C=Mu(n),P=[];e:{var N=tf.get(e);if(N!==void 0){var M=Ws,oe=e;switch(e){case"keypress":if(Zs(n)===0)break e;case"keydown":case"keyup":M=Xg;break;case"focusin":oe="focus",M=Gu;break;case"focusout":oe="blur",M=Gu;break;case"beforeblur":case"afterblur":M=Gu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":M=_d;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":M=zg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":M=ey;break;case Wd:case ef:case af:M=Bg;break;case nf:M=ny;break;case"scroll":case"scrollend":M=Mg;break;case"wheel":M=ly;break;case"copy":case"cut":case"paste":M=Hg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":M=Dd;break;case"submit":M=Jg;break;case"toggle":case"beforetoggle":M=sy}var ke=(a&4)!==0,ze=!ke&&(e==="scroll"||e==="scrollend"),R=ke?N!==null?N+"Capture":null:N;ke=[];for(var A=E,U;A!==null;){var H=A;if(U=H.stateNode,H=H.tag,H!==5&&H!==26&&H!==27||U===null||R===null||(H=Bi(A,R),H!=null&&ke.push(vs(A,H,U))),ze)break;A=A.return}0<ke.length&&(N=new M(N,oe,null,n,C),P.push({event:N,listeners:ke}))}}if((a&7)===0){e:{if(M=e==="mouseover"||e==="pointerover",N=e==="mouseout"||e==="pointerout",M&&n!==Du&&(oe=n.relatedTarget||n.fromElement)&&(Jn(oe)||oe[Ln]))break e;(N||M)&&(oe=C.window===C?C:(M=C.ownerDocument)?M.defaultView||M.parentWindow:window,N?(M=n.relatedTarget||n.toElement,N=E,M=M?Jn(M):null,M!==null&&(ze=y(M),ke=M.tag,M!==ze||ke!==5&&ke!==27&&ke!==6)&&(M=null)):(N=null,M=E),N!==M&&(ke=_d,H="onMouseLeave",R="onMouseEnter",A="mouse",(e==="pointerout"||e==="pointerover")&&(ke=Dd,H="onPointerLeave",R="onPointerEnter",A="pointer"),ze=N==null?oe:Wt(N),U=M==null?oe:Wt(M),oe=new ke(H,A+"leave",N,n,C),oe.target=ze,oe.relatedTarget=U,H=null,Jn(C)===E&&(ke=new ke(R,A+"enter",M,n,C),ke.target=U,ke.relatedTarget=ze,H=ke),ze=H,ke=N&&M?re(N,M,fb):null,N!==null&&Ih(P,oe,N,ke,!1),M!==null&&ze!==null&&Ih(P,ze,M,ke,!0)))}e:{if(N=E?Wt(E):window,M=N.nodeName&&N.nodeName.toLowerCase(),M==="select"||M==="input"&&N.type==="file")var ye=Hd;else if(Bd(N))if(Pd)ye=gy;else{ye=hy;var Ve=my}else M=N.nodeName,!M||M.toLowerCase()!=="input"||N.type!=="checkbox"&&N.type!=="radio"?E&&Fi(E.elementType)&&(ye=Hd):ye=py;if(ye&&(ye=ye(e,E))){Gd(P,ye,n,C);break e}Ve&&Ve(e,N,E)}switch(Ve=E?Wt(E):window,e){case"focusin":(Bd(Ve)||Ve.contentEditable==="true")&&(Ll=Ve,Yu=E,Yi=null);break;case"focusout":Yi=Yu=Ll=null;break;case"mousedown":Xu=!0;break;case"contextmenu":case"mouseup":case"dragend":Xu=!1,Zd(P,n,C);break;case"selectionchange":if(by)break;case"keydown":case"keyup":Zd(P,n,C)}var Ae;if(Pu)e:{switch(e){case"compositionstart":var Oe="onCompositionStart";break e;case"compositionend":Oe="onCompositionEnd";break e;case"compositionupdate":Oe="onCompositionUpdate";break e}Oe=void 0}else zl?Ld(e,n)&&(Oe="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Oe="onCompositionStart");Oe&&(Md&&n.locale!=="ko"&&(zl||Oe!=="onCompositionStart"?Oe==="onCompositionEnd"&&zl&&(Ae=Od()):(kt=C,Lu="value"in kt?kt.value:kt.textContent,zl=!0)),Ve=au(E,Oe),0<Ve.length&&(Oe=new Ud(Oe,e,null,n,C),P.push({event:Oe,listeners:Ve}),Ae?Oe.data=Ae:(Ae=Fd(n),Ae!==null&&(Oe.data=Ae)))),(Ae=uy?oy(e,n):cy(e,n))&&(Oe=au(E,"onBeforeInput"),0<Oe.length&&(Ve=new Ud("onBeforeInput","beforeinput",null,n,C),P.push({event:Ve,listeners:Oe}),Ve.data=Ae)),ub(P,e,E,n,C)}Eh(P,a)})}function vs(e,a,n){return{instance:e,listener:a,currentTarget:n}}function au(e,a){for(var n=a+"Capture",t=[];e!==null;){var i=e,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=Bi(e,n),i!=null&&t.unshift(vs(e,i,s)),i=Bi(e,a),i!=null&&t.push(vs(e,i,s))),e.tag===3)return t;e=e.return}return[]}function fb(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ih(e,a,n,t,i){for(var s=a._reactName,o=[];n!==null&&n!==t;){var f=n,v=f.alternate,E=f.stateNode;if(f=f.tag,v!==null&&v===t)break;f!==5&&f!==26&&f!==27||E===null||(v=E,i?(E=Bi(n,s),E!=null&&o.unshift(vs(n,E,v))):i||(E=Bi(n,s),E!=null&&o.push(vs(n,E,v)))),n=n.return}o.length!==0&&e.push({event:a,listeners:o})}var mb=/\r\n?/g,hb=/\u0000|\uFFFD/g;function _h(e){return(typeof e=="string"?e:""+e).replace(mb,`
`).replace(hb,"")}function Uh(e,a){return a=_h(a),_h(e)===a}function la(e,a,n,t,i,s){switch(n){case"children":if(typeof t=="string")a==="body"||a==="textarea"&&t===""||fe(e,t);else if(typeof t=="number"||typeof t=="bigint")a!=="body"&&fe(e,""+t);else return;break;case"className":_l(e,"class",t);break;case"tabIndex":_l(e,"tabindex",t);break;case"dir":case"role":case"viewBox":case"width":case"height":_l(e,n,t);break;case"style":Fn(e,t,s);return;case"data":if(a!=="object"){_l(e,"data",t);break}case"src":case"href":if(t===""&&(a!=="a"||n!=="href")){e.removeAttribute(n);break}if(t==null||typeof t=="function"||typeof t=="symbol"||typeof t=="boolean"){e.removeAttribute(n);break}t=Xs(t),e.setAttribute(n,t);break;case"action":case"formAction":if(typeof t=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(a!=="input"&&la(e,a,"name",i.name,i,null),la(e,a,"formEncType",i.formEncType,i,null),la(e,a,"formMethod",i.formMethod,i,null),la(e,a,"formTarget",i.formTarget,i,null)):(la(e,a,"encType",i.encType,i,null),la(e,a,"method",i.method,i,null),la(e,a,"target",i.target,i,null)));if(t==null||typeof t=="symbol"||typeof t=="boolean"){e.removeAttribute(n);break}t=Xs(t),e.setAttribute(n,t);break;case"onClick":t!=null&&(e.onclick=Bn);return;case"onScroll":t!=null&&Pe("scroll",e);return;case"onScrollEnd":t!=null&&Pe("scrollend",e);return;case"dangerouslySetInnerHTML":if(t!=null){if(typeof t!="object"||!("__html"in t))throw Error(u(61));if(n=t.__html,n!=null){if(i.children!=null)throw Error(u(60));(s!=null?s.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=t&&typeof t!="function"&&typeof t!="symbol";break;case"muted":e.muted=t&&typeof t!="function"&&typeof t!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(t==null||typeof t=="function"||typeof t=="boolean"||typeof t=="symbol"){e.removeAttribute("xlink:href");break}n=Xs(t),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":t!=null&&typeof t!="function"&&typeof t!="symbol"?e.setAttribute(n,t):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":t&&typeof t!="function"&&typeof t!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":t===!0?e.setAttribute(n,""):t!==!1&&t!=null&&typeof t!="function"&&typeof t!="symbol"?e.setAttribute(n,t):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":t!=null&&typeof t!="function"&&typeof t!="symbol"&&!isNaN(t)&&1<=t?e.setAttribute(n,t):e.removeAttribute(n);break;case"rowSpan":case"start":t==null||typeof t=="function"||typeof t=="symbol"||isNaN(t)?e.removeAttribute(n):e.setAttribute(n,t);break;case"popover":Pe("beforetoggle",e),Pe("toggle",e),el(e,"popover",t);break;case"xlinkActuate":En(e,"http://www.w3.org/1999/xlink","xlink:actuate",t);break;case"xlinkArcrole":En(e,"http://www.w3.org/1999/xlink","xlink:arcrole",t);break;case"xlinkRole":En(e,"http://www.w3.org/1999/xlink","xlink:role",t);break;case"xlinkShow":En(e,"http://www.w3.org/1999/xlink","xlink:show",t);break;case"xlinkTitle":En(e,"http://www.w3.org/1999/xlink","xlink:title",t);break;case"xlinkType":En(e,"http://www.w3.org/1999/xlink","xlink:type",t);break;case"xmlBase":En(e,"http://www.w3.org/XML/1998/namespace","xml:base",t);break;case"xmlLang":En(e,"http://www.w3.org/XML/1998/namespace","xml:lang",t);break;case"xmlSpace":En(e,"http://www.w3.org/XML/1998/namespace","xml:space",t);break;case"is":el(e,"is",t);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Ug.get(n)||n,el(e,n,t);else return}Qe=!0}function _c(e,a,n,t,i,s){switch(n){case"style":Fn(e,t,s);return;case"dangerouslySetInnerHTML":if(t!=null){if(typeof t!="object"||!("__html"in t))throw Error(u(61));if(n=t.__html,n!=null){if(i.children!=null)throw Error(u(60));(s!=null?s.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof t=="string")fe(e,t);else if(typeof t=="number"||typeof t=="bigint")fe(e,""+t);else return;break;case"onScroll":t!=null&&Pe("scroll",e);return;case"onScrollEnd":t!=null&&Pe("scrollend",e);return;case"onClick":t!=null&&(e.onclick=Bn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!qs.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),s=n.slice(2,i?n.length-7:void 0),a=e[Ge]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(s,a,i),typeof t=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(s,t,i);break e}Qe=!0,n in e?e[n]=t:t===!0?e.setAttribute(n,""):el(e,n,t)}return}Qe=!0}function qa(e,a,n){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Pe("error",e),Pe("load",e);var t=!1,i=!1,s;for(s in n)if(n.hasOwnProperty(s)){var o=n[s];if(o!=null)switch(s){case"src":t=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,a));default:la(e,a,s,o,n,null)}}i&&la(e,a,"srcSet",n.srcSet,n,null),t&&la(e,a,"src",n.src,n,null);return;case"input":Pe("invalid",e);var f=s=o=i=null,v=null,E=null;for(t in n)if(n.hasOwnProperty(t)){var C=n[t];if(C!=null)switch(t){case"name":i=C;break;case"type":o=C;break;case"checked":v=C;break;case"defaultChecked":E=C;break;case"value":s=C;break;case"defaultValue":f=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(u(137,a));break;default:la(e,a,t,C,n,null)}}Li(e,s,f,v,E,o,i,!1);return;case"select":Pe("invalid",e),t=o=s=null;for(i in n)if(n.hasOwnProperty(i)&&(f=n[i],f!=null))switch(i){case"value":s=f;break;case"defaultValue":o=f;break;case"multiple":t=f;default:la(e,a,i,f,n,null)}a=s,n=o,e.multiple=!!t,a!=null?h(e,!!t,a,!1):n!=null&&h(e,!!t,n,!0);return;case"textarea":Pe("invalid",e),s=i=t=null;for(o in n)if(n.hasOwnProperty(o)&&(f=n[o],f!=null))switch(o){case"value":t=f;break;case"defaultValue":i=f;break;case"children":s=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(u(91));break;default:la(e,a,o,f,n,null)}ge(e,t,i,s);return;case"option":for(v in n)if(n.hasOwnProperty(v)&&(t=n[v],t!=null))switch(v){case"selected":e.selected=t&&typeof t!="function"&&typeof t!="symbol";break;default:la(e,a,v,t,n,null)}return;case"dialog":Pe("beforetoggle",e),Pe("toggle",e),Pe("cancel",e),Pe("close",e);break;case"iframe":case"object":Pe("load",e);break;case"video":case"audio":for(t=0;t<bs.length;t++)Pe(bs[t],e);break;case"image":Pe("error",e),Pe("load",e);break;case"details":Pe("toggle",e);break;case"embed":case"source":case"link":Pe("error",e),Pe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(E in n)if(n.hasOwnProperty(E)&&(t=n[E],t!=null))switch(E){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,a));default:la(e,a,E,t,n,null)}return;default:if(Fi(a)){for(C in n)n.hasOwnProperty(C)&&(t=n[C],t!==void 0&&_c(e,a,C,t,n,void 0));return}}for(f in n)n.hasOwnProperty(f)&&(t=n[f],t!=null&&la(e,a,f,t,n,null))}var pb={};function gb(e,a,n,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,o=null,f=null,v=null,E=null,C=null;for(M in n){var P=n[M];if(n.hasOwnProperty(M)&&P!=null)switch(M){case"checked":break;case"value":break;case"defaultValue":v=P;default:t.hasOwnProperty(M)||la(e,a,M,null,t,P)}}for(var N in t){var M=t[N];if(P=n[N],t.hasOwnProperty(N)&&(M!=null||P!=null))switch(N){case"type":M!==P&&(Qe=!0),s=M;break;case"name":M!==P&&(Qe=!0),i=M;break;case"checked":M!==P&&(Qe=!0),E=M;break;case"defaultChecked":M!==P&&(Qe=!0),C=M;break;case"value":M!==P&&(Qe=!0),o=M;break;case"defaultValue":M!==P&&(Qe=!0),f=M;break;case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(u(137,a));break;default:M!==P&&la(e,a,N,M,t,P)}}Ul(e,o,f,v,E,C,s,i);return;case"select":M=o=f=N=null;for(s in n)if(v=n[s],n.hasOwnProperty(s)&&v!=null)switch(s){case"value":break;case"multiple":M=v;default:t.hasOwnProperty(s)||la(e,a,s,null,t,v)}for(i in t)if(s=t[i],v=n[i],t.hasOwnProperty(i)&&(s!=null||v!=null))switch(i){case"value":s!==v&&(Qe=!0),N=s;break;case"defaultValue":s!==v&&(Qe=!0),f=s;break;case"multiple":s!==v&&(Qe=!0),o=s;default:s!==v&&la(e,a,i,s,t,v)}a=f,n=o,t=M,N!=null?h(e,!!n,N,!1):!!t!=!!n&&(a!=null?h(e,!!n,a,!0):h(e,!!n,n?[]:"",!1));return;case"textarea":M=N=null;for(f in n)if(i=n[f],n.hasOwnProperty(f)&&i!=null&&!t.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:la(e,a,f,null,t,i)}for(o in t)if(i=t[o],s=n[o],t.hasOwnProperty(o)&&(i!=null||s!=null))switch(o){case"value":i!==s&&(Qe=!0),N=i;break;case"defaultValue":i!==s&&(Qe=!0),M=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(u(91));break;default:i!==s&&la(e,a,o,i,t,s)}$(e,N,M);return;case"option":for(var oe in n)if(N=n[oe],n.hasOwnProperty(oe)&&N!=null&&!t.hasOwnProperty(oe))switch(oe){case"selected":e.selected=!1;break;default:la(e,a,oe,null,t,N)}for(v in t)if(N=t[v],M=n[v],t.hasOwnProperty(v)&&N!==M&&(N!=null||M!=null))switch(v){case"selected":N!==M&&(Qe=!0),e.selected=N&&typeof N!="function"&&typeof N!="symbol";break;default:la(e,a,v,N,t,M)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ke in n)N=n[ke],n.hasOwnProperty(ke)&&N!=null&&!t.hasOwnProperty(ke)&&la(e,a,ke,null,t,N);for(E in t)if(N=t[E],M=n[E],t.hasOwnProperty(E)&&N!==M&&(N!=null||M!=null))switch(E){case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(u(137,a));break;default:la(e,a,E,N,t,M)}return;default:if(Fi(a)){for(var ze in n)N=n[ze],n.hasOwnProperty(ze)&&N!==void 0&&!t.hasOwnProperty(ze)&&_c(e,a,ze,void 0,t,N);for(C in t)N=t[C],M=n[C],!t.hasOwnProperty(C)||N===M||N===void 0&&M===void 0||_c(e,a,C,N,t,M);return}}for(var R in n)N=n[R],n.hasOwnProperty(R)&&N!=null&&!t.hasOwnProperty(R)&&la(e,a,R,null,t,N);for(P in t)N=t[P],M=n[P],!t.hasOwnProperty(P)||N===M||N==null&&M==null||la(e,a,P,N,t,M)}function Dh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yb(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,n=performance.getEntriesByType("resource"),t=0;t<n.length;t++){var i=n[t],s=i.transferSize,o=i.initiatorType,f=i.duration;if(s&&f&&Dh(o)){for(o=0,f=i.responseEnd,t+=1;t<n.length;t++){var v=n[t],E=v.startTime;if(E>f)break;var C=v.transferSize,P=v.initiatorType;C&&Dh(P)&&(v=v.responseEnd,o+=C*(v<f?1:(f-E)/(v-E)))}if(--t,a+=8*(s+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Uc=null,Dc=null;function ks(e){return e.nodeType===9?e:e.ownerDocument}function Mh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ch(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function zh(e,a,n,t){return n=ks(n).createElement(e),n[ma]=t,n[Ge]=a,qa(n,e,a),Na(n),n}function Mc(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var Cc=null;function bb(){var e=window.event;return e&&e.type==="popstate"?e===Cc?!1:(Cc=e,!0):(Cc=null,!1)}var zc=typeof setTimeout=="function"?setTimeout:void 0,vb=typeof clearTimeout=="function"?clearTimeout:void 0,Lh=typeof Promise=="function"?Promise:void 0,Fh=typeof requestAnimationFrame=="function"?requestAnimationFrame:zc,kb=typeof queueMicrotask=="function"?queueMicrotask:typeof Lh<"u"?function(e){return Lh.resolve(null).then(e).catch(Sb)}:zc;function Sb(e){setTimeout(function(){throw e})}function Bt(e){return e==="head"}function Bh(e,a){var n=a,t=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(t===0){e.removeChild(i),yi(a);return}t--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")t++;else if(n==="html")Vc(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Vc(n);for(var s=n.firstChild;s;){var o=s.nextSibling,f=s.nodeName;s[Jt]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=o}}else n==="body"&&Vc(e.ownerDocument.body);n=i}while(n);yi(a)}function Gh(e,a){var n=e;e=0;do{var t=n.nextSibling;if(n.nodeType===1?a?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(a?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),t&&t.nodeType===8)if(n=t.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=t}while(n)}function Hh(e,a,n){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(a=e.getClientRects(),a.length===1)var t=1;else for(var i=t=0;i<a.length;i++){var s=a[i];0<s.width&&0<s.height&&t++}t===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Ph(e,a){e=e.style,a=a.style;var n=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(n=a.display,e.display=n==null||typeof n=="boolean"?"":n,n=a.margin,n!=null?e.margin=n:(n=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function xb(e,a,n){return n=n.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Lc(e){var a=e.getBoundingClientRect(),n=getComputedStyle(e);return xb(a,n,e)}function Ab(e){return e.documentElement.clientHeight}function jb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function wb(e,a,n,t,i,s,o,f,v){var E=a.nodeType===9?a:a.ownerDocument;try{var C=E.startViewTransition({update:function(){var N=E.defaultView,M=N.navigation&&N.navigation.transition,oe=E.fonts.status;t();var ke=[];if(oe==="loaded"&&(Ab(E),E.fonts.status==="loading"&&ke.push(E.fonts.ready)),oe=ke.length,e!==null)for(var ze=e.suspenseyImages,R=0,A=0;A<ze.length;A++){var U=ze[A];if(!U.complete){var H=U.getBoundingClientRect();if(0<H.bottom&&0<H.right&&H.top<N.innerHeight&&H.left<N.innerWidth){if(R+=cp(U),R>lu){ke.length=oe;break}U=new Promise(jb.bind(U)),ke.push(U)}}}if(0<ke.length)return N=Promise.race([Promise.all(ke),new Promise(function(ye){return setTimeout(ye,500)})]).then(i,i),(M?Promise.allSettled([M.finished,N]):N).then(s,s);if(i(),M)return M.finished.then(s,s);s()},types:n});E.__reactViewTransition=C;var P=[];return C.ready.then(function(){for(var N=E.documentElement.getAnimations({subtree:!0}),M=0;M<N.length;M++){var oe=N[M],ke=oe.effect,ze=ke.pseudoElement;if(ze!=null&&ze.startsWith("::view-transition")){P.push(oe),oe=ke.getKeyframes();for(var R=ze=void 0,A=!0,U=0;U<oe.length;U++){var H=oe[U],ye=H.width;if(ze===void 0)ze=ye;else if(ze!==ye){A=!1;break}if(ye=H.height,R===void 0)R=ye;else if(R!==ye){A=!1;break}delete H.width,delete H.height,H.transform==="none"&&delete H.transform}A&&ze!==void 0&&R!==void 0&&(ke.setKeyframes(oe),A=getComputedStyle(ke.target,ke.pseudoElement),A.width!==ze||A.height!==R)&&(A=oe[0],A.width=ze,A.height=R,A=oe[oe.length-1],A.width=ze,A.height=R,ke.setKeyframes(oe))}}o()},function(N){E.__reactViewTransition===C&&(E.__reactViewTransition=null);try{if(typeof N=="object"&&N!==null)switch(N.name){case"InvalidStateError":(N.message==="View transition was skipped because document visibility state is hidden."||N.message==="Skipping view transition because document visibility state has become hidden."||N.message==="Skipping view transition because viewport size changed."||N.message==="Transition was aborted because of invalid state")&&(N=null)}N!==null&&v(N)}finally{t(),i(),o()}}),C.finished.finally(function(){for(var N=0;N<P.length;N++)P[N].cancel();E.__reactViewTransition===C&&(E.__reactViewTransition=null),f()}),C}catch{return t(),i(),o(),null}}function kl(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}kl.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:se({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)},kl.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,n=e.getAnimations({subtree:!0}),t=[],i=0;i<n.length;i++){var s=n[i].effect;s!==null&&s.target===e&&s.pseudoElement===a&&t.push(n[i])}return t},kl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function qh(e){return{name:e,group:new kl("group",e),imagePair:new kl("image-pair",e),old:new kl("old",e),new:new kl("new",e)}}function pn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}pn.prototype.addEventListener=function(e,a,n){var t=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(t=n.signal||null,t!==null&&t.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if($h(s,e,a,n)===-1){var o=this,f=a;n!=null&&typeof n!="boolean"&&n.once===!0&&(f=function(v){o.removeEventListener(e,a,n),typeof a=="function"?a.call(this,v):a.handleEvent(v)}),t!==null&&(i=o.removeEventListener.bind(o,e,a,n),t.addEventListener("abort",i,{once:!0}),i=t.removeEventListener.bind(t,"abort",i)),t=di(n),s.push({type:e,listener:a,optionsOrUseCapture:n,attachedListener:f,cleanup:i}),g(this._fragmentFiber.child,!1,Nb,e,f,t)}this._eventListeners=s}};function Nb(e,a,n,t){return D(e).addEventListener(a,n,t),!1}pn.prototype.removeEventListener=function(e,a,n){var t=this._eventListeners;if(t!==null&&(a=$h(t,e,a,n),a!==-1)){var i=t[a];n=i.attachedListener;var s=i.cleanup;i=di(i.optionsOrUseCapture),g(this._fragmentFiber.child,!1,Tb,e,n,i),t.splice(a,1),s!==null&&s()}};function Tb(e,a,n,t){return D(e).removeEventListener(a,n,t),!1}function di(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Vh(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function $h(e,a,n,t){if(e.length===0)return-1;t=Vh(t);for(var i=0;i<e.length;i++){var s=e[i];if(s.type===a&&s.listener===n&&Vh(s.optionsOrUseCapture)===t)return i}return-1}pn.prototype.dispatchEvent=function(e){var a=T(this._fragmentFiber);if(a===null)return!0;a=D(a);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var t=a.nodeType===9?a.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var s=n[i];t.addEventListener(s.type,s.attachedListener,di(s.optionsOrUseCapture))}if(a.appendChild(t),e=t.dispatchEvent(e),n)for(i=0;i<n.length;i++)s=n[i],t.removeEventListener(s.type,s.attachedListener,di(s.optionsOrUseCapture));return a.removeChild(t),e}return a.dispatchEvent(e)},pn.prototype.focus=function(e){g(this._fragmentFiber.child,!0,Kh,e,void 0,void 0)};function Kh(e,a){return e.tag===6?!1:(e=D(e),Fb(e,a))}pn.prototype.focusLast=function(e){var a=[];g(this._fragmentFiber.child,!0,Fc,a,void 0,void 0);for(var n=a.length-1;0<=n&&!Kh(a[n],e);n--);};function Fc(e,a){return a.push(e),!1}pn.prototype.blur=function(){var e=T(this._fragmentFiber);e!==null&&(e=D(e),e=ks(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,Rb,e,void 0,void 0))};function Rb(e,a){return e.tag===6?!1:(e=D(e),e===a||e.contains(a)?(a.blur(),!0):!1)}pn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Eb,e,void 0,void 0)};function Eb(e,a){return e.tag===6||(e=D(e),a.observe(e)),!1}pn.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),g(this._fragmentFiber.child,!1,Ob,e,void 0,void 0);for(var n=a=0;n<Cn.length;n++){var t=Cn[n];t.fragmentInstance===this&&t.observer===e?e.unobserve(t.instance):Cn[a++]=t}Cn.length=a}};function Ob(e,a){return e.tag===6||(e=D(e),a.unobserve(e)),!1}var Cn=[],Bc=!1;function Ib(e,a,n){Cn.push({fragmentInstance:e,observer:a,instance:n}),Bc||(Bc=!0,Bb(function(){Bc=!1;var t=Cn;Cn=[];for(var i=0;i<t.length;i++){var s=t[i];s.observer.unobserve(s.instance)}}))}pn.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,_b,e,void 0,void 0),e};function _b(e,a){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),a.push.apply(a,n.getClientRects())}else e=D(e),a.push.apply(a,e.getClientRects());return!1}pn.prototype.getRootNode=function(e){var a=T(this._fragmentFiber);return a===null?this:D(a).getRootNode(e)},pn.prototype.compareDocumentPosition=function(e){var a=T(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];g(this._fragmentFiber.child,!1,Fc,n,void 0,void 0);var t=D(a);if(n.length===0){if(n=t,J(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(n=a)}a=this._fragmentFiber;var i=t=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:t&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Q(a)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=D(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=D(n[0]),i=D(n[n.length-1]);var s=J(this._fragmentFiber)?a.parentElement:t;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;t=s.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=a.compareDocumentPosition(e),f=i.compareDocumentPosition(e),v=o&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=t&&s&&o&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,a=t&&a===e||s&&i===e||v||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!t&&a===e||!s&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ub(a,this._fragmentFiber,n[0],n[n.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ub(e,a,n,t,i){var s=Jn(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===a||s.alternate===a)){n=!0;break e}s=s.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=i.ownerDocument,i===s||i===s.documentElement||i===s.body;e:{for(s=a,a=T(a);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==a&&s.alternate!==a)){s=!0;break e}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!s)&&!(a=s===n)&&(a=re(n,s,ae),a===null?a=!1:(g(a,!0,ie,s,n),s=le,le=null,a=s!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!s)&&!(a=s===t)&&(a=re(t,s,ae),a===null?a=!1:(g(a,!0,X,s,t),s=le,Z=le=null,a=s!==null)),a):!1}function Yh(e,a){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}pn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var a=[];g(this._fragmentFiber.child,!1,Fc,a,void 0,void 0);var n=e!==!1;if(a.length===0){var t=Q(this._fragmentFiber);if(t=n?t[1]||t[0]||T(this._fragmentFiber):t[0]||t[1],t===null)return;if(t.tag===6){e=D(t),Yh(e,n);return}if(t=D(t),t.nodeType!==9){if(t.nodeType===11){n="host"in t?t.host:null,n!==null&&n.scrollIntoView(e);return}t.scrollIntoView(e)}}for(t=n?a.length-1:0;t!==(n?-1:a.length);){var i=a[t];i.tag===6?(i=D(i),Yh(i,n)):D(i).scrollIntoView(e),t+=n?-1:1}};function Db(e,a){return e=D(e),Xh(e,a),!1}function Xh(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function Qh(e,a){var n=a._eventListeners;if(n!==null)for(var t=0;t<n.length;t++){var i=n[t];e.addEventListener(i.type,i.attachedListener,di(i.optionsOrUseCapture))}e.nodeType!==3&&(n=a._observers,n!==null&&n.forEach(function(s){for(var o=0,f=0;f<Cn.length;f++){var v=Cn[f];(v.fragmentInstance!==a||v.observer!==s||v.instance!==e)&&(Cn[o++]=v)}Cn.length=o,s.observe(e)}),Xh(e,a))}function Mb(e,a){var n=a._eventListeners;if(n!==null)for(var t=0;t<n.length;t++){var i=n[t];e.removeEventListener(i.type,i.attachedListener,di(i.optionsOrUseCapture))}e.nodeType!==3&&(n=a._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?Ib(a,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function Gc(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var n=a;switch(a=a.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Gc(n),Il(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Cb(e,a,n,t){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!t&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(t){if(!e[Jt])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=Nn(e.nextSibling),e===null)break}return null}function zb(e,a,n){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Nn(e.nextSibling),e===null))return null;return e}function Zh(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Nn(e.nextSibling),e===null))return null;return e}function Hc(e){return e.data==="$?"||e.data==="$~"}function Pc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Lb(e,a){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||n.readyState!=="loading")a();else{var t=function(){a(),n.removeEventListener("DOMContentLoaded",t)};n.addEventListener("DOMContentLoaded",t),e._reactRetry=t}}function Nn(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var qc=null;function Jh(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(a===0)return Nn(e.nextSibling);a--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||a++}e=e.nextSibling}return null}function Wh(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(a===0)return e;a--}else n!=="/$"&&n!=="/&"||a++}e=e.previousSibling}return null}function Fb(e,a){function n(){t=!0}if(e.ownerDocument.activeElement===e)return!0;var t=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return t}function Bb(e){Fh(function(){Fh(function(a){return e(a)})})}function ep(e,a,n){switch(a=ks(n),e){case"html":if(e=a.documentElement,!e)throw Error(u(452));return e;case"head":if(e=a.head,!e)throw Error(u(453));return e;case"body":if(e=a.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function ap(e,a,n){for(var t in n){var i=n[t];n.hasOwnProperty(t)&&i!=null&&la(e,a,t,null,pb,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Bn&&(e.onclick=null),Il(e)}function Vc(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Il(e)}var Tn=new Map,np=new Set;function Ss(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var ft=xe.d;xe.d={f:Gb,r:Hb,D:Pb,C:qb,L:Vb,m:$b,X:Yb,S:Kb,M:Xb};function Gb(){var e=ft.f(),a=Xr();return e||a}function Hb(e){var a=yt(e);a!==null&&a.tag===5&&a.type==="form"?lm(a):ft.r(e)}var fi=typeof document>"u"?null:document;function tp(e,a,n){var t=fi;if(t&&typeof a=="string"&&a){var i=Za(a);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),np.has(i)||(np.add(i),e={rel:e,crossOrigin:n,href:a},t.querySelector(i)===null&&(a=t.createElement("link"),qa(a,"link",e),Na(a),t.head.appendChild(a)))}}function Pb(e){ft.D(e),tp("dns-prefetch",e,null)}function qb(e,a){ft.C(e,a),tp("preconnect",e,a)}function Vb(e,a,n){ft.L(e,a,n);var t=fi;if(t&&e&&a){var i='link[rel="preload"][as="'+Za(a)+'"]';a==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+Za(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+Za(n.imageSizes)+'"]')):i+='[href="'+Za(e)+'"]';var s=i;switch(a){case"style":s=mi(e);break;case"script":s=hi(e)}if(!(Tn.has(s)||(e=se({rel:"preload",href:a==="image"&&n&&n.imageSrcSet?void 0:e,as:a},n),Tn.set(s,e),t.querySelector(i)!==null||a==="style"&&t.querySelector(xs(s))||a==="script"&&t.querySelector(As(s))))){var o=t.createElement("link");qa(o,"link",e),a==="style"&&(o[Ol]=!0,o.onload=o.onerror=function(){Hs(o)}),Na(o),t.head.appendChild(o)}}}function $b(e,a){ft.m(e,a);var n=fi;if(n&&e){var t=a&&typeof a.as=="string"?a.as:"script",i='link[rel="modulepreload"][as="'+Za(t)+'"][href="'+Za(e)+'"]',s=i;switch(t){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=hi(e)}if(!Tn.has(s)&&(e=se({rel:"modulepreload",href:e},a),Tn.set(s,e),n.querySelector(i)===null)){switch(t){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(As(s)))return}t=n.createElement("link"),qa(t,"link",e),Na(t),n.head.appendChild(t)}}}function Kb(e,a,n){ft.S(e,a,n);var t=fi;if(t&&e){var i=bt(t).hoistableStyles,s=mi(e);a=a||"default";var o=i.get(s);if(!o){var f={loading:0,preload:null};if(o=t.querySelector(xs(s)))f.loading=5;else{e=se({rel:"stylesheet",href:e,"data-precedence":a},n),(n=Tn.get(s))&&$c(e,n);var v=o=t.createElement("link");Na(v),qa(v,"link",e),v._p=new Promise(function(E,C){v.onload=E,v.onerror=C}),v.addEventListener("load",function(){f.loading|=1}),v.addEventListener("error",function(){f.loading|=2}),f.loading|=4,nu(o,a,t)}o={type:"stylesheet",instance:o,count:1,state:f},i.set(s,o)}}}function Yb(e,a){ft.X(e,a);var n=fi;if(n&&e){var t=bt(n).hoistableScripts,i=hi(e),s=t.get(i);s||(s=n.querySelector(As(i)),s||(e=se({src:e,async:!0},a),(a=Tn.get(i))&&Kc(e,a),s=n.createElement("script"),Na(s),qa(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},t.set(i,s))}}function Xb(e,a){ft.M(e,a);var n=fi;if(n&&e){var t=bt(n).hoistableScripts,i=hi(e),s=t.get(i);s||(s=n.querySelector(As(i)),s||(e=se({src:e,async:!0,type:"module"},a),(a=Tn.get(i))&&Kc(e,a),s=n.createElement("script"),Na(s),qa(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},t.set(i,s))}}function lp(e,a,n,t){var i=(i=$e.current)?Ss(i):null;if(!i)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=mi(n.href),a=bt(i).hoistableStyles,t=a.get(n),t||(t={type:"style",instance:null,count:0,state:null},a.set(n,t)),t):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=mi(n.href);var s=bt(i).hoistableStyles,o=s.get(e);if(o||(i=i.ownerDocument||i,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,o),(s=i.querySelector(xs(e)))?s._p||(o.instance=s,o.state.loading=5):(s=Tn.get(e),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Tn.set(e,s)),Qb(i,e,s,o.state))),a&&t===null)throw Error(u(528,""));return o}if(a&&t!==null)throw Error(u(529,""));return null;case"script":return a=n.async,n=n.src,typeof n=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(n=hi(n),a=bt(i).hoistableScripts,t=a.get(n),t||(t={type:"script",instance:null,count:0,state:null},a.set(n,t)),t):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function mi(e){return'href="'+Za(e)+'"'}function xs(e){return'link[rel="stylesheet"]['+e+"]"}function ip(e){return se({},e,{"data-precedence":e.precedence,precedence:null})}function Qb(e,a,n,t){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[Ol]!==!0){t.loading=1;return}}else a=e.createElement("link"),a[Ol]=!0,a.onload=a.onerror=Hs.bind(null,a),qa(a,"link",n),Na(a),e.head.appendChild(a);t.preload=a,a.addEventListener("load",function(){return t.loading|=1}),a.addEventListener("error",function(){return t.loading|=2})}function hi(e){return'[src="'+Za(e)+'"]'}function As(e){return"script[async]"+e}function sp(e,a,n){if(a.count++,a.instance===null)switch(a.type){case"style":var t=e.querySelector('style[data-href~="'+Za(n.href)+'"]');if(t)return a.instance=t,Na(t),t;var i=se({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return t=(e.ownerDocument||e).createElement("style"),Na(t),qa(t,"style",i),nu(t,n.precedence,e),a.instance=t;case"stylesheet":i=mi(n.href);var s=e.querySelector(xs(i));if(s)return a.state.loading|=4,a.instance=s,Na(s),s;t=ip(n),(i=Tn.get(i))&&$c(t,i),s=(e.ownerDocument||e).createElement("link"),Na(s);var o=s;return o._p=new Promise(function(f,v){o.onload=f,o.onerror=v}),qa(s,"link",t),a.state.loading|=4,nu(s,n.precedence,e),a.instance=s;case"script":return s=hi(n.src),(i=e.querySelector(As(s)))?(a.instance=i,Na(i),i):(t=n,(i=Tn.get(s))&&(t=se({},n),Kc(t,i)),e=e.ownerDocument||e,i=e.createElement("script"),Na(i),qa(i,"link",t),e.head.appendChild(i),a.instance=i);case"void":return null;default:throw Error(u(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(t=a.instance,a.state.loading|=4,nu(t,n.precedence,e));return a.instance}function nu(e,a,n){for(var t=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=t.length?t[t.length-1]:null,s=i,o=0;o<t.length;o++){var f=t[o];if(f.dataset.precedence===a)s=f;else if(s!==i)break}s?s.parentNode.insertBefore(e,s.nextSibling):(a=n.nodeType===9?n.head:n,a.insertBefore(e,a.firstChild))}function $c(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Kc(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var tu=null;function rp(e,a,n){if(tu===null){var t=new Map,i=tu=new Map;i.set(n,t)}else i=tu,t=i.get(n),t||(t=new Map,i.set(n,t));if(t.has(e))return t;for(t.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var s=n[i];if(!(s[Jt]||s[ma]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var o=s.getAttribute(a)||"";o=e+o;var f=t.get(o);f?f.push(s):t.set(o,[s])}}return t}function Yc(e,a,n){e=e.ownerDocument||e,e.head.insertBefore(n,a==="title"?e.querySelector("head > title"):null)}function Zb(e,a,n){if(n===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function up(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function op(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function cp(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function dp(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=cp(a),e.suspenseyImages.push(a)),e=ev.bind(e),a.decode().then(e,e))}function Jb(e,a,n,t){if(n.type==="stylesheet"&&(typeof t.media!="string"||matchMedia(t.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=mi(t.href),s=a.querySelector(xs(i));if(s){a=s._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=js.bind(e),a.then(e,e)),n.state.loading|=4,n.instance=s,Na(s);return}s=a.ownerDocument||a,t=ip(t),(i=Tn.get(i))&&$c(t,i),s=s.createElement("link"),Na(s);var o=s;o._p=new Promise(function(f,v){o.onload=f,o.onerror=v}),qa(s,"link",t),n.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,a),(a=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=js.bind(e),a.addEventListener("load",n),a.addEventListener("error",n))}}var lu=0;function Wb(e,a){return e.stylesheets&&e.count===0&&su(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var t=setTimeout(function(){if(e.stylesheets&&su(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+a);0<e.imgBytes&&lu===0&&(lu=62500*yb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&su(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>lu?50:800)+a);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(t),clearTimeout(i)}}:null}function fp(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)su(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function js(){this.count--,fp(this)}function ev(){this.imgCount--,fp(this)}var iu=null;function su(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,iu=new Map,a.forEach(av,e),iu=null,js.call(e))}function av(e,a){if(!(a.state.loading&4)){var n=iu.get(e);if(n)var t=n.get(null);else{n=new Map,iu.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var o=i[s];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(n.set(o.dataset.precedence,o),t=o)}t&&n.set(null,t)}i=a.instance,o=i.getAttribute("data-precedence"),s=n.get(o)||t,s===t&&n.set(null,i),n.set(o,i),this.count++,t=js.bind(this),i.addEventListener("load",t),i.addEventListener("error",t),s?s.parentNode.insertBefore(i,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),a.state.loading|=4}}var pi={$$typeof:Ee,Provider:null,Consumer:null,_currentValue:da,_currentValue2:da,_threadCount:0};function nv(e,a,n,t,i,s,o,f,v){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pt(0),this.hiddenUpdates=pt(null),this.identifierPrefix=t,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=v,this.transitionTypes=null,this.incompleteTransitions=new Map}function mp(e,a,n,t,i,s,o,f,v,E,C,P){return e=new nv(e,a,n,o,v,E,C,P,f),a=1,s===!0&&(a|=24),s=nn(3,null,null,a),e.current=s,s.stateNode=e,a=uo(),a.refCount++,e.pooledCache=a,a.refCount++,s.memoizedState={element:t,isDehydrated:n,cache:a},mo(s),e}function hp(e){return e?(e=Gl,e):Gl}function pp(e,a,n,t,i,s){i=hp(i),t.context===null?t.context=i:t.pendingContext=i,t=Rt(a),t.payload={element:n},s=s===void 0?null:s,s!==null&&(t.callback=s),n=Et(e,t,a),n!==null&&(rn(n,e,a),as(n,e,a))}function gp(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<a?n:a}}function Xc(e,a){gp(e,a),(e=e.alternate)&&gp(e,a)}function yp(e){if(e.tag===13||e.tag===31){var a=tl(e,67108864);a!==null&&rn(a,e,67108864),Xc(e,67108864)}}function bp(e){if(e.tag===13||e.tag===31){var a=hn();a=Rl(a);var n=tl(e,a);n!==null&&rn(n,e,a),Xc(e,a)}}var gi=!0;function tv(e,a,n,t){var i=de.T;de.T=null;var s=xe.p;try{xe.p=2,Qc(e,a,n,t)}finally{xe.p=s,de.T=i}}function lv(e,a,n,t){var i=de.T;de.T=null;var s=xe.p;try{xe.p=8,Qc(e,a,n,t)}finally{xe.p=s,de.T=i}}function Qc(e,a,n,t){if(gi){var i=Zc(t);if(i===null)Ic(e,a,t,ru,n),kp(e,t);else if(sv(i,e,a,n,t))t.stopPropagation();else if(kp(e,t),a&4&&-1<iv.indexOf(e)){for(;i!==null;){var s=yt(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var o=vn(s.pendingLanes);if(o!==0){var f=s;for(f.pendingLanes|=2,f.entangledLanes|=2;o;){var v=1<<31-Ia(o);f.entanglements[1]|=v,o&=~v}Qn(s),(Je&6)===0&&($r=be()+500,ys(0))}}break;case 31:case 13:f=tl(s,2),f!==null&&rn(f,s,2),Xr(),Xc(s,2)}if(s=Zc(t),s===null&&Ic(e,a,t,ru,n),s===i)break;i=s}i!==null&&t.stopPropagation()}else Ic(e,a,t,null,n)}}function Zc(e){return e=Mu(e),Jc(e)}var ru=null;function Jc(e){if(ru=null,e=Jn(e),e!==null){var a=y(e);if(a===null)e=null;else{var n=a.tag;if(n===13){if(e=p(a),e!==null)return e;e=null}else if(n===31){if(e=b(a),e!==null)return e;e=null}else if(n===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return ru=e,null}function vp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_e()){case yn:return 2;case $t:return 8;case Rn:case zs:return 32;case Ri:return 268435456;default:return 32}default:return 32}}var Wc=!1,Gt=null,Ht=null,Pt=null,ws=new Map,Ns=new Map,qt=[],iv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function kp(e,a){switch(e){case"focusin":case"focusout":Gt=null;break;case"dragenter":case"dragleave":Ht=null;break;case"mouseover":case"mouseout":Pt=null;break;case"pointerover":case"pointerout":ws.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ns.delete(a.pointerId)}}function Ts(e,a,n,t,i,s){return e===null||e.nativeEvent!==s?(e={blockedOn:a,domEventName:n,eventSystemFlags:t,nativeEvent:s,targetContainers:[i]},a!==null&&(a=yt(a),a!==null&&yp(a)),e):(e.eventSystemFlags|=t,a=e.targetContainers,i!==null&&a.indexOf(i)===-1&&a.push(i),e)}function sv(e,a,n,t,i){switch(a){case"focusin":return Gt=Ts(Gt,e,a,n,t,i),!0;case"dragenter":return Ht=Ts(Ht,e,a,n,t,i),!0;case"mouseover":return Pt=Ts(Pt,e,a,n,t,i),!0;case"pointerover":var s=i.pointerId;return ws.set(s,Ts(ws.get(s)||null,e,a,n,t,i)),!0;case"gotpointercapture":return s=i.pointerId,Ns.set(s,Ts(Ns.get(s)||null,e,a,n,t,i)),!0}return!1}function Sp(e){var a=Jn(e.target);if(a!==null){var n=y(a);if(n!==null){if(a=n.tag,a===13){if(a=p(n),a!==null){e.blockedOn=a,De(e.priority,function(){bp(n)});return}}else if(a===31){if(a=b(n),a!==null){e.blockedOn=a,De(e.priority,function(){bp(n)});return}}else if(a===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function uu(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var n=Zc(e.nativeEvent);if(n===null){n=e.nativeEvent;var t=new n.constructor(n.type,n);Du=t,n.target.dispatchEvent(t),Du=null}else return a=yt(n),a!==null&&yp(a),e.blockedOn=n,!1;a.shift()}return!0}function xp(e,a,n){uu(e)&&n.delete(a)}function rv(){Wc=!1,Gt!==null&&uu(Gt)&&(Gt=null),Ht!==null&&uu(Ht)&&(Ht=null),Pt!==null&&uu(Pt)&&(Pt=null),ws.forEach(xp),Ns.forEach(xp)}function ou(e,a){e.blockedOn===a&&(e.blockedOn=null,Wc||(Wc=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,rv)))}var cu=null;function Ap(e){cu!==e&&(cu=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){cu===e&&(cu=null);for(var a=0;a<e.length;a+=3){var n=e[a],t=e[a+1],i=e[a+2];if(typeof t!="function"){if(Jc(t||n)===null)continue;break}var s=yt(n);s!==null&&(e.splice(a,3),a-=3,Do(s,{pending:!0,data:i,method:n.method,action:t},t,i))}}))}function yi(e){function a(v){return ou(v,e)}Gt!==null&&ou(Gt,e),Ht!==null&&ou(Ht,e),Pt!==null&&ou(Pt,e),ws.forEach(a),Ns.forEach(a);for(var n=0;n<qt.length;n++){var t=qt[n];t.blockedOn===e&&(t.blockedOn=null)}for(;0<qt.length&&(n=qt[0],n.blockedOn===null);)Sp(n),n.blockedOn===null&&qt.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(t=0;t<n.length;t+=3){var i=n[t],s=n[t+1],o=i[Ge]||null;if(typeof s=="function")o||Ap(n);else if(o){var f=null;if(s&&s.hasAttribute("formAction")){if(i=s,o=s[Ge]||null)f=o.formAction;else if(Jc(i)!==null)continue}else f=o.action;typeof f=="function"?n[t+1]=f:(n.splice(t,3),t-=3),Ap(n)}}}function jp(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(o){return i=o})},focusReset:"manual",scroll:"manual"})}function a(){i!==null&&(i(),i=null),t||setTimeout(n,20)}function n(){if(!t&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var t=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(n,100),function(){t=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),i!==null&&(i(),i=null)}}}function ed(e){this._internalRoot=e}du.prototype.render=ed.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(u(409));var n=a.current,t=hn();pp(n,t,e,a,null,null)},du.prototype.unmount=ed.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;pp(e.current,2,null,e,null,null),Xr(),a[Ln]=null}};function du(e){this._internalRoot=e}du.prototype.unstable_scheduleHydration=function(e){if(e){var a=Ui();e={blockedOn:null,target:e,priority:a};for(var n=0;n<qt.length&&a!==0&&a<qt[n].priority;n++);qt.splice(n,0,e),n===0&&Sp(e)}};var wp=d.version;if(wp!=="19.3.1")throw Error(u(527,wp,"19.3.1"));xe.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=w(a),e=e!==null?x(e):null,e=e===null?null:e.stateNode,e};var uv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:de,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fu.isDisabled&&fu.supportsFiber)try{Kt=fu.inject(uv),fa=fu}catch{}}return Es.createRoot=function(e,a){if(!m(e))throw Error(u(299));var n=!1,t="",i=hm,s=pm,o=gm;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(t=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError)),a=mp(e,1,!1,null,null,n,t,null,i,s,o,jp),e[Ln]=a.current,Oc(e),new ed(a)},Es.hydrateRoot=function(e,a,n){if(!m(e))throw Error(u(299));var t=!1,i="",s=hm,o=pm,f=gm,v=null;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(f=n.onRecoverableError),n.formState!==void 0&&(v=n.formState)),a=mp(e,1,!0,a,n??null,t,i,v,s,o,f,jp),a.context=hp(null),n=a.current,t=hn(),t=Rl(t),i=Rt(t),i.callback=null,Et(n,i,t),n=t,a.current.lanes=n,Zn(a,n),Qn(a),e[Ln]=a.current,Oc(e),new du(a)},Es.version="19.3.1",Es}var Cp;function kv(){if(Cp)return td.exports;Cp=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(d){console.error(d)}}return r(),td.exports=vv(),td.exports}var Sv=kv();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Av=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(d,c,u)=>u?u.toUpperCase():c.toLowerCase()),zp=r=>{const d=Av(r);return d.charAt(0).toUpperCase()+d.slice(1)},ug=(...r)=>r.filter((d,c,u)=>!!d&&d.trim()!==""&&u.indexOf(d)===c).join(" ").trim(),jv=r=>{for(const d in r)if(d.startsWith("aria-")||d==="role"||d==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=j.forwardRef(({color:r="currentColor",size:d=24,strokeWidth:c=2,absoluteStrokeWidth:u,className:m="",children:y,iconNode:p,...b},I)=>j.createElement("svg",{ref:I,...wv,width:d,height:d,stroke:r,strokeWidth:u?Number(c)*24/Number(d):c,className:ug("lucide",m),...!y&&!jv(b)&&{"aria-hidden":"true"},...b},[...p.map(([w,x])=>j.createElement(w,x)),...Array.isArray(y)?y:[y]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Te=(r,d)=>{const c=j.forwardRef(({className:u,...m},y)=>j.createElement(Nv,{ref:y,iconNode:d,className:ug(`lucide-${xv(zp(r))}`,`lucide-${r}`,u),...m}));return c.displayName=zp(r),c};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]],bi=Te("archive",Tv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=[["path",{d:"m3 16 4 4 4-4",key:"1co6wj"}],["path",{d:"M7 20V4",key:"1yoxec"}],["path",{d:"m21 8-4-4-4 4",key:"1c9v7m"}],["path",{d:"M17 4v16",key:"7dpous"}]],Ev=Te("arrow-down-up",Rv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]],Iv=Te("arrow-left-right",Ov);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=[["path",{d:"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5",key:"1u7htd"}],["path",{d:"M15 12h.01",key:"1k8ypt"}],["path",{d:"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",key:"11xh7x"}],["path",{d:"M9 12h.01",key:"157uk2"}]],Uv=Te("baby",_v);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dv=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Lp=Te("calendar",Dv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],fd=Te("check",Mv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],rd=Te("circle-alert",Cv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],og=Te("circle-check",zv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=[["path",{d:"M12 13v8l-4-4",key:"1f5nwf"}],["path",{d:"m12 21 4-4",key:"1lfcce"}],["path",{d:"M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284",key:"ui1hmy"}]],Fp=Te("cloud-download",Lv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fv=[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"m8 17 4-4 4 4",key:"1quai1"}]],Bv=Te("cloud-upload",Fv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Bp=Te("copy",Gv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]],md=Te("crown",Hv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pv=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],cg=Te("database",Pv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],hu=Te("download",qv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vv=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],$v=Te("external-link",Vv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],jl=Te("eye-off",Kv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yv=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],ht=Te("eye",Yv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]],dg=Te("file-spreadsheet",Xv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qv=[["path",{d:"M12 10v6",key:"1bos4e"}],["path",{d:"M9 13h6",key:"1uhe8q"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]],Zv=Te("folder-plus",Qv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],Su=Te("git-branch",Jv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wv=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}],["path",{d:"M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66",key:"4oyue0"}],["path",{d:"m18 15-2-2",key:"60u0ii"}],["path",{d:"m15 18-2-2",key:"6p76be"}]],pu=Te("heart-handshake",Wv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e0=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]],Gp=Te("heart",e0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a0=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],n0=Te("house",a0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t0=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],l0=Te("image",t0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i0=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],wl=Te("key-round",i0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s0=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],r0=Te("layers",s0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u0=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],o0=Te("link-2",u0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c0=[["path",{d:"m10 17 5-5-5-5",key:"1bsop3"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}]],_s=Te("log-in",c0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d0=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],f0=Te("log-out",d0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m0=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],xu=Te("mail",m0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h0=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],p0=Te("map-pin",h0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g0=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],y0=Te("maximize-2",g0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b0=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]],hd=Te("message-square",b0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v0=[["path",{d:"M5 12h14",key:"1ays0h"}]],k0=Te("minus",v0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S0=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],x0=Te("monitor",S0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A0=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],j0=Te("moon",A0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w0=[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}]],fg=Te("pen-line",w0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N0=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],T0=Te("phone",N0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Au=Te("plus",R0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E0=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]],Hp=Te("qr-code",E0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Ai=Te("refresh-cw",O0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Si=Te("rotate-ccw",I0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _0=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],U0=Te("search",_0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D0=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],M0=Te("send",D0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],pd=Te("shield-check",C0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Pp=Te("shield",z0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],qp=Te("sun",L0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=[["path",{d:"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",key:"gugj83"}]],B0=Te("table-2",F0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],mg=Te("trash-2",G0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z",key:"cpyugq"}],["path",{d:"M12 22v-3",key:"kmzjlo"}]],ji=Te("tree-pine",H0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],Al=Te("upload",P0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],xd=Te("user-plus",q0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],wu=Te("users",V0);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Nu=Te("x",$0),mu="Keluarga Besar Santoso",Vp=[{id:"m-001",nama:"H. Raden Santoso",panggilan:"Eyang Kakung",jenisKelamin:"L",tanggalLahir:"1936-04-12",tempatLahir:"Yogyakarta",statusHidup:"wafat",tanggalWafat:"2018-09-20",pasanganIds:["m-002"],catatan:"Pendiri keluarga besar Santoso. Pensiunan guru besar dan pecinta wayang."},{id:"m-002",nama:"Hj. Siti Aminah",panggilan:"Eyang Putri",jenisKelamin:"P",tanggalLahir:"1940-08-17",tempatLahir:"Surakarta",statusHidup:"wafat",tanggalWafat:"2021-03-11",pasanganIds:["m-001"],catatan:"Gemar membatik dan terkenal dengan masakan gudeg keluarga setiap Lebaran."},{id:"m-003",nama:"Ir. Bambang Santoso",panggilan:"Pakde Bambang",jenisKelamin:"L",tanggalLahir:"1962-02-05",tempatLahir:"Yogyakarta",statusHidup:"hidup",ayahId:"m-001",ibuId:"m-002",pasanganIds:["m-004"],email:"bambang.santoso@example.com",handphone:"0812-2701-1962",alamatDomisili:"Jl. Kaliurang KM 7, Sleman, DI Yogyakarta",catatan:"Anak pertama. Insinyur sipil dan penggerak pertemuan keluarga tahunan."},{id:"m-004",nama:"Dra. Ratna Dewi",panggilan:"Bude Ratna",jenisKelamin:"P",tanggalLahir:"1965-11-14",tempatLahir:"Bandung",statusHidup:"hidup",pasanganIds:["m-003"],catatan:"Dosen sastra dan pengelola arsip foto keluarga."},{id:"m-005",nama:"dr. Lestari Santoso",panggilan:"Tante Tari",jenisKelamin:"P",tanggalLahir:"1966-07-23",tempatLahir:"Yogyakarta",statusHidup:"hidup",ayahId:"m-001",ibuId:"m-002",pasanganIds:["m-006"],catatan:"Anak kedua. Dokter spesialis anak di Semarang."},{id:"m-006",nama:"Hendra Wijaya",panggilan:"Om Hendra",jenisKelamin:"L",tanggalLahir:"1964-05-09",tempatLahir:"Semarang",statusHidup:"hidup",pasanganIds:["m-005"],catatan:"Pengusaha kuliner dan penghobi fotografi alam."},{id:"m-007",nama:"Agus Prasetyo Santoso",panggilan:"Om Agus",jenisKelamin:"L",tanggalLahir:"1970-10-30",tempatLahir:"Yogyakarta",statusHidup:"hidup",ayahId:"m-001",ibuId:"m-002",pasanganIds:["m-008"],catatan:"Anak bungsu. Arsitek dan kolektor buku sejarah Nusantara."},{id:"m-008",nama:"Maya Kusuma",panggilan:"Tante Maya",jenisKelamin:"P",tanggalLahir:"1973-01-19",tempatLahir:"Surabaya",statusHidup:"hidup",pasanganIds:["m-007"],catatan:"Desainer interior dan pegiat kebun organik."},{id:"m-009",nama:"Raka Pratama Santoso",panggilan:"Mas Raka",jenisKelamin:"L",tanggalLahir:"1990-06-15",tempatLahir:"Jakarta",statusHidup:"hidup",ayahId:"m-003",ibuId:"m-004",pasanganIds:["m-010"],email:"raka.santoso@example.com",handphone:"0811-9006-1990",alamatDomisili:"Jl. Kemang Timur No. 18, Jakarta Selatan",catatan:"Software engineer, perancang sistem pencatatan silsilah digital keluarga."},{id:"m-010",nama:"Nadia Putri",panggilan:"Mbak Nadia",jenisKelamin:"P",tanggalLahir:"1992-09-03",tempatLahir:"Bogor",statusHidup:"hidup",pasanganIds:["m-009"],catatan:"Product designer dan ilustrator buku anak."},{id:"m-011",nama:"Dinda Ayu Santoso",panggilan:"Dinda",jenisKelamin:"P",tanggalLahir:"1994-12-21",tempatLahir:"Jakarta",statusHidup:"hidup",ayahId:"m-003",ibuId:"m-004",pasanganIds:[],catatan:"Psikolog pendidikan dan relawan literasi."},{id:"m-012",nama:"Fajar Nugroho Wijaya",panggilan:"Mas Fajar",jenisKelamin:"L",tanggalLahir:"1993-03-28",tempatLahir:"Semarang",statusHidup:"hidup",ayahId:"m-006",ibuId:"m-005",pasanganIds:["m-013"],email:"fajar.wijaya@example.com",handphone:"0813-2803-1993",alamatDomisili:"Jl. Pandanaran No. 45, Semarang, Jawa Tengah",catatan:"Analis data di bidang energi terbarukan."},{id:"m-013",nama:"Citra Kirana",panggilan:"Mbak Citra",jenisKelamin:"P",tanggalLahir:"1995-08-11",tempatLahir:"Malang",statusHidup:"hidup",pasanganIds:["m-012"],catatan:"Apoteker dan pemilik usaha roti rumahan."},{id:"m-014",nama:"Salsabila Wijaya",panggilan:"Salsa",jenisKelamin:"P",tanggalLahir:"1998-04-07",tempatLahir:"Semarang",statusHidup:"hidup",ayahId:"m-006",ibuId:"m-005",pasanganIds:[],catatan:"Mahasiswi pascasarjana bioteknologi."},{id:"m-015",nama:"Dimas Aditya Santoso",panggilan:"Dimas",jenisKelamin:"L",tanggalLahir:"2001-11-02",tempatLahir:"Surabaya",statusHidup:"hidup",ayahId:"m-007",ibuId:"m-008",pasanganIds:[],catatan:"Musisi independen dan videografer dokumenter."},{id:"m-016",nama:"Arka Mahendra Santoso",panggilan:"Arka",jenisKelamin:"L",tanggalLahir:"2019-05-10",tempatLahir:"Jakarta",statusHidup:"hidup",ayahId:"m-009",ibuId:"m-010",pasanganIds:[],catatan:"Cucu pertama di generasi keempat. Suka dinosaurus dan menggambar."},{id:"m-017",nama:"Kirana Larasati Santoso",panggilan:"Kirana",jenisKelamin:"P",tanggalLahir:"2022-02-14",tempatLahir:"Jakarta",statusHidup:"hidup",ayahId:"m-009",ibuId:"m-010",pasanganIds:[],catatan:"Adik Arka yang ceria."},{id:"m-018",nama:"Bima Alfarizi Wijaya",panggilan:"Bima",jenisKelamin:"L",tanggalLahir:"2023-07-19",tempatLahir:"Semarang",statusHidup:"hidup",ayahId:"m-012",ibuId:"m-013",pasanganIds:[],catatan:"Putra pertama Fajar & Citra."}],Sl=228,xl=104,$p=44,Kp=26,K0=42,Y0=34,ud=84,od=96,X0=84,vi=64;function cd(r){return[...r].sort((d,c)=>{const u=d.tanggalLahir??"9999-99-99",m=c.tanggalLahir??"9999-99-99";return u!==m?u.localeCompare(m):d.nama.localeCompare(c.nama)})}function Q0(r,d="vertical"){if(r.length===0)return{nodes:[],marriageEdges:[],parentChildEdges:[],generationBands:[],width:800,height:500,maxGeneration:0};const c=new Map(r.map(z=>[z.id,z])),u=new Map,m=(z,he)=>{if(!c.has(z)||!c.has(he)||z===he)return;const ne=u.get(z)??[];ne.includes(he)||ne.push(he),u.set(z,ne)};for(const z of r)for(const he of z.pasanganIds)m(z.id,he),m(he,z.id);const y=z=>!!(z.ayahId&&c.has(z.ayahId)||z.ibuId&&c.has(z.ibuId)),p=cd(r).filter(z=>y(z)?!1:!(u.get(z.id)??[]).some(ce=>{const me=c.get(ce);return me?y(me):!1})),b=new Set,I=new Set,w=z=>{const he=new Set(z),ne=r.filter(ce=>{if(b.has(ce.id)||I.has(ce.id))return!1;const me=!!(ce.ayahId&&he.has(ce.ayahId)),Ie=!!(ce.ibuId&&he.has(ce.ibuId));return me||Ie});return cd(ne)},x=(z,he)=>{if(b.has(z))return null;b.add(z);const ne=[],ce=u.get(z)??[];for(const G of ce)b.has(G)||(b.add(G),ne.push(G));const me=[z,...ne],Ie=w(me);Ie.forEach(G=>I.add(G.id));const Ee=[];for(const G of Ie){const te=x(G.id,he+1);te&&Ee.push(te)}const O=me.length,L=d==="vertical"?O*Sl+Math.max(0,O-1)*$p:O*xl+Math.max(0,O-1)*Kp;return{id:`unit-${z}`,primaryId:z,spouseIds:ne,children:Ee,generation:he,ownBreadth:L,subtreeBreadth:L,anchorMain:0,anchorCross:0,childAnchorX:0,childAnchorY:0}},g=[];for(const z of p)if(!b.has(z.id)){const he=x(z.id,1);he&&g.push(he)}for(const z of cd(r))if(!b.has(z.id)){const he=x(z.id,1);he&&g.push(he)}const T=d==="vertical"?K0:Y0,J=z=>{if(z.children.length===0)return z.subtreeBreadth=z.ownBreadth,z.subtreeBreadth;const he=z.children.reduce((ne,ce)=>ne+J(ce),0)+(z.children.length-1)*T;return z.subtreeBreadth=Math.max(z.ownBreadth,he),z.subtreeBreadth};g.forEach(J);const Q=[],q=[],D=[],le=new Map,Z=(z,he)=>{const ne=he+(z.subtreeBreadth-z.ownBreadth)/2;z.anchorCross=ne;const ce=d==="vertical"?xl+ud:Sl+od;z.anchorMain=vi+(z.generation-1)*ce;const me=[z.primaryId,...z.spouseIds],Ie=[];me.forEach((L,G)=>{const te=c.get(L);if(!te)return;const ue=d==="vertical"?ne+G*(Sl+$p):z.anchorMain,Y=d==="vertical"?z.anchorMain:ne+G*(xl+Kp),B={member:te,x:ue,y:Y,width:Sl,height:xl,generation:z.generation,unitId:z.id,isSpouseInUnit:G>0};Q.push(B),Ie.push(B),G===0&&le.set(L,B)});for(let L=0;L<Ie.length-1;L+=1){const G=Ie[L],te=Ie[L+1];if(d==="vertical"){const ue=G.x+G.width,Y=G.y+G.height/2,B=te.x,we=te.y+te.height/2;q.push({id:`marriage-${G.member.id}-${te.member.id}`,fromId:G.member.id,toId:te.member.id,x1:ue,y1:Y,x2:B,y2:we,midX:(ue+B)/2,midY:(Y+we)/2})}else{const ue=G.x+G.width/2,Y=G.y+G.height,B=te.x+te.width/2,we=te.y;q.push({id:`marriage-${G.member.id}-${te.member.id}`,fromId:G.member.id,toId:te.member.id,x1:ue,y1:Y,x2:B,y2:we,midX:(ue+B)/2,midY:(Y+we)/2})}}if(d==="vertical"){if(Ie.length>=2){const L=Ie[0],G=Ie[1];z.childAnchorX=(L.x+L.width+G.x)/2,z.childAnchorY=L.y+L.height/2+10}else if(Ie.length===1){const L=Ie[0];z.childAnchorX=L.x+L.width/2,z.childAnchorY=L.y+L.height}}else if(Ie.length>=2){const L=Ie[0],G=Ie[1];z.childAnchorX=L.x+L.width,z.childAnchorY=(L.y+L.height+G.y)/2}else if(Ie.length===1){const L=Ie[0];z.childAnchorX=L.x+L.width,z.childAnchorY=L.y+L.height/2}if(z.children.length===0)return;const Ee=z.children.reduce((L,G)=>L+G.subtreeBreadth,0)+(z.children.length-1)*T;let O=he+(z.subtreeBreadth-Ee)/2;for(const L of z.children){Z(L,O),O+=L.subtreeBreadth+T;const G=le.get(L.primaryId);if(G)if(d==="vertical"){const te=z.childAnchorX,ue=z.childAnchorY,Y=G.x+G.width/2,B=G.y,we=z.anchorMain+xl+ud*.48,S=Z0(te,ue,Y,B,we);D.push({id:`pc-${z.id}-${L.primaryId}`,parentIds:me,childId:L.primaryId,path:S})}else{const te=z.childAnchorX,ue=z.childAnchorY,Y=G.x,B=G.y+G.height/2,we=z.anchorMain+Sl+od*.48,S=J0(te,ue,Y,B,we);D.push({id:`pc-${z.id}-${L.primaryId}`,parentIds:me,childId:L.primaryId,path:S})}}};let ie=vi;for(const z of g)Z(z,ie),ie+=z.subtreeBreadth+X0;let X=0,ae=0,re=0;const se=new Map;for(const z of Q)X=Math.max(X,z.x+z.width),ae=Math.max(ae,z.y+z.height),re=Math.max(re,z.generation),se.set(z.generation,(se.get(z.generation)??0)+1);const Se=[];for(let z=1;z<=re;z+=1){const he=d==="vertical"?vi+(z-1)*(xl+ud):vi+(z-1)*(Sl+od),ne=d==="vertical"?xl:Sl;Se.push({generation:z,start:he,size:ne,count:se.get(z)??0})}return{nodes:Q,marriageEdges:q,parentChildEdges:D,generationBands:Se,width:Math.max(X+vi,800),height:Math.max(ae+vi,520),maxGeneration:re}}function Z0(r,d,c,u,m){const y=c-r;if(Math.abs(y)<1)return`M ${r} ${d} L ${c} ${u}`;const p=Math.min(12,Math.abs(y)/2,Math.abs(m-d)/2,Math.abs(u-m)/2),b=y>0?1:-1;return[`M ${r} ${d}`,`L ${r} ${m-p}`,`Q ${r} ${m} ${r+b*p} ${m}`,`L ${c-b*p} ${m}`,`Q ${c} ${m} ${c} ${m+p}`,`L ${c} ${u}`].join(" ")}function J0(r,d,c,u,m){const y=u-d;if(Math.abs(y)<1)return`M ${r} ${d} L ${c} ${u}`;const p=Math.min(12,Math.abs(y)/2,Math.abs(m-r)/2,Math.abs(c-m)/2),b=y>0?1:-1;return[`M ${r} ${d}`,`L ${m-p} ${d}`,`Q ${m} ${d} ${m} ${d+b*p}`,`L ${m} ${u-b*p}`,`Q ${m} ${u} ${m+p} ${u}`,`L ${c} ${u}`].join(" ")}const ju=["id","nama","panggilan","jenis_kelamin","tanggal_lahir","tempat_lahir","status_hidup","tanggal_wafat","ayah_id","ibu_id","pasangan_ids","email","handphone","alamat_domisili","foto_url","catatan"];function W0(r){const d=new Set(r.map(u=>u.id));let c=r.length+1;for(;c<1e5;){const u=`m-${String(c).padStart(3,"0")}`;if(!d.has(u))return u;c+=1}return`m-${Date.now().toString(36)}`}function ek(r){if(!r)return null;const c=r.trim().match(/^drive-file:([a-zA-Z0-9_-]+)$/);return c?c[1]:null}function Us(r){if(!r)return;const d=r.trim();if(!d)return;if(/^drive-file:[a-zA-Z0-9_-]+$/.test(d))return d;if(!/^https?:\/\//i.test(d))return;const c=d.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);if(c)return`https://drive.google.com/thumbnail?id=${c[1]}&sz=w400`;const u=d.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/);if(u)return`https://drive.google.com/thumbnail?id=${u[1]}&sz=w400`;const m=d.match(/drive\.google\.com\/uc\?.*id=([a-zA-Z0-9_-]+)/);return m?`https://drive.google.com/thumbnail?id=${m[1]}&sz=w400`:d}function Nl(r){const c=r.replace(/\b(H\.|Hj\.|Ir\.|Dr\.|dr\.|Dra\.|Drs\.|Prof\.|R\.|Raden)\b/gi,"").trim().split(/\s+/).filter(Boolean);return c.length===0?"?":c.length===1?c[0].slice(0,2).toUpperCase():(c[0][0]+c[c.length-1][0]).toUpperCase()}function Yp(r){if(!r)return null;const d=r.trim().match(/^(\d{4})/);return d?d[1]:null}function Xp(r){if(!r)return"—";const d=r.trim();if(/^\d{4}$/.test(d))return d;const c=new Date(d);return Number.isNaN(c.getTime())?d:new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(c)}function Ad(r){const d=Yp(r.tanggalLahir),c=Yp(r.tanggalWafat);return r.statusHidup==="wafat"?d&&c?`${d} – ${c}`:d?`${d} – Wafat`:c?`Wafat ${c}`:"Almarhum/ah":d?`Lahir ${d}`:"Masih hidup"}function ak(r){if(!r.tanggalLahir)return null;const d=new Date(r.tanggalLahir);if(Number.isNaN(d.getTime()))return null;const c=r.statusHidup==="wafat"&&r.tanggalWafat?new Date(r.tanggalWafat):new Date;if(Number.isNaN(c.getTime()))return null;let u=c.getFullYear()-d.getFullYear();const m=c.getMonth()-d.getMonth();return(m<0||m===0&&c.getDate()<d.getDate())&&(u-=1),u>=0?u:null}function nk(r,d){const c=new Map(d.map(w=>[w.id,w])),u=r.ayahId?c.get(r.ayahId):void 0,m=r.ibuId?c.get(r.ibuId):void 0,y=new Set(r.pasanganIds);for(const w of d)w.pasanganIds.includes(r.id)&&y.add(w.id);const p=Array.from(y).map(w=>c.get(w)).filter(w=>!!w),b=d.filter(w=>w.ayahId===r.id||w.ibuId===r.id).sort((w,x)=>(w.tanggalLahir??"9999").localeCompare(x.tanggalLahir??"9999")),I=d.filter(w=>{if(w.id===r.id)return!1;const x=!!(r.ayahId&&w.ayahId===r.ayahId),g=!!(r.ibuId&&w.ibuId===r.ibuId);return x||g}).sort((w,x)=>(w.tanggalLahir??"9999").localeCompare(x.tanggalLahir??"9999"));return{ayah:u,ibu:m,pasangan:p,anak:b,saudara:I}}function tk(r,d){const c=new Map(d.map(x=>[x.id,x])),u=new Set,m=new Set,y=x=>{const g=c.get(x);g&&(g.ayahId&&!u.has(g.ayahId)&&c.has(g.ayahId)&&(u.add(g.ayahId),y(g.ayahId)),g.ibuId&&!u.has(g.ibuId)&&c.has(g.ibuId)&&(u.add(g.ibuId),y(g.ibuId)))},p=x=>{for(const g of d)(g.ayahId===x||g.ibuId===x)&&!m.has(g.id)&&(m.add(g.id),p(g.id))};y(r),p(r);const b=new Set,I=c.get(r);I&&(I.pasanganIds.forEach(x=>b.add(x)),d.forEach(x=>{x.pasanganIds.includes(r)&&b.add(x.id)}));const w=new Set([r,...u,...m,...b]);return{ancestors:u,descendants:m,spouses:b,highlighted:w}}function Tl(r){var u,m;const d=new Set(r.map(y=>y.id)),c=new Map;for(const y of r)c.set(y.id,new Set);for(const y of r)for(const p of y.pasanganIds)p&&p!==y.id&&d.has(p)&&((u=c.get(y.id))==null||u.add(p),(m=c.get(p))==null||m.add(y.id));return r.map(y=>({...y,ayahId:y.ayahId&&d.has(y.ayahId)&&y.ayahId!==y.id?y.ayahId:void 0,ibuId:y.ibuId&&d.has(y.ibuId)&&y.ibuId!==y.id?y.ibuId:void 0,pasanganIds:Array.from(c.get(y.id)??[])}))}function wi(r){return{id:r.id,nama:r.nama,panggilan:r.panggilan??"",jenis_kelamin:r.jenisKelamin,tanggal_lahir:r.tanggalLahir??"",tempat_lahir:r.tempatLahir??"",status_hidup:r.statusHidup,tanggal_wafat:r.tanggalWafat??"",ayah_id:r.ayahId??"",ibu_id:r.ibuId??"",pasangan_ids:r.pasanganIds.join(","),email:r.email??"",handphone:r.handphone??"",alamat_domisili:r.alamatDomisili??"",foto_url:r.fotoUrl??"",catatan:r.catatan??""}}function Tu(r,d){const c=(...Q)=>{for(const q of Q){const D=r[q];if(D!=null&&String(D).trim()!=="")return String(D).trim()}return""},u=c("nama","Nama","name","Name","nama_lengkap");if(!u)return null;const m=c("id","ID","Id")||`m-${String(d+1).padStart(3,"0")}`,y=c("jenis_kelamin","jenisKelamin","gender","Gender","kelamin").toUpperCase();let p="X";y.startsWith("L")||y==="M"||y==="MALE"||y==="PRIA"?p="L":(y.startsWith("P")||y==="F"||y==="FEMALE"||y==="WANITA")&&(p="P");const b=c("tanggal_wafat","tanggalWafat","death_date","wafat"),I=c("status_hidup","statusHidup","status","Status").toLowerCase(),w=I==="wafat"||I==="meninggal"||I==="deceased"||b?"wafat":"hidup",x=c("pasangan_ids","pasanganIds","pasangan_id","pasangan","spouse_ids","spouse_id"),g=x?x.split(/[,;|]/).map(Q=>Q.trim()).filter(Boolean):[],T=c("foto_url","fotoUrl","photo_url","url_foto","foto"),J=Us(T);return{id:m,nama:u,panggilan:c("panggilan","Panggilan","nickname")||void 0,jenisKelamin:p,tanggalLahir:c("tanggal_lahir","tanggalLahir","birth_date","lahir")||void 0,tempatLahir:c("tempat_lahir","tempatLahir","birth_place")||void 0,statusHidup:w,tanggalWafat:b||void 0,ayahId:c("ayah_id","ayahId","father_id","ayah")||void 0,ibuId:c("ibu_id","ibuId","mother_id","ibu")||void 0,pasanganIds:g,email:c("email","Email","surel","e_mail")||void 0,handphone:c("handphone","Handphone","hp","no_hp","telepon","telp","phone","wa","whatsapp")||void 0,alamatDomisili:c("alamat_domisili","alamatDomisili","alamat","Alamat","domisili","address")||void 0,fotoUrl:J,catatan:c("catatan","Catatan","notes","bio")||void 0}}function hg(r){if(!Array.isArray(r))throw new Error("Format JSON tidak valid: daftar anggota harus berupa array.");const d=[];for(const c of r){if(!c||typeof c!="object")continue;const u=c,m=typeof u.id=="string"?u.id.trim():"",y=typeof u.nama=="string"?u.nama.trim():"";if(!m||!y)continue;const p=u.jenisKelamin==="L"||u.jenisKelamin==="P"||u.jenisKelamin==="X"?u.jenisKelamin:"X",b=u.statusHidup==="wafat"?"wafat":"hidup",I=T=>typeof T!="string"?void 0:T.trim()||void 0,w=I(u.fotoUrl),x=Us(w),g=Array.isArray(u.pasanganIds)?u.pasanganIds.filter(T=>typeof T=="string"&&T.trim()!=="").map(T=>T.trim()):[];d.push({id:m,nama:y,panggilan:I(u.panggilan),jenisKelamin:p,tanggalLahir:I(u.tanggalLahir),tempatLahir:I(u.tempatLahir),statusHidup:b,tanggalWafat:b==="wafat"?I(u.tanggalWafat):void 0,ayahId:I(u.ayahId),ibuId:I(u.ibuId),pasanganIds:g,email:I(u.email),handphone:I(u.handphone),alamatDomisili:I(u.alamatDomisili),fotoUrl:x,catatan:I(u.catatan)})}if(d.length===0)throw new Error("Tidak ada data anggota valid ditemukan di file JSON.");return Tl(d)}function lk(r){return/^[=+\-@\t\r]/.test(r)?`'${r}`:r}function ik(r){const d=lk(r);return/[",\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d}function pg(r){const d=ju.join(","),c=r.map(u=>{const m=wi(u);return ju.map(y=>ik(m[y]??"")).join(",")});return[d,...c].join(`\r
`)}function jd(r){const d=[];let c=[],u="",m=!1;const y=r.replace(/^\uFEFF/,"");for(let w=0;w<y.length;w+=1){const x=y[w],g=y[w+1];m?x==='"'&&g==='"'?(u+='"',w+=1):x==='"'?m=!1:u+=x:x==='"'?m=!0:x===","?(c.push(u),u=""):x==="\r"&&g===`
`?(c.push(u),d.push(c),c=[],u="",w+=1):x===`
`||x==="\r"?(c.push(u),d.push(c),c=[],u=""):u+=x}(u.length>0||c.length>0)&&(c.push(u),d.push(c));const p=d.filter(w=>w.some(x=>x.trim()!==""));if(p.length<2)return[];const b=p[0].map(w=>w.trim().toLowerCase().replace(/\s+/g,"_")),I=[];for(let w=1;w<p.length;w+=1){const x=p[w],g={};b.forEach((J,Q)=>{g[J]=x[Q]??""});const T=Tu(g,w-1);T&&I.push(T)}return Tl(I)}function Os(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function Qp(r,d){return r.length<=d?r:`${r.slice(0,d-1)}…`}function gg(r,d,c=!1){const m=Math.max(r.width,640),y=Math.max(r.height+76,420),p=c?"#121614":"#f8f5ef",b=c?"#1c221f":"#ffffff",I=c?"#323d37":"#ddd4c5",w=c?"#f1ede4":"#1e2521",x=c?"#a8b3ac":"#5e6b63",g=c?"#587063":"#9aa99e",T=c?"#d98a5f":"#c46a3b",J=r.parentChildEdges.map(D=>`<path d="${D.path}" fill="none" stroke="${g}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`).join(`
`),Q=r.marriageEdges.map(D=>`
      <line x1="${D.x1}" y1="${D.y1}" x2="${D.x2}" y2="${D.y2}" stroke="${T}" stroke-width="2.2" stroke-dasharray="5 3" />
      <circle cx="${D.midX}" cy="${D.midY}" r="9" fill="${p}" stroke="${T}" stroke-width="1.8" />
      <text x="${D.midX}" y="${D.midY+3.5}" text-anchor="middle" font-size="10" fill="${T}">♥</text>
    `).join(`
`),q=r.nodes.map(D=>{const le=D.member,Z=le.jenisKelamin==="L"?"#2c6e58":le.jenisKelamin==="P"?"#b85d43":"#6b6a8a",ie=le.jenisKelamin==="L"?c?"#1e3a31":"#e3f1ec":le.jenisKelamin==="P"?c?"#3d251f":"#faeae4":c?"#2a293a":"#ecebf5",X=Os(Nl(le.nama)),ae=Os(Qp(le.nama,22)),re=Os(Qp(le.panggilan?`"${le.panggilan}"`:le.tempatLahir??"",24)),se=Os(Ad(le)),Se=le.statusHidup==="wafat"?" · Alm.":"";return`
      <g transform="translate(${D.x}, ${D.y})">
        <rect width="${D.width}" height="${D.height}" rx="14" fill="${b}" stroke="${I}" stroke-width="1.5" />
        <rect x="0" y="0" width="6" height="${D.height}" rx="3" fill="${Z}" />
        <circle cx="34" cy="${D.height/2}" r="20" fill="${ie}" stroke="${Z}" stroke-width="1.5" />
        <text x="34" y="${D.height/2+5}" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="13" font-weight="700" fill="${Z}">${X}</text>
        <text x="64" y="34" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="13" font-weight="700" fill="${w}">${ae}</text>
        ${re?`<text x="64" y="53" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="11" fill="${x}">${re}</text>`:""}
        <text x="64" y="${re?74:58}" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="11" fill="${x}">${se}${Se}</text>
        <text x="${D.width-12}" y="${D.height-12}" text-anchor="end" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="10" font-weight="600" fill="${Z}">Gen ${D.generation}</text>
      </g>
    `}).join(`
`);return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${m}" height="${y}" viewBox="0 0 ${m} ${y}">
  <rect width="100%" height="100%" fill="${p}" />
  <text x="36" y="42" font-family="Fraunces, Georgia, serif" font-size="24" font-weight="700" fill="${w}">${Os(d)}</text>
  <text x="36" y="62" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="12" fill="${x}">Diagram Silsilah Keluarga · ${r.nodes.length} Anggota · ${r.maxGeneration} Generasi</text>
  <g transform="translate(0, 76)">
    ${J}
    ${Q}
    ${q}
  </g>
</svg>`}function gu(r,d,c){const u=new Blob([d],{type:c}),m=URL.createObjectURL(u),y=document.createElement("a");y.href=m,y.download=r,document.body.appendChild(y),y.click(),document.body.removeChild(y),setTimeout(()=>URL.revokeObjectURL(m),1e3)}async function sk(r,d,c=!1){const u=gg(r,d,c),m=new Blob([u],{type:"image/svg+xml;charset=utf-8"}),y=URL.createObjectURL(m);try{const p=await new Promise((T,J)=>{const Q=new Image;Q.onload=()=>T(Q),Q.onerror=()=>J(new Error("Gagal merender gambar PNG dari diagram SVG.")),Q.src=y}),b=2,I=document.createElement("canvas");I.width=p.width*b,I.height=p.height*b;const w=I.getContext("2d");if(!w)throw new Error("Canvas 2D tidak tersedia.");w.scale(b,b),w.drawImage(p,0,0);const x=I.toDataURL("image/png"),g=document.createElement("a");g.href=x,g.download=`${d.toLowerCase().replace(/[^a-z0-9]+/g,"-")||"family-tree"}.png`,document.body.appendChild(g),g.click(),document.body.removeChild(g)}finally{URL.revokeObjectURL(y)}}async function yu(r,d=512,c=.85){const u=URL.createObjectURL(r);try{const m=await new Promise((Q,q)=>{const D=new Image;D.onload=()=>Q(D),D.onerror=()=>q(new Error("File bukan gambar yang valid.")),D.src=u}),y=Math.min(1,d/Math.max(m.width,m.height)),p=Math.max(1,Math.round(m.width*y)),b=Math.max(1,Math.round(m.height*y)),I=document.createElement("canvas");I.width=p,I.height=b;const w=I.getContext("2d");if(!w)throw new Error("Canvas 2D tidak tersedia.");w.drawImage(m,0,0,p,b);const x=r.type==="image/png"?"image/png":"image/jpeg",g=I.toDataURL(x,c),T=g.indexOf(","),J=T>=0?g.slice(T+1):"";if(!J)throw new Error("Gagal mengonversi gambar.");return{mimeType:x,base64Data:J,previewUrl:g}}finally{URL.revokeObjectURL(u)}}const wd="family-tree-auth-session-v2";function yg(r,d){if(r==="local")return{canCreateOrEdit:!0,canDelete:!0,canBulkSync:!1,canManageUsers:!1,canManageAdmins:!1,canManageFamilySettings:!0,isReadOnly:!1,roleLabel:"Mode Lokal"};if(r==="google-sheets-csv")return{canCreateOrEdit:!0,canDelete:!0,canBulkSync:!1,canManageUsers:!1,canManageAdmins:!1,canManageFamilySettings:!0,isReadOnly:!1,roleLabel:"Mode CSV"};switch(d){case"owner":return{canCreateOrEdit:!0,canDelete:!0,canBulkSync:!0,canManageUsers:!0,canManageAdmins:!0,canManageFamilySettings:!0,isReadOnly:!1,roleLabel:"Owner"};case"admin":return{canCreateOrEdit:!0,canDelete:!0,canBulkSync:!0,canManageUsers:!0,canManageAdmins:!1,canManageFamilySettings:!0,isReadOnly:!1,roleLabel:"Admin"};case"editor":return{canCreateOrEdit:!0,canDelete:!1,canBulkSync:!1,canManageUsers:!1,canManageAdmins:!1,canManageFamilySettings:!1,isReadOnly:!1,roleLabel:"Editor"};case"viewer":return{canCreateOrEdit:!1,canDelete:!1,canBulkSync:!1,canManageUsers:!1,canManageAdmins:!1,canManageFamilySettings:!1,isReadOnly:!0,roleLabel:"Viewer"};default:return{canCreateOrEdit:!1,canDelete:!1,canBulkSync:!1,canManageUsers:!1,canManageAdmins:!1,canManageFamilySettings:!1,isReadOnly:!0,roleLabel:"Belum Masuk"}}}function rk(r){if(r.length===0)return 0;const d=new Map(r.map(y=>[y.id,y])),c=new Map,u=(y,p)=>{const b=c.get(y);if(b!==void 0)return b;if(p.has(y))return 1;p.add(y);const I=d.get(y);if(!I)return 0;const w=I.ayahId&&d.has(I.ayahId)?u(I.ayahId,p):0,x=I.ibuId&&d.has(I.ibuId)?u(I.ibuId,p):0;p.delete(y);const g=1+Math.max(w,x);return c.set(y,g),g};let m=0;for(const y of r){const p=u(y.id,new Set);p>m&&(m=p)}return m}function uk(r,d){const c=rk(r);return{exceeded:d>0&&c>d,depth:c}}function xi(r){return r.length<8?"Password minimal 8 karakter.":r.length>128?"Password maksimal 128 karakter.":null}function ki(r){try{sessionStorage.setItem(wd,JSON.stringify(r))}catch{}}function ok(r){var d;try{const c=sessionStorage.getItem(wd);if(!c)return null;const u=JSON.parse(c);return!u.token||!((d=u.user)!=null&&d.username)||!u.scriptUrl||!Array.isArray(u.families)||r&&u.scriptUrl.trim()!==r.trim()?null:u.expiresAt&&Date.parse(u.expiresAt)<=Date.now()?(bg(),null):u}catch{return null}}function bg(){try{sessionStorage.removeItem(wd)}catch{}}class zn extends Error{constructor(c,u){super(c);Np(this,"code");this.name="AppsScriptError",this.code=u}}const Zp=new Set(["image/jpeg","image/jpg","image/png","image/webp"]);function Ni(r,d="image/jpeg"){const c=(r??"").trim().toLowerCase();if(Zp.has(c))return c;if(!c&&Zp.has(d))return d;throw new zn("Tipe media gambar tidak diizinkan (hanya JPG, PNG, atau WebP).","FORBIDDEN")}function gd(r){const d=r.trim();return/^https:\/\/script\.google\.com\/[^\s"'<>]+$/.test(d)}function ck(r){const d=r.trim();if(!d)throw new zn("URL Google Apps Script belum diisi.");if(!gd(d))throw new zn("URL harus dimulai dengan https://script.google.com/...");return d}async function Le(r,d){const c=ck(r),u=await fetch(c,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)});if(!u.ok)throw new zn(`HTTP ${u.status}: Gagal menghubungi Google Apps Script.`);const m=await u.json();if(!m.ok)throw new zn(m.error||"Respons Apps Script tidak valid.",m.code);return m}function dk(r){const d=r.trim();if(!d)throw new Error("URL CSV Google Sheets belum diisi.");if(!/^https:\/\//i.test(d))throw new Error("URL CSV Google Sheets harus menggunakan protokol https://.");const c=d.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);if(c&&!d.includes("output=csv")&&!d.includes("format=csv")){const u=d.match(/[?&#]gid=(\d+)/),m=u?`&gid=${u[1]}`:"";return`https://docs.google.com/spreadsheets/d/${c[1]}/export?format=csv${m}`}return d}async function vg(r){const d=await Le(r,{action:"ping"});return{authRequired:!!d.authRequired,hasUsers:!!d.hasUsers,allowPublicSignup:d.allowPublicSignup??!0,defaultMaxGenerations:d.defaultMaxGenerations??3,dataFolderConfigured:!!d.dataFolderConfigured,chatLinkUrl:d.chatLinkUrl||""}}async function fk(r,d){var u,m,y;const c=await Le(r,{action:"bootstrapAdmin",username:d.username.trim(),nama:d.nama.trim(),email:((u=d.email)==null?void 0:u.trim())||void 0,password:d.password,familyName:((m=d.familyName)==null?void 0:m.trim())||"",dataFolderId:((y=d.dataFolderId)==null?void 0:y.trim())||""});return{sessionToken:c.sessionToken,expiresInSeconds:c.expiresInSeconds,user:c.user,families:c.families??[]}}async function mk(r,d){var u;const c=await Le(r,{action:"registerFamilyTree",username:d.username.trim(),nama:d.nama.trim(),email:((u=d.email)==null?void 0:u.trim())||void 0,password:d.password,familyName:d.familyName.trim()});return{sessionToken:c.sessionToken,expiresInSeconds:c.expiresInSeconds,user:c.user,families:c.families??[]}}async function hk(r,d,c){const u=await Le(r,{action:"login",username:d.trim(),password:c});return{sessionToken:u.sessionToken,expiresInSeconds:u.expiresInSeconds,user:u.user,families:u.families??[]}}async function kg(r,d){await Le(r,{action:"logout",sessionToken:d})}async function pk(r,d){const c=await Le(r,{action:"me",sessionToken:d});return{user:c.user,families:c.families??[]}}async function gk(r,d,c){const u=await Le(r,{action:"createFamilyTree",sessionToken:d,familyName:c.trim()});return{family:u.family,families:u.families??[]}}async function yk(r,d,c,u){const m=await Le(r,{action:"updateFamilySettings",sessionToken:d,familyId:c,familyName:u.trim()});return{familyName:m.familyName,families:m.families??[]}}async function bu(r,d,c){const u=await Le(r,{action:"getMembers",sessionToken:d,familyId:c}),m=(u.members??[]).map((y,p)=>Tu(y,p)).filter(y=>!!y);return{familyId:u.familyId,familyName:u.familyName,maxGenerations:u.maxGenerations,logoFotoRef:u.logoFotoRef,role:u.role,members:Tl(m),updatedAt:u.updatedAt}}async function bk(r,d,c,u){const m=u.map(wi),y=await Le(r,{action:"upsertMany",sessionToken:d,familyId:c,members:m});return{count:y.count??u.length,updatedAt:y.updatedAt}}async function vk(r,d,c,u,m=[]){const y=m.map(wi),p=await Le(r,{action:"delete",sessionToken:d,familyId:c,id:u,updatedMembers:y});return{id:p.id??u,updatedAt:p.updatedAt}}async function kk(r,d,c,u){const m=u.map(wi),y=await Le(r,{action:"replaceAll",sessionToken:d,familyId:c,members:m});return{count:y.count??u.length,updatedAt:y.updatedAt}}async function Nd(r,d,c,u){const m=await Le(r,{action:"uploadPhoto",sessionToken:d,familyId:c,targetType:u.targetType,targetId:u.targetId,mimeType:u.mimeType,base64Data:u.base64Data});return{fileId:m.fileId,fileName:m.fileName,fotoRef:m.fotoRef}}async function Sg(r,d,c,u){const m=await Le(r,{action:"getPhoto",sessionToken:d,familyId:c,fileId:u});return{mimeType:Ni(m.mimeType,"image/jpeg"),base64:m.base64}}async function Sk(r,d,c){return(await Le(r,{action:"listFamilyUsers",sessionToken:d,familyId:c})).users??[]}async function xk(r,d,c,u){var y,p;return(await Le(r,{action:"addFamilyUser",sessionToken:d,familyId:c,username:u.username.trim(),nama:(y=u.nama)==null?void 0:y.trim(),email:(p=u.email)==null?void 0:p.trim(),role:u.role,password:u.password})).member}async function Jp(r,d,c,u){return(await Le(r,{action:"updateFamilyUser",sessionToken:d,familyId:c,...u})).member}async function Ak(r,d,c,u,m){await Le(r,{action:"resetFamilyUserPassword",sessionToken:d,familyId:c,userId:u,newPassword:m})}async function jk(r,d,c,u){const m=await Le(r,{action:"changeOwnPassword",sessionToken:d,currentPassword:c,newPassword:u});return{sessionToken:m.sessionToken,expiresInSeconds:m.expiresInSeconds}}async function wk(r,d,c){return(await Le(r,{action:"updateOwnProfile",sessionToken:d,nama:c.nama.trim(),email:c.email!==void 0?c.email.trim():void 0})).user}async function Nk(r,d){var u,m;const c=await Le(r,{action:"requestPasswordReset",identifier:d.identifier.trim(),mode:d.mode??"otp",kontakPemohon:((u=d.kontakPemohon)==null?void 0:u.trim())||"",catatan:((m=d.catatan)==null?void 0:m.trim())||""});return{mode:c.mode??d.mode??"otp",ticketId:c.ticketId,message:c.message??"Permintaan reset password diproses."}}async function Tk(r,d){await Le(r,{action:"confirmPasswordReset",identifier:d.identifier.trim(),otp:d.otp.trim(),newPassword:d.newPassword})}async function Rk(r,d){const c=await Le(r,{action:"appOwnerGetOverview",sessionToken:d});return{settings:c.settings,families:c.families??[],donations:c.donations??[],supportMessages:c.supportMessages??[]}}async function Ek(r,d,c){return(await Le(r,{action:"appOwnerUpdateSettings",sessionToken:d,...c})).settings}async function Ok(r,d,c){await Le(r,{action:"appOwnerUpdateFamilyQuota",sessionToken:d,...c})}async function xg(r,d,c){const u=await Le(r,{action:"appOwnerUploadQris",sessionToken:d,mimeType:c.mimeType,base64Data:c.base64Data});return{hasQris:u.hasQris,fileName:u.fileName}}async function Wp(r,d){const c=await Le(r,{action:"getQrisImage",sessionToken:d});return!c.hasQris||!c.base64?{hasQris:!1}:{hasQris:!0,dataUrl:`data:${Ni(c.mimeType,"image/png")};base64,${c.base64}`}}async function Ik(r,d,c,u){var y;return(await Le(r,{action:"submitFamilyDonation",sessionToken:d,familyId:c,jumlahDonasi:u.jumlahDonasi,mimeType:u.mimeType,base64Data:u.base64Data,catatan:((y=u.catatan)==null?void 0:y.trim())||""})).donation}async function _k(r,d,c){return(await Le(r,{action:"listFamilyDonations",sessionToken:d,familyId:c})).donations??[]}async function Ag(r,d,c){const u=await Le(r,{action:"appOwnerGetDonationProof",sessionToken:d,fileId:c});return{mimeType:Ni(u.mimeType,"image/jpeg"),base64:u.base64}}async function Uk(r,d,c){const u=await Ag(r,d,c);return`data:${u.mimeType};base64,${u.base64}`}async function Dk(r,d,c,u){const m=await Le(r,{action:"appOwnerUpdateDonationStatus",sessionToken:d,donationId:c,status:u});return{donationId:m.donationId,status:m.status}}async function Mk(r,d){var u,m;const c=await Le(r,{action:"submitSupportMessage",sessionToken:d.sessionToken,familyId:d.familyId,pengirimNama:(u=d.pengirimNama)==null?void 0:u.trim(),kontakPengirim:(m=d.kontakPengirim)==null?void 0:m.trim(),kategori:d.kategori,subjek:d.subjek.trim(),pesan:d.pesan.trim()});return{ticketId:c.ticketId,waktu:c.waktu,deliveredChannels:c.deliveredChannels}}async function Ck(r,d,c,u){const m=await Le(r,{action:"appOwnerUpdateSupportStatus",sessionToken:d,ticketId:c,status:u});return{ticketId:m.ticketId,status:m.status}}async function zk(r,d,c){const u=await Le(r,{action:"exportFamilyBackup",sessionToken:d,familyId:c});return{exportedAt:u.exportedAt,bundle:u.bundle}}async function Lk(r,d,c,u){const m=await Le(r,{action:"getFamilyDonationProof",sessionToken:d,familyId:c,fileId:u});return{mimeType:Ni(m.mimeType,"image/jpeg"),base64:m.base64}}async function Fk(r,d,c,u){const m=await Le(r,{action:"appOwnerGetFamilyPhoto",sessionToken:d,familyId:c,fileId:u});return{mimeType:Ni(m.mimeType,"image/jpeg"),base64:m.base64}}async function Bk(r,d,c){const u=await Le(r,{action:"appOwnerExportBackup",sessionToken:d,includeCoreData:c.includeCoreData,familySelectionMode:c.familySelectionMode,familyIds:c.familyIds??[]});return{exportedAt:u.exportedAt,coreData:u.coreData,familyBundles:u.familyBundles??[]}}async function Gk(r,d,c,u){var p;const m=u.members.map(wi),y=await Le(r,{action:"restoreFamilyBackup",sessionToken:d,familyId:c,sourceFamilyId:u.sourceFamilyId??"",familyName:((p=u.familyName)==null?void 0:p.trim())??"",members:m,accessGroup:u.accessGroup??[],restoreAccessGroup:!!u.restoreAccessGroup});return{familyId:y.familyId,familyName:y.familyName,count:y.count,restoredAccessCount:y.restoredAccessCount??0,updatedAt:y.updatedAt,families:y.families??[]}}async function Hk(r,d,c){const u=await Le(r,{action:"appOwnerRestoreCoreBackup",sessionToken:d,coreData:c});return{stats:u.stats,settings:u.settings,families:u.families??[]}}async function Pk(r,d,c){const u=await Le(r,{action:"appOwnerRestoreDonationProof",sessionToken:d,donationId:c.donationId??"",fileName:c.fileName,mimeType:c.mimeType,base64Data:c.base64Data});return{fileId:u.fileId,fileName:u.fileName}}async function qk(r,d,c){const u=c.members.map(wi),m=await Le(r,{action:"appOwnerRestoreFamilyBackup",sessionToken:d,family:c.family,members:u,accessGroup:c.accessGroup??[],restoreAccessGroup:c.restoreAccessGroup??!0});return{familyId:m.familyId,count:m.count,restoredAccessCount:m.restoredAccessCount??0}}async function Vk(r,d,c,u){const m=await Le(r,{action:"appOwnerRestoreFamilyPhoto",sessionToken:d,familyId:c,targetType:u.targetType,targetId:u.targetId,mimeType:u.mimeType,base64Data:u.base64Data});return{fileId:m.fileId,fileName:m.fileName,fotoRef:m.fotoRef}}async function jg(r){const d=dk(r),c=await fetch(d,{method:"GET"});if(!c.ok)throw new Error(`HTTP ${c.status}: Tidak dapat mengambil CSV. Pastikan Google Sheet sudah dipublikasikan ke web (Publish to Web → CSV).`);const u=await c.text();if(u.trim().startsWith("<!DOCTYPE")||u.trim().startsWith("<html"))throw new Error("Link mengembalikan halaman HTML, bukan CSV. Gunakan menu File → Bagikan → Publikasikan ke web → pilih format CSV.");return{members:jd(u),updatedAt:new Date().toISOString()}}const Td="family-tree-members-v1",wg="family-tree-config-v1";function $k(){try{const r=localStorage.getItem(Td);if(!r)return null;const d=JSON.parse(r);return Array.isArray(d)?Tl(d):null}catch{return null}}function Kk(r){try{localStorage.setItem(Td,JSON.stringify(r))}catch{}}function eg(){try{localStorage.removeItem(Td)}catch{}}function Yk(r,d){const c=typeof window<"u"?window.location.search:"";if(c)try{const y=(new URLSearchParams(c).get("scriptUrl")??"").trim();if(y&&gd(y))return{url:y,fromQueryParam:!0}}catch{}const u=(r!==void 0?r:"https://script.google.com/macros/s/AKfycbzK5vFIrYl_0Fh_SCwKwyYU3ZDSc-w3U7VuKTp5ZADXvnxn5diKp9Hq4fhvv1OygqvJ3g/exec").trim();return u&&gd(u)?{url:u,fromQueryParam:!1}:{url:"",fromQueryParam:!1}}function Xk(r,d){const c=((d==null?void 0:d.envFamilyName)??"Silsilah Keluarga"??"").trim()||r,u=Yk(d==null?void 0:d.envScriptUrl);if(u.fromQueryParam&&u.url)return{mode:"google-sheets-script",scriptUrl:u.url,csvUrl:"",familyName:c};try{const m=localStorage.getItem(wg);if(m){const y=JSON.parse(m);return!(y.scriptUrl??"").trim()&&u.url&&(!y.mode||y.mode==="local")?{mode:"google-sheets-script",scriptUrl:u.url,csvUrl:y.csvUrl??"",familyName:y.familyName||c,logoFotoRef:y.logoFotoRef,lastSyncedAt:y.lastSyncedAt}:{mode:y.mode??"local",scriptUrl:y.scriptUrl??u.url,csvUrl:y.csvUrl??"",familyName:y.familyName||c,logoFotoRef:y.logoFotoRef,lastSyncedAt:y.lastSyncedAt}}}catch{}return u.url?{mode:"google-sheets-script",scriptUrl:u.url,csvUrl:"",familyName:c}:{mode:"local",scriptUrl:"",csvUrl:"",familyName:c}}function Qk(r){try{localStorage.setItem(wg,JSON.stringify(r))}catch{}}const Ds=new Map,vu=new Map;function Zk(r,d){return Ds.get(`${r}:${d}`)}function Ng(r,d,c){Ds.set(`${r}:${d}`,c)}function yd(){Ds.clear(),vu.clear()}async function Jk(r,d,c,u){const m=`${c}:${u}`,y=Ds.get(m);if(y)return y;const p=vu.get(m);if(p)return p;const b=Sg(r,d,c,u).then(I=>{const x=`data:${Ni(I.mimeType,"image/jpeg")};base64,${I.base64}`;return Ds.set(m,x),x}).finally(()=>{vu.delete(m)});return vu.set(m,b),b}function Ti({fotoUrl:r,fallbackText:d,alt:c="",photoContext:u,previewOverride:m}){const y=ek(r),p=y?void 0:Us(r),b=y&&u?Zk(u.familyId,y):void 0,[I,w]=j.useState(null),[x,g]=j.useState(null);j.useEffect(()=>{let Q=!1;if(w(null),!(!y||!u||b))return Jk(u.scriptUrl,u.sessionToken,u.familyId,y).then(q=>{Q||w(q)}).catch(()=>{Q||w(null)}),()=>{Q=!0}},[y,u,b]);const T=m||b||I||p;return!!!(T&&x!==T)||!T?l.jsx("span",{children:d}):l.jsx("img",{src:T,alt:c,loading:"lazy",onError:()=>g(T)})}const dd=.25,ag=2;function Wk({layout:r,members:d,direction:c,onDirectionChange:u,selectedMemberId:m,onSelectMember:y,focusRequest:p,highlightLineage:b,onToggleHighlightLineage:I,onExportSvg:w,onExportPng:x,onAddRootMember:g,canEdit:T=!0,requiresAuth:J=!1,onOpenAuth:Q,photoContext:q=null}){const D=j.useRef(null),[le,Z]=j.useState({x:40,y:32,scale:.92}),[ie,X]=j.useState(!1),[ae,re]=j.useState(!0),se=j.useRef({startX:0,startY:0,origX:0,origY:0}),Se=j.useRef(!1),z=j.useMemo(()=>!m||!b?null:tk(m,d),[m,b,d]),he=j.useCallback(()=>{const O=D.current;if(!O||r.nodes.length===0)return;const L=O.getBoundingClientRect(),G=56,te=56,ue=(L.width-G*2)/r.width,Y=(L.height-te*2)/r.height,B=Math.min(Math.max(Math.min(ue,Y),dd),1.05),we=(L.width-r.width*B)/2,S=Math.max(24,(L.height-r.height*B)/2);Z({x:we,y:S,scale:B})},[r.width,r.height,r.nodes.length]);j.useEffect(()=>{if(!Se.current&&r.nodes.length>0){Se.current=!0;const O=requestAnimationFrame(()=>he());return()=>cancelAnimationFrame(O)}},[he,r.nodes.length]),j.useEffect(()=>{if(r.nodes.length>0){const O=requestAnimationFrame(()=>he());return()=>cancelAnimationFrame(O)}},[c,he,r.nodes.length]),j.useEffect(()=>{if(!p)return;const O=D.current;if(!O)return;const L=r.nodes.find(B=>B.member.id===p.memberId);if(!L)return;const G=O.getBoundingClientRect(),te=Math.max(le.scale,.95),ue=L.x+L.width/2,Y=L.y+L.height/2;Z({scale:te,x:G.width/2-ue*te,y:G.height/2-Y*te})},[p]);const ne=O=>{const L=D.current;if(!L)return;const G=L.getBoundingClientRect(),te=G.width/2,ue=G.height/2;Z(Y=>{const B=Math.min(Math.max(Y.scale*O,dd),ag),we=B/Y.scale;return{scale:B,x:te-(te-Y.x)*we,y:ue-(ue-Y.y)*we}})},ce=O=>{O.preventDefault();const L=D.current;if(!L)return;const G=L.getBoundingClientRect(),te=O.clientX-G.left,ue=O.clientY-G.top,Y=O.deltaY<0?1.1:.91;Z(B=>{const we=Math.min(Math.max(B.scale*Y,dd),ag),S=we/B.scale;return{scale:we,x:te-(te-B.x)*S,y:ue-(ue-B.y)*S}})},me=O=>{O.target.closest(".member-card, .canvas-controls, .canvas-legend")||(X(!0),se.current={startX:O.clientX,startY:O.clientY,origX:le.x,origY:le.y},O.currentTarget.setPointerCapture(O.pointerId))},Ie=O=>{if(!ie)return;const L=O.clientX-se.current.startX,G=O.clientY-se.current.startY;Z(te=>({...te,x:se.current.origX+L,y:se.current.origY+G}))},Ee=O=>{if(!ie)return;X(!1),O.currentTarget.hasPointerCapture(O.pointerId)&&O.currentTarget.releasePointerCapture(O.pointerId),Math.hypot(O.clientX-se.current.startX,O.clientY-se.current.startY)>5||y(null)};return r.nodes.length===0?l.jsx("div",{className:"canvas-empty",children:l.jsxs("div",{className:"canvas-empty-card",children:[l.jsx(Su,{size:40,className:"empty-icon"}),l.jsx("h2",{children:J?"Masuk untuk Mengakses Silsilah Keluarga":"Belum Ada Data Anggota Keluarga"}),l.jsx("p",{children:J?"Aplikasi terhubung ke Google Sheets dengan kontrol akses RBAC. Silakan masuk terlebih dahulu untuk memuat diagram silsilah.":"Mulai catat silsilah keluarga Anda dengan menambahkan anggota pertama, atau hubungkan Google Sheets untuk memuat data yang sudah ada."}),J&&Q?l.jsx("button",{type:"button",className:"btn btn-primary",onClick:Q,children:"Masuk Sekarang"}):T&&l.jsxs("button",{type:"button",className:"btn btn-primary",onClick:g,children:[l.jsx(Au,{size:16})," Tambah Anggota Pertama"]})]})}):l.jsxs("div",{ref:D,className:`canvas-viewport ${ie?"is-dragging":""}`,onWheel:ce,onPointerDown:me,onPointerMove:Ie,onPointerUp:Ee,role:"region","aria-label":"Kanvas Diagram Silsilah Keluarga",children:[l.jsxs("div",{className:"canvas-stage",style:{width:r.width,height:r.height,transform:`translate(${le.x}px, ${le.y}px) scale(${le.scale})`},children:[ae&&r.generationBands.map(O=>c==="vertical"?l.jsx("div",{className:"gen-band gen-band-vertical",style:{top:O.start-14,height:O.size+28,width:r.width-32},children:l.jsxs("span",{className:"gen-band-label",children:["Gen ",O.generation," ",l.jsxs("small",{children:["(",O.count,")"]})]})},`gen-${O.generation}`):l.jsx("div",{className:"gen-band gen-band-horizontal",style:{left:O.start-14,width:O.size+28,height:r.height-32},children:l.jsxs("span",{className:"gen-band-label",children:["Gen ",O.generation," ",l.jsxs("small",{children:["(",O.count,")"]})]})},`gen-${O.generation}`)),l.jsxs("svg",{className:"canvas-edges",width:r.width,height:r.height,viewBox:`0 0 ${r.width} ${r.height}`,"aria-hidden":"true",children:[r.parentChildEdges.map(O=>{const L=z&&z.highlighted.has(O.childId)&&O.parentIds.some(te=>z.highlighted.has(te)),G=!!(z&&!L);return l.jsx("path",{d:O.path,className:`edge-parent-child ${L?"is-highlighted":""} ${G?"is-dimmed":""}`},O.id)}),r.marriageEdges.map(O=>{const L=z&&(z.highlighted.has(O.fromId)||z.highlighted.has(O.toId)),G=!!(z&&!L);return l.jsxs("g",{className:`edge-marriage-group ${L?"is-highlighted":""} ${G?"is-dimmed":""}`,children:[l.jsx("line",{x1:O.x1,y1:O.y1,x2:O.x2,y2:O.y2,className:"edge-marriage-line"}),l.jsx("circle",{cx:O.midX,cy:O.midY,r:10,className:"edge-marriage-badge"}),l.jsx("text",{x:O.midX,y:O.midY+3.5,textAnchor:"middle",className:"edge-marriage-heart",children:"♥"})]},O.id)})]}),r.nodes.map(O=>{const L=O.member,G=m===L.id,te=!!(z!=null&&z.highlighted.has(L.id)),ue=!!(z&&!te),Y=L.jenisKelamin==="L"?"gender-male":L.jenisKelamin==="P"?"gender-female":"gender-other";return l.jsxs("button",{type:"button",className:`member-card ${Y} ${G?"is-selected":""} ${te&&!G?"is-lineage":""} ${ue?"is-dimmed":""} ${L.statusHidup==="wafat"?"is-deceased":""}`,style:{left:O.x,top:O.y,width:O.width,height:O.height},onClick:B=>{B.stopPropagation(),y(L.id)},"aria-pressed":G,children:[l.jsx("div",{className:"member-avatar",children:l.jsx(Ti,{fotoUrl:L.fotoUrl,fallbackText:Nl(L.nama),photoContext:q})}),l.jsxs("div",{className:"member-card-body",children:[l.jsx("div",{className:"member-card-name",title:L.nama,children:L.nama}),L.panggilan&&l.jsxs("div",{className:"member-card-nick",children:["“",L.panggilan,"”"]}),l.jsxs("div",{className:"member-card-meta",children:[l.jsx("span",{children:Ad(L)}),L.statusHidup==="wafat"&&l.jsx("span",{className:"pill-deceased",children:"Alm."})]})]}),l.jsxs("span",{className:"member-gen-tag",children:["G",O.generation]})]},L.id)})]}),l.jsxs("div",{className:"canvas-legend","aria-label":"Legenda diagram",children:[l.jsxs("span",{className:"legend-item",children:[l.jsx("i",{className:"dot dot-male"})," Laki-laki"]}),l.jsxs("span",{className:"legend-item",children:[l.jsx("i",{className:"dot dot-female"})," Perempuan"]}),l.jsxs("span",{className:"legend-item",children:[l.jsx("i",{className:"legend-marriage-dash"})," Pasangan"]}),l.jsxs("span",{className:"legend-item",children:[l.jsx("i",{className:"legend-line"})," Keturunan"]})]}),l.jsxs("div",{className:"canvas-controls",role:"toolbar","aria-label":"Kontrol kanvas diagram",children:[l.jsxs("div",{className:"control-group",children:[l.jsx("button",{type:"button",className:`control-btn ${c==="vertical"?"is-active":""}`,onClick:()=>u("vertical"),title:"Diagram Pohon Vertikal (Atas ke Bawah)","aria-label":"Diagram vertikal",children:l.jsx(Ev,{size:15})}),l.jsx("button",{type:"button",className:`control-btn ${c==="horizontal"?"is-active":""}`,onClick:()=>u("horizontal"),title:"Flowchart Horizontal (Kiri ke Kanan)","aria-label":"Flowchart horizontal",children:l.jsx(Iv,{size:15})})]}),l.jsxs("div",{className:"control-group",children:[l.jsx("button",{type:"button",className:`control-btn ${ae?"is-active":""}`,onClick:()=>re(O=>!O),title:"Tampilkan / Sembunyikan Penanda Generasi","aria-label":"Toggle penanda generasi",children:l.jsx(r0,{size:15})}),l.jsx("button",{type:"button",className:`control-btn ${b?"is-active":""}`,onClick:I,title:"Sorot Garis Keturunan saat memilih anggota","aria-label":"Toggle sorot keturunan",children:l.jsx(Su,{size:15})})]}),l.jsxs("div",{className:"control-group",children:[l.jsx("button",{type:"button",className:"control-btn",onClick:()=>ne(.85),title:"Perkecil","aria-label":"Perkecil diagram",children:l.jsx(k0,{size:15})}),l.jsxs("button",{type:"button",className:"control-btn zoom-readout",onClick:()=>Z(O=>({...O,scale:1})),title:"Reset Zoom ke 100%",children:[Math.round(le.scale*100),"%"]}),l.jsx("button",{type:"button",className:"control-btn",onClick:()=>ne(1.18),title:"Perbesar","aria-label":"Perbesar diagram",children:l.jsx(Au,{size:15})}),l.jsx("button",{type:"button",className:"control-btn",onClick:he,title:"Sesuaikan seluruh diagram ke layar","aria-label":"Sesuaikan ke layar",children:l.jsx(y0,{size:15})}),l.jsx("button",{type:"button",className:"control-btn",onClick:he,title:"Reset posisi kanvas","aria-label":"Reset posisi",children:l.jsx(Si,{size:14})})]}),l.jsxs("div",{className:"control-group",children:[l.jsxs("button",{type:"button",className:"control-btn control-btn-label",onClick:w,title:"Unduh Diagram sebagai SVG Vektor",children:[l.jsx(hu,{size:14}),l.jsx("span",{children:"SVG"})]}),l.jsxs("button",{type:"button",className:"control-btn control-btn-label",onClick:x,title:"Unduh Diagram sebagai Gambar PNG Resolusi Tinggi",children:[l.jsx(l0,{size:14}),l.jsx("span",{children:"PNG"})]})]})]})]})}function e1({member:r,allMembers:d,generation:c,maxGenerations:u=0,currentMaxGeneration:m=0,canEdit:y=!0,canDelete:p=!0,highlightLineage:b,photoContext:I=null,onToggleHighlightLineage:w,onClose:x,onSelectAndFocus:g,onEdit:T,onDeleteRequest:J,onQuickAdd:Q}){if(!r)return null;const q=nk(r,d),D=ak(r),le=u>0&&(c??0)>=u,Z=u>0&&c===1&&m>=u,ie=r.jenisKelamin==="L"?"Laki-laki":r.jenisKelamin==="P"?"Perempuan":"Lainnya",X=r.jenisKelamin==="L"?"gender-male":r.jenisKelamin==="P"?"gender-female":"gender-other";return l.jsxs("aside",{className:"detail-drawer","aria-label":`Detail ${r.nama}`,children:[l.jsxs("div",{className:"detail-header",children:[l.jsxs("div",{className:"detail-badges",children:[c!==void 0&&l.jsxs("span",{className:"badge badge-gen",children:["Generasi ",c]}),l.jsx("span",{className:`badge ${X}`,children:ie}),r.statusHidup==="wafat"&&l.jsx("span",{className:"badge badge-deceased",children:"Wafat"})]}),l.jsx("button",{type:"button",className:"icon-btn",onClick:x,"aria-label":"Tutup panel detail",children:l.jsx(Nu,{size:18})})]}),l.jsxs("div",{className:"detail-profile",children:[l.jsx("div",{className:`detail-avatar ${X}`,children:l.jsx(Ti,{fotoUrl:r.fotoUrl,fallbackText:Nl(r.nama),alt:r.nama,photoContext:I})}),l.jsxs("div",{className:"detail-identity",children:[l.jsx("h2",{children:r.nama}),r.panggilan&&l.jsxs("p",{className:"detail-nick",children:["Dipanggil “",r.panggilan,"”"]}),l.jsxs("code",{className:"detail-id",children:["ID: ",r.id]})]})]}),l.jsxs("div",{className:"detail-action-row",children:[y&&l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>T(r),children:[l.jsx(fg,{size:14})," Edit"]}),l.jsxs("button",{type:"button",className:`btn btn-sm ${b?"btn-accent":"btn-secondary"}`,onClick:w,children:[l.jsx(Su,{size:14})," ",b?"Sorotan Aktif":"Sorot Keturunan"]}),p&&l.jsx("button",{type:"button",className:"btn btn-danger-ghost btn-sm",onClick:()=>J(r),"aria-label":`Hapus ${r.nama}`,title:"Hapus anggota",children:l.jsx(mg,{size:14})})]}),y&&l.jsxs("div",{className:"detail-section",children:[l.jsx("h3",{className:"section-label",children:"Tambah Relasi Cepat"}),l.jsxs("div",{className:"quick-add-grid",children:[l.jsxs("button",{type:"button",className:"quick-add-btn",disabled:le,title:le?`Batas maksimal ${u} generasi tercapai`:void 0,onClick:()=>Q("child",r),children:[l.jsx(Uv,{size:15}),l.jsx("span",{children:"+ Anak"})]}),l.jsxs("button",{type:"button",className:"quick-add-btn",onClick:()=>Q("spouse",r),children:[l.jsx(Gp,{size:15}),l.jsx("span",{children:"+ Pasangan"})]}),l.jsxs("button",{type:"button",className:"quick-add-btn",disabled:Z,title:Z?`Menambah orang tua melebihi batas ${u} generasi`:void 0,onClick:()=>Q("parent",r),children:[l.jsx(xd,{size:15}),l.jsx("span",{children:"+ Orang Tua"})]})]}),(le||Z)&&l.jsxs("p",{className:"field-hint",children:["Batas maksimal ",u," generasi untuk Family Tree ini telah tercapai."]})]}),l.jsxs("div",{className:"detail-section",children:[l.jsx("h3",{className:"section-label",children:"Informasi Pribadi"}),l.jsxs("dl",{className:"detail-meta-list",children:[l.jsxs("div",{children:[l.jsxs("dt",{children:[l.jsx(Lp,{size:14})," Lahir"]}),l.jsxs("dd",{children:[Xp(r.tanggalLahir),D!==null&&r.statusHidup==="hidup"?` (${D} thn)`:""]})]}),r.tempatLahir&&l.jsxs("div",{children:[l.jsxs("dt",{children:[l.jsx(p0,{size:14})," Tempat Lahir"]}),l.jsx("dd",{children:r.tempatLahir})]}),r.statusHidup==="wafat"&&l.jsxs("div",{children:[l.jsxs("dt",{children:[l.jsx(Lp,{size:14})," Wafat"]}),l.jsxs("dd",{children:[Xp(r.tanggalWafat),D!==null?` (Usia ${D} thn)`:""]})]})]})]}),(r.email||r.handphone||r.alamatDomisili)&&l.jsxs("div",{className:"detail-section",children:[l.jsx("h3",{className:"section-label",children:"Kontak & Domisili"}),l.jsxs("dl",{className:"detail-meta-list",children:[r.handphone&&l.jsxs("div",{children:[l.jsxs("dt",{children:[l.jsx(T0,{size:14})," Handphone"]}),l.jsx("dd",{children:r.handphone.replace(/[^\d+]/g,"")?l.jsx("a",{className:"detail-contact-link",href:`tel:${r.handphone.replace(/[^\d+]/g,"")}`,children:r.handphone}):r.handphone})]}),r.email&&l.jsxs("div",{children:[l.jsxs("dt",{children:[l.jsx(xu,{size:14})," Email"]}),l.jsx("dd",{children:/[\s<>]/.test(r.email)?r.email:l.jsx("a",{className:"detail-contact-link",href:`mailto:${r.email}`,children:r.email})})]}),r.alamatDomisili&&l.jsxs("div",{className:"detail-meta-stacked",children:[l.jsxs("dt",{children:[l.jsx(n0,{size:14})," Alamat Domisili"]}),l.jsx("dd",{className:"detail-address-value",children:r.alamatDomisili})]})]})]}),r.catatan&&l.jsxs("div",{className:"detail-section",children:[l.jsx("h3",{className:"section-label",children:"Catatan / Biografi"}),l.jsx("p",{className:"detail-notes",children:r.catatan})]}),l.jsxs("div",{className:"detail-section",children:[l.jsxs("h3",{className:"section-label",children:[l.jsx(wu,{size:13})," Hubungan Keluarga"]}),l.jsxs("div",{className:"relation-group",children:[l.jsx("span",{className:"relation-label",children:"Orang Tua"}),q.ayah||q.ibu?l.jsxs("div",{className:"relation-chips",children:[q.ayah&&l.jsxs("button",{type:"button",className:"relation-chip gender-male",onClick:()=>g(q.ayah.id),children:[l.jsx("small",{children:"Ayah"}),l.jsx("span",{children:q.ayah.nama})]}),q.ibu&&l.jsxs("button",{type:"button",className:"relation-chip gender-female",onClick:()=>g(q.ibu.id),children:[l.jsx("small",{children:"Ibu"}),l.jsx("span",{children:q.ibu.nama})]})]}):l.jsx("p",{className:"relation-empty",children:"Belum tercatat"})]}),l.jsxs("div",{className:"relation-group",children:[l.jsxs("span",{className:"relation-label",children:["Pasangan (",q.pasangan.length,")"]}),q.pasangan.length>0?l.jsx("div",{className:"relation-chips",children:q.pasangan.map(ae=>l.jsxs("button",{type:"button",className:"relation-chip",onClick:()=>g(ae.id),children:[l.jsx(Gp,{size:12,className:"chip-heart"}),l.jsx("span",{children:ae.nama})]},ae.id))}):l.jsx("p",{className:"relation-empty",children:"Belum tercatat"})]}),l.jsxs("div",{className:"relation-group",children:[l.jsxs("span",{className:"relation-label",children:["Anak (",q.anak.length,")"]}),q.anak.length>0?l.jsx("div",{className:"relation-chips",children:q.anak.map(ae=>l.jsx("button",{type:"button",className:"relation-chip",onClick:()=>g(ae.id),children:l.jsx("span",{children:ae.nama})},ae.id))}):l.jsx("p",{className:"relation-empty",children:"Belum ada anak tercatat"})]}),q.saudara.length>0&&l.jsxs("div",{className:"relation-group",children:[l.jsxs("span",{className:"relation-label",children:["Saudara Kandung (",q.saudara.length,")"]}),l.jsx("div",{className:"relation-chips",children:q.saudara.map(ae=>l.jsx("button",{type:"button",className:"relation-chip",onClick:()=>g(ae.id),children:l.jsx("span",{children:ae.nama})},ae.id))})]})]})]})}function Cs({open:r,onClose:d,title:c,subtitle:u,size:m="md",children:y}){const p=j.useRef(null),b=j.useId();j.useEffect(()=>{const w=p.current;w&&(r&&!w.open?w.showModal():!r&&w.open&&w.close())},[r]),j.useEffect(()=>{const w=p.current;if(!w||"closedBy"in HTMLDialogElement.prototype)return;let x=!1;const g=Q=>{const q=w.getBoundingClientRect();return Q.clientX<q.left||Q.clientX>q.right||Q.clientY<q.top||Q.clientY>q.bottom},T=Q=>{x=g(Q)},J=Q=>{x&&g(Q)&&w.close(),x=!1};return w.addEventListener("pointerdown",T),w.addEventListener("pointerup",J),()=>{w.removeEventListener("pointerdown",T),w.removeEventListener("pointerup",J)}},[]);const I=()=>{const w=p.current;w&&(w.returnValue=""),d()};return l.jsxs("dialog",{ref:p,className:`modal-dialog modal-${m}`,"aria-labelledby":b,onClose:I,closedby:"any",children:[l.jsxs("div",{className:"modal-header",children:[l.jsxs("div",{children:[l.jsx("h1",{id:b,className:"modal-title",children:c}),u&&l.jsx("p",{className:"modal-subtitle",children:u})]}),l.jsx("button",{type:"button",className:"icon-btn",onClick:()=>{var w;return(w=p.current)==null?void 0:w.close()},"aria-label":"Tutup dialog",children:l.jsx(Nu,{size:18})})]}),l.jsx("div",{className:"modal-body",children:y})]})}function a1({open:r,context:d,allMembers:c,canUploadPrivatePhoto:u=!1,photoContext:m=null,onClose:y,onSave:p}){var gn,Sa;const b=j.useId(),I=j.useRef(null),w=j.useRef(null),[x,g]=j.useState(""),[T,J]=j.useState(""),[Q,q]=j.useState("L"),[D,le]=j.useState(""),[Z,ie]=j.useState(""),[X,ae]=j.useState("hidup"),[re,se]=j.useState(""),[Se,z]=j.useState(""),[he,ne]=j.useState(""),[ce,me]=j.useState([]),[Ie,Ee]=j.useState(""),[O,L]=j.useState(null),[G,te]=j.useState(null),[ue,Y]=j.useState(""),[B,we]=j.useState(""),[S,V]=j.useState(""),[F,_]=j.useState(""),[ee,pe]=j.useState("ayah"),[ve,de]=j.useState(null),[xe,da]=j.useState(!1),[Ya,pa]=j.useState(!1),[sa,We]=j.useState(!1);j.useEffect(()=>{if(!(!r||!d)){if(da(!1),pa(!1),We(!1),de(null),L(null),te(k=>(k&&URL.revokeObjectURL(k),null)),d.mode==="edit"&&d.member){const k=d.member;g(k.nama),J(k.panggilan??""),q(k.jenisKelamin),le(k.tanggalLahir??""),ie(k.tempatLahir??""),ae(k.statusHidup),se(k.tanggalWafat??""),z(k.ayahId??""),ne(k.ibuId??""),me([...k.pasanganIds]),Y(k.email??""),we(k.handphone??""),V(k.alamatDomisili??""),Ee(k.fotoUrl??""),_(k.catatan??"");return}if(g(""),J(""),le(""),ie(""),ae("hidup"),se(""),Y(""),we(""),V(""),Ee(""),_(""),d.quickAdd){const{kind:k,anchor:W}=d.quickAdd;if(k==="child"){const Ue=W.pasanganIds[0]??"",Re=c.find(je=>je.id===Ue);W.jenisKelamin==="P"?(ne(W.id),z(Re?Re.id:"")):(z(W.id),ne(Re?Re.id:"")),q("L"),me([])}else if(k==="spouse")q(W.jenisKelamin==="L"?"P":"L"),z(""),ne(""),me([W.id]);else if(k==="parent"){const Ue=W.ayahId?"ibu":"ayah";pe(Ue),q(Ue==="ayah"?"L":"P"),z(""),ne("");const Re=Ue==="ayah"?W.ibuId:W.ayahId;me(Re?[Re]:[])}}else q("L"),z(""),ne(""),me([])}},[r,d,c]);const Be=(d==null?void 0:d.mode)==="edit"?(gn=d.member)==null?void 0:gn.id:void 0,aa=c.filter(k=>k.id!==Be).sort((k,W)=>k.nama.localeCompare(W.nama)),wa=xe&&x.trim().length<2,$e=Ya&&ue.trim()!==""&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ue.trim()),Xe=sa&&!O&&Ie.trim()!==""&&!Us(Ie.trim()),Ua=k=>{var Ue;const W=(Ue=k.target.files)==null?void 0:Ue[0];if(k.target.value="",!!W){if(!/^image\/(jpeg|jpg|png|webp)$/i.test(W.type)){de("Format foto harus JPG, PNG, atau WebP.");return}de(null),L(W),te(Re=>(Re&&URL.revokeObjectURL(Re),URL.createObjectURL(W)))}},Ne=k=>{me(W=>W.includes(k)?W.filter(Ue=>Ue!==k):[...W,k])},La=k=>{var $a,ba;k.preventDefault(),da(!0),pa(!0),We(!0),de(null);const W=x.trim();if(W.length<2){($a=I.current)==null||$a.focus();return}if(ue.trim()!==""&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ue.trim())||!O&&Ie.trim()!==""&&!Us(Ie.trim()))return;const Ue=(d==null?void 0:d.mode)==="edit"&&d.member?d.member.id:W0(c),Re={id:Ue,nama:W,panggilan:T.trim()||void 0,jenisKelamin:Q,tanggalLahir:D||void 0,tempatLahir:Z.trim()||void 0,statusHidup:X,tanggalWafat:X==="wafat"&&re||void 0,ayahId:Se||void 0,ibuId:he||void 0,pasanganIds:ce.filter(K=>K!==Ue),email:ue.trim()||void 0,handphone:B.trim()||void 0,alamatDomisili:S.trim()||void 0,fotoUrl:Ie.trim()||void 0,catatan:F.trim()||void 0},je=((ba=d==null?void 0:d.quickAdd)==null?void 0:ba.kind)==="parent"?{childId:d.quickAdd.anchor.id,role:ee}:void 0,ua=p(Re,je,O);if(typeof ua=="string"&&ua){de(ua);return}y()};let Ke="Tambah Anggota Keluarga",ya="Data akan otomatis tersusun dalam diagram silsilah.";if((d==null?void 0:d.mode)==="edit"&&d.member)Ke=`Edit Data — ${d.member.nama}`,ya=`ID: ${d.member.id}`;else if(d!=null&&d.quickAdd){const{kind:k,anchor:W}=d.quickAdd;k==="child"?(Ke=`Tambah Anak dari ${W.nama}`,ya="Relasi orang tua sudah diisi otomatis."):k==="spouse"?(Ke=`Tambah Pasangan untuk ${W.nama}`,ya="Relasi pasangan akan terhubung dua arah secara otomatis."):k==="parent"&&(Ke=`Tambah Orang Tua dari ${W.nama}`,ya="Akan otomatis ditautkan sebagai ayah atau ibu.")}return l.jsx(Cs,{open:r,onClose:y,title:Ke,subtitle:ya,size:"lg",children:l.jsxs("form",{className:"member-form",onSubmit:La,noValidate:!0,children:[ve&&l.jsx("div",{className:"feedback-banner is-error",role:"alert",children:ve}),((Sa=d==null?void 0:d.quickAdd)==null?void 0:Sa.kind)==="parent"&&l.jsxs("div",{className:"form-banner",children:[l.jsx("label",{htmlFor:`${b}-parent-role`,children:"Tautkan sebagai:"}),l.jsxs("div",{className:"segmented-inline",children:[l.jsxs("button",{type:"button",className:ee==="ayah"?"is-active":"",onClick:()=>{pe("ayah"),q("L")},children:["Ayah dari ",d.quickAdd.anchor.nama]}),l.jsxs("button",{type:"button",className:ee==="ibu"?"is-active":"",onClick:()=>{pe("ibu"),q("P")},children:["Ibu dari ",d.quickAdd.anchor.nama]})]})]}),l.jsxs("div",{className:"form-grid-2",children:[l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:`${b}-nama`,children:["Nama Lengkap ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("span",{id:`${b}-nama-hint`,className:"field-hint",children:"Gunakan nama lengkap beserta gelar bila ada (minimal 2 karakter)."}),l.jsx("input",{ref:I,id:`${b}-nama`,type:"text",required:!0,minLength:2,autoFocus:!0,value:x,placeholder:"Contoh: Ir. Bambang Santoso","aria-invalid":wa?"true":"false","aria-describedby":wa?`${b}-nama-hint ${b}-nama-err`:`${b}-nama-hint`,onBlur:()=>da(!0),onChange:k=>g(k.target.value)}),wa&&l.jsxs("div",{id:`${b}-nama-err`,className:"field-error",children:[l.jsx(rd,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:"Masukkan nama lengkap minimal 2 karakter."})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-panggilan`,children:"Nama Panggilan"}),l.jsx("span",{className:"field-hint",children:"Opsional, tampil di bawah nama pada kartu diagram."}),l.jsx("input",{id:`${b}-panggilan`,type:"text",value:T,placeholder:"Contoh: Pakde Bambang / Eyang Kakung",onChange:k=>J(k.target.value)})]})]}),l.jsxs("div",{className:"form-grid-3",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-gender`,children:"Jenis Kelamin"}),l.jsxs("select",{id:`${b}-gender`,value:Q,onChange:k=>q(k.target.value),children:[l.jsx("option",{value:"L",children:"Laki-laki"}),l.jsx("option",{value:"P",children:"Perempuan"}),l.jsx("option",{value:"X",children:"Lainnya"})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-status`,children:"Status"}),l.jsxs("select",{id:`${b}-status`,value:X,onChange:k=>ae(k.target.value),children:[l.jsx("option",{value:"hidup",children:"Masih Hidup"}),l.jsx("option",{value:"wafat",children:"Sudah Wafat"})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-tempat`,children:"Tempat Lahir"}),l.jsx("input",{id:`${b}-tempat`,type:"text",value:Z,placeholder:"Contoh: Yogyakarta",onChange:k=>ie(k.target.value)})]})]}),l.jsxs("div",{className:"form-grid-2",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-lahir`,children:"Tanggal Lahir"}),l.jsx("input",{id:`${b}-lahir`,type:"date",value:D,onChange:k=>le(k.target.value)})]}),X==="wafat"&&l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-wafat`,children:"Tanggal Wafat"}),l.jsx("input",{id:`${b}-wafat`,type:"date",value:re,onChange:k=>se(k.target.value)})]})]}),l.jsxs("fieldset",{className:"form-fieldset",children:[l.jsx("legend",{children:"Relasi Keluarga"}),l.jsxs("div",{className:"form-grid-2",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-ayah`,children:"Ayah"}),l.jsxs("select",{id:`${b}-ayah`,value:Se,onChange:k=>z(k.target.value),children:[l.jsx("option",{value:"",children:"— Belum / Tidak Tercatat —"}),aa.map(k=>l.jsxs("option",{value:k.id,children:[k.nama," (",k.id,")"]},k.id))]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-ibu`,children:"Ibu"}),l.jsxs("select",{id:`${b}-ibu`,value:he,onChange:k=>ne(k.target.value),children:[l.jsx("option",{value:"",children:"— Belum / Tidak Tercatat —"}),aa.map(k=>l.jsxs("option",{value:k.id,children:[k.nama," (",k.id,")"]},k.id))]})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("span",{className:"field-label-text",children:"Pasangan (bisa pilih lebih dari satu)"}),l.jsx("div",{className:"spouse-picker",children:aa.length===0?l.jsx("span",{className:"relation-empty",children:"Belum ada anggota lain."}):aa.map(k=>{const W=ce.includes(k.id);return l.jsxs("button",{type:"button",className:`spouse-option ${W?"is-selected":""}`,onClick:()=>Ne(k.id),"aria-pressed":W,children:[W&&l.jsx(fd,{size:13}),l.jsx("span",{children:k.nama})]},k.id)})})]})]}),l.jsxs("fieldset",{className:"form-fieldset",children:[l.jsx("legend",{children:"Kontak & Domisili"}),l.jsxs("div",{className:"form-grid-2",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-email`,children:"Email"}),l.jsx("input",{id:`${b}-email`,name:"email",type:"email",inputMode:"email",spellCheck:!1,autoCapitalize:"none",autoCorrect:"off",autoComplete:"off",value:ue,placeholder:"Contoh: nama@example.com","aria-invalid":$e?"true":"false","aria-describedby":$e?`${b}-email-err`:void 0,onBlur:()=>pa(!0),onChange:k=>Y(k.target.value)}),$e&&l.jsxs("div",{id:`${b}-email-err`,className:"field-error",children:[l.jsx(rd,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:"Masukkan alamat email yang valid (mis. nama@domain.com)."})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-handphone`,children:"No. Handphone"}),l.jsx("input",{id:`${b}-handphone`,name:"handphone",type:"tel",inputMode:"tel",spellCheck:!1,autoCapitalize:"none",autoCorrect:"off",autoComplete:"off",value:B,placeholder:"Contoh: 0812-3456-7890",onChange:k=>we(k.target.value)})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-alamat`,children:"Alamat Domisili"}),l.jsx("textarea",{id:`${b}-alamat`,name:"alamatDomisili",rows:2,maxLength:300,autoComplete:"off",value:S,placeholder:"Alamat tempat tinggal saat ini (jalan, kelurahan/kecamatan, kota)...",onChange:k=>V(k.target.value)})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-foto`,children:"Foto Profil Anggota"}),l.jsx("span",{id:`${b}-foto-hint`,className:"field-hint",children:u?'Unggah foto privat ke subfolder Drive "Picture" (otomatis dinamai sesuai ID anggota) atau tempel URL gambar.':"Tempel link gambar langsung atau link berbagi Google Drive (otomatis dikonversi)."}),l.jsxs("div",{className:"photo-input-row",children:[l.jsx("div",{className:"photo-mini-preview",children:l.jsx(Ti,{fotoUrl:Ie,fallbackText:Nl(x||"FT"),photoContext:m,previewOverride:G})}),l.jsx("input",{id:`${b}-foto`,type:"text",value:Ie,placeholder:"https://... atau unggah foto privat","aria-invalid":Xe?"true":"false","aria-describedby":Xe?`${b}-foto-hint ${b}-foto-err`:`${b}-foto-hint`,onBlur:()=>We(!0),onChange:k=>{Ee(k.target.value),L(null),te(W=>(W&&URL.revokeObjectURL(W),null))}}),u&&l.jsxs(l.Fragment,{children:[l.jsx("input",{ref:w,type:"file",accept:"image/jpeg,image/png,image/webp",className:"visually-hidden",onChange:Ua}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{var k;return(k=w.current)==null?void 0:k.click()},children:[l.jsx(Al,{size:14})," ",O?"Ganti File":"Upload Foto"]})]})]}),O&&l.jsxs("span",{className:"field-hint",children:["Siap diunggah ke folder ",l.jsx("code",{children:"Picture"})," saat disimpan (",O.name,")."]}),Xe&&l.jsxs("div",{id:`${b}-foto-err`,className:"field-error",children:[l.jsx(rd,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:"URL foto harus diawali dengan https:// atau http://."})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${b}-catatan`,children:"Catatan / Biografi Singkat"}),l.jsx("textarea",{id:`${b}-catatan`,rows:3,value:F,placeholder:"Profesi, hobi, kota domisili, atau cerita kenangan keluarga...",onChange:k=>_(k.target.value)})]}),l.jsxs("div",{className:"modal-footer",children:[l.jsx("button",{type:"button",className:"btn btn-secondary",onClick:y,children:"Batal"}),l.jsx("button",{type:"submit",className:"btn btn-primary",children:(d==null?void 0:d.mode)==="edit"?"Simpan Perubahan":"Tambahkan ke Silsilah"})]})]})})}function n1({members:r,generationById:d,selectedMemberId:c,canEdit:u=!0,canDelete:m=!0,photoContext:y=null,onSelectInDiagram:p,onEdit:b,onDeleteRequest:I,onAddNew:w}){const[x,g]=j.useState("ALL"),[T,J]=j.useState("ALL"),Q=j.useMemo(()=>new Map(r.map(D=>[D.id,D])),[r]),q=j.useMemo(()=>r.filter(D=>!(x!=="ALL"&&D.jenisKelamin!==x||T!=="ALL"&&D.statusHidup!==T)).sort((D,le)=>{const Z=d.get(D.id)??99,ie=d.get(le.id)??99;return Z!==ie?Z-ie:(D.tanggalLahir??"9999").localeCompare(le.tanggalLahir??"9999")}),[r,x,T,d]);return l.jsxs("div",{className:"table-view",children:[l.jsxs("div",{className:"table-toolbar",children:[l.jsxs("div",{className:"table-filters",children:[l.jsxs("div",{className:"filter-pill-group",role:"group","aria-label":"Filter jenis kelamin",children:[l.jsxs("button",{type:"button",className:x==="ALL"?"is-active":"",onClick:()=>g("ALL"),children:["Semua (",r.length,")"]}),l.jsx("button",{type:"button",className:x==="L"?"is-active":"",onClick:()=>g("L"),children:"Laki-laki"}),l.jsx("button",{type:"button",className:x==="P"?"is-active":"",onClick:()=>g("P"),children:"Perempuan"})]}),l.jsxs("div",{className:"filter-pill-group",role:"group","aria-label":"Filter status",children:[l.jsx("button",{type:"button",className:T==="ALL"?"is-active":"",onClick:()=>J("ALL"),children:"Semua Status"}),l.jsx("button",{type:"button",className:T==="hidup"?"is-active":"",onClick:()=>J("hidup"),children:"Hidup"}),l.jsx("button",{type:"button",className:T==="wafat"?"is-active":"",onClick:()=>J("wafat"),children:"Wafat"})]})]}),u&&l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:w,children:[l.jsx(Au,{size:15})," Tambah Anggota"]})]}),l.jsx("div",{className:"table-scroll",children:l.jsxs("table",{className:"data-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"ID"}),l.jsx("th",{children:"Gen"}),l.jsx("th",{children:"Nama Anggota"}),l.jsx("th",{children:"Gender"}),l.jsx("th",{children:"Lahir / Status"}),l.jsx("th",{children:"Kontak & Domisili"}),l.jsx("th",{children:"Orang Tua"}),l.jsx("th",{children:"Pasangan"}),l.jsx("th",{className:"col-actions",children:"Aksi"})]})}),l.jsx("tbody",{children:q.length===0?l.jsx("tr",{children:l.jsx("td",{colSpan:9,className:"table-empty-cell",children:"Tidak ada anggota yang cocok dengan filter saat ini."})}):q.map(D=>{const le=D.ayahId?Q.get(D.ayahId):void 0,Z=D.ibuId?Q.get(D.ibuId):void 0,ie=D.pasanganIds.map(ae=>{var re;return(re=Q.get(ae))==null?void 0:re.nama}).filter(Boolean).join(", "),X=d.get(D.id);return l.jsxs("tr",{className:c===D.id?"is-selected":"",children:[l.jsx("td",{children:l.jsx("code",{className:"table-id",children:D.id})}),l.jsx("td",{children:X?l.jsxs("span",{className:"badge badge-gen",children:["G",X]}):"—"}),l.jsx("td",{children:l.jsxs("div",{className:"table-person-cell",children:[l.jsx("span",{className:`table-avatar ${D.jenisKelamin==="L"?"gender-male":D.jenisKelamin==="P"?"gender-female":"gender-other"}`,children:l.jsx(Ti,{fotoUrl:D.fotoUrl,fallbackText:Nl(D.nama),photoContext:y})}),l.jsxs("div",{children:[l.jsx("div",{className:"table-person-name",children:D.nama}),D.panggilan&&l.jsxs("div",{className:"table-person-sub",children:["“",D.panggilan,"”"]})]})]})}),l.jsx("td",{children:l.jsx("span",{className:`badge ${D.jenisKelamin==="L"?"gender-male":D.jenisKelamin==="P"?"gender-female":"gender-other"}`,children:D.jenisKelamin==="L"?"Laki-laki":D.jenisKelamin==="P"?"Perempuan":"Lainnya"})}),l.jsxs("td",{children:[l.jsx("div",{children:Ad(D)}),D.tempatLahir&&l.jsx("div",{className:"table-person-sub",children:D.tempatLahir})]}),l.jsx("td",{children:D.handphone||D.email||D.alamatDomisili?l.jsxs("div",{className:"table-rel-stack",children:[D.handphone&&l.jsx("span",{children:D.handphone}),D.email&&l.jsx("span",{children:D.email}),D.alamatDomisili&&l.jsx("span",{className:"table-person-sub",children:D.alamatDomisili})]}):l.jsx("span",{className:"muted",children:"—"})}),l.jsx("td",{children:le||Z?l.jsxs("div",{className:"table-rel-stack",children:[le&&l.jsxs("span",{children:["Ayah: ",le.nama]}),Z&&l.jsxs("span",{children:["Ibu: ",Z.nama]})]}):l.jsx("span",{className:"muted",children:"—"})}),l.jsx("td",{children:ie||l.jsx("span",{className:"muted",children:"—"})}),l.jsx("td",{className:"col-actions",children:l.jsxs("div",{className:"table-actions",children:[l.jsx("button",{type:"button",className:"icon-btn",title:"Lihat di Diagram","aria-label":`Lihat ${D.nama} di diagram`,onClick:()=>p(D.id),children:l.jsx(ht,{size:15})}),u&&l.jsx("button",{type:"button",className:"icon-btn",title:"Edit","aria-label":`Edit ${D.nama}`,onClick:()=>b(D),children:l.jsx(fg,{size:15})}),m&&l.jsx("button",{type:"button",className:"icon-btn icon-btn-danger",title:"Hapus","aria-label":`Hapus ${D.nama}`,onClick:()=>I(D),children:l.jsx(mg,{size:15})})]})})]},D.id)})})]})})]})}const t1=`/**
 * Google Apps Script — Multi-Family-Tree Database Connector + RBAC + Drive Picture Proxy
 *
 * Fitur:
 * - Multi Family Tree dengan Owner & grup akses (FamilyAccess: owner, admin, editor, viewer) terpisah per silsilah
 * - Pendaftaran / Register Family Tree baru oleh pengguna (otomatis membuat Folder Drive, Google Sheet, & subfolder Picture)
 * - Pembatasan jumlah generasi per Family Tree (default 3 generasi, dapat diubah oleh App Owner ke angka lain atau 0 = Tanpa Batas)
 * - Upload foto profil anggota & logo keluarga ke subfolder "Picture" dengan penamaan file sesuai ID (<id>.<ext>)
 * - Akses foto privat via proxy terautentikasi (file Drive tetap Private)
 * - Hash password HMAC-SHA256 berulang (2.000 iterasi) + salt per user + PASSWORD_PEPPER di Script Properties
 * - Session token 6 jam + pencabutan sesi saat ganti/reset password + rate limit login & register + LockService + AuditLog
 */

const SHEET_ANGGOTA = 'Anggota';
const SHEET_USERS = 'Users';
const SHEET_FAMILIES = 'Families';
const SHEET_ACCESS = 'FamilyAccess';
const SHEET_DONATIONS = 'Donations';
const SHEET_SUPPORT = 'SupportInbox';
const SHEET_AUDIT = 'AuditLog';

const HEADERS_ANGGOTA = [
  'id',
  'nama',
  'panggilan',
  'jenis_kelamin',
  'tanggal_lahir',
  'tempat_lahir',
  'status_hidup',
  'tanggal_wafat',
  'ayah_id',
  'ibu_id',
  'pasangan_ids',
  'email',
  'handphone',
  'alamat_domisili',
  'foto_url',
  'catatan',
];

const HEADERS_USERS = [
  'user_id',
  'username',
  'nama',
  'is_app_owner',
  'aktif',
  'salt',
  'password_hash',
  'created_at',
  'updated_at',
  'email',
];

const HEADERS_FAMILIES = [
  'family_id',
  'family_name',
  'owner_user_id',
  'spreadsheet_id',
  'folder_id',
  'picture_folder_id',
  'logo_foto_ref',
  'max_generations',
  'aktif',
  'created_at',
  'updated_at',
  'donasi_aktif',
];

const HEADERS_ACCESS = [
  'access_id',
  'family_id',
  'user_id',
  'role',
  'aktif',
  'created_at',
  'updated_at',
];

const HEADERS_AUDIT = [
  'timestamp',
  'family_id',
  'username',
  'role',
  'action',
  'target_id',
  'status',
  'detail',
];

const HEADERS_DONATIONS = [
  'donation_id',
  'family_id',
  'family_name',
  'owner_username',
  'jumlah_donasi',
  'waktu',
  'bukti_file_id',
  'bukti_file_name',
  'status',
  'catatan',
];

const HEADERS_SUPPORT = [
  'ticket_id',
  'waktu',
  'family_id',
  'family_name',
  'username',
  'pengirim_nama',
  'kontak_pengirim',
  'kategori',
  'subjek',
  'pesan',
  'status',
];

const VALID_ROLES = {
  owner: true,
  admin: true,
  editor: true,
  viewer: true,
};

const MIME_TO_EXT = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const PROP_PEPPER = 'PASSWORD_PEPPER';
const PROP_DATA_FOLDER_ID = 'DATA_FOLDER_ID';
const PROP_DEFAULT_MAX_GEN = 'DEFAULT_MAX_GENERATIONS';
const PROP_ALLOW_SIGNUP = 'ALLOW_PUBLIC_SIGNUP';
const PROP_QRIS_FILE_ID = 'QRIS_FILE_ID';
const PROP_CHAT_WEBHOOK_URL = 'GOOGLE_CHAT_WEBHOOK_URL';
const PROP_CHAT_LINK_URL = 'GOOGLE_CHAT_LINK_URL';
const PROP_SUPPORT_EMAIL = 'SUPPORT_NOTIFY_EMAIL';
const REVOKED_PROP_PREFIX = 'pw_revoked_';

const HASH_ITERATIONS = 2000;
const SESSION_TTL_SECONDS = 21600; // 6 jam
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const RATE_LIMIT_WINDOW_SECONDS = 900; // 15 menit
const REGISTER_LIMIT_MAX = 5;
const REGISTER_LIMIT_WINDOW = 3600; // 1 jam
const REGISTER_GLOBAL_LIMIT_MAX = 15;
const FAMILY_CREATE_LIMIT_MAX = 5;
const SUPPORT_LIMIT_MAX = 5;
const SUPPORT_LIMIT_WINDOW = 1800; // 30 menit
const SUPPORT_GLOBAL_LIMIT_MAX = 25;
const SUPPORT_GLOBAL_LIMIT_WINDOW = 900; // 15 menit
const OTP_TTL_SECONDS = 900; // 15 menit
const OTP_MAX_VERIFY_ATTEMPTS = 5;
const OTP_REQUEST_LIMIT_MAX = 3;
const OTP_GLOBAL_LIMIT_MAX = 15;
const MAX_PHOTO_BYTES = 1500000; // 1.5 MB
const MAX_MEMBERS_PER_BATCH = 2000;
const MAX_DONATION_AMOUNT = 1000000000000;

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function bytesToHex(bytes) {
  return bytes
    .map(function (b) {
      return ('0' + (b & 0xff).toString(16)).slice(-2);
    })
    .join('');
}

function sha256Hex(text) {
  var digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(text),
    Utilities.Charset.UTF_8
  );
  return bytesToHex(digest);
}

function getOrInitPepper() {
  var props = PropertiesService.getScriptProperties();
  var pepper = props.getProperty(PROP_PEPPER);
  if (!pepper) {
    pepper = sha256Hex(
      Utilities.getUuid() + ':' + Utilities.getUuid() + ':' + new Date().getTime()
    );
    props.setProperty(PROP_PEPPER, pepper);
  }
  return pepper;
}

function getAppConfig() {
  var props = PropertiesService.getScriptProperties();
  var rawMaxGen = props.getProperty(PROP_DEFAULT_MAX_GEN);
  var defaultMaxGenerations = rawMaxGen === null ? 3 : Math.max(0, parseInt(rawMaxGen, 10) || 0);
  var rawAllow = props.getProperty(PROP_ALLOW_SIGNUP);
  var allowPublicSignup = rawAllow === null ? true : rawAllow === 'TRUE';
  var dataFolderId = String(props.getProperty(PROP_DATA_FOLDER_ID) || '').trim();
  var qrisFileId = String(props.getProperty(PROP_QRIS_FILE_ID) || '').trim();
  var chatWebhookUrl = String(props.getProperty(PROP_CHAT_WEBHOOK_URL) || '').trim();
  var chatLinkUrl = String(props.getProperty(PROP_CHAT_LINK_URL) || '').trim();
  var supportNotifyEmail = String(props.getProperty(PROP_SUPPORT_EMAIL) || '').trim();
  return {
    dataFolderId: dataFolderId,
    defaultMaxGenerations: defaultMaxGenerations,
    allowPublicSignup: allowPublicSignup,
    hasQris: Boolean(qrisFileId),
    chatLinkUrl: chatLinkUrl,
    hasChatWebhook: Boolean(chatWebhookUrl),
    supportNotifyEmail: supportNotifyEmail,
  };
}

function getOrInitDataFolder() {
  var props = PropertiesService.getScriptProperties();
  var folderId = String(props.getProperty(PROP_DATA_FOLDER_ID) || '').trim();
  if (folderId) {
    try {
      var existing = DriveApp.getFolderById(folderId);
      if (!existing.isTrashed()) return existing;
    } catch (e) {
      // Fallback buat folder baru bila ID tidak valid/tidak bisa diakses
    }
  }
  var folder = DriveApp.createFolder('FamilyTree_Data');
  props.setProperty(PROP_DATA_FOLDER_ID, folder.getId());
  return folder;
}

function getOrInitDonationFolder() {
  var rootFolder = getOrInitDataFolder();
  var iter = rootFolder.getFoldersByName('donation');
  while (iter.hasNext()) {
    var f = iter.next();
    if (!f.isTrashed()) return f;
  }
  return rootFolder.createFolder('donation');
}

function derivePasswordHash(password, salt, pepper, iterations) {
  var iters = iterations || HASH_ITERATIONS;
  var key = String(pepper) + ':' + String(salt);
  var current = String(password) + ':' + String(salt);
  for (var i = 0; i < iters; i++) {
    var sig = Utilities.computeHmacSha256Signature(current, key, Utilities.Charset.UTF_8);
    current = bytesToHex(sig);
  }
  return 'hmac-sha256$' + iters + '$' + current;
}

function constantTimeEqual(a, b) {
  var sa = String(a || '');
  var sb = String(b || '');
  var maxLen = Math.max(sa.length, sb.length);
  var diff = sa.length ^ sb.length;
  for (var i = 0; i < maxLen; i++) {
    var ca = i < sa.length ? sa.charCodeAt(i) : 0;
    var cb = i < sb.length ? sb.charCodeAt(i) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}

function verifyPasswordHash(password, salt, storedHash, pepper) {
  if (!storedHash || typeof storedHash !== 'string') return false;
  var parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'hmac-sha256') return false;
  var iters = parseInt(parts[1], 10);
  if (!iters || iters < 1 || iters > 50000) return false;
  var computed = derivePasswordHash(password, salt, pepper, iters);
  return constantTimeEqual(computed, storedHash);
}

function generateSessionToken() {
  return sha256Hex(
    Utilities.getUuid() +
      ':' +
      Utilities.getUuid() +
      ':' +
      Utilities.getUuid() +
      ':' +
      Date.now() +
      ':' +
      Math.random()
  );
}

function sanitizeCellValue(value) {
  var str = value === null || value === undefined ? '' : String(value);
  var trimmed = str.replace(/^\\s+/, '');
  if (trimmed.length > 0 && /^[=+\\-@\\t\\r]/.test(trimmed)) {
    return "'" + str;
  }
  return str;
}

function sanitizeFolderPart(name) {
  return String(name || 'Keluarga')
    .replace(/[\\\\/:*?"<>|]/g, '-')
    .trim()
    .slice(0, 60);
}

function normalizeUsername(username) {
  return String(username || '')
    .trim()
    .toLowerCase();
}

function isTrueFlag(val) {
  if (val === true) return true;
  var s = String(val === null || val === undefined ? '' : val)
    .trim()
    .toUpperCase();
  return s === 'TRUE' || s === '1' || s === 'YA';
}

function validatePasswordInput(password) {
  if (typeof password !== 'string' || password.length < 8) {
    return 'Password minimal 8 karakter.';
  }
  if (password.length > 128) {
    return 'Password maksimal 128 karakter.';
  }
  return null;
}

function validateUsernameInput(username) {
  if (!username || username.length < 3 || username.length > 64) {
    return 'Username harus 3–64 karakter.';
  }
  if (!/^[a-z0-9][a-z0-9._@-]*$/.test(username)) {
    return 'Username harus diawali huruf/angka dan hanya boleh berisi huruf, angka, titik, garis bawah, atau strip.';
  }
  return null;
}

function normalizeEmail(email) {
  return String(email || '')
    .trim()
    .toLowerCase();
}

function isValidEmailAddress(email) {
  var s = normalizeEmail(email);
  if (!s || /[\\r\\n]/.test(s) || s.length > 160) return false;
  return /^[^\\s@<>]+@[^\\s@<>]+\\.[^\\s@<>]{2,}$/.test(s);
}

function generateSixDigitOtp() {
  var hex = sha256Hex(
    Utilities.getUuid() + ':' + Utilities.getUuid() + ':' + Date.now() + ':' + Math.random()
  );
  var num = parseInt(hex.slice(0, 8), 16) % 1000000;
  return ('000000' + String(num)).slice(-6);
}

function isSafeId(val, minLen, maxLen) {
  var s = String(val || '').trim();
  if (s.length < (minLen || 1) || s.length > (maxLen || 120)) return false;
  return /^[a-zA-Z0-9_-]+$/.test(s);
}

function sanitizeSingleLine(val, maxLen) {
  var s = String(val === null || val === undefined ? '' : val)
    .replace(/[\\r\\n\\t]+/g, ' ')
    .trim();
  return maxLen ? s.slice(0, maxLen) : s;
}

function hasValidImageMagicBytes(bytes, mimeType) {
  if (!bytes || bytes.length < 12) return false;
  var b0 = bytes[0] & 0xff;
  var b1 = bytes[1] & 0xff;
  var b2 = bytes[2] & 0xff;
  var b3 = bytes[3] & 0xff;
  if (mimeType === 'image/jpeg' || mimeType === 'image/jpg') {
    return b0 === 0xff && b1 === 0xd8 && b2 === 0xff;
  }
  if (mimeType === 'image/png') {
    return b0 === 0x89 && b1 === 0x50 && b2 === 0x4e && b3 === 0x47;
  }
  if (mimeType === 'image/webp') {
    return (
      b0 === 0x52 &&
      b1 === 0x49 &&
      b2 === 0x46 &&
      b3 === 0x46 &&
      (bytes[8] & 0xff) === 0x57 &&
      (bytes[9] & 0xff) === 0x45 &&
      (bytes[10] & 0xff) === 0x42 &&
      (bytes[11] & 0xff) === 0x50
    );
  }
  return false;
}

function getOrCreateSheetOn(ss, name, headers, headerBg) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet
      .getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground(headerBg || '#e6f0ec');
    sheet.setFrozenRows(1);
  } else {
    var currentCols = Math.max(sheet.getLastColumn(), 1);
    var existingHeaders = sheet
      .getRange(1, 1, 1, currentCols)
      .getValues()[0]
      .map(function (h) {
        return String(h || '').trim();
      });
    var missingHeaders = headers.filter(function (h) {
      return existingHeaders.indexOf(h) === -1;
    });
    if (missingHeaders.length > 0) {
      var startCol = currentCols + 1;
      sheet.getRange(1, startCol, 1, missingHeaders.length).setValues([missingHeaders]);
      sheet
        .getRange(1, startCol, 1, missingHeaders.length)
        .setFontWeight('bold')
        .setBackground(headerBg || '#e6f0ec');
    }
  }
  return sheet;
}

function getUsersSheet() {
  return getOrCreateSheetOn(
    SpreadsheetApp.getActiveSpreadsheet(),
    SHEET_USERS,
    HEADERS_USERS,
    '#e8eef5'
  );
}

function getFamiliesSheet() {
  return getOrCreateSheetOn(
    SpreadsheetApp.getActiveSpreadsheet(),
    SHEET_FAMILIES,
    HEADERS_FAMILIES,
    '#e9f2ed'
  );
}

function getAccessSheet() {
  return getOrCreateSheetOn(
    SpreadsheetApp.getActiveSpreadsheet(),
    SHEET_ACCESS,
    HEADERS_ACCESS,
    '#f3eef7'
  );
}

function getAuditSheet() {
  return getOrCreateSheetOn(
    SpreadsheetApp.getActiveSpreadsheet(),
    SHEET_AUDIT,
    HEADERS_AUDIT,
    '#f4efe6'
  );
}

function getDonationsSheet() {
  return getOrCreateSheetOn(
    SpreadsheetApp.getActiveSpreadsheet(),
    SHEET_DONATIONS,
    HEADERS_DONATIONS,
    '#fdf4e7'
  );
}

function readAllDonationsRaw() {
  return readSheetObjects(getDonationsSheet()).map(function (rec) {
    return {
      rowIndex: rec._rowIndex,
      donationId: String(rec.donation_id || '').trim(),
      familyId: String(rec.family_id || '').trim(),
      familyName: String(rec.family_name || '').trim(),
      ownerUsername: String(rec.owner_username || '').trim(),
      jumlahDonasi: Number(rec.jumlah_donasi) || 0,
      waktu: String(rec.waktu || '').trim(),
      buktiFileId: String(rec.bukti_file_id || '').trim(),
      buktiFileName: String(rec.bukti_file_name || '').trim(),
      status: String(rec.status || 'tercatat').trim(),
      catatan: String(rec.catatan || '').trim(),
    };
  });
}

function getSupportSheet() {
  return getOrCreateSheetOn(
    SpreadsheetApp.getActiveSpreadsheet(),
    SHEET_SUPPORT,
    HEADERS_SUPPORT,
    '#eaf2fb'
  );
}

function readAllSupportRaw() {
  return readSheetObjects(getSupportSheet()).map(function (rec) {
    return {
      rowIndex: rec._rowIndex,
      ticketId: String(rec.ticket_id || '').trim(),
      waktu: String(rec.waktu || '').trim(),
      familyId: String(rec.family_id || '').trim(),
      familyName: String(rec.family_name || '').trim(),
      username: String(rec.username || '').trim(),
      pengirimNama: String(rec.pengirim_nama || '').trim(),
      kontakPengirim: String(rec.kontak_pengirim || '').trim(),
      kategori: String(rec.kategori || '').trim(),
      subjek: String(rec.subjek || '').trim(),
      pesan: String(rec.pesan || '').trim(),
      status: String(rec.status || 'baru').trim(),
    };
  });
}

function writeAuditLog(familyId, username, role, action, targetId, status, detail) {
  try {
    var sheet = getAuditSheet();
    sheet.appendRow([
      new Date().toISOString(),
      sanitizeCellValue(familyId || '-'),
      sanitizeCellValue(username || '-'),
      role || '-',
      action || '-',
      sanitizeCellValue(targetId || '-'),
      status || 'OK',
      sanitizeCellValue(detail || ''),
    ]);
  } catch (e) {
    // Jangan blokir respons utama bila audit gagal
  }
}

function readSheetObjects(sheet) {
  var values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  var headers = values[0].map(function (h) {
    return String(h || '').trim();
  });
  var rows = [];
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var isEmpty = row.every(function (cell) {
      return String(cell).trim() === '';
    });
    if (isEmpty) continue;
    var rec = { _rowIndex: i + 1 };
    headers.forEach(function (key, idx) {
      var val = row[idx];
      if (val instanceof Date) {
        rec[key] = Utilities.formatDate(val, Session.getScriptTimeZone(), 'yyyy-MM-dd');
      } else {
        rec[key] = val;
      }
    });
    rows.push(rec);
  }
  return rows;
}

function readAllUsersRaw() {
  return readSheetObjects(getUsersSheet()).map(function (rec) {
    return {
      rowIndex: rec._rowIndex,
      userId: String(rec.user_id || '').trim(),
      username: normalizeUsername(rec.username),
      nama: String(rec.nama || '').trim(),
      email: normalizeEmail(rec.email),
      isAppOwner: isTrueFlag(rec.is_app_owner),
      aktif: isTrueFlag(rec.aktif),
      salt: String(rec.salt || '').trim(),
      passwordHash: String(rec.password_hash || '').trim(),
      createdAt: String(rec.created_at || ''),
      updatedAt: String(rec.updated_at || ''),
    };
  });
}

function readAllFamiliesRaw() {
  return readSheetObjects(getFamiliesSheet()).map(function (rec) {
    var rawMax = rec.max_generations;
    var maxGen =
      rawMax === '' || rawMax === null || rawMax === undefined
        ? 3
        : Math.max(0, parseInt(String(rawMax), 10) || 0);
    var donationEnabled =
      rec.donasi_aktif === '' || rec.donasi_aktif === null || rec.donasi_aktif === undefined
        ? true
        : isTrueFlag(rec.donasi_aktif);
    return {
      rowIndex: rec._rowIndex,
      familyId: String(rec.family_id || '').trim(),
      familyName: String(rec.family_name || '').trim(),
      ownerUserId: String(rec.owner_user_id || '').trim(),
      spreadsheetId: String(rec.spreadsheet_id || '').trim(),
      folderId: String(rec.folder_id || '').trim(),
      pictureFolderId: String(rec.picture_folder_id || '').trim(),
      logoFotoRef: String(rec.logo_foto_ref || '').trim(),
      maxGenerations: maxGen,
      aktif: isTrueFlag(rec.aktif),
      donationEnabled: donationEnabled,
      createdAt: String(rec.created_at || ''),
      updatedAt: String(rec.updated_at || ''),
    };
  });
}

function readAllAccessRaw() {
  return readSheetObjects(getAccessSheet()).map(function (rec) {
    var roleStr = String(rec.role || 'viewer')
      .trim()
      .toLowerCase();
    return {
      rowIndex: rec._rowIndex,
      accessId: String(rec.access_id || '').trim(),
      familyId: String(rec.family_id || '').trim(),
      userId: String(rec.user_id || '').trim(),
      role: VALID_ROLES[roleStr] ? roleStr : 'viewer',
      aktif: isTrueFlag(rec.aktif),
      createdAt: String(rec.created_at || ''),
      updatedAt: String(rec.updated_at || ''),
    };
  });
}

function nextPrefixedId(items, field, prefix) {
  var existing = {};
  items.forEach(function (it) {
    existing[it[field]] = true;
  });
  var n = items.length + 1;
  while (existing[prefix + ('000' + n).slice(-3)]) {
    n++;
  }
  return prefix + ('000' + n).slice(-3);
}

function findUserByUsername(username) {
  var target = normalizeUsername(username);
  if (!target) return null;
  var users = readAllUsersRaw();
  for (var i = 0; i < users.length; i++) {
    if (users[i].username === target) return users[i];
  }
  return null;
}

function findActiveUserByEmail(email, excludeUserId) {
  var target = normalizeEmail(email);
  if (!target) return null;
  var users = readAllUsersRaw();
  for (var i = 0; i < users.length; i++) {
    var u = users[i];
    if (u.aktif && u.email && u.email === target && (!excludeUserId || u.userId !== excludeUserId)) {
      return u;
    }
  }
  return null;
}

function findUserByIdentifier(identifier) {
  var target = normalizeUsername(identifier);
  if (!target) return null;
  var users = readAllUsersRaw();
  for (var i = 0; i < users.length; i++) {
    if (users[i].username === target) return users[i];
  }
  var emailMatches = [];
  for (var j = 0; j < users.length; j++) {
    if (users[j].aktif && users[j].email && users[j].email === target) {
      emailMatches.push(users[j]);
    }
  }
  // Tolak bila ada duplikasi email agar pemulihan akun tidak ambigu
  if (emailMatches.length === 1) return emailMatches[0];
  return null;
}

function findUserById(userId) {
  var target = String(userId || '').trim();
  if (!target) return null;
  var users = readAllUsersRaw();
  for (var i = 0; i < users.length; i++) {
    if (users[i].userId === target) return users[i];
  }
  return null;
}

function findFamilyById(familyId) {
  var target = String(familyId || '').trim();
  if (!target) return null;
  var families = readAllFamiliesRaw();
  for (var i = 0; i < families.length; i++) {
    if (families[i].familyId === target) return families[i];
  }
  return null;
}

function toPublicUser(u) {
  return {
    userId: u.userId,
    username: u.username,
    nama: u.nama,
    email: u.email || '',
    isAppOwner: Boolean(u.isAppOwner),
  };
}

function createSupportTicketInternal(
  resolvedFamilyId,
  resolvedFamilyName,
  resolvedUsername,
  pengirimNama,
  kontakPengirim,
  kategori,
  subjek,
  pesan
) {
  var safeFamilyId = sanitizeSingleLine(resolvedFamilyId || '-', 40) || '-';
  var safeFamilyName = sanitizeSingleLine(resolvedFamilyName || '-', 120) || '-';
  var safeUsername = sanitizeSingleLine(resolvedUsername || '-', 80) || '-';
  var safePengirimNama = sanitizeSingleLine(pengirimNama || '-', 100) || '-';
  var safeKontak = sanitizeSingleLine(kontakPengirim || '-', 120) || '-';
  var safeKategori = sanitizeSingleLine(kategori || 'Pertanyaan Umum', 60) || 'Pertanyaan Umum';
  var safeSubjek = sanitizeSingleLine(subjek || '-', 140) || '-';
  var safePesan = String(pesan || '').replace(/\\r\\n?/g, '\\n').trim().slice(0, 2000);

  var tz = Session.getScriptTimeZone();
  var waktuFormatted = Utilities.formatDate(new Date(), tz, 'yyyy/MM/dd HH:mm');
  var tickets = readAllSupportRaw();
  var ticketId = nextPrefixedId(tickets, 'ticketId', 'sup-');

  getSupportSheet().appendRow([
    ticketId,
    waktuFormatted,
    sanitizeCellValue(safeFamilyId),
    sanitizeCellValue(safeFamilyName),
    sanitizeCellValue(safeUsername),
    sanitizeCellValue(safePengirimNama),
    sanitizeCellValue(safeKontak),
    sanitizeCellValue(safeKategori),
    sanitizeCellValue(safeSubjek),
    sanitizeCellValue(safePesan),
    'baru',
  ]);

  var props = PropertiesService.getScriptProperties();
  var webhookUrl = String(props.getProperty(PROP_CHAT_WEBHOOK_URL) || '').trim();
  var notifyEmail = String(props.getProperty(PROP_SUPPORT_EMAIL) || '').trim();
  var chatDelivered = false;
  var emailDelivered = false;

  if (webhookUrl && /^https:\\/\\/chat\\.googleapis\\.com\\/[^\\s]+$/i.test(webhookUrl)) {
    try {
      var chatText =
        '*[Hubungi Kami — Family Tree]*\\n' +
        '• Tiket: \`' + ticketId + '\` (' + waktuFormatted + ')\\n' +
        '• Pengirim: ' + safePengirimNama +
        (safeUsername !== '-' ? ' (@' + safeUsername + ')' : '') + '\\n' +
        (safeKontak && safeKontak !== '-' ? '• Kontak: ' + safeKontak + '\\n' : '') +
        (safeFamilyId !== '-'
          ? '• Family Tree: \`' + safeFamilyId + '\` — ' + safeFamilyName + '\\n'
          : '') +
        '• Kategori: ' + safeKategori + '\\n' +
        '• Subjek: *' + safeSubjek + '*\\n\\n' +
        safePesan;

      var chatRes = UrlFetchApp.fetch(webhookUrl, {
        method: 'post',
        contentType: 'application/json; charset=utf-8',
        payload: JSON.stringify({ text: chatText }),
        muteHttpExceptions: true,
      });
      chatDelivered = chatRes.getResponseCode() >= 200 && chatRes.getResponseCode() < 300;
    } catch (eChat) {
      chatDelivered = false;
    }
  }

  if (notifyEmail) {
    try {
      var bodyLines = [
        'Pesan baru dari Family Tree:',
        '',
        'Tiket: ' + ticketId,
        'Waktu: ' + waktuFormatted,
        'Pengirim: ' + safePengirimNama + (safeUsername !== '-' ? ' (@' + safeUsername + ')' : ''),
        'Kontak: ' + safeKontak,
        'Family Tree: ' + safeFamilyId + ' (' + safeFamilyName + ')',
        'Kategori: ' + safeKategori,
        'Subjek: ' + safeSubjek,
        '',
        'Pesan:',
        safePesan,
      ];
      MailApp.sendEmail({
        to: notifyEmail,
        subject: '[Family Tree - ' + ticketId + '] ' + safeKategori + ': ' + safeSubjek,
        body: bodyLines.join('\\n'),
      });
      emailDelivered = true;
    } catch (eMail) {
      emailDelivered = false;
    }
  }

  return {
    ticketId: ticketId,
    waktu: waktuFormatted,
    deliveredChannels: {
      sheet: true,
      googleChat: chatDelivered,
      email: emailDelivered,
    },
  };
}

function getUserAccessibleFamilies(userId) {
  var families = readAllFamiliesRaw();
  var familyById = {};
  families.forEach(function (f) {
    familyById[f.familyId] = f;
  });

  var accessList = readAllAccessRaw();
  var result = [];
  accessList.forEach(function (acc) {
    if (acc.userId !== userId || !acc.aktif) return;
    var fam = familyById[acc.familyId];
    if (!fam || !fam.aktif) return;
    result.push({
      familyId: fam.familyId,
      familyName: fam.familyName,
      role: acc.role,
      maxGenerations: fam.maxGenerations,
      logoFotoRef: fam.logoFotoRef || undefined,
      isOwner: fam.ownerUserId === userId || acc.role === 'owner',
      aktif: fam.aktif,
      donationEnabled: fam.donationEnabled,
      createdAt: fam.createdAt,
    });
  });
  return result;
}

function createSessionForUser(user) {
  var token = generateSessionToken();
  var cache = CacheService.getScriptCache();
  cache.put(
    'sess_' + token,
    JSON.stringify({
      userId: user.userId,
      username: user.username,
      issuedAt: Date.now(),
    }),
    SESSION_TTL_SECONDS
  );
  return token;
}

function revokeUserSessions(userId) {
  var nowMs = String(Date.now());
  CacheService.getScriptCache().put(REVOKED_PROP_PREFIX + userId, nowMs, SESSION_TTL_SECONDS);
  PropertiesService.getScriptProperties().setProperty(REVOKED_PROP_PREFIX + userId, nowMs);
}

function getUserRevokedBefore(userId) {
  var cacheKey = REVOKED_PROP_PREFIX + userId;
  var cached = CacheService.getScriptCache().get(cacheKey);
  if (cached) return parseInt(cached, 10) || 0;
  var stored = PropertiesService.getScriptProperties().getProperty(cacheKey);
  if (stored) {
    CacheService.getScriptCache().put(cacheKey, stored, SESSION_TTL_SECONDS);
    return parseInt(stored, 10) || 0;
  }
  return 0;
}

function requireAuthenticatedUser(token) {
  if (!token || typeof token !== 'string') {
    return {
      ok: false,
      code: 'UNAUTHORIZED',
      error: 'Sesi login diperlukan. Silakan masuk terlebih dahulu.',
    };
  }
  var cache = CacheService.getScriptCache();
  var raw = cache.get('sess_' + token);
  if (!raw) {
    return {
      ok: false,
      code: 'UNAUTHORIZED',
      error: 'Sesi telah berakhir atau tidak valid. Silakan masuk kembali.',
    };
  }

  var parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    return {
      ok: false,
      code: 'UNAUTHORIZED',
      error: 'Sesi tidak valid. Silakan masuk kembali.',
    };
  }

  var revokedBefore = getUserRevokedBefore(parsed.userId);
  if (revokedBefore && (!parsed.issuedAt || parsed.issuedAt < revokedBefore)) {
    cache.remove('sess_' + token);
    return {
      ok: false,
      code: 'UNAUTHORIZED',
      error: 'Sesi telah dicabut karena perubahan password. Silakan masuk kembali.',
    };
  }

  var user = findUserById(parsed.userId);
  if (!user || !user.aktif) {
    cache.remove('sess_' + token);
    return {
      ok: false,
      code: 'UNAUTHORIZED',
      error: 'Akun tidak aktif atau telah dihapus.',
    };
  }

  return { ok: true, user: user };
}

function requireFamilySession(token, familyId, allowedRoles) {
  var auth = requireAuthenticatedUser(token);
  if (!auth.ok) return auth;

  var targetFamilyId = String(familyId || '').trim();
  if (!targetFamilyId) {
    return {
      ok: false,
      code: 'BAD_REQUEST',
      error: 'ID Family Tree wajib disertakan.',
    };
  }

  var family = findFamilyById(targetFamilyId);
  if (!family || !family.aktif) {
    return {
      ok: false,
      code: 'NOT_FOUND',
      error: 'Family Tree tidak ditemukan atau sedang dinonaktifkan.',
    };
  }

  var accessList = readAllAccessRaw();
  var membership = null;
  for (var i = 0; i < accessList.length; i++) {
    if (
      accessList[i].familyId === family.familyId &&
      accessList[i].userId === auth.user.userId &&
      accessList[i].aktif
    ) {
      membership = accessList[i];
      break;
    }
  }

  if (!membership) {
    return {
      ok: false,
      code: 'FORBIDDEN',
      error: 'Akses ditolak: Anda bukan anggota grup akses Family Tree ini.',
      user: auth.user,
    };
  }

  if (allowedRoles && allowedRoles.length > 0 && allowedRoles.indexOf(membership.role) === -1) {
    return {
      ok: false,
      code: 'FORBIDDEN',
      error:
        'Akses ditolak: peran "' + membership.role + '" tidak memiliki izin untuk aksi ini.',
      user: auth.user,
      role: membership.role,
    };
  }

  return {
    ok: true,
    user: auth.user,
    family: family,
    role: membership.role,
  };
}

function authorizeFamilyGroupManager(token, familyId) {
  var auth = requireAuthenticatedUser(token);
  if (!auth.ok) return auth;

  if (auth.user.isAppOwner) {
    var targetFamilyId = String(familyId || '').trim();
    if (!targetFamilyId) {
      return {
        ok: false,
        code: 'BAD_REQUEST',
        error: 'ID Family Tree wajib disertakan.',
      };
    }
    var family = findFamilyById(targetFamilyId);
    if (!family) {
      return {
        ok: false,
        code: 'NOT_FOUND',
        error: 'Family Tree tidak ditemukan.',
      };
    }
    return {
      ok: true,
      user: auth.user,
      family: family,
      role: 'owner',
      auditRole: 'app_owner',
      isAppOwnerOverride: true,
    };
  }

  var famAuth = requireFamilySession(token, familyId, ['owner', 'admin']);
  if (famAuth.ok) {
    famAuth.auditRole = famAuth.role;
    famAuth.isAppOwnerOverride = false;
  }
  return famAuth;
}

function checkRateLimit(cachePrefix, identifier, maxAttempts, windowSeconds) {
  var cache = CacheService.getScriptCache();
  var key = cachePrefix + sha256Hex(identifier);
  var countStr = cache.get(key);
  var count = countStr ? parseInt(countStr, 10) : 0;
  return {
    blocked: count >= maxAttempts,
    attempts: count,
    key: key,
    windowSeconds: windowSeconds,
  };
}

function incrementRateLimit(rl) {
  CacheService.getScriptCache().put(rl.key, String((rl.attempts || 0) + 1), rl.windowSeconds);
}

function clearRateLimit(key) {
  CacheService.getScriptCache().remove(key);
}

function createFamilyStorageAndRecord(ownerUserId, familyName, maxGenerations) {
  var rootFolder = getOrInitDataFolder();
  var families = readAllFamiliesRaw();
  var familyId = nextPrefixedId(families, 'familyId', 'fam-');
  var cleanName = String(familyName || 'Keluarga Baru').trim();

  var familyFolder = rootFolder.createFolder(familyId + ' - ' + sanitizeFolderPart(cleanName));
  var pictureFolder = familyFolder.createFolder('Picture');

  var ss = SpreadsheetApp.create('Silsilah - ' + cleanName);
  var ssFile = DriveApp.getFileById(ss.getId());
  ssFile.moveTo(familyFolder);

  var firstSheet = ss.getSheets()[0];
  firstSheet.setName(SHEET_ANGGOTA);
  firstSheet.getRange(1, 1, 1, HEADERS_ANGGOTA.length).setValues([HEADERS_ANGGOTA]);
  firstSheet
    .getRange(1, 1, 1, HEADERS_ANGGOTA.length)
    .setFontWeight('bold')
    .setBackground('#e6f0ec');
  firstSheet.setFrozenRows(1);

  var now = new Date().toISOString();
  var famSheet = getFamiliesSheet();
  famSheet.appendRow([
    familyId,
    sanitizeCellValue(cleanName),
    ownerUserId,
    ss.getId(),
    familyFolder.getId(),
    pictureFolder.getId(),
    '',
    maxGenerations,
    'TRUE',
    now,
    now,
    'TRUE',
  ]);

  var accessList = readAllAccessRaw();
  var accessId = nextPrefixedId(accessList, 'accessId', 'acc-');
  var accessSheet = getAccessSheet();
  accessSheet.appendRow([accessId, familyId, ownerUserId, 'owner', 'TRUE', now, now]);

  return {
    familyId: familyId,
    familyName: cleanName,
    role: 'owner',
    maxGenerations: maxGenerations,
    logoFotoRef: undefined,
    isOwner: true,
    aktif: true,
    createdAt: now,
  };
}

function getFamilyAnggotaSheet(family) {
  var ss = SpreadsheetApp.openById(family.spreadsheetId);
  return getOrCreateSheetOn(ss, SHEET_ANGGOTA, HEADERS_ANGGOTA, '#e6f0ec');
}

function readAllMembers(sheet) {
  var values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  var headerRow = values[0].map(function (h) {
    return String(h).trim();
  });
  var members = [];

  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var isEmpty = row.every(function (cell) {
      return String(cell).trim() === '';
    });
    if (isEmpty) continue;

    var record = {};
    headerRow.forEach(function (key, colIdx) {
      var val = row[colIdx];
      if (val instanceof Date) {
        record[key] = Utilities.formatDate(val, Session.getScriptTimeZone(), 'yyyy-MM-dd');
      } else {
        record[key] = val === null || val === undefined ? '' : String(val);
      }
    });
    members.push(record);
  }
  return members;
}

function memberObjectToRow(member, headers) {
  var cols = headers && headers.length > 0 ? headers : HEADERS_ANGGOTA;
  return cols.map(function (key) {
    var value = member[key];
    var raw = Array.isArray(value)
      ? value.join(',')
      : value === null || value === undefined
        ? ''
        : String(value);
    return sanitizeCellValue(raw);
  });
}

function computeMaxGenerationDepth(membersList) {
  if (!membersList || membersList.length === 0) return 0;
  var byId = {};
  membersList.forEach(function (m) {
    if (m && m.id) byId[String(m.id).trim()] = m;
  });

  var memo = {};
  function getDepth(id, visiting) {
    if (memo[id]) return memo[id];
    if (visiting[id]) return 1;
    visiting[id] = true;
    var m = byId[id];
    if (!m) return 0;
    var ayahId = String(m.ayah_id || m.ayahId || '').trim();
    var ibuId = String(m.ibu_id || m.ibuId || '').trim();
    var p1 = ayahId && byId[ayahId] ? getDepth(ayahId, visiting) : 0;
    var p2 = ibuId && byId[ibuId] ? getDepth(ibuId, visiting) : 0;
    delete visiting[id];
    var d = 1 + Math.max(p1, p2);
    memo[id] = d;
    return d;
  }

  var maxGen = 0;
  Object.keys(byId).forEach(function (id) {
    var d = getDepth(id, {});
    if (d > maxGen) maxGen = d;
  });
  return maxGen;
}

function simulateMergedMembers(existingMembers, incomingMembers) {
  var map = {};
  var order = [];
  existingMembers.forEach(function (m) {
    if (!m || !m.id) return;
    var id = String(m.id).trim();
    map[id] = m;
    order.push(id);
  });
  incomingMembers.forEach(function (m) {
    if (!m || !m.id) return;
    var id = String(m.id).trim();
    if (!map[id]) order.push(id);
    map[id] = m;
  });
  return order.map(function (id) {
    return map[id];
  });
}

function upsertRowsInternal(sheet, memberList) {
  if (!memberList || memberList.length === 0) return 0;
  var data = sheet.getDataRange().getValues();
  var sheetHeaders =
    data.length > 0
      ? data[0].map(function (h) {
          return String(h || '').trim();
        })
      : HEADERS_ANGGOTA;
  if (sheetHeaders.length === 0) sheetHeaders = HEADERS_ANGGOTA;

  var idColIdx = sheetHeaders.indexOf('id');
  if (idColIdx < 0) idColIdx = 0;

  var rowById = {};
  for (var i = 1; i < data.length; i++) {
    var existingId = String(data[i][idColIdx] || '').trim();
    if (existingId) {
      rowById[existingId] = i + 1;
    }
  }

  var toAppend = [];
  for (var j = 0; j < memberList.length; j++) {
    var m = memberList[j];
    if (!m || !m.id) continue;
    var id = String(m.id).trim();
    var rowValues = memberObjectToRow(m, sheetHeaders);
    if (rowById[id]) {
      sheet.getRange(rowById[id], 1, 1, sheetHeaders.length).setValues([rowValues]);
    } else {
      toAppend.push(rowValues);
    }
  }

  if (toAppend.length > 0) {
    var startRow = Math.max(2, sheet.getLastRow() + 1);
    sheet.getRange(startRow, 1, toAppend.length, sheetHeaders.length).setValues(toAppend);
  }
  return memberList.length;
}

function withScriptLock(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    return fn();
  } finally {
    lock.releaseLock();
  }
}

function buildFamilyBackupBundle(fam, usersById, allAccess, allDonations, allAuditLogs) {
  var sheet = getFamilyAnggotaSheet(fam);
  var members = readAllMembers(sheet);
  var accessGroup = [];
  allAccess.forEach(function (a) {
    if (a.familyId !== fam.familyId) return;
    var u = usersById[a.userId];
    accessGroup.push({
      accessId: a.accessId,
      userId: a.userId,
      username: u ? u.username : '',
      nama: u ? u.nama : '',
      role: a.role,
      aktif: a.aktif,
      createdAt: a.createdAt,
      updatedAt: a.updatedAt,
    });
  });

  var donations = allDonations
    .filter(function (d) {
      return d.familyId === fam.familyId;
    })
    .map(function (d) {
      return {
        donationId: d.donationId,
        familyId: d.familyId,
        familyName: d.familyName,
        ownerUsername: d.ownerUsername,
        jumlahDonasi: d.jumlahDonasi,
        waktu: d.waktu,
        buktiFileId: d.buktiFileId,
        buktiFileName: d.buktiFileName,
        status: d.status,
        catatan: d.catatan,
      };
    });

  var auditLogs = (allAuditLogs || []).filter(function (log) {
    return log.familyId === fam.familyId && log.role !== 'app_owner';
  });

  var pictureFiles = [];
  if (fam.pictureFolderId) {
    try {
      var picFolder = DriveApp.getFolderById(fam.pictureFolderId);
      if (!picFolder.isTrashed()) {
        var iter = picFolder.getFiles();
        while (iter.hasNext()) {
          var pf = iter.next();
          if (pf.isTrashed()) continue;
          var pMime = String(pf.getMimeType() || '').toLowerCase().trim();
          if (!MIME_TO_EXT[pMime]) continue;
          pictureFiles.push({
            fileId: pf.getId(),
            fileName: pf.getName(),
            mimeType: pMime,
          });
        }
      }
    } catch (ePicList) {
      // Abaikan bila folder Picture belum dapat diakses
    }
  }

  return {
    family: {
      familyId: fam.familyId,
      familyName: fam.familyName,
      ownerUserId: fam.ownerUserId,
      logoFotoRef: fam.logoFotoRef || '',
      maxGenerations: fam.maxGenerations,
      aktif: fam.aktif,
      donationEnabled: fam.donationEnabled,
      createdAt: fam.createdAt,
      updatedAt: fam.updatedAt,
    },
    members: members,
    accessGroup: accessGroup,
    donations: donations,
    auditLogs: auditLogs,
    pictureFiles: pictureFiles,
  };
}

function listSanitizedAuditLogs() {
  return readSheetObjects(getAuditSheet()).map(function (rec) {
    return {
      timestamp: String(rec.timestamp || ''),
      familyId: String(rec.family_id || ''),
      username: String(rec.username || ''),
      role: String(rec.role || ''),
      action: String(rec.action || ''),
      targetId: String(rec.target_id || ''),
      status: String(rec.status || ''),
      detail: String(rec.detail || ''),
    };
  });
}

function overwriteFamilyAnggotaSheet(family, membersList) {
  var sheet = getFamilyAnggotaSheet(family);
  sheet.clearContents();
  sheet.getRange(1, 1, 1, HEADERS_ANGGOTA.length).setValues([HEADERS_ANGGOTA]);
  sheet
    .getRange(1, 1, 1, HEADERS_ANGGOTA.length)
    .setFontWeight('bold')
    .setBackground('#e6f0ec');
  sheet.setFrozenRows(1);

  if (membersList && membersList.length > 0) {
    var rows = membersList.map(function (m) {
      return memberObjectToRow(m, HEADERS_ANGGOTA);
    });
    sheet.getRange(2, 1, rows.length, HEADERS_ANGGOTA.length).setValues(rows);
  }
  return membersList ? membersList.length : 0;
}

function savePictureFileInternal(family, targetType, rawTargetId, mimeTypeInput, base64Input) {
  var mimeType = String(mimeTypeInput || '').toLowerCase().trim();
  var ext = MIME_TO_EXT[mimeType];
  if (!ext) {
    return { ok: false, error: 'Format foto harus JPG, PNG, atau WebP.' };
  }

  var base64Data = String(base64Input || '');
  if (!base64Data) {
    return { ok: false, error: 'Data gambar kosong.' };
  }

  var bytes;
  try {
    bytes = Utilities.base64Decode(base64Data);
  } catch (eDec) {
    return { ok: false, error: 'Data gambar base64 tidak valid.' };
  }
  if (bytes.length > MAX_PHOTO_BYTES) {
    return { ok: false, error: 'Ukuran foto melebihi batas 1.5 MB setelah kompresi.' };
  }
  if (!hasValidImageMagicBytes(bytes, mimeType)) {
    return { ok: false, error: 'Isi file bukan gambar JPG, PNG, atau WebP yang valid.' };
  }

  var targetId =
    targetType === 'family' ? family.familyId : String(rawTargetId || '').trim();
  if (!targetId || !isSafeId(targetId, 1, 64)) {
    return { ok: false, error: 'ID target foto tidak valid.' };
  }
  if (
    targetType === 'member' &&
    (targetId === family.familyId ||
      targetId.indexOf('fam-') === 0 ||
      targetId.toLowerCase() === 'qris')
  ) {
    return { ok: false, code: 'FORBIDDEN', error: 'ID target tidak valid untuk foto anggota.' };
  }

  var sheet = null;
  var data = null;
  if (targetType === 'member') {
    sheet = getFamilyAnggotaSheet(family);
    data = sheet.getDataRange().getValues();
    var hdrCheck =
      data.length > 0
        ? data[0].map(function (h) {
            return String(h || '').trim();
          })
        : HEADERS_ANGGOTA;
    var idColCheck = Math.max(0, hdrCheck.indexOf('id'));
    var memberExists = false;
    for (var chk = 1; chk < data.length; chk++) {
      if (String(data[chk][idColCheck]).trim() === targetId) {
        memberExists = true;
        break;
      }
    }
    if (!memberExists) {
      return {
        ok: false,
        code: 'NOT_FOUND',
        error: 'Anggota dengan ID "' + targetId + '" tidak ditemukan di silsilah ini.',
      };
    }
  }

  var pictureFolder = DriveApp.getFolderById(family.pictureFolderId);
  var existingFiles = pictureFolder.getFiles();
  var prefix = targetId + '.';
  while (existingFiles.hasNext()) {
    var f = existingFiles.next();
    if (!f.isTrashed() && f.getName().indexOf(prefix) === 0) {
      f.setTrashed(true);
    }
  }

  var fileName = targetId + '.' + ext;
  var blob = Utilities.newBlob(bytes, mimeType, fileName);
  var createdFile = pictureFolder.createFile(blob);
  var fotoRef = 'drive-file:' + createdFile.getId();
  var now = new Date().toISOString();

  if (targetType === 'family') {
    var famSheet = getFamiliesSheet();
    famSheet.getRange(family.rowIndex, 7).setValue(fotoRef);
    famSheet.getRange(family.rowIndex, 11).setValue(now);
  } else if (data && data.length > 1) {
    var hdrs = data[0].map(function (h) {
      return String(h || '').trim();
    });
    var idCol = Math.max(0, hdrs.indexOf('id'));
    var fotoCol = hdrs.indexOf('foto_url');
    if (fotoCol >= 0) {
      for (var r = 1; r < data.length; r++) {
        if (String(data[r][idCol]).trim() === targetId) {
          sheet.getRange(r + 1, fotoCol + 1).setValue(sanitizeCellValue(fotoRef));
          break;
        }
      }
    }
  }

  return {
    ok: true,
    targetId: targetId,
    fileId: createdFile.getId(),
    fileName: fileName,
    fotoRef: fotoRef,
  };
}

function ensureFamilyStorageForRestore(famRecord, fallbackOwnerUserId) {
  var targetId = String(famRecord && famRecord.familyId ? famRecord.familyId : '').trim();
  if (!isSafeId(targetId, 2, 40)) return null;
  var existing = findFamilyById(targetId);
  if (existing) return existing;

  var rootFolder = getOrInitDataFolder();
  var cleanName = sanitizeSingleLine(famRecord.familyName || 'Keluarga Dipulihkan', 100) || 'Keluarga';
  var ownerUid = String(famRecord.ownerUserId || fallbackOwnerUserId || 'u-001').trim();
  var maxGen =
    famRecord.maxGenerations === undefined
      ? 3
      : Math.max(0, parseInt(String(famRecord.maxGenerations), 10) || 0);
  var isAktif = famRecord.aktif === undefined ? true : Boolean(famRecord.aktif);
  var isDonEnabled = famRecord.donationEnabled === undefined ? true : Boolean(famRecord.donationEnabled);

  var familyFolder = rootFolder.createFolder(targetId + ' - ' + sanitizeFolderPart(cleanName));
  var pictureFolder = familyFolder.createFolder('Picture');

  var ss = SpreadsheetApp.create('Silsilah - ' + cleanName);
  DriveApp.getFileById(ss.getId()).moveTo(familyFolder);

  var firstSheet = ss.getSheets()[0];
  firstSheet.setName(SHEET_ANGGOTA);
  firstSheet.getRange(1, 1, 1, HEADERS_ANGGOTA.length).setValues([HEADERS_ANGGOTA]);
  firstSheet
    .getRange(1, 1, 1, HEADERS_ANGGOTA.length)
    .setFontWeight('bold')
    .setBackground('#e6f0ec');
  firstSheet.setFrozenRows(1);

  var now = new Date().toISOString();
  getFamiliesSheet().appendRow([
    targetId,
    sanitizeCellValue(cleanName),
    ownerUid,
    ss.getId(),
    familyFolder.getId(),
    pictureFolder.getId(),
    '',
    maxGen,
    isAktif ? 'TRUE' : 'FALSE',
    famRecord.createdAt ? String(famRecord.createdAt) : now,
    now,
    isDonEnabled ? 'TRUE' : 'FALSE',
  ]);

  return findFamilyById(targetId);
}

function upsertAccessRowsForFamily(familyId, accessEntries, protectedOwnerIds) {
  if (!Array.isArray(accessEntries) || accessEntries.length === 0) return 0;
  var allUsers = readAllUsersRaw();
  var byUserId = {};
  var byUsername = {};
  allUsers.forEach(function (u) {
    byUserId[u.userId] = u;
    byUsername[u.username] = u;
  });

  var accessList = readAllAccessRaw();
  var existingByKey = {};
  accessList.forEach(function (a) {
    existingByKey[a.familyId + ':' + a.userId] = a;
  });

  var accessSheet = getAccessSheet();
  var now = new Date().toISOString();
  var count = 0;

  accessEntries.forEach(function (entry) {
    if (!entry) return;
    var u =
      (entry.userId && byUserId[String(entry.userId).trim()]) ||
      (entry.username && byUsername[normalizeUsername(entry.username)]);
    if (!u || !u.aktif) return;

    var roleStr = String(entry.role || 'viewer').trim().toLowerCase();
    var safeRole = VALID_ROLES[roleStr] ? roleStr : 'viewer';
    var safeAktif = entry.aktif === undefined ? true : Boolean(entry.aktif);

    if (protectedOwnerIds && protectedOwnerIds[u.userId]) {
      safeRole = 'owner';
      safeAktif = true;
    }

    var key = familyId + ':' + u.userId;
    var existing = existingByKey[key];
    if (existing) {
      accessSheet.getRange(existing.rowIndex, 4).setValue(safeRole);
      accessSheet.getRange(existing.rowIndex, 5).setValue(safeAktif ? 'TRUE' : 'FALSE');
      accessSheet.getRange(existing.rowIndex, 7).setValue(now);
      count++;
    } else {
      var nextId = nextPrefixedId(accessList, 'accessId', 'acc-');
      var newRec = {
        accessId: nextId,
        familyId: familyId,
        userId: u.userId,
        role: safeRole,
        aktif: safeAktif,
      };
      accessList.push(newRec);
      existingByKey[key] = newRec;
      accessSheet.appendRow([
        nextId,
        familyId,
        u.userId,
        safeRole,
        safeAktif ? 'TRUE' : 'FALSE',
        entry.createdAt ? String(entry.createdAt) : now,
        now,
      ]);
      count++;
    }
  });

  return count;
}

function doGet() {
  return jsonResponse({
    ok: false,
    code: 'METHOD_NOT_ALLOWED',
    error: 'Akses GET dinonaktifkan demi keamanan RBAC. Gunakan POST dengan sesi login.',
  });
}

function doPost(e) {
  try {
    var bodyText = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var payload = JSON.parse(bodyText);
    var action = payload.action || 'ping';

    // 1. Ping (status sistem tanpa membocorkan data silsilah)
    if (action === 'ping') {
      var users = readAllUsersRaw();
      var appCfg = getAppConfig();
      return jsonResponse({
        ok: true,
        authRequired: true,
        hasUsers: users.length > 0,
        allowPublicSignup: appCfg.allowPublicSignup,
        defaultMaxGenerations: appCfg.defaultMaxGenerations,
        dataFolderConfigured: Boolean(appCfg.dataFolderId),
        chatLinkUrl: appCfg.chatLinkUrl || '',
      });
    }

    // 2. Bootstrap App Owner Pertama (hanya ketika Users kosong)
    if (action === 'bootstrapAdmin') {
      return withScriptLock(function () {
        var existingUsers = readAllUsersRaw();
        if (existingUsers.length > 0) {
          return jsonResponse({
            ok: false,
            code: 'ALREADY_INITIALIZED',
            error: 'Akun sudah terdaftar. Silakan masuk atau daftar Family Tree baru.',
          });
        }

        var username = normalizeUsername(payload.username);
        var nama = sanitizeSingleLine(payload.nama, 100);
        var bootstrapEmail = normalizeEmail(payload.email);
        var password = payload.password;
        var familyName = sanitizeSingleLine(payload.familyName, 100);
        var customFolderId = String(payload.dataFolderId || '').trim();

        var unErr = validateUsernameInput(username);
        if (unErr) {
          return jsonResponse({ ok: false, error: unErr });
        }
        if (!nama) {
          return jsonResponse({ ok: false, error: 'Nama lengkap wajib diisi.' });
        }
        if (bootstrapEmail && !isValidEmailAddress(bootstrapEmail)) {
          return jsonResponse({ ok: false, error: 'Format email pemulihan tidak valid.' });
        }
        var pwErr = validatePasswordInput(password);
        if (pwErr) return jsonResponse({ ok: false, error: pwErr });

        if (customFolderId) {
          if (!isSafeId(customFolderId, 10, 120)) {
            return jsonResponse({ ok: false, error: 'Format Folder ID Google Drive tidak valid.' });
          }
          try {
            var bootstrapFolder = DriveApp.getFolderById(customFolderId);
            if (bootstrapFolder.isTrashed()) {
              return jsonResponse({
                ok: false,
                error: 'Folder Google Drive berada di Trash dan tidak dapat digunakan.',
              });
            }
            PropertiesService.getScriptProperties().setProperty(
              PROP_DATA_FOLDER_ID,
              customFolderId
            );
          } catch (errFolder) {
            return jsonResponse({
              ok: false,
              error: 'Folder ID Google Drive tidak ditemukan atau tidak dapat diakses.',
            });
          }
        }

        var props = PropertiesService.getScriptProperties();
        if (props.getProperty(PROP_DEFAULT_MAX_GEN) === null) {
          props.setProperty(PROP_DEFAULT_MAX_GEN, '3');
        }
        if (props.getProperty(PROP_ALLOW_SIGNUP) === null) {
          props.setProperty(PROP_ALLOW_SIGNUP, 'TRUE');
        }

        var pepper = getOrInitPepper();
        var salt = Utilities.getUuid();
        var hash = derivePasswordHash(password, salt, pepper, HASH_ITERATIONS);
        var now = new Date().toISOString();
        var newUser = {
          userId: 'u-001',
          username: username,
          nama: nama,
          email: bootstrapEmail,
          isAppOwner: true,
        };

        getUsersSheet().appendRow([
          newUser.userId,
          sanitizeCellValue(newUser.username),
          sanitizeCellValue(newUser.nama),
          'TRUE',
          'TRUE',
          salt,
          hash,
          now,
          now,
          sanitizeCellValue(bootstrapEmail),
        ]);

        var families = [];
        if (familyName) {
          var createdFam = createFamilyStorageAndRecord(newUser.userId, familyName, 0);
          families.push(createdFam);
        }

        var token = createSessionForUser(newUser);
        writeAuditLog(
          families[0] ? families[0].familyId : '-',
          newUser.username,
          'app_owner',
          'bootstrapAdmin',
          newUser.userId,
          'OK',
          'App Owner dibuat'
        );

        return jsonResponse({
          ok: true,
          sessionToken: token,
          expiresInSeconds: SESSION_TTL_SECONDS,
          user: toPublicUser(newUser),
          families: families,
        });
      });
    }

    // 3. Pendaftaran / Register Family Tree Baru (Pengguna baru + Family Tree milik sendiri)
    if (action === 'registerFamilyTree') {
      var appCfg = getAppConfig();
      if (!appCfg.allowPublicSignup) {
        return jsonResponse({
          ok: false,
          code: 'SIGNUP_DISABLED',
          error: 'Pendaftaran Family Tree baru saat ini sedang ditutup oleh pengelola aplikasi.',
        });
      }

      var username = normalizeUsername(payload.username);
      var nama = sanitizeSingleLine(payload.nama, 100);
      var regEmail = normalizeEmail(payload.email);
      var password = payload.password;
      var familyName = sanitizeSingleLine(payload.familyName, 100);

      var regUnErr = validateUsernameInput(username);
      if (regUnErr) {
        return jsonResponse({ ok: false, error: regUnErr });
      }
      if (!nama) {
        return jsonResponse({ ok: false, error: 'Nama lengkap wajib diisi.' });
      }
      if (regEmail && !isValidEmailAddress(regEmail)) {
        return jsonResponse({ ok: false, error: 'Format email pemulihan tidak valid.' });
      }
      if (!familyName || familyName.length < 2) {
        return jsonResponse({ ok: false, error: 'Nama Family Tree minimal 2 karakter.' });
      }
      var regPwErr = validatePasswordInput(password);
      if (regPwErr) return jsonResponse({ ok: false, error: regPwErr });

      var regRl = checkRateLimit('reg_', username, REGISTER_LIMIT_MAX, REGISTER_LIMIT_WINDOW);
      var regGlobalRl = checkRateLimit(
        'reg_global_',
        'all',
        REGISTER_GLOBAL_LIMIT_MAX,
        REGISTER_LIMIT_WINDOW
      );
      if (regRl.blocked || regGlobalRl.blocked) {
        return jsonResponse({
          ok: false,
          code: 'RATE_LIMITED',
          error: 'Terlalu banyak percobaan pendaftaran. Coba lagi nanti.',
        });
      }
      incrementRateLimit(regRl);
      incrementRateLimit(regGlobalRl);

      return withScriptLock(function () {
        if (findUserByUsername(username)) {
          return jsonResponse({
            ok: false,
            error:
              'Username "' +
              username +
              '" sudah terdaftar. Silakan masuk lalu buat Family Tree dari akun Anda.',
          });
        }
        if (regEmail && findActiveUserByEmail(regEmail)) {
          return jsonResponse({
            ok: false,
            error: 'Email pemulihan tersebut sudah terdaftar pada akun lain.',
          });
        }

        var users = readAllUsersRaw();
        var userId = nextPrefixedId(users, 'userId', 'u-');
        var pepper = getOrInitPepper();
        var salt = Utilities.getUuid();
        var hash = derivePasswordHash(password, salt, pepper, HASH_ITERATIONS);
        var now = new Date().toISOString();
        var newUser = {
          userId: userId,
          username: username,
          nama: nama,
          email: regEmail,
          isAppOwner: false,
        };

        getUsersSheet().appendRow([
          userId,
          sanitizeCellValue(username),
          sanitizeCellValue(nama),
          'FALSE',
          'TRUE',
          salt,
          hash,
          now,
          now,
          sanitizeCellValue(regEmail),
        ]);

        var createdFamily = createFamilyStorageAndRecord(
          userId,
          familyName,
          appCfg.defaultMaxGenerations
        );

        var token = createSessionForUser(newUser);
        writeAuditLog(
          createdFamily.familyId,
          username,
          'owner',
          'registerFamilyTree',
          createdFamily.familyId,
          'OK',
          'Family Tree "' + familyName + '" didaftarkan (maks ' + createdFamily.maxGenerations + ' gen)'
        );

        return jsonResponse({
          ok: true,
          sessionToken: token,
          expiresInSeconds: SESSION_TTL_SECONDS,
          user: toPublicUser(newUser),
          families: [createdFamily],
        });
      });
    }

    // 4. Login
    if (action === 'login') {
      var loginUsername = normalizeUsername(payload.username);
      var loginPassword = typeof payload.password === 'string' ? payload.password : '';
      if (!loginUsername || !loginPassword) {
        return jsonResponse({ ok: false, error: 'Username dan password wajib diisi.' });
      }

      var rl = checkRateLimit(
        'rl_',
        loginUsername,
        RATE_LIMIT_MAX_ATTEMPTS,
        RATE_LIMIT_WINDOW_SECONDS
      );
      if (rl.blocked) {
        writeAuditLog('-', loginUsername, '-', 'login', '-', 'BLOCKED', 'Rate limited');
        return jsonResponse({
          ok: false,
          code: 'RATE_LIMITED',
          error: 'Terlalu banyak percobaan gagal. Coba lagi dalam 15 menit.',
        });
      }

      var user = findUserByUsername(loginUsername);
      var pepper = getOrInitPepper();
      var valid = Boolean(
        user &&
          user.aktif &&
          user.salt &&
          user.passwordHash &&
          verifyPasswordHash(loginPassword, user.salt, user.passwordHash, pepper)
      );

      if (!valid) {
        incrementRateLimit(rl);
        writeAuditLog('-', loginUsername, '-', 'login', '-', 'FAILED', 'Kredensial salah/nonaktif');
        return jsonResponse({
          ok: false,
          code: 'INVALID_CREDENTIALS',
          error: 'Username atau password salah, atau akun sedang dinonaktifkan.',
        });
      }

      clearRateLimit(rl.key);
      var sessionToken = createSessionForUser(user);
      var families = getUserAccessibleFamilies(user.userId);
      writeAuditLog('-', user.username, user.isAppOwner ? 'app_owner' : 'user', 'login', user.userId, 'OK', 'Login berhasil');

      return jsonResponse({
        ok: true,
        sessionToken: sessionToken,
        expiresInSeconds: SESSION_TTL_SECONDS,
        user: toPublicUser(user),
        families: families,
      });
    }

    // 5. Logout
    if (action === 'logout') {
      var logoutToken = typeof payload.sessionToken === 'string' ? payload.sessionToken : '';
      if (logoutToken && logoutToken.length <= 200) {
        var check = requireAuthenticatedUser(logoutToken);
        CacheService.getScriptCache().remove('sess_' + logoutToken);
        if (check.ok && check.user) {
          writeAuditLog('-', check.user.username, '-', 'logout', check.user.userId, 'OK', 'Logout');
        }
      }
      return jsonResponse({ ok: true });
    }

    // 6. Cek sesi aktif + daftar Family Tree yang dapat diakses
    if (action === 'me') {
      var meAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!meAuth.ok) return jsonResponse(meAuth);
      return jsonResponse({
        ok: true,
        user: toPublicUser(meAuth.user),
        families: getUserAccessibleFamilies(meAuth.user.userId),
      });
    }

    // 7. Buat Family Tree baru oleh pengguna yang sudah login
    if (action === 'createFamilyTree') {
      var createFamAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!createFamAuth.ok) return jsonResponse(createFamAuth);

      var appCfgCreate = getAppConfig();
      if (!appCfgCreate.allowPublicSignup && !createFamAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'SIGNUP_DISABLED',
          error: 'Pembuatan Family Tree baru saat ini dibatasi oleh App Owner.',
        });
      }

      var famNameInput = sanitizeSingleLine(payload.familyName, 100);
      if (!famNameInput || famNameInput.length < 2) {
        return jsonResponse({ ok: false, error: 'Nama Family Tree minimal 2 karakter.' });
      }

      if (!createFamAuth.user.isAppOwner) {
        var cfamRl = checkRateLimit(
          'cfam_',
          createFamAuth.user.userId,
          FAMILY_CREATE_LIMIT_MAX,
          REGISTER_LIMIT_WINDOW
        );
        if (cfamRl.blocked) {
          return jsonResponse({
            ok: false,
            code: 'RATE_LIMITED',
            error: 'Batas pembuatan Family Tree baru per jam tercapai. Coba lagi nanti.',
          });
        }
        incrementRateLimit(cfamRl);
      }

      return withScriptLock(function () {
        var maxGen = createFamAuth.user.isAppOwner ? 0 : appCfgCreate.defaultMaxGenerations;
        var createdFam = createFamilyStorageAndRecord(
          createFamAuth.user.userId,
          famNameInput,
          maxGen
        );
        writeAuditLog(
          createdFam.familyId,
          createFamAuth.user.username,
          'owner',
          'createFamilyTree',
          createdFam.familyId,
          'OK',
          famNameInput
        );
        return jsonResponse({
          ok: true,
          family: createdFam,
          families: getUserAccessibleFamilies(createFamAuth.user.userId),
        });
      });
    }

    // 8. Baca anggota silsilah untuk Family Tree tertentu
    if (action === 'getMembers') {
      var readAuth = requireFamilySession(payload.sessionToken, payload.familyId, [
        'owner',
        'admin',
        'editor',
        'viewer',
      ]);
      if (!readAuth.ok) return jsonResponse(readAuth);

      var sheet = getFamilyAnggotaSheet(readAuth.family);
      var members = readAllMembers(sheet);
      return jsonResponse({
        ok: true,
        familyId: readAuth.family.familyId,
        familyName: readAuth.family.familyName,
        maxGenerations: readAuth.family.maxGenerations,
        logoFotoRef: readAuth.family.logoFotoRef || undefined,
        role: readAuth.role,
        members: members,
        updatedAt: new Date().toISOString(),
      });
    }

    // 9. Tambah / Edit anggota (validasi batas generasi di server!)
    if (action === 'upsert' || action === 'upsertMany') {
      var editAuth = requireFamilySession(payload.sessionToken, payload.familyId, [
        'owner',
        'admin',
        'editor',
      ]);
      if (!editAuth.ok) {
        if (editAuth.code === 'FORBIDDEN' && editAuth.user) {
          writeAuditLog(payload.familyId, editAuth.user.username, editAuth.role, action, '-', 'DENIED', editAuth.error);
        }
        return jsonResponse(editAuth);
      }

      var items =
        action === 'upsert'
          ? payload.member
            ? [payload.member]
            : []
          : Array.isArray(payload.members)
            ? payload.members
            : [];

      if (items.length > MAX_MEMBERS_PER_BATCH) {
        return jsonResponse({
          ok: false,
          error: 'Jumlah data melebihi batas maksimal ' + MAX_MEMBERS_PER_BATCH + ' anggota per sinkronisasi.',
        });
      }

      return withScriptLock(function () {
        var sheet = getFamilyAnggotaSheet(editAuth.family);
        var maxGenLimit = editAuth.family.maxGenerations;
        if (maxGenLimit > 0) {
          var currentMembers = readAllMembers(sheet);
          var simulated = simulateMergedMembers(currentMembers, items);
          var depth = computeMaxGenerationDepth(simulated);
          if (depth > maxGenLimit) {
            return jsonResponse({
              ok: false,
              code: 'GENERATION_LIMIT_EXCEEDED',
              error:
                'Batas maksimal ' +
                maxGenLimit +
                ' generasi untuk Family Tree ini tercapai (hasil menjadi ' +
                depth +
                ' generasi). Hubungi App Owner untuk menaikkan batas generasi.',
            });
          }
        }

        var count = upsertRowsInternal(sheet, items);
        var targetSummary = items
          .map(function (m) {
            return m && m.id ? m.id : '';
          })
          .filter(Boolean)
          .join(',');
        writeAuditLog(
          editAuth.family.familyId,
          editAuth.user.username,
          editAuth.role,
          action,
          targetSummary || '-',
          'OK',
          count + ' baris'
        );
        return jsonResponse({
          ok: true,
          count: count,
          updatedAt: new Date().toISOString(),
        });
      });
    }

    // 10. Hapus anggota (hanya owner / admin Family Tree tersebut)
    if (action === 'delete') {
      var delAuth = requireFamilySession(payload.sessionToken, payload.familyId, [
        'owner',
        'admin',
      ]);
      if (!delAuth.ok) return jsonResponse(delAuth);

      var delId = String(payload.id || '').trim();
      if (!delId) {
        return jsonResponse({ ok: false, error: 'ID anggota wajib diisi.' });
      }

      return withScriptLock(function () {
        var sheet = getFamilyAnggotaSheet(delAuth.family);
        var data = sheet.getDataRange().getValues();
        for (var i = data.length - 1; i >= 1; i--) {
          if (String(data[i][0]).trim() === delId) {
            sheet.deleteRow(i + 1);
            break;
          }
        }
        if (Array.isArray(payload.updatedMembers) && payload.updatedMembers.length > 0) {
          var remainingMembers = readAllMembers(sheet);
          var existingMemberIds = {};
          remainingMembers.forEach(function (m) {
            if (m && m.id) existingMemberIds[String(m.id).trim()] = true;
          });
          var safeUpdates = payload.updatedMembers.filter(function (m) {
            return m && m.id && existingMemberIds[String(m.id).trim()];
          });
          if (delAuth.family.maxGenerations > 0 && safeUpdates.length > 0) {
            var simulatedAfterDel = simulateMergedMembers(remainingMembers, safeUpdates);
            var depthAfterDel = computeMaxGenerationDepth(simulatedAfterDel);
            if (depthAfterDel > delAuth.family.maxGenerations) {
              return jsonResponse({
                ok: false,
                code: 'GENERATION_LIMIT_EXCEEDED',
                error:
                  'Batas maksimal ' +
                  delAuth.family.maxGenerations +
                  ' generasi untuk Family Tree ini tercapai.',
              });
            }
          }
          if (safeUpdates.length > 0) {
            upsertRowsInternal(sheet, safeUpdates);
          }
        }
        writeAuditLog(
          delAuth.family.familyId,
          delAuth.user.username,
          delAuth.role,
          'delete',
          delId,
          'OK',
          'Anggota dihapus'
        );
        return jsonResponse({
          ok: true,
          id: delId,
          updatedAt: new Date().toISOString(),
        });
      });
    }

    // 11. Timpa seluruh sheet Anggota (hanya owner / admin, tetap patuh maxGenerations!)
    if (action === 'replaceAll') {
      var replaceAuth = requireFamilySession(payload.sessionToken, payload.familyId, [
        'owner',
        'admin',
      ]);
      if (!replaceAuth.ok) return jsonResponse(replaceAuth);

      var list = Array.isArray(payload.members) ? payload.members : [];
      if (list.length > MAX_MEMBERS_PER_BATCH) {
        return jsonResponse({
          ok: false,
          error: 'Jumlah data melebihi batas maksimal ' + MAX_MEMBERS_PER_BATCH + ' anggota.',
        });
      }
      if (replaceAuth.family.maxGenerations > 0) {
        var depthAll = computeMaxGenerationDepth(list);
        if (depthAll > replaceAuth.family.maxGenerations) {
          return jsonResponse({
            ok: false,
            code: 'GENERATION_LIMIT_EXCEEDED',
            error:
              'Data memiliki ' +
              depthAll +
              ' generasi, melebihi batas maksimal ' +
              replaceAuth.family.maxGenerations +
              ' generasi untuk Family Tree ini.',
          });
        }
      }

      return withScriptLock(function () {
        overwriteFamilyAnggotaSheet(replaceAuth.family, list);
        writeAuditLog(
          replaceAuth.family.familyId,
          replaceAuth.user.username,
          replaceAuth.role,
          'replaceAll',
          '-',
          'OK',
          list.length + ' anggota ditulis'
        );
        return jsonResponse({
          ok: true,
          count: list.length,
          updatedAt: new Date().toISOString(),
        });
      });
    }

    // 12. Upload foto profil anggota atau foto/logo keluarga ke subfolder "Picture" (penamaan sesuai ID!)
    if (action === 'uploadPhoto') {
      var targetType = payload.targetType === 'family' ? 'family' : 'member';
      var allowedUploadRoles =
        targetType === 'family' ? ['owner', 'admin'] : ['owner', 'admin', 'editor'];
      var uploadAuth = requireFamilySession(
        payload.sessionToken,
        payload.familyId,
        allowedUploadRoles
      );
      if (!uploadAuth.ok) return jsonResponse(uploadAuth);

      return withScriptLock(function () {
        var saveRes = savePictureFileInternal(
          uploadAuth.family,
          targetType,
          payload.targetId,
          payload.mimeType,
          payload.base64Data
        );
        if (!saveRes.ok) return jsonResponse(saveRes);

        writeAuditLog(
          uploadAuth.family.familyId,
          uploadAuth.user.username,
          uploadAuth.role,
          'uploadPhoto',
          saveRes.targetId,
          'OK',
          saveRes.fileName
        );

        return jsonResponse({
          ok: true,
          fileId: saveRes.fileId,
          fileName: saveRes.fileName,
          fotoRef: saveRes.fotoRef,
        });
      });
    }

    // 13. Proxy Foto Privat dari subfolder "Picture" (hanya untuk anggota grup Family Tree yang terautentikasi)
    if (action === 'getPhoto') {
      var photoAuth = requireFamilySession(payload.sessionToken, payload.familyId, [
        'owner',
        'admin',
        'editor',
        'viewer',
      ]);
      if (!photoAuth.ok) return jsonResponse(photoAuth);

      var fileId = String(payload.fileId || '').trim();
      if (!isSafeId(fileId, 10, 120)) {
        return jsonResponse({ ok: false, error: 'ID file foto tidak valid.' });
      }

      var file;
      try {
        file = DriveApp.getFileById(fileId);
      } catch (eFile) {
        return jsonResponse({ ok: false, code: 'NOT_FOUND', error: 'Foto tidak ditemukan.' });
      }

      if (file.isTrashed()) {
        return jsonResponse({ ok: false, code: 'NOT_FOUND', error: 'Foto telah dihapus.' });
      }

      // Pastikan file benar-benar berada di dalam subfolder Picture milik Family Tree ini
      var parents = file.getParents();
      var belongsToFamilyPicture = false;
      while (parents.hasNext()) {
        if (parents.next().getId() === photoAuth.family.pictureFolderId) {
          belongsToFamilyPicture = true;
          break;
        }
      }
      if (!belongsToFamilyPicture) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Foto tidak termasuk dalam folder Picture Family Tree ini.',
        });
      }

      var blob = file.getBlob();
      var contentType = String(blob.getContentType() || '').toLowerCase().trim();
      if (!MIME_TO_EXT[contentType]) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Tipe file gambar tidak diizinkan.',
        });
      }
      return jsonResponse({
        ok: true,
        mimeType: contentType,
        base64: Utilities.base64Encode(blob.getBytes()),
      });
    }

    // 14. Ubah pengaturan Family Tree (nama keluarga) oleh owner / admin
    if (action === 'updateFamilySettings') {
      var famSetAuth = requireFamilySession(payload.sessionToken, payload.familyId, [
        'owner',
        'admin',
      ]);
      if (!famSetAuth.ok) return jsonResponse(famSetAuth);

      var nextFamName = sanitizeSingleLine(payload.familyName, 100);
      if (!nextFamName || nextFamName.length < 2) {
        return jsonResponse({ ok: false, error: 'Nama keluarga minimal 2 karakter.' });
      }

      return withScriptLock(function () {
        var now = new Date().toISOString();
        var famSheet = getFamiliesSheet();
        famSheet.getRange(famSetAuth.family.rowIndex, 2).setValue(sanitizeCellValue(nextFamName));
        famSheet.getRange(famSetAuth.family.rowIndex, 11).setValue(now);

        writeAuditLog(
          famSetAuth.family.familyId,
          famSetAuth.user.username,
          famSetAuth.role,
          'updateFamilySettings',
          famSetAuth.family.familyId,
          'OK',
          nextFamName
        );

        return jsonResponse({
          ok: true,
          familyName: nextFamName,
          families: getUserAccessibleFamilies(famSetAuth.user.userId),
        });
      });
    }

    // 15. Kelola Grup Akses Family Tree (owner / admin Family Tree tersebut, atau App Owner)
    if (action === 'listFamilyUsers') {
      var listFamAuth = authorizeFamilyGroupManager(payload.sessionToken, payload.familyId);
      if (!listFamAuth.ok) return jsonResponse(listFamAuth);

      var allUsers = readAllUsersRaw();
      var userMap = {};
      allUsers.forEach(function (u) {
        userMap[u.userId] = u;
      });

      var allAccess = readAllAccessRaw();
      var countPerUser = {};
      allAccess.forEach(function (a) {
        if (a.aktif) {
          countPerUser[a.userId] = (countPerUser[a.userId] || 0) + 1;
        }
      });

      var membersInGroup = [];
      allAccess.forEach(function (a) {
        if (a.familyId !== listFamAuth.family.familyId) return;
        var u = userMap[a.userId];
        if (!u) return;
        membersInGroup.push({
          accessId: a.accessId,
          userId: u.userId,
          username: u.username,
          nama: u.nama,
          email: u.email || '',
          role: a.role,
          aktif: a.aktif && u.aktif,
          isOnlyInThisFamily: !u.isAppOwner && (countPerUser[u.userId] || 0) <= 1,
          createdAt: a.createdAt,
        });
      });

      return jsonResponse({ ok: true, users: membersInGroup });
    }

    if (action === 'addFamilyUser') {
      var addGrpAuth = authorizeFamilyGroupManager(payload.sessionToken, payload.familyId);
      if (!addGrpAuth.ok) return jsonResponse(addGrpAuth);

      var targetRole = String(payload.role || 'viewer')
        .trim()
        .toLowerCase();
      if (!VALID_ROLES[targetRole]) {
        return jsonResponse({ ok: false, error: 'Peran harus owner, admin, editor, atau viewer.' });
      }
      if ((targetRole === 'owner' || targetRole === 'admin') && addGrpAuth.role !== 'owner') {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya Owner Family Tree yang dapat menambahkan Admin atau Owner baru.',
        });
      }

      var targetUsername = normalizeUsername(payload.username);
      var targetUnErr = validateUsernameInput(targetUsername);
      if (targetUnErr) {
        return jsonResponse({ ok: false, error: targetUnErr });
      }

      return withScriptLock(function () {
        var existingUser = findUserByUsername(targetUsername);
        var now = new Date().toISOString();
        var userObj;

        if (!existingUser) {
          var newNama = sanitizeSingleLine(payload.nama, 100);
          var newUserEmail = normalizeEmail(payload.email);
          var newPassword = payload.password;
          if (!newNama) {
            return jsonResponse({
              ok: false,
              error: 'Nama wajib diisi untuk membuat akun pengguna baru.',
            });
          }
          if (newUserEmail && !isValidEmailAddress(newUserEmail)) {
            return jsonResponse({
              ok: false,
              error: 'Format email pemulihan pengguna baru tidak valid.',
            });
          }
          if (newUserEmail && findActiveUserByEmail(newUserEmail)) {
            return jsonResponse({
              ok: false,
              error: 'Email pemulihan tersebut sudah digunakan oleh akun lain.',
            });
          }
          var pwErr = validatePasswordInput(newPassword);
          if (pwErr) return jsonResponse({ ok: false, error: pwErr });

          var users = readAllUsersRaw();
          var newUserId = nextPrefixedId(users, 'userId', 'u-');
          var pepper = getOrInitPepper();
          var salt = Utilities.getUuid();
          var hash = derivePasswordHash(newPassword, salt, pepper, HASH_ITERATIONS);

          getUsersSheet().appendRow([
            newUserId,
            sanitizeCellValue(targetUsername),
            sanitizeCellValue(newNama),
            'FALSE',
            'TRUE',
            salt,
            hash,
            now,
            now,
            sanitizeCellValue(newUserEmail),
          ]);
          userObj = {
            userId: newUserId,
            username: targetUsername,
            nama: newNama,
            email: newUserEmail,
            isAppOwner: false,
          };
        } else {
          if (!existingUser.aktif) {
            return jsonResponse({
              ok: false,
              error: 'Akun pengguna "' + existingUser.username + '" sedang dinonaktifkan.',
            });
          }
          userObj = existingUser;
        }

        var accessList = readAllAccessRaw();
        var existingAccess = null;
        for (var i = 0; i < accessList.length; i++) {
          if (
            accessList[i].familyId === addGrpAuth.family.familyId &&
            accessList[i].userId === userObj.userId
          ) {
            existingAccess = accessList[i];
            break;
          }
        }
        if (existingAccess) {
          return jsonResponse({
            ok: false,
            error: 'Pengguna @' + userObj.username + ' sudah terdaftar di grup Family Tree ini.',
          });
        }

        var accessId = nextPrefixedId(accessList, 'accessId', 'acc-');
        getAccessSheet().appendRow([
          accessId,
          addGrpAuth.family.familyId,
          userObj.userId,
          targetRole,
          'TRUE',
          now,
          now,
        ]);

        writeAuditLog(
          addGrpAuth.family.familyId,
          addGrpAuth.user.username,
          addGrpAuth.auditRole || addGrpAuth.role,
          'addFamilyUser',
          userObj.userId,
          'OK',
          userObj.username + ' (' + targetRole + ')'
        );

        return jsonResponse({
          ok: true,
          member: {
            accessId: accessId,
            userId: userObj.userId,
            username: userObj.username,
            nama: userObj.nama,
            email: userObj.email || '',
            role: targetRole,
            aktif: true,
            isOnlyInThisFamily: !existingUser,
            createdAt: now,
          },
        });
      });
    }

    if (action === 'updateFamilyUser') {
      var updGrpAuth = authorizeFamilyGroupManager(payload.sessionToken, payload.familyId);
      if (!updGrpAuth.ok) return jsonResponse(updGrpAuth);

      return withScriptLock(function () {
        var accessId = String(payload.accessId || '').trim();
        var accessList = readAllAccessRaw();
        var target = null;
        for (var i = 0; i < accessList.length; i++) {
          if (
            accessList[i].accessId === accessId &&
            accessList[i].familyId === updGrpAuth.family.familyId
          ) {
            target = accessList[i];
            break;
          }
        }
        if (!target) {
          return jsonResponse({ ok: false, error: 'Akses pengguna tidak ditemukan.' });
        }

        if ((target.role === 'owner' || target.role === 'admin') && updGrpAuth.role !== 'owner') {
          return jsonResponse({
            ok: false,
            code: 'FORBIDDEN',
            error: 'Hanya Owner Family Tree yang dapat mengubah peran/status Admin atau Owner.',
          });
        }

        var nextRole = payload.role ? String(payload.role).trim().toLowerCase() : target.role;
        if (!VALID_ROLES[nextRole]) {
          return jsonResponse({ ok: false, error: 'Peran tidak valid.' });
        }
        if ((nextRole === 'owner' || nextRole === 'admin') && updGrpAuth.role !== 'owner') {
          return jsonResponse({
            ok: false,
            code: 'FORBIDDEN',
            error: 'Hanya Owner yang dapat menetapkan peran Admin atau Owner.',
          });
        }

        var nextAktif = typeof payload.aktif === 'boolean' ? payload.aktif : target.aktif;

        // Lindungi pemilik utama Family Tree agar tidak diturunkan/dinonaktifkan oleh sesama co-owner (kecuali App Owner)
        if (
          target.userId === updGrpAuth.family.ownerUserId &&
          updGrpAuth.user.userId !== target.userId &&
          !updGrpAuth.user.isAppOwner &&
          (nextRole !== 'owner' || !nextAktif)
        ) {
          return jsonResponse({
            ok: false,
            code: 'FORBIDDEN',
            error: 'Pemilik utama Family Tree tidak dapat diturunkan atau dinonaktifkan oleh akun lain.',
          });
        }

        // Cegah menonaktifkan/menurunkan Owner aktif terakhir di Family Tree ini
        if (target.role === 'owner' && target.aktif && (nextRole !== 'owner' || !nextAktif)) {
          var allUsersActiveMap = {};
          readAllUsersRaw().forEach(function (u) {
            allUsersActiveMap[u.userId] = Boolean(u.aktif);
          });
          var activeOwners = accessList.filter(function (a) {
            return (
              a.familyId === updGrpAuth.family.familyId &&
              a.role === 'owner' &&
              a.aktif &&
              allUsersActiveMap[a.userId]
            );
          });
          if (activeOwners.length <= 1) {
            return jsonResponse({
              ok: false,
              error: 'Tidak dapat menonaktifkan atau menurunkan Owner aktif terakhir.',
            });
          }
        }

        var now = new Date().toISOString();
        var accessSheet = getAccessSheet();
        accessSheet.getRange(target.rowIndex, 4).setValue(nextRole);
        accessSheet.getRange(target.rowIndex, 5).setValue(nextAktif ? 'TRUE' : 'FALSE');
        accessSheet.getRange(target.rowIndex, 7).setValue(now);

        var targetUser = findUserById(target.userId);
        writeAuditLog(
          updGrpAuth.family.familyId,
          updGrpAuth.user.username,
          updGrpAuth.auditRole || updGrpAuth.role,
          'updateFamilyUser',
          target.userId,
          'OK',
          'role=' + nextRole + ', aktif=' + nextAktif
        );

        return jsonResponse({
          ok: true,
          member: {
            accessId: target.accessId,
            userId: target.userId,
            username: targetUser ? targetUser.username : '',
            nama: targetUser ? targetUser.nama : '',
            role: nextRole,
            aktif: nextAktif,
            createdAt: target.createdAt,
          },
        });
      });
    }

    if (action === 'resetFamilyUserPassword') {
      var rstAuth = authorizeFamilyGroupManager(payload.sessionToken, payload.familyId);
      if (!rstAuth.ok) return jsonResponse(rstAuth);

      var rstPwErr = validatePasswordInput(payload.newPassword);
      if (rstPwErr) return jsonResponse({ ok: false, error: rstPwErr });

      return withScriptLock(function () {
        var targetUser = findUserById(payload.userId);
        if (!targetUser) {
          return jsonResponse({ ok: false, error: 'Pengguna tidak ditemukan.' });
        }
        if (targetUser.isAppOwner && !rstAuth.user.isAppOwner) {
          return jsonResponse({
            ok: false,
            code: 'FORBIDDEN',
            error: 'Tidak dapat mereset password App Owner.',
          });
        }

        var allAccess = readAllAccessRaw().filter(function (a) {
          return a.userId === targetUser.userId && a.aktif;
        });
        var belongsHere = allAccess.some(function (a) {
          return a.familyId === rstAuth.family.familyId;
        });
        if (!belongsHere) {
          return jsonResponse({
            ok: false,
            code: 'FORBIDDEN',
            error: 'Pengguna tidak terdaftar pada Family Tree ini.',
          });
        }

        // Cegah pengambilalihan akun lintas Family Tree
        var belongsElsewhere = allAccess.some(function (a) {
          return a.familyId !== rstAuth.family.familyId;
        });
        if (belongsElsewhere && !rstAuth.user.isAppOwner) {
          return jsonResponse({
            ok: false,
            code: 'FORBIDDEN',
            error:
              'Akun ini juga tergabung di Family Tree lain. Demi keamanan, user tersebut harus mengganti password sendiri atau melalui App Owner.',
          });
        }

        var pepper = getOrInitPepper();
        var newSalt = Utilities.getUuid();
        var newHash = derivePasswordHash(payload.newPassword, newSalt, pepper, HASH_ITERATIONS);
        var now = new Date().toISOString();

        var usersSheet = getUsersSheet();
        usersSheet.getRange(targetUser.rowIndex, 6).setValue(newSalt);
        usersSheet.getRange(targetUser.rowIndex, 7).setValue(newHash);
        usersSheet.getRange(targetUser.rowIndex, 9).setValue(now);
        revokeUserSessions(targetUser.userId);

        writeAuditLog(
          rstAuth.family.familyId,
          rstAuth.user.username,
          rstAuth.auditRole || rstAuth.role,
          'resetFamilyUserPassword',
          targetUser.userId,
          'OK',
          'Password direset'
        );

        return jsonResponse({ ok: true });
      });
    }

    // 16. Ubah password akun sendiri
    if (action === 'changeOwnPassword') {
      var ownAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!ownAuth.ok) return jsonResponse(ownAuth);

      var currentPw = typeof payload.currentPassword === 'string' ? payload.currentPassword : '';
      var newPw = payload.newPassword;
      var newPwErr = validatePasswordInput(newPw);
      if (newPwErr) return jsonResponse({ ok: false, error: newPwErr });

      return withScriptLock(function () {
        var freshUser = findUserById(ownAuth.user.userId);
        if (!freshUser) return jsonResponse({ ok: false, error: 'Akun tidak ditemukan.' });
        var pepper = getOrInitPepper();
        if (!verifyPasswordHash(currentPw, freshUser.salt, freshUser.passwordHash, pepper)) {
          return jsonResponse({ ok: false, error: 'Password saat ini salah.' });
        }

        var newSalt = Utilities.getUuid();
        var newHash = derivePasswordHash(newPw, newSalt, pepper, HASH_ITERATIONS);
        var now = new Date().toISOString();

        var usersSheet = getUsersSheet();
        usersSheet.getRange(freshUser.rowIndex, 6).setValue(newSalt);
        usersSheet.getRange(freshUser.rowIndex, 7).setValue(newHash);
        usersSheet.getRange(freshUser.rowIndex, 9).setValue(now);

        if (payload.sessionToken) {
          CacheService.getScriptCache().remove('sess_' + payload.sessionToken);
        }
        revokeUserSessions(freshUser.userId);
        var refreshedToken = createSessionForUser(freshUser);

        writeAuditLog('-', freshUser.username, 'user', 'changeOwnPassword', freshUser.userId, 'OK', 'Password diubah');
        return jsonResponse({
          ok: true,
          sessionToken: refreshedToken,
          expiresInSeconds: SESSION_TTL_SECONDS,
        });
      });
    }

    // 16b. Perbarui profil akun sendiri (nama & email pemulihan Lupa Password)
    if (action === 'updateOwnProfile') {
      var profAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!profAuth.ok) return jsonResponse(profAuth);

      var nextNama = sanitizeSingleLine(payload.nama, 100);
      var nextEmail = payload.email !== undefined ? normalizeEmail(payload.email) : profAuth.user.email;
      if (!nextNama) {
        return jsonResponse({ ok: false, error: 'Nama lengkap wajib diisi.' });
      }
      if (nextEmail && !isValidEmailAddress(nextEmail)) {
        return jsonResponse({ ok: false, error: 'Format email pemulihan tidak valid.' });
      }

      return withScriptLock(function () {
        var allUsers = readAllUsersRaw();
        var freshUser = null;
        for (var i = 0; i < allUsers.length; i++) {
          var u = allUsers[i];
          if (u.userId === profAuth.user.userId) {
            freshUser = u;
          } else if (nextEmail && u.email === nextEmail && u.aktif) {
            return jsonResponse({
              ok: false,
              error: 'Email tersebut sudah digunakan oleh akun lain.',
            });
          }
        }
        if (!freshUser) return jsonResponse({ ok: false, error: 'Akun tidak ditemukan.' });

        var now = new Date().toISOString();
        var usersSheet = getUsersSheet();
        usersSheet.getRange(freshUser.rowIndex, 3).setValue(sanitizeCellValue(nextNama));
        usersSheet.getRange(freshUser.rowIndex, 9).setValue(now);
        usersSheet.getRange(freshUser.rowIndex, 10).setValue(sanitizeCellValue(nextEmail));

        writeAuditLog('-', freshUser.username, 'user', 'updateOwnProfile', freshUser.userId, 'OK', 'Profil/email diperbarui');
        return jsonResponse({
          ok: true,
          user: toPublicUser({
            userId: freshUser.userId,
            username: freshUser.username,
            nama: nextNama,
            email: nextEmail,
            isAppOwner: freshUser.isAppOwner,
          }),
        });
      });
    }

    // 16c. Lupa Password (OTP ke email akun terdaftar ATAU kirim permintaan reset ke Admin/App Owner)
    if (action === 'requestPasswordReset') {
      var rstMode = payload.mode === 'support' ? 'support' : 'otp';
      var identifier = normalizeUsername(payload.identifier);
      if (!identifier || identifier.length < 3 || identifier.length > 160) {
        return jsonResponse({
          ok: false,
          error: 'Masukkan username atau email akun minimal 3 karakter.',
        });
      }

      var otpReqRl = checkRateLimit('pw_rst_', identifier, OTP_REQUEST_LIMIT_MAX, OTP_TTL_SECONDS);
      var otpGlobalRl = checkRateLimit('pw_rst_global_', 'all', OTP_GLOBAL_LIMIT_MAX, OTP_TTL_SECONDS);
      if (otpReqRl.blocked || otpGlobalRl.blocked) {
        return jsonResponse({
          ok: false,
          code: 'RATE_LIMITED',
          error: 'Terlalu banyak permintaan reset password. Silakan coba lagi dalam 15 menit.',
        });
      }
      incrementRateLimit(otpReqRl);
      incrementRateLimit(otpGlobalRl);

      if (rstMode === 'support') {
        var kontakPemohon = sanitizeSingleLine(payload.kontakPemohon, 120);
        var catatanPemohon = String(payload.catatan || '').replace(/\\r\\n?/g, '\\n').trim().slice(0, 600);
        if (!kontakPemohon) {
          return jsonResponse({
            ok: false,
            error: 'Masukkan email atau nomor kontak aktif agar Admin / App Owner dapat menghubungi Anda.',
          });
        }

        return withScriptLock(function () {
          var cleanIdentifierLine = sanitizeSingleLine(identifier, 100);
          var matched = findUserByIdentifier(identifier);
          var subj = 'Permintaan Reset Password (' + cleanIdentifierLine + ')';
          var bodyText =
            'Pemohon mengajukan reset password manual (akun tidak memakai OTP email).\\n' +
            'Identitas dimasukkan: ' + cleanIdentifierLine + '\\n' +
            (catatanPemohon ? 'Keterangan pemohon: ' + catatanPemohon : '');

          var tRes = createSupportTicketInternal(
            '-',
            '-',
            matched ? matched.username : '-',
            matched ? matched.nama : cleanIdentifierLine,
            kontakPemohon,
            'Permintaan Reset Password',
            subj,
            bodyText
          );

          writeAuditLog(
            '-',
            identifier,
            'auth',
            'requestPasswordResetSupport',
            tRes.ticketId,
            'OK',
            'Tiket permintaan reset dibuat'
          );

          return jsonResponse({
            ok: true,
            mode: 'support',
            ticketId: tRes.ticketId,
            message:
              'Permintaan reset password (tiket ' +
              tRes.ticketId +
              ') telah diteruskan ke pengelola/App Owner.',
          });
        });
      }

      // Mode OTP email: respons generik (anti-user-enumeration)
      var genericOtpMessage =
        'Jika username/email terdaftar dan memiliki email pemulihan aktif, kode OTP reset password (berlaku 15 menit) telah dikirim ke email tersebut.';

      var targetUserOtp = findUserByIdentifier(identifier);
      if (targetUserOtp && targetUserOtp.aktif && isValidEmailAddress(targetUserOtp.email)) {
        var otpCode = generateSixDigitOtp();
        var pepperOtp = getOrInitPepper();
        var otpHash = sha256Hex(otpCode + ':' + targetUserOtp.userId + ':' + pepperOtp);
        var otpCacheKey = 'otp_' + sha256Hex(targetUserOtp.userId);
        CacheService.getScriptCache().put(
          otpCacheKey,
          JSON.stringify({ otpHash: otpHash, attempts: 0 }),
          OTP_TTL_SECONDS
        );

        try {
          MailApp.sendEmail({
            to: targetUserOtp.email,
            subject: '[Family Tree] Kode OTP Reset Password (@' + targetUserOtp.username + ')',
            body: [
              'Halo ' + targetUserOtp.nama + ',',
              '',
              'Ada permintaan reset password untuk akun @' + targetUserOtp.username + '.',
              'Kode OTP Anda: ' + otpCode,
              '',
              'Kode ini berlaku selama 15 menit. Jangan bagikan kode ini kepada siapa pun.',
              'Jika Anda tidak meminta reset password, abaikan email ini — akun Anda tetap aman.',
            ].join('\\n'),
          });
          writeAuditLog('-', targetUserOtp.username, 'auth', 'requestPasswordReset', targetUserOtp.userId, 'OK', 'OTP dikirim ke email pemulihan');
        } catch (eOtpMail) {
          CacheService.getScriptCache().remove(otpCacheKey);
          writeAuditLog('-', targetUserOtp.username, 'auth', 'requestPasswordReset', targetUserOtp.userId, 'ERROR', 'Gagal kirim email OTP');
        }
      } else {
        writeAuditLog('-', identifier, 'auth', 'requestPasswordReset', '-', 'IGNORED', 'Akun tidak ditemukan atau tanpa email pemulihan');
      }

      return jsonResponse({
        ok: true,
        mode: 'otp',
        message: genericOtpMessage,
      });
    }

    if (action === 'confirmPasswordReset') {
      var confirmId = normalizeUsername(payload.identifier);
      var otpInput = String(payload.otp || '').trim();
      var confirmNewPw = payload.newPassword;

      if (!confirmId || confirmId.length < 3) {
        return jsonResponse({ ok: false, error: 'Masukkan username atau email akun.' });
      }
      if (!/^\\d{6}$/.test(otpInput)) {
        return jsonResponse({ ok: false, error: 'Kode OTP harus terdiri dari 6 digit angka.' });
      }
      var confirmPwErr = validatePasswordInput(confirmNewPw);
      if (confirmPwErr) return jsonResponse({ ok: false, error: confirmPwErr });

      var vrfRl = checkRateLimit('pw_vrf_', confirmId, OTP_MAX_VERIFY_ATTEMPTS, OTP_TTL_SECONDS);
      if (vrfRl.blocked) {
        return jsonResponse({
          ok: false,
          code: 'RATE_LIMITED',
          error: 'Terlalu banyak percobaan kode OTP salah. Minta kode baru atau coba 15 menit lagi.',
        });
      }

      return withScriptLock(function () {
        var userRst = findUserByIdentifier(confirmId);
        if (!userRst || !userRst.aktif) {
          incrementRateLimit(vrfRl);
          return jsonResponse({
            ok: false,
            error: 'Kode OTP tidak valid atau sudah kedaluwarsa.',
          });
        }

        var otpCache = CacheService.getScriptCache();
        var cacheKey = 'otp_' + sha256Hex(userRst.userId);
        var rawEntry = otpCache.get(cacheKey);
        if (!rawEntry) {
          incrementRateLimit(vrfRl);
          return jsonResponse({
            ok: false,
            error: 'Kode OTP tidak valid atau sudah kedaluwarsa.',
          });
        }

        var parsedOtp;
        try {
          parsedOtp = JSON.parse(rawEntry);
        } catch (eParseOtp) {
          otpCache.remove(cacheKey);
          return jsonResponse({
            ok: false,
            error: 'Kode OTP tidak valid atau sudah kedaluwarsa.',
          });
        }

        if ((parsedOtp.attempts || 0) >= OTP_MAX_VERIFY_ATTEMPTS) {
          otpCache.remove(cacheKey);
          return jsonResponse({
            ok: false,
            code: 'RATE_LIMITED',
            error: 'Kode OTP dibatalkan karena terlalu banyak percobaan salah. Silakan minta kode baru.',
          });
        }

        var pepperRst = getOrInitPepper();
        var expectedHash = sha256Hex(otpInput + ':' + userRst.userId + ':' + pepperRst);
        if (!constantTimeEqual(expectedHash, parsedOtp.otpHash)) {
          var nextAttempts = (parsedOtp.attempts || 0) + 1;
          if (nextAttempts >= OTP_MAX_VERIFY_ATTEMPTS) {
            otpCache.remove(cacheKey);
          } else {
            otpCache.put(
              cacheKey,
              JSON.stringify({ otpHash: parsedOtp.otpHash, attempts: nextAttempts }),
              OTP_TTL_SECONDS
            );
          }
          incrementRateLimit(vrfRl);
          writeAuditLog('-', userRst.username, 'auth', 'confirmPasswordReset', userRst.userId, 'FAILED', 'OTP salah');
          return jsonResponse({
            ok: false,
            error: 'Kode OTP tidak valid atau sudah kedaluwarsa.',
          });
        }

        otpCache.remove(cacheKey);
        clearRateLimit(vrfRl.key);
        clearRateLimit('rl_' + sha256Hex(userRst.username));

        var freshSalt = Utilities.getUuid();
        var freshHash = derivePasswordHash(confirmNewPw, freshSalt, pepperRst, HASH_ITERATIONS);
        var now = new Date().toISOString();

        var usersSheet = getUsersSheet();
        usersSheet.getRange(userRst.rowIndex, 6).setValue(freshSalt);
        usersSheet.getRange(userRst.rowIndex, 7).setValue(freshHash);
        usersSheet.getRange(userRst.rowIndex, 9).setValue(now);
        revokeUserSessions(userRst.userId);

        writeAuditLog('-', userRst.username, 'auth', 'confirmPasswordReset', userRst.userId, 'OK', 'Password direset via OTP email');
        return jsonResponse({ ok: true });
      });
    }

    // 17. Panel App Owner: lihat ringkasan seluruh Family Tree & atur kuota generasi / pendaftaran
    if (action === 'appOwnerGetOverview') {
      var ownerAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!ownerAuth.ok) return jsonResponse(ownerAuth);
      if (!ownerAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat mengakses panel ini.',
        });
      }

      var cfg = getAppConfig();
      var allUsersMap = {};
      readAllUsersRaw().forEach(function (u) {
        allUsersMap[u.userId] = u;
      });
      var allFamilies = readAllFamiliesRaw().map(function (f) {
        var ownerUser = allUsersMap[f.ownerUserId];
        return {
          familyId: f.familyId,
          familyName: f.familyName,
          ownerUsername: ownerUser ? ownerUser.username : '-',
          ownerNama: ownerUser ? ownerUser.nama : '-',
          maxGenerations: f.maxGenerations,
          aktif: f.aktif,
          donationEnabled: f.donationEnabled,
          createdAt: f.createdAt,
        };
      });

      var allDonations = readAllDonationsRaw()
        .slice()
        .reverse()
        .map(function (d) {
          return {
            donationId: d.donationId,
            familyId: d.familyId,
            familyName: d.familyName,
            ownerUsername: d.ownerUsername,
            jumlahDonasi: d.jumlahDonasi,
            waktu: d.waktu,
            buktiFileId: d.buktiFileId,
            buktiFileName: d.buktiFileName,
            status: d.status,
            catatan: d.catatan,
          };
        });

      var allSupport = readAllSupportRaw()
        .slice()
        .reverse()
        .map(function (s) {
          return {
            ticketId: s.ticketId,
            waktu: s.waktu,
            familyId: s.familyId,
            familyName: s.familyName,
            username: s.username,
            pengirimNama: s.pengirimNama,
            kontakPengirim: s.kontakPengirim,
            kategori: s.kategori,
            subjek: s.subjek,
            pesan: s.pesan,
            status: s.status,
          };
        });

      return jsonResponse({
        ok: true,
        settings: cfg,
        families: allFamilies,
        donations: allDonations,
        supportMessages: allSupport,
      });
    }

    // 19. Hubungi Kami (SupportInbox + Google Chat Incoming Webhook + Notifikasi Email)
    if (action === 'submitSupportMessage') {
      var kategori = sanitizeSingleLine(payload.kategori || 'Pertanyaan Umum', 60);
      var subjek = sanitizeSingleLine(payload.subjek, 140);
      var pesan = String(payload.pesan || '').replace(/\\r\\n?/g, '\\n').trim();
      var pengirimNama = sanitizeSingleLine(payload.pengirimNama, 100);
      var kontakPengirim = sanitizeSingleLine(payload.kontakPengirim, 120);

      if (!subjek || subjek.length < 3 || subjek.length > 140) {
        return jsonResponse({ ok: false, error: 'Subjek pesan harus 3–140 karakter.' });
      }
      if (!pesan || pesan.length < 5 || pesan.length > 2000) {
        return jsonResponse({ ok: false, error: 'Isi pesan harus 5–2000 karakter.' });
      }

      var resolvedUsername = '-';
      var resolvedFamilyId = '-';
      var resolvedFamilyName = '-';

      if (payload.sessionToken) {
        var supAuth = requireAuthenticatedUser(payload.sessionToken);
        if (supAuth.ok && supAuth.user) {
          resolvedUsername = supAuth.user.username;
          if (!pengirimNama) pengirimNama = supAuth.user.nama;
          if (payload.familyId) {
            var famCheck = requireFamilySession(payload.sessionToken, payload.familyId, [
              'owner',
              'admin',
              'editor',
              'viewer',
            ]);
            if (famCheck.ok && famCheck.family) {
              resolvedFamilyId = famCheck.family.familyId;
              resolvedFamilyName = famCheck.family.familyName;
            }
          }
        }
      }

      if (!pengirimNama) {
        return jsonResponse({ ok: false, error: 'Nama pengirim wajib diisi.' });
      }
      if (resolvedUsername === '-' && !kontakPengirim) {
        return jsonResponse({
          ok: false,
          error: 'Email atau nomor kontak pengirim wajib diisi agar tim kami dapat membalas.',
        });
      }

      var supKeyId = normalizeUsername(
        resolvedUsername !== '-' ? resolvedUsername : kontakPengirim || pengirimNama
      );
      var supRl = checkRateLimit('sup_', supKeyId, SUPPORT_LIMIT_MAX, SUPPORT_LIMIT_WINDOW);
      var supGlobalRl = checkRateLimit(
        'sup_global_',
        'all',
        SUPPORT_GLOBAL_LIMIT_MAX,
        SUPPORT_GLOBAL_LIMIT_WINDOW
      );
      if (supRl.blocked || supGlobalRl.blocked) {
        return jsonResponse({
          ok: false,
          code: 'RATE_LIMITED',
          error: 'Terlalu banyak pesan dikirim dalam waktu singkat. Coba lagi nanti.',
        });
      }
      incrementRateLimit(supRl);
      incrementRateLimit(supGlobalRl);

      return withScriptLock(function () {
        var ticketRes = createSupportTicketInternal(
          resolvedFamilyId,
          resolvedFamilyName,
          resolvedUsername,
          pengirimNama,
          kontakPengirim,
          kategori,
          subjek,
          pesan
        );

        writeAuditLog(
          resolvedFamilyId,
          resolvedUsername !== '-' ? resolvedUsername : pengirimNama,
          'support',
          'submitSupportMessage',
          ticketRes.ticketId,
          'OK',
          'chat=' +
            ticketRes.deliveredChannels.googleChat +
            ', email=' +
            ticketRes.deliveredChannels.email
        );

        return jsonResponse({
          ok: true,
          ticketId: ticketRes.ticketId,
          waktu: ticketRes.waktu,
          deliveredChannels: ticketRes.deliveredChannels,
        });
      });
    }

    if (action === 'appOwnerUpdateSupportStatus') {
      var supStAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!supStAuth.ok) return jsonResponse(supStAuth);
      if (!supStAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat mengubah status pesan support.',
        });
      }

      var targetTicketId = String(payload.ticketId || '').trim();
      var nextSupStatus = String(payload.status || '').trim();
      if (['baru', 'diproses', 'selesai'].indexOf(nextSupStatus) === -1) {
        return jsonResponse({ ok: false, error: 'Status tiket tidak valid.' });
      }

      return withScriptLock(function () {
        var rows = readAllSupportRaw();
        var found = null;
        for (var i = 0; i < rows.length; i++) {
          if (rows[i].ticketId === targetTicketId) {
            found = rows[i];
            break;
          }
        }
        if (!found) {
          return jsonResponse({ ok: false, error: 'Tiket pesan tidak ditemukan.' });
        }
        getSupportSheet().getRange(found.rowIndex, 11).setValue(nextSupStatus);
        writeAuditLog(
          found.familyId,
          supStAuth.user.username,
          'app_owner',
          'appOwnerUpdateSupportStatus',
          found.ticketId,
          'OK',
          nextSupStatus
        );
        return jsonResponse({ ok: true, ticketId: found.ticketId, status: nextSupStatus });
      });
    }

    // 18. App Owner: Upload & ambil QRIS Donasi + verifikasi bukti donasi
    if (action === 'appOwnerUploadQris') {
      var qrisUpAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!qrisUpAuth.ok) return jsonResponse(qrisUpAuth);
      if (!qrisUpAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat mengunggah gambar QRIS donasi.',
        });
      }

      var qrisMime = String(payload.mimeType || '').toLowerCase().trim();
      var qrisExt = MIME_TO_EXT[qrisMime];
      if (!qrisExt) {
        return jsonResponse({ ok: false, error: 'Format gambar QRIS harus JPG, PNG, atau WebP.' });
      }
      var qrisB64 = String(payload.base64Data || '');
      if (!qrisB64) {
        return jsonResponse({ ok: false, error: 'Data gambar QRIS kosong.' });
      }
      var qrisBytes;
      try {
        qrisBytes = Utilities.base64Decode(qrisB64);
      } catch (eQrisDec) {
        return jsonResponse({ ok: false, error: 'Data gambar QRIS base64 tidak valid.' });
      }
      if (qrisBytes.length > MAX_PHOTO_BYTES) {
        return jsonResponse({ ok: false, error: 'Ukuran gambar QRIS melebihi 1.5 MB.' });
      }
      if (!hasValidImageMagicBytes(qrisBytes, qrisMime)) {
        return jsonResponse({ ok: false, error: 'Isi file bukan gambar JPG, PNG, atau WebP yang valid.' });
      }

      return withScriptLock(function () {
        var donationFolder = getOrInitDonationFolder();
        var existing = donationFolder.getFiles();
        while (existing.hasNext()) {
          var ef = existing.next();
          if (ef.getName().indexOf('qris.') === 0) {
            ef.setTrashed(true);
          }
        }

        var fileName = 'qris.' + qrisExt;
        var blob = Utilities.newBlob(qrisBytes, qrisMime, fileName);
        var created = donationFolder.createFile(blob);
        PropertiesService.getScriptProperties().setProperty(PROP_QRIS_FILE_ID, created.getId());

        writeAuditLog(
          '-',
          qrisUpAuth.user.username,
          'app_owner',
          'appOwnerUploadQris',
          created.getId(),
          'OK',
          fileName
        );
        return jsonResponse({ ok: true, hasQris: true, fileName: fileName });
      });
    }

    if (action === 'getQrisImage') {
      var qrisReadAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!qrisReadAuth.ok) return jsonResponse(qrisReadAuth);

      var canViewQris = Boolean(qrisReadAuth.user.isAppOwner);
      if (!canViewQris) {
        var userFams = getUserAccessibleFamilies(qrisReadAuth.user.userId);
        canViewQris = userFams.some(function (f) {
          return f.isOwner && f.donationEnabled !== false;
        });
      }
      if (!canViewQris) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Menu donasi / QRIS hanya tersedia untuk Owner Family Tree dengan status donasi aktif.',
        });
      }

      var qrisFileId = String(
        PropertiesService.getScriptProperties().getProperty(PROP_QRIS_FILE_ID) || ''
      ).trim();
      if (!qrisFileId) {
        return jsonResponse({ ok: true, hasQris: false });
      }

      try {
        var qFile = DriveApp.getFileById(qrisFileId);
        if (qFile.isTrashed()) {
          return jsonResponse({ ok: true, hasQris: false });
        }
        var qBlob = qFile.getBlob();
        var qContentType = String(qBlob.getContentType() || '').toLowerCase().trim();
        if (!MIME_TO_EXT[qContentType]) {
          return jsonResponse({ ok: true, hasQris: false });
        }
        return jsonResponse({
          ok: true,
          hasQris: true,
          mimeType: qContentType,
          base64: Utilities.base64Encode(qBlob.getBytes()),
        });
      } catch (eQris) {
        return jsonResponse({ ok: true, hasQris: false });
      }
    }

    if (action === 'submitFamilyDonation') {
      var donAuth = requireFamilySession(payload.sessionToken, payload.familyId, ['owner']);
      if (!donAuth.ok) return jsonResponse(donAuth);
      if (!donAuth.family.donationEnabled) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Fitur donasi sedang dinonaktifkan oleh App Owner untuk Family Tree ini.',
        });
      }

      var amount = Number(payload.jumlahDonasi);
      if (!isFinite(amount) || amount <= 0 || amount > MAX_DONATION_AMOUNT) {
        return jsonResponse({
          ok: false,
          error: 'Jumlah donasi harus berupa angka valid lebih dari 0.',
        });
      }

      var donMime = String(payload.mimeType || '').toLowerCase().trim();
      var donExt = MIME_TO_EXT[donMime];
      if (!donExt) {
        return jsonResponse({
          ok: false,
          error: 'Format bukti donasi harus JPG, PNG, atau WebP.',
        });
      }
      var donB64 = String(payload.base64Data || '');
      if (!donB64) {
        return jsonResponse({ ok: false, error: 'Bukti transfer donasi wajib diunggah.' });
      }
      var donBytes;
      try {
        donBytes = Utilities.base64Decode(donB64);
      } catch (eDonDec) {
        return jsonResponse({ ok: false, error: 'Data bukti donasi base64 tidak valid.' });
      }
      if (donBytes.length > MAX_PHOTO_BYTES) {
        return jsonResponse({
          ok: false,
          error: 'Ukuran bukti donasi melebihi batas 1.5 MB setelah kompresi.',
        });
      }
      if (!hasValidImageMagicBytes(donBytes, donMime)) {
        return jsonResponse({
          ok: false,
          error: 'Isi file bukti donasi bukan gambar JPG, PNG, atau WebP yang valid.',
        });
      }

      var donNote = sanitizeSingleLine(payload.catatan, 500);

      return withScriptLock(function () {
        var donationFolder = getOrInitDonationFolder();
        var tz = Session.getScriptTimeZone();
        var nowDate = new Date();
        var dateStamp = Utilities.formatDate(nowDate, tz, 'yyyyMMdd');
        var timeSuffix = Utilities.formatDate(nowDate, tz, 'HHmmss');
        var waktuFormatted = Utilities.formatDate(nowDate, tz, 'yyyy/MM/dd HH:mm');

        var baseName = donAuth.family.familyId + '-' + dateStamp;
        var candidateName = baseName + '.' + donExt;
        var existingSameName = donationFolder.getFilesByName(candidateName);
        if (existingSameName.hasNext()) {
          candidateName = baseName + '-' + timeSuffix + '.' + donExt;
        }

        var donBlob = Utilities.newBlob(donBytes, donMime, candidateName);
        var proofFile = donationFolder.createFile(donBlob);

        var donations = readAllDonationsRaw();
        var donationId = nextPrefixedId(donations, 'donationId', 'don-');
        getDonationsSheet().appendRow([
          donationId,
          donAuth.family.familyId,
          sanitizeCellValue(donAuth.family.familyName),
          sanitizeCellValue(donAuth.user.username),
          Math.round(amount),
          waktuFormatted,
          proofFile.getId(),
          candidateName,
          'tercatat',
          sanitizeCellValue(donNote),
        ]);

        writeAuditLog(
          donAuth.family.familyId,
          donAuth.user.username,
          donAuth.role,
          'submitFamilyDonation',
          donationId,
          'OK',
          'Rp ' + Math.round(amount) + ' (' + candidateName + ')'
        );

        return jsonResponse({
          ok: true,
          donation: {
            donationId: donationId,
            familyId: donAuth.family.familyId,
            familyName: donAuth.family.familyName,
            ownerUsername: donAuth.user.username,
            jumlahDonasi: Math.round(amount),
            waktu: waktuFormatted,
            buktiFileId: proofFile.getId(),
            buktiFileName: candidateName,
            status: 'tercatat',
            catatan: donNote,
          },
        });
      });
    }

    if (action === 'listFamilyDonations') {
      var listDonAuth = requireFamilySession(payload.sessionToken, payload.familyId, ['owner']);
      if (!listDonAuth.ok) return jsonResponse(listDonAuth);

      var items = readAllDonationsRaw()
        .filter(function (d) {
          return d.familyId === listDonAuth.family.familyId;
        })
        .reverse()
        .map(function (d) {
          return {
            donationId: d.donationId,
            familyId: d.familyId,
            familyName: d.familyName,
            ownerUsername: d.ownerUsername,
            jumlahDonasi: d.jumlahDonasi,
            waktu: d.waktu,
            buktiFileId: d.buktiFileId,
            buktiFileName: d.buktiFileName,
            status: d.status,
            catatan: d.catatan,
          };
        });

      return jsonResponse({ ok: true, donations: items });
    }

    if (action === 'appOwnerGetDonationProof') {
      var proofAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!proofAuth.ok) return jsonResponse(proofAuth);
      if (!proofAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat membuka bukti donasi.',
        });
      }

      var proofFileId = String(payload.fileId || '').trim();
      if (!isSafeId(proofFileId, 10, 120)) {
        return jsonResponse({ ok: false, error: 'ID file bukti donasi tidak valid.' });
      }

      var donationFolder = getOrInitDonationFolder();
      var proofFile;
      try {
        proofFile = DriveApp.getFileById(proofFileId);
      } catch (eProof) {
        return jsonResponse({ ok: false, code: 'NOT_FOUND', error: 'Bukti donasi tidak ditemukan.' });
      }
      if (proofFile.isTrashed()) {
        return jsonResponse({ ok: false, code: 'NOT_FOUND', error: 'Bukti donasi telah dihapus.' });
      }

      var pParents = proofFile.getParents();
      var inDonationFolder = false;
      while (pParents.hasNext()) {
        if (pParents.next().getId() === donationFolder.getId()) {
          inDonationFolder = true;
          break;
        }
      }
      if (!inDonationFolder) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'File tidak berada di folder donation.',
        });
      }

      var pBlob = proofFile.getBlob();
      var pContentType = String(pBlob.getContentType() || '').toLowerCase().trim();
      if (!MIME_TO_EXT[pContentType]) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Tipe file bukti donasi tidak diizinkan.',
        });
      }
      return jsonResponse({
        ok: true,
        mimeType: pContentType,
        base64: Utilities.base64Encode(pBlob.getBytes()),
      });
    }

    if (action === 'appOwnerUpdateDonationStatus') {
      var stAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!stAuth.ok) return jsonResponse(stAuth);
      if (!stAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat memverifikasi status donasi.',
        });
      }

      var targetDonId = String(payload.donationId || '').trim();
      var nextStatus = String(payload.status || '').trim();
      if (['tercatat', 'terverifikasi', 'ditolak'].indexOf(nextStatus) === -1) {
        return jsonResponse({ ok: false, error: 'Status donasi tidak valid.' });
      }

      return withScriptLock(function () {
        var rows = readAllDonationsRaw();
        var found = null;
        for (var i = 0; i < rows.length; i++) {
          if (rows[i].donationId === targetDonId) {
            found = rows[i];
            break;
          }
        }
        if (!found) {
          return jsonResponse({ ok: false, error: 'Catatan donasi tidak ditemukan.' });
        }

        getDonationsSheet().getRange(found.rowIndex, 9).setValue(nextStatus);
        writeAuditLog(
          found.familyId,
          stAuth.user.username,
          'app_owner',
          'appOwnerUpdateDonationStatus',
          found.donationId,
          'OK',
          nextStatus
        );
        return jsonResponse({ ok: true, donationId: found.donationId, status: nextStatus });
      });
    }

    if (action === 'appOwnerUpdateSettings') {
      var updCfgAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!updCfgAuth.ok) return jsonResponse(updCfgAuth);
      if (!updCfgAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat mengubah pengaturan global.',
        });
      }

      return withScriptLock(function () {
        var props = PropertiesService.getScriptProperties();
        if (payload.defaultMaxGenerations !== undefined) {
          var nextDef = Math.max(0, parseInt(String(payload.defaultMaxGenerations), 10) || 0);
          props.setProperty(PROP_DEFAULT_MAX_GEN, String(nextDef));
        }
        if (typeof payload.allowPublicSignup === 'boolean') {
          props.setProperty(PROP_ALLOW_SIGNUP, payload.allowPublicSignup ? 'TRUE' : 'FALSE');
        }
        if (typeof payload.dataFolderId === 'string' && payload.dataFolderId.trim() !== '') {
          var folderIdTrimmed = payload.dataFolderId.trim();
          if (!isSafeId(folderIdTrimmed, 10, 120)) {
            return jsonResponse({ ok: false, error: 'Format Folder ID Google Drive tidak valid.' });
          }
          try {
            var targetFolder = DriveApp.getFolderById(folderIdTrimmed);
            if (targetFolder.isTrashed()) {
              return jsonResponse({
                ok: false,
                error: 'Folder Google Drive berada di Trash dan tidak dapat digunakan.',
              });
            }
            props.setProperty(PROP_DATA_FOLDER_ID, folderIdTrimmed);
          } catch (eFolder) {
            return jsonResponse({
              ok: false,
              error: 'Folder ID Google Drive tidak ditemukan atau tidak dapat diakses.',
            });
          }
        }
        if (typeof payload.chatLinkUrl === 'string') {
          var linkTrimmed = payload.chatLinkUrl.trim();
          if (linkTrimmed === '') {
            props.deleteProperty(PROP_CHAT_LINK_URL);
          } else if (!/^https:\\/\\/(chat\\.google\\.com|mail\\.google\\.com)\\/[^\\s]*$/i.test(linkTrimmed)) {
            return jsonResponse({
              ok: false,
              error: 'Link Google Chat harus diawali dengan https://chat.google.com/ atau https://mail.google.com/.',
            });
          } else {
            props.setProperty(PROP_CHAT_LINK_URL, linkTrimmed);
          }
        }
        if (typeof payload.chatWebhookUrl === 'string') {
          var whTrimmed = payload.chatWebhookUrl.trim();
          if (whTrimmed === '__CLEAR__') {
            props.deleteProperty(PROP_CHAT_WEBHOOK_URL);
          } else if (whTrimmed !== '') {
            if (!/^https:\\/\\/chat\\.googleapis\\.com\\/[^\\s]+$/i.test(whTrimmed)) {
              return jsonResponse({
                ok: false,
                error: 'URL Webhook Google Chat harus diawali dengan https://chat.googleapis.com/.',
              });
            }
            props.setProperty(PROP_CHAT_WEBHOOK_URL, whTrimmed);
          }
        }
        if (typeof payload.supportNotifyEmail === 'string') {
          var emailTrimmed = payload.supportNotifyEmail.trim();
          if (emailTrimmed === '') {
            props.deleteProperty(PROP_SUPPORT_EMAIL);
          } else if (/[\\r\\n]/.test(emailTrimmed) || !/^[^\\s@<>]+@[^\\s@<>]+\\.[^\\s@<>]{2,}$/.test(emailTrimmed)) {
            return jsonResponse({
              ok: false,
              error: 'Format email notifikasi support tidak valid.',
            });
          } else {
            props.setProperty(PROP_SUPPORT_EMAIL, emailTrimmed);
          }
        }

        writeAuditLog(
          '-',
          updCfgAuth.user.username,
          'app_owner',
          'appOwnerUpdateSettings',
          '-',
          'OK',
          'Pengaturan global diperbarui'
        );
        return jsonResponse({ ok: true, settings: getAppConfig() });
      });
    }

    if (action === 'appOwnerUpdateFamilyQuota') {
      var quotaAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!quotaAuth.ok) return jsonResponse(quotaAuth);
      if (!quotaAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat mengubah kuota generasi Family Tree.',
        });
      }

      return withScriptLock(function () {
        var fam = findFamilyById(payload.familyId);
        if (!fam) {
          return jsonResponse({ ok: false, error: 'Family Tree tidak ditemukan.' });
        }

        var famSheet = getFamiliesSheet();
        var now = new Date().toISOString();
        if (payload.maxGenerations !== undefined) {
          var nextMax = Math.max(0, parseInt(String(payload.maxGenerations), 10) || 0);
          famSheet.getRange(fam.rowIndex, 8).setValue(nextMax);
        }
        if (typeof payload.aktif === 'boolean') {
          famSheet.getRange(fam.rowIndex, 9).setValue(payload.aktif ? 'TRUE' : 'FALSE');
        }
        if (typeof payload.donationEnabled === 'boolean') {
          famSheet.getRange(fam.rowIndex, 12).setValue(payload.donationEnabled ? 'TRUE' : 'FALSE');
        }
        famSheet.getRange(fam.rowIndex, 11).setValue(now);

        writeAuditLog(
          fam.familyId,
          quotaAuth.user.username,
          'app_owner',
          'appOwnerUpdateFamilyQuota',
          fam.familyId,
          'OK',
          'maxGenerations=' +
            payload.maxGenerations +
            ', aktif=' +
            payload.aktif +
            ', donationEnabled=' +
            payload.donationEnabled
        );
        return jsonResponse({ ok: true });
      });
    }

    // 20. Backup Lengkap Owner Family Tree (hanya owner Family Tree)
    if (action === 'exportFamilyBackup') {
      var famBkAuth = requireFamilySession(payload.sessionToken, payload.familyId, ['owner']);
      if (!famBkAuth.ok) return jsonResponse(famBkAuth);

      var usersMapBk = {};
      readAllUsersRaw().forEach(function (u) {
        usersMapBk[u.userId] = u;
      });
      var allAccessBk = readAllAccessRaw();
      var allDonationsBk = readAllDonationsRaw();
      var allAuditBk = listSanitizedAuditLogs();
      var famBundle = buildFamilyBackupBundle(
        famBkAuth.family,
        usersMapBk,
        allAccessBk,
        allDonationsBk,
        allAuditBk
      );
      var exportedAtFam = new Date().toISOString();

      writeAuditLog(
        famBkAuth.family.familyId,
        famBkAuth.user.username,
        famBkAuth.role,
        'exportFamilyBackup',
        famBkAuth.family.familyId,
        'OK',
        famBundle.members.length + ' anggota, ' + famBundle.pictureFiles.length + ' foto'
      );

      return jsonResponse({
        ok: true,
        exportedAt: exportedAtFam,
        bundle: famBundle,
      });
    }

    if (action === 'getFamilyDonationProof') {
      var famProofAuth = requireFamilySession(payload.sessionToken, payload.familyId, ['owner']);
      if (!famProofAuth.ok) return jsonResponse(famProofAuth);

      var famProofFileId = String(payload.fileId || '').trim();
      if (!isSafeId(famProofFileId, 10, 120)) {
        return jsonResponse({ ok: false, error: 'ID file bukti donasi tidak valid.' });
      }

      var ownedProof = readAllDonationsRaw().some(function (d) {
        return d.familyId === famProofAuth.family.familyId && d.buktiFileId === famProofFileId;
      });
      if (!ownedProof) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Bukti donasi tidak termasuk milik Family Tree ini.',
        });
      }

      var donFolderFam = getOrInitDonationFolder();
      var pfObj;
      try {
        pfObj = DriveApp.getFileById(famProofFileId);
      } catch (eFp) {
        return jsonResponse({ ok: false, code: 'NOT_FOUND', error: 'Bukti donasi tidak ditemukan.' });
      }
      if (pfObj.isTrashed()) {
        return jsonResponse({ ok: false, code: 'NOT_FOUND', error: 'Bukti donasi telah dihapus.' });
      }
      var pfParents = pfObj.getParents();
      var pfInDonation = false;
      while (pfParents.hasNext()) {
        if (pfParents.next().getId() === donFolderFam.getId()) {
          pfInDonation = true;
          break;
        }
      }
      if (!pfInDonation) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'File tidak berada di folder donation.',
        });
      }
      var pfBlob = pfObj.getBlob();
      var pfMime = String(pfBlob.getContentType() || '').toLowerCase().trim();
      if (!MIME_TO_EXT[pfMime]) {
        return jsonResponse({ ok: false, code: 'FORBIDDEN', error: 'Tipe file bukti donasi tidak diizinkan.' });
      }
      return jsonResponse({
        ok: true,
        mimeType: pfMime,
        base64: Utilities.base64Encode(pfBlob.getBytes()),
      });
    }

    // 21. Backup App Owner (Data Utama App Owner + Pilihan Family Tree atau Semua Family Tree)
    if (action === 'appOwnerGetFamilyPhoto') {
      var ownerPicAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!ownerPicAuth.ok) return jsonResponse(ownerPicAuth);
      if (!ownerPicAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat mengakses foto untuk backup global.',
        });
      }

      var picFileId = String(payload.fileId || '').trim();
      if (!isSafeId(picFileId, 10, 120)) {
        return jsonResponse({ ok: false, error: 'ID file foto tidak valid.' });
      }
      var targetFamPic = findFamilyById(payload.familyId);
      if (!targetFamPic || !targetFamPic.pictureFolderId) {
        return jsonResponse({ ok: false, code: 'NOT_FOUND', error: 'Family Tree tidak ditemukan.' });
      }

      var picFile;
      try {
        picFile = DriveApp.getFileById(picFileId);
      } catch (eOp) {
        return jsonResponse({ ok: false, code: 'NOT_FOUND', error: 'Foto tidak ditemukan.' });
      }
      if (picFile.isTrashed()) {
        return jsonResponse({ ok: false, code: 'NOT_FOUND', error: 'Foto telah dihapus.' });
      }
      var picParents = picFile.getParents();
      var belongsToPicFolder = false;
      while (picParents.hasNext()) {
        if (picParents.next().getId() === targetFamPic.pictureFolderId) {
          belongsToPicFolder = true;
          break;
        }
      }
      if (!belongsToPicFolder) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Foto tidak termasuk dalam folder Picture Family Tree tersebut.',
        });
      }
      var picBlob = picFile.getBlob();
      var picMime = String(picBlob.getContentType() || '').toLowerCase().trim();
      if (!MIME_TO_EXT[picMime]) {
        return jsonResponse({ ok: false, code: 'FORBIDDEN', error: 'Tipe file gambar tidak diizinkan.' });
      }
      return jsonResponse({
        ok: true,
        mimeType: picMime,
        base64: Utilities.base64Encode(picBlob.getBytes()),
      });
    }

    if (action === 'appOwnerExportBackup') {
      var ownerBkAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!ownerBkAuth.ok) return jsonResponse(ownerBkAuth);
      if (!ownerBkAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat membuat backup aplikasi.',
        });
      }

      var includeCoreData = Boolean(payload.includeCoreData);
      var selectionMode = String(payload.familySelectionMode || 'all').trim();
      if (['all', 'selected', 'none'].indexOf(selectionMode) === -1) {
        return jsonResponse({ ok: false, error: 'Mode pemilihan Family Tree tidak valid.' });
      }

      var selectedIdsMap = {};
      if (Array.isArray(payload.familyIds)) {
        payload.familyIds.forEach(function (id) {
          var cleanId = String(id || '').trim();
          if (cleanId) selectedIdsMap[cleanId] = true;
        });
      }

      var allUsersOwner = readAllUsersRaw();
      var usersByIdOwner = {};
      allUsersOwner.forEach(function (u) {
        usersByIdOwner[u.userId] = u;
      });
      var allFamiliesOwner = readAllFamiliesRaw();
      var allAccessOwner = readAllAccessRaw();
      var allDonationsOwner = readAllDonationsRaw();

      var targetFamilies = [];
      if (selectionMode === 'all') {
        targetFamilies = allFamiliesOwner;
      } else if (selectionMode === 'selected') {
        targetFamilies = allFamiliesOwner.filter(function (f) {
          return Boolean(selectedIdsMap[f.familyId]);
        });
      }

      if (!includeCoreData && targetFamilies.length === 0) {
        return jsonResponse({
          ok: false,
          error: 'Pilih minimal Data Utama App Owner atau minimal satu Family Tree untuk di-backup.',
        });
      }

      var coreData = null;
      if (includeCoreData) {
        var sanitizedUsers = allUsersOwner.map(function (u) {
          return {
            userId: u.userId,
            username: u.username,
            nama: u.nama,
            email: u.email || '',
            isAppOwner: u.isAppOwner,
            aktif: u.aktif,
            createdAt: u.createdAt,
            updatedAt: u.updatedAt,
          };
        });
        var sanitizedFamilies = allFamiliesOwner.map(function (f) {
          return {
            familyId: f.familyId,
            familyName: f.familyName,
            ownerUserId: f.ownerUserId,
            logoFotoRef: f.logoFotoRef || '',
            maxGenerations: f.maxGenerations,
            aktif: f.aktif,
            donationEnabled: f.donationEnabled,
            createdAt: f.createdAt,
            updatedAt: f.updatedAt,
          };
        });

        var qrisBackup = null;
        var qrisIdProp = String(
          PropertiesService.getScriptProperties().getProperty(PROP_QRIS_FILE_ID) || ''
        ).trim();
        if (qrisIdProp) {
          try {
            var qrisDriveFile = DriveApp.getFileById(qrisIdProp);
            if (!qrisDriveFile.isTrashed()) {
              var qrisDriveBlob = qrisDriveFile.getBlob();
              var qrisDriveMime = String(qrisDriveBlob.getContentType() || '').toLowerCase().trim();
              if (MIME_TO_EXT[qrisDriveMime]) {
                qrisBackup = {
                  fileName: qrisDriveFile.getName(),
                  mimeType: qrisDriveMime,
                  base64: Utilities.base64Encode(qrisDriveBlob.getBytes()),
                };
              }
            }
          } catch (eQrisBk) {
            qrisBackup = null;
          }
        }

        coreData = {
          appSettings: getAppConfig(),
          users: sanitizedUsers,
          families: sanitizedFamilies,
          familyAccess: allAccessOwner.map(function (a) {
            return {
              accessId: a.accessId,
              familyId: a.familyId,
              userId: a.userId,
              role: a.role,
              aktif: a.aktif,
              createdAt: a.createdAt,
              updatedAt: a.updatedAt,
            };
          }),
          donations: allDonationsOwner.map(function (d) {
            return {
              donationId: d.donationId,
              familyId: d.familyId,
              familyName: d.familyName,
              ownerUsername: d.ownerUsername,
              jumlahDonasi: d.jumlahDonasi,
              waktu: d.waktu,
              buktiFileId: d.buktiFileId,
              buktiFileName: d.buktiFileName,
              status: d.status,
              catatan: d.catatan,
            };
          }),
          supportMessages: readAllSupportRaw().map(function (s) {
            return {
              ticketId: s.ticketId,
              waktu: s.waktu,
              familyId: s.familyId,
              familyName: s.familyName,
              username: s.username,
              pengirimNama: s.pengirimNama,
              kontakPengirim: s.kontakPengirim,
              kategori: s.kategori,
              subjek: s.subjek,
              pesan: s.pesan,
              status: s.status,
            };
          }),
          auditLogs: listSanitizedAuditLogs(),
          qris: qrisBackup,
        };
      }

      var allAuditOwner = listSanitizedAuditLogs();
      var familyBundles = targetFamilies.map(function (fam) {
        return buildFamilyBackupBundle(
          fam,
          usersByIdOwner,
          allAccessOwner,
          allDonationsOwner,
          allAuditOwner
        );
      });

      var exportedAtOwner = new Date().toISOString();
      writeAuditLog(
        '-',
        ownerBkAuth.user.username,
        'app_owner',
        'appOwnerExportBackup',
        selectionMode,
        'OK',
        'core=' + includeCoreData + ', families=' + familyBundles.length
      );

      return jsonResponse({
        ok: true,
        exportedAt: exportedAtOwner,
        coreData: coreData,
        familyBundles: familyBundles,
      });
    }

    // 22. Restore Backup untuk Owner Family Tree (hanya Family Tree milik Owner tersebut)
    if (action === 'restoreFamilyBackup') {
      var famRstAuth = requireFamilySession(payload.sessionToken, payload.familyId, ['owner']);
      if (!famRstAuth.ok) return jsonResponse(famRstAuth);

      var sourceFamId = String(payload.sourceFamilyId || '').trim();
      if (sourceFamId && sourceFamId !== famRstAuth.family.familyId) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error:
            'Arsip backup berasal dari Family Tree "' +
            sourceFamId +
            '" dan tidak boleh dipulihkan ke "' +
            famRstAuth.family.familyId +
            '".',
        });
      }

      var rstMembers = Array.isArray(payload.members) ? payload.members : [];
      if (rstMembers.length > MAX_MEMBERS_PER_BATCH) {
        return jsonResponse({
          ok: false,
          error: 'Jumlah anggota melebihi batas maksimal ' + MAX_MEMBERS_PER_BATCH + '.',
        });
      }
      if (famRstAuth.family.maxGenerations > 0) {
        var rstDepth = computeMaxGenerationDepth(rstMembers);
        if (rstDepth > famRstAuth.family.maxGenerations) {
          return jsonResponse({
            ok: false,
            code: 'GENERATION_LIMIT_EXCEEDED',
            error:
              'Data backup memiliki ' +
              rstDepth +
              ' generasi, melebihi batas maksimal ' +
              famRstAuth.family.maxGenerations +
              ' generasi.',
          });
        }
      }

      return withScriptLock(function () {
        var now = new Date().toISOString();
        var nextFamName = sanitizeSingleLine(payload.familyName, 100);
        if (nextFamName && nextFamName.length >= 2) {
          var famSheet = getFamiliesSheet();
          famSheet.getRange(famRstAuth.family.rowIndex, 2).setValue(sanitizeCellValue(nextFamName));
          famSheet.getRange(famRstAuth.family.rowIndex, 11).setValue(now);
        }

        var count = overwriteFamilyAnggotaSheet(famRstAuth.family, rstMembers);
        var restoredAccessCount = 0;
        if (payload.restoreAccessGroup === true && Array.isArray(payload.accessGroup)) {
          var protectedIds = {};
          protectedIds[famRstAuth.user.userId] = true;
          if (famRstAuth.family.ownerUserId) {
            protectedIds[famRstAuth.family.ownerUserId] = true;
          }
          restoredAccessCount = upsertAccessRowsForFamily(
            famRstAuth.family.familyId,
            payload.accessGroup,
            protectedIds
          );
        }

        writeAuditLog(
          famRstAuth.family.familyId,
          famRstAuth.user.username,
          famRstAuth.role,
          'restoreFamilyBackup',
          famRstAuth.family.familyId,
          'OK',
          count + ' anggota, ' + restoredAccessCount + ' akses'
        );

        return jsonResponse({
          ok: true,
          familyId: famRstAuth.family.familyId,
          familyName: nextFamName && nextFamName.length >= 2 ? nextFamName : famRstAuth.family.familyName,
          count: count,
          restoredAccessCount: restoredAccessCount,
          updatedAt: now,
          families: getUserAccessibleFamilies(famRstAuth.user.userId),
        });
      });
    }

    // 23. Restore Backup untuk App Owner (Data Utama + Family Tree pilihan/semua + Media)
    if (action === 'appOwnerRestoreCoreBackup') {
      var coreRstAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!coreRstAuth.ok) return jsonResponse(coreRstAuth);
      if (!coreRstAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat melakukan restore data utama aplikasi.',
        });
      }

      var core = payload.coreData;
      if (!core || typeof core !== 'object') {
        return jsonResponse({ ok: false, error: 'Payload coreData wajib disertakan.' });
      }

      return withScriptLock(function () {
        var props = PropertiesService.getScriptProperties();
        var now = new Date().toISOString();
        var stats = {
          settingsRestored: false,
          usersUpserted: 0,
          familiesUpserted: 0,
          accessUpserted: 0,
          donationsUpserted: 0,
          supportUpserted: 0,
        };

        if (core.appSettings && typeof core.appSettings === 'object') {
          var s = core.appSettings;
          if (s.defaultMaxGenerations !== undefined) {
            props.setProperty(
              PROP_DEFAULT_MAX_GEN,
              String(Math.max(0, parseInt(String(s.defaultMaxGenerations), 10) || 0))
            );
          }
          if (typeof s.allowPublicSignup === 'boolean') {
            props.setProperty(PROP_ALLOW_SIGNUP, s.allowPublicSignup ? 'TRUE' : 'FALSE');
          }
          if (typeof s.chatLinkUrl === 'string') {
            var lnk = s.chatLinkUrl.trim();
            if (lnk === '') {
              props.deleteProperty(PROP_CHAT_LINK_URL);
            } else if (/^https:\\/\\/(chat\\.google\\.com|mail\\.google\\.com)\\/[^\\s]*$/i.test(lnk)) {
              props.setProperty(PROP_CHAT_LINK_URL, lnk);
            }
          }
          if (typeof s.supportNotifyEmail === 'string') {
            var eml = s.supportNotifyEmail.trim();
            if (eml === '') {
              props.deleteProperty(PROP_SUPPORT_EMAIL);
            } else if (!/[\\r\\n]/.test(eml) && /^[^\\s@<>]+@[^\\s@<>]+\\.[^\\s@<>]{2,}$/.test(eml)) {
              props.setProperty(PROP_SUPPORT_EMAIL, eml);
            }
          }
          if (typeof s.dataFolderId === 'string' && isSafeId(s.dataFolderId.trim(), 10, 120)) {
            try {
              var candFolder = DriveApp.getFolderById(s.dataFolderId.trim());
              if (!candFolder.isTrashed()) {
                props.setProperty(PROP_DATA_FOLDER_ID, candFolder.getId());
              }
            } catch (eFol) {
              // Pertahankan DATA_FOLDER_ID yang sedang aktif bila folder backup tidak dapat diakses
            }
          }
          stats.settingsRestored = true;
        }

        if (Array.isArray(core.users) && core.users.length > 0) {
          var usersSheet = getUsersSheet();
          var existingUsers = readAllUsersRaw();
          var uById = {};
          var uByUsername = {};
          existingUsers.forEach(function (u) {
            uById[u.userId] = u;
            uByUsername[u.username] = u;
          });
          var pepper = getOrInitPepper();

          core.users.forEach(function (uRec) {
            if (!uRec) return;
            var cleanUname = normalizeUsername(uRec.username);
            if (validateUsernameInput(cleanUname)) return;
            var cleanNama = sanitizeSingleLine(uRec.nama, 100) || cleanUname;
            var cleanEmail = isValidEmailAddress(uRec.email) ? normalizeEmail(uRec.email) : '';
            var existing =
              (uRec.userId && uById[String(uRec.userId).trim()]) || uByUsername[cleanUname];

            var isSelf = existing && existing.userId === coreRstAuth.user.userId;
            var safeAktif = isSelf ? true : uRec.aktif === undefined ? true : Boolean(uRec.aktif);
            var safeAppOwner = isSelf ? true : Boolean(uRec.isAppOwner);

            if (existing) {
              usersSheet.getRange(existing.rowIndex, 3).setValue(sanitizeCellValue(cleanNama));
              usersSheet.getRange(existing.rowIndex, 4).setValue(safeAppOwner ? 'TRUE' : 'FALSE');
              usersSheet.getRange(existing.rowIndex, 5).setValue(safeAktif ? 'TRUE' : 'FALSE');
              usersSheet.getRange(existing.rowIndex, 9).setValue(now);
              if (cleanEmail) {
                usersSheet.getRange(existing.rowIndex, 10).setValue(sanitizeCellValue(cleanEmail));
              }
              stats.usersUpserted++;
            } else {
              var newUid =
                uRec.userId && isSafeId(uRec.userId, 2, 40) && !uById[String(uRec.userId).trim()]
                  ? String(uRec.userId).trim()
                  : nextPrefixedId(existingUsers, 'userId', 'u-');
              var tempSalt = Utilities.getUuid();
              var lockedHash = derivePasswordHash(generateSessionToken(), tempSalt, pepper, HASH_ITERATIONS);
              var newUserObj = { userId: newUid, username: cleanUname, nama: cleanNama, email: cleanEmail, aktif: safeAktif };
              existingUsers.push(newUserObj);
              uById[newUid] = newUserObj;
              uByUsername[cleanUname] = newUserObj;
              usersSheet.appendRow([
                newUid,
                sanitizeCellValue(cleanUname),
                sanitizeCellValue(cleanNama),
                safeAppOwner ? 'TRUE' : 'FALSE',
                safeAktif ? 'TRUE' : 'FALSE',
                tempSalt,
                lockedHash,
                uRec.createdAt ? String(uRec.createdAt) : now,
                now,
                sanitizeCellValue(cleanEmail),
              ]);
              stats.usersUpserted++;
            }
          });
        }

        if (Array.isArray(core.families) && core.families.length > 0) {
          var famSheet = getFamiliesSheet();
          core.families.forEach(function (fRec) {
            if (!fRec || !fRec.familyId) return;
            var existingFam = findFamilyById(fRec.familyId);
            if (existingFam) {
              var fName = sanitizeSingleLine(fRec.familyName, 100);
              if (fName) {
                famSheet.getRange(existingFam.rowIndex, 2).setValue(sanitizeCellValue(fName));
              }
              if (fRec.maxGenerations !== undefined) {
                famSheet
                  .getRange(existingFam.rowIndex, 8)
                  .setValue(Math.max(0, parseInt(String(fRec.maxGenerations), 10) || 0));
              }
              if (typeof fRec.aktif === 'boolean') {
                famSheet.getRange(existingFam.rowIndex, 9).setValue(fRec.aktif ? 'TRUE' : 'FALSE');
              }
              if (typeof fRec.donationEnabled === 'boolean') {
                famSheet
                  .getRange(existingFam.rowIndex, 12)
                  .setValue(fRec.donationEnabled ? 'TRUE' : 'FALSE');
              }
              famSheet.getRange(existingFam.rowIndex, 11).setValue(now);
              stats.familiesUpserted++;
            } else if (ensureFamilyStorageForRestore(fRec, coreRstAuth.user.userId)) {
              stats.familiesUpserted++;
            }
          });
        }

        if (Array.isArray(core.familyAccess) && core.familyAccess.length > 0) {
          var accByFam = {};
          core.familyAccess.forEach(function (a) {
            if (!a || !a.familyId) return;
            if (!accByFam[a.familyId]) accByFam[a.familyId] = [];
            accByFam[a.familyId].push(a);
          });
          Object.keys(accByFam).forEach(function (fid) {
            var prot = {};
            var famObj = findFamilyById(fid);
            if (famObj && famObj.ownerUserId) prot[famObj.ownerUserId] = true;
            stats.accessUpserted += upsertAccessRowsForFamily(fid, accByFam[fid], prot);
          });
        }

        if (Array.isArray(core.donations) && core.donations.length > 0) {
          var donSheet = getDonationsSheet();
          var existingDons = readAllDonationsRaw();
          var donById = {};
          existingDons.forEach(function (d) {
            donById[d.donationId] = d;
          });
          core.donations.forEach(function (d) {
            if (!d || !d.donationId || !d.familyId) return;
            var dId = String(d.donationId).trim();
            var dSt = ['tercatat', 'terverifikasi', 'ditolak'].indexOf(d.status) >= 0 ? d.status : 'tercatat';
            var dAmt = Math.max(0, Math.round(Number(d.jumlahDonasi) || 0));
            if (donById[dId]) {
              donSheet.getRange(donById[dId].rowIndex, 5).setValue(dAmt);
              donSheet.getRange(donById[dId].rowIndex, 9).setValue(dSt);
              donSheet.getRange(donById[dId].rowIndex, 10).setValue(sanitizeCellValue(d.catatan || ''));
              stats.donationsUpserted++;
            } else {
              donSheet.appendRow([
                sanitizeCellValue(dId),
                sanitizeCellValue(d.familyId),
                sanitizeCellValue(d.familyName || ''),
                sanitizeCellValue(d.ownerUsername || ''),
                dAmt,
                sanitizeCellValue(d.waktu || ''),
                sanitizeCellValue(d.buktiFileId || ''),
                sanitizeCellValue(d.buktiFileName || ''),
                dSt,
                sanitizeCellValue(d.catatan || ''),
              ]);
              stats.donationsUpserted++;
            }
          });
        }

        if (Array.isArray(core.supportMessages) && core.supportMessages.length > 0) {
          var supSheet = getSupportSheet();
          var existingSups = readAllSupportRaw();
          var supById = {};
          existingSups.forEach(function (s) {
            supById[s.ticketId] = s;
          });
          core.supportMessages.forEach(function (s) {
            if (!s || !s.ticketId) return;
            var tId = String(s.ticketId).trim();
            var sSt = ['baru', 'diproses', 'selesai'].indexOf(s.status) >= 0 ? s.status : 'baru';
            if (supById[tId]) {
              supSheet.getRange(supById[tId].rowIndex, 11).setValue(sSt);
              stats.supportUpserted++;
            } else {
              supSheet.appendRow([
                sanitizeCellValue(tId),
                sanitizeCellValue(s.waktu || ''),
                sanitizeCellValue(s.familyId || '-'),
                sanitizeCellValue(s.familyName || '-'),
                sanitizeCellValue(s.username || '-'),
                sanitizeCellValue(s.pengirimNama || '-'),
                sanitizeCellValue(s.kontakPengirim || '-'),
                sanitizeCellValue(s.kategori || 'Pertanyaan Umum'),
                sanitizeCellValue(s.subjek || '-'),
                sanitizeCellValue(s.pesan || ''),
                sSt,
              ]);
              stats.supportUpserted++;
            }
          });
        }

        writeAuditLog(
          '-',
          coreRstAuth.user.username,
          'app_owner',
          'appOwnerRestoreCoreBackup',
          '-',
          'OK',
          JSON.stringify(stats)
        );
        return jsonResponse({
          ok: true,
          stats: stats,
          settings: getAppConfig(),
          families: getUserAccessibleFamilies(coreRstAuth.user.userId),
        });
      });
    }

    if (action === 'appOwnerRestoreDonationProof') {
      var dpAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!dpAuth.ok) return jsonResponse(dpAuth);
      if (!dpAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat memulihkan bukti donasi.',
        });
      }

      var dpMime = String(payload.mimeType || '').toLowerCase().trim();
      var dpExt = MIME_TO_EXT[dpMime];
      if (!dpExt) {
        return jsonResponse({ ok: false, error: 'Format bukti donasi harus JPG, PNG, atau WebP.' });
      }
      var dpBytes;
      try {
        dpBytes = Utilities.base64Decode(String(payload.base64Data || ''));
      } catch (eDpDec) {
        return jsonResponse({ ok: false, error: 'Data base64 bukti donasi tidak valid.' });
      }
      if (dpBytes.length > MAX_PHOTO_BYTES || !hasValidImageMagicBytes(dpBytes, dpMime)) {
        return jsonResponse({ ok: false, error: 'File bukti donasi tidak valid atau melebihi 1.5 MB.' });
      }

      var dpFileName = sanitizeFolderPart(payload.fileName || 'proof.' + dpExt);
      var dpDonationId = String(payload.donationId || '').trim();

      return withScriptLock(function () {
        var donationFolder = getOrInitDonationFolder();
        var created = donationFolder.createFile(Utilities.newBlob(dpBytes, dpMime, dpFileName));
        var donations = readAllDonationsRaw();
        var donSheet = getDonationsSheet();
        for (var i = 0; i < donations.length; i++) {
          var d = donations[i];
          if ((dpDonationId && d.donationId === dpDonationId) || d.buktiFileName === dpFileName) {
            donSheet.getRange(d.rowIndex, 7).setValue(created.getId());
            donSheet.getRange(d.rowIndex, 8).setValue(sanitizeCellValue(dpFileName));
          }
        }
        return jsonResponse({ ok: true, fileId: created.getId(), fileName: dpFileName });
      });
    }

    if (action === 'appOwnerRestoreFamilyBackup') {
      var aoFamAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!aoFamAuth.ok) return jsonResponse(aoFamAuth);
      if (!aoFamAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat melakukan restore Family Tree dari panel App Owner.',
        });
      }

      var famRec = payload.family;
      if (!famRec || !isSafeId(famRec.familyId, 2, 40)) {
        return jsonResponse({ ok: false, error: 'Metadata Family Tree tidak valid.' });
      }
      var aoMembers = Array.isArray(payload.members) ? payload.members : [];
      if (aoMembers.length > MAX_MEMBERS_PER_BATCH) {
        return jsonResponse({
          ok: false,
          error: 'Jumlah anggota melebihi batas maksimal ' + MAX_MEMBERS_PER_BATCH + '.',
        });
      }

      return withScriptLock(function () {
        var famObj = ensureFamilyStorageForRestore(famRec, aoFamAuth.user.userId);
        if (!famObj) {
          return jsonResponse({ ok: false, error: 'Gagal menyiapkan folder & spreadsheet Family Tree.' });
        }

        var now = new Date().toISOString();
        var famSheet = getFamiliesSheet();
        var fName = sanitizeSingleLine(famRec.familyName, 100);
        if (fName) famSheet.getRange(famObj.rowIndex, 2).setValue(sanitizeCellValue(fName));
        if (famRec.maxGenerations !== undefined) {
          famSheet
            .getRange(famObj.rowIndex, 8)
            .setValue(Math.max(0, parseInt(String(famRec.maxGenerations), 10) || 0));
        }
        if (typeof famRec.aktif === 'boolean') {
          famSheet.getRange(famObj.rowIndex, 9).setValue(famRec.aktif ? 'TRUE' : 'FALSE');
        }
        if (typeof famRec.donationEnabled === 'boolean') {
          famSheet
            .getRange(famObj.rowIndex, 12)
            .setValue(famRec.donationEnabled ? 'TRUE' : 'FALSE');
        }
        famSheet.getRange(famObj.rowIndex, 11).setValue(now);

        var count = overwriteFamilyAnggotaSheet(famObj, aoMembers);
        var accCount = 0;
        if (payload.restoreAccessGroup !== false && Array.isArray(payload.accessGroup)) {
          var protIds = {};
          if (famObj.ownerUserId) protIds[famObj.ownerUserId] = true;
          accCount = upsertAccessRowsForFamily(famObj.familyId, payload.accessGroup, protIds);
        }

        writeAuditLog(
          famObj.familyId,
          aoFamAuth.user.username,
          'app_owner',
          'appOwnerRestoreFamilyBackup',
          famObj.familyId,
          'OK',
          count + ' anggota, ' + accCount + ' akses'
        );

        return jsonResponse({
          ok: true,
          familyId: famObj.familyId,
          count: count,
          restoredAccessCount: accCount,
        });
      });
    }

    if (action === 'appOwnerRestoreFamilyPhoto') {
      var aoPicRstAuth = requireAuthenticatedUser(payload.sessionToken);
      if (!aoPicRstAuth.ok) return jsonResponse(aoPicRstAuth);
      if (!aoPicRstAuth.user.isAppOwner) {
        return jsonResponse({
          ok: false,
          code: 'FORBIDDEN',
          error: 'Hanya App Owner yang dapat memulihkan foto Family Tree.',
        });
      }

      var targetFam = findFamilyById(payload.familyId);
      if (!targetFam || !targetFam.pictureFolderId) {
        return jsonResponse({ ok: false, code: 'NOT_FOUND', error: 'Family Tree tidak ditemukan.' });
      }
      var tType = payload.targetType === 'family' ? 'family' : 'member';

      return withScriptLock(function () {
        var res = savePictureFileInternal(
          targetFam,
          tType,
          payload.targetId,
          payload.mimeType,
          payload.base64Data
        );
        if (!res.ok) return jsonResponse(res);
        return jsonResponse({
          ok: true,
          fileId: res.fileId,
          fileName: res.fileName,
          fotoRef: res.fotoRef,
        });
      });
    }

    return jsonResponse({ ok: false, error: 'Aksi tidak dikenali: ' + action });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: String(err && err.message ? err.message : err),
    });
  }
}

/**
 * Menu kustom di Spreadsheet Induk (_RBAC_Master)
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Family Tree RBAC')
    .addItem('Inisialisasi Master & Folder Drive', 'menuInitMaster')
    .addItem('Cek Status Keamanan & Folder', 'menuSecurityStatus')
    .addToUi();
}

function menuInitMaster() {
  getUsersSheet();
  getFamiliesSheet();
  getAccessSheet();
  getAuditSheet();
  getOrInitPepper();
  var folder = getOrInitDataFolder();
  SpreadsheetApp.getUi().alert(
    'Master RBAC siap digunakan.\\nFolder penyimpanan Google Drive: ' +
      folder.getName() +
      ' (ID: ' +
      folder.getId() +
      ')'
  );
}

function menuSecurityStatus() {
  var cfg = getAppConfig();
  var users = readAllUsersRaw();
  var families = readAllFamiliesRaw();
  SpreadsheetApp.getUi().alert(
    'Status Family Tree Multi-Tenant RBAC:\\n' +
      '- DATA_FOLDER_ID: ' +
      (cfg.dataFolderId || 'Belum disetel (akan dibuat otomatis)') +
      '\\n- Default Batas Generasi: ' +
      (cfg.defaultMaxGenerations === 0 ? 'Tanpa Batas' : cfg.defaultMaxGenerations + ' generasi') +
      '\\n- Pendaftaran Publik: ' +
      (cfg.allowPublicSignup ? 'Aktif' : 'Ditutup') +
      '\\n- Total Akun: ' +
      users.length +
      '\\n- Total Family Tree: ' +
      families.length
  );
}
`,ng=t1,l1=(()=>{const r=new Uint32Array(256);for(let d=0;d<256;d+=1){let c=d;for(let u=0;u<8;u+=1)c=c&1?3988292384^c>>>1:c>>>1;r[d]=c>>>0}return r})();function Tg(r){let d=4294967295;for(let c=0;c<r.length;c+=1)d=l1[(d^r[c])&255]^d>>>8;return(d^4294967295)>>>0}function Rg(r){const d=String(r||"").replace(/\\/g,"/").split("/").map(c=>c.trim()).filter(c=>c!==""&&c!=="."&&c!=="..");if(d.length===0)throw new Error(`Path arsip ZIP tidak valid: "${r}"`);return d.join("/")}function Is(r){const d=String(r||"").replace(/\s+/g,""),c=atob(d),u=new Uint8Array(c.length);for(let m=0;m<c.length;m+=1)u[m]=c.charCodeAt(m);return u}function i1(r){const d=Math.max(1980,Math.min(2107,r.getFullYear())),c=r.getMonth()+1,u=r.getDate(),m=r.getHours(),y=r.getMinutes(),p=Math.floor(r.getSeconds()/2),b=m<<11|y<<5|p,I=d-1980<<9|c<<5|u;return{dosTime:b,dosDate:I}}async function s1(r){if(typeof CompressionStream>"u"||r.length<128)return null;try{const d=new CompressionStream("deflate-raw"),c=d.writable.getWriter(),u=new Uint8Array(r.byteLength);u.set(r),c.write(u),c.close();const m=await new Response(d.readable).arrayBuffer(),y=new Uint8Array(m);return y.length<r.length?y:null}catch{return null}}function r1(r){return!/\.(jpg|jpeg|png|webp|gif|zip|gz)$/i.test(r)}async function u1(r){const d=new TextEncoder,c=new Set,u=[];let m=0;for(const g of r){const T=Rg(g.path);if(c.has(T))throw new Error(`Duplikat path dalam arsip ZIP: "${T}"`);c.add(T);const J=typeof g.data=="string"?d.encode(g.data):g.data,Q=Tg(J);let q=J,D=0;if(r1(T)){const X=await s1(J);X&&(q=X,D=8)}const le=d.encode(T),{dosTime:Z,dosDate:ie}=i1(g.modifiedAt??new Date);u.push({nameBytes:le,payloadBytes:q,method:D,crc32:Q,uncompressedSize:J.length,compressedSize:q.length,dosTime:Z,dosDate:ie,localOffset:m}),m+=30+le.length+q.length}const y=m;let p=0;for(const g of u)p+=46+g.nameBytes.length;const b=y+p+22,I=new Uint8Array(b),w=new DataView(I.buffer);for(const g of u){const T=g.localOffset;w.setUint32(T,67324752,!0),w.setUint16(T+4,20,!0),w.setUint16(T+6,2048,!0),w.setUint16(T+8,g.method,!0),w.setUint16(T+10,g.dosTime,!0),w.setUint16(T+12,g.dosDate,!0),w.setUint32(T+14,g.crc32,!0),w.setUint32(T+18,g.compressedSize,!0),w.setUint32(T+22,g.uncompressedSize,!0),w.setUint16(T+26,g.nameBytes.length,!0),w.setUint16(T+28,0,!0),I.set(g.nameBytes,T+30),I.set(g.payloadBytes,T+30+g.nameBytes.length)}let x=y;for(const g of u)w.setUint32(x,33639248,!0),w.setUint16(x+4,20,!0),w.setUint16(x+6,20,!0),w.setUint16(x+8,2048,!0),w.setUint16(x+10,g.method,!0),w.setUint16(x+12,g.dosTime,!0),w.setUint16(x+14,g.dosDate,!0),w.setUint32(x+16,g.crc32,!0),w.setUint32(x+20,g.compressedSize,!0),w.setUint32(x+24,g.uncompressedSize,!0),w.setUint16(x+28,g.nameBytes.length,!0),w.setUint16(x+30,0,!0),w.setUint16(x+32,0,!0),w.setUint16(x+34,0,!0),w.setUint16(x+36,0,!0),w.setUint32(x+38,0,!0),w.setUint32(x+42,g.localOffset,!0),I.set(g.nameBytes,x+46),x+=46+g.nameBytes.length;return w.setUint32(x,101010256,!0),w.setUint16(x+4,0,!0),w.setUint16(x+6,0,!0),w.setUint16(x+8,u.length,!0),w.setUint16(x+10,u.length,!0),w.setUint32(x+12,p,!0),w.setUint32(x+16,y,!0),w.setUint16(x+20,0,!0),I}function bd(r){let c="";for(let u=0;u<r.length;u+=32768){const m=r.subarray(u,u+32768);c+=String.fromCharCode(...m)}return btoa(c)}const o1=25*1024*1024,c1=120*1024*1024;async function d1(r){if(typeof DecompressionStream>"u")throw new Error("Browser tidak mendukung DecompressionStream untuk membaca entri ZIP terkompresi.");const d=new DecompressionStream("deflate-raw"),c=d.writable.getWriter(),u=new Uint8Array(r.byteLength);u.set(r),c.write(u),c.close();const m=await new Response(d.readable).arrayBuffer();return new Uint8Array(m)}function f1(r){const d=Math.max(0,r.length-65557);for(let c=r.length-22;c>=d;c-=1)if(r[c]===80&&r[c+1]===75&&r[c+2]===5&&r[c+3]===6)return c;return-1}async function m1(r){if(r.length<22)throw new Error("File arsip ZIP tidak valid atau terlalu kecil.");const d=new DataView(r.buffer,r.byteOffset,r.byteLength),c=new TextDecoder,u=f1(r);if(u<0)throw new Error("Header End-of-Central-Directory ZIP tidak ditemukan.");const m=d.getUint16(u+10,!0),y=d.getUint32(u+12,!0),p=d.getUint32(u+16,!0);if(p+y>u)throw new Error("Struktur Central Directory ZIP rusak atau tidak valid.");const b=new Map;let I=p,w=0;for(let x=0;x<m;x+=1){if(I+46>u||d.getUint32(I,!0)!==33639248)throw new Error("Header direktori entri ZIP rusak.");const g=d.getUint16(I+10,!0),T=d.getUint32(I+16,!0),J=d.getUint32(I+20,!0),Q=d.getUint32(I+24,!0),q=d.getUint16(I+28,!0),D=d.getUint16(I+30,!0),le=d.getUint16(I+32,!0),Z=d.getUint32(I+42,!0),ie=c.decode(r.subarray(I+46,I+46+q));if(I+=46+q+D+le,ie.endsWith("/"))continue;if(Q>o1)throw new Error(`Ukuran entri "${ie}" melebihi batas aman 25 MB.`);if(w+=Q,w>c1)throw new Error("Total ukuran ekstraksi arsip ZIP melebihi batas aman 120 MB.");if(Z+30>p||d.getUint32(Z,!0)!==67324752)throw new Error(`Local header ZIP tidak valid untuk "${ie}".`);const X=d.getUint16(Z+26,!0),ae=d.getUint16(Z+28,!0),re=Z+30+X+ae;if(re+J>p)throw new Error(`Data terpotong di dalam arsip ZIP untuk "${ie}".`);const se=r.subarray(re,re+J);let Se;if(g===0)Se=new Uint8Array(se);else if(g===8)Se=await d1(se);else throw new Error(`Metode kompresi ZIP (${g}) pada "${ie}" tidak didukung.`);if(Se.length!==Q||Tg(Se)!==T)throw new Error(`Checksum CRC-32 gagal untuk "${ie}" — file ZIP mungkin korup.`);const z=Rg(ie);b.set(z,Se)}return b}async function Eg(r,d){const c=await u1(d),u=new Uint8Array(c.byteLength);u.set(c);const m=new Blob([u],{type:"application/zip"}),y=URL.createObjectURL(m),p=document.createElement("a");return p.href=y,p.download=r.endsWith(".zip")?r:`${r}.zip`,document.body.appendChild(p),p.click(),document.body.removeChild(p),setTimeout(()=>URL.revokeObjectURL(y),1500),{totalBytes:c.length,fileCount:d.length}}function Og(r){const d=r?new Date(r):new Date,c=Number.isNaN(d.getTime())?new Date:d,u=m=>String(m).padStart(2,"0");return`${c.getFullYear()}${u(c.getMonth()+1)}${u(c.getDate())}-${u(c.getHours())}${u(c.getMinutes())}`}function Ig(r){return r.replace(/[^a-zA-Z0-9._-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"backup"}function ja(r,d){if(!r.has(d))return r.add(d),d;const c=d.lastIndexOf("."),u=c>0?d.slice(0,c):d,m=c>0?d.slice(c):"";let y=2;for(;r.has(`${u}-${y}${m}`);)y+=1;const p=`${u}-${y}${m}`;return r.add(p),p}function h1(r){const d=r.members.map((c,u)=>Tu(c,u)).filter(c=>!!c);return Tl(d)}function _g(r,d,c,u,m){const y=c?`${c.replace(/\/+$/,"")}/`:"",p=u.family.familyId,b=h1(u),I=u.donations.filter(g=>!g.familyId||g.familyId===p),w=(u.auditLogs??[]).filter(g=>(!g.familyId||g.familyId===p)&&g.role!=="app_owner"),x=new Map;for(const g of u.accessGroup)x.has(g.userId)||x.set(g.userId,{userId:g.userId,username:g.username,nama:g.nama});r.push({path:ja(d,`${y}family.json`),data:JSON.stringify(u.family,null,2),modifiedAt:m},{path:ja(d,`${y}anggota.json`),data:JSON.stringify(b,null,2),modifiedAt:m},{path:ja(d,`${y}anggota.csv`),data:pg(b),modifiedAt:m},{path:ja(d,`${y}family_access.json`),data:JSON.stringify(u.accessGroup,null,2),modifiedAt:m},{path:ja(d,`${y}family_users.json`),data:JSON.stringify(Array.from(x.values()),null,2),modifiedAt:m},{path:ja(d,`${y}donations.json`),data:JSON.stringify(I,null,2),modifiedAt:m},{path:ja(d,`${y}audit_log.json`),data:JSON.stringify(w,null,2),modifiedAt:m})}async function Ms(r,d=3){const c=new Array(r.length);let u=0;async function m(){for(;u<r.length;){const p=u;u+=1,c[p]=await r[p]()}}const y=Array.from({length:Math.min(d,r.length)},()=>m());return await Promise.all(y),c}async function p1(r,d,c,u){var q,D,le;const m=(u==null?void 0:u.includeMedia)??!0;(q=u==null?void 0:u.onProgress)==null||q.call(u,"Mengambil metadata & data silsilah Family Tree...");const{exportedAt:y,bundle:p}=await zk(r,d,c),b=new Date(y),I=[],w=new Set,x=[];let g=0;if(_g(I,w,"",p,b),m){const Z=p.pictureFiles.map(ae=>async()=>{try{const re=await Sg(r,d,c,ae.fileId);I.push({path:ja(w,`Picture/${ae.fileName}`),data:Is(re.base64),modifiedAt:b}),g+=1}catch{x.push(`Picture/${ae.fileName}`)}}),ie=p.donations.filter(ae=>!!ae.buktiFileId&&(!ae.familyId||ae.familyId===p.family.familyId)).map(ae=>async()=>{const re=ae.buktiFileName||`${ae.donationId}.jpg`;try{const se=await Lk(r,d,c,ae.buktiFileId);I.push({path:ja(w,`donation_proofs/${re}`),data:Is(se.base64),modifiedAt:b}),g+=1}catch{x.push(`donation_proofs/${re}`)}}),X=[...Z,...ie];X.length>0&&((D=u==null?void 0:u.onProgress)==null||D.call(u,`Mengunduh ${X.length} file media & bukti donasi...`),await Ms(X,3))}I.unshift({path:ja(w,"manifest.json"),data:JSON.stringify({backupType:"family-owner",exportedAt:y,familyId:p.family.familyId,familyName:p.family.familyName,memberCount:p.members.length,accessGroupCount:p.accessGroup.length,donationCount:p.donations.filter(Z=>!Z.familyId||Z.familyId===p.family.familyId).length,auditLogCount:(p.auditLogs??[]).filter(Z=>(!Z.familyId||Z.familyId===p.family.familyId)&&Z.role!=="app_owner").length,mediaCount:g,failedFiles:x},null,2),modifiedAt:b}),(le=u==null?void 0:u.onProgress)==null||le.call(u,"Membuat file arsip .zip...");const J=`backup-${Ig(`${p.family.familyId}-${p.family.familyName}`)}-${Og(y)}.zip`,Q=await Eg(J,I);return{filename:J,fileCount:Q.fileCount,totalBytes:Q.totalBytes,mediaCount:g,failedFiles:x}}async function g1(r,d,c){var D,le,Z,ie;const u=c.includeMedia??!0;(D=c.onProgress)==null||D.call(c,"Mengambil data App Owner & daftar Family Tree...");const{exportedAt:m,coreData:y,familyBundles:p}=await Bk(r,d,{includeCoreData:c.includeCoreData,familySelectionMode:c.familySelectionMode,familyIds:c.familyIds}),b=new Date(m),I=[],w=new Set,x=[];let g=0;const T=[];y&&(y1(I,w,y,b),(le=y.qris)!=null&&le.base64&&(I.push({path:ja(w,`core/${y.qris.fileName||"qris.png"}`),data:Is(y.qris.base64),modifiedAt:b}),g+=1),u&&y.donations.filter(X=>!!X.buktiFileId).forEach(X=>{const ae=X.buktiFileName||`${X.donationId}.jpg`;T.push(async()=>{try{const re=await Ag(r,d,X.buktiFileId);I.push({path:ja(w,`core/donation_proofs/${ae}`),data:Is(re.base64),modifiedAt:b}),g+=1}catch{x.push(`core/donation_proofs/${ae}`)}})}));for(const X of p){const ae=`families/${Ig(X.family.familyId)}`;_g(I,w,ae,X,b),u&&X.pictureFiles.forEach(re=>{T.push(async()=>{try{const se=await Fk(r,d,X.family.familyId,re.fileId);I.push({path:ja(w,`${ae}/Picture/${re.fileName}`),data:Is(se.base64),modifiedAt:b}),g+=1}catch{x.push(`${ae}/Picture/${re.fileName}`)}})})}T.length>0&&((Z=c.onProgress)==null||Z.call(c,`Mengunduh ${T.length} file media privat & bukti donasi...`),await Ms(T,3)),I.unshift({path:ja(w,"manifest.json"),data:JSON.stringify({backupType:"app-owner",exportedAt:m,includeCoreData:c.includeCoreData,familySelectionMode:c.familySelectionMode,includedFamilyIds:p.map(X=>X.family.familyId),mediaCount:g,failedFiles:x,securityNote:"Password hashes, salts, PASSWORD_PEPPER, dan GOOGLE_CHAT_WEBHOOK_URL tidak diekspor demi keamanan."},null,2),modifiedAt:b}),(ie=c.onProgress)==null||ie.call(c,"Membuat file arsip .zip...");const Q=`backup-app-owner-${c.familySelectionMode==="all"?"all-families":c.familySelectionMode==="selected"?`${p.length}-families`:"core-only"}-${Og(m)}.zip`,q=await Eg(Q,I);return{filename:Q,fileCount:q.fileCount,totalBytes:q.totalBytes,mediaCount:g,failedFiles:x}}function y1(r,d,c,u){r.push({path:ja(d,"core/app_settings.json"),data:JSON.stringify(c.appSettings,null,2),modifiedAt:u},{path:ja(d,"core/users.json"),data:JSON.stringify(c.users,null,2),modifiedAt:u},{path:ja(d,"core/families.json"),data:JSON.stringify(c.families,null,2),modifiedAt:u},{path:ja(d,"core/family_access.json"),data:JSON.stringify(c.familyAccess,null,2),modifiedAt:u},{path:ja(d,"core/donations.json"),data:JSON.stringify(c.donations,null,2),modifiedAt:u},{path:ja(d,"core/support_inbox.json"),data:JSON.stringify(c.supportMessages,null,2),modifiedAt:u},{path:ja(d,"core/audit_log.json"),data:JSON.stringify(c.auditLogs,null,2),modifiedAt:u})}function vd(r){const d=r.toLowerCase();return d.endsWith(".jpg")||d.endsWith(".jpeg")?"image/jpeg":d.endsWith(".png")?"image/png":d.endsWith(".webp")?"image/webp":null}function kd(r,d){const c=r.get(d);return c?new TextDecoder().decode(c):null}function mt(r,d){const c=kd(r,d);if(c)return JSON.parse(c)}function b1(r,d){const c=kd(r,`${d}anggota.json`);if(c){const m=JSON.parse(c);if(Array.isArray(m)&&m.length===0)return[];try{return hg(m)}catch{if(Array.isArray(m)){const y=m.map((p,b)=>Tu(p,b)).filter(p=>!!p);return Tl(y)}}}const u=kd(r,`${d}anggota.csv`);return u?jd(u):[]}function tg(r,d,c="fam-001"){const u=mt(r,`${d}family.json`),m=r.has(`${d}anggota.json`)||r.has(`${d}anggota.csv`);if(!u&&!m)return null;const y=b1(r,d),p=mt(r,`${d}family_access.json`)??[],b=u??{familyId:c,familyName:"Keluarga Dipulihkan",ownerUserId:"u-001",maxGenerations:3,aktif:!0,donationEnabled:!0},I=[],w=`${d}Picture/`;for(const[x,g]of r.entries()){if(!x.startsWith(w))continue;const T=x.slice(w.length);if(!T||T.includes("/"))continue;const J=vd(T);if(!J)continue;const Q=T.lastIndexOf("."),q=(Q>0?T.slice(0,Q):T).trim();if(!q)continue;const D=q===b.familyId?"family":"member";D==="member"&&q.toLowerCase()==="qris"||I.push({fileName:T,targetType:D,targetId:q,mimeType:J,base64Data:bd(g)})}return{family:b,members:y,accessGroup:p,pictures:I}}async function lg(r){const d=r instanceof Uint8Array?r:new Uint8Array(await r.arrayBuffer()),c=await m1(d),u=mt(c,"manifest.json");let m=null;if(Array.from(c.keys()).some(x=>x.startsWith("core/"))){const x=mt(c,"core/app_settings.json"),g=mt(c,"core/users.json"),T=mt(c,"core/families.json"),J=mt(c,"core/family_access.json"),Q=mt(c,"core/donations.json"),q=mt(c,"core/support_inbox.json");let D=null;const le=[];for(const[Z,ie]of c.entries())if(Z.startsWith("core/qris.")){const X=Z.slice(5),ae=vd(X);ae&&(D={fileName:X,mimeType:ae,base64Data:bd(ie)})}else if(Z.startsWith("core/donation_proofs/")){const X=Z.slice(21),ae=vd(X);ae&&X&&!X.includes("/")&&le.push({fileName:X,mimeType:ae,base64Data:bd(ie)})}m={appSettings:x,users:g,families:T,familyAccess:J,donations:Q,supportMessages:q,qrisFile:D,donationProofFiles:le}}const p=[],b=tg(c,"",(u==null?void 0:u.familyId)||"fam-001");b&&p.push(b);const I=new Set;for(const x of c.keys())if(x.startsWith("families/")){const g=x.slice(9),T=g.indexOf("/");T>0&&I.add(g.slice(0,T))}for(const x of Array.from(I).sort()){const g=tg(c,`families/${x}/`,x);g&&p.push(g)}if(!m&&p.length===0)throw new Error("Arsip ZIP tidak berisi struktur backup Family Tree maupun data App Owner yang dikenali.");return{backupType:(u==null?void 0:u.backupType)==="app-owner"||m?"app-owner":(u==null?void 0:u.backupType)==="family-owner"||p.length>0?"family-owner":"unknown",exportedAt:u==null?void 0:u.exportedAt,coreData:m,families:p}}async function v1(r,d,c,u,m){var w,x;if(u.backupType==="app-owner"||u.coreData)throw new Error("Arsip ini adalah backup App Owner global. Gunakan menu Panel App Owner untuk memulihkan arsip App Owner.");if(u.families.length!==1)throw new Error("Arsip backup Family Tree tidak valid atau tidak berisi tepat satu Family Tree.");const y=u.families[0];if(y.family.familyId&&y.family.familyId!==c)throw new Error(`Arsip ini milik Family Tree "${y.family.familyId}" (${y.family.familyName}), bukan Family Tree aktif "${c}".`);(w=m==null?void 0:m.onProgress)==null||w.call(m,`Memulihkan data anggota (${y.members.length} anggota)...`);const p=await Gk(r,d,c,{sourceFamilyId:y.family.familyId,familyName:y.family.familyName,members:y.members,accessGroup:y.accessGroup,restoreAccessGroup:!!(m!=null&&m.restoreAccessGroup)}),b=[];let I=0;if((m==null?void 0:m.restoreMedia)!==!1&&y.pictures.length>0){(x=m==null?void 0:m.onProgress)==null||x.call(m,`Mengunggah ulang ${y.pictures.length} foto ke folder Picture/...`);const g=y.pictures.map(T=>async()=>{try{await Nd(r,d,c,{targetType:T.targetType,targetId:T.targetId,mimeType:T.mimeType,base64Data:T.base64Data}),I+=1}catch{b.push(`Picture/${T.fileName}`)}});await Ms(g,2)}return{familyId:p.familyId,familyName:p.familyName,count:p.count,restoredAccessCount:p.restoredAccessCount,mediaCount:I,failedFiles:b,updatedAt:p.updatedAt,families:p.families}}async function k1(r,d,c,u){var J,Q,q,D,le;const m=new Set(u.selectedFamilyIds),y=c.families.filter(Z=>m.has(Z.family.familyId));if(!u.restoreCoreData&&y.length===0)throw new Error("Pilih minimal Data Utama App Owner atau satu Family Tree untuk di-restore.");let p,b,I;const w=[];let x=0;if(u.restoreCoreData&&c.coreData){(J=u.onProgress)==null||J.call(u,"Memulihkan Data Utama App Owner (pengguna, pengaturan, donasi, support)...");const Z=await Hk(r,d,{appSettings:c.coreData.appSettings,users:c.coreData.users,families:c.coreData.families,familyAccess:c.coreData.familyAccess,donations:c.coreData.donations,supportMessages:c.coreData.supportMessages});if(p=Z.stats,b=Z.settings,I=Z.families,u.restoreMedia!==!1){if(c.coreData.qrisFile){(Q=u.onProgress)==null||Q.call(u,"Memulihkan gambar QRIS donasi...");try{await xg(r,d,{mimeType:c.coreData.qrisFile.mimeType,base64Data:c.coreData.qrisFile.base64Data}),x+=1}catch{w.push(`core/${c.coreData.qrisFile.fileName}`)}}const ie=c.coreData.donationProofFiles;if(ie.length>0){(q=u.onProgress)==null||q.call(u,`Memulihkan ${ie.length} file bukti donasi...`);const X=new Map;(c.coreData.donations??[]).forEach(re=>{re.buktiFileName&&X.set(re.buktiFileName,re.donationId)});const ae=ie.map(re=>async()=>{try{await Pk(r,d,{donationId:X.get(re.fileName),fileName:re.fileName,mimeType:re.mimeType,base64Data:re.base64Data}),x+=1}catch{w.push(`core/donation_proofs/${re.fileName}`)}});await Ms(ae,2)}}}let g=0,T=0;for(let Z=0;Z<y.length;Z+=1){const ie=y[Z];(D=u.onProgress)==null||D.call(u,`Memulihkan Family Tree ${ie.family.familyId} (${Z+1}/${y.length})...`);const X=await qk(r,d,{family:ie.family,members:ie.members,accessGroup:ie.accessGroup,restoreAccessGroup:u.restoreAccessGroup??!0});if(g+=1,T+=X.count,u.restoreMedia!==!1&&ie.pictures.length>0){(le=u.onProgress)==null||le.call(u,`Mengunggah ulang ${ie.pictures.length} foto untuk ${ie.family.familyId}...`);const ae=ie.pictures.map(re=>async()=>{try{await Vk(r,d,ie.family.familyId,{targetType:re.targetType,targetId:re.targetId,mimeType:re.mimeType,base64Data:re.base64Data}),x+=1}catch{w.push(`families/${ie.family.familyId}/Picture/${re.fileName}`)}});await Ms(ae,2)}}return{coreStats:p,settings:b,families:I,restoredFamilyCount:g,totalMembersRestored:T,mediaCount:x,failedFiles:w}}function ig({scriptUrl:r,sessionToken:d,familyId:c,familyName:u,canManageAdmins:m,isAppOwner:y,defaultNewRole:p="viewer",busyGlobal:b=!1,subtitle:I,onFeedback:w,onError:x,onClosePanel:g}){const T=j.useId(),[J,Q]=j.useState([]),[q,D]=j.useState(!1),[le,Z]=j.useState(null),[ie,X]=j.useState(""),[ae,re]=j.useState(""),[se,Se]=j.useState(""),[z,he]=j.useState(p),[ne,ce]=j.useState(""),[me,Ie]=j.useState(!1),[Ee,O]=j.useState(null),[L,G]=j.useState(""),[te,ue]=j.useState(!1),Y=j.useCallback(async()=>{if(!(!r||!d||!c)){D(!0);try{const _=await Sk(r,d,c);Q(_)}catch(_){x(_,"Gagal memuat daftar grup akses.")}finally{D(!1)}}},[r,d,c,x]);j.useEffect(()=>{he(p),O(null),G(""),Y()},[c,p,Y]);const B=b||le!==null,we=async _=>{if(_.preventDefault(),w(null),ie.trim().length<3){w({type:"error",text:"Username minimal 3 karakter."});return}if(ne){const ee=xi(ne);if(ee){w({type:"error",text:ee});return}}Z("create-user");try{const ee=await xk(r,d,c,{username:ie,nama:ae||void 0,email:se||void 0,role:z,password:ne||void 0});Q(pe=>[...pe,ee]),X(""),re(""),Se(""),he(p),ce(""),w({type:"success",text:`@${ee.username} (${ee.role}) ditambahkan ke grup "${u}" (${c}).`})}catch(ee){x(ee,"Gagal menambahkan pengguna ke grup Family Tree.")}finally{Z(null)}},S=async(_,ee)=>{if(_.role!==ee){Z(`role-${_.accessId}`),w(null);try{const pe=await Jp(r,d,c,{accessId:_.accessId,role:ee});Q(ve=>ve.map(de=>de.accessId===pe.accessId?pe:de)),w({type:"success",text:`Peran @${pe.username} di ${u} diubah menjadi ${pe.role}.`})}catch(pe){x(pe,"Gagal mengubah peran pengguna.")}finally{Z(null)}}},V=async _=>{Z(`aktif-${_.accessId}`),w(null);try{const ee=await Jp(r,d,c,{accessId:_.accessId,aktif:!_.aktif});Q(pe=>pe.map(ve=>ve.accessId===ee.accessId?ee:ve)),w({type:"success",text:`Akses @${ee.username} di ${u} ${ee.aktif?"diaktifkan":"dinonaktifkan"}.`})}catch(ee){x(ee,"Gagal mengubah status akses pengguna.")}finally{Z(null)}},F=async(_,ee)=>{_.preventDefault();const pe=xi(L);if(pe){w({type:"error",text:pe});return}Z(`reset-${ee.userId}`),w(null);try{await Ak(r,d,c,ee.userId,L),O(null),G(""),ue(!1),w({type:"success",text:`Password untuk @${ee.username} berhasil direset.`})}catch(ve){x(ve,"Gagal mereset password pengguna.")}finally{Z(null)}};return l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"rbac-users-header",children:[l.jsxs("div",{children:[l.jsxs("h3",{children:["Grup Akses “",u,"” (",l.jsx("code",{children:c})," · ",J.length,")"]}),l.jsx("p",{className:"field-hint",children:I||"Terisolasi khusus untuk Family Tree ini. Pengguna yang sudah punya akun cukup dimasukkan username-nya saja."})]}),l.jsxs("div",{className:"rbac-user-controls",children:[l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:q||B,onClick:()=>void Y(),children:[l.jsx(Ai,{size:14,className:q?"spin":""})," Muat Ulang"]}),g&&l.jsxs("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:g,title:"Tutup panel grup akses",children:[l.jsx(Nu,{size:14})," Tutup"]})]})]}),l.jsx("div",{className:"rbac-users-list",children:J.map(_=>{const ee=(_.role==="owner"||_.role==="admin")&&!m,pe=!!(_.isOnlyInThisFamily||y);return l.jsxs("div",{className:"rbac-user-row",children:[l.jsxs("div",{className:"rbac-user-main",children:[l.jsxs("div",{className:"rbac-user-identity",children:[l.jsx("strong",{children:_.nama}),l.jsxs("span",{className:"auth-username",children:["@",_.username,_.email?` · ${_.email}`:""]}),!_.aktif&&l.jsx("span",{className:"badge badge-deceased",children:"Nonaktif"})]}),l.jsxs("div",{className:"rbac-user-controls",children:[l.jsxs("select",{"aria-label":`Peran ${_.username}`,value:_.role,disabled:B||ee,onChange:ve=>void S(_,ve.target.value),children:[l.jsx("option",{value:"viewer",children:"Viewer (Baca-saja)"}),l.jsx("option",{value:"editor",children:"Editor (Tambah/Edit)"}),(m||_.role==="admin")&&l.jsx("option",{value:"admin",children:"Admin"}),(m||_.role==="owner")&&l.jsx("option",{value:"owner",children:"Owner"})]}),l.jsx("button",{type:"button",className:`btn btn-sm ${_.aktif?"btn-secondary":"btn-primary"}`,disabled:B||ee,onClick:()=>void V(_),children:_.aktif?"Nonaktifkan":"Aktifkan"}),pe&&l.jsxs("button",{type:"button",className:"btn btn-ghost btn-sm",disabled:B,onClick:()=>{O(Ee===_.userId?null:_.userId),G(""),ue(!1)},children:[l.jsx(wl,{size:13})," Reset Password"]})]})]}),Ee===_.userId&&l.jsxs("form",{className:"rbac-reset-inline",onSubmit:ve=>void F(ve,_),children:[l.jsxs("div",{className:"password-input-wrap",style:{flex:1},children:[l.jsx("input",{type:te?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:L,onChange:ve=>G(ve.target.value),placeholder:`Password baru untuk @${_.username} (min. 8 karakter)`,"aria-label":`Password baru untuk ${_.username}`}),l.jsx("button",{type:"button",className:"password-toggle-btn",onClick:()=>ue(ve=>!ve),"aria-label":te?"Sembunyikan password":"Tampilkan password",children:te?l.jsx(jl,{size:15}):l.jsx(ht,{size:15})})]}),l.jsx("button",{type:"submit",className:"btn btn-primary btn-sm",disabled:B,children:"Simpan"})]})]},_.accessId)})}),l.jsxs("form",{className:"rbac-create-form",onSubmit:_=>void we(_),children:[l.jsxs("h3",{children:[l.jsx(xd,{size:15})," Tambah Pengguna / Admin / Owner ke Grup Ini"]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${T}-new-email`,children:"Email Pemulihan Akun Baru (opsional, untuk Lupa Password)"}),l.jsx("input",{id:`${T}-new-email`,name:"new-user-email",type:"email",autoComplete:"off",value:se,onChange:_=>Se(_.target.value),placeholder:"nama@email.com (kosongkan jika akun sudah ada)"})]}),l.jsxs("div",{className:"form-grid-2",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${T}-new-username`,children:"Username"}),l.jsx("input",{id:`${T}-new-username`,name:"new-username",type:"text",autoComplete:"off",spellCheck:!1,autoCapitalize:"none",autoCorrect:"off",required:!0,minLength:3,value:ie,onChange:_=>X(_.target.value),placeholder:"Mis: pakde_bambang"})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${T}-new-nama`,children:"Nama (kosongkan jika akun sudah ada)"}),l.jsx("input",{id:`${T}-new-nama`,name:"new-fullname",type:"text",autoComplete:"off",value:ae,onChange:_=>re(_.target.value),placeholder:"Wajib untuk akun baru"})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${T}-new-email`,children:"Email Pemulihan Akun Baru (opsional, untuk Lupa Password)"}),l.jsx("input",{id:`${T}-new-email`,name:"new-user-email",type:"email",autoComplete:"off",value:se,onChange:_=>Se(_.target.value),placeholder:"nama@email.com (kosongkan jika akun sudah ada)"})]}),l.jsxs("div",{className:"form-grid-2",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${T}-new-role`,children:"Peran di Family Tree Ini"}),l.jsxs("select",{id:`${T}-new-role`,value:z,onChange:_=>he(_.target.value),children:[l.jsx("option",{value:"viewer",children:"Viewer — Hanya lihat"}),l.jsx("option",{value:"editor",children:"Editor — Tambah & edit anggota"}),m&&l.jsx("option",{value:"admin",children:"Admin — Kelola anggota & grup"}),m&&l.jsx("option",{value:"owner",children:"Owner — Pemilik penuh silsilah"})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${T}-new-password`,children:"Password Awal (kosongkan jika akun sudah ada)"}),l.jsxs("div",{className:"password-input-wrap",children:[l.jsx("input",{id:`${T}-new-password`,name:"create-user-password",type:me?"text":"password",autoComplete:"new-password",minLength:8,value:ne,onChange:_=>ce(_.target.value),placeholder:"Min. 8 karakter untuk akun baru"}),l.jsx("button",{type:"button",className:"password-toggle-btn",onClick:()=>Ie(_=>!_),"aria-label":me?"Sembunyikan password":"Tampilkan password",children:me?l.jsx(jl,{size:15}):l.jsx(ht,{size:15})})]})]})]}),l.jsx("div",{className:"rbac-create-actions",children:l.jsxs("button",{type:"submit",className:"btn btn-primary btn-sm",disabled:B,children:[l.jsx(wu,{size:14})," ",le==="create-user"?"Menyimpan...":"Tambahkan ke Grup"]})})]})]})}function S1({open:r,initialTab:d="apps-script",onClose:c,config:u,members:m,colorScheme:y,authSession:p,activeFamily:b,permissions:I,photoContext:w,allowPublicSignup:x=!0,onColorSchemeChange:g,onUpdateConfig:T,onReplaceMembers:J,onResetSample:Q,onOpenAuth:q,onAuthExpired:D,onLogout:le,onSessionUpdated:Z,onServerPingInfo:ie}){var Za,Ul,Li,Dl;const X=j.useId(),ae=j.useRef(null),re=j.useRef(null),se=j.useRef(null),Se=j.useRef(null),z=j.useRef(null),he=j.useRef(null),[ne,ce]=j.useState(d),[me,Ie]=j.useState((b==null?void 0:b.familyName)||u.familyName),[Ee,O]=j.useState(u.scriptUrl),[L,G]=j.useState(u.csvUrl),[te,ue]=j.useState(!1),[Y,B]=j.useState(null),[we,S]=j.useState(null),[V,F]=j.useState(null),[_,ee]=j.useState(null),[pe,ve]=j.useState(null),[de,xe]=j.useState(!1),[da,Ya]=j.useState(""),[pa,sa]=j.useState("3"),[We,Be]=j.useState(!0),[aa,wa]=j.useState(""),[$e,Xe]=j.useState(""),[Ua,Ne]=j.useState(!1),[La,Ke]=j.useState(""),[ya,gn]=j.useState(null),[Sa,k]=j.useState(null),[W,Ue]=j.useState(!1),[Re,je]=j.useState(""),[ua,$a]=j.useState(""),[ba,K]=j.useState(null),[be,_e]=j.useState(null),[yn,$t]=j.useState([]),[Rn,zs]=j.useState(!1),[Ri,Ru]=j.useState(!0),[Ei,Kt]=j.useState(!0),[fa,bn]=j.useState("all"),[Ia,Oi]=j.useState([]),[Ls,Eu]=j.useState(!0),[un,Fa]=j.useState(null),[Xa,vn]=j.useState(null),[Yt,Xt]=j.useState(!1),[Ii,Fs]=j.useState(!0),[xa,pt]=j.useState(null),[Zn,Bs]=j.useState(!0),[gt,Qt]=j.useState([]),[_i,Rl]=j.useState(!0),[El,Ui]=j.useState(!0),De=(Ee||u.scriptUrl).trim(),Da=!!(u.mode==="google-sheets-script"&&b&&(b.isOwner||b.role==="owner")),ma=!!(Da&&b&&b.donationEnabled!==!1);j.useEffect(()=>{r&&(ce(d==="donation"&&!ma?"apps-script":d),F(null))},[r,d,ma]),j.useEffect(()=>{ne==="donation"&&!ma&&ce("apps-script")},[ne,ma]),j.useEffect(()=>{Ie((b==null?void 0:b.familyName)||u.familyName)},[b==null?void 0:b.familyName,u.familyName]);const Ge=j.useCallback((h,$)=>{h instanceof zn&&h.code==="UNAUTHORIZED"&&D(),F({type:"error",text:h instanceof Error?h.message:$})},[D]),Ln=j.useCallback(async()=>{if(!(!p||!De)){Ue(!0);try{const h=await Wp(De,p.token);if(k(h.hasQris&&h.dataUrl?h.dataUrl:null),b&&(b.isOwner||b.role==="owner")){const $=await _k(De,p.token,b.familyId);$t($)}}catch(h){Ge(h,"Gagal memuat informasi QRIS & donasi.")}finally{Ue(!1)}}},[p,b,De,Ge]),Zt=j.useCallback(async()=>{if(!(!(p!=null&&p.user.isAppOwner)||!De)){xe(!0);try{const[h,$]=await Promise.all([Rk(De,p.token),Wp(De,p.token)]);ee(h),Ya(h.settings.dataFolderId),sa(String(h.settings.defaultMaxGenerations)),Be(h.settings.allowPublicSignup),wa(h.settings.chatLinkUrl||""),Xe(""),Ne(!1),Ke(h.settings.supportNotifyEmail||""),k($.hasQris&&$.dataUrl?$.dataUrl:null)}catch(h){Ge(h,"Gagal memuat panel App Owner.")}finally{xe(!1)}}},[p,De,Ge]);j.useEffect(()=>{r&&ne==="donation"&&p&&Da&&Ln()},[r,ne,p,Da,Ln]),j.useEffect(()=>{r&&ne==="app-owner"&&(p!=null&&p.user.isAppOwner)&&Zt()},[r,ne,p==null?void 0:p.user.isAppOwner,Zt]);const Ou=async h=>{var ge;const $=(ge=h.target.files)==null?void 0:ge[0];if(h.target.value="",!(!$||!(p!=null&&p.user.isAppOwner)||!De)){B("qris-upload"),F(null);try{const fe=await yu($,900,.9),Ye=await xg(De,p.token,{mimeType:fe.mimeType,base64Data:fe.base64Data});k(fe.previewUrl),ee(On=>On&&{...On,settings:{...On.settings,hasQris:!0}}),F({type:"success",text:`Gambar QRIS donasi berhasil disimpan ke folder donation/${Ye.fileName}.`})}catch(fe){Ge(fe,"Gagal mengunggah gambar QRIS.")}finally{B(null)}}},Iu=h=>{var ge;const $=(ge=h.target.files)==null?void 0:ge[0];if(h.target.value="",!!$){if(!/^image\/(jpeg|jpg|png|webp)$/i.test($.type)){F({type:"error",text:"Format bukti donasi harus JPG, PNG, atau WebP."});return}F(null),K($),_e(fe=>(fe&&URL.revokeObjectURL(fe),URL.createObjectURL($)))}},Gs=async()=>{if(b)try{await navigator.clipboard.writeText(b.familyId),zs(!0),setTimeout(()=>zs(!1),2e3)}catch{}},Jt=async h=>{if(h.preventDefault(),!p||!b||!De)return;F(null);const $=Number(Re);if(!Number.isFinite($)||$<=0){F({type:"error",text:"Masukkan jumlah donasi yang valid (lebih dari 0)."});return}if(!ba){F({type:"error",text:"Mohon unggah foto/screenshot bukti transfer untuk memverifikasi jumlah donasi."});return}B("submit-donation");try{const ge=await yu(ba,1024,.85),fe=await Ik(De,p.token,b.familyId,{jumlahDonasi:Math.round($),mimeType:ge.mimeType,base64Data:ge.base64Data,catatan:ua});$t(Ye=>[fe,...Ye]),je(""),$a(""),K(null),_e(Ye=>(Ye&&URL.revokeObjectURL(Ye),null)),F({type:"success",text:`Terima kasih! Donasi Rp ${fe.jumlahDonasi.toLocaleString("id-ID")} (${fe.waktu}) dicatat dan bukti disimpan sebagai donation/${fe.buktiFileName}.`})}catch(ge){Ge(ge,"Gagal mengirim verifikasi donasi.")}finally{B(null)}},Ol=async h=>{if(!(!(p!=null&&p.user.isAppOwner)||!De)){B(`proof-${h.donationId}`),F(null);try{const $=await Uk(De,p.token,h.buktiFileId);gn({donationId:h.donationId,fileName:h.buktiFileName,dataUrl:$})}catch($){Ge($,"Gagal memuat bukti donasi.")}finally{B(null)}}},Il=async(h,$)=>{if(!(!(p!=null&&p.user.isAppOwner)||!De)){B(`don-st-${h}`),F(null);try{await Dk(De,p.token,h,$),ee(ge=>ge&&{...ge,donations:ge.donations.map(fe=>fe.donationId===h?{...fe,status:$}:fe)}),F({type:"success",text:`Status donasi ${h} diubah menjadi ${$}.`})}catch(ge){Ge(ge,"Gagal memperbarui status donasi.")}finally{B(null)}}},Jn=async()=>{try{await navigator.clipboard.writeText(ng),ue(!0),setTimeout(()=>ue(!1),2500)}catch{F({type:"error",text:"Clipboard tidak diizinkan browser. Gunakan tombol Unduh Code.gs di samping."})}},yt=()=>{gu("Code.gs",ng,"text/plain;charset=utf-8")},Wt=async()=>{B("test"),F(null);try{const h=Ee.trim(),$=await vg(h);S($.hasUsers),ie==null||ie({allowPublicSignup:$.allowPublicSignup,defaultMaxGenerations:$.defaultMaxGenerations,chatLinkUrl:$.chatLinkUrl}),p&&p.scriptUrl.trim()!==h&&Z(null),T({...u,mode:"google-sheets-script",scriptUrl:h}),$.hasUsers?!p||p.scriptUrl.trim()!==h?F({type:"success",text:$.allowPublicSignup?`Koneksi berhasil! Silakan Masuk atau Daftar Family Tree baru (batas awal: ${$.defaultMaxGenerations===0?"Tanpa Batas":`${$.defaultMaxGenerations} generasi`}).`:"Koneksi berhasil! Silakan Masuk ke akun Anda (pendaftaran Family Tree baru saat ini ditutup)."}):F({type:"success",text:"Koneksi Web App Google Apps Script aktif dan siap digunakan."}):F({type:"success",text:'Koneksi berhasil! Belum ada App Owner terdaftar — klik "Setup App Owner" untuk inisialisasi awal.'})}catch(h){Ge(h,"Gagal menghubungi Google Apps Script.")}finally{B(null)}},bt=async()=>{if(!p||!b){F({type:"error",text:"Silakan masuk dan pilih Family Tree terlebih dahulu."}),q({tab:we===!1?"bootstrap":"login"});return}B("pull"),F(null);try{const h=await bu(Ee,p.token,b.familyId),$=h.familyName||b.familyName;Ie($),T({...u,mode:"google-sheets-script",scriptUrl:Ee.trim(),familyName:$,logoFotoRef:h.logoFotoRef,lastSyncedAt:h.updatedAt??new Date().toISOString()}),J(h.members,$,`Berhasil menarik ${h.members.length} anggota dari "${$}".`),F({type:"success",text:`Berhasil memuat ${h.members.length} anggota dari "${$}".`})}catch(h){Ge(h,"Gagal menarik data dari Google Sheets.")}finally{B(null)}},Na=async()=>{if(!p||!b){F({type:"error",text:"Silakan masuk sebagai Owner/Admin Family Tree untuk mengirim seluruh data."}),q({tab:we===!1?"bootstrap":"login"});return}if(!I.canBulkSync){F({type:"error",text:"Hanya peran Owner atau Admin yang dapat menimpa seluruh isi sheet Family Tree ini."});return}B("push"),F(null);try{const h=await kk(Ee,p.token,b.familyId,m);T({...u,mode:"google-sheets-script",scriptUrl:Ee.trim(),lastSyncedAt:h.updatedAt??new Date().toISOString()}),F({type:"success",text:`Berhasil mengirim ${h.count} anggota ke sheet "${b.familyName}"!`})}catch(h){Ge(h,"Gagal mengirim data ke Google Sheets.")}finally{B(null)}},Hs=async h=>{var ge;const $=(ge=h.target.files)==null?void 0:ge[0];if(h.target.value="",!(!$||!p||!b||!De)){B("logo"),F(null);try{const fe=await yu($,512,.85),Ye=await Nd(De,p.token,b.familyId,{targetType:"family",targetId:b.familyId,mimeType:fe.mimeType,base64Data:fe.base64Data});Ng(b.familyId,Ye.fileId,fe.previewUrl);const On=p.families.map(Fn=>Fn.familyId===b.familyId?{...Fn,logoFotoRef:Ye.fotoRef}:Fn);Z({...p,families:On}),T({...u,logoFotoRef:Ye.fotoRef}),F({type:"success",text:`Foto/logo keluarga disimpan privat ke Picture/${Ye.fileName}.`})}catch(fe){Ge(fe,"Gagal mengunggah foto profil keluarga.")}finally{B(null)}}},Ps=async()=>{const h=me.trim();if(h){if(u.mode==="google-sheets-script"&&p&&b&&De){if(!I.canManageFamilySettings){F({type:"error",text:"Hanya Owner atau Admin yang dapat mengubah nama keluarga."});return}B("fam-name"),F(null);try{const $=await yk(De,p.token,b.familyId,h);Z({...p,families:$.families}),T({...u,familyName:$.familyName}),F({type:"success",text:`Nama Family Tree diubah menjadi "${$.familyName}".`})}catch($){Ge($,"Gagal mengubah nama Family Tree.")}finally{B(null)}return}T({...u,familyName:h}),F({type:"success",text:`Judul silsilah diubah menjadi "${h}".`})}},qs=()=>{T({...u,mode:"local",familyName:me.trim()||u.familyName}),F({type:"success",text:"Mode penyimpanan dialihkan ke Penyimpanan Lokal browser."})},Wn=async h=>{if(h.preventDefault(),!(!(p!=null&&p.user.isAppOwner)||!De)){B("owner-settings"),F(null);try{const $=Math.max(0,parseInt(pa,10)||0),ge=await Ek(De,p.token,{dataFolderId:da.trim(),defaultMaxGenerations:$,allowPublicSignup:We,chatLinkUrl:aa.trim(),chatWebhookUrl:Ua?"__CLEAR__":$e.trim()||void 0,supportNotifyEmail:La.trim()});ee(fe=>fe&&{...fe,settings:ge}),Xe(""),Ne(!1),ie==null||ie({allowPublicSignup:ge.allowPublicSignup,defaultMaxGenerations:ge.defaultMaxGenerations,chatLinkUrl:ge.chatLinkUrl}),F({type:"success",text:"Pengaturan global App Owner (batas generasi, Drive, & Hubungi Kami) berhasil disimpan."})}catch($){Ge($,"Gagal menyimpan pengaturan App Owner.")}finally{B(null)}}},vt=async(h,$)=>{if(!(!(p!=null&&p.user.isAppOwner)||!De)){B(`sup-${h}`),F(null);try{await Ck(De,p.token,h,$),ee(ge=>ge&&{...ge,supportMessages:ge.supportMessages.map(fe=>fe.ticketId===h?{...fe,status:$}:fe)}),F({type:"success",text:`Status tiket ${h} diubah menjadi ${$}.`})}catch(ge){Ge(ge,"Gagal memperbarui status pesan Hubungi Kami.")}finally{B(null)}}},Di=async(h,$)=>{if(!(!(p!=null&&p.user.isAppOwner)||!De)){B(`quota-${h}`),F(null);try{if(await Ok(De,p.token,{familyId:h,...$}),ee(ge=>ge&&{...ge,families:ge.families.map(fe=>fe.familyId===h?{...fe,...$}:fe)}),$.maxGenerations!==void 0||$.donationEnabled!==void 0){const ge=p.families.map(fe=>fe.familyId===h?{...fe,...$.maxGenerations!==void 0?{maxGenerations:$.maxGenerations}:{},...$.donationEnabled!==void 0?{donationEnabled:$.donationEnabled}:{}}:fe);Z({...p,families:ge})}F({type:"success",text:`Pengaturan Family Tree ${h} diperbarui.`})}catch(ge){Ge(ge,"Gagal memperbarui kuota Family Tree.")}finally{B(null)}}},Vs=async()=>{B("csv"),F(null);try{const h=await jg(L);T({...u,mode:"google-sheets-csv",csvUrl:L.trim(),familyName:me.trim()||u.familyName,lastSyncedAt:h.updatedAt??new Date().toISOString()}),J(h.members,me.trim()||u.familyName,`Berhasil memuat ${h.members.length} anggota dari Google Sheets CSV.`),F({type:"success",text:`Berhasil mengimpor ${h.members.length} anggota dari link Google Sheets CSV.`})}catch(h){F({type:"error",text:h instanceof Error?h.message:"Gagal membaca link CSV."})}finally{B(null)}},$s=()=>{const h=pg(m),$=(me||u.familyName||"family-tree").toLowerCase().replace(/[^a-z0-9]+/g,"-");gu(`${$}-google-sheets.csv`,h,"text/csv;charset=utf-8"),F({type:"success",text:"File CSV siap-Google-Sheets berhasil diunduh."})},_u=()=>{const h=JSON.stringify({familyName:me||u.familyName,exportedAt:new Date().toISOString(),members:m},null,2),$=(me||u.familyName||"family-tree").toLowerCase().replace(/[^a-z0-9]+/g,"-");gu(`${$}-backup.json`,h,"application/json;charset=utf-8"),F({type:"success",text:"File cadangan JSON berhasil diunduh."})},Qe=async h=>{var ge;const $=(ge=h.target.files)==null?void 0:ge[0];if($){F(null);try{const fe=await $.text();if($.name.toLowerCase().endsWith(".json")){const Ye=JSON.parse(fe),On=Array.isArray(Ye)?Ye:Ye==null?void 0:Ye.members,Fn=hg(On),Fi=!Array.isArray(Ye)&&typeof(Ye==null?void 0:Ye.familyName)=="string"&&Ye.familyName.trim()||void 0;J(Fn,Fi,`Berhasil mengimpor ${Fn.length} anggota dari JSON.`),F({type:"success",text:`Berhasil mengimpor ${Fn.length} anggota dari ${$.name}.`})}else{const Ye=jd(fe);if(Ye.length===0)throw new Error("Tidak ada baris valid ditemukan di file CSV.");J(Ye,void 0,`Berhasil mengimpor ${Ye.length} anggota dari CSV.`),F({type:"success",text:`Berhasil mengimpor ${Ye.length} anggota dari ${$.name}.`})}}catch(fe){F({type:"error",text:fe instanceof Error?fe.message:"Gagal membaca file impor."})}finally{h.target.value=""}}},Mi=h=>h>=1024*1024?`${(h/(1024*1024)).toFixed(2)} MB`:`${Math.max(1,Math.round(h/1024))} KB`,el=async()=>{if(!(!p||!b||!De||!Da)){B("family-backup-zip"),Fa("Menyiapkan backup Family Tree..."),F(null);try{const h=await p1(De,p.token,b.familyId,{includeMedia:Ri,onProgress:ge=>Fa(ge)}),$=h.failedFiles.length>0?` (${h.failedFiles.length} file media gagal diambil dan dicatat di manifest.json).`:".";F({type:"success",text:`Arsip ${h.filename} (${h.fileCount} file, ${Mi(h.totalBytes)}, ${h.mediaCount} media) berhasil dibuat dan diunduh${$}`})}catch(h){Ge(h,"Gagal membuat archive backup Family Tree.")}finally{Fa(null),B(null)}}},_l=h=>{Oi($=>$.includes(h)?$.filter(ge=>ge!==h):[...$,h])},En=async()=>{if(!(!(p!=null&&p.user.isAppOwner)||!De)){if(!Ei&&fa==="none"){F({type:"error",text:"Pilih minimal Data Utama App Owner atau pilih minimal satu Family Tree untuk di-backup."});return}if(fa==="selected"&&Ia.length===0){F({type:"error",text:"Pilih minimal satu Family Tree pada daftar pilihan Family Tree."});return}B("owner-backup-zip"),Fa("Menyiapkan arsip backup App Owner..."),F(null);try{const h=await g1(De,p.token,{includeCoreData:Ei,familySelectionMode:fa,familyIds:Ia,includeMedia:Ls,onProgress:ge=>Fa(ge)}),$=h.failedFiles.length>0?` (${h.failedFiles.length} file media gagal diambil dan dicatat di manifest.json).`:".";F({type:"success",text:`Backup App Owner ${h.filename} (${h.fileCount} file, ${Mi(h.totalBytes)}, ${h.mediaCount} media) berhasil diunduh${$}`})}catch(h){Ge(h,"Gagal membuat archive backup App Owner.")}finally{Fa(null),B(null)}}},Qa=async h=>{var ge;const $=(ge=h.target.files)==null?void 0:ge[0];if(h.target.value="",!(!$||!b||!Da)){F(null);try{const fe=await lg($);if(fe.backupType==="app-owner"||fe.coreData)throw new Error("File ini adalah arsip backup App Owner global. Owner Family Tree hanya dapat me-restore arsip Family Tree miliknya sendiri.");if(fe.families.length!==1)throw new Error("Arsip backup harus berisi tepat satu data Family Tree.");const Ye=fe.families[0].family.familyId;if(Ye&&Ye!==b.familyId)throw new Error(`Arsip ini berasal dari Family Tree "${Ye}" (${fe.families[0].family.familyName}), bukan Family Tree aktif "${b.familyId}".`);vn({fileName:$.name,parsed:fe}),Fs(!0)}catch(fe){vn(null),F({type:"error",text:fe instanceof Error?fe.message:"Gagal membaca arsip ZIP restore."})}}},Ks=async()=>{if(!(!p||!b||!De||!Xa||!Da)){B("family-restore-zip"),Fa("Memulai restore Family Tree..."),F(null);try{const h=await v1(De,p.token,b.familyId,Xa.parsed,{restoreAccessGroup:Yt,restoreMedia:Ii,onProgress:fe=>Fa(fe)});yd();const $=await bu(De,p.token,b.familyId);J($.members,h.familyName,`Restore "${h.familyName}" selesai (${h.count} anggota, ${h.mediaCount} foto).`),Z({...p,families:h.families.length>0?h.families:p.families}),T({...u,familyName:h.familyName,logoFotoRef:$.logoFotoRef,lastSyncedAt:h.updatedAt??new Date().toISOString()}),vn(null);const ge=h.failedFiles.length>0?` (${h.failedFiles.length} foto gagal diunggah).`:".";F({type:"success",text:`Restore Family Tree ${h.familyId} berhasil: ${h.count} anggota, ${h.restoredAccessCount} akses diperbarui, ${h.mediaCount} foto dipulihkan${ge}`})}catch(h){Ge(h,"Gagal memulihkan data backup Family Tree.")}finally{Fa(null),B(null)}}},Uu=async h=>{var ge;const $=(ge=h.target.files)==null?void 0:ge[0];if(h.target.value="",!(!$||!(p!=null&&p.user.isAppOwner))){F(null);try{const fe=await lg($);pt({fileName:$.name,parsed:fe}),Bs(!!fe.coreData),Qt(fe.families.map(Ye=>Ye.family.familyId)),Rl(!0),Ui(!0)}catch(fe){pt(null),F({type:"error",text:fe instanceof Error?fe.message:"Gagal membaca arsip ZIP restore App Owner."})}}},Ci=h=>{Qt($=>$.includes(h)?$.filter(ge=>ge!==h):[...$,h])},Ys=async()=>{if(!(!(p!=null&&p.user.isAppOwner)||!De||!xa)){if(!Zn&&gt.length===0){F({type:"error",text:"Pilih minimal Data Utama App Owner atau satu Family Tree untuk di-restore."});return}B("owner-restore-zip"),Fa("Memulai restore arsip App Owner..."),F(null);try{const h=await k1(De,p.token,xa.parsed,{restoreCoreData:!!(Zn&&xa.parsed.coreData),selectedFamilyIds:gt,restoreAccessGroup:_i,restoreMedia:El,onProgress:ge=>Fa(ge)});if(yd(),h.families&&h.families.length>0&&Z({...p,families:h.families}),h.settings&&(ie==null||ie({allowPublicSignup:h.settings.allowPublicSignup,defaultMaxGenerations:h.settings.defaultMaxGenerations,chatLinkUrl:h.settings.chatLinkUrl})),b&&gt.includes(b.familyId)){const ge=await bu(De,p.token,b.familyId);J(ge.members,ge.familyName)}pt(null),await Zt();const $=h.failedFiles.length>0?` (${h.failedFiles.length} file media gagal diunggah).`:".";F({type:"success",text:`Restore App Owner selesai: ${h.restoredFamilyCount} Family Tree (${h.totalMembersRestored} anggota), ${h.mediaCount} file media dipulihkan${$}`})}catch(h){Ge(h,"Gagal memulihkan arsip backup App Owner.")}finally{Fa(null),B(null)}}},zi=u.mode==="google-sheets-script"&&!I.canBulkSync;return l.jsx(Cs,{open:r,onClose:c,title:"Database Google Sheets, Multi-Tree & Pengaturan",subtitle:"Kelola koneksi Google Drive/Sheets, grup akses Family Tree, logo keluarga, dan kuota generasi.",size:"lg",children:l.jsxs("div",{className:"sheets-modal",children:[l.jsxs("div",{className:"family-name-bar",children:[u.mode==="google-sheets-script"&&b&&l.jsxs("div",{className:"family-logo-box",children:[l.jsx("div",{className:"photo-mini-preview family-logo-preview",children:l.jsx(Ti,{fotoUrl:b.logoFotoRef||u.logoFotoRef,fallbackText:Nl(b.familyName),photoContext:w})}),I.canManageFamilySettings&&l.jsxs(l.Fragment,{children:[l.jsx("input",{ref:re,type:"file",accept:"image/jpeg,image/png,image/webp",className:"visually-hidden",onChange:Hs}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:Y!==null,onClick:()=>{var h;return(h=re.current)==null?void 0:h.click()},title:"Upload foto profil / logo keluarga ke subfolder Picture",children:[l.jsx(Al,{size:13})," Logo"]})]})]}),l.jsxs("div",{className:"field",style:{flex:1},children:[l.jsx("label",{htmlFor:`${X}-family-name`,children:"Nama Family Tree / Judul Diagram"}),l.jsxs("div",{className:"inline-input-action",children:[l.jsx("input",{id:`${X}-family-name`,type:"text",value:me,onChange:h=>Ie(h.target.value),placeholder:"Contoh: Keluarga Besar Santoso",disabled:u.mode==="google-sheets-script"&&!!p&&!I.canManageFamilySettings}),l.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:Y!==null||u.mode==="google-sheets-script"&&!!p&&!I.canManageFamilySettings,onClick:()=>void Ps(),children:"Simpan Judul"})]})]})]}),l.jsxs("div",{className:"modal-tabs",role:"tablist","aria-label":"Pilihan sumber database",children:[l.jsxs("button",{type:"button",role:"tab","aria-selected":ne==="apps-script",className:ne==="apps-script"?"is-active":"",onClick:()=>{ce("apps-script"),F(null)},children:[l.jsx(dg,{size:15})," Google Sheets (Multi-Tree)"]}),l.jsxs("button",{type:"button",role:"tab","aria-selected":ne==="rbac-users",className:ne==="rbac-users"?"is-active":"",onClick:()=>{ce("rbac-users"),F(null)},children:[l.jsx(Pp,{size:15})," Grup Akses (RBAC)"]}),ma&&l.jsxs("button",{type:"button",role:"tab","aria-selected":ne==="donation",className:ne==="donation"?"is-active":"",onClick:()=>{ce("donation"),F(null)},children:[l.jsx(pu,{size:15})," Donasi"]}),(p==null?void 0:p.user.isAppOwner)&&l.jsxs("button",{type:"button",role:"tab","aria-selected":ne==="app-owner",className:ne==="app-owner"?"is-active":"",onClick:()=>{ce("app-owner"),F(null)},children:[l.jsx(md,{size:15})," Panel App Owner"]}),l.jsxs("button",{type:"button",role:"tab","aria-selected":ne==="csv-link",className:ne==="csv-link"?"is-active":"",onClick:()=>{ce("csv-link"),F(null)},children:[l.jsx(o0,{size:15})," Link CSV Sheet"]}),l.jsxs("button",{type:"button",role:"tab","aria-selected":ne==="local-io",className:ne==="local-io"?"is-active":"",onClick:()=>{ce("local-io"),F(null)},children:[l.jsx(cg,{size:15})," Impor / Ekspor"]}),l.jsxs("button",{type:"button",role:"tab","aria-selected":ne==="appearance",className:ne==="appearance"?"is-active":"",onClick:()=>{ce("appearance"),F(null)},children:[l.jsx(qp,{size:15})," Tampilan"]})]}),V&&l.jsx("div",{className:`feedback-banner ${V.type==="success"?"is-success":"is-error"}`,role:"status",children:V.text}),ne==="apps-script"&&l.jsxs("div",{className:"tab-panel",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${X}-script-url`,children:"URL Web App Google Apps Script"}),l.jsxs("span",{className:"field-hint",children:["Menyimpan tiap Family Tree di folder Google Drive terpisah beserta subfolder"," ",l.jsx("strong",{children:"Picture"})," privat."]}),l.jsx("input",{id:`${X}-script-url`,type:"url",value:Ee,onChange:h=>O(h.target.value),placeholder:"https://script.google.com/macros/s/AKfycb.../exec"})]}),l.jsx("div",{className:"rbac-status-strip",children:p?l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"rbac-status-info",children:[b&&l.jsx("span",{className:`badge role-badge role-${b.role}`,children:I.roleLabel}),l.jsxs("span",{children:[l.jsx("strong",{children:p.user.nama})," (@",p.user.username,")",b?` · ${b.familyName} (${b.maxGenerations===0?"Tanpa Batas":`Maks ${b.maxGenerations} gen`})`:""]})]}),l.jsxs("div",{className:"rbac-status-actions",children:[l.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>q(),children:"Akun / Buat Silsilah"}),l.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:le,children:"Keluar"})]})]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"rbac-status-info",children:[l.jsx(Pp,{size:15}),l.jsx("span",{children:we===!1?"Belum ada App Owner terdaftar. Jalankan Setup App Owner sekarang.":x?"Masuk atau daftar Family Tree baru untuk mulai menyimpan ke Google Drive.":"Masuk untuk mulai menyimpan dan mengelola Family Tree di Google Drive (pendaftaran baru ditutup)."})]}),l.jsx("div",{className:"rbac-status-actions",children:we===!1?l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",disabled:!De,onClick:()=>q({tab:"bootstrap"}),children:[l.jsx(md,{size:14})," Setup App Owner"]}):l.jsxs(l.Fragment,{children:[x&&l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:!De,onClick:()=>q({tab:"register"}),children:[l.jsx(ji,{size:14})," Daftar Family Tree"]}),l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",disabled:!De,onClick:()=>q({tab:"login"}),children:[l.jsx(_s,{size:14})," Masuk"]})]})})]})}),l.jsxs("div",{className:"sheets-action-row",children:[l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:Y!==null,onClick:Wt,children:[l.jsx(Ai,{size:14,className:Y==="test"?"spin":""})," Tes & Aktifkan Koneksi"]}),l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",disabled:Y!==null||!b||!!p&&!I.canBulkSync,onClick:Na,children:[l.jsx(Bv,{size:14})," Kirim Data ke Sheet (",m.length,")"]}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:Y!==null||!b,onClick:bt,children:[l.jsx(Fp,{size:14})," Tarik dari Sheet"]}),u.mode!=="local"&&l.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:qs,children:"Putuskan (Mode Lokal)"})]}),Da&&b&&l.jsxs("div",{className:"backup-panel",children:[l.jsxs("div",{className:"backup-panel-header",children:[l.jsxs("div",{children:[l.jsxs("h3",{children:[l.jsx(bi,{size:15})," Backup Lengkap Owner Family Tree (.zip)"]}),l.jsxs("p",{children:["Unduh arsip ",l.jsx("code",{children:".zip"})," khusus Family Tree ",l.jsx("code",{children:b.familyId})," ","berisi record database milik Owner (",l.jsx("code",{children:"family.json"}),","," ",l.jsx("code",{children:"anggota.json"}),"/",l.jsx("code",{children:".csv"}),", ",l.jsx("code",{children:"family_access.json"}),","," ",l.jsx("code",{children:"family_users.json"}),", ",l.jsx("code",{children:"donations.json"}),","," ",l.jsx("code",{children:"audit_log.json"}),") serta file foto ",l.jsx("code",{children:"Picture/"})," dan bukti donasi keluarga."]})]}),l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",disabled:Y!==null,onClick:()=>void el(),children:[l.jsx(bi,{size:14})," ",Y==="family-backup-zip"?"Membuat Archive...":"Backup & Download (.zip)"]})]}),l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:Ri,disabled:Y!==null,onChange:h=>Ru(h.target.checked)}),l.jsx("span",{children:"Sertakan file foto privat folder Picture & bukti donasi keluarga"})]}),Y==="family-backup-zip"&&un&&l.jsx("span",{className:"backup-progress-note",children:un}),l.jsx("div",{className:"restore-divider"}),l.jsxs("div",{className:"backup-panel-header",children:[l.jsxs("div",{children:[l.jsxs("h3",{children:[l.jsx(Si,{size:15})," Restore Data Owner Family Tree (.zip)"]}),l.jsxs("p",{children:["Pulihkan data silsilah & foto folder ",l.jsx("code",{children:"Picture"})," dari file arsip"," ",l.jsx("code",{children:".zip"})," milik ",l.jsx("code",{children:b.familyId}),"."]})]}),l.jsx("input",{ref:z,type:"file",accept:".zip,application/zip",className:"visually-hidden",onChange:h=>void Qa(h)}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:Y!==null,onClick:()=>{var h;return(h=z.current)==null?void 0:h.click()},children:[l.jsx(Al,{size:14})," Pilih File Backup (.zip)"]})]}),Xa&&l.jsxs("div",{className:"restore-preview-box",children:[l.jsxs("div",{className:"restore-preview-meta",children:[l.jsxs("strong",{children:["Arsip: ",Xa.fileName]}),l.jsxs("span",{children:["Family Tree:"," ",l.jsx("code",{children:Xa.parsed.families[0].family.familyId})," —"," ",Xa.parsed.families[0].family.familyName," ·"," ",Xa.parsed.families[0].members.length," anggota ·"," ",Xa.parsed.families[0].pictures.length," foto ·"," ",Xa.parsed.families[0].accessGroup.length," grup akses"]})]}),l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:Ii,disabled:Y!==null,onChange:h=>Fs(h.target.checked)}),l.jsxs("span",{children:["Unggah ulang foto ke folder Picture/ (",Xa.parsed.families[0].pictures.length," file)"]})]}),l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:Yt,disabled:Y!==null,onChange:h=>Xt(h.target.checked)}),l.jsx("span",{children:"Pulihkan grup akses Family Tree ini (hanya akun yang sudah terdaftar; pemilik utama tetap terlindungi)"})]}),l.jsxs("div",{className:"restore-warning-note",children:["Perhatian: Restore akan mengganti daftar anggota aktif pada"," ",l.jsx("code",{children:b.familyId})," sesuai isi file arsip ini."]}),l.jsxs("div",{className:"sheets-action-row",children:[l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",disabled:Y!==null,onClick:()=>void Ks(),children:[l.jsx(Si,{size:14})," ",Y==="family-restore-zip"?"Memulihkan...":"Terapkan Restore Sekarang"]}),l.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",disabled:Y!==null,onClick:()=>vn(null),children:"Batal"})]})]}),Y==="family-restore-zip"&&un&&l.jsx("span",{className:"backup-progress-note",children:un})]}),l.jsxs("div",{className:"setup-guide",children:[l.jsxs("div",{className:"setup-guide-header",children:[l.jsxs("div",{children:[l.jsx("h3",{children:"Panduan Setup Multi-Family-Tree + Subfolder Picture"}),l.jsxs("p",{children:["Kolom ",l.jsx("code",{children:"Anggota"}),": ",l.jsx("code",{children:ju.join(", ")})]})]}),l.jsxs("div",{className:"setup-guide-btns",children:[l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:Jn,children:[te?l.jsx(fd,{size:14}):l.jsx(Bp,{size:14}),te?"Tersalin!":"Salin Kode Apps Script"]}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:yt,children:[l.jsx(hu,{size:14})," Code.gs"]})]})]}),l.jsxs("ol",{className:"setup-steps",children:[l.jsxs("li",{children:["Buat Google Sheets Induk (mis. ",l.jsx("code",{children:"_RBAC_Master"}),") dan biarkan"," ",l.jsx("strong",{children:"Private"}),"."]}),l.jsxs("li",{children:["Buka ",l.jsx("strong",{children:"Ekstensi → Apps Script"}),", tempel kode ",l.jsx("code",{children:"Code.gs"})," ","terbaru, lalu ",l.jsx("strong",{children:"Simpan"}),"."]}),l.jsxs("li",{children:[l.jsx("strong",{children:"Terapkan (Deploy) → Deployment baru → Web app"})," (*Execute as: Me*, *Anyone*), lalu izinkan akses Google Sheets & Google Drive."]}),l.jsxs("li",{children:["Tempel URL Web App di atas → klik ",l.jsx("strong",{children:"Tes & Aktifkan Koneksi"})," → klik ",l.jsx("strong",{children:"Setup App Owner"})," (opsional masukkan ID Folder Drive pilihan Anda, atau biarkan otomatis)."]}),l.jsxs("li",{children:["Setiap Family Tree baru mendapat folder sendiri, Google Sheet sendiri, serta subfolder ",l.jsx("code",{children:"Picture"})," privat dengan nama file sesuai ID anggota/keluarga."]})]})]})]}),ne==="rbac-users"&&l.jsx("div",{className:"tab-panel",children:u.mode!=="google-sheets-script"||!De?l.jsxs("div",{className:"setup-guide",children:[l.jsx("h3",{children:"Grup Akses Membutuhkan Mode Google Sheets"}),l.jsxs("p",{children:["Hubungkan URL Web App di tab ",l.jsx("strong",{children:"Google Sheets (Multi-Tree)"})," untuk mengelola grup akses tiap Family Tree."]})]}):!p||!b?l.jsxs("div",{className:"setup-guide",children:[l.jsx("h3",{children:x?"Masuk atau Daftar Family Tree":"Masuk ke Akun Anda"}),l.jsxs("p",{children:["Setiap Family Tree memiliki grup akses terpisah: ",l.jsx("strong",{children:"Owner"}),","," ",l.jsx("strong",{children:"Admin"}),", ",l.jsx("strong",{children:"Editor"}),", dan ",l.jsx("strong",{children:"Viewer"}),"."]}),l.jsxs("div",{className:"sheets-action-row",children:[l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>q({tab:"login"}),children:[l.jsx(_s,{size:14})," Masuk"]}),x&&l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>q({tab:"register"}),children:[l.jsx(ji,{size:14})," Daftar Family Tree"]})]})]}):I.canManageUsers?l.jsx(ig,{scriptUrl:De,sessionToken:p.token,familyId:b.familyId,familyName:b.familyName,canManageAdmins:I.canManageAdmins,isAppOwner:!!p.user.isAppOwner,busyGlobal:Y!==null,onFeedback:F,onError:Ge}):l.jsxs("div",{className:"setup-guide",children:[l.jsxs("h3",{children:["Peran Anda di “",b.familyName,"”: ",I.roleLabel]}),l.jsxs("p",{children:["Pengelolaan anggota grup akses hanya tersedia untuk ",l.jsx("strong",{children:"Owner"})," atau"," ",l.jsx("strong",{children:"Admin"})," Family Tree ini."]}),l.jsx("div",{children:l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>q(),children:[l.jsx(wl,{size:14})," Kelola Akun & Password Saya"]})})]})}),ne==="donation"&&ma&&b&&l.jsxs("div",{className:"tab-panel",children:[l.jsxs("div",{className:"rbac-users-header",children:[l.jsxs("div",{children:[l.jsxs("h3",{children:["Donasi Pengembangan Aplikasi — ",b.familyName]}),l.jsx("p",{className:"field-hint",children:"Scan QRIS resmi dari App Owner di bawah ini, lalu unggah bukti transfer untuk verifikasi jumlah donasi Anda."})]}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:W,onClick:()=>void Ln(),children:[l.jsx(Ai,{size:14,className:W?"spin":""})," Muat Ulang"]})]}),l.jsxs("div",{className:"donation-callout",role:"note",children:[l.jsx("strong",{children:"Pesan Penting Sebelum Transfer Donasi:"}),l.jsxs("p",{children:["Saat mengisi pesan/berita transfer di aplikasi pembayaran QRIS, mohon cantumkan ID Family Tree Anda (",l.jsx("code",{children:b.familyId}),") serta"," ",l.jsx("strong",{children:"jumlah donasi"})," yang dikirimkan."]}),l.jsxs("div",{className:"donation-id-copy-row",children:[l.jsxs("span",{children:["ID Family Tree Anda: ",l.jsx("code",{children:b.familyId})]}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void Gs(),children:[Rn?l.jsx(fd,{size:13}):l.jsx(Bp,{size:13}),Rn?"Tersalin!":`Salin ${b.familyId}`]})]})]}),l.jsxs("div",{className:"donation-grid",children:[l.jsxs("div",{className:"qris-display-card",children:[l.jsxs("h4",{children:[l.jsx(Hp,{size:15})," QRIS Donasi Resmi"]}),W?l.jsx("div",{className:"qris-placeholder",children:"Memuat gambar QRIS..."}):Sa?l.jsx("img",{src:Sa,alt:"QRIS Donasi Family Tree",className:"qris-image-preview"}):l.jsx("div",{className:"qris-placeholder",children:"App Owner belum mengunggah gambar QRIS donasi."})]}),l.jsxs("form",{className:"rbac-create-form",onSubmit:h=>void Jt(h),children:[l.jsx("h3",{children:"Verifikasi & Upload Bukti Donasi"}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:`${X}-don-amount`,children:["Jumlah Donasi (Rp) ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:`${X}-don-amount`,name:"jumlahDonasi",type:"number",min:1,step:"1",required:!0,value:Re,onChange:h=>je(h.target.value),placeholder:"Contoh: 50000"})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${X}-don-note`,children:"Pesan / Keterangan (opsional)"}),l.jsx("input",{id:`${X}-don-note`,name:"catatan",type:"text",value:ua,onChange:h=>$a(h.target.value),placeholder:`Contoh: Donasi ${b.familyId}`})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:`${X}-don-proof`,children:["Bukti Transfer Donasi ",l.jsx("span",{className:"req",children:"*"})]}),l.jsxs("span",{className:"field-hint",children:["Disimpan ke folder ",l.jsx("code",{children:"donation"})," dengan nama"," ",l.jsxs("code",{children:[b.familyId,"-YYYYMMDD"]}),"."]}),l.jsx("input",{ref:Se,id:`${X}-don-proof`,type:"file",accept:"image/jpeg,image/png,image/webp",className:"visually-hidden",onChange:Iu}),l.jsxs("div",{className:"inline-input-action",children:[l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{var h;return(h=Se.current)==null?void 0:h.click()},children:[l.jsx(Al,{size:14})," ",ba?"Ganti Bukti Transfer":"Pilih Bukti Transfer"]}),ba&&l.jsx("span",{className:"field-hint",children:ba.name})]}),be&&l.jsx("img",{src:be,alt:"Pratinjau bukti donasi",className:"donation-proof-thumb"})]}),l.jsx("div",{className:"rbac-create-actions",children:l.jsxs("button",{type:"submit",className:"btn btn-primary btn-sm",disabled:Y!==null,children:[l.jsx(pu,{size:14})," ",Y==="submit-donation"?"Mengunggah...":"Kirim & Verifikasi Donasi"]})})]})]}),yn.length>0&&l.jsxs("div",{className:"rbac-users-list",children:[l.jsxs("h4",{className:"donation-history-title",children:["Riwayat Donasi ",b.familyId," (",yn.length,")"]}),yn.map(h=>l.jsx("div",{className:"rbac-user-row",children:l.jsxs("div",{className:"rbac-user-main",children:[l.jsxs("div",{className:"rbac-user-identity",children:[l.jsxs("strong",{children:["Rp ",h.jumlahDonasi.toLocaleString("id-ID")]}),l.jsxs("span",{className:"auth-username",children:[h.waktu," · File: ",l.jsx("code",{children:h.buktiFileName})]})]}),l.jsx("span",{className:`badge donation-status-${h.status}`,children:h.status})]})},h.donationId))]})]}),ne==="app-owner"&&(p==null?void 0:p.user.isAppOwner)&&l.jsxs("div",{className:"tab-panel",children:[l.jsxs("div",{className:"rbac-users-header",children:[l.jsxs("div",{children:[l.jsx("h3",{children:"Panel App Owner — Batas Generasi & Penyimpanan Drive"}),l.jsxs("p",{className:"field-hint",children:["Atur batas default pendaftar baru dan kuota masing-masing Family Tree (isi"," ",l.jsx("code",{children:"0"})," untuk ",l.jsx("strong",{children:"Tanpa Batas"}),")."]})]}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:de,onClick:()=>void Zt(),children:[l.jsx(Ai,{size:14,className:de?"spin":""})," Muat Ulang"]})]}),l.jsxs("form",{className:"rbac-create-form",onSubmit:h=>void Wn(h),children:[l.jsxs("div",{className:"form-grid-2",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${X}-default-gen`,children:"Default Batas Generasi Pendaftar Baru (0 = Tanpa Batas)"}),l.jsx("input",{id:`${X}-default-gen`,type:"number",min:0,max:99,value:pa,onChange:h=>sa(h.target.value)})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${X}-drive-folder`,children:"ID Folder Google Drive Utama (DATA_FOLDER_ID)"}),l.jsx("input",{id:`${X}-drive-folder`,type:"text",value:da,onChange:h=>Ya(h.target.value),placeholder:"ID Folder Google Drive"})]})]}),l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:We,onChange:h=>Be(h.target.checked)}),l.jsx("span",{children:"Izinkan pengguna mendaftar / membuat Family Tree baru"})]}),l.jsxs("fieldset",{className:"form-fieldset",children:[l.jsx("legend",{children:"Hubungi Kami (Google Chat & Email Support)"}),l.jsxs("div",{className:"form-grid-2",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${X}-chat-link`,children:"Link Langsung Google Chat (opsional)"}),l.jsx("input",{id:`${X}-chat-link`,type:"url",value:aa,onChange:h=>wa(h.target.value),placeholder:"https://chat.google.com/room/... atau /dm/..."})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${X}-support-email`,children:"Email Notifikasi Support (opsional)"}),l.jsx("input",{id:`${X}-support-email`,type:"email",value:La,onChange:h=>Ke(h.target.value),placeholder:"admin@domain.com"})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${X}-chat-webhook`,children:"URL Incoming Webhook Google Chat (khusus Google Workspace)"}),l.jsx("span",{className:"field-hint",children:_!=null&&_.settings.hasChatWebhook?"Status: Webhook tersimpan aman di Script Properties. Biarkan kosong jika tidak ingin mengubahnya.":"Opsional: tempel URL https://chat.googleapis.com/v1/spaces/... agar form Hubungi Kami otomatis masuk ke Google Chat."}),l.jsxs("div",{className:"inline-input-action",children:[l.jsx("input",{id:`${X}-chat-webhook`,type:"url",value:$e,disabled:Ua,onChange:h=>Xe(h.target.value),placeholder:_!=null&&_.settings.hasChatWebhook?"•••••••• (tersimpan di server)":"https://chat.googleapis.com/v1/spaces/..."}),(_==null?void 0:_.settings.hasChatWebhook)&&l.jsx("button",{type:"button",className:`btn btn-sm ${Ua?"btn-danger-ghost":"btn-secondary"}`,onClick:()=>{Ne(h=>!h),Xe("")},children:Ua?"Batal Hapus":"Hapus Webhook"})]})]})]}),l.jsx("div",{className:"rbac-create-actions",children:l.jsx("button",{type:"submit",className:"btn btn-primary btn-sm",disabled:Y!==null,children:"Simpan Pengaturan Global"})})]}),l.jsxs("div",{className:"qris-owner-panel",children:[l.jsxs("div",{className:"qris-owner-info",children:[l.jsxs("h3",{children:[l.jsx(Hp,{size:15})," Gambar QRIS Donasi (untuk Owner Family Tree)"]}),l.jsxs("p",{className:"field-hint",children:["Unggah gambar QRIS resmi (JPG/PNG/WebP). Gambar ini akan ditampilkan pada menu"," ",l.jsx("strong",{children:"Donasi"})," di dasbor setiap Owner Family Tree."]}),l.jsx("input",{ref:se,type:"file",accept:"image/jpeg,image/png,image/webp",className:"visually-hidden",onChange:Ou}),l.jsx("div",{children:l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:Y!==null,onClick:()=>{var h;return(h=se.current)==null?void 0:h.click()},children:[l.jsx(Al,{size:14})," ",Y==="qris-upload"?"Mengunggah...":Sa?"Ganti Gambar QRIS":"Upload Gambar QRIS"]})})]}),l.jsx("div",{className:"qris-owner-preview-box",children:Sa?l.jsx("img",{src:Sa,alt:"QRIS Donasi Aktif",className:"qris-thumb-sm"}):l.jsx("span",{className:"field-hint",children:"Belum ada QRIS"})})]}),l.jsxs("div",{className:"backup-panel",children:[l.jsxs("div",{className:"backup-panel-header",children:[l.jsxs("div",{children:[l.jsxs("h3",{children:[l.jsx(bi,{size:15})," Backup & Download Archive App Owner (.zip)"]}),l.jsxs("p",{children:["Buat arsip ",l.jsx("code",{children:".zip"})," untuk data utama App Owner (pengguna ter-sanitasi, daftar Family Tree, grup akses, donasi, support inbox, log audit, QRIS) dan/atau data tiap Family Tree beserta folder ",l.jsx("code",{children:"Picture"}),"."]})]}),l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",disabled:Y!==null,onClick:()=>void En(),children:[l.jsx(bi,{size:14})," ",Y==="owner-backup-zip"?"Membuat Archive...":"Buat & Download Backup (.zip)"]})]}),l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:Ei,disabled:Y!==null,onChange:h=>Kt(h.target.checked)}),l.jsxs("span",{children:[l.jsx("strong",{children:"Sertakan Data Utama App Owner"})," (Users tanpa hash password, Families, FamilyAccess, Donations & bukti, SupportInbox, AuditLog, Pengaturan Global, gambar QRIS)"]})]}),l.jsxs("div",{className:"backup-scope-group",role:"radiogroup","aria-label":"Pilih cakupan Family Tree",children:[l.jsxs("label",{className:`backup-scope-pill ${fa==="all"?"is-active":""}`,children:[l.jsx("input",{type:"radio",name:`${X}-owner-bk-scope`,value:"all",checked:fa==="all",disabled:Y!==null,onChange:()=>bn("all")}),l.jsxs("span",{children:["Seluruh Family Tree (",(_==null?void 0:_.families.length)??0,")"]})]}),l.jsxs("label",{className:`backup-scope-pill ${fa==="selected"?"is-active":""}`,children:[l.jsx("input",{type:"radio",name:`${X}-owner-bk-scope`,value:"selected",checked:fa==="selected",disabled:Y!==null,onChange:()=>bn("selected")}),l.jsxs("span",{children:["Pilih Family Tree tertentu (",Ia.length," dipilih)"]})]}),l.jsxs("label",{className:`backup-scope-pill ${fa==="none"?"is-active":""}`,children:[l.jsx("input",{type:"radio",name:`${X}-owner-bk-scope`,value:"none",checked:fa==="none",disabled:Y!==null,onChange:()=>bn("none")}),l.jsx("span",{children:"Hanya Data Utama App Owner"})]})]}),fa==="selected"&&l.jsxs("div",{className:"backup-family-picker",children:[l.jsxs("div",{className:"backup-picker-toolbar",children:[l.jsxs("span",{children:["Pilih Family Tree yang akan disertakan (",Ia.length,"/",(_==null?void 0:_.families.length)??0,")"]}),l.jsxs("div",{className:"backup-picker-actions",children:[l.jsx("button",{type:"button",className:"inline-link-btn",disabled:Y!==null,onClick:()=>Oi(((_==null?void 0:_.families)??[]).map(h=>h.familyId)),children:"Pilih Semua"}),l.jsx("button",{type:"button",className:"inline-link-btn",disabled:Y!==null,onClick:()=>Oi([]),children:"Kosongkan"})]})]}),((_==null?void 0:_.families)??[]).length===0?l.jsx("span",{className:"field-hint",children:"Belum ada Family Tree terdaftar."}):((_==null?void 0:_.families)??[]).map(h=>l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:Ia.includes(h.familyId),disabled:Y!==null,onChange:()=>_l(h.familyId)}),l.jsxs("span",{children:[l.jsx("code",{children:h.familyId})," — ",h.familyName," (@",h.ownerUsername,")"]})]},h.familyId))]}),l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:Ls,disabled:Y!==null,onChange:h=>Eu(h.target.checked)}),l.jsx("span",{children:"Sertakan arsip foto privat folder Picture & gambar bukti donasi"})]}),Y==="owner-backup-zip"&&un&&l.jsx("span",{className:"backup-progress-note",children:un})]}),l.jsxs("div",{className:"backup-panel",children:[l.jsxs("div",{className:"backup-panel-header",children:[l.jsxs("div",{children:[l.jsxs("h3",{children:[l.jsx(Si,{size:15})," Restore Data Archive App Owner (.zip)"]}),l.jsxs("p",{children:["Pulihkan data utama App Owner (pengaturan, pengguna, QRIS, donasi, support) dan/atau pilih Family Tree tertentu maupun seluruh Family Tree dari arsip"," ",l.jsx("code",{children:".zip"}),"."]})]}),l.jsx("input",{ref:he,type:"file",accept:".zip,application/zip",className:"visually-hidden",onChange:h=>void Uu(h)}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:Y!==null,onClick:()=>{var h;return(h=he.current)==null?void 0:h.click()},children:[l.jsx(Al,{size:14})," Pilih File Backup (.zip)"]})]}),xa&&l.jsxs("div",{className:"restore-preview-box",children:[l.jsxs("div",{className:"restore-preview-meta",children:[l.jsxs("strong",{children:["Arsip: ",xa.fileName]}),l.jsxs("span",{children:["Tipe: ",l.jsx("code",{children:xa.parsed.backupType}),xa.parsed.exportedAt?` · Diekspor: ${xa.parsed.exportedAt}`:""]})]}),xa.parsed.coreData&&l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:Zn,disabled:Y!==null,onChange:h=>Bs(h.target.checked)}),l.jsxs("span",{children:[l.jsx("strong",{children:"Pulihkan Data Utama App Owner"})," (",((Za=xa.parsed.coreData.users)==null?void 0:Za.length)??0," user,"," ",((Ul=xa.parsed.coreData.families)==null?void 0:Ul.length)??0," keluarga,"," ",((Li=xa.parsed.coreData.donations)==null?void 0:Li.length)??0," donasi,"," ",((Dl=xa.parsed.coreData.supportMessages)==null?void 0:Dl.length)??0," tiket",xa.parsed.coreData.qrisFile?", QRIS":"",")"]})]}),xa.parsed.families.length>0&&l.jsxs("div",{className:"backup-family-picker",children:[l.jsxs("div",{className:"backup-picker-toolbar",children:[l.jsxs("span",{children:["Pilih Family Tree untuk di-restore (",gt.length,"/",xa.parsed.families.length,")"]}),l.jsxs("div",{className:"backup-picker-actions",children:[l.jsx("button",{type:"button",className:"inline-link-btn",disabled:Y!==null,onClick:()=>Qt(xa.parsed.families.map(h=>h.family.familyId)),children:"Pilih Semua"}),l.jsx("button",{type:"button",className:"inline-link-btn",disabled:Y!==null,onClick:()=>Qt([]),children:"Kosongkan"})]})]}),xa.parsed.families.map(h=>l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:gt.includes(h.family.familyId),disabled:Y!==null,onChange:()=>Ci(h.family.familyId)}),l.jsxs("span",{children:[l.jsx("code",{children:h.family.familyId})," — ",h.family.familyName," (",h.members.length," anggota, ",h.pictures.length," foto)"]})]},h.family.familyId))]}),l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:_i,disabled:Y!==null,onChange:h=>Rl(h.target.checked)}),l.jsx("span",{children:"Pulihkan grup akses (FamilyAccess) tiap Family Tree terpilih"})]}),l.jsxs("label",{className:"checkbox-inline",children:[l.jsx("input",{type:"checkbox",checked:El,disabled:Y!==null,onChange:h=>Ui(h.target.checked)}),l.jsx("span",{children:"Pulihkan file media (QRIS, bukti donasi, & foto Picture/)"})]}),l.jsx("div",{className:"restore-warning-note",children:"Perhatian: Restore menimpa data pada Family Tree & record utama yang dipilih. Akun baru yang dipulihkan tanpa hash password akan terkunci hingga password direset."}),l.jsxs("div",{className:"sheets-action-row",children:[l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",disabled:Y!==null,onClick:()=>void Ys(),children:[l.jsx(Si,{size:14})," ",Y==="owner-restore-zip"?"Memulihkan...":"Terapkan Restore App Owner"]}),l.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",disabled:Y!==null,onClick:()=>pt(null),children:"Batal"})]})]}),Y==="owner-restore-zip"&&un&&l.jsx("span",{className:"backup-progress-note",children:un})]}),l.jsx("div",{className:"rbac-users-list",children:((_==null?void 0:_.families)??[]).map(h=>l.jsxs("div",{className:"rbac-user-row",children:[l.jsxs("div",{className:"rbac-user-main",children:[l.jsxs("div",{className:"rbac-user-identity",children:[l.jsx("strong",{children:h.familyName}),l.jsxs("span",{className:"auth-username",children:[h.familyId," · Owner: ",h.ownerNama," (@",h.ownerUsername,")"]}),!h.aktif&&l.jsx("span",{className:"badge badge-deceased",children:"Nonaktif"}),h.donationEnabled===!1&&l.jsx("span",{className:"badge badge-deceased",children:"Donasi Nonaktif"})]}),l.jsxs("div",{className:"rbac-user-controls",children:[l.jsxs("select",{"aria-label":`Batas generasi ${h.familyName}`,value:String(h.maxGenerations),disabled:Y!==null,onChange:$=>void Di(h.familyId,{maxGenerations:Number($.target.value)}),children:[l.jsx("option",{value:"2",children:"Maks 2 Generasi"}),l.jsx("option",{value:"3",children:"Maks 3 Generasi"}),l.jsx("option",{value:"4",children:"Maks 4 Generasi"}),l.jsx("option",{value:"5",children:"Maks 5 Generasi"}),l.jsx("option",{value:"10",children:"Maks 10 Generasi"}),l.jsx("option",{value:"0",children:"Tanpa Batas"}),![0,2,3,4,5,10].includes(h.maxGenerations)&&l.jsxs("option",{value:String(h.maxGenerations),children:["Maks ",h.maxGenerations," Generasi"]})]}),l.jsxs("button",{type:"button",className:`btn btn-sm ${h.donationEnabled!==!1?"btn-accent":"btn-ghost"}`,disabled:Y!==null,onClick:()=>void Di(h.familyId,{donationEnabled:h.donationEnabled===!1}),title:"Aktifkan atau nonaktifkan menu donasi untuk Owner Family Tree ini",children:[l.jsx(pu,{size:13})," ",h.donationEnabled!==!1?"Donasi: Aktif":"Donasi: Nonaktif"]}),l.jsxs("button",{type:"button",className:`btn btn-sm ${(pe==null?void 0:pe.familyId)===h.familyId?"btn-primary":"btn-secondary"}`,disabled:Y!==null,onClick:()=>ve($=>($==null?void 0:$.familyId)===h.familyId?null:h),title:"Kelola anggota, Admin, atau Owner untuk Family Tree ini",children:[l.jsx(wu,{size:13})," ",(pe==null?void 0:pe.familyId)===h.familyId?"Tutup Akses":"Kelola Akses"]}),l.jsx("button",{type:"button",className:`btn btn-sm ${h.aktif?"btn-secondary":"btn-primary"}`,disabled:Y!==null,onClick:()=>void Di(h.familyId,{aktif:!h.aktif}),children:h.aktif?"Nonaktifkan":"Aktifkan"})]})]}),(pe==null?void 0:pe.familyId)===h.familyId&&De&&l.jsx("div",{className:"owner-family-group-drawer",children:l.jsx(ig,{scriptUrl:De,sessionToken:p.token,familyId:h.familyId,familyName:h.familyName,canManageAdmins:!0,isAppOwner:!0,defaultNewRole:"admin",busyGlobal:Y!==null,subtitle:"Mode App Owner: Anda dapat menambahkan Admin/Owner baru, mengubah peran, atau mereset password pengguna pada Family Tree ini.",onFeedback:F,onError:Ge,onClosePanel:()=>ve(null)})})]},h.familyId))}),l.jsxs("div",{className:"rbac-users-list",children:[l.jsxs("h3",{className:"donation-history-title",children:["Catatan Donasi Masuk (",(_==null?void 0:_.donations.length)??0,")"]}),((_==null?void 0:_.donations)??[]).length===0?l.jsx("p",{className:"field-hint",children:"Belum ada catatan donasi yang masuk."}):((_==null?void 0:_.donations)??[]).map(h=>l.jsx("div",{className:"rbac-user-row",children:l.jsxs("div",{className:"rbac-user-main",children:[l.jsxs("div",{className:"rbac-user-identity",children:[l.jsxs("strong",{children:[h.familyId," — Rp ",h.jumlahDonasi.toLocaleString("id-ID")]}),l.jsxs("span",{className:"auth-username",children:[h.familyName," (@",h.ownerUsername,") · ",h.waktu]}),l.jsxs("span",{className:"auth-username",children:["Bukti: ",l.jsx("code",{children:h.buktiFileName})]})]}),l.jsxs("div",{className:"rbac-user-controls",children:[l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:Y!==null,onClick:()=>void Ol(h),children:[l.jsx(ht,{size:13})," Lihat Bukti"]}),l.jsxs("select",{"aria-label":`Status donasi ${h.donationId}`,value:h.status,disabled:Y!==null,onChange:$=>void Il(h.donationId,$.target.value),children:[l.jsx("option",{value:"tercatat",children:"Tercatat"}),l.jsx("option",{value:"terverifikasi",children:"Terverifikasi"}),l.jsx("option",{value:"ditolak",children:"Ditolak"})]})]})]})},h.donationId)),ya&&l.jsxs("div",{className:"owner-proof-modal-box",children:[l.jsxs("div",{className:"rbac-user-main",children:[l.jsxs("strong",{children:["Bukti Donasi ",ya.donationId," (",ya.fileName,")"]}),l.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:()=>gn(null),children:"Tutup Pratinjau"})]}),l.jsx("img",{src:ya.dataUrl,alt:`Bukti ${ya.fileName}`,className:"owner-proof-full-img"})]})]}),l.jsxs("div",{className:"rbac-users-list",children:[l.jsxs("h3",{className:"donation-history-title",children:["Pesan Masuk — Hubungi Kami (",(_==null?void 0:_.supportMessages.length)??0,")"]}),((_==null?void 0:_.supportMessages)??[]).length===0?l.jsx("p",{className:"field-hint",children:"Belum ada pesan masuk dari formulir Hubungi Kami."}):((_==null?void 0:_.supportMessages)??[]).map(h=>l.jsxs("div",{className:"rbac-user-row",children:[l.jsxs("div",{className:"rbac-user-main",children:[l.jsxs("div",{className:"rbac-user-identity",children:[l.jsxs("strong",{children:["[",h.ticketId,"] ",h.subjek]}),l.jsx("span",{className:"badge badge-gen",children:h.kategori}),l.jsxs("span",{className:"auth-username",children:[h.pengirimNama,h.username&&h.username!=="-"?` (@${h.username})`:""," ·"," ",h.kontakPengirim," · ",h.waktu]})]}),l.jsx("div",{className:"rbac-user-controls",children:l.jsxs("select",{"aria-label":`Status tiket ${h.ticketId}`,value:h.status,disabled:Y!==null,onChange:$=>void vt(h.ticketId,$.target.value),children:[l.jsx("option",{value:"baru",children:"Baru"}),l.jsx("option",{value:"diproses",children:"Diproses"}),l.jsx("option",{value:"selesai",children:"Selesai"})]})})]}),l.jsxs("p",{className:"support-msg-excerpt",children:[h.familyId&&h.familyId!=="-"&&l.jsx("code",{children:h.familyId})," ",h.pesan]})]},h.ticketId))]})]}),ne==="csv-link"&&l.jsxs("div",{className:"tab-panel",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${X}-csv-url`,children:"URL Google Sheets (Publish to Web → CSV)"}),l.jsx("span",{className:"field-hint",children:"Cocok jika Anda ingin mengedit tabel langsung di Google Sheets dan menggunakan aplikasi ini untuk memvisualisasikan diagramnya."}),l.jsx("input",{id:`${X}-csv-url`,type:"url",value:L,onChange:h=>G(h.target.value),placeholder:"https://docs.google.com/spreadsheets/d/.../pub?output=csv"})]}),l.jsx("div",{className:"sheets-action-row",children:l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",disabled:Y!==null,onClick:Vs,children:[l.jsx(Fp,{size:14})," Muat Diagram dari Link CSV"]})}),l.jsxs("div",{className:"setup-guide",children:[l.jsx("h3",{children:"Cara Mendapatkan Link CSV dari Google Sheets"}),l.jsxs("ol",{className:"setup-steps",children:[l.jsxs("li",{children:["Unduh template CSV dari tab ",l.jsx("strong",{children:"Impor / Ekspor"})," lalu impor ke Google Sheets agar nama kolom cocok (",l.jsx("code",{children:"id, nama, ayah_id, ibu_id, pasangan_ids"}),", dst)."]}),l.jsxs("li",{children:["Di Google Sheets, klik ",l.jsx("strong",{children:"File → Bagikan → Publikasikan ke web"}),"."]}),l.jsxs("li",{children:["Pilih sheet ",l.jsx("strong",{children:"Anggota"})," dan ubah format menjadi"," ",l.jsx("strong",{children:"Nilai yang dipisahkan koma (.csv)"}),"."]}),l.jsx("li",{children:"Salin link yang muncul dan tempel di kolom atas."})]})]})]}),ne==="local-io"&&l.jsxs("div",{className:"tab-panel",children:[zi&&l.jsxs("div",{className:"feedback-banner is-error",children:["Mode Google Sheets RBAC aktif: hanya ",l.jsx("strong",{children:"Owner"})," atau"," ",l.jsx("strong",{children:"Admin"})," yang dapat menimpa data massal lewat impor atau reset contoh."]}),Da&&b&&l.jsx("div",{className:"backup-panel",children:l.jsxs("div",{className:"backup-panel-header",children:[l.jsxs("div",{children:[l.jsxs("h3",{children:[l.jsx(bi,{size:15})," Archive Backup Owner Family Tree (.zip)"]}),l.jsxs("p",{children:["Unduh salinan lengkap khusus Family Tree ",l.jsx("strong",{children:b.familyName})," ","(record database ",l.jsx("code",{children:"Families"}),", ",l.jsx("code",{children:"Anggota"})," CSV/JSON,"," ",l.jsx("code",{children:"FamilyAccess"}),", user grup, ",l.jsx("code",{children:"Donations"}),","," ",l.jsx("code",{children:"AuditLog"}),", foto ",l.jsx("code",{children:"Picture/"}),", & bukti donasi) dalam satu file ",l.jsx("code",{children:".zip"}),"."]})]}),l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",disabled:Y!==null,onClick:()=>void el(),children:[l.jsx(bi,{size:14})," ",Y==="family-backup-zip"?"Membuat Archive...":"Unduh Backup (.zip)"]})]})}),l.jsxs("div",{className:"io-card-grid",children:[l.jsxs("div",{className:"io-card",children:[l.jsx("h3",{children:"Ekspor ke CSV (Format Google Sheets)"}),l.jsxs("p",{children:["Unduh seluruh data anggota sebagai file ",l.jsx("code",{children:".csv"})," dengan struktur"," ",ju.length," kolom yang siap langsung diimpor ke Google Sheets."]}),l.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:$s,children:[l.jsx(hu,{size:14})," Unduh CSV Google Sheets"]})]}),l.jsxs("div",{className:"io-card",children:[l.jsx("h3",{children:"Cadangan JSON"}),l.jsx("p",{children:"Simpan salinan lengkap data silsilah (termasuk judul keluarga) sebagai arsip lokal."}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:_u,children:[l.jsx(hu,{size:14})," Unduh Backup JSON"]})]}),l.jsxs("div",{className:"io-card",children:[l.jsx("h3",{children:"Impor dari CSV / JSON"}),l.jsxs("p",{children:["Muat data dari file ",l.jsx("code",{children:".csv"})," (ekspor Google Sheets) atau ",l.jsx("code",{children:".json"}),"."]}),l.jsx("input",{ref:ae,type:"file",accept:".csv,.json",className:"visually-hidden",onChange:Qe}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:zi,onClick:()=>{var h;return(h=ae.current)==null?void 0:h.click()},children:[l.jsx(Al,{size:14})," Pilih File CSV / JSON"]})]}),l.jsxs("div",{className:"io-card",children:[l.jsx("h3",{children:"Muat Ulang Data Contoh"}),l.jsx("p",{children:"Kembalikan contoh 4 generasi Keluarga Besar Santoso untuk mencoba fitur diagram."}),l.jsxs("button",{type:"button",className:"btn btn-ghost btn-sm",disabled:zi,onClick:()=>{Q(),F({type:"success",text:"Data contoh Keluarga Besar Santoso berhasil dimuat ulang."})},children:[l.jsx(Si,{size:14})," Reset Data Contoh"]})]})]})]}),ne==="appearance"&&l.jsx("div",{className:"tab-panel",children:l.jsxs("div",{className:"appearance-panel",children:[l.jsx("h3",{children:"Tema Warna Aplikasi"}),l.jsx("p",{className:"field-hint",children:"Secara default aplikasi mengikuti pengaturan sistem perangkat Anda, atau Anda dapat mengunci mode terang/gelap di sini."}),l.jsxs("div",{className:"theme-option-grid",role:"radiogroup","aria-label":"Pilih tema warna",children:[l.jsxs("button",{type:"button",role:"radio","aria-checked":y==="system",className:`theme-option-card ${y==="system"?"is-active":""}`,onClick:()=>g("system"),children:[l.jsx(x0,{size:20}),l.jsx("strong",{children:"Ikuti Sistem"}),l.jsx("span",{children:"Otomatis sesuai OS"})]}),l.jsxs("button",{type:"button",role:"radio","aria-checked":y==="light",className:`theme-option-card ${y==="light"?"is-active":""}`,onClick:()=>g("light"),children:[l.jsx(qp,{size:20}),l.jsx("strong",{children:"Mode Terang"}),l.jsx("span",{children:"Nuansa kertas arsip hangat"})]}),l.jsxs("button",{type:"button",role:"radio","aria-checked":y==="dark",className:`theme-option-card ${y==="dark"?"is-active":""}`,onClick:()=>g("dark"),children:[l.jsx(j0,{size:20}),l.jsx("strong",{children:"Mode Gelap"}),l.jsx("span",{children:"Nyaman untuk layar redup"})]})]})]})})]})})}function x1({member:r,onCancel:d,onConfirm:c}){return l.jsx(Cs,{open:!!r,onClose:d,title:"Hapus Anggota Keluarga?",size:"sm",children:r&&l.jsxs("div",{className:"confirm-body",children:[l.jsxs("p",{children:["Anda yakin ingin menghapus ",l.jsx("strong",{children:r.nama})," (",r.id,") dari silsilah? Tautan orang tua dan pasangan yang merujuk ke anggota ini juga akan dibersihkan."]}),l.jsxs("div",{className:"modal-footer",children:[l.jsx("button",{type:"button",className:"btn btn-secondary",autoFocus:!0,onClick:d,children:"Batal"}),l.jsx("button",{type:"button",className:"btn btn-danger",onClick:()=>c(r),children:"Ya, Hapus"})]})]})})}function A1({open:r,scriptUrl:d,session:c,activeFamily:u,initialTab:m="login",defaultMaxGenerations:y=3,allowPublicSignup:p=!0,onClose:b,onAuthenticated:I,onSessionRefreshed:w,onFamilyCreated:x,onLoggedOut:g,onNotice:T}){const[J,Q]=j.useState(m),[q,D]=j.useState(""),[le,Z]=j.useState(""),[ie,X]=j.useState(""),[ae,re]=j.useState(""),[se,Se]=j.useState(""),[z,he]=j.useState(""),[ne,ce]=j.useState(!1),[me,Ie]=j.useState("otp"),[Ee,O]=j.useState(""),[L,G]=j.useState(!1),[te,ue]=j.useState(""),[Y,B]=j.useState(""),[we,S]=j.useState(!1),[V,F]=j.useState(""),[_,ee]=j.useState(""),[pe,ve]=j.useState(""),[de,xe]=j.useState(""),[da,Ya]=j.useState(""),[pa,sa]=j.useState(""),[We,Be]=j.useState(""),[aa,wa]=j.useState(!1),[$e,Xe]=j.useState(!1),[Ua,Ne]=j.useState(null),[La,Ke]=j.useState(null);j.useEffect(()=>{r&&(Q(m==="register"&&!p?"login":m),he(""),sa(""),Be(""),Ya(""),X(""),G(!1),ue(""),B(""),S(!1),ce(!1),wa(!1),ve((c==null?void 0:c.user.nama)??""),xe((c==null?void 0:c.user.email)??""),Ne(null),Ke(null))},[r,m,p,c==null?void 0:c.user.nama,c==null?void 0:c.user.email]),j.useEffect(()=>{r&&!p&&J==="register"&&Q("login")},[r,p,J]);const ya=K=>{var be;return{token:K.sessionToken,user:K.user,families:K.families,activeFamilyId:(be=K.families[0])==null?void 0:be.familyId,scriptUrl:d.trim(),expiresAt:new Date(Date.now()+K.expiresInSeconds*1e3).toISOString()}},gn=async K=>{if(K.preventDefault(),Ne(null),Ke(null),!q.trim()||!z){Ne("Username dan password wajib diisi.");return}Xe(!0);try{const be=await hk(d,q,z);I(ya(be)),b()}catch(be){Ne(be instanceof Error?be.message:"Gagal masuk ke akun.")}finally{Xe(!1)}},Sa=async K=>{if(K.preventDefault(),Ne(null),Ke(null),!ae.trim()||ae.trim().length<2){Ne("Nama Family Tree minimal 2 karakter.");return}if(!le.trim()){Ne("Nama lengkap wajib diisi.");return}if(q.trim().length<3){Ne("Username minimal 3 karakter.");return}const be=xi(z);if(be){Ne(be);return}Xe(!0);try{const _e=await mk(d,{username:q,nama:le,email:ie,password:z,familyName:ae});I(ya(_e),{isNewRegistration:!0}),T==null||T(`Family Tree "${ae.trim()}" berhasil didaftarkan!`),b()}catch(_e){Ne(_e instanceof Error?_e.message:"Gagal mendaftarkan Family Tree.")}finally{Xe(!1)}},k=async K=>{if(K.preventDefault(),Ne(null),Ke(null),q.trim().length<3){Ne("Username minimal 3 karakter.");return}if(!le.trim()){Ne("Nama lengkap wajib diisi.");return}const be=xi(z);if(be){Ne(be);return}Xe(!0);try{const _e=await fk(d,{username:q,nama:le,email:ie,password:z,familyName:ae,dataFolderId:se});I(ya(_e),{isNewRegistration:!!ae.trim()}),T==null||T(`Akun App Owner @${_e.user.username} berhasil dibuat dan aktif.`),b()}catch(_e){_e instanceof zn&&_e.code==="ALREADY_INITIALIZED"&&Q("login"),Ne(_e instanceof Error?_e.message:"Gagal membuat akun App Owner.")}finally{Xe(!1)}},W=async K=>{if(K.preventDefault(),!c)return;Ne(null),Ke(null);const be=da.trim();if(be.length<2){Ne("Nama Family Tree baru minimal 2 karakter.");return}Xe(!0);try{const _e=await gk(d,c.token,be);Ya(""),x==null||x(_e.families,_e.family),Ke(`Family Tree "${_e.family.familyName}" berhasil dibuat dan diaktifkan.`)}catch(_e){Ne(_e instanceof Error?_e.message:"Gagal membuat Family Tree baru.")}finally{Xe(!1)}},Ue=async K=>{if(K.preventDefault(),!c)return;Ne(null),Ke(null);const be=xi(We);if(be){Ne(be);return}Xe(!0);try{const _e=await jk(d,c.token,pa,We);_e.sessionToken&&(w==null||w({...c,token:_e.sessionToken,expiresAt:_e.expiresInSeconds?new Date(Date.now()+_e.expiresInSeconds*1e3).toISOString():c.expiresAt})),sa(""),Be(""),Ke("Password akun Anda berhasil diperbarui dan sesi lama dicabut.")}catch(_e){Ne(_e instanceof Error?_e.message:"Gagal memperbarui password.")}finally{Xe(!1)}},Re=async K=>{if(K.preventDefault(),Ne(null),Ke(null),Ee.trim().length<3){Ne("Masukkan username atau email akun minimal 3 karakter.");return}if(me==="support"&&!V.trim()){Ne("Masukkan email atau nomor HP agar tim pengelola dapat menghubungi Anda.");return}Xe(!0);try{const be=await Nk(d,{identifier:Ee,mode:me,kontakPemohon:V,catatan:_});Ke(be.message),me==="otp"?G(!0):ee("")}catch(be){Ne(be instanceof Error?be.message:"Gagal memproses permintaan lupa password.")}finally{Xe(!1)}},je=async K=>{if(K.preventDefault(),Ne(null),Ke(null),Ee.trim().length<3){Ne("Username atau email akun wajib diisi.");return}if(!/^\d{6}$/.test(te.trim())){Ne("Kode OTP harus 6 digit angka.");return}const be=xi(Y);if(be){Ne(be);return}Xe(!0);try{await Tk(d,{identifier:Ee,otp:te,newPassword:Y}),ue(""),B(""),G(!1),Q("login"),Ke("Password berhasil direset! Silakan masuk dengan password baru Anda.")}catch(_e){Ne(_e instanceof Error?_e.message:"Gagal memverifikasi kode OTP.")}finally{Xe(!1)}},ua=async K=>{if(K.preventDefault(),!!c){if(Ne(null),Ke(null),!pe.trim()){Ne("Nama lengkap wajib diisi.");return}Xe(!0);try{const be=await wk(d,c.token,{nama:pe,email:de});w==null||w({...c,user:be}),Ke("Profil & email pemulihan Lupa Password berhasil disimpan.")}catch(be){Ne(be instanceof Error?be.message:"Gagal memperbarui profil akun.")}finally{Xe(!1)}}},$a=async()=>{if(c){Xe(!0);try{await kg(d,c.token)}catch{}finally{Xe(!1),g(),b()}}},ba=u?yg("google-sheets-script",u.role):null;return l.jsx(Cs,{open:r,onClose:b,title:c?"Akun, Family Tree & Keamanan":"Masuk atau Daftar Family Tree",subtitle:c?"Kelola sesi aktif, buat Family Tree baru, atau ubah password akun Anda.":"Setiap Family Tree memiliki pemilik (Owner) dan grup akses RBAC terpisah.",size:"sm",children:c?l.jsxs("div",{className:"auth-modal-body",children:[l.jsxs("div",{className:"auth-profile-card",children:[l.jsxs("div",{className:"auth-profile-top",children:[l.jsxs("div",{children:[l.jsx("strong",{children:c.user.nama}),l.jsxs("div",{className:"auth-username",children:["@",c.user.username,c.user.email?` · ${c.user.email}`:" · Email pemulihan belum diatur",c.user.isAppOwner&&" · App Owner"]})]}),u&&ba&&l.jsxs("span",{className:`badge role-badge role-${u.role}`,children:[l.jsx(pd,{size:12})," ",ba.roleLabel]})]}),u?l.jsxs("ul",{className:"auth-perm-list",children:[l.jsxs("li",{children:["Silsilah aktif: ",l.jsx("strong",{children:u.familyName})," (",u.maxGenerations===0?"Generasi tanpa batas":`Maks. ${u.maxGenerations} generasi`,")"]}),l.jsxs("li",{children:["Tambah & edit anggota:"," ",l.jsx("strong",{children:ba!=null&&ba.canCreateOrEdit?"Diizinkan":"Tidak"})]}),l.jsxs("li",{children:["Hapus anggota & kelola grup akses:"," ",l.jsx("strong",{children:ba!=null&&ba.canManageUsers?"Diizinkan":"Admin/Owner"})]})]}):l.jsx("p",{className:"field-hint",children:"Anda belum tergabung di Family Tree mana pun. Buat Family Tree baru di bawah ini."})]}),Ua&&l.jsx("div",{className:"feedback-banner is-error",role:"alert",children:Ua}),La&&l.jsx("div",{className:"feedback-banner is-success",role:"status",children:La}),(p||c.user.isAppOwner)&&l.jsxs("form",{className:"member-form",onSubmit:W,children:[l.jsxs("h3",{className:"auth-section-title",children:[l.jsx(Zv,{size:14})," Buat Family Tree Baru"]}),l.jsxs("div",{className:"inline-input-action",children:[l.jsx("input",{type:"text",value:da,onChange:K=>Ya(K.target.value),placeholder:"Nama Family Tree baru...","aria-label":"Nama Family Tree baru"}),l.jsxs("button",{type:"submit",className:"btn btn-secondary btn-sm",disabled:$e,children:[l.jsx(ji,{size:14})," Buat"]})]})]}),l.jsxs("form",{className:"member-form",onSubmit:ua,children:[l.jsxs("h3",{className:"auth-section-title",children:[l.jsx(xu,{size:14})," Profil & Email Pemulihan Lupa Password"]}),l.jsxs("div",{className:"form-grid-2",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:"auth-profile-nama",children:"Nama Lengkap"}),l.jsx("input",{id:"auth-profile-nama",type:"text",required:!0,value:pe,onChange:K=>ve(K.target.value)})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:"auth-profile-email",children:"Email Pemulihan"}),l.jsx("input",{id:"auth-profile-email",type:"email",value:de,onChange:K=>xe(K.target.value),placeholder:"nama@email.com (untuk OTP Lupa Password)"})]})]}),l.jsx("div",{className:"modal-footer",children:l.jsx("button",{type:"submit",className:"btn btn-secondary btn-sm",disabled:$e,children:"Simpan Profil & Email"})})]}),l.jsxs("form",{className:"member-form",onSubmit:Ue,children:[l.jsxs("h3",{className:"auth-section-title",children:[l.jsx(wl,{size:14})," Ganti Password Saya"]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-current-password",children:["Password Saat Ini ",l.jsx("span",{className:"req",children:"*"})]}),l.jsxs("div",{className:"password-input-wrap",children:[l.jsx("input",{id:"auth-current-password",name:"current-password",type:aa?"text":"password",autoComplete:"current-password",enterKeyHint:"next",required:!0,value:pa,onChange:K=>sa(K.target.value)}),l.jsx("button",{type:"button",className:"password-toggle-btn",onClick:()=>wa(K=>!K),"aria-label":aa?"Sembunyikan password":"Tampilkan password",children:aa?l.jsx(jl,{size:16}):l.jsx(ht,{size:16})})]})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-new-password",children:["Password Baru (min. 8 karakter) ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:"auth-new-password",name:"new-password",type:aa?"text":"password",autoComplete:"new-password",enterKeyHint:"done",required:!0,minLength:8,value:We,onChange:K=>Be(K.target.value)})]}),l.jsxs("div",{className:"modal-footer auth-footer-split",children:[l.jsxs("button",{type:"button",className:"btn btn-danger-ghost",disabled:$e,onClick:$a,children:[l.jsx(f0,{size:15})," Keluar"]}),l.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:$e,children:[l.jsx(wl,{size:15})," ",$e?"Menyimpan...":"Simpan Password Baru"]})]})]})]}):l.jsxs("div",{className:"auth-modal-body",children:[l.jsxs("div",{className:"segmented-inline auth-mode-switch",role:"tablist","aria-label":"Mode akun",children:[l.jsxs("button",{type:"button",role:"tab","aria-selected":J==="login",className:J==="login"?"is-active":"",onClick:()=>{Q("login"),Ne(null)},children:[l.jsx(_s,{size:13})," Masuk"]}),p&&l.jsxs("button",{type:"button",role:"tab","aria-selected":J==="register",className:J==="register"?"is-active":"",onClick:()=>{Q("register"),Ne(null)},children:[l.jsx(ji,{size:13})," Daftar Family Tree"]}),l.jsxs("button",{type:"button",role:"tab","aria-selected":J==="bootstrap",className:J==="bootstrap"?"is-active":"",onClick:()=>{Q("bootstrap"),Ne(null),Ke(null)},children:[l.jsx(xd,{size:13})," Setup App Owner"]})]}),Ua&&l.jsx("div",{className:"feedback-banner is-error",role:"alert",children:Ua}),La&&l.jsx("div",{className:"feedback-banner is-success",role:"status",children:La}),J==="login"&&l.jsxs("form",{className:"member-form",onSubmit:gn,children:[l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-login-username",children:["Username ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:"auth-login-username",name:"username",type:"text",autoComplete:"username",spellCheck:!1,autoCapitalize:"none",autoCorrect:"off",enterKeyHint:"next",required:!0,value:q,onChange:K=>D(K.target.value),placeholder:"Contoh: raka"})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-login-password",children:["Password ",l.jsx("span",{className:"req",children:"*"})]}),l.jsxs("div",{className:"password-input-wrap",children:[l.jsx("input",{id:"auth-login-password",name:"password",type:ne?"text":"password",autoComplete:"current-password",enterKeyHint:"done",required:!0,value:z,onChange:K=>he(K.target.value),placeholder:"Masukkan password Anda"}),l.jsx("button",{type:"button",className:"password-toggle-btn",onClick:()=>ce(K=>!K),"aria-label":ne?"Sembunyikan password":"Tampilkan password",children:ne?l.jsx(jl,{size:16}):l.jsx(ht,{size:16})})]}),l.jsx("div",{className:"auth-forgot-row",children:l.jsxs("button",{type:"button",className:"inline-link-btn",onClick:()=>{O(q),Ne(null),Ke(null),Q("forgot")},children:[l.jsx(wl,{size:12})," Lupa Password?"]})})]}),l.jsxs("p",{className:"field-hint",children:["Token sesi hanya disimpan sementara di ",l.jsx("code",{children:"sessionStorage"})," dan otomatis terhapus saat tab ditutup."]}),l.jsxs("div",{className:"modal-footer",children:[l.jsx("button",{type:"button",className:"btn btn-secondary",onClick:b,children:"Batal"}),l.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:$e,children:[l.jsx(_s,{size:15})," ",$e?"Memeriksa...":"Masuk"]})]})]}),J==="register"&&l.jsxs("form",{className:"member-form",onSubmit:Sa,children:[l.jsxs("p",{className:"field-hint",children:["Buat akun baru sekaligus ruang ",l.jsx("strong",{children:"Family Tree"})," milik Anda sendiri. Batas awal:"," ",l.jsx("strong",{children:y===0?"Tanpa Batas":`${y} generasi`})," ","(dapat diubah oleh App Owner)."]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-reg-family",children:["Nama Family Tree / Keluarga ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:"auth-reg-family",name:"familyName",type:"text",autoComplete:"organization",enterKeyHint:"next",required:!0,minLength:2,value:ae,onChange:K=>re(K.target.value),placeholder:"Contoh: Keluarga Besar Wijaya"})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-reg-nama",children:["Nama Pemilik (Owner) ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:"auth-reg-nama",name:"fullname",type:"text",autoComplete:"name",enterKeyHint:"next",required:!0,value:le,onChange:K=>Z(K.target.value),placeholder:"Contoh: Hendra Wijaya"})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-reg-username",children:["Username ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:"auth-reg-username",name:"username",type:"text",autoComplete:"username",spellCheck:!1,autoCapitalize:"none",autoCorrect:"off",enterKeyHint:"next",required:!0,minLength:3,value:q,onChange:K=>D(K.target.value),placeholder:"Minimal 3 karakter, tanpa spasi"})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:"auth-reg-email",children:"Email Pemulihan Password (opsional)"}),l.jsx("input",{id:"auth-reg-email",name:"email",type:"email",autoComplete:"email",enterKeyHint:"next",value:ie,onChange:K=>X(K.target.value),placeholder:"nama@email.com (untuk reset mandiri via OTP)"})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-reg-password",children:["Password Baru ",l.jsx("span",{className:"req",children:"*"})]}),l.jsxs("div",{className:"password-input-wrap",children:[l.jsx("input",{id:"auth-reg-password",name:"new-password",type:ne?"text":"password",autoComplete:"new-password",enterKeyHint:"done",required:!0,minLength:8,value:z,onChange:K=>he(K.target.value),placeholder:"Minimal 8 karakter"}),l.jsx("button",{type:"button",className:"password-toggle-btn",onClick:()=>ce(K=>!K),"aria-label":ne?"Sembunyikan password":"Tampilkan password",children:ne?l.jsx(jl,{size:16}):l.jsx(ht,{size:16})})]})]}),l.jsxs("div",{className:"modal-footer",children:[l.jsx("button",{type:"button",className:"btn btn-secondary",onClick:b,children:"Batal"}),l.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:$e,children:[l.jsx(ji,{size:15})," ",$e?"Mendaftarkan...":"Daftar Family Tree"]})]})]}),J==="bootstrap"&&l.jsxs("form",{className:"member-form",onSubmit:k,children:[l.jsxs("p",{className:"field-hint",children:["Hanya berjalan sekali saat database masih kosong untuk membuat akun"," ",l.jsx("strong",{children:"App Owner"})," (pengelola utama batas generasi & folder Google Drive)."]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-bootstrap-nama",children:["Nama Lengkap App Owner ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:"auth-bootstrap-nama",name:"fullname",type:"text",autoComplete:"name",enterKeyHint:"next",required:!0,value:le,onChange:K=>Z(K.target.value),placeholder:"Contoh: Raka Pratama"})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-bootstrap-username",children:["Username App Owner ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:"auth-bootstrap-username",name:"username",type:"text",autoComplete:"username",spellCheck:!1,autoCapitalize:"none",autoCorrect:"off",enterKeyHint:"next",required:!0,minLength:3,value:q,onChange:K=>D(K.target.value),placeholder:"Minimal 3 karakter, mis. raka"})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:"auth-bootstrap-email",children:"Email Pemulihan Password App Owner (opsional)"}),l.jsx("input",{id:"auth-bootstrap-email",name:"email",type:"email",autoComplete:"email",enterKeyHint:"next",value:ie,onChange:K=>X(K.target.value),placeholder:"admin@email.com (untuk reset mandiri via OTP)"})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-bootstrap-password",children:["Password Baru ",l.jsx("span",{className:"req",children:"*"})]}),l.jsxs("div",{className:"password-input-wrap",children:[l.jsx("input",{id:"auth-bootstrap-password",name:"new-password",type:ne?"text":"password",autoComplete:"new-password",enterKeyHint:"next",required:!0,minLength:8,value:z,onChange:K=>he(K.target.value),placeholder:"Minimal 8 karakter"}),l.jsx("button",{type:"button",className:"password-toggle-btn",onClick:()=>ce(K=>!K),"aria-label":ne?"Sembunyikan password":"Tampilkan password",children:ne?l.jsx(jl,{size:16}):l.jsx(ht,{size:16})})]})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:"auth-bootstrap-family",children:"Nama Family Tree Pertama (opsional)"}),l.jsx("input",{id:"auth-bootstrap-family",name:"familyName",type:"text",value:ae,onChange:K=>re(K.target.value),placeholder:"Contoh: Keluarga Besar Santoso"})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:"auth-bootstrap-folder",children:"ID Folder Google Drive (opsional)"}),l.jsx("input",{id:"auth-bootstrap-folder",name:"dataFolderId",type:"text",value:se,onChange:K=>Se(K.target.value),placeholder:"Kosongkan untuk membuat folder FamilyTree_Data otomatis"})]}),l.jsxs("div",{className:"modal-footer",children:[l.jsx("button",{type:"button",className:"btn btn-secondary",onClick:b,children:"Batal"}),l.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:$e,children:[l.jsx(md,{size:15})," ",$e?"Menyiapkan...":"Buat Akun App Owner"]})]})]}),J==="forgot"&&l.jsxs("div",{className:"member-form",children:[l.jsxs("div",{className:"auth-forgot-header",children:[l.jsxs("h3",{className:"auth-section-title",children:[l.jsx(wl,{size:14})," Lupa Password Akun"]}),l.jsx("button",{type:"button",className:"inline-link-btn",onClick:()=>{Q("login"),Ne(null),Ke(null)},children:"Kembali ke Masuk"})]}),l.jsxs("div",{className:"backup-scope-group",role:"tablist","aria-label":"Metode pemulihan",children:[l.jsxs("button",{type:"button",role:"tab","aria-selected":me==="otp",className:`backup-scope-pill ${me==="otp"?"is-active":""}`,onClick:()=>{Ie("otp"),Ne(null),Ke(null)},children:[l.jsx(xu,{size:13})," Reset Mandiri (OTP Email)"]}),l.jsxs("button",{type:"button",role:"tab","aria-selected":me==="support",className:`backup-scope-pill ${me==="support"?"is-active":""}`,onClick:()=>{Ie("support"),Ne(null),Ke(null)},children:[l.jsx(pd,{size:13})," Minta Reset Admin / App Owner"]})]}),me==="otp"?l.jsxs(l.Fragment,{children:[l.jsxs("form",{className:"member-form",onSubmit:Re,children:[l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-forgot-id",children:["Username atau Email Pemulihan ",l.jsx("span",{className:"req",children:"*"})]}),l.jsxs("div",{className:"inline-input-action",children:[l.jsx("input",{id:"auth-forgot-id",type:"text",autoComplete:"username",required:!0,value:Ee,onChange:K=>O(K.target.value),placeholder:"Contoh: raka atau raka@email.com"}),l.jsx("button",{type:"submit",className:"btn btn-secondary btn-sm",disabled:$e,children:$e&&!L?"Mengirim...":L?"Kirim Ulang OTP":"Kirim Kode OTP"})]})]}),!L&&l.jsx("div",{className:"auth-forgot-row",children:l.jsx("button",{type:"button",className:"inline-link-btn",onClick:()=>G(!0),children:"Sudah menerima kode OTP 6 digit? Masukkan di sini"})})]}),L&&l.jsxs("form",{className:"member-form",onSubmit:je,children:[l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-forgot-otp",children:["Kode OTP (6 digit) ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:"auth-forgot-otp",type:"text",inputMode:"numeric",pattern:"\\d{6}",maxLength:6,required:!0,value:te,onChange:K=>ue(K.target.value.replace(/\D+/g,"")),placeholder:"Masukkan 6 digit dari email"})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-forgot-newpw",children:["Password Baru (min. 8 karakter) ",l.jsx("span",{className:"req",children:"*"})]}),l.jsxs("div",{className:"password-input-wrap",children:[l.jsx("input",{id:"auth-forgot-newpw",type:we?"text":"password",autoComplete:"new-password",required:!0,minLength:8,value:Y,onChange:K=>B(K.target.value),placeholder:"Minimal 8 karakter"}),l.jsx("button",{type:"button",className:"password-toggle-btn",onClick:()=>S(K=>!K),"aria-label":we?"Sembunyikan password":"Tampilkan password",children:we?l.jsx(jl,{size:16}):l.jsx(ht,{size:16})})]})]}),l.jsxs("div",{className:"modal-footer",children:[l.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>Q("login"),children:"Batal"}),l.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:$e,children:[l.jsx(wl,{size:15})," ",$e?"Memverifikasi...":"Reset Password"]})]})]})]}):l.jsxs("form",{className:"member-form",onSubmit:Re,children:[l.jsx("p",{className:"field-hint",children:"Gunakan jalur ini bila akun Anda belum memiliki email pemulihan. Pengelola / App Owner akan membantu mereset password melalui panel manajemen akses."}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-sup-id",children:["Username / Nama Akun ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:"auth-sup-id",type:"text",required:!0,value:Ee,onChange:K=>O(K.target.value),placeholder:"Mis: raka"})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:"auth-sup-contact",children:["Email atau No. Handphone Aktif ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:"auth-sup-contact",type:"text",required:!0,value:V,onChange:K=>F(K.target.value),placeholder:"Agar Admin/Owner dapat menghubungi Anda"})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:"auth-sup-note",children:"Keterangan / Nama Family Tree (opsional)"}),l.jsx("textarea",{id:"auth-sup-note",rows:2,value:_,onChange:K=>ee(K.target.value),placeholder:"Sebutkan nama Family Tree Anda untuk mempercepat verifikasi..."})]}),l.jsxs("div",{className:"modal-footer",children:[l.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>Q("login"),children:"Batal"}),l.jsx("button",{type:"submit",className:"btn btn-primary",disabled:$e,children:$e?"Mengirim...":"Kirim Permintaan Reset"})]})]})]})]})})}const sg=["Pertanyaan Umum","Tambah Kuota Generasi","Konfirmasi Donasi","Kendala Teknis","Lainnya"];function j1({open:r,onClose:d,storageMode:c,scriptUrl:u,authSession:m,activeFamily:y,chatLinkUrl:p="",onOpenSettings:b}){const I=j.useId(),[w,x]=j.useState(sg[0]),[g,T]=j.useState(""),[J,Q]=j.useState(""),[q,D]=j.useState(""),[le,Z]=j.useState(""),[ie,X]=j.useState(!1),[ae,re]=j.useState(null),[se,Se]=j.useState(null);j.useEffect(()=>{r&&(T((m==null?void 0:m.user.nama)??""),re(null),Se(null))},[r,m==null?void 0:m.user.nama]);const z=p&&/^https:\/\/(chat\.google\.com|mail\.google\.com)\//i.test(p.trim())?p.trim():"",he=c==="google-sheets-script"&&!!u.trim(),ne=async ce=>{if(ce.preventDefault(),re(null),Se(null),!he){re("Hubungkan URL Web App Google Apps Script terlebih dahulu agar pesan dapat dikirim ke Google Chat & Email.");return}if(!g.trim()){re("Nama pengirim wajib diisi.");return}if(!m&&!J.trim()){re("Email atau nomor handphone wajib diisi agar tim kami dapat membalas.");return}if(q.trim().length<3){re("Subjek minimal 3 karakter.");return}if(le.trim().length<5){re("Isi pesan minimal 5 karakter.");return}X(!0);try{const me=await Mk(u,{sessionToken:m==null?void 0:m.token,familyId:y==null?void 0:y.familyId,pengirimNama:g,kontakPengirim:J,kategori:w,subjek:q,pesan:le});Se(me),D(""),Z("")}catch(me){re(me instanceof Error?me.message:"Gagal mengirim pesan Hubungi Kami.")}finally{X(!1)}};return l.jsx(Cs,{open:r,onClose:d,title:"Hubungi Kami — Dukungan & Google Chat",subtitle:"Kirim pertanyaan, permintaan tambah kuota generasi, atau kendala langsung ke pengelola aplikasi.",size:"md",children:l.jsxs("div",{className:"auth-modal-body",children:[z&&l.jsxs("div",{className:"contact-chat-banner",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"Butuh respons cepat via Google Chat?"}),l.jsx("p",{children:"Anda dapat langsung membuka ruang/percakapan Google Chat resmi pengelola."})]}),l.jsxs("a",{href:z,target:"_blank",rel:"noopener noreferrer",className:"btn btn-secondary btn-sm",children:[l.jsx(hd,{size:14})," Buka Google Chat ",l.jsx($v,{size:12})]})]}),!he&&l.jsxs("div",{className:"feedback-banner is-error",children:["Mode lokal aktif: untuk mengirim form ke Google Chat Webhook, Email, dan"," ",l.jsx("code",{children:"SupportInbox"}),", hubungkan URL Web App di menu"," ",l.jsx("button",{type:"button",className:"inline-link-btn",onClick:()=>{d(),b==null||b()},children:"Database / Sheets"}),"."]}),ae&&l.jsx("div",{className:"feedback-banner is-error",role:"alert",children:ae}),se&&l.jsxs("div",{className:"feedback-banner is-success",role:"status",children:[l.jsx("div",{children:l.jsxs("strong",{children:[l.jsx(og,{size:14,style:{verticalAlign:"text-bottom"}})," Pesan terkirim! Tiket: ",l.jsx("code",{children:se.ticketId})," (",se.waktu,")"]})}),l.jsxs("div",{className:"contact-delivery-badges",children:[l.jsx("span",{className:"badge badge-gen",children:"Tersimpan di SupportInbox"}),se.deliveredChannels.googleChat&&l.jsxs("span",{className:"badge gender-male",children:[l.jsx(hd,{size:11})," Diteruskan ke Google Chat"]}),se.deliveredChannels.email&&l.jsxs("span",{className:"badge role-badge role-owner",children:[l.jsx(xu,{size:11})," Notifikasi Email Terkirim"]})]})]}),l.jsxs("form",{className:"member-form",onSubmit:ce=>void ne(ce),children:[m&&l.jsx("div",{className:"form-banner",children:l.jsxs("span",{children:["Pengirim: ",l.jsx("strong",{children:m.user.nama})," (@",m.user.username,")",y?` · ${y.familyName} (${y.familyId})`:""]})}),l.jsxs("div",{className:"form-grid-2",children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:`${I}-kategori`,children:"Kategori"}),l.jsx("select",{id:`${I}-kategori`,name:"kategori",value:w,onChange:ce=>x(ce.target.value),children:sg.map(ce=>l.jsx("option",{value:ce,children:ce},ce))})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:`${I}-nama`,children:["Nama Pengirim ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:`${I}-nama`,name:"pengirimNama",type:"text",autoComplete:"name",required:!0,value:g,onChange:ce=>T(ce.target.value),placeholder:"Nama lengkap Anda"})]})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:`${I}-kontak`,children:["Email atau No. Handphone ",m?"(opsional)":l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:`${I}-kontak`,name:"kontakPengirim",type:"text",autoComplete:"email",required:!m,value:J,onChange:ce=>Q(ce.target.value),placeholder:"Untuk balasan dari tim dukungan (mis. nama@email.com / 0812...)"})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:`${I}-subjek`,children:["Subjek ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("input",{id:`${I}-subjek`,name:"subjek",type:"text",required:!0,minLength:3,maxLength:140,value:q,onChange:ce=>D(ce.target.value),placeholder:"Ringkasan topik pesan Anda"})]}),l.jsxs("div",{className:"field",children:[l.jsxs("label",{htmlFor:`${I}-pesan`,children:["Pesan ",l.jsx("span",{className:"req",children:"*"})]}),l.jsx("textarea",{id:`${I}-pesan`,name:"pesan",rows:4,required:!0,minLength:5,maxLength:2e3,value:le,onChange:ce=>Z(ce.target.value),placeholder:"Tuliskan pertanyaan, detail kendala, atau permintaan Anda secara lengkap..."})]}),l.jsxs("div",{className:"modal-footer",children:[l.jsx("button",{type:"button",className:"btn btn-secondary",onClick:d,children:"Tutup"}),l.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:ie||!he,children:[l.jsx(M0,{size:14})," ",ie?"Mengirim...":"Kirim Pesan"]})]})]})]})})}const ku="family-tree-color-scheme";function w1(){try{const r=localStorage.getItem(ku);if(r==="light"||r==="dark")return r}catch{}return"system"}function rg(r){const d=document.querySelector('meta[name="color-scheme"]');d&&(d.content=r==="system"?"light dark":r)}function N1(){const[r,d]=j.useState(()=>Xk(mu)),[c,u]=j.useState(()=>ok(r.scriptUrl)),[m,y]=j.useState(()=>r.mode==="google-sheets-script"?[]:$k()??Vp),[p,b]=j.useState("diagram"),[I,w]=j.useState("vertical"),[x,g]=j.useState(null),[T,J]=j.useState(null),[Q,q]=j.useState(!0),[D,le]=j.useState(""),[Z,ie]=j.useState(!1),[X,ae]=j.useState(null),[re,se]=j.useState({open:!1}),[Se,z]=j.useState(!1),[he,ne]=j.useState(null),[ce,me]=j.useState({state:"idle"}),[Ie,Ee]=j.useState(null),[O,L]=j.useState(()=>w1()),[G,te]=j.useState({open:!1}),[ue,Y]=j.useState({allowPublicSignup:!0,defaultMaxGenerations:3,chatLinkUrl:""}),B=j.useMemo(()=>!c||c.families.length===0?null:c.families.find(k=>k.familyId===c.activeFamilyId)??c.families[0],[c]),we=j.useMemo(()=>yg(r.mode,(B==null?void 0:B.role)??null),[r.mode,B]),S=j.useMemo(()=>r.mode!=="google-sheets-script"||!r.scriptUrl||!c||!B?null:{scriptUrl:r.scriptUrl,sessionToken:c.token,familyId:B.familyId},[r.mode,r.scriptUrl,c,B]),V=r.mode==="google-sheets-script"&&B?B.familyName:r.familyName,F=r.mode==="google-sheets-script"&&B?B.logoFotoRef:r.logoFotoRef,_=j.useRef(null),ee=j.useCallback(k=>{Ee(k),_.current&&window.clearTimeout(_.current),_.current=window.setTimeout(()=>Ee(null),3600)},[]);j.useEffect(()=>{if(r.mode==="google-sheets-script"){eg();return}Kk(m)},[m,r.mode]),j.useEffect(()=>{Qk(r)},[r]),j.useEffect(()=>{rg(O)},[O]),j.useEffect(()=>{const k=W=>{if(W.key===ku){const Ue=W.newValue==="light"||W.newValue==="dark"?W.newValue:"system";L(Ue)}};return window.addEventListener("storage",k),()=>window.removeEventListener("storage",k)},[]);const pe=k=>{L(k);try{k==="system"?localStorage.removeItem(ku):localStorage.setItem(ku,k)}catch{}rg(k)},ve=j.useMemo(()=>Q0(m,I),[m,I]),de=j.useMemo(()=>{const k=new Map;return ve.nodes.forEach(W=>k.set(W.member.id,W.generation)),k},[ve.nodes]),xe=j.useMemo(()=>m.find(k=>k.id===x)??null,[m,x]),da=j.useMemo(()=>{let k=0,W=0,Ue=0;for(const Re of m)Re.jenisKelamin==="L"&&(k+=1),Re.jenisKelamin==="P"&&(W+=1),Re.statusHidup==="hidup"&&(Ue+=1);return{total:m.length,generations:ve.maxGeneration,male:k,female:W,living:Ue}},[m,ve.maxGeneration]),Ya=j.useMemo(()=>{const k=D.trim().toLowerCase();return k?m.filter(W=>W.nama.toLowerCase().includes(k)||W.panggilan&&W.panggilan.toLowerCase().includes(k)||W.tempatLahir&&W.tempatLahir.toLowerCase().includes(k)||W.alamatDomisili&&W.alamatDomisili.toLowerCase().includes(k)||W.email&&W.email.toLowerCase().includes(k)||W.handphone&&W.handphone.toLowerCase().includes(k)||W.id.toLowerCase().includes(k)).slice(0,8):[]},[m,D]),pa=j.useCallback(()=>{bg(),eg(),yd(),u(null),y([]),g(null),d(k=>k.mode==="google-sheets-script"?{...k,familyName:mu,logoFotoRef:void 0,lastSyncedAt:void 0}:k)},[]),sa=j.useCallback(()=>{pa(),ee("Sesi berakhir, silakan masuk kembali."),te({open:!0,tab:"login"})},[pa,ee]),We=j.useCallback(async()=>{if(c&&r.scriptUrl)try{await kg(r.scriptUrl,c.token)}catch{}pa(),ee("Anda telah keluar dan data lokal sementara dibersihkan.")},[c,r.scriptUrl,pa,ee]),Be=j.useRef(null);j.useEffect(()=>{r.mode!=="google-sheets-script"||!r.scriptUrl||Be.current!==r.scriptUrl&&(Be.current=r.scriptUrl,vg(r.scriptUrl).then(k=>{Y({allowPublicSignup:k.allowPublicSignup,defaultMaxGenerations:k.defaultMaxGenerations,chatLinkUrl:k.chatLinkUrl})}).catch(()=>{}))},[r.mode,r.scriptUrl]);const aa=j.useCallback(async(k,W,Ue,Re)=>{me({state:"syncing",message:"Memuat dari Google Sheets..."});try{const je=await bu(k,W,Ue);(Re==null?void 0:Re.preserveIfRemoteEmpty)&&je.members.length===0||y(je.members),d($a=>({...$a,familyName:je.familyName||$a.familyName||mu,logoFotoRef:je.logoFotoRef,lastSyncedAt:je.updatedAt??new Date().toISOString()})),me({state:"synced",message:"Tersinkron"}),Re!=null&&Re.silent||ee(`Dimuat ${je.members.length} anggota dari "${je.familyName||"Google Sheets"}".`)}catch(je){if(je instanceof zn&&je.code==="UNAUTHORIZED"){sa();return}me({state:"error",message:je instanceof Error?je.message:"Gagal memuat dari Google Sheets"}),Re!=null&&Re.silent||ee("Gagal memuat dari Google Sheets. Periksa pengaturan koneksi.")}},[sa,ee]),wa=j.useRef(null);j.useEffect(()=>{r.mode!=="google-sheets-script"||!r.scriptUrl||!c||wa.current!==c.token&&(wa.current=c.token,pk(r.scriptUrl,c.token).then(k=>{var Re,je;const W=((Re=k.families.find(ua=>ua.familyId===c.activeFamilyId))==null?void 0:Re.familyId)??((je=k.families[0])==null?void 0:je.familyId),Ue={...c,user:k.user,families:k.families,activeFamilyId:W};ki(Ue),u(Ue),W&&aa(r.scriptUrl,c.token,W,{silent:!0})}).catch(k=>{k instanceof zn&&k.code==="UNAUTHORIZED"&&sa()}))},[r.mode,r.scriptUrl,c,sa,aa]);const $e=k=>{if(!c||!r.scriptUrl)return;const W={...c,activeFamilyId:k};ki(W),u(W),g(null),aa(r.scriptUrl,c.token,k)},Xe=async()=>{if(r.mode==="google-sheets-script"&&r.scriptUrl){if(!c||!B){ee("Masuk terlebih dahulu untuk memuat data dari Google Sheets."),te({open:!0,tab:"login"});return}await aa(r.scriptUrl,c.token,B.familyId)}else if(r.mode==="google-sheets-csv"&&r.csvUrl){me({state:"syncing",message:"Memuat CSV..."});try{const k=await jg(r.csvUrl);y(k.members),me({state:"synced",message:"CSV terbaru dimuat"}),ee(`Dimuat ${k.members.length} anggota dari Google Sheets CSV.`)}catch(k){me({state:"error",message:k instanceof Error?k.message:"Gagal memuat CSV"})}}},Ua=(k,W,Ue)=>{if(!we.canCreateOrEdit){const K="Akses ditolak: Anda sedang dalam mode baca-saja.";return ee(K),K}const Re=m.some(K=>K.id===k.id);let je=Re?m.map(K=>K.id===k.id?k:K):[...m,k];if(Re){const K=m.find(be=>be.id===k.id);if(K){const be=K.pasanganIds.filter(_e=>!k.pasanganIds.includes(_e));be.length>0&&(je=je.map(_e=>be.includes(_e.id)?{..._e,pasanganIds:_e.pasanganIds.filter(yn=>yn!==k.id)}:_e))}}W&&(je=je.map(K=>K.id!==W.childId?K:W.role==="ayah"?{...K,ayahId:k.id}:{...K,ibuId:k.id}));const ua=Tl(je);if(r.mode==="google-sheets-script"&&B&&B.maxGenerations>0){const K=uk(ua,B.maxGenerations);if(K.exceeded)return`Batas maksimal ${B.maxGenerations} generasi untuk "${B.familyName}" tercapai (hasil menjadi ${K.depth} generasi).`}const $a=new Map(m.map(K=>[K.id,K])),ba=ua.filter(K=>{const be=$a.get(K.id);return!be||JSON.stringify(be)!==JSON.stringify(K)});return y(ua),g(k.id),J({memberId:k.id,nonce:Date.now()}),ee(Re?`Data ${k.nama} diperbarui.`:`${k.nama} ditambahkan ke silsilah.`),r.mode==="google-sheets-script"&&r.scriptUrl&&c&&B&&(async()=>{me({state:"syncing",message:"Menyinkronkan ke Google Sheets..."});try{let be;if(ba.length>0&&(be=(await bk(r.scriptUrl,c.token,B.familyId,ba)).updatedAt),Ue){me({state:"syncing",message:"Mengunggah foto ke folder Picture..."});const _e=await yu(Ue,512,.85),yn=await Nd(r.scriptUrl,c.token,B.familyId,{targetType:"member",targetId:k.id,mimeType:_e.mimeType,base64Data:_e.base64Data});Ng(B.familyId,yn.fileId,_e.previewUrl),y($t=>$t.map(Rn=>Rn.id===k.id?{...Rn,fotoUrl:yn.fotoRef}:Rn)),ee(`Foto ${k.nama} tersimpan privat di Picture/${yn.fileName}.`)}d(_e=>({..._e,lastSyncedAt:be??new Date().toISOString()})),me({state:"synced",message:"Tersinkron ke Google Sheets"})}catch(be){if(be instanceof zn&&be.code==="UNAUTHORIZED"){sa();return}me({state:"error",message:be instanceof Error?be.message:"Gagal sinkronisasi Google Sheets"}),ee(be instanceof Error?be.message:"Perubahan tersimpan lokal, namun gagal sinkron ke Google Sheets.")}})(),null},Ne=k=>{if(!we.canDelete){ne(null),ee("Hanya Owner atau Admin yang diizinkan menghapus anggota.");return}const W=new Map(m.map(je=>[je.id,je])),Ue=m.filter(je=>je.id!==k.id).map(je=>({...je,ayahId:je.ayahId===k.id?void 0:je.ayahId,ibuId:je.ibuId===k.id?void 0:je.ibuId,pasanganIds:je.pasanganIds.filter(ua=>ua!==k.id)})),Re=Ue.filter(je=>{const ua=W.get(je.id);return ua&&JSON.stringify(ua)!==JSON.stringify(je)});y(Ue),ne(null),x===k.id&&g(null),ee(`${k.nama} telah dihapus dari silsilah.`),r.mode==="google-sheets-script"&&r.scriptUrl&&c&&B&&(me({state:"syncing",message:"Menghapus di Google Sheets..."}),vk(r.scriptUrl,c.token,B.familyId,k.id,Re).then(je=>{d(ua=>({...ua,lastSyncedAt:je.updatedAt??new Date().toISOString()})),me({state:"synced",message:"Tersinkron ke Google Sheets"})}).catch(je=>{if(je instanceof zn&&je.code==="UNAUTHORIZED"){sa();return}me({state:"error",message:je instanceof Error?je.message:"Gagal menghapus di Google Sheets"}),ee("Penghapusan tersimpan lokal, namun gagal sinkron ke Google Sheets.")}))},La=k=>{g(k),b("diagram"),J({memberId:k,nonce:Date.now()})},Ke=(k,W)=>{ae({mode:"create",quickAdd:{kind:k,anchor:W}})},ya=()=>{var k;return O==="dark"?!0:O==="light"?!1:((k=window.matchMedia)==null?void 0:k.call(window,"(prefers-color-scheme: dark)").matches)??!1},gn=()=>{const k=gg(ve,V,ya()),W=(V||"family-tree").toLowerCase().replace(/[^a-z0-9]+/g,"-");gu(`${W}-diagram.svg`,k,"image/svg+xml;charset=utf-8"),ee("Diagram vektor SVG berhasil diunduh.")},Sa=async()=>{try{await sk(ve,V,ya()),ee("Diagram gambar PNG berhasil diunduh.")}catch(k){ee(k instanceof Error?k.message:"Gagal mengekspor gambar PNG.")}};return l.jsxs("div",{className:"app-shell",children:[l.jsxs("header",{className:"app-header",children:[l.jsxs("div",{className:"brand-block",children:[l.jsx("div",{className:`brand-mark ${F?"has-logo":""}`,"aria-hidden":"true",children:F?l.jsx(Ti,{fotoUrl:F,fallbackText:Nl(V),photoContext:S}):l.jsx(ji,{size:20})}),l.jsxs("div",{className:"brand-text",children:[l.jsx("span",{className:"brand-kicker",children:"Family Tree"}),r.mode==="google-sheets-script"&&c&&c.families.length>1?l.jsx("select",{className:"family-switcher-select","aria-label":"Pilih Family Tree aktif",value:(B==null?void 0:B.familyId)??"",onChange:k=>$e(k.target.value),children:c.families.map(k=>l.jsxs("option",{value:k.familyId,children:[k.familyName," (",k.role,")"]},k.familyId))}):l.jsx("h1",{className:"brand-title",children:V})]})]}),l.jsxs("div",{className:"header-search",children:[l.jsx(U0,{size:15,className:"search-icon","aria-hidden":"true"}),l.jsx("input",{type:"search",value:D,placeholder:"Cari anggota, panggilan, kota, atau kontak...","aria-label":"Cari anggota keluarga",onFocus:()=>ie(!0),onBlur:()=>setTimeout(()=>ie(!1),160),onChange:k=>le(k.target.value)}),D&&l.jsx("button",{type:"button",className:"search-clear",onClick:()=>le(""),"aria-label":"Hapus pencarian",children:l.jsx(Nu,{size:14})}),Z&&D.trim()!==""&&l.jsx("div",{className:"search-dropdown",role:"listbox","aria-label":"Hasil pencarian anggota",children:Ya.length===0?l.jsxs("div",{className:"search-empty",children:["Tidak ditemukan anggota “",D,"”."]}):Ya.map(k=>l.jsxs("button",{type:"button",className:"search-result-item",onMouseDown:W=>W.preventDefault(),onClick:()=>{La(k.id),le(""),ie(!1)},children:[l.jsxs("div",{children:[l.jsx("strong",{children:k.nama}),k.panggilan&&l.jsxs("span",{className:"search-nick",children:[" · “",k.panggilan,"”"]})]}),l.jsxs("span",{className:"badge badge-gen",children:["G",de.get(k.id)??"?"]})]},k.id))})]}),l.jsxs("div",{className:"header-actions",children:[l.jsxs("div",{className:"view-switch",role:"tablist","aria-label":"Mode tampilan",children:[l.jsxs("button",{type:"button",role:"tab","aria-selected":p==="diagram",className:p==="diagram"?"is-active":"",onClick:()=>b("diagram"),children:[l.jsx(Su,{size:15}),l.jsx("span",{children:"Diagram"})]}),l.jsxs("button",{type:"button",role:"tab","aria-selected":p==="table",className:p==="table"?"is-active":"",onClick:()=>b("table"),children:[l.jsx(B0,{size:15}),l.jsx("span",{children:"Tabel"})]})]}),l.jsxs("div",{className:"db-button-group",children:[l.jsxs("button",{type:"button",className:`btn btn-sheets ${r.mode!=="local"?"is-connected":""}`,onClick:()=>se({open:!0,tab:"apps-script"}),title:"Pengaturan Database Google Sheets & Impor/Ekspor",children:[r.mode==="local"?l.jsx(cg,{size:15}):l.jsx(dg,{size:15}),l.jsx("span",{children:r.mode==="google-sheets-script"?"Google Sheets":r.mode==="google-sheets-csv"?"Sheets CSV":"Database / Sheets"})]}),r.mode!=="local"&&l.jsx("button",{type:"button",className:"icon-btn db-refresh-btn",onClick:()=>void Xe(),title:"Muat ulang data terbaru dari Google Sheets","aria-label":"Muat ulang dari Google Sheets",children:l.jsx(Ai,{size:15,className:ce.state==="syncing"?"spin":""})})]}),r.mode==="google-sheets-script"&&B&&(B.isOwner||B.role==="owner")&&B.donationEnabled!==!1&&l.jsxs("button",{type:"button",className:"btn btn-donation",onClick:()=>se({open:!0,tab:"donation"}),title:"Menu Donasi untuk Owner Family Tree",children:[l.jsx(pu,{size:15}),l.jsx("span",{children:"Donasi"})]}),l.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>z(!0),title:"Hubungi Kami via Google Chat atau Formulir Dukungan",children:[l.jsx(hd,{size:15}),l.jsx("span",{children:"Hubungi Kami"})]}),r.mode==="google-sheets-script"&&l.jsxs("button",{type:"button",className:`btn btn-auth ${c?"is-authenticated":"is-unauthenticated"}`,onClick:()=>te({open:!0,tab:"login"}),title:c?`Masuk sebagai ${c.user.nama} (${we.roleLabel})`:ue.allowPublicSignup?"Masuk atau daftar Family Tree baru":"Masuk ke akun Anda",children:[c?l.jsx(pd,{size:15}):l.jsx(_s,{size:15}),l.jsx("span",{children:c?`${c.user.nama} · ${we.roleLabel}`:ue.allowPublicSignup?"Masuk / Daftar":"Masuk"})]}),we.canCreateOrEdit&&l.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>ae({mode:"create"}),children:[l.jsx(Au,{size:16}),l.jsx("span",{children:"Anggota"})]})]})]}),l.jsxs("div",{className:"stats-bar",children:[l.jsxs("div",{className:"stats-items",children:[l.jsxs("span",{className:"stat-chip",children:[l.jsx(wu,{size:13})," ",l.jsx("strong",{children:da.total})," Anggota"]}),l.jsxs("span",{className:"stat-chip",children:[l.jsx("strong",{children:da.generations}),r.mode==="google-sheets-script"&&B?B.maxGenerations>0?` / ${B.maxGenerations} Generasi`:" Generasi (Tanpa Batas)":" Generasi"]}),l.jsxs("span",{className:"stat-chip",children:[l.jsx("i",{className:"dot dot-male"})," ",l.jsx("strong",{children:da.male})," Laki-laki"]}),l.jsxs("span",{className:"stat-chip",children:[l.jsx("i",{className:"dot dot-female"})," ",l.jsx("strong",{children:da.female})," Perempuan"]}),l.jsxs("span",{className:"stat-chip",children:[l.jsx("strong",{children:da.living})," Masih Hidup"]})]}),l.jsxs("div",{className:"stats-right",children:[ce.state==="syncing"&&l.jsxs("span",{className:"sync-pill is-syncing",children:[l.jsx(Ai,{size:12,className:"spin"})," ",ce.message]}),ce.state==="synced"&&l.jsxs("span",{className:"sync-pill is-synced",children:[l.jsx(og,{size:12})," ",ce.message]}),ce.state==="error"&&l.jsx("span",{className:"sync-pill is-error",children:ce.message}),ce.state==="idle"&&l.jsx("span",{className:"sync-hint",children:r.mode==="local"?'Tersimpan lokal · Klik "Database / Sheets" untuk hubungkan Google Sheets':r.mode==="google-sheets-script"?c?`${we.isReadOnly?"Mode Baca-Saja (Viewer)":`Peran ${we.roleLabel}`} (@${c.user.username}) · Terhubung ke Google Sheets`:"Terhubung ke Google Sheets · Masuk atau daftar Family Tree":"Terhubung ke Google Sheets"})]})]}),l.jsxs("main",{className:"app-workspace",children:[p==="diagram"?l.jsx(Wk,{layout:ve,members:m,direction:I,onDirectionChange:w,selectedMemberId:x,onSelectMember:g,focusRequest:T,highlightLineage:Q,onToggleHighlightLineage:()=>q(k=>!k),onExportSvg:gn,onExportPng:Sa,onAddRootMember:()=>ae({mode:"create"}),canEdit:we.canCreateOrEdit,requiresAuth:r.mode==="google-sheets-script"&&!c,onOpenAuth:()=>te({open:!0,tab:"login"}),photoContext:S}):l.jsx(n1,{members:m,generationById:de,selectedMemberId:x,canEdit:we.canCreateOrEdit,canDelete:we.canDelete,photoContext:S,onSelectInDiagram:La,onEdit:k=>ae({mode:"edit",member:k}),onDeleteRequest:k=>ne(k),onAddNew:()=>ae({mode:"create"})}),l.jsx(e1,{member:xe,allMembers:m,generation:xe?de.get(xe.id):void 0,maxGenerations:r.mode==="google-sheets-script"&&B?B.maxGenerations:0,currentMaxGeneration:ve.maxGeneration,canEdit:we.canCreateOrEdit,canDelete:we.canDelete,highlightLineage:Q,photoContext:S,onToggleHighlightLineage:()=>q(k=>!k),onClose:()=>g(null),onSelectAndFocus:La,onEdit:k=>ae({mode:"edit",member:k}),onDeleteRequest:k=>ne(k),onQuickAdd:Ke})]}),l.jsx(a1,{open:!!X,context:X,allMembers:m,canUploadPrivatePhoto:!!(S&&we.canCreateOrEdit),photoContext:S,onClose:()=>ae(null),onSave:Ua}),l.jsx(S1,{open:re.open,initialTab:re.tab,onClose:()=>se({open:!1}),config:r,members:m,colorScheme:O,authSession:c,activeFamily:B,permissions:we,photoContext:S,allowPublicSignup:ue.allowPublicSignup,onColorSchemeChange:pe,onUpdateConfig:d,onReplaceMembers:(k,W,Ue)=>{y(k),g(null),W&&d(Re=>({...Re,familyName:W})),Ue&&ee(Ue)},onResetSample:()=>{y(Vp),d(k=>({...k,familyName:mu})),g(null),ee("Data contoh Keluarga Besar Santoso dimuat ulang.")},onOpenAuth:k=>te({open:!0,tab:(k==null?void 0:k.tab)==="register"&&!ue.allowPublicSignup?"login":(k==null?void 0:k.tab)??"login"}),onAuthExpired:sa,onLogout:()=>void We(),onSessionUpdated:k=>{k?(ki(k),u(k)):pa()},onServerPingInfo:Y}),l.jsx(A1,{open:G.open,scriptUrl:r.scriptUrl,session:c,activeFamily:B,initialTab:G.tab??"login",defaultMaxGenerations:ue.defaultMaxGenerations,allowPublicSignup:ue.allowPublicSignup,onClose:()=>te({open:!1}),onAuthenticated:(k,W)=>{ki(k),u(k),wa.current=k.token;const Ue=k.families.find(Re=>Re.familyId===k.activeFamilyId)??k.families[0];Ue&&d(Re=>({...Re,familyName:Ue.familyName,logoFotoRef:Ue.logoFotoRef})),ee(`Selamat datang, ${k.user.nama}.`),r.mode==="google-sheets-script"&&r.scriptUrl&&Ue&&aa(r.scriptUrl,k.token,Ue.familyId,{silent:!0,preserveIfRemoteEmpty:!!(W!=null&&W.isNewRegistration&&m.length>0)})},onSessionRefreshed:k=>{ki(k),u(k),wa.current=k.token},onFamilyCreated:(k,W)=>{if(!c)return;const Ue={...c,families:k,activeFamilyId:W.familyId};ki(Ue),u(Ue),y([]),g(null),d(Re=>({...Re,familyName:W.familyName,logoFotoRef:W.logoFotoRef})),ee(`Family Tree "${W.familyName}" dibuat dan diaktifkan.`)},onLoggedOut:()=>{pa(),ee("Anda telah keluar dan data lokal sementara dibersihkan.")},onNotice:ee}),l.jsx(x1,{member:he,onCancel:()=>ne(null),onConfirm:Ne}),l.jsx(j1,{open:Se,onClose:()=>z(!1),storageMode:r.mode,scriptUrl:r.scriptUrl,authSession:c,activeFamily:B,chatLinkUrl:ue.chatLinkUrl,onOpenSettings:()=>se({open:!0,tab:"apps-script"})}),Ie&&l.jsx("div",{className:"app-toast",role:"status","aria-live":"polite",children:Ie})]})}Sv.createRoot(document.getElementById("root")).render(l.jsx(j.StrictMode,{children:l.jsx(N1,{})}));
