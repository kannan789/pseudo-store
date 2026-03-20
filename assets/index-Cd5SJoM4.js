(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const f of s)if(f.type==="childList")for(const p of f.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&o(p)}).observe(document,{childList:!0,subtree:!0});function i(s){const f={};return s.integrity&&(f.integrity=s.integrity),s.referrerPolicy&&(f.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?f.credentials="include":s.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function o(s){if(s.ep)return;s.ep=!0;const f=i(s);fetch(s.href,f)}})();function ei(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Ts={exports:{}},Lr={};var zm;function o1(){if(zm)return Lr;zm=1;var a=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function i(o,s,f){var p=null;if(f!==void 0&&(p=""+f),s.key!==void 0&&(p=""+s.key),"key"in s){f={};for(var m in s)m!=="key"&&(f[m]=s[m])}else f=s;return s=f.ref,{$$typeof:a,type:o,key:p,ref:s!==void 0?s:null,props:f}}return Lr.Fragment=r,Lr.jsx=i,Lr.jsxs=i,Lr}var jm;function u1(){return jm||(jm=1,Ts.exports=o1()),Ts.exports}var z=u1(),As={exports:{}},mt={};var Um;function c1(){if(Um)return mt;Um=1;var a=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),p=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),R=Symbol.iterator;function j(E){return E===null||typeof E!="object"?null:(E=R&&E[R]||E["@@iterator"],typeof E=="function"?E:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,A={};function Q(E,B,$){this.props=E,this.context=B,this.refs=A,this.updater=$||S}Q.prototype.isReactComponent={},Q.prototype.setState=function(E,B){if(typeof E!="object"&&typeof E!="function"&&E!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,E,B,"setState")},Q.prototype.forceUpdate=function(E){this.updater.enqueueForceUpdate(this,E,"forceUpdate")};function J(){}J.prototype=Q.prototype;function q(E,B,$){this.props=E,this.context=B,this.refs=A,this.updater=$||S}var G=q.prototype=new J;G.constructor=q,T(G,Q.prototype),G.isPureReactComponent=!0;var K=Array.isArray;function V(){}var X={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function tt(E,B,$){var F=$.ref;return{$$typeof:a,type:E,key:B,ref:F!==void 0?F:null,props:$}}function bt(E,B){return tt(E.type,B,E.props)}function rt(E){return typeof E=="object"&&E!==null&&E.$$typeof===a}function lt(E){var B={"=":"=0",":":"=2"};return"$"+E.replace(/[=:]/g,function($){return B[$]})}var ot=/\/+/g;function gt(E,B){return typeof E=="object"&&E!==null&&E.key!=null?lt(""+E.key):B.toString(36)}function wt(E){switch(E.status){case"fulfilled":return E.value;case"rejected":throw E.reason;default:switch(typeof E.status=="string"?E.then(V,V):(E.status="pending",E.then(function(B){E.status==="pending"&&(E.status="fulfilled",E.value=B)},function(B){E.status==="pending"&&(E.status="rejected",E.reason=B)})),E.status){case"fulfilled":return E.value;case"rejected":throw E.reason}}throw E}function D(E,B,$,F,et){var pt=typeof E;(pt==="undefined"||pt==="boolean")&&(E=null);var xt=!1;if(E===null)xt=!0;else switch(pt){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(E.$$typeof){case a:case r:xt=!0;break;case g:return xt=E._init,D(xt(E._payload),B,$,F,et)}}if(xt)return et=et(E),xt=F===""?"."+gt(E,0):F,K(et)?($="",xt!=null&&($=xt.replace(ot,"$&/")+"/"),D(et,B,$,"",function(Je){return Je})):et!=null&&(rt(et)&&(et=bt(et,$+(et.key==null||E&&E.key===et.key?"":(""+et.key).replace(ot,"$&/")+"/")+xt)),B.push(et)),1;xt=0;var Ht=F===""?".":F+":";if(K(E))for(var Nt=0;Nt<E.length;Nt++)F=E[Nt],pt=Ht+gt(F,Nt),xt+=D(F,B,$,pt,et);else if(Nt=j(E),typeof Nt=="function")for(E=Nt.call(E),Nt=0;!(F=E.next()).done;)F=F.value,pt=Ht+gt(F,Nt++),xt+=D(F,B,$,pt,et);else if(pt==="object"){if(typeof E.then=="function")return D(wt(E),B,$,F,et);throw B=String(E),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(E).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.")}return xt}function Z(E,B,$){if(E==null)return E;var F=[],et=0;return D(E,F,"","",function(pt){return B.call($,pt,et++)}),F}function P(E){if(E._status===-1){var B=E._result;B=B(),B.then(function($){(E._status===0||E._status===-1)&&(E._status=1,E._result=$)},function($){(E._status===0||E._status===-1)&&(E._status=2,E._result=$)}),E._status===-1&&(E._status=0,E._result=B)}if(E._status===1)return E._result.default;throw E._result}var dt=typeof reportError=="function"?reportError:function(E){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var B=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof E=="object"&&E!==null&&typeof E.message=="string"?String(E.message):String(E),error:E});if(!window.dispatchEvent(B))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",E);return}console.error(E)},st={map:Z,forEach:function(E,B,$){Z(E,function(){B.apply(this,arguments)},$)},count:function(E){var B=0;return Z(E,function(){B++}),B},toArray:function(E){return Z(E,function(B){return B})||[]},only:function(E){if(!rt(E))throw Error("React.Children.only expected to receive a single React element child.");return E}};return mt.Activity=y,mt.Children=st,mt.Component=Q,mt.Fragment=i,mt.Profiler=s,mt.PureComponent=q,mt.StrictMode=o,mt.Suspense=v,mt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,mt.__COMPILER_RUNTIME={__proto__:null,c:function(E){return X.H.useMemoCache(E)}},mt.cache=function(E){return function(){return E.apply(null,arguments)}},mt.cacheSignal=function(){return null},mt.cloneElement=function(E,B,$){if(E==null)throw Error("The argument must be a React element, but you passed "+E+".");var F=T({},E.props),et=E.key;if(B!=null)for(pt in B.key!==void 0&&(et=""+B.key),B)!W.call(B,pt)||pt==="key"||pt==="__self"||pt==="__source"||pt==="ref"&&B.ref===void 0||(F[pt]=B[pt]);var pt=arguments.length-2;if(pt===1)F.children=$;else if(1<pt){for(var xt=Array(pt),Ht=0;Ht<pt;Ht++)xt[Ht]=arguments[Ht+2];F.children=xt}return tt(E.type,et,F)},mt.createContext=function(E){return E={$$typeof:p,_currentValue:E,_currentValue2:E,_threadCount:0,Provider:null,Consumer:null},E.Provider=E,E.Consumer={$$typeof:f,_context:E},E},mt.createElement=function(E,B,$){var F,et={},pt=null;if(B!=null)for(F in B.key!==void 0&&(pt=""+B.key),B)W.call(B,F)&&F!=="key"&&F!=="__self"&&F!=="__source"&&(et[F]=B[F]);var xt=arguments.length-2;if(xt===1)et.children=$;else if(1<xt){for(var Ht=Array(xt),Nt=0;Nt<xt;Nt++)Ht[Nt]=arguments[Nt+2];et.children=Ht}if(E&&E.defaultProps)for(F in xt=E.defaultProps,xt)et[F]===void 0&&(et[F]=xt[F]);return tt(E,pt,et)},mt.createRef=function(){return{current:null}},mt.forwardRef=function(E){return{$$typeof:m,render:E}},mt.isValidElement=rt,mt.lazy=function(E){return{$$typeof:g,_payload:{_status:-1,_result:E},_init:P}},mt.memo=function(E,B){return{$$typeof:h,type:E,compare:B===void 0?null:B}},mt.startTransition=function(E){var B=X.T,$={};X.T=$;try{var F=E(),et=X.S;et!==null&&et($,F),typeof F=="object"&&F!==null&&typeof F.then=="function"&&F.then(V,dt)}catch(pt){dt(pt)}finally{B!==null&&$.types!==null&&(B.types=$.types),X.T=B}},mt.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},mt.use=function(E){return X.H.use(E)},mt.useActionState=function(E,B,$){return X.H.useActionState(E,B,$)},mt.useCallback=function(E,B){return X.H.useCallback(E,B)},mt.useContext=function(E){return X.H.useContext(E)},mt.useDebugValue=function(){},mt.useDeferredValue=function(E,B){return X.H.useDeferredValue(E,B)},mt.useEffect=function(E,B){return X.H.useEffect(E,B)},mt.useEffectEvent=function(E){return X.H.useEffectEvent(E)},mt.useId=function(){return X.H.useId()},mt.useImperativeHandle=function(E,B,$){return X.H.useImperativeHandle(E,B,$)},mt.useInsertionEffect=function(E,B){return X.H.useInsertionEffect(E,B)},mt.useLayoutEffect=function(E,B){return X.H.useLayoutEffect(E,B)},mt.useMemo=function(E,B){return X.H.useMemo(E,B)},mt.useOptimistic=function(E,B){return X.H.useOptimistic(E,B)},mt.useReducer=function(E,B,$){return X.H.useReducer(E,B,$)},mt.useRef=function(E){return X.H.useRef(E)},mt.useState=function(E){return X.H.useState(E)},mt.useSyncExternalStore=function(E,B,$){return X.H.useSyncExternalStore(E,B,$)},mt.useTransition=function(){return X.H.useTransition()},mt.version="19.2.4",mt}var km;function rf(){return km||(km=1,As.exports=c1()),As.exports}var x=rf();const Gt=ei(x);var ws={exports:{}},Yr={},Rs={exports:{}},Cs={};var Bm;function s1(){return Bm||(Bm=1,(function(a){function r(D,Z){var P=D.length;D.push(Z);t:for(;0<P;){var dt=P-1>>>1,st=D[dt];if(0<s(st,Z))D[dt]=Z,D[P]=st,P=dt;else break t}}function i(D){return D.length===0?null:D[0]}function o(D){if(D.length===0)return null;var Z=D[0],P=D.pop();if(P!==Z){D[0]=P;t:for(var dt=0,st=D.length,E=st>>>1;dt<E;){var B=2*(dt+1)-1,$=D[B],F=B+1,et=D[F];if(0>s($,P))F<st&&0>s(et,$)?(D[dt]=et,D[F]=P,dt=F):(D[dt]=$,D[B]=P,dt=B);else if(F<st&&0>s(et,P))D[dt]=et,D[F]=P,dt=F;else break t}}return Z}function s(D,Z){var P=D.sortIndex-Z.sortIndex;return P!==0?P:D.id-Z.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;a.unstable_now=function(){return f.now()}}else{var p=Date,m=p.now();a.unstable_now=function(){return p.now()-m}}var v=[],h=[],g=1,y=null,R=3,j=!1,S=!1,T=!1,A=!1,Q=typeof setTimeout=="function"?setTimeout:null,J=typeof clearTimeout=="function"?clearTimeout:null,q=typeof setImmediate<"u"?setImmediate:null;function G(D){for(var Z=i(h);Z!==null;){if(Z.callback===null)o(h);else if(Z.startTime<=D)o(h),Z.sortIndex=Z.expirationTime,r(v,Z);else break;Z=i(h)}}function K(D){if(T=!1,G(D),!S)if(i(v)!==null)S=!0,V||(V=!0,lt());else{var Z=i(h);Z!==null&&wt(K,Z.startTime-D)}}var V=!1,X=-1,W=5,tt=-1;function bt(){return A?!0:!(a.unstable_now()-tt<W)}function rt(){if(A=!1,V){var D=a.unstable_now();tt=D;var Z=!0;try{t:{S=!1,T&&(T=!1,J(X),X=-1),j=!0;var P=R;try{e:{for(G(D),y=i(v);y!==null&&!(y.expirationTime>D&&bt());){var dt=y.callback;if(typeof dt=="function"){y.callback=null,R=y.priorityLevel;var st=dt(y.expirationTime<=D);if(D=a.unstable_now(),typeof st=="function"){y.callback=st,G(D),Z=!0;break e}y===i(v)&&o(v),G(D)}else o(v);y=i(v)}if(y!==null)Z=!0;else{var E=i(h);E!==null&&wt(K,E.startTime-D),Z=!1}}break t}finally{y=null,R=P,j=!1}Z=void 0}}finally{Z?lt():V=!1}}}var lt;if(typeof q=="function")lt=function(){q(rt)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,gt=ot.port2;ot.port1.onmessage=rt,lt=function(){gt.postMessage(null)}}else lt=function(){Q(rt,0)};function wt(D,Z){X=Q(function(){D(a.unstable_now())},Z)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(D){D.callback=null},a.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<D?Math.floor(1e3/D):5},a.unstable_getCurrentPriorityLevel=function(){return R},a.unstable_next=function(D){switch(R){case 1:case 2:case 3:var Z=3;break;default:Z=R}var P=R;R=Z;try{return D()}finally{R=P}},a.unstable_requestPaint=function(){A=!0},a.unstable_runWithPriority=function(D,Z){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var P=R;R=D;try{return Z()}finally{R=P}},a.unstable_scheduleCallback=function(D,Z,P){var dt=a.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?dt+P:dt):P=dt,D){case 1:var st=-1;break;case 2:st=250;break;case 5:st=1073741823;break;case 4:st=1e4;break;default:st=5e3}return st=P+st,D={id:g++,callback:Z,priorityLevel:D,startTime:P,expirationTime:st,sortIndex:-1},P>dt?(D.sortIndex=P,r(h,D),i(v)===null&&D===i(h)&&(T?(J(X),X=-1):T=!0,wt(K,P-dt))):(D.sortIndex=st,r(v,D),S||j||(S=!0,V||(V=!0,lt()))),D},a.unstable_shouldYield=bt,a.unstable_wrapCallback=function(D){var Z=R;return function(){var P=R;R=Z;try{return D.apply(this,arguments)}finally{R=P}}}})(Cs)),Cs}var Hm;function f1(){return Hm||(Hm=1,Rs.exports=s1()),Rs.exports}var Ds={exports:{}},ce={};var qm;function d1(){if(qm)return ce;qm=1;var a=rf();function r(v){var h="https://react.dev/errors/"+v;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)h+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+v+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var o={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},s=Symbol.for("react.portal");function f(v,h,g){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:s,key:y==null?null:""+y,children:v,containerInfo:h,implementation:g}}var p=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,h){if(v==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return ce.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,ce.createPortal=function(v,h){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(r(299));return f(v,h,null,g)},ce.flushSync=function(v){var h=p.T,g=o.p;try{if(p.T=null,o.p=2,v)return v()}finally{p.T=h,o.p=g,o.d.f()}},ce.preconnect=function(v,h){typeof v=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,o.d.C(v,h))},ce.prefetchDNS=function(v){typeof v=="string"&&o.d.D(v)},ce.preinit=function(v,h){if(typeof v=="string"&&h&&typeof h.as=="string"){var g=h.as,y=m(g,h.crossOrigin),R=typeof h.integrity=="string"?h.integrity:void 0,j=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;g==="style"?o.d.S(v,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:y,integrity:R,fetchPriority:j}):g==="script"&&o.d.X(v,{crossOrigin:y,integrity:R,fetchPriority:j,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},ce.preinitModule=function(v,h){if(typeof v=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var g=m(h.as,h.crossOrigin);o.d.M(v,{crossOrigin:g,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&o.d.M(v)},ce.preload=function(v,h){if(typeof v=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var g=h.as,y=m(g,h.crossOrigin);o.d.L(v,g,{crossOrigin:y,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},ce.preloadModule=function(v,h){if(typeof v=="string")if(h){var g=m(h.as,h.crossOrigin);o.d.m(v,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:g,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else o.d.m(v)},ce.requestFormReset=function(v){o.d.r(v)},ce.unstable_batchedUpdates=function(v,h){return v(h)},ce.useFormState=function(v,h,g){return p.H.useFormState(v,h,g)},ce.useFormStatus=function(){return p.H.useHostTransitionStatus()},ce.version="19.2.4",ce}var Lm;function V0(){if(Lm)return Ds.exports;Lm=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(r){console.error(r)}}return a(),Ds.exports=d1(),Ds.exports}var Ym;function p1(){if(Ym)return Yr;Ym=1;var a=f1(),r=rf(),i=V0();function o(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function p(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function m(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function v(t){if(f(t)!==t)throw Error(o(188))}function h(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(o(188));return e!==t?null:t}for(var n=t,l=e;;){var u=n.return;if(u===null)break;var c=u.alternate;if(c===null){if(l=u.return,l!==null){n=l;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===n)return v(u),t;if(c===l)return v(u),e;c=c.sibling}throw Error(o(188))}if(n.return!==l.return)n=u,l=c;else{for(var d=!1,b=u.child;b;){if(b===n){d=!0,n=u,l=c;break}if(b===l){d=!0,l=u,n=c;break}b=b.sibling}if(!d){for(b=c.child;b;){if(b===n){d=!0,n=c,l=u;break}if(b===l){d=!0,l=c,n=u;break}b=b.sibling}if(!d)throw Error(o(189))}}if(n.alternate!==l)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?t:e}function g(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=g(t),e!==null)return e;t=t.sibling}return null}var y=Object.assign,R=Symbol.for("react.element"),j=Symbol.for("react.transitional.element"),S=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),Q=Symbol.for("react.profiler"),J=Symbol.for("react.consumer"),q=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),X=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),tt=Symbol.for("react.activity"),bt=Symbol.for("react.memo_cache_sentinel"),rt=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=rt&&t[rt]||t["@@iterator"],typeof t=="function"?t:null)}var ot=Symbol.for("react.client.reference");function gt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ot?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case T:return"Fragment";case Q:return"Profiler";case A:return"StrictMode";case K:return"Suspense";case V:return"SuspenseList";case tt:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case S:return"Portal";case q:return t.displayName||"Context";case J:return(t._context.displayName||"Context")+".Consumer";case G:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case X:return e=t.displayName||null,e!==null?e:gt(t.type)||"Memo";case W:e=t._payload,t=t._init;try{return gt(t(e))}catch{}}return null}var wt=Array.isArray,D=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P={pending:!1,data:null,method:null,action:null},dt=[],st=-1;function E(t){return{current:t}}function B(t){0>st||(t.current=dt[st],dt[st]=null,st--)}function $(t,e){st++,dt[st]=t.current,t.current=e}var F=E(null),et=E(null),pt=E(null),xt=E(null);function Ht(t,e){switch($(pt,e),$(et,t),$(F,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?nm(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=nm(e),t=am(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}B(F),$(F,t)}function Nt(){B(F),B(et),B(pt)}function Je(t){t.memoizedState!==null&&$(xt,t);var e=F.current,n=am(e,t.type);e!==n&&($(et,t),$(F,n))}function ln(t){et.current===t&&(B(F),B(et)),xt.current===t&&(B(xt),kr._currentValue=P)}var Yn,pn;function pe(t){if(Yn===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Yn=e&&e[1]||"",pn=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yn+t+pn}var kt=!1;function hn(t,e){if(!t||kt)return"";kt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var Y=function(){throw Error()};if(Object.defineProperty(Y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Y,[])}catch(k){var M=k}Reflect.construct(t,[],Y)}else{try{Y.call()}catch(k){M=k}t.call(Y.prototype)}}else{try{throw Error()}catch(k){M=k}(Y=t())&&typeof Y.catch=="function"&&Y.catch(function(){})}}catch(k){if(k&&M&&typeof k.stack=="string")return[k.stack,M.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=l.DetermineComponentFrameRoot(),d=c[0],b=c[1];if(d&&b){var O=d.split(`
`),_=b.split(`
`);for(u=l=0;l<O.length&&!O[l].includes("DetermineComponentFrameRoot");)l++;for(;u<_.length&&!_[u].includes("DetermineComponentFrameRoot");)u++;if(l===O.length||u===_.length)for(l=O.length-1,u=_.length-1;1<=l&&0<=u&&O[l]!==_[u];)u--;for(;1<=l&&0<=u;l--,u--)if(O[l]!==_[u]){if(l!==1||u!==1)do if(l--,u--,0>u||O[l]!==_[u]){var H=`
`+O[l].replace(" at new "," at ");return t.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",t.displayName)),H}while(1<=l&&0<=u);break}}}finally{kt=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?pe(n):""}function Xn(t,e){switch(t.tag){case 26:case 27:case 5:return pe(t.type);case 16:return pe("Lazy");case 13:return t.child!==e&&e!==null?pe("Suspense Fallback"):pe("Suspense");case 19:return pe("SuspenseList");case 0:case 15:return hn(t.type,!1);case 11:return hn(t.type.render,!1);case 1:return hn(t.type,!0);case 31:return pe("Activity");default:return""}}function di(t){try{var e="",n=null;do e+=Xn(t,n),n=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Vl=Object.prototype.hasOwnProperty,Fe=a.unstable_scheduleCallback,Gn=a.unstable_cancelCallback,pi=a.unstable_shouldYield,hi=a.unstable_requestPaint,ae=a.unstable_now,mi=a.unstable_getCurrentPriorityLevel,Zl=a.unstable_ImmediatePriority,Kl=a.unstable_UserBlockingPriority,xa=a.unstable_NormalPriority,Xb=a.unstable_LowPriority,kf=a.unstable_IdlePriority,Gb=a.log,Qb=a.unstable_setDisableYieldValue,$l=null,Ae=null;function Qn(t){if(typeof Gb=="function"&&Qb(t),Ae&&typeof Ae.setStrictMode=="function")try{Ae.setStrictMode($l,t)}catch{}}var we=Math.clz32?Math.clz32:Kb,Vb=Math.log,Zb=Math.LN2;function Kb(t){return t>>>=0,t===0?32:31-(Vb(t)/Zb|0)|0}var vi=256,bi=262144,gi=4194304;function Sa(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function yi(t,e,n){var l=t.pendingLanes;if(l===0)return 0;var u=0,c=t.suspendedLanes,d=t.pingedLanes;t=t.warmLanes;var b=l&134217727;return b!==0?(l=b&~c,l!==0?u=Sa(l):(d&=b,d!==0?u=Sa(d):n||(n=b&~t,n!==0&&(u=Sa(n))))):(b=l&~c,b!==0?u=Sa(b):d!==0?u=Sa(d):n||(n=l&~t,n!==0&&(u=Sa(n)))),u===0?0:e!==0&&e!==u&&(e&c)===0&&(c=u&-u,n=e&-e,c>=n||c===32&&(n&4194048)!==0)?e:u}function Jl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function $b(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bf(){var t=gi;return gi<<=1,(gi&62914560)===0&&(gi=4194304),t}function du(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Fl(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Jb(t,e,n,l,u,c){var d=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var b=t.entanglements,O=t.expirationTimes,_=t.hiddenUpdates;for(n=d&~n;0<n;){var H=31-we(n),Y=1<<H;b[H]=0,O[H]=-1;var M=_[H];if(M!==null)for(_[H]=null,H=0;H<M.length;H++){var k=M[H];k!==null&&(k.lane&=-536870913)}n&=~Y}l!==0&&Hf(t,l,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(d&~e))}function Hf(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-we(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|n&261930}function qf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var l=31-we(n),u=1<<l;u&e|t[l]&e&&(t[l]|=e),n&=~u}}function Lf(t,e){var n=e&-e;return n=(n&42)!==0?1:pu(n),(n&(t.suspendedLanes|e))!==0?0:n}function pu(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function hu(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Yf(){var t=Z.p;return t!==0?t:(t=window.event,t===void 0?32:wm(t.type))}function Xf(t,e){var n=Z.p;try{return Z.p=t,e()}finally{Z.p=n}}var Vn=Math.random().toString(36).slice(2),le="__reactFiber$"+Vn,he="__reactProps$"+Vn,$a="__reactContainer$"+Vn,mu="__reactEvents$"+Vn,Fb="__reactListeners$"+Vn,Pb="__reactHandles$"+Vn,Gf="__reactResources$"+Vn,Pl="__reactMarker$"+Vn;function vu(t){delete t[le],delete t[he],delete t[mu],delete t[Fb],delete t[Pb]}function Ja(t){var e=t[le];if(e)return e;for(var n=t.parentNode;n;){if(e=n[$a]||n[le]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=sm(t);t!==null;){if(n=t[le])return n;t=sm(t)}return e}t=n,n=t.parentNode}return null}function Fa(t){if(t=t[le]||t[$a]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Wl(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(o(33))}function Pa(t){var e=t[Gf];return e||(e=t[Gf]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ee(t){t[Pl]=!0}var Qf=new Set,Vf={};function Oa(t,e){Wa(t,e),Wa(t+"Capture",e)}function Wa(t,e){for(Vf[t]=e,t=0;t<e.length;t++)Qf.add(e[t])}var Wb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Zf={},Kf={};function Ib(t){return Vl.call(Kf,t)?!0:Vl.call(Zf,t)?!1:Wb.test(t)?Kf[t]=!0:(Zf[t]=!0,!1)}function xi(t,e,n){if(Ib(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function Si(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function mn(t,e,n,l){if(l===null)t.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+l)}}function ke(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function $f(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function tg(t,e,n){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,c=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return u.call(this)},set:function(d){n=""+d,c.call(this,d)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(d){n=""+d},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function bu(t){if(!t._valueTracker){var e=$f(t)?"checked":"value";t._valueTracker=tg(t,e,""+t[e])}}function Jf(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),l="";return t&&(l=$f(t)?t.checked?"true":"false":t.value),t=l,t!==n?(e.setValue(t),!0):!1}function Oi(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var eg=/[\n"\\]/g;function Be(t){return t.replace(eg,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function gu(t,e,n,l,u,c,d,b){t.name="",d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?t.type=d:t.removeAttribute("type"),e!=null?d==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ke(e)):t.value!==""+ke(e)&&(t.value=""+ke(e)):d!=="submit"&&d!=="reset"||t.removeAttribute("value"),e!=null?yu(t,d,ke(e)):n!=null?yu(t,d,ke(n)):l!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ke(b):t.removeAttribute("name")}function Ff(t,e,n,l,u,c,d,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||n!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){bu(t);return}n=n!=null?""+ke(n):"",e=e!=null?""+ke(e):n,b||e===t.value||(t.value=e),t.defaultValue=e}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=b?t.checked:!!l,t.defaultChecked=!!l,d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.name=d),bu(t)}function yu(t,e,n){e==="number"&&Oi(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Ia(t,e,n,l){if(t=t.options,e){e={};for(var u=0;u<n.length;u++)e["$"+n[u]]=!0;for(n=0;n<t.length;n++)u=e.hasOwnProperty("$"+t[n].value),t[n].selected!==u&&(t[n].selected=u),u&&l&&(t[n].defaultSelected=!0)}else{for(n=""+ke(n),e=null,u=0;u<t.length;u++){if(t[u].value===n){t[u].selected=!0,l&&(t[u].defaultSelected=!0);return}e!==null||t[u].disabled||(e=t[u])}e!==null&&(e.selected=!0)}}function Pf(t,e,n){if(e!=null&&(e=""+ke(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+ke(n):""}function Wf(t,e,n,l){if(e==null){if(l!=null){if(n!=null)throw Error(o(92));if(wt(l)){if(1<l.length)throw Error(o(93));l=l[0]}n=l}n==null&&(n=""),e=n}n=ke(e),t.defaultValue=n,l=t.textContent,l===n&&l!==""&&l!==null&&(t.value=l),bu(t)}function tl(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ng=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function If(t,e,n){var l=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,n):typeof n!="number"||n===0||ng.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function td(t,e,n){if(e!=null&&typeof e!="object")throw Error(o(62));if(t=t.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="");for(var u in e)l=e[u],e.hasOwnProperty(u)&&n[u]!==l&&If(t,u,l)}else for(var c in e)e.hasOwnProperty(c)&&If(t,c,e[c])}function xu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ag=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ei(t){return lg.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function vn(){}var Su=null;function Ou(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var el=null,nl=null;function ed(t){var e=Fa(t);if(e&&(t=e.stateNode)){var n=t[he]||null;t:switch(t=e.stateNode,e.type){case"input":if(gu(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Be(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var l=n[e];if(l!==t&&l.form===t.form){var u=l[he]||null;if(!u)throw Error(o(90));gu(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(e=0;e<n.length;e++)l=n[e],l.form===t.form&&Jf(l)}break t;case"textarea":Pf(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Ia(t,!!n.multiple,e,!1)}}}var Eu=!1;function nd(t,e,n){if(Eu)return t(e,n);Eu=!0;try{var l=t(e);return l}finally{if(Eu=!1,(el!==null||nl!==null)&&(so(),el&&(e=el,t=nl,nl=el=null,ed(e),t)))for(e=0;e<t.length;e++)ed(t[e])}}function Il(t,e){var n=t.stateNode;if(n===null)return null;var l=n[he]||null;if(l===null)return null;n=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(o(231,e,typeof n));return n}var bn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Tu=!1;if(bn)try{var tr={};Object.defineProperty(tr,"passive",{get:function(){Tu=!0}}),window.addEventListener("test",tr,tr),window.removeEventListener("test",tr,tr)}catch{Tu=!1}var Zn=null,Au=null,Ti=null;function ad(){if(Ti)return Ti;var t,e=Au,n=e.length,l,u="value"in Zn?Zn.value:Zn.textContent,c=u.length;for(t=0;t<n&&e[t]===u[t];t++);var d=n-t;for(l=1;l<=d&&e[n-l]===u[c-l];l++);return Ti=u.slice(t,1<l?1-l:void 0)}function Ai(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function wi(){return!0}function ld(){return!1}function me(t){function e(n,l,u,c,d){this._reactName=n,this._targetInst=u,this.type=l,this.nativeEvent=c,this.target=d,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(n=t[b],this[b]=n?n(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?wi:ld,this.isPropagationStopped=ld,this}return y(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=wi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=wi)},persist:function(){},isPersistent:wi}),e}var Ea={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ri=me(Ea),er=y({},Ea,{view:0,detail:0}),rg=me(er),wu,Ru,nr,Ci=y({},er,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Du,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==nr&&(nr&&t.type==="mousemove"?(wu=t.screenX-nr.screenX,Ru=t.screenY-nr.screenY):Ru=wu=0,nr=t),wu)},movementY:function(t){return"movementY"in t?t.movementY:Ru}}),rd=me(Ci),ig=y({},Ci,{dataTransfer:0}),og=me(ig),ug=y({},er,{relatedTarget:0}),Cu=me(ug),cg=y({},Ea,{animationName:0,elapsedTime:0,pseudoElement:0}),sg=me(cg),fg=y({},Ea,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),dg=me(fg),pg=y({},Ea,{data:0}),id=me(pg),hg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bg(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=vg[t])?!!e[t]:!1}function Du(){return bg}var gg=y({},er,{key:function(t){if(t.key){var e=hg[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ai(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?mg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Du,charCode:function(t){return t.type==="keypress"?Ai(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ai(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),yg=me(gg),xg=y({},Ci,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),od=me(xg),Sg=y({},er,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Du}),Og=me(Sg),Eg=y({},Ea,{propertyName:0,elapsedTime:0,pseudoElement:0}),Tg=me(Eg),Ag=y({},Ci,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),wg=me(Ag),Rg=y({},Ea,{newState:0,oldState:0}),Cg=me(Rg),Dg=[9,13,27,32],Nu=bn&&"CompositionEvent"in window,ar=null;bn&&"documentMode"in document&&(ar=document.documentMode);var Ng=bn&&"TextEvent"in window&&!ar,ud=bn&&(!Nu||ar&&8<ar&&11>=ar),cd=" ",sd=!1;function fd(t,e){switch(t){case"keyup":return Dg.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var al=!1;function _g(t,e){switch(t){case"compositionend":return dd(e);case"keypress":return e.which!==32?null:(sd=!0,cd);case"textInput":return t=e.data,t===cd&&sd?null:t;default:return null}}function Mg(t,e){if(al)return t==="compositionend"||!Nu&&fd(t,e)?(t=ad(),Ti=Au=Zn=null,al=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ud&&e.locale!=="ko"?null:e.data;default:return null}}var zg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!zg[t.type]:e==="textarea"}function hd(t,e,n,l){el?nl?nl.push(l):nl=[l]:el=l,e=go(e,"onChange"),0<e.length&&(n=new Ri("onChange","change",null,n,l),t.push({event:n,listeners:e}))}var lr=null,rr=null;function jg(t){Fh(t,0)}function Di(t){var e=Wl(t);if(Jf(e))return t}function md(t,e){if(t==="change")return e}var vd=!1;if(bn){var _u;if(bn){var Mu="oninput"in document;if(!Mu){var bd=document.createElement("div");bd.setAttribute("oninput","return;"),Mu=typeof bd.oninput=="function"}_u=Mu}else _u=!1;vd=_u&&(!document.documentMode||9<document.documentMode)}function gd(){lr&&(lr.detachEvent("onpropertychange",yd),rr=lr=null)}function yd(t){if(t.propertyName==="value"&&Di(rr)){var e=[];hd(e,rr,t,Ou(t)),nd(jg,e)}}function Ug(t,e,n){t==="focusin"?(gd(),lr=e,rr=n,lr.attachEvent("onpropertychange",yd)):t==="focusout"&&gd()}function kg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Di(rr)}function Bg(t,e){if(t==="click")return Di(e)}function Hg(t,e){if(t==="input"||t==="change")return Di(e)}function qg(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Re=typeof Object.is=="function"?Object.is:qg;function ir(t,e){if(Re(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),l=Object.keys(e);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var u=n[l];if(!Vl.call(e,u)||!Re(t[u],e[u]))return!1}return!0}function xd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Sd(t,e){var n=xd(t);t=0;for(var l;n;){if(n.nodeType===3){if(l=t+n.textContent.length,t<=e&&l>=e)return{node:n,offset:e-t};t=l}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=xd(n)}}function Od(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Od(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ed(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Oi(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Oi(t.document)}return e}function zu(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Lg=bn&&"documentMode"in document&&11>=document.documentMode,ll=null,ju=null,or=null,Uu=!1;function Td(t,e,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Uu||ll==null||ll!==Oi(l)||(l=ll,"selectionStart"in l&&zu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),or&&ir(or,l)||(or=l,l=go(ju,"onSelect"),0<l.length&&(e=new Ri("onSelect","select",null,e,n),t.push({event:e,listeners:l}),e.target=ll)))}function Ta(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var rl={animationend:Ta("Animation","AnimationEnd"),animationiteration:Ta("Animation","AnimationIteration"),animationstart:Ta("Animation","AnimationStart"),transitionrun:Ta("Transition","TransitionRun"),transitionstart:Ta("Transition","TransitionStart"),transitioncancel:Ta("Transition","TransitionCancel"),transitionend:Ta("Transition","TransitionEnd")},ku={},Ad={};bn&&(Ad=document.createElement("div").style,"AnimationEvent"in window||(delete rl.animationend.animation,delete rl.animationiteration.animation,delete rl.animationstart.animation),"TransitionEvent"in window||delete rl.transitionend.transition);function Aa(t){if(ku[t])return ku[t];if(!rl[t])return t;var e=rl[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Ad)return ku[t]=e[n];return t}var wd=Aa("animationend"),Rd=Aa("animationiteration"),Cd=Aa("animationstart"),Yg=Aa("transitionrun"),Xg=Aa("transitionstart"),Gg=Aa("transitioncancel"),Dd=Aa("transitionend"),Nd=new Map,Bu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Bu.push("scrollEnd");function Pe(t,e){Nd.set(t,e),Oa(e,[t])}var Ni=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},He=[],il=0,Hu=0;function _i(){for(var t=il,e=Hu=il=0;e<t;){var n=He[e];He[e++]=null;var l=He[e];He[e++]=null;var u=He[e];He[e++]=null;var c=He[e];if(He[e++]=null,l!==null&&u!==null){var d=l.pending;d===null?u.next=u:(u.next=d.next,d.next=u),l.pending=u}c!==0&&_d(n,u,c)}}function Mi(t,e,n,l){He[il++]=t,He[il++]=e,He[il++]=n,He[il++]=l,Hu|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function qu(t,e,n,l){return Mi(t,e,n,l),zi(t)}function wa(t,e){return Mi(t,null,null,e),zi(t)}function _d(t,e,n){t.lanes|=n;var l=t.alternate;l!==null&&(l.lanes|=n);for(var u=!1,c=t.return;c!==null;)c.childLanes|=n,l=c.alternate,l!==null&&(l.childLanes|=n),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&e!==null&&(u=31-we(n),t=c.hiddenUpdates,l=t[u],l===null?t[u]=[e]:l.push(e),e.lane=n|536870912),c):null}function zi(t){if(50<Dr)throw Dr=0,$c=null,Error(o(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ol={};function Qg(t,e,n,l){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ce(t,e,n,l){return new Qg(t,e,n,l)}function Lu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function gn(t,e){var n=t.alternate;return n===null?(n=Ce(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function Md(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function ji(t,e,n,l,u,c){var d=0;if(l=t,typeof t=="function")Lu(t)&&(d=1);else if(typeof t=="string")d=Jy(t,n,F.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case tt:return t=Ce(31,n,e,u),t.elementType=tt,t.lanes=c,t;case T:return Ra(n.children,u,c,e);case A:d=8,u|=24;break;case Q:return t=Ce(12,n,e,u|2),t.elementType=Q,t.lanes=c,t;case K:return t=Ce(13,n,e,u),t.elementType=K,t.lanes=c,t;case V:return t=Ce(19,n,e,u),t.elementType=V,t.lanes=c,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case q:d=10;break t;case J:d=9;break t;case G:d=11;break t;case X:d=14;break t;case W:d=16,l=null;break t}d=29,n=Error(o(130,t===null?"null":typeof t,"")),l=null}return e=Ce(d,n,e,u),e.elementType=t,e.type=l,e.lanes=c,e}function Ra(t,e,n,l){return t=Ce(7,t,l,e),t.lanes=n,t}function Yu(t,e,n){return t=Ce(6,t,null,e),t.lanes=n,t}function zd(t){var e=Ce(18,null,null,0);return e.stateNode=t,e}function Xu(t,e,n){return e=Ce(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var jd=new WeakMap;function qe(t,e){if(typeof t=="object"&&t!==null){var n=jd.get(t);return n!==void 0?n:(e={value:t,source:e,stack:di(e)},jd.set(t,e),e)}return{value:t,source:e,stack:di(e)}}var ul=[],cl=0,Ui=null,ur=0,Le=[],Ye=0,Kn=null,rn=1,on="";function yn(t,e){ul[cl++]=ur,ul[cl++]=Ui,Ui=t,ur=e}function Ud(t,e,n){Le[Ye++]=rn,Le[Ye++]=on,Le[Ye++]=Kn,Kn=t;var l=rn;t=on;var u=32-we(l)-1;l&=~(1<<u),n+=1;var c=32-we(e)+u;if(30<c){var d=u-u%5;c=(l&(1<<d)-1).toString(32),l>>=d,u-=d,rn=1<<32-we(e)+u|n<<u|l,on=c+t}else rn=1<<c|n<<u|l,on=t}function Gu(t){t.return!==null&&(yn(t,1),Ud(t,1,0))}function Qu(t){for(;t===Ui;)Ui=ul[--cl],ul[cl]=null,ur=ul[--cl],ul[cl]=null;for(;t===Kn;)Kn=Le[--Ye],Le[Ye]=null,on=Le[--Ye],Le[Ye]=null,rn=Le[--Ye],Le[Ye]=null}function kd(t,e){Le[Ye++]=rn,Le[Ye++]=on,Le[Ye++]=Kn,rn=e.id,on=e.overflow,Kn=t}var re=null,qt=null,At=!1,$n=null,Xe=!1,Vu=Error(o(519));function Jn(t){var e=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw cr(qe(e,t)),Vu}function Bd(t){var e=t.stateNode,n=t.type,l=t.memoizedProps;switch(e[le]=t,e[he]=l,n){case"dialog":Ot("cancel",e),Ot("close",e);break;case"iframe":case"object":case"embed":Ot("load",e);break;case"video":case"audio":for(n=0;n<_r.length;n++)Ot(_r[n],e);break;case"source":Ot("error",e);break;case"img":case"image":case"link":Ot("error",e),Ot("load",e);break;case"details":Ot("toggle",e);break;case"input":Ot("invalid",e),Ff(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Ot("invalid",e);break;case"textarea":Ot("invalid",e),Wf(e,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||l.suppressHydrationWarning===!0||tm(e.textContent,n)?(l.popover!=null&&(Ot("beforetoggle",e),Ot("toggle",e)),l.onScroll!=null&&Ot("scroll",e),l.onScrollEnd!=null&&Ot("scrollend",e),l.onClick!=null&&(e.onclick=vn),e=!0):e=!1,e||Jn(t,!0)}function Hd(t){for(re=t.return;re;)switch(re.tag){case 5:case 31:case 13:Xe=!1;return;case 27:case 3:Xe=!0;return;default:re=re.return}}function sl(t){if(t!==re)return!1;if(!At)return Hd(t),At=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||cs(t.type,t.memoizedProps)),n=!n),n&&qt&&Jn(t),Hd(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));qt=cm(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));qt=cm(t)}else e===27?(e=qt,ca(t.type)?(t=hs,hs=null,qt=t):qt=e):qt=re?Qe(t.stateNode.nextSibling):null;return!0}function Ca(){qt=re=null,At=!1}function Zu(){var t=$n;return t!==null&&(ye===null?ye=t:ye.push.apply(ye,t),$n=null),t}function cr(t){$n===null?$n=[t]:$n.push(t)}var Ku=E(null),Da=null,xn=null;function Fn(t,e,n){$(Ku,e._currentValue),e._currentValue=n}function Sn(t){t._currentValue=Ku.current,B(Ku)}function $u(t,e,n){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===n)break;t=t.return}}function Ju(t,e,n,l){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var d=u.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=u;for(var O=0;O<e.length;O++)if(b.context===e[O]){c.lanes|=n,b=c.alternate,b!==null&&(b.lanes|=n),$u(c.return,n,t),l||(d=null);break t}c=b.next}}else if(u.tag===18){if(d=u.return,d===null)throw Error(o(341));d.lanes|=n,c=d.alternate,c!==null&&(c.lanes|=n),$u(d,n,t),d=null}else d=u.child;if(d!==null)d.return=u;else for(d=u;d!==null;){if(d===t){d=null;break}if(u=d.sibling,u!==null){u.return=d.return,d=u;break}d=d.return}u=d}}function fl(t,e,n,l){t=null;for(var u=e,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var d=u.alternate;if(d===null)throw Error(o(387));if(d=d.memoizedProps,d!==null){var b=u.type;Re(u.pendingProps.value,d.value)||(t!==null?t.push(b):t=[b])}}else if(u===xt.current){if(d=u.alternate,d===null)throw Error(o(387));d.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(kr):t=[kr])}u=u.return}t!==null&&Ju(e,t,n,l),e.flags|=262144}function ki(t){for(t=t.firstContext;t!==null;){if(!Re(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Na(t){Da=t,xn=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ie(t){return qd(Da,t)}function Bi(t,e){return Da===null&&Na(t),qd(t,e)}function qd(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},xn===null){if(t===null)throw Error(o(308));xn=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else xn=xn.next=e;return n}var Vg=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},Zg=a.unstable_scheduleCallback,Kg=a.unstable_NormalPriority,Jt={$$typeof:q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Fu(){return{controller:new Vg,data:new Map,refCount:0}}function sr(t){t.refCount--,t.refCount===0&&Zg(Kg,function(){t.controller.abort()})}var fr=null,Pu=0,dl=0,pl=null;function $g(t,e){if(fr===null){var n=fr=[];Pu=0,dl=ts(),pl={status:"pending",value:void 0,then:function(l){n.push(l)}}}return Pu++,e.then(Ld,Ld),e}function Ld(){if(--Pu===0&&fr!==null){pl!==null&&(pl.status="fulfilled");var t=fr;fr=null,dl=0,pl=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Jg(t,e){var n=[],l={status:"pending",value:null,reason:null,then:function(u){n.push(u)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var u=0;u<n.length;u++)(0,n[u])(e)},function(u){for(l.status="rejected",l.reason=u,u=0;u<n.length;u++)(0,n[u])(void 0)}),l}var Yd=D.S;D.S=function(t,e){Th=ae(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&$g(t,e),Yd!==null&&Yd(t,e)};var _a=E(null);function Wu(){var t=_a.current;return t!==null?t:Bt.pooledCache}function Hi(t,e){e===null?$(_a,_a.current):$(_a,e.pool)}function Xd(){var t=Wu();return t===null?null:{parent:Jt._currentValue,pool:t}}var hl=Error(o(460)),Iu=Error(o(474)),qi=Error(o(542)),Li={then:function(){}};function Gd(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Qd(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(vn,vn),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Zd(t),t;default:if(typeof e.status=="string")e.then(vn,vn);else{if(t=Bt,t!==null&&100<t.shellSuspendCounter)throw Error(o(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var u=e;u.status="fulfilled",u.value=l}},function(l){if(e.status==="pending"){var u=e;u.status="rejected",u.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Zd(t),t}throw za=e,hl}}function Ma(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(za=n,hl):n}}var za=null;function Vd(){if(za===null)throw Error(o(459));var t=za;return za=null,t}function Zd(t){if(t===hl||t===qi)throw Error(o(483))}var ml=null,dr=0;function Yi(t){var e=dr;return dr+=1,ml===null&&(ml=[]),Qd(ml,t,e)}function pr(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Xi(t,e){throw e.$$typeof===R?Error(o(525)):(t=Object.prototype.toString.call(e),Error(o(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Kd(t){function e(C,w){if(t){var N=C.deletions;N===null?(C.deletions=[w],C.flags|=16):N.push(w)}}function n(C,w){if(!t)return null;for(;w!==null;)e(C,w),w=w.sibling;return null}function l(C){for(var w=new Map;C!==null;)C.key!==null?w.set(C.key,C):w.set(C.index,C),C=C.sibling;return w}function u(C,w){return C=gn(C,w),C.index=0,C.sibling=null,C}function c(C,w,N){return C.index=N,t?(N=C.alternate,N!==null?(N=N.index,N<w?(C.flags|=67108866,w):N):(C.flags|=67108866,w)):(C.flags|=1048576,w)}function d(C){return t&&C.alternate===null&&(C.flags|=67108866),C}function b(C,w,N,L){return w===null||w.tag!==6?(w=Yu(N,C.mode,L),w.return=C,w):(w=u(w,N),w.return=C,w)}function O(C,w,N,L){var it=N.type;return it===T?H(C,w,N.props.children,L,N.key):w!==null&&(w.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===W&&Ma(it)===w.type)?(w=u(w,N.props),pr(w,N),w.return=C,w):(w=ji(N.type,N.key,N.props,null,C.mode,L),pr(w,N),w.return=C,w)}function _(C,w,N,L){return w===null||w.tag!==4||w.stateNode.containerInfo!==N.containerInfo||w.stateNode.implementation!==N.implementation?(w=Xu(N,C.mode,L),w.return=C,w):(w=u(w,N.children||[]),w.return=C,w)}function H(C,w,N,L,it){return w===null||w.tag!==7?(w=Ra(N,C.mode,L,it),w.return=C,w):(w=u(w,N),w.return=C,w)}function Y(C,w,N){if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return w=Yu(""+w,C.mode,N),w.return=C,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case j:return N=ji(w.type,w.key,w.props,null,C.mode,N),pr(N,w),N.return=C,N;case S:return w=Xu(w,C.mode,N),w.return=C,w;case W:return w=Ma(w),Y(C,w,N)}if(wt(w)||lt(w))return w=Ra(w,C.mode,N,null),w.return=C,w;if(typeof w.then=="function")return Y(C,Yi(w),N);if(w.$$typeof===q)return Y(C,Bi(C,w),N);Xi(C,w)}return null}function M(C,w,N,L){var it=w!==null?w.key:null;if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return it!==null?null:b(C,w,""+N,L);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case j:return N.key===it?O(C,w,N,L):null;case S:return N.key===it?_(C,w,N,L):null;case W:return N=Ma(N),M(C,w,N,L)}if(wt(N)||lt(N))return it!==null?null:H(C,w,N,L,null);if(typeof N.then=="function")return M(C,w,Yi(N),L);if(N.$$typeof===q)return M(C,w,Bi(C,N),L);Xi(C,N)}return null}function k(C,w,N,L,it){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return C=C.get(N)||null,b(w,C,""+L,it);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case j:return C=C.get(L.key===null?N:L.key)||null,O(w,C,L,it);case S:return C=C.get(L.key===null?N:L.key)||null,_(w,C,L,it);case W:return L=Ma(L),k(C,w,N,L,it)}if(wt(L)||lt(L))return C=C.get(N)||null,H(w,C,L,it,null);if(typeof L.then=="function")return k(C,w,N,Yi(L),it);if(L.$$typeof===q)return k(C,w,N,Bi(w,L),it);Xi(w,L)}return null}function I(C,w,N,L){for(var it=null,Rt=null,nt=w,yt=w=0,Tt=null;nt!==null&&yt<N.length;yt++){nt.index>yt?(Tt=nt,nt=null):Tt=nt.sibling;var Ct=M(C,nt,N[yt],L);if(Ct===null){nt===null&&(nt=Tt);break}t&&nt&&Ct.alternate===null&&e(C,nt),w=c(Ct,w,yt),Rt===null?it=Ct:Rt.sibling=Ct,Rt=Ct,nt=Tt}if(yt===N.length)return n(C,nt),At&&yn(C,yt),it;if(nt===null){for(;yt<N.length;yt++)nt=Y(C,N[yt],L),nt!==null&&(w=c(nt,w,yt),Rt===null?it=nt:Rt.sibling=nt,Rt=nt);return At&&yn(C,yt),it}for(nt=l(nt);yt<N.length;yt++)Tt=k(nt,C,yt,N[yt],L),Tt!==null&&(t&&Tt.alternate!==null&&nt.delete(Tt.key===null?yt:Tt.key),w=c(Tt,w,yt),Rt===null?it=Tt:Rt.sibling=Tt,Rt=Tt);return t&&nt.forEach(function(ha){return e(C,ha)}),At&&yn(C,yt),it}function ut(C,w,N,L){if(N==null)throw Error(o(151));for(var it=null,Rt=null,nt=w,yt=w=0,Tt=null,Ct=N.next();nt!==null&&!Ct.done;yt++,Ct=N.next()){nt.index>yt?(Tt=nt,nt=null):Tt=nt.sibling;var ha=M(C,nt,Ct.value,L);if(ha===null){nt===null&&(nt=Tt);break}t&&nt&&ha.alternate===null&&e(C,nt),w=c(ha,w,yt),Rt===null?it=ha:Rt.sibling=ha,Rt=ha,nt=Tt}if(Ct.done)return n(C,nt),At&&yn(C,yt),it;if(nt===null){for(;!Ct.done;yt++,Ct=N.next())Ct=Y(C,Ct.value,L),Ct!==null&&(w=c(Ct,w,yt),Rt===null?it=Ct:Rt.sibling=Ct,Rt=Ct);return At&&yn(C,yt),it}for(nt=l(nt);!Ct.done;yt++,Ct=N.next())Ct=k(nt,C,yt,Ct.value,L),Ct!==null&&(t&&Ct.alternate!==null&&nt.delete(Ct.key===null?yt:Ct.key),w=c(Ct,w,yt),Rt===null?it=Ct:Rt.sibling=Ct,Rt=Ct);return t&&nt.forEach(function(i1){return e(C,i1)}),At&&yn(C,yt),it}function Ut(C,w,N,L){if(typeof N=="object"&&N!==null&&N.type===T&&N.key===null&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case j:t:{for(var it=N.key;w!==null;){if(w.key===it){if(it=N.type,it===T){if(w.tag===7){n(C,w.sibling),L=u(w,N.props.children),L.return=C,C=L;break t}}else if(w.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===W&&Ma(it)===w.type){n(C,w.sibling),L=u(w,N.props),pr(L,N),L.return=C,C=L;break t}n(C,w);break}else e(C,w);w=w.sibling}N.type===T?(L=Ra(N.props.children,C.mode,L,N.key),L.return=C,C=L):(L=ji(N.type,N.key,N.props,null,C.mode,L),pr(L,N),L.return=C,C=L)}return d(C);case S:t:{for(it=N.key;w!==null;){if(w.key===it)if(w.tag===4&&w.stateNode.containerInfo===N.containerInfo&&w.stateNode.implementation===N.implementation){n(C,w.sibling),L=u(w,N.children||[]),L.return=C,C=L;break t}else{n(C,w);break}else e(C,w);w=w.sibling}L=Xu(N,C.mode,L),L.return=C,C=L}return d(C);case W:return N=Ma(N),Ut(C,w,N,L)}if(wt(N))return I(C,w,N,L);if(lt(N)){if(it=lt(N),typeof it!="function")throw Error(o(150));return N=it.call(N),ut(C,w,N,L)}if(typeof N.then=="function")return Ut(C,w,Yi(N),L);if(N.$$typeof===q)return Ut(C,w,Bi(C,N),L);Xi(C,N)}return typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint"?(N=""+N,w!==null&&w.tag===6?(n(C,w.sibling),L=u(w,N),L.return=C,C=L):(n(C,w),L=Yu(N,C.mode,L),L.return=C,C=L),d(C)):n(C,w)}return function(C,w,N,L){try{dr=0;var it=Ut(C,w,N,L);return ml=null,it}catch(nt){if(nt===hl||nt===qi)throw nt;var Rt=Ce(29,nt,null,C.mode);return Rt.lanes=L,Rt.return=C,Rt}}}var ja=Kd(!0),$d=Kd(!1),Pn=!1;function tc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ec(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Wn(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function In(t,e,n){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Dt&2)!==0){var u=l.pending;return u===null?e.next=e:(e.next=u.next,u.next=e),l.pending=e,e=zi(t),_d(t,null,n),e}return Mi(t,l,e,n),zi(t)}function hr(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,n|=l,e.lanes=n,qf(t,n)}}function nc(t,e){var n=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var u=null,c=null;if(n=n.firstBaseUpdate,n!==null){do{var d={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};c===null?u=c=d:c=c.next=d,n=n.next}while(n!==null);c===null?u=c=e:c=c.next=e}else u=c=e;n={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:l.shared,callbacks:l.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var ac=!1;function mr(){if(ac){var t=pl;if(t!==null)throw t}}function vr(t,e,n,l){ac=!1;var u=t.updateQueue;Pn=!1;var c=u.firstBaseUpdate,d=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var O=b,_=O.next;O.next=null,d===null?c=_:d.next=_,d=O;var H=t.alternate;H!==null&&(H=H.updateQueue,b=H.lastBaseUpdate,b!==d&&(b===null?H.firstBaseUpdate=_:b.next=_,H.lastBaseUpdate=O))}if(c!==null){var Y=u.baseState;d=0,H=_=O=null,b=c;do{var M=b.lane&-536870913,k=M!==b.lane;if(k?(Et&M)===M:(l&M)===M){M!==0&&M===dl&&(ac=!0),H!==null&&(H=H.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var I=t,ut=b;M=e;var Ut=n;switch(ut.tag){case 1:if(I=ut.payload,typeof I=="function"){Y=I.call(Ut,Y,M);break t}Y=I;break t;case 3:I.flags=I.flags&-65537|128;case 0:if(I=ut.payload,M=typeof I=="function"?I.call(Ut,Y,M):I,M==null)break t;Y=y({},Y,M);break t;case 2:Pn=!0}}M=b.callback,M!==null&&(t.flags|=64,k&&(t.flags|=8192),k=u.callbacks,k===null?u.callbacks=[M]:k.push(M))}else k={lane:M,tag:b.tag,payload:b.payload,callback:b.callback,next:null},H===null?(_=H=k,O=Y):H=H.next=k,d|=M;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;k=b,b=k.next,k.next=null,u.lastBaseUpdate=k,u.shared.pending=null}}while(!0);H===null&&(O=Y),u.baseState=O,u.firstBaseUpdate=_,u.lastBaseUpdate=H,c===null&&(u.shared.lanes=0),la|=d,t.lanes=d,t.memoizedState=Y}}function Jd(t,e){if(typeof t!="function")throw Error(o(191,t));t.call(e)}function Fd(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)Jd(n[t],e)}var vl=E(null),Gi=E(0);function Pd(t,e){t=Nn,$(Gi,t),$(vl,e),Nn=t|e.baseLanes}function lc(){$(Gi,Nn),$(vl,vl.current)}function rc(){Nn=Gi.current,B(vl),B(Gi)}var De=E(null),Ge=null;function ta(t){var e=t.alternate;$(Zt,Zt.current&1),$(De,t),Ge===null&&(e===null||vl.current!==null||e.memoizedState!==null)&&(Ge=t)}function ic(t){$(Zt,Zt.current),$(De,t),Ge===null&&(Ge=t)}function Wd(t){t.tag===22?($(Zt,Zt.current),$(De,t),Ge===null&&(Ge=t)):ea()}function ea(){$(Zt,Zt.current),$(De,De.current)}function Ne(t){B(De),Ge===t&&(Ge=null),B(Zt)}var Zt=E(0);function Qi(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ds(n)||ps(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var On=0,vt=null,zt=null,Ft=null,Vi=!1,bl=!1,Ua=!1,Zi=0,br=0,gl=null,Fg=0;function Qt(){throw Error(o(321))}function oc(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Re(t[n],e[n]))return!1;return!0}function uc(t,e,n,l,u,c){return On=c,vt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,D.H=t===null||t.memoizedState===null?Up:Ec,Ua=!1,c=n(l,u),Ua=!1,bl&&(c=tp(e,n,l,u)),Id(t),c}function Id(t){D.H=xr;var e=zt!==null&&zt.next!==null;if(On=0,Ft=zt=vt=null,Vi=!1,br=0,gl=null,e)throw Error(o(300));t===null||Pt||(t=t.dependencies,t!==null&&ki(t)&&(Pt=!0))}function tp(t,e,n,l){vt=t;var u=0;do{if(bl&&(gl=null),br=0,bl=!1,25<=u)throw Error(o(301));if(u+=1,Ft=zt=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}D.H=kp,c=e(n,l)}while(bl);return c}function Pg(){var t=D.H,e=t.useState()[0];return e=typeof e.then=="function"?gr(e):e,t=t.useState()[0],(zt!==null?zt.memoizedState:null)!==t&&(vt.flags|=1024),e}function cc(){var t=Zi!==0;return Zi=0,t}function sc(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function fc(t){if(Vi){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Vi=!1}On=0,Ft=zt=vt=null,bl=!1,br=Zi=0,gl=null}function de(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ft===null?vt.memoizedState=Ft=t:Ft=Ft.next=t,Ft}function Kt(){if(zt===null){var t=vt.alternate;t=t!==null?t.memoizedState:null}else t=zt.next;var e=Ft===null?vt.memoizedState:Ft.next;if(e!==null)Ft=e,zt=t;else{if(t===null)throw vt.alternate===null?Error(o(467)):Error(o(310));zt=t,t={memoizedState:zt.memoizedState,baseState:zt.baseState,baseQueue:zt.baseQueue,queue:zt.queue,next:null},Ft===null?vt.memoizedState=Ft=t:Ft=Ft.next=t}return Ft}function Ki(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function gr(t){var e=br;return br+=1,gl===null&&(gl=[]),t=Qd(gl,t,e),e=vt,(Ft===null?e.memoizedState:Ft.next)===null&&(e=e.alternate,D.H=e===null||e.memoizedState===null?Up:Ec),t}function $i(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return gr(t);if(t.$$typeof===q)return ie(t)}throw Error(o(438,String(t)))}function dc(t){var e=null,n=vt.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var l=vt.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(u){return u.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Ki(),vt.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),l=0;l<t;l++)n[l]=bt;return e.index++,n}function En(t,e){return typeof e=="function"?e(t):e}function Ji(t){var e=Kt();return pc(e,zt,t)}function pc(t,e,n){var l=t.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=n;var u=t.baseQueue,c=l.pending;if(c!==null){if(u!==null){var d=u.next;u.next=c.next,c.next=d}e.baseQueue=u=c,l.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{e=u.next;var b=d=null,O=null,_=e,H=!1;do{var Y=_.lane&-536870913;if(Y!==_.lane?(Et&Y)===Y:(On&Y)===Y){var M=_.revertLane;if(M===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null}),Y===dl&&(H=!0);else if((On&M)===M){_=_.next,M===dl&&(H=!0);continue}else Y={lane:0,revertLane:_.revertLane,gesture:null,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},O===null?(b=O=Y,d=c):O=O.next=Y,vt.lanes|=M,la|=M;Y=_.action,Ua&&n(c,Y),c=_.hasEagerState?_.eagerState:n(c,Y)}else M={lane:Y,revertLane:_.revertLane,gesture:_.gesture,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null},O===null?(b=O=M,d=c):O=O.next=M,vt.lanes|=Y,la|=Y;_=_.next}while(_!==null&&_!==e);if(O===null?d=c:O.next=b,!Re(c,t.memoizedState)&&(Pt=!0,H&&(n=pl,n!==null)))throw n;t.memoizedState=c,t.baseState=d,t.baseQueue=O,l.lastRenderedState=c}return u===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function hc(t){var e=Kt(),n=e.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=t;var l=n.dispatch,u=n.pending,c=e.memoizedState;if(u!==null){n.pending=null;var d=u=u.next;do c=t(c,d.action),d=d.next;while(d!==u);Re(c,e.memoizedState)||(Pt=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),n.lastRenderedState=c}return[c,l]}function ep(t,e,n){var l=vt,u=Kt(),c=At;if(c){if(n===void 0)throw Error(o(407));n=n()}else n=e();var d=!Re((zt||u).memoizedState,n);if(d&&(u.memoizedState=n,Pt=!0),u=u.queue,bc(lp.bind(null,l,u,t),[t]),u.getSnapshot!==e||d||Ft!==null&&Ft.memoizedState.tag&1){if(l.flags|=2048,yl(9,{destroy:void 0},ap.bind(null,l,u,n,e),null),Bt===null)throw Error(o(349));c||(On&127)!==0||np(l,e,n)}return n}function np(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=vt.updateQueue,e===null?(e=Ki(),vt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function ap(t,e,n,l){e.value=n,e.getSnapshot=l,rp(e)&&ip(t)}function lp(t,e,n){return n(function(){rp(e)&&ip(t)})}function rp(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Re(t,n)}catch{return!0}}function ip(t){var e=wa(t,2);e!==null&&xe(e,t,2)}function mc(t){var e=de();if(typeof t=="function"){var n=t;if(t=n(),Ua){Qn(!0);try{n()}finally{Qn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:t},e}function op(t,e,n,l){return t.baseState=n,pc(t,zt,typeof l=="function"?l:En)}function Wg(t,e,n,l,u){if(Wi(t))throw Error(o(485));if(t=e.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(d){c.listeners.push(d)}};D.T!==null?n(!0):c.isTransition=!1,l(c),n=e.pending,n===null?(c.next=e.pending=c,up(e,c)):(c.next=n.next,e.pending=n.next=c)}}function up(t,e){var n=e.action,l=e.payload,u=t.state;if(e.isTransition){var c=D.T,d={};D.T=d;try{var b=n(u,l),O=D.S;O!==null&&O(d,b),cp(t,e,b)}catch(_){vc(t,e,_)}finally{c!==null&&d.types!==null&&(c.types=d.types),D.T=c}}else try{c=n(u,l),cp(t,e,c)}catch(_){vc(t,e,_)}}function cp(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){sp(t,e,l)},function(l){return vc(t,e,l)}):sp(t,e,n)}function sp(t,e,n){e.status="fulfilled",e.value=n,fp(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,up(t,n)))}function vc(t,e,n){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=n,fp(e),e=e.next;while(e!==l)}t.action=null}function fp(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function dp(t,e){return e}function pp(t,e){if(At){var n=Bt.formState;if(n!==null){t:{var l=vt;if(At){if(qt){e:{for(var u=qt,c=Xe;u.nodeType!==8;){if(!c){u=null;break e}if(u=Qe(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){qt=Qe(u.nextSibling),l=u.data==="F!";break t}}Jn(l)}l=!1}l&&(e=n[0])}}return n=de(),n.memoizedState=n.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dp,lastRenderedState:e},n.queue=l,n=Mp.bind(null,vt,l),l.dispatch=n,l=mc(!1),c=Oc.bind(null,vt,!1,l.queue),l=de(),u={state:e,dispatch:null,action:t,pending:null},l.queue=u,n=Wg.bind(null,vt,u,c,n),u.dispatch=n,l.memoizedState=t,[e,n,!1]}function hp(t){var e=Kt();return mp(e,zt,t)}function mp(t,e,n){if(e=pc(t,e,dp)[0],t=Ji(En)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=gr(e)}catch(d){throw d===hl?qi:d}else l=e;e=Kt();var u=e.queue,c=u.dispatch;return n!==e.memoizedState&&(vt.flags|=2048,yl(9,{destroy:void 0},Ig.bind(null,u,n),null)),[l,c,t]}function Ig(t,e){t.action=e}function vp(t){var e=Kt(),n=zt;if(n!==null)return mp(e,n,t);Kt(),e=e.memoizedState,n=Kt();var l=n.queue.dispatch;return n.memoizedState=t,[e,l,!1]}function yl(t,e,n,l){return t={tag:t,create:n,deps:l,inst:e,next:null},e=vt.updateQueue,e===null&&(e=Ki(),vt.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(l=n.next,n.next=t,t.next=l,e.lastEffect=t),t}function bp(){return Kt().memoizedState}function Fi(t,e,n,l){var u=de();vt.flags|=t,u.memoizedState=yl(1|e,{destroy:void 0},n,l===void 0?null:l)}function Pi(t,e,n,l){var u=Kt();l=l===void 0?null:l;var c=u.memoizedState.inst;zt!==null&&l!==null&&oc(l,zt.memoizedState.deps)?u.memoizedState=yl(e,c,n,l):(vt.flags|=t,u.memoizedState=yl(1|e,c,n,l))}function gp(t,e){Fi(8390656,8,t,e)}function bc(t,e){Pi(2048,8,t,e)}function ty(t){vt.flags|=4;var e=vt.updateQueue;if(e===null)e=Ki(),vt.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function yp(t){var e=Kt().memoizedState;return ty({ref:e,nextImpl:t}),function(){if((Dt&2)!==0)throw Error(o(440));return e.impl.apply(void 0,arguments)}}function xp(t,e){return Pi(4,2,t,e)}function Sp(t,e){return Pi(4,4,t,e)}function Op(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Ep(t,e,n){n=n!=null?n.concat([t]):null,Pi(4,4,Op.bind(null,e,t),n)}function gc(){}function Tp(t,e){var n=Kt();e=e===void 0?null:e;var l=n.memoizedState;return e!==null&&oc(e,l[1])?l[0]:(n.memoizedState=[t,e],t)}function Ap(t,e){var n=Kt();e=e===void 0?null:e;var l=n.memoizedState;if(e!==null&&oc(e,l[1]))return l[0];if(l=t(),Ua){Qn(!0);try{t()}finally{Qn(!1)}}return n.memoizedState=[l,e],l}function yc(t,e,n){return n===void 0||(On&1073741824)!==0&&(Et&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=wh(),vt.lanes|=t,la|=t,n)}function wp(t,e,n,l){return Re(n,e)?n:vl.current!==null?(t=yc(t,n,l),Re(t,e)||(Pt=!0),t):(On&42)===0||(On&1073741824)!==0&&(Et&261930)===0?(Pt=!0,t.memoizedState=n):(t=wh(),vt.lanes|=t,la|=t,e)}function Rp(t,e,n,l,u){var c=Z.p;Z.p=c!==0&&8>c?c:8;var d=D.T,b={};D.T=b,Oc(t,!1,e,n);try{var O=u(),_=D.S;if(_!==null&&_(b,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var H=Jg(O,l);yr(t,e,H,ze(t))}else yr(t,e,l,ze(t))}catch(Y){yr(t,e,{then:function(){},status:"rejected",reason:Y},ze())}finally{Z.p=c,d!==null&&b.types!==null&&(d.types=b.types),D.T=d}}function ey(){}function xc(t,e,n,l){if(t.tag!==5)throw Error(o(476));var u=Cp(t).queue;Rp(t,u,e,P,n===null?ey:function(){return Dp(t),n(l)})}function Cp(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:P,baseState:P,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:P},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Dp(t){var e=Cp(t);e.next===null&&(e=t.alternate.memoizedState),yr(t,e.next.queue,{},ze())}function Sc(){return ie(kr)}function Np(){return Kt().memoizedState}function _p(){return Kt().memoizedState}function ny(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=ze();t=Wn(n);var l=In(e,t,n);l!==null&&(xe(l,e,n),hr(l,e,n)),e={cache:Fu()},t.payload=e;return}e=e.return}}function ay(t,e,n){var l=ze();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Wi(t)?zp(e,n):(n=qu(t,e,n,l),n!==null&&(xe(n,t,l),jp(n,e,l)))}function Mp(t,e,n){var l=ze();yr(t,e,n,l)}function yr(t,e,n,l){var u={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Wi(t))zp(e,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var d=e.lastRenderedState,b=c(d,n);if(u.hasEagerState=!0,u.eagerState=b,Re(b,d))return Mi(t,e,u,0),Bt===null&&_i(),!1}catch{}if(n=qu(t,e,u,l),n!==null)return xe(n,t,l),jp(n,e,l),!0}return!1}function Oc(t,e,n,l){if(l={lane:2,revertLane:ts(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Wi(t)){if(e)throw Error(o(479))}else e=qu(t,n,l,2),e!==null&&xe(e,t,2)}function Wi(t){var e=t.alternate;return t===vt||e!==null&&e===vt}function zp(t,e){bl=Vi=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function jp(t,e,n){if((n&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,n|=l,e.lanes=n,qf(t,n)}}var xr={readContext:ie,use:$i,useCallback:Qt,useContext:Qt,useEffect:Qt,useImperativeHandle:Qt,useLayoutEffect:Qt,useInsertionEffect:Qt,useMemo:Qt,useReducer:Qt,useRef:Qt,useState:Qt,useDebugValue:Qt,useDeferredValue:Qt,useTransition:Qt,useSyncExternalStore:Qt,useId:Qt,useHostTransitionStatus:Qt,useFormState:Qt,useActionState:Qt,useOptimistic:Qt,useMemoCache:Qt,useCacheRefresh:Qt};xr.useEffectEvent=Qt;var Up={readContext:ie,use:$i,useCallback:function(t,e){return de().memoizedState=[t,e===void 0?null:e],t},useContext:ie,useEffect:gp,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,Fi(4194308,4,Op.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Fi(4194308,4,t,e)},useInsertionEffect:function(t,e){Fi(4,2,t,e)},useMemo:function(t,e){var n=de();e=e===void 0?null:e;var l=t();if(Ua){Qn(!0);try{t()}finally{Qn(!1)}}return n.memoizedState=[l,e],l},useReducer:function(t,e,n){var l=de();if(n!==void 0){var u=n(e);if(Ua){Qn(!0);try{n(e)}finally{Qn(!1)}}}else u=e;return l.memoizedState=l.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},l.queue=t,t=t.dispatch=ay.bind(null,vt,t),[l.memoizedState,t]},useRef:function(t){var e=de();return t={current:t},e.memoizedState=t},useState:function(t){t=mc(t);var e=t.queue,n=Mp.bind(null,vt,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:gc,useDeferredValue:function(t,e){var n=de();return yc(n,t,e)},useTransition:function(){var t=mc(!1);return t=Rp.bind(null,vt,t.queue,!0,!1),de().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var l=vt,u=de();if(At){if(n===void 0)throw Error(o(407));n=n()}else{if(n=e(),Bt===null)throw Error(o(349));(Et&127)!==0||np(l,e,n)}u.memoizedState=n;var c={value:n,getSnapshot:e};return u.queue=c,gp(lp.bind(null,l,c,t),[t]),l.flags|=2048,yl(9,{destroy:void 0},ap.bind(null,l,c,n,e),null),n},useId:function(){var t=de(),e=Bt.identifierPrefix;if(At){var n=on,l=rn;n=(l&~(1<<32-we(l)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Zi++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=Fg++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Sc,useFormState:pp,useActionState:pp,useOptimistic:function(t){var e=de();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=Oc.bind(null,vt,!0,n),n.dispatch=e,[t,e]},useMemoCache:dc,useCacheRefresh:function(){return de().memoizedState=ny.bind(null,vt)},useEffectEvent:function(t){var e=de(),n={impl:t};return e.memoizedState=n,function(){if((Dt&2)!==0)throw Error(o(440));return n.impl.apply(void 0,arguments)}}},Ec={readContext:ie,use:$i,useCallback:Tp,useContext:ie,useEffect:bc,useImperativeHandle:Ep,useInsertionEffect:xp,useLayoutEffect:Sp,useMemo:Ap,useReducer:Ji,useRef:bp,useState:function(){return Ji(En)},useDebugValue:gc,useDeferredValue:function(t,e){var n=Kt();return wp(n,zt.memoizedState,t,e)},useTransition:function(){var t=Ji(En)[0],e=Kt().memoizedState;return[typeof t=="boolean"?t:gr(t),e]},useSyncExternalStore:ep,useId:Np,useHostTransitionStatus:Sc,useFormState:hp,useActionState:hp,useOptimistic:function(t,e){var n=Kt();return op(n,zt,t,e)},useMemoCache:dc,useCacheRefresh:_p};Ec.useEffectEvent=yp;var kp={readContext:ie,use:$i,useCallback:Tp,useContext:ie,useEffect:bc,useImperativeHandle:Ep,useInsertionEffect:xp,useLayoutEffect:Sp,useMemo:Ap,useReducer:hc,useRef:bp,useState:function(){return hc(En)},useDebugValue:gc,useDeferredValue:function(t,e){var n=Kt();return zt===null?yc(n,t,e):wp(n,zt.memoizedState,t,e)},useTransition:function(){var t=hc(En)[0],e=Kt().memoizedState;return[typeof t=="boolean"?t:gr(t),e]},useSyncExternalStore:ep,useId:Np,useHostTransitionStatus:Sc,useFormState:vp,useActionState:vp,useOptimistic:function(t,e){var n=Kt();return zt!==null?op(n,zt,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:dc,useCacheRefresh:_p};kp.useEffectEvent=yp;function Tc(t,e,n,l){e=t.memoizedState,n=n(l,e),n=n==null?e:y({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ac={enqueueSetState:function(t,e,n){t=t._reactInternals;var l=ze(),u=Wn(l);u.payload=e,n!=null&&(u.callback=n),e=In(t,u,l),e!==null&&(xe(e,t,l),hr(e,t,l))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var l=ze(),u=Wn(l);u.tag=1,u.payload=e,n!=null&&(u.callback=n),e=In(t,u,l),e!==null&&(xe(e,t,l),hr(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=ze(),l=Wn(n);l.tag=2,e!=null&&(l.callback=e),e=In(t,l,n),e!==null&&(xe(e,t,n),hr(e,t,n))}};function Bp(t,e,n,l,u,c,d){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,c,d):e.prototype&&e.prototype.isPureReactComponent?!ir(n,l)||!ir(u,c):!0}function Hp(t,e,n,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,l),e.state!==t&&Ac.enqueueReplaceState(e,e.state,null)}function ka(t,e){var n=e;if("ref"in e){n={};for(var l in e)l!=="ref"&&(n[l]=e[l])}if(t=t.defaultProps){n===e&&(n=y({},n));for(var u in t)n[u]===void 0&&(n[u]=t[u])}return n}function qp(t){Ni(t)}function Lp(t){console.error(t)}function Yp(t){Ni(t)}function Ii(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function Xp(t,e,n){try{var l=t.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function wc(t,e,n){return n=Wn(n),n.tag=3,n.payload={element:null},n.callback=function(){Ii(t,e)},n}function Gp(t){return t=Wn(t),t.tag=3,t}function Qp(t,e,n,l){var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var c=l.value;t.payload=function(){return u(c)},t.callback=function(){Xp(e,n,l)}}var d=n.stateNode;d!==null&&typeof d.componentDidCatch=="function"&&(t.callback=function(){Xp(e,n,l),typeof u!="function"&&(ra===null?ra=new Set([this]):ra.add(this));var b=l.stack;this.componentDidCatch(l.value,{componentStack:b!==null?b:""})})}function ly(t,e,n,l,u){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=n.alternate,e!==null&&fl(e,n,u,!0),n=De.current,n!==null){switch(n.tag){case 31:case 13:return Ge===null?fo():n.alternate===null&&Vt===0&&(Vt=3),n.flags&=-257,n.flags|=65536,n.lanes=u,l===Li?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([l]):e.add(l),Pc(t,l,u)),!1;case 22:return n.flags|=65536,l===Li?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([l]):n.add(l)),Pc(t,l,u)),!1}throw Error(o(435,n.tag))}return Pc(t,l,u),fo(),!1}if(At)return e=De.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=u,l!==Vu&&(t=Error(o(422),{cause:l}),cr(qe(t,n)))):(l!==Vu&&(e=Error(o(423),{cause:l}),cr(qe(e,n))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,l=qe(l,n),u=wc(t.stateNode,l,u),nc(t,u),Vt!==4&&(Vt=2)),!1;var c=Error(o(520),{cause:l});if(c=qe(c,n),Cr===null?Cr=[c]:Cr.push(c),Vt!==4&&(Vt=2),e===null)return!0;l=qe(l,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=u&-u,n.lanes|=t,t=wc(n.stateNode,l,t),nc(n,t),!1;case 1:if(e=n.type,c=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ra===null||!ra.has(c))))return n.flags|=65536,u&=-u,n.lanes|=u,u=Gp(u),Qp(u,t,n,l),nc(n,u),!1}n=n.return}while(n!==null);return!1}var Rc=Error(o(461)),Pt=!1;function oe(t,e,n,l){e.child=t===null?$d(e,null,n,l):ja(e,t.child,n,l)}function Vp(t,e,n,l,u){n=n.render;var c=e.ref;if("ref"in l){var d={};for(var b in l)b!=="ref"&&(d[b]=l[b])}else d=l;return Na(e),l=uc(t,e,n,d,c,u),b=cc(),t!==null&&!Pt?(sc(t,e,u),Tn(t,e,u)):(At&&b&&Gu(e),e.flags|=1,oe(t,e,l,u),e.child)}function Zp(t,e,n,l,u){if(t===null){var c=n.type;return typeof c=="function"&&!Lu(c)&&c.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=c,Kp(t,e,c,l,u)):(t=ji(n.type,null,l,e,e.mode,u),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!Uc(t,u)){var d=c.memoizedProps;if(n=n.compare,n=n!==null?n:ir,n(d,l)&&t.ref===e.ref)return Tn(t,e,u)}return e.flags|=1,t=gn(c,l),t.ref=e.ref,t.return=e,e.child=t}function Kp(t,e,n,l,u){if(t!==null){var c=t.memoizedProps;if(ir(c,l)&&t.ref===e.ref)if(Pt=!1,e.pendingProps=l=c,Uc(t,u))(t.flags&131072)!==0&&(Pt=!0);else return e.lanes=t.lanes,Tn(t,e,u)}return Cc(t,e,n,l,u)}function $p(t,e,n,l){var u=l.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|n:n,t!==null){for(l=e.child=t.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~c}else l=0,e.child=null;return Jp(t,e,c,n,l)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Hi(e,c!==null?c.cachePool:null),c!==null?Pd(e,c):lc(),Wd(e);else return l=e.lanes=536870912,Jp(t,e,c!==null?c.baseLanes|n:n,n,l)}else c!==null?(Hi(e,c.cachePool),Pd(e,c),ea(),e.memoizedState=null):(t!==null&&Hi(e,null),lc(),ea());return oe(t,e,u,n),e.child}function Sr(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Jp(t,e,n,l,u){var c=Wu();return c=c===null?null:{parent:Jt._currentValue,pool:c},e.memoizedState={baseLanes:n,cachePool:c},t!==null&&Hi(e,null),lc(),Wd(e),t!==null&&fl(t,e,l,!0),e.childLanes=u,null}function to(t,e){return e=no({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Fp(t,e,n){return ja(e,t.child,null,n),t=to(e,e.pendingProps),t.flags|=2,Ne(e),e.memoizedState=null,t}function ry(t,e,n){var l=e.pendingProps,u=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(At){if(l.mode==="hidden")return t=to(e,l),e.lanes=536870912,Sr(null,t);if(ic(e),(t=qt)?(t=um(t,Xe),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Kn!==null?{id:rn,overflow:on}:null,retryLane:536870912,hydrationErrors:null},n=zd(t),n.return=e,e.child=n,re=e,qt=null)):t=null,t===null)throw Jn(e);return e.lanes=536870912,null}return to(e,l)}var c=t.memoizedState;if(c!==null){var d=c.dehydrated;if(ic(e),u)if(e.flags&256)e.flags&=-257,e=Fp(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(o(558));else if(Pt||fl(t,e,n,!1),u=(n&t.childLanes)!==0,Pt||u){if(l=Bt,l!==null&&(d=Lf(l,n),d!==0&&d!==c.retryLane))throw c.retryLane=d,wa(t,d),xe(l,t,d),Rc;fo(),e=Fp(t,e,n)}else t=c.treeContext,qt=Qe(d.nextSibling),re=e,At=!0,$n=null,Xe=!1,t!==null&&kd(e,t),e=to(e,l),e.flags|=4096;return e}return t=gn(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function eo(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Cc(t,e,n,l,u){return Na(e),n=uc(t,e,n,l,void 0,u),l=cc(),t!==null&&!Pt?(sc(t,e,u),Tn(t,e,u)):(At&&l&&Gu(e),e.flags|=1,oe(t,e,n,u),e.child)}function Pp(t,e,n,l,u,c){return Na(e),e.updateQueue=null,n=tp(e,l,n,u),Id(t),l=cc(),t!==null&&!Pt?(sc(t,e,c),Tn(t,e,c)):(At&&l&&Gu(e),e.flags|=1,oe(t,e,n,c),e.child)}function Wp(t,e,n,l,u){if(Na(e),e.stateNode===null){var c=ol,d=n.contextType;typeof d=="object"&&d!==null&&(c=ie(d)),c=new n(l,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Ac,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=l,c.state=e.memoizedState,c.refs={},tc(e),d=n.contextType,c.context=typeof d=="object"&&d!==null?ie(d):ol,c.state=e.memoizedState,d=n.getDerivedStateFromProps,typeof d=="function"&&(Tc(e,n,d,l),c.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(d=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),d!==c.state&&Ac.enqueueReplaceState(c,c.state,null),vr(e,l,c,u),mr(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){c=e.stateNode;var b=e.memoizedProps,O=ka(n,b);c.props=O;var _=c.context,H=n.contextType;d=ol,typeof H=="object"&&H!==null&&(d=ie(H));var Y=n.getDerivedStateFromProps;H=typeof Y=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=e.pendingProps!==b,H||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||_!==d)&&Hp(e,c,l,d),Pn=!1;var M=e.memoizedState;c.state=M,vr(e,l,c,u),mr(),_=e.memoizedState,b||M!==_||Pn?(typeof Y=="function"&&(Tc(e,n,Y,l),_=e.memoizedState),(O=Pn||Bp(e,n,O,l,M,_,d))?(H||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=_),c.props=l,c.state=_,c.context=d,l=O):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{c=e.stateNode,ec(t,e),d=e.memoizedProps,H=ka(n,d),c.props=H,Y=e.pendingProps,M=c.context,_=n.contextType,O=ol,typeof _=="object"&&_!==null&&(O=ie(_)),b=n.getDerivedStateFromProps,(_=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(d!==Y||M!==O)&&Hp(e,c,l,O),Pn=!1,M=e.memoizedState,c.state=M,vr(e,l,c,u),mr();var k=e.memoizedState;d!==Y||M!==k||Pn||t!==null&&t.dependencies!==null&&ki(t.dependencies)?(typeof b=="function"&&(Tc(e,n,b,l),k=e.memoizedState),(H=Pn||Bp(e,n,H,l,M,k,O)||t!==null&&t.dependencies!==null&&ki(t.dependencies))?(_||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(l,k,O),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(l,k,O)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||d===t.memoizedProps&&M===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||d===t.memoizedProps&&M===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=k),c.props=l,c.state=k,c.context=O,l=H):(typeof c.componentDidUpdate!="function"||d===t.memoizedProps&&M===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||d===t.memoizedProps&&M===t.memoizedState||(e.flags|=1024),l=!1)}return c=l,eo(t,e),l=(e.flags&128)!==0,c||l?(c=e.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&l?(e.child=ja(e,t.child,null,u),e.child=ja(e,null,n,u)):oe(t,e,n,u),e.memoizedState=c.state,t=e.child):t=Tn(t,e,u),t}function Ip(t,e,n,l){return Ca(),e.flags|=256,oe(t,e,n,l),e.child}var Dc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Nc(t){return{baseLanes:t,cachePool:Xd()}}function _c(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Me),t}function th(t,e,n){var l=e.pendingProps,u=!1,c=(e.flags&128)!==0,d;if((d=c)||(d=t!==null&&t.memoizedState===null?!1:(Zt.current&2)!==0),d&&(u=!0,e.flags&=-129),d=(e.flags&32)!==0,e.flags&=-33,t===null){if(At){if(u?ta(e):ea(),(t=qt)?(t=um(t,Xe),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Kn!==null?{id:rn,overflow:on}:null,retryLane:536870912,hydrationErrors:null},n=zd(t),n.return=e,e.child=n,re=e,qt=null)):t=null,t===null)throw Jn(e);return ps(t)?e.lanes=32:e.lanes=536870912,null}var b=l.children;return l=l.fallback,u?(ea(),u=e.mode,b=no({mode:"hidden",children:b},u),l=Ra(l,u,n,null),b.return=e,l.return=e,b.sibling=l,e.child=b,l=e.child,l.memoizedState=Nc(n),l.childLanes=_c(t,d,n),e.memoizedState=Dc,Sr(null,l)):(ta(e),Mc(e,b))}var O=t.memoizedState;if(O!==null&&(b=O.dehydrated,b!==null)){if(c)e.flags&256?(ta(e),e.flags&=-257,e=zc(t,e,n)):e.memoizedState!==null?(ea(),e.child=t.child,e.flags|=128,e=null):(ea(),b=l.fallback,u=e.mode,l=no({mode:"visible",children:l.children},u),b=Ra(b,u,n,null),b.flags|=2,l.return=e,b.return=e,l.sibling=b,e.child=l,ja(e,t.child,null,n),l=e.child,l.memoizedState=Nc(n),l.childLanes=_c(t,d,n),e.memoizedState=Dc,e=Sr(null,l));else if(ta(e),ps(b)){if(d=b.nextSibling&&b.nextSibling.dataset,d)var _=d.dgst;d=_,l=Error(o(419)),l.stack="",l.digest=d,cr({value:l,source:null,stack:null}),e=zc(t,e,n)}else if(Pt||fl(t,e,n,!1),d=(n&t.childLanes)!==0,Pt||d){if(d=Bt,d!==null&&(l=Lf(d,n),l!==0&&l!==O.retryLane))throw O.retryLane=l,wa(t,l),xe(d,t,l),Rc;ds(b)||fo(),e=zc(t,e,n)}else ds(b)?(e.flags|=192,e.child=t.child,e=null):(t=O.treeContext,qt=Qe(b.nextSibling),re=e,At=!0,$n=null,Xe=!1,t!==null&&kd(e,t),e=Mc(e,l.children),e.flags|=4096);return e}return u?(ea(),b=l.fallback,u=e.mode,O=t.child,_=O.sibling,l=gn(O,{mode:"hidden",children:l.children}),l.subtreeFlags=O.subtreeFlags&65011712,_!==null?b=gn(_,b):(b=Ra(b,u,n,null),b.flags|=2),b.return=e,l.return=e,l.sibling=b,e.child=l,Sr(null,l),l=e.child,b=t.child.memoizedState,b===null?b=Nc(n):(u=b.cachePool,u!==null?(O=Jt._currentValue,u=u.parent!==O?{parent:O,pool:O}:u):u=Xd(),b={baseLanes:b.baseLanes|n,cachePool:u}),l.memoizedState=b,l.childLanes=_c(t,d,n),e.memoizedState=Dc,Sr(t.child,l)):(ta(e),n=t.child,t=n.sibling,n=gn(n,{mode:"visible",children:l.children}),n.return=e,n.sibling=null,t!==null&&(d=e.deletions,d===null?(e.deletions=[t],e.flags|=16):d.push(t)),e.child=n,e.memoizedState=null,n)}function Mc(t,e){return e=no({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function no(t,e){return t=Ce(22,t,null,e),t.lanes=0,t}function zc(t,e,n){return ja(e,t.child,null,n),t=Mc(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function eh(t,e,n){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),$u(t.return,e,n)}function jc(t,e,n,l,u,c){var d=t.memoizedState;d===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:u,treeForkCount:c}:(d.isBackwards=e,d.rendering=null,d.renderingStartTime=0,d.last=l,d.tail=n,d.tailMode=u,d.treeForkCount=c)}function nh(t,e,n){var l=e.pendingProps,u=l.revealOrder,c=l.tail;l=l.children;var d=Zt.current,b=(d&2)!==0;if(b?(d=d&1|2,e.flags|=128):d&=1,$(Zt,d),oe(t,e,l,n),l=At?ur:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&eh(t,n,e);else if(t.tag===19)eh(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(n=e.child,u=null;n!==null;)t=n.alternate,t!==null&&Qi(t)===null&&(u=n),n=n.sibling;n=u,n===null?(u=e.child,e.child=null):(u=n.sibling,n.sibling=null),jc(e,!1,u,n,c,l);break;case"backwards":case"unstable_legacy-backwards":for(n=null,u=e.child,e.child=null;u!==null;){if(t=u.alternate,t!==null&&Qi(t)===null){e.child=u;break}t=u.sibling,u.sibling=n,n=u,u=t}jc(e,!0,n,null,c,l);break;case"together":jc(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function Tn(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),la|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(fl(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(o(153));if(e.child!==null){for(t=e.child,n=gn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=gn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Uc(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&ki(t)))}function iy(t,e,n){switch(e.tag){case 3:Ht(e,e.stateNode.containerInfo),Fn(e,Jt,t.memoizedState.cache),Ca();break;case 27:case 5:Je(e);break;case 4:Ht(e,e.stateNode.containerInfo);break;case 10:Fn(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,ic(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(ta(e),e.flags|=128,null):(n&e.child.childLanes)!==0?th(t,e,n):(ta(e),t=Tn(t,e,n),t!==null?t.sibling:null);ta(e);break;case 19:var u=(t.flags&128)!==0;if(l=(n&e.childLanes)!==0,l||(fl(t,e,n,!1),l=(n&e.childLanes)!==0),u){if(l)return nh(t,e,n);e.flags|=128}if(u=e.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),$(Zt,Zt.current),l)break;return null;case 22:return e.lanes=0,$p(t,e,n,e.pendingProps);case 24:Fn(e,Jt,t.memoizedState.cache)}return Tn(t,e,n)}function ah(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)Pt=!0;else{if(!Uc(t,n)&&(e.flags&128)===0)return Pt=!1,iy(t,e,n);Pt=(t.flags&131072)!==0}else Pt=!1,At&&(e.flags&1048576)!==0&&Ud(e,ur,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=Ma(e.elementType),e.type=t,typeof t=="function")Lu(t)?(l=ka(t,l),e.tag=1,e=Wp(null,e,t,l,n)):(e.tag=0,e=Cc(null,e,t,l,n));else{if(t!=null){var u=t.$$typeof;if(u===G){e.tag=11,e=Vp(null,e,t,l,n);break t}else if(u===X){e.tag=14,e=Zp(null,e,t,l,n);break t}}throw e=gt(t)||t,Error(o(306,e,""))}}return e;case 0:return Cc(t,e,e.type,e.pendingProps,n);case 1:return l=e.type,u=ka(l,e.pendingProps),Wp(t,e,l,u,n);case 3:t:{if(Ht(e,e.stateNode.containerInfo),t===null)throw Error(o(387));l=e.pendingProps;var c=e.memoizedState;u=c.element,ec(t,e),vr(e,l,null,n);var d=e.memoizedState;if(l=d.cache,Fn(e,Jt,l),l!==c.cache&&Ju(e,[Jt],n,!0),mr(),l=d.element,c.isDehydrated)if(c={element:l,isDehydrated:!1,cache:d.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Ip(t,e,l,n);break t}else if(l!==u){u=qe(Error(o(424)),e),cr(u),e=Ip(t,e,l,n);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,qt=Qe(t.firstChild),re=e,At=!0,$n=null,Xe=!0,n=$d(e,null,l,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ca(),l===u){e=Tn(t,e,n);break t}oe(t,e,l,n)}e=e.child}return e;case 26:return eo(t,e),t===null?(n=hm(e.type,null,e.pendingProps,null))?e.memoizedState=n:At||(n=e.type,t=e.pendingProps,l=yo(pt.current).createElement(n),l[le]=e,l[he]=t,ue(l,n,t),ee(l),e.stateNode=l):e.memoizedState=hm(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Je(e),t===null&&At&&(l=e.stateNode=fm(e.type,e.pendingProps,pt.current),re=e,Xe=!0,u=qt,ca(e.type)?(hs=u,qt=Qe(l.firstChild)):qt=u),oe(t,e,e.pendingProps.children,n),eo(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&At&&((u=l=qt)&&(l=ky(l,e.type,e.pendingProps,Xe),l!==null?(e.stateNode=l,re=e,qt=Qe(l.firstChild),Xe=!1,u=!0):u=!1),u||Jn(e)),Je(e),u=e.type,c=e.pendingProps,d=t!==null?t.memoizedProps:null,l=c.children,cs(u,c)?l=null:d!==null&&cs(u,d)&&(e.flags|=32),e.memoizedState!==null&&(u=uc(t,e,Pg,null,null,n),kr._currentValue=u),eo(t,e),oe(t,e,l,n),e.child;case 6:return t===null&&At&&((t=n=qt)&&(n=By(n,e.pendingProps,Xe),n!==null?(e.stateNode=n,re=e,qt=null,t=!0):t=!1),t||Jn(e)),null;case 13:return th(t,e,n);case 4:return Ht(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=ja(e,null,l,n):oe(t,e,l,n),e.child;case 11:return Vp(t,e,e.type,e.pendingProps,n);case 7:return oe(t,e,e.pendingProps,n),e.child;case 8:return oe(t,e,e.pendingProps.children,n),e.child;case 12:return oe(t,e,e.pendingProps.children,n),e.child;case 10:return l=e.pendingProps,Fn(e,e.type,l.value),oe(t,e,l.children,n),e.child;case 9:return u=e.type._context,l=e.pendingProps.children,Na(e),u=ie(u),l=l(u),e.flags|=1,oe(t,e,l,n),e.child;case 14:return Zp(t,e,e.type,e.pendingProps,n);case 15:return Kp(t,e,e.type,e.pendingProps,n);case 19:return nh(t,e,n);case 31:return ry(t,e,n);case 22:return $p(t,e,n,e.pendingProps);case 24:return Na(e),l=ie(Jt),t===null?(u=Wu(),u===null&&(u=Bt,c=Fu(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=n),u=c),e.memoizedState={parent:l,cache:u},tc(e),Fn(e,Jt,u)):((t.lanes&n)!==0&&(ec(t,e),vr(e,null,null,n),mr()),u=t.memoizedState,c=e.memoizedState,u.parent!==l?(u={parent:l,cache:l},e.memoizedState=u,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=u),Fn(e,Jt,l)):(l=c.cache,Fn(e,Jt,l),l!==u.cache&&Ju(e,[Jt],n,!0))),oe(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(o(156,e.tag))}function An(t){t.flags|=4}function kc(t,e,n,l,u){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(Nh())t.flags|=8192;else throw za=Li,Iu}else t.flags&=-16777217}function lh(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!ym(e))if(Nh())t.flags|=8192;else throw za=Li,Iu}function ao(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Bf():536870912,t.lanes|=e,El|=e)}function Or(t,e){if(!At)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function Lt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,l=0;if(e)for(var u=t.child;u!==null;)n|=u.lanes|u.childLanes,l|=u.subtreeFlags&65011712,l|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)n|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=l,t.childLanes=n,e}function oy(t,e,n){var l=e.pendingProps;switch(Qu(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Lt(e),null;case 1:return Lt(e),null;case 3:return n=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Sn(Jt),Nt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(sl(e)?An(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Zu())),Lt(e),null;case 26:var u=e.type,c=e.memoizedState;return t===null?(An(e),c!==null?(Lt(e),lh(e,c)):(Lt(e),kc(e,u,null,l,n))):c?c!==t.memoizedState?(An(e),Lt(e),lh(e,c)):(Lt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&An(e),Lt(e),kc(e,u,t,l,n)),null;case 27:if(ln(e),n=pt.current,u=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&An(e);else{if(!l){if(e.stateNode===null)throw Error(o(166));return Lt(e),null}t=F.current,sl(e)?Bd(e):(t=fm(u,l,n),e.stateNode=t,An(e))}return Lt(e),null;case 5:if(ln(e),u=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&An(e);else{if(!l){if(e.stateNode===null)throw Error(o(166));return Lt(e),null}if(c=F.current,sl(e))Bd(e);else{var d=yo(pt.current);switch(c){case 1:c=d.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=d.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=d.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=d.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=d.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof l.is=="string"?d.createElement("select",{is:l.is}):d.createElement("select"),l.multiple?c.multiple=!0:l.size&&(c.size=l.size);break;default:c=typeof l.is=="string"?d.createElement(u,{is:l.is}):d.createElement(u)}}c[le]=e,c[he]=l;t:for(d=e.child;d!==null;){if(d.tag===5||d.tag===6)c.appendChild(d.stateNode);else if(d.tag!==4&&d.tag!==27&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break t;for(;d.sibling===null;){if(d.return===null||d.return===e)break t;d=d.return}d.sibling.return=d.return,d=d.sibling}e.stateNode=c;t:switch(ue(c,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&An(e)}}return Lt(e),kc(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&An(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(o(166));if(t=pt.current,sl(e)){if(t=e.stateNode,n=e.memoizedProps,l=null,u=re,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}t[le]=e,t=!!(t.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||tm(t.nodeValue,n)),t||Jn(e,!0)}else t=yo(t).createTextNode(l),t[le]=e,e.stateNode=t}return Lt(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(l=sl(e),n!==null){if(t===null){if(!l)throw Error(o(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(557));t[le]=e}else Ca(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Lt(e),t=!1}else n=Zu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Ne(e),e):(Ne(e),null);if((e.flags&128)!==0)throw Error(o(558))}return Lt(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=sl(e),l!==null&&l.dehydrated!==null){if(t===null){if(!u)throw Error(o(318));if(u=e.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(o(317));u[le]=e}else Ca(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Lt(e),u=!1}else u=Zu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return e.flags&256?(Ne(e),e):(Ne(e),null)}return Ne(e),(e.flags&128)!==0?(e.lanes=n,e):(n=l!==null,t=t!==null&&t.memoizedState!==null,n&&(l=e.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),c=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(c=l.memoizedState.cachePool.pool),c!==u&&(l.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),ao(e,e.updateQueue),Lt(e),null);case 4:return Nt(),t===null&&ls(e.stateNode.containerInfo),Lt(e),null;case 10:return Sn(e.type),Lt(e),null;case 19:if(B(Zt),l=e.memoizedState,l===null)return Lt(e),null;if(u=(e.flags&128)!==0,c=l.rendering,c===null)if(u)Or(l,!1);else{if(Vt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=Qi(t),c!==null){for(e.flags|=128,Or(l,!1),t=c.updateQueue,e.updateQueue=t,ao(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)Md(n,t),n=n.sibling;return $(Zt,Zt.current&1|2),At&&yn(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&ae()>uo&&(e.flags|=128,u=!0,Or(l,!1),e.lanes=4194304)}else{if(!u)if(t=Qi(c),t!==null){if(e.flags|=128,u=!0,t=t.updateQueue,e.updateQueue=t,ao(e,t),Or(l,!0),l.tail===null&&l.tailMode==="hidden"&&!c.alternate&&!At)return Lt(e),null}else 2*ae()-l.renderingStartTime>uo&&n!==536870912&&(e.flags|=128,u=!0,Or(l,!1),e.lanes=4194304);l.isBackwards?(c.sibling=e.child,e.child=c):(t=l.last,t!==null?t.sibling=c:e.child=c,l.last=c)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=ae(),t.sibling=null,n=Zt.current,$(Zt,u?n&1|2:n&1),At&&yn(e,l.treeForkCount),t):(Lt(e),null);case 22:case 23:return Ne(e),rc(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(n&536870912)!==0&&(e.flags&128)===0&&(Lt(e),e.subtreeFlags&6&&(e.flags|=8192)):Lt(e),n=e.updateQueue,n!==null&&ao(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==n&&(e.flags|=2048),t!==null&&B(_a),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Sn(Jt),Lt(e),null;case 25:return null;case 30:return null}throw Error(o(156,e.tag))}function uy(t,e){switch(Qu(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Sn(Jt),Nt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return ln(e),null;case 31:if(e.memoizedState!==null){if(Ne(e),e.alternate===null)throw Error(o(340));Ca()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ne(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(o(340));Ca()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return B(Zt),null;case 4:return Nt(),null;case 10:return Sn(e.type),null;case 22:case 23:return Ne(e),rc(),t!==null&&B(_a),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Sn(Jt),null;case 25:return null;default:return null}}function rh(t,e){switch(Qu(e),e.tag){case 3:Sn(Jt),Nt();break;case 26:case 27:case 5:ln(e);break;case 4:Nt();break;case 31:e.memoizedState!==null&&Ne(e);break;case 13:Ne(e);break;case 19:B(Zt);break;case 10:Sn(e.type);break;case 22:case 23:Ne(e),rc(),t!==null&&B(_a);break;case 24:Sn(Jt)}}function Er(t,e){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var u=l.next;n=u;do{if((n.tag&t)===t){l=void 0;var c=n.create,d=n.inst;l=c(),d.destroy=l}n=n.next}while(n!==u)}}catch(b){Mt(e,e.return,b)}}function na(t,e,n){try{var l=e.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var c=u.next;l=c;do{if((l.tag&t)===t){var d=l.inst,b=d.destroy;if(b!==void 0){d.destroy=void 0,u=e;var O=n,_=b;try{_()}catch(H){Mt(u,O,H)}}}l=l.next}while(l!==c)}}catch(H){Mt(e,e.return,H)}}function ih(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{Fd(e,n)}catch(l){Mt(t,t.return,l)}}}function oh(t,e,n){n.props=ka(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(l){Mt(t,e,l)}}function Tr(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:l=t.stateNode;break;default:l=t.stateNode}typeof n=="function"?t.refCleanup=n(l):n.current=l}}catch(u){Mt(t,e,u)}}function un(t,e){var n=t.ref,l=t.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(u){Mt(t,e,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(u){Mt(t,e,u)}else n.current=null}function uh(t){var e=t.type,n=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break t;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(u){Mt(t,t.return,u)}}function Bc(t,e,n){try{var l=t.stateNode;Ny(l,t.type,n,e),l[he]=e}catch(u){Mt(t,t.return,u)}}function ch(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ca(t.type)||t.tag===4}function Hc(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||ch(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ca(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function qc(t,e,n){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=vn));else if(l!==4&&(l===27&&ca(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(qc(t,e,n),t=t.sibling;t!==null;)qc(t,e,n),t=t.sibling}function lo(t,e,n){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(l!==4&&(l===27&&ca(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(lo(t,e,n),t=t.sibling;t!==null;)lo(t,e,n),t=t.sibling}function sh(t){var e=t.stateNode,n=t.memoizedProps;try{for(var l=t.type,u=e.attributes;u.length;)e.removeAttributeNode(u[0]);ue(e,l,n),e[le]=t,e[he]=n}catch(c){Mt(t,t.return,c)}}var wn=!1,Wt=!1,Lc=!1,fh=typeof WeakSet=="function"?WeakSet:Set,ne=null;function cy(t,e){if(t=t.containerInfo,os=wo,t=Ed(t),zu(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var l=n.getSelection&&n.getSelection();if(l&&l.rangeCount!==0){n=l.anchorNode;var u=l.anchorOffset,c=l.focusNode;l=l.focusOffset;try{n.nodeType,c.nodeType}catch{n=null;break t}var d=0,b=-1,O=-1,_=0,H=0,Y=t,M=null;e:for(;;){for(var k;Y!==n||u!==0&&Y.nodeType!==3||(b=d+u),Y!==c||l!==0&&Y.nodeType!==3||(O=d+l),Y.nodeType===3&&(d+=Y.nodeValue.length),(k=Y.firstChild)!==null;)M=Y,Y=k;for(;;){if(Y===t)break e;if(M===n&&++_===u&&(b=d),M===c&&++H===l&&(O=d),(k=Y.nextSibling)!==null)break;Y=M,M=Y.parentNode}Y=k}n=b===-1||O===-1?null:{start:b,end:O}}else n=null}n=n||{start:0,end:0}}else n=null;for(us={focusedElem:t,selectionRange:n},wo=!1,ne=e;ne!==null;)if(e=ne,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ne=t;else for(;ne!==null;){switch(e=ne,c=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)u=t[n],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&c!==null){t=void 0,n=e,u=c.memoizedProps,c=c.memoizedState,l=n.stateNode;try{var I=ka(n.type,u);t=l.getSnapshotBeforeUpdate(I,c),l.__reactInternalSnapshotBeforeUpdate=t}catch(ut){Mt(n,n.return,ut)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)fs(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":fs(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(o(163))}if(t=e.sibling,t!==null){t.return=e.return,ne=t;break}ne=e.return}}function dh(t,e,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:Cn(t,n),l&4&&Er(5,n);break;case 1:if(Cn(t,n),l&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(d){Mt(n,n.return,d)}else{var u=ka(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(u,e,t.__reactInternalSnapshotBeforeUpdate)}catch(d){Mt(n,n.return,d)}}l&64&&ih(n),l&512&&Tr(n,n.return);break;case 3:if(Cn(t,n),l&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{Fd(t,e)}catch(d){Mt(n,n.return,d)}}break;case 27:e===null&&l&4&&sh(n);case 26:case 5:Cn(t,n),e===null&&l&4&&uh(n),l&512&&Tr(n,n.return);break;case 12:Cn(t,n);break;case 31:Cn(t,n),l&4&&mh(t,n);break;case 13:Cn(t,n),l&4&&vh(t,n),l&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=gy.bind(null,n),Hy(t,n))));break;case 22:if(l=n.memoizedState!==null||wn,!l){e=e!==null&&e.memoizedState!==null||Wt,u=wn;var c=Wt;wn=l,(Wt=e)&&!c?Dn(t,n,(n.subtreeFlags&8772)!==0):Cn(t,n),wn=u,Wt=c}break;case 30:break;default:Cn(t,n)}}function ph(t){var e=t.alternate;e!==null&&(t.alternate=null,ph(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&vu(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Yt=null,ve=!1;function Rn(t,e,n){for(n=n.child;n!==null;)hh(t,e,n),n=n.sibling}function hh(t,e,n){if(Ae&&typeof Ae.onCommitFiberUnmount=="function")try{Ae.onCommitFiberUnmount($l,n)}catch{}switch(n.tag){case 26:Wt||un(n,e),Rn(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Wt||un(n,e);var l=Yt,u=ve;ca(n.type)&&(Yt=n.stateNode,ve=!1),Rn(t,e,n),zr(n.stateNode),Yt=l,ve=u;break;case 5:Wt||un(n,e);case 6:if(l=Yt,u=ve,Yt=null,Rn(t,e,n),Yt=l,ve=u,Yt!==null)if(ve)try{(Yt.nodeType===9?Yt.body:Yt.nodeName==="HTML"?Yt.ownerDocument.body:Yt).removeChild(n.stateNode)}catch(c){Mt(n,e,c)}else try{Yt.removeChild(n.stateNode)}catch(c){Mt(n,e,c)}break;case 18:Yt!==null&&(ve?(t=Yt,im(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),_l(t)):im(Yt,n.stateNode));break;case 4:l=Yt,u=ve,Yt=n.stateNode.containerInfo,ve=!0,Rn(t,e,n),Yt=l,ve=u;break;case 0:case 11:case 14:case 15:na(2,n,e),Wt||na(4,n,e),Rn(t,e,n);break;case 1:Wt||(un(n,e),l=n.stateNode,typeof l.componentWillUnmount=="function"&&oh(n,e,l)),Rn(t,e,n);break;case 21:Rn(t,e,n);break;case 22:Wt=(l=Wt)||n.memoizedState!==null,Rn(t,e,n),Wt=l;break;default:Rn(t,e,n)}}function mh(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{_l(t)}catch(n){Mt(e,e.return,n)}}}function vh(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{_l(t)}catch(n){Mt(e,e.return,n)}}function sy(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new fh),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new fh),e;default:throw Error(o(435,t.tag))}}function ro(t,e){var n=sy(t);e.forEach(function(l){if(!n.has(l)){n.add(l);var u=yy.bind(null,t,l);l.then(u,u)}})}function be(t,e){var n=e.deletions;if(n!==null)for(var l=0;l<n.length;l++){var u=n[l],c=t,d=e,b=d;t:for(;b!==null;){switch(b.tag){case 27:if(ca(b.type)){Yt=b.stateNode,ve=!1;break t}break;case 5:Yt=b.stateNode,ve=!1;break t;case 3:case 4:Yt=b.stateNode.containerInfo,ve=!0;break t}b=b.return}if(Yt===null)throw Error(o(160));hh(c,d,u),Yt=null,ve=!1,c=u.alternate,c!==null&&(c.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)bh(e,t),e=e.sibling}var We=null;function bh(t,e){var n=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:be(e,t),ge(t),l&4&&(na(3,t,t.return),Er(3,t),na(5,t,t.return));break;case 1:be(e,t),ge(t),l&512&&(Wt||n===null||un(n,n.return)),l&64&&wn&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?l:n.concat(l))));break;case 26:var u=We;if(be(e,t),ge(t),l&512&&(Wt||n===null||un(n,n.return)),l&4){var c=n!==null?n.memoizedState:null;if(l=t.memoizedState,n===null)if(l===null)if(t.stateNode===null){t:{l=t.type,n=t.memoizedProps,u=u.ownerDocument||u;e:switch(l){case"title":c=u.getElementsByTagName("title")[0],(!c||c[Pl]||c[le]||c.namespaceURI==="http://www.w3.org/2000/svg"||c.hasAttribute("itemprop"))&&(c=u.createElement(l),u.head.insertBefore(c,u.querySelector("head > title"))),ue(c,l,n),c[le]=t,ee(c),l=c;break t;case"link":var d=bm("link","href",u).get(l+(n.href||""));if(d){for(var b=0;b<d.length;b++)if(c=d[b],c.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&c.getAttribute("rel")===(n.rel==null?null:n.rel)&&c.getAttribute("title")===(n.title==null?null:n.title)&&c.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){d.splice(b,1);break e}}c=u.createElement(l),ue(c,l,n),u.head.appendChild(c);break;case"meta":if(d=bm("meta","content",u).get(l+(n.content||""))){for(b=0;b<d.length;b++)if(c=d[b],c.getAttribute("content")===(n.content==null?null:""+n.content)&&c.getAttribute("name")===(n.name==null?null:n.name)&&c.getAttribute("property")===(n.property==null?null:n.property)&&c.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&c.getAttribute("charset")===(n.charSet==null?null:n.charSet)){d.splice(b,1);break e}}c=u.createElement(l),ue(c,l,n),u.head.appendChild(c);break;default:throw Error(o(468,l))}c[le]=t,ee(c),l=c}t.stateNode=l}else gm(u,t.type,t.stateNode);else t.stateNode=vm(u,l,t.memoizedProps);else c!==l?(c===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):c.count--,l===null?gm(u,t.type,t.stateNode):vm(u,l,t.memoizedProps)):l===null&&t.stateNode!==null&&Bc(t,t.memoizedProps,n.memoizedProps)}break;case 27:be(e,t),ge(t),l&512&&(Wt||n===null||un(n,n.return)),n!==null&&l&4&&Bc(t,t.memoizedProps,n.memoizedProps);break;case 5:if(be(e,t),ge(t),l&512&&(Wt||n===null||un(n,n.return)),t.flags&32){u=t.stateNode;try{tl(u,"")}catch(I){Mt(t,t.return,I)}}l&4&&t.stateNode!=null&&(u=t.memoizedProps,Bc(t,u,n!==null?n.memoizedProps:u)),l&1024&&(Lc=!0);break;case 6:if(be(e,t),ge(t),l&4){if(t.stateNode===null)throw Error(o(162));l=t.memoizedProps,n=t.stateNode;try{n.nodeValue=l}catch(I){Mt(t,t.return,I)}}break;case 3:if(Oo=null,u=We,We=xo(e.containerInfo),be(e,t),We=u,ge(t),l&4&&n!==null&&n.memoizedState.isDehydrated)try{_l(e.containerInfo)}catch(I){Mt(t,t.return,I)}Lc&&(Lc=!1,gh(t));break;case 4:l=We,We=xo(t.stateNode.containerInfo),be(e,t),ge(t),We=l;break;case 12:be(e,t),ge(t);break;case 31:be(e,t),ge(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,ro(t,l)));break;case 13:be(e,t),ge(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(oo=ae()),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,ro(t,l)));break;case 22:u=t.memoizedState!==null;var O=n!==null&&n.memoizedState!==null,_=wn,H=Wt;if(wn=_||u,Wt=H||O,be(e,t),Wt=H,wn=_,ge(t),l&8192)t:for(e=t.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,u&&(n===null||O||wn||Wt||Ba(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){O=n=e;try{if(c=O.stateNode,u)d=c.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none";else{b=O.stateNode;var Y=O.memoizedProps.style,M=Y!=null&&Y.hasOwnProperty("display")?Y.display:null;b.style.display=M==null||typeof M=="boolean"?"":(""+M).trim()}}catch(I){Mt(O,O.return,I)}}}else if(e.tag===6){if(n===null){O=e;try{O.stateNode.nodeValue=u?"":O.memoizedProps}catch(I){Mt(O,O.return,I)}}}else if(e.tag===18){if(n===null){O=e;try{var k=O.stateNode;u?om(k,!0):om(O.stateNode,!1)}catch(I){Mt(O,O.return,I)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=t.updateQueue,l!==null&&(n=l.retryQueue,n!==null&&(l.retryQueue=null,ro(t,n))));break;case 19:be(e,t),ge(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,ro(t,l)));break;case 30:break;case 21:break;default:be(e,t),ge(t)}}function ge(t){var e=t.flags;if(e&2){try{for(var n,l=t.return;l!==null;){if(ch(l)){n=l;break}l=l.return}if(n==null)throw Error(o(160));switch(n.tag){case 27:var u=n.stateNode,c=Hc(t);lo(t,c,u);break;case 5:var d=n.stateNode;n.flags&32&&(tl(d,""),n.flags&=-33);var b=Hc(t);lo(t,b,d);break;case 3:case 4:var O=n.stateNode.containerInfo,_=Hc(t);qc(t,_,O);break;default:throw Error(o(161))}}catch(H){Mt(t,t.return,H)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function gh(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;gh(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Cn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)dh(t,e.alternate,e),e=e.sibling}function Ba(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:na(4,e,e.return),Ba(e);break;case 1:un(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&oh(e,e.return,n),Ba(e);break;case 27:zr(e.stateNode);case 26:case 5:un(e,e.return),Ba(e);break;case 22:e.memoizedState===null&&Ba(e);break;case 30:Ba(e);break;default:Ba(e)}t=t.sibling}}function Dn(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,u=t,c=e,d=c.flags;switch(c.tag){case 0:case 11:case 15:Dn(u,c,n),Er(4,c);break;case 1:if(Dn(u,c,n),l=c,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(_){Mt(l,l.return,_)}if(l=c,u=l.updateQueue,u!==null){var b=l.stateNode;try{var O=u.shared.hiddenCallbacks;if(O!==null)for(u.shared.hiddenCallbacks=null,u=0;u<O.length;u++)Jd(O[u],b)}catch(_){Mt(l,l.return,_)}}n&&d&64&&ih(c),Tr(c,c.return);break;case 27:sh(c);case 26:case 5:Dn(u,c,n),n&&l===null&&d&4&&uh(c),Tr(c,c.return);break;case 12:Dn(u,c,n);break;case 31:Dn(u,c,n),n&&d&4&&mh(u,c);break;case 13:Dn(u,c,n),n&&d&4&&vh(u,c);break;case 22:c.memoizedState===null&&Dn(u,c,n),Tr(c,c.return);break;case 30:break;default:Dn(u,c,n)}e=e.sibling}}function Yc(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&sr(n))}function Xc(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&sr(t))}function Ie(t,e,n,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)yh(t,e,n,l),e=e.sibling}function yh(t,e,n,l){var u=e.flags;switch(e.tag){case 0:case 11:case 15:Ie(t,e,n,l),u&2048&&Er(9,e);break;case 1:Ie(t,e,n,l);break;case 3:Ie(t,e,n,l),u&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&sr(t)));break;case 12:if(u&2048){Ie(t,e,n,l),t=e.stateNode;try{var c=e.memoizedProps,d=c.id,b=c.onPostCommit;typeof b=="function"&&b(d,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(O){Mt(e,e.return,O)}}else Ie(t,e,n,l);break;case 31:Ie(t,e,n,l);break;case 13:Ie(t,e,n,l);break;case 23:break;case 22:c=e.stateNode,d=e.alternate,e.memoizedState!==null?c._visibility&2?Ie(t,e,n,l):Ar(t,e):c._visibility&2?Ie(t,e,n,l):(c._visibility|=2,xl(t,e,n,l,(e.subtreeFlags&10256)!==0||!1)),u&2048&&Yc(d,e);break;case 24:Ie(t,e,n,l),u&2048&&Xc(e.alternate,e);break;default:Ie(t,e,n,l)}}function xl(t,e,n,l,u){for(u=u&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,d=e,b=n,O=l,_=d.flags;switch(d.tag){case 0:case 11:case 15:xl(c,d,b,O,u),Er(8,d);break;case 23:break;case 22:var H=d.stateNode;d.memoizedState!==null?H._visibility&2?xl(c,d,b,O,u):Ar(c,d):(H._visibility|=2,xl(c,d,b,O,u)),u&&_&2048&&Yc(d.alternate,d);break;case 24:xl(c,d,b,O,u),u&&_&2048&&Xc(d.alternate,d);break;default:xl(c,d,b,O,u)}e=e.sibling}}function Ar(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,l=e,u=l.flags;switch(l.tag){case 22:Ar(n,l),u&2048&&Yc(l.alternate,l);break;case 24:Ar(n,l),u&2048&&Xc(l.alternate,l);break;default:Ar(n,l)}e=e.sibling}}var wr=8192;function Sl(t,e,n){if(t.subtreeFlags&wr)for(t=t.child;t!==null;)xh(t,e,n),t=t.sibling}function xh(t,e,n){switch(t.tag){case 26:Sl(t,e,n),t.flags&wr&&t.memoizedState!==null&&Fy(n,We,t.memoizedState,t.memoizedProps);break;case 5:Sl(t,e,n);break;case 3:case 4:var l=We;We=xo(t.stateNode.containerInfo),Sl(t,e,n),We=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=wr,wr=16777216,Sl(t,e,n),wr=l):Sl(t,e,n));break;default:Sl(t,e,n)}}function Sh(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Rr(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];ne=l,Eh(l,t)}Sh(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Oh(t),t=t.sibling}function Oh(t){switch(t.tag){case 0:case 11:case 15:Rr(t),t.flags&2048&&na(9,t,t.return);break;case 3:Rr(t);break;case 12:Rr(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,io(t)):Rr(t);break;default:Rr(t)}}function io(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];ne=l,Eh(l,t)}Sh(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:na(8,e,e.return),io(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,io(e));break;default:io(e)}t=t.sibling}}function Eh(t,e){for(;ne!==null;){var n=ne;switch(n.tag){case 0:case 11:case 15:na(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:sr(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,ne=l;else t:for(n=t;ne!==null;){l=ne;var u=l.sibling,c=l.return;if(ph(l),l===n){ne=null;break t}if(u!==null){u.return=c,ne=u;break t}ne=c}}}var fy={getCacheForType:function(t){var e=ie(Jt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return ie(Jt).controller.signal}},dy=typeof WeakMap=="function"?WeakMap:Map,Dt=0,Bt=null,St=null,Et=0,_t=0,_e=null,aa=!1,Ol=!1,Gc=!1,Nn=0,Vt=0,la=0,Ha=0,Qc=0,Me=0,El=0,Cr=null,ye=null,Vc=!1,oo=0,Th=0,uo=1/0,co=null,ra=null,It=0,ia=null,Tl=null,_n=0,Zc=0,Kc=null,Ah=null,Dr=0,$c=null;function ze(){return(Dt&2)!==0&&Et!==0?Et&-Et:D.T!==null?ts():Yf()}function wh(){if(Me===0)if((Et&536870912)===0||At){var t=bi;bi<<=1,(bi&3932160)===0&&(bi=262144),Me=t}else Me=536870912;return t=De.current,t!==null&&(t.flags|=32),Me}function xe(t,e,n){(t===Bt&&(_t===2||_t===9)||t.cancelPendingCommit!==null)&&(Al(t,0),oa(t,Et,Me,!1)),Fl(t,n),((Dt&2)===0||t!==Bt)&&(t===Bt&&((Dt&2)===0&&(Ha|=n),Vt===4&&oa(t,Et,Me,!1)),cn(t))}function Rh(t,e,n){if((Dt&6)!==0)throw Error(o(327));var l=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Jl(t,e),u=l?my(t,e):Fc(t,e,!0),c=l;do{if(u===0){Ol&&!l&&oa(t,e,0,!1);break}else{if(n=t.current.alternate,c&&!py(n)){u=Fc(t,e,!1),c=!1;continue}if(u===2){if(c=e,t.errorRecoveryDisabledLanes&c)var d=0;else d=t.pendingLanes&-536870913,d=d!==0?d:d&536870912?536870912:0;if(d!==0){e=d;t:{var b=t;u=Cr;var O=b.current.memoizedState.isDehydrated;if(O&&(Al(b,d).flags|=256),d=Fc(b,d,!1),d!==2){if(Gc&&!O){b.errorRecoveryDisabledLanes|=c,Ha|=c,u=4;break t}c=ye,ye=u,c!==null&&(ye===null?ye=c:ye.push.apply(ye,c))}u=d}if(c=!1,u!==2)continue}}if(u===1){Al(t,0),oa(t,e,0,!0);break}t:{switch(l=t,c=u,c){case 0:case 1:throw Error(o(345));case 4:if((e&4194048)!==e)break;case 6:oa(l,e,Me,!aa);break t;case 2:ye=null;break;case 3:case 5:break;default:throw Error(o(329))}if((e&62914560)===e&&(u=oo+300-ae(),10<u)){if(oa(l,e,Me,!aa),yi(l,0,!0)!==0)break t;_n=e,l.timeoutHandle=lm(Ch.bind(null,l,n,ye,co,Vc,e,Me,Ha,El,aa,c,"Throttled",-0,0),u);break t}Ch(l,n,ye,co,Vc,e,Me,Ha,El,aa,c,null,-0,0)}}break}while(!0);cn(t)}function Ch(t,e,n,l,u,c,d,b,O,_,H,Y,M,k){if(t.timeoutHandle=-1,Y=e.subtreeFlags,Y&8192||(Y&16785408)===16785408){Y={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vn},xh(e,c,Y);var I=(c&62914560)===c?oo-ae():(c&4194048)===c?Th-ae():0;if(I=Py(Y,I),I!==null){_n=c,t.cancelPendingCommit=I(kh.bind(null,t,e,c,n,l,u,d,b,O,H,Y,null,M,k)),oa(t,c,d,!_);return}}kh(t,e,c,n,l,u,d,b,O)}function py(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var u=n[l],c=u.getSnapshot;u=u.value;try{if(!Re(c(),u))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function oa(t,e,n,l){e&=~Qc,e&=~Ha,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var u=e;0<u;){var c=31-we(u),d=1<<c;l[c]=-1,u&=~d}n!==0&&Hf(t,n,e)}function so(){return(Dt&6)===0?(Nr(0),!1):!0}function Jc(){if(St!==null){if(_t===0)var t=St.return;else t=St,xn=Da=null,fc(t),ml=null,dr=0,t=St;for(;t!==null;)rh(t.alternate,t),t=t.return;St=null}}function Al(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,zy(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),_n=0,Jc(),Bt=t,St=n=gn(t.current,null),Et=e,_t=0,_e=null,aa=!1,Ol=Jl(t,e),Gc=!1,El=Me=Qc=Ha=la=Vt=0,ye=Cr=null,Vc=!1,(e&8)!==0&&(e|=e&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=e;0<l;){var u=31-we(l),c=1<<u;e|=t[u],l&=~c}return Nn=e,_i(),n}function Dh(t,e){vt=null,D.H=xr,e===hl||e===qi?(e=Vd(),_t=3):e===Iu?(e=Vd(),_t=4):_t=e===Rc?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,_e=e,St===null&&(Vt=1,Ii(t,qe(e,t.current)))}function Nh(){var t=De.current;return t===null?!0:(Et&4194048)===Et?Ge===null:(Et&62914560)===Et||(Et&536870912)!==0?t===Ge:!1}function _h(){var t=D.H;return D.H=xr,t===null?xr:t}function Mh(){var t=D.A;return D.A=fy,t}function fo(){Vt=4,aa||(Et&4194048)!==Et&&De.current!==null||(Ol=!0),(la&134217727)===0&&(Ha&134217727)===0||Bt===null||oa(Bt,Et,Me,!1)}function Fc(t,e,n){var l=Dt;Dt|=2;var u=_h(),c=Mh();(Bt!==t||Et!==e)&&(co=null,Al(t,e)),e=!1;var d=Vt;t:do try{if(_t!==0&&St!==null){var b=St,O=_e;switch(_t){case 8:Jc(),d=6;break t;case 3:case 2:case 9:case 6:De.current===null&&(e=!0);var _=_t;if(_t=0,_e=null,wl(t,b,O,_),n&&Ol){d=0;break t}break;default:_=_t,_t=0,_e=null,wl(t,b,O,_)}}hy(),d=Vt;break}catch(H){Dh(t,H)}while(!0);return e&&t.shellSuspendCounter++,xn=Da=null,Dt=l,D.H=u,D.A=c,St===null&&(Bt=null,Et=0,_i()),d}function hy(){for(;St!==null;)zh(St)}function my(t,e){var n=Dt;Dt|=2;var l=_h(),u=Mh();Bt!==t||Et!==e?(co=null,uo=ae()+500,Al(t,e)):Ol=Jl(t,e);t:do try{if(_t!==0&&St!==null){e=St;var c=_e;e:switch(_t){case 1:_t=0,_e=null,wl(t,e,c,1);break;case 2:case 9:if(Gd(c)){_t=0,_e=null,jh(e);break}e=function(){_t!==2&&_t!==9||Bt!==t||(_t=7),cn(t)},c.then(e,e);break t;case 3:_t=7;break t;case 4:_t=5;break t;case 7:Gd(c)?(_t=0,_e=null,jh(e)):(_t=0,_e=null,wl(t,e,c,7));break;case 5:var d=null;switch(St.tag){case 26:d=St.memoizedState;case 5:case 27:var b=St;if(d?ym(d):b.stateNode.complete){_t=0,_e=null;var O=b.sibling;if(O!==null)St=O;else{var _=b.return;_!==null?(St=_,po(_)):St=null}break e}}_t=0,_e=null,wl(t,e,c,5);break;case 6:_t=0,_e=null,wl(t,e,c,6);break;case 8:Jc(),Vt=6;break t;default:throw Error(o(462))}}vy();break}catch(H){Dh(t,H)}while(!0);return xn=Da=null,D.H=l,D.A=u,Dt=n,St!==null?0:(Bt=null,Et=0,_i(),Vt)}function vy(){for(;St!==null&&!pi();)zh(St)}function zh(t){var e=ah(t.alternate,t,Nn);t.memoizedProps=t.pendingProps,e===null?po(t):St=e}function jh(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Pp(n,e,e.pendingProps,e.type,void 0,Et);break;case 11:e=Pp(n,e,e.pendingProps,e.type.render,e.ref,Et);break;case 5:fc(e);default:rh(n,e),e=St=Md(e,Nn),e=ah(n,e,Nn)}t.memoizedProps=t.pendingProps,e===null?po(t):St=e}function wl(t,e,n,l){xn=Da=null,fc(e),ml=null,dr=0;var u=e.return;try{if(ly(t,u,e,n,Et)){Vt=1,Ii(t,qe(n,t.current)),St=null;return}}catch(c){if(u!==null)throw St=u,c;Vt=1,Ii(t,qe(n,t.current)),St=null;return}e.flags&32768?(At||l===1?t=!0:Ol||(Et&536870912)!==0?t=!1:(aa=t=!0,(l===2||l===9||l===3||l===6)&&(l=De.current,l!==null&&l.tag===13&&(l.flags|=16384))),Uh(e,t)):po(e)}function po(t){var e=t;do{if((e.flags&32768)!==0){Uh(e,aa);return}t=e.return;var n=oy(e.alternate,e,Nn);if(n!==null){St=n;return}if(e=e.sibling,e!==null){St=e;return}St=e=t}while(e!==null);Vt===0&&(Vt=5)}function Uh(t,e){do{var n=uy(t.alternate,t);if(n!==null){n.flags&=32767,St=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){St=t;return}St=t=n}while(t!==null);Vt=6,St=null}function kh(t,e,n,l,u,c,d,b,O){t.cancelPendingCommit=null;do ho();while(It!==0);if((Dt&6)!==0)throw Error(o(327));if(e!==null){if(e===t.current)throw Error(o(177));if(c=e.lanes|e.childLanes,c|=Hu,Jb(t,n,c,d,b,O),t===Bt&&(St=Bt=null,Et=0),Tl=e,ia=t,_n=n,Zc=c,Kc=u,Ah=l,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,xy(xa,function(){return Yh(),null})):(t.callbackNode=null,t.callbackPriority=0),l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=D.T,D.T=null,u=Z.p,Z.p=2,d=Dt,Dt|=4;try{cy(t,e,n)}finally{Dt=d,Z.p=u,D.T=l}}It=1,Bh(),Hh(),qh()}}function Bh(){if(It===1){It=0;var t=ia,e=Tl,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=D.T,D.T=null;var l=Z.p;Z.p=2;var u=Dt;Dt|=4;try{bh(e,t);var c=us,d=Ed(t.containerInfo),b=c.focusedElem,O=c.selectionRange;if(d!==b&&b&&b.ownerDocument&&Od(b.ownerDocument.documentElement,b)){if(O!==null&&zu(b)){var _=O.start,H=O.end;if(H===void 0&&(H=_),"selectionStart"in b)b.selectionStart=_,b.selectionEnd=Math.min(H,b.value.length);else{var Y=b.ownerDocument||document,M=Y&&Y.defaultView||window;if(M.getSelection){var k=M.getSelection(),I=b.textContent.length,ut=Math.min(O.start,I),Ut=O.end===void 0?ut:Math.min(O.end,I);!k.extend&&ut>Ut&&(d=Ut,Ut=ut,ut=d);var C=Sd(b,ut),w=Sd(b,Ut);if(C&&w&&(k.rangeCount!==1||k.anchorNode!==C.node||k.anchorOffset!==C.offset||k.focusNode!==w.node||k.focusOffset!==w.offset)){var N=Y.createRange();N.setStart(C.node,C.offset),k.removeAllRanges(),ut>Ut?(k.addRange(N),k.extend(w.node,w.offset)):(N.setEnd(w.node,w.offset),k.addRange(N))}}}}for(Y=[],k=b;k=k.parentNode;)k.nodeType===1&&Y.push({element:k,left:k.scrollLeft,top:k.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<Y.length;b++){var L=Y[b];L.element.scrollLeft=L.left,L.element.scrollTop=L.top}}wo=!!os,us=os=null}finally{Dt=u,Z.p=l,D.T=n}}t.current=e,It=2}}function Hh(){if(It===2){It=0;var t=ia,e=Tl,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=D.T,D.T=null;var l=Z.p;Z.p=2;var u=Dt;Dt|=4;try{dh(t,e.alternate,e)}finally{Dt=u,Z.p=l,D.T=n}}It=3}}function qh(){if(It===4||It===3){It=0,hi();var t=ia,e=Tl,n=_n,l=Ah;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?It=5:(It=0,Tl=ia=null,Lh(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(ra=null),hu(n),e=e.stateNode,Ae&&typeof Ae.onCommitFiberRoot=="function")try{Ae.onCommitFiberRoot($l,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=D.T,u=Z.p,Z.p=2,D.T=null;try{for(var c=t.onRecoverableError,d=0;d<l.length;d++){var b=l[d];c(b.value,{componentStack:b.stack})}}finally{D.T=e,Z.p=u}}(_n&3)!==0&&ho(),cn(t),u=t.pendingLanes,(n&261930)!==0&&(u&42)!==0?t===$c?Dr++:(Dr=0,$c=t):Dr=0,Nr(0)}}function Lh(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,sr(e)))}function ho(){return Bh(),Hh(),qh(),Yh()}function Yh(){if(It!==5)return!1;var t=ia,e=Zc;Zc=0;var n=hu(_n),l=D.T,u=Z.p;try{Z.p=32>n?32:n,D.T=null,n=Kc,Kc=null;var c=ia,d=_n;if(It=0,Tl=ia=null,_n=0,(Dt&6)!==0)throw Error(o(331));var b=Dt;if(Dt|=4,Oh(c.current),yh(c,c.current,d,n),Dt=b,Nr(0,!1),Ae&&typeof Ae.onPostCommitFiberRoot=="function")try{Ae.onPostCommitFiberRoot($l,c)}catch{}return!0}finally{Z.p=u,D.T=l,Lh(t,e)}}function Xh(t,e,n){e=qe(n,e),e=wc(t.stateNode,e,2),t=In(t,e,2),t!==null&&(Fl(t,2),cn(t))}function Mt(t,e,n){if(t.tag===3)Xh(t,t,n);else for(;e!==null;){if(e.tag===3){Xh(e,t,n);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ra===null||!ra.has(l))){t=qe(n,t),n=Gp(2),l=In(e,n,2),l!==null&&(Qp(n,l,e,t),Fl(l,2),cn(l));break}}e=e.return}}function Pc(t,e,n){var l=t.pingCache;if(l===null){l=t.pingCache=new dy;var u=new Set;l.set(e,u)}else u=l.get(e),u===void 0&&(u=new Set,l.set(e,u));u.has(n)||(Gc=!0,u.add(n),t=by.bind(null,t,e,n),e.then(t,t))}function by(t,e,n){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Bt===t&&(Et&n)===n&&(Vt===4||Vt===3&&(Et&62914560)===Et&&300>ae()-oo?(Dt&2)===0&&Al(t,0):Qc|=n,El===Et&&(El=0)),cn(t)}function Gh(t,e){e===0&&(e=Bf()),t=wa(t,e),t!==null&&(Fl(t,e),cn(t))}function gy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Gh(t,n)}function yy(t,e){var n=0;switch(t.tag){case 31:case 13:var l=t.stateNode,u=t.memoizedState;u!==null&&(n=u.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(o(314))}l!==null&&l.delete(e),Gh(t,n)}function xy(t,e){return Fe(t,e)}var mo=null,Rl=null,Wc=!1,vo=!1,Ic=!1,ua=0;function cn(t){t!==Rl&&t.next===null&&(Rl===null?mo=Rl=t:Rl=Rl.next=t),vo=!0,Wc||(Wc=!0,Oy())}function Nr(t,e){if(!Ic&&vo){Ic=!0;do for(var n=!1,l=mo;l!==null;){if(t!==0){var u=l.pendingLanes;if(u===0)var c=0;else{var d=l.suspendedLanes,b=l.pingedLanes;c=(1<<31-we(42|t)+1)-1,c&=u&~(d&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(n=!0,Kh(l,c))}else c=Et,c=yi(l,l===Bt?c:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(c&3)===0||Jl(l,c)||(n=!0,Kh(l,c));l=l.next}while(n);Ic=!1}}function Sy(){Qh()}function Qh(){vo=Wc=!1;var t=0;ua!==0&&My()&&(t=ua);for(var e=ae(),n=null,l=mo;l!==null;){var u=l.next,c=Vh(l,e);c===0?(l.next=null,n===null?mo=u:n.next=u,u===null&&(Rl=n)):(n=l,(t!==0||(c&3)!==0)&&(vo=!0)),l=u}It!==0&&It!==5||Nr(t),ua!==0&&(ua=0)}function Vh(t,e){for(var n=t.suspendedLanes,l=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var d=31-we(c),b=1<<d,O=u[d];O===-1?((b&n)===0||(b&l)!==0)&&(u[d]=$b(b,e)):O<=e&&(t.expiredLanes|=b),c&=~b}if(e=Bt,n=Et,n=yi(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,n===0||t===e&&(_t===2||_t===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&Gn(l),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Jl(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(l!==null&&Gn(l),hu(n)){case 2:case 8:n=Kl;break;case 32:n=xa;break;case 268435456:n=kf;break;default:n=xa}return l=Zh.bind(null,t),n=Fe(n,l),t.callbackPriority=e,t.callbackNode=n,e}return l!==null&&l!==null&&Gn(l),t.callbackPriority=2,t.callbackNode=null,2}function Zh(t,e){if(It!==0&&It!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(ho()&&t.callbackNode!==n)return null;var l=Et;return l=yi(t,t===Bt?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(Rh(t,l,e),Vh(t,ae()),t.callbackNode!=null&&t.callbackNode===n?Zh.bind(null,t):null)}function Kh(t,e){if(ho())return null;Rh(t,e,!0)}function Oy(){jy(function(){(Dt&6)!==0?Fe(Zl,Sy):Qh()})}function ts(){if(ua===0){var t=dl;t===0&&(t=vi,vi<<=1,(vi&261888)===0&&(vi=256)),ua=t}return ua}function $h(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ei(""+t)}function Jh(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function Ey(t,e,n,l,u){if(e==="submit"&&n&&n.stateNode===u){var c=$h((u[he]||null).action),d=l.submitter;d&&(e=(e=d[he]||null)?$h(e.formAction):d.getAttribute("formAction"),e!==null&&(c=e,d=null));var b=new Ri("action","action",null,l,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ua!==0){var O=d?Jh(u,d):new FormData(u);xc(n,{pending:!0,data:O,method:u.method,action:c},null,O)}}else typeof c=="function"&&(b.preventDefault(),O=d?Jh(u,d):new FormData(u),xc(n,{pending:!0,data:O,method:u.method,action:c},c,O))},currentTarget:u}]})}}for(var es=0;es<Bu.length;es++){var ns=Bu[es],Ty=ns.toLowerCase(),Ay=ns[0].toUpperCase()+ns.slice(1);Pe(Ty,"on"+Ay)}Pe(wd,"onAnimationEnd"),Pe(Rd,"onAnimationIteration"),Pe(Cd,"onAnimationStart"),Pe("dblclick","onDoubleClick"),Pe("focusin","onFocus"),Pe("focusout","onBlur"),Pe(Yg,"onTransitionRun"),Pe(Xg,"onTransitionStart"),Pe(Gg,"onTransitionCancel"),Pe(Dd,"onTransitionEnd"),Wa("onMouseEnter",["mouseout","mouseover"]),Wa("onMouseLeave",["mouseout","mouseover"]),Wa("onPointerEnter",["pointerout","pointerover"]),Wa("onPointerLeave",["pointerout","pointerover"]),Oa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Oa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Oa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Oa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Oa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Oa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _r="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_r));function Fh(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var l=t[n],u=l.event;l=l.listeners;t:{var c=void 0;if(e)for(var d=l.length-1;0<=d;d--){var b=l[d],O=b.instance,_=b.currentTarget;if(b=b.listener,O!==c&&u.isPropagationStopped())break t;c=b,u.currentTarget=_;try{c(u)}catch(H){Ni(H)}u.currentTarget=null,c=O}else for(d=0;d<l.length;d++){if(b=l[d],O=b.instance,_=b.currentTarget,b=b.listener,O!==c&&u.isPropagationStopped())break t;c=b,u.currentTarget=_;try{c(u)}catch(H){Ni(H)}u.currentTarget=null,c=O}}}}function Ot(t,e){var n=e[mu];n===void 0&&(n=e[mu]=new Set);var l=t+"__bubble";n.has(l)||(Ph(e,t,2,!1),n.add(l))}function as(t,e,n){var l=0;e&&(l|=4),Ph(n,t,l,e)}var bo="_reactListening"+Math.random().toString(36).slice(2);function ls(t){if(!t[bo]){t[bo]=!0,Qf.forEach(function(n){n!=="selectionchange"&&(wy.has(n)||as(n,!1,t),as(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[bo]||(e[bo]=!0,as("selectionchange",!1,e))}}function Ph(t,e,n,l){switch(wm(e)){case 2:var u=t1;break;case 8:u=e1;break;default:u=ys}n=u.bind(null,e,n,t),u=void 0,!Tu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(u=!0),l?u!==void 0?t.addEventListener(e,n,{capture:!0,passive:u}):t.addEventListener(e,n,!0):u!==void 0?t.addEventListener(e,n,{passive:u}):t.addEventListener(e,n,!1)}function rs(t,e,n,l,u){var c=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var d=l.tag;if(d===3||d===4){var b=l.stateNode.containerInfo;if(b===u)break;if(d===4)for(d=l.return;d!==null;){var O=d.tag;if((O===3||O===4)&&d.stateNode.containerInfo===u)return;d=d.return}for(;b!==null;){if(d=Ja(b),d===null)return;if(O=d.tag,O===5||O===6||O===26||O===27){l=c=d;continue t}b=b.parentNode}}l=l.return}nd(function(){var _=c,H=Ou(n),Y=[];t:{var M=Nd.get(t);if(M!==void 0){var k=Ri,I=t;switch(t){case"keypress":if(Ai(n)===0)break t;case"keydown":case"keyup":k=yg;break;case"focusin":I="focus",k=Cu;break;case"focusout":I="blur",k=Cu;break;case"beforeblur":case"afterblur":k=Cu;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=rd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=og;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=Og;break;case wd:case Rd:case Cd:k=sg;break;case Dd:k=Tg;break;case"scroll":case"scrollend":k=rg;break;case"wheel":k=wg;break;case"copy":case"cut":case"paste":k=dg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=od;break;case"toggle":case"beforetoggle":k=Cg}var ut=(e&4)!==0,Ut=!ut&&(t==="scroll"||t==="scrollend"),C=ut?M!==null?M+"Capture":null:M;ut=[];for(var w=_,N;w!==null;){var L=w;if(N=L.stateNode,L=L.tag,L!==5&&L!==26&&L!==27||N===null||C===null||(L=Il(w,C),L!=null&&ut.push(Mr(w,L,N))),Ut)break;w=w.return}0<ut.length&&(M=new k(M,I,null,n,H),Y.push({event:M,listeners:ut}))}}if((e&7)===0){t:{if(M=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",M&&n!==Su&&(I=n.relatedTarget||n.fromElement)&&(Ja(I)||I[$a]))break t;if((k||M)&&(M=H.window===H?H:(M=H.ownerDocument)?M.defaultView||M.parentWindow:window,k?(I=n.relatedTarget||n.toElement,k=_,I=I?Ja(I):null,I!==null&&(Ut=f(I),ut=I.tag,I!==Ut||ut!==5&&ut!==27&&ut!==6)&&(I=null)):(k=null,I=_),k!==I)){if(ut=rd,L="onMouseLeave",C="onMouseEnter",w="mouse",(t==="pointerout"||t==="pointerover")&&(ut=od,L="onPointerLeave",C="onPointerEnter",w="pointer"),Ut=k==null?M:Wl(k),N=I==null?M:Wl(I),M=new ut(L,w+"leave",k,n,H),M.target=Ut,M.relatedTarget=N,L=null,Ja(H)===_&&(ut=new ut(C,w+"enter",I,n,H),ut.target=N,ut.relatedTarget=Ut,L=ut),Ut=L,k&&I)e:{for(ut=Ry,C=k,w=I,N=0,L=C;L;L=ut(L))N++;L=0;for(var it=w;it;it=ut(it))L++;for(;0<N-L;)C=ut(C),N--;for(;0<L-N;)w=ut(w),L--;for(;N--;){if(C===w||w!==null&&C===w.alternate){ut=C;break e}C=ut(C),w=ut(w)}ut=null}else ut=null;k!==null&&Wh(Y,M,k,ut,!1),I!==null&&Ut!==null&&Wh(Y,Ut,I,ut,!0)}}t:{if(M=_?Wl(_):window,k=M.nodeName&&M.nodeName.toLowerCase(),k==="select"||k==="input"&&M.type==="file")var Rt=md;else if(pd(M))if(vd)Rt=Hg;else{Rt=kg;var nt=Ug}else k=M.nodeName,!k||k.toLowerCase()!=="input"||M.type!=="checkbox"&&M.type!=="radio"?_&&xu(_.elementType)&&(Rt=md):Rt=Bg;if(Rt&&(Rt=Rt(t,_))){hd(Y,Rt,n,H);break t}nt&&nt(t,M,_),t==="focusout"&&_&&M.type==="number"&&_.memoizedProps.value!=null&&yu(M,"number",M.value)}switch(nt=_?Wl(_):window,t){case"focusin":(pd(nt)||nt.contentEditable==="true")&&(ll=nt,ju=_,or=null);break;case"focusout":or=ju=ll=null;break;case"mousedown":Uu=!0;break;case"contextmenu":case"mouseup":case"dragend":Uu=!1,Td(Y,n,H);break;case"selectionchange":if(Lg)break;case"keydown":case"keyup":Td(Y,n,H)}var yt;if(Nu)t:{switch(t){case"compositionstart":var Tt="onCompositionStart";break t;case"compositionend":Tt="onCompositionEnd";break t;case"compositionupdate":Tt="onCompositionUpdate";break t}Tt=void 0}else al?fd(t,n)&&(Tt="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(Tt="onCompositionStart");Tt&&(ud&&n.locale!=="ko"&&(al||Tt!=="onCompositionStart"?Tt==="onCompositionEnd"&&al&&(yt=ad()):(Zn=H,Au="value"in Zn?Zn.value:Zn.textContent,al=!0)),nt=go(_,Tt),0<nt.length&&(Tt=new id(Tt,t,null,n,H),Y.push({event:Tt,listeners:nt}),yt?Tt.data=yt:(yt=dd(n),yt!==null&&(Tt.data=yt)))),(yt=Ng?_g(t,n):Mg(t,n))&&(Tt=go(_,"onBeforeInput"),0<Tt.length&&(nt=new id("onBeforeInput","beforeinput",null,n,H),Y.push({event:nt,listeners:Tt}),nt.data=yt)),Ey(Y,t,_,n,H)}Fh(Y,e)})}function Mr(t,e,n){return{instance:t,listener:e,currentTarget:n}}function go(t,e){for(var n=e+"Capture",l=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Il(t,n),u!=null&&l.unshift(Mr(t,u,c)),u=Il(t,e),u!=null&&l.push(Mr(t,u,c))),t.tag===3)return l;t=t.return}return[]}function Ry(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Wh(t,e,n,l,u){for(var c=e._reactName,d=[];n!==null&&n!==l;){var b=n,O=b.alternate,_=b.stateNode;if(b=b.tag,O!==null&&O===l)break;b!==5&&b!==26&&b!==27||_===null||(O=_,u?(_=Il(n,c),_!=null&&d.unshift(Mr(n,_,O))):u||(_=Il(n,c),_!=null&&d.push(Mr(n,_,O)))),n=n.return}d.length!==0&&t.push({event:e,listeners:d})}var Cy=/\r\n?/g,Dy=/\u0000|\uFFFD/g;function Ih(t){return(typeof t=="string"?t:""+t).replace(Cy,`
`).replace(Dy,"")}function tm(t,e){return e=Ih(e),Ih(t)===e}function jt(t,e,n,l,u,c){switch(n){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||tl(t,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&tl(t,""+l);break;case"className":Si(t,"class",l);break;case"tabIndex":Si(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Si(t,n,l);break;case"style":td(t,l,c);break;case"data":if(e!=="object"){Si(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(n);break}l=Ei(""+l),t.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(n==="formAction"?(e!=="input"&&jt(t,e,"name",u.name,u,null),jt(t,e,"formEncType",u.formEncType,u,null),jt(t,e,"formMethod",u.formMethod,u,null),jt(t,e,"formTarget",u.formTarget,u,null)):(jt(t,e,"encType",u.encType,u,null),jt(t,e,"method",u.method,u,null),jt(t,e,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(n);break}l=Ei(""+l),t.setAttribute(n,l);break;case"onClick":l!=null&&(t.onclick=vn);break;case"onScroll":l!=null&&Ot("scroll",t);break;case"onScrollEnd":l!=null&&Ot("scrollend",t);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(n=l.__html,n!=null){if(u.children!=null)throw Error(o(60));t.innerHTML=n}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}n=Ei(""+l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,""+l):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":l===!0?t.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,l):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(n,l):t.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(n):t.setAttribute(n,l);break;case"popover":Ot("beforetoggle",t),Ot("toggle",t),xi(t,"popover",l);break;case"xlinkActuate":mn(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":mn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":mn(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":mn(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":mn(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":mn(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":mn(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":mn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":mn(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":xi(t,"is",l);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=ag.get(n)||n,xi(t,n,l))}}function is(t,e,n,l,u,c){switch(n){case"style":td(t,l,c);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(o(61));if(n=l.__html,n!=null){if(u.children!=null)throw Error(o(60));t.innerHTML=n}}break;case"children":typeof l=="string"?tl(t,l):(typeof l=="number"||typeof l=="bigint")&&tl(t,""+l);break;case"onScroll":l!=null&&Ot("scroll",t);break;case"onScrollEnd":l!=null&&Ot("scrollend",t);break;case"onClick":l!=null&&(t.onclick=vn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Vf.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(u=n.endsWith("Capture"),e=n.slice(2,u?n.length-7:void 0),c=t[he]||null,c=c!=null?c[n]:null,typeof c=="function"&&t.removeEventListener(e,c,u),typeof l=="function")){typeof c!="function"&&c!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,l,u);break t}n in t?t[n]=l:l===!0?t.setAttribute(n,""):xi(t,n,l)}}}function ue(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ot("error",t),Ot("load",t);var l=!1,u=!1,c;for(c in n)if(n.hasOwnProperty(c)){var d=n[c];if(d!=null)switch(c){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,e));default:jt(t,e,c,d,n,null)}}u&&jt(t,e,"srcSet",n.srcSet,n,null),l&&jt(t,e,"src",n.src,n,null);return;case"input":Ot("invalid",t);var b=c=d=u=null,O=null,_=null;for(l in n)if(n.hasOwnProperty(l)){var H=n[l];if(H!=null)switch(l){case"name":u=H;break;case"type":d=H;break;case"checked":O=H;break;case"defaultChecked":_=H;break;case"value":c=H;break;case"defaultValue":b=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(o(137,e));break;default:jt(t,e,l,H,n,null)}}Ff(t,c,b,O,_,d,u,!1);return;case"select":Ot("invalid",t),l=d=c=null;for(u in n)if(n.hasOwnProperty(u)&&(b=n[u],b!=null))switch(u){case"value":c=b;break;case"defaultValue":d=b;break;case"multiple":l=b;default:jt(t,e,u,b,n,null)}e=c,n=d,t.multiple=!!l,e!=null?Ia(t,!!l,e,!1):n!=null&&Ia(t,!!l,n,!0);return;case"textarea":Ot("invalid",t),c=u=l=null;for(d in n)if(n.hasOwnProperty(d)&&(b=n[d],b!=null))switch(d){case"value":l=b;break;case"defaultValue":u=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(o(91));break;default:jt(t,e,d,b,n,null)}Wf(t,l,u,c);return;case"option":for(O in n)n.hasOwnProperty(O)&&(l=n[O],l!=null)&&(O==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":jt(t,e,O,l,n,null));return;case"dialog":Ot("beforetoggle",t),Ot("toggle",t),Ot("cancel",t),Ot("close",t);break;case"iframe":case"object":Ot("load",t);break;case"video":case"audio":for(l=0;l<_r.length;l++)Ot(_r[l],t);break;case"image":Ot("error",t),Ot("load",t);break;case"details":Ot("toggle",t);break;case"embed":case"source":case"link":Ot("error",t),Ot("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(_ in n)if(n.hasOwnProperty(_)&&(l=n[_],l!=null))switch(_){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,e));default:jt(t,e,_,l,n,null)}return;default:if(xu(e)){for(H in n)n.hasOwnProperty(H)&&(l=n[H],l!==void 0&&is(t,e,H,l,n,void 0));return}}for(b in n)n.hasOwnProperty(b)&&(l=n[b],l!=null&&jt(t,e,b,l,n,null))}function Ny(t,e,n,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,d=null,b=null,O=null,_=null,H=null;for(k in n){var Y=n[k];if(n.hasOwnProperty(k)&&Y!=null)switch(k){case"checked":break;case"value":break;case"defaultValue":O=Y;default:l.hasOwnProperty(k)||jt(t,e,k,null,l,Y)}}for(var M in l){var k=l[M];if(Y=n[M],l.hasOwnProperty(M)&&(k!=null||Y!=null))switch(M){case"type":c=k;break;case"name":u=k;break;case"checked":_=k;break;case"defaultChecked":H=k;break;case"value":d=k;break;case"defaultValue":b=k;break;case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(o(137,e));break;default:k!==Y&&jt(t,e,M,k,l,Y)}}gu(t,d,b,O,_,H,c,u);return;case"select":k=d=b=M=null;for(c in n)if(O=n[c],n.hasOwnProperty(c)&&O!=null)switch(c){case"value":break;case"multiple":k=O;default:l.hasOwnProperty(c)||jt(t,e,c,null,l,O)}for(u in l)if(c=l[u],O=n[u],l.hasOwnProperty(u)&&(c!=null||O!=null))switch(u){case"value":M=c;break;case"defaultValue":b=c;break;case"multiple":d=c;default:c!==O&&jt(t,e,u,c,l,O)}e=b,n=d,l=k,M!=null?Ia(t,!!n,M,!1):!!l!=!!n&&(e!=null?Ia(t,!!n,e,!0):Ia(t,!!n,n?[]:"",!1));return;case"textarea":k=M=null;for(b in n)if(u=n[b],n.hasOwnProperty(b)&&u!=null&&!l.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:jt(t,e,b,null,l,u)}for(d in l)if(u=l[d],c=n[d],l.hasOwnProperty(d)&&(u!=null||c!=null))switch(d){case"value":M=u;break;case"defaultValue":k=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(o(91));break;default:u!==c&&jt(t,e,d,u,l,c)}Pf(t,M,k);return;case"option":for(var I in n)M=n[I],n.hasOwnProperty(I)&&M!=null&&!l.hasOwnProperty(I)&&(I==="selected"?t.selected=!1:jt(t,e,I,null,l,M));for(O in l)M=l[O],k=n[O],l.hasOwnProperty(O)&&M!==k&&(M!=null||k!=null)&&(O==="selected"?t.selected=M&&typeof M!="function"&&typeof M!="symbol":jt(t,e,O,M,l,k));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ut in n)M=n[ut],n.hasOwnProperty(ut)&&M!=null&&!l.hasOwnProperty(ut)&&jt(t,e,ut,null,l,M);for(_ in l)if(M=l[_],k=n[_],l.hasOwnProperty(_)&&M!==k&&(M!=null||k!=null))switch(_){case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(o(137,e));break;default:jt(t,e,_,M,l,k)}return;default:if(xu(e)){for(var Ut in n)M=n[Ut],n.hasOwnProperty(Ut)&&M!==void 0&&!l.hasOwnProperty(Ut)&&is(t,e,Ut,void 0,l,M);for(H in l)M=l[H],k=n[H],!l.hasOwnProperty(H)||M===k||M===void 0&&k===void 0||is(t,e,H,M,l,k);return}}for(var C in n)M=n[C],n.hasOwnProperty(C)&&M!=null&&!l.hasOwnProperty(C)&&jt(t,e,C,null,l,M);for(Y in l)M=l[Y],k=n[Y],!l.hasOwnProperty(Y)||M===k||M==null&&k==null||jt(t,e,Y,M,l,k)}function em(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _y(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var u=n[l],c=u.transferSize,d=u.initiatorType,b=u.duration;if(c&&b&&em(d)){for(d=0,b=u.responseEnd,l+=1;l<n.length;l++){var O=n[l],_=O.startTime;if(_>b)break;var H=O.transferSize,Y=O.initiatorType;H&&em(Y)&&(O=O.responseEnd,d+=H*(O<b?1:(b-_)/(O-_)))}if(--l,e+=8*(c+d)/(u.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var os=null,us=null;function yo(t){return t.nodeType===9?t:t.ownerDocument}function nm(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function am(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function cs(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ss=null;function My(){var t=window.event;return t&&t.type==="popstate"?t===ss?!1:(ss=t,!0):(ss=null,!1)}var lm=typeof setTimeout=="function"?setTimeout:void 0,zy=typeof clearTimeout=="function"?clearTimeout:void 0,rm=typeof Promise=="function"?Promise:void 0,jy=typeof queueMicrotask=="function"?queueMicrotask:typeof rm<"u"?function(t){return rm.resolve(null).then(t).catch(Uy)}:lm;function Uy(t){setTimeout(function(){throw t})}function ca(t){return t==="head"}function im(t,e){var n=e,l=0;do{var u=n.nextSibling;if(t.removeChild(n),u&&u.nodeType===8)if(n=u.data,n==="/$"||n==="/&"){if(l===0){t.removeChild(u),_l(e);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")zr(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,zr(n);for(var c=n.firstChild;c;){var d=c.nextSibling,b=c.nodeName;c[Pl]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||n.removeChild(c),c=d}}else n==="body"&&zr(t.ownerDocument.body);n=u}while(n);_l(e)}function om(t,e){var n=t;t=0;do{var l=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=l}while(n)}function fs(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":fs(n),vu(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function ky(t,e,n,l){for(;t.nodeType===1;){var u=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Pl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Qe(t.nextSibling),t===null)break}return null}function By(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Qe(t.nextSibling),t===null))return null;return t}function um(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Qe(t.nextSibling),t===null))return null;return t}function ds(t){return t.data==="$?"||t.data==="$~"}function ps(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Hy(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var l=function(){e(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function Qe(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var hs=null;function cm(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Qe(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function sm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function fm(t,e,n){switch(e=yo(n),t){case"html":if(t=e.documentElement,!t)throw Error(o(452));return t;case"head":if(t=e.head,!t)throw Error(o(453));return t;case"body":if(t=e.body,!t)throw Error(o(454));return t;default:throw Error(o(451))}}function zr(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);vu(t)}var Ve=new Map,dm=new Set;function xo(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Mn=Z.d;Z.d={f:qy,r:Ly,D:Yy,C:Xy,L:Gy,m:Qy,X:Zy,S:Vy,M:Ky};function qy(){var t=Mn.f(),e=so();return t||e}function Ly(t){var e=Fa(t);e!==null&&e.tag===5&&e.type==="form"?Dp(e):Mn.r(t)}var Cl=typeof document>"u"?null:document;function pm(t,e,n){var l=Cl;if(l&&typeof e=="string"&&e){var u=Be(e);u='link[rel="'+t+'"][href="'+u+'"]',typeof n=="string"&&(u+='[crossorigin="'+n+'"]'),dm.has(u)||(dm.add(u),t={rel:t,crossOrigin:n,href:e},l.querySelector(u)===null&&(e=l.createElement("link"),ue(e,"link",t),ee(e),l.head.appendChild(e)))}}function Yy(t){Mn.D(t),pm("dns-prefetch",t,null)}function Xy(t,e){Mn.C(t,e),pm("preconnect",t,e)}function Gy(t,e,n){Mn.L(t,e,n);var l=Cl;if(l&&t&&e){var u='link[rel="preload"][as="'+Be(e)+'"]';e==="image"&&n&&n.imageSrcSet?(u+='[imagesrcset="'+Be(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(u+='[imagesizes="'+Be(n.imageSizes)+'"]')):u+='[href="'+Be(t)+'"]';var c=u;switch(e){case"style":c=Dl(t);break;case"script":c=Nl(t)}Ve.has(c)||(t=y({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Ve.set(c,t),l.querySelector(u)!==null||e==="style"&&l.querySelector(jr(c))||e==="script"&&l.querySelector(Ur(c))||(e=l.createElement("link"),ue(e,"link",t),ee(e),l.head.appendChild(e)))}}function Qy(t,e){Mn.m(t,e);var n=Cl;if(n&&t){var l=e&&typeof e.as=="string"?e.as:"script",u='link[rel="modulepreload"][as="'+Be(l)+'"][href="'+Be(t)+'"]',c=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Nl(t)}if(!Ve.has(c)&&(t=y({rel:"modulepreload",href:t},e),Ve.set(c,t),n.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ur(c)))return}l=n.createElement("link"),ue(l,"link",t),ee(l),n.head.appendChild(l)}}}function Vy(t,e,n){Mn.S(t,e,n);var l=Cl;if(l&&t){var u=Pa(l).hoistableStyles,c=Dl(t);e=e||"default";var d=u.get(c);if(!d){var b={loading:0,preload:null};if(d=l.querySelector(jr(c)))b.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Ve.get(c))&&ms(t,n);var O=d=l.createElement("link");ee(O),ue(O,"link",t),O._p=new Promise(function(_,H){O.onload=_,O.onerror=H}),O.addEventListener("load",function(){b.loading|=1}),O.addEventListener("error",function(){b.loading|=2}),b.loading|=4,So(d,e,l)}d={type:"stylesheet",instance:d,count:1,state:b},u.set(c,d)}}}function Zy(t,e){Mn.X(t,e);var n=Cl;if(n&&t){var l=Pa(n).hoistableScripts,u=Nl(t),c=l.get(u);c||(c=n.querySelector(Ur(u)),c||(t=y({src:t,async:!0},e),(e=Ve.get(u))&&vs(t,e),c=n.createElement("script"),ee(c),ue(c,"link",t),n.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},l.set(u,c))}}function Ky(t,e){Mn.M(t,e);var n=Cl;if(n&&t){var l=Pa(n).hoistableScripts,u=Nl(t),c=l.get(u);c||(c=n.querySelector(Ur(u)),c||(t=y({src:t,async:!0,type:"module"},e),(e=Ve.get(u))&&vs(t,e),c=n.createElement("script"),ee(c),ue(c,"link",t),n.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},l.set(u,c))}}function hm(t,e,n,l){var u=(u=pt.current)?xo(u):null;if(!u)throw Error(o(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=Dl(n.href),n=Pa(u).hoistableStyles,l=n.get(e),l||(l={type:"style",instance:null,count:0,state:null},n.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=Dl(n.href);var c=Pa(u).hoistableStyles,d=c.get(t);if(d||(u=u.ownerDocument||u,d={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,d),(c=u.querySelector(jr(t)))&&!c._p&&(d.instance=c,d.state.loading=5),Ve.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ve.set(t,n),c||$y(u,t,n,d.state))),e&&l===null)throw Error(o(528,""));return d}if(e&&l!==null)throw Error(o(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Nl(n),n=Pa(u).hoistableScripts,l=n.get(e),l||(l={type:"script",instance:null,count:0,state:null},n.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,t))}}function Dl(t){return'href="'+Be(t)+'"'}function jr(t){return'link[rel="stylesheet"]['+t+"]"}function mm(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function $y(t,e,n,l){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=t.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),ue(e,"link",n),ee(e),t.head.appendChild(e))}function Nl(t){return'[src="'+Be(t)+'"]'}function Ur(t){return"script[async]"+t}function vm(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+Be(n.href)+'"]');if(l)return e.instance=l,ee(l),l;var u=y({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),ee(l),ue(l,"style",u),So(l,n.precedence,t),e.instance=l;case"stylesheet":u=Dl(n.href);var c=t.querySelector(jr(u));if(c)return e.state.loading|=4,e.instance=c,ee(c),c;l=mm(n),(u=Ve.get(u))&&ms(l,u),c=(t.ownerDocument||t).createElement("link"),ee(c);var d=c;return d._p=new Promise(function(b,O){d.onload=b,d.onerror=O}),ue(c,"link",l),e.state.loading|=4,So(c,n.precedence,t),e.instance=c;case"script":return c=Nl(n.src),(u=t.querySelector(Ur(c)))?(e.instance=u,ee(u),u):(l=n,(u=Ve.get(c))&&(l=y({},n),vs(l,u)),t=t.ownerDocument||t,u=t.createElement("script"),ee(u),ue(u,"link",l),t.head.appendChild(u),e.instance=u);case"void":return null;default:throw Error(o(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,So(l,n.precedence,t));return e.instance}function So(t,e,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,c=u,d=0;d<l.length;d++){var b=l[d];if(b.dataset.precedence===e)c=b;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function ms(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function vs(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Oo=null;function bm(t,e,n){if(Oo===null){var l=new Map,u=Oo=new Map;u.set(n,l)}else u=Oo,l=u.get(n),l||(l=new Map,u.set(n,l));if(l.has(t))return l;for(l.set(t,null),n=n.getElementsByTagName(t),u=0;u<n.length;u++){var c=n[u];if(!(c[Pl]||c[le]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var d=c.getAttribute(e)||"";d=t+d;var b=l.get(d);b?b.push(c):l.set(d,[c])}}return l}function gm(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function Jy(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function ym(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Fy(t,e,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var u=Dl(l.href),c=e.querySelector(jr(u));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Eo.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=c,ee(c);return}c=e.ownerDocument||e,l=mm(l),(u=Ve.get(u))&&ms(l,u),c=c.createElement("link"),ee(c);var d=c;d._p=new Promise(function(b,O){d.onload=b,d.onerror=O}),ue(c,"link",l),n.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=Eo.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var bs=0;function Py(t,e){return t.stylesheets&&t.count===0&&Ao(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var l=setTimeout(function(){if(t.stylesheets&&Ao(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&bs===0&&(bs=62500*_y());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ao(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>bs?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function Eo(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ao(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var To=null;function Ao(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,To=new Map,e.forEach(Wy,t),To=null,Eo.call(t))}function Wy(t,e){if(!(e.state.loading&4)){var n=To.get(t);if(n)var l=n.get(null);else{n=new Map,To.set(t,n);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var d=u[c];(d.nodeName==="LINK"||d.getAttribute("media")!=="not all")&&(n.set(d.dataset.precedence,d),l=d)}l&&n.set(null,l)}u=e.instance,d=u.getAttribute("data-precedence"),c=n.get(d)||l,c===l&&n.set(null,u),n.set(d,u),this.count++,l=Eo.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),e.state.loading|=4}}var kr={$$typeof:q,Provider:null,Consumer:null,_currentValue:P,_currentValue2:P,_threadCount:0};function Iy(t,e,n,l,u,c,d,b,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=du(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=du(0),this.hiddenUpdates=du(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=d,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.incompleteTransitions=new Map}function xm(t,e,n,l,u,c,d,b,O,_,H,Y){return t=new Iy(t,e,n,d,O,_,H,Y,b),e=1,c===!0&&(e|=24),c=Ce(3,null,null,e),t.current=c,c.stateNode=t,e=Fu(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:l,isDehydrated:n,cache:e},tc(c),t}function Sm(t){return t?(t=ol,t):ol}function Om(t,e,n,l,u,c){u=Sm(u),l.context===null?l.context=u:l.pendingContext=u,l=Wn(e),l.payload={element:n},c=c===void 0?null:c,c!==null&&(l.callback=c),n=In(t,l,e),n!==null&&(xe(n,t,e),hr(n,t,e))}function Em(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function gs(t,e){Em(t,e),(t=t.alternate)&&Em(t,e)}function Tm(t){if(t.tag===13||t.tag===31){var e=wa(t,67108864);e!==null&&xe(e,t,67108864),gs(t,67108864)}}function Am(t){if(t.tag===13||t.tag===31){var e=ze();e=pu(e);var n=wa(t,e);n!==null&&xe(n,t,e),gs(t,e)}}var wo=!0;function t1(t,e,n,l){var u=D.T;D.T=null;var c=Z.p;try{Z.p=2,ys(t,e,n,l)}finally{Z.p=c,D.T=u}}function e1(t,e,n,l){var u=D.T;D.T=null;var c=Z.p;try{Z.p=8,ys(t,e,n,l)}finally{Z.p=c,D.T=u}}function ys(t,e,n,l){if(wo){var u=xs(l);if(u===null)rs(t,e,l,Ro,n),Rm(t,l);else if(a1(u,t,e,n,l))l.stopPropagation();else if(Rm(t,l),e&4&&-1<n1.indexOf(t)){for(;u!==null;){var c=Fa(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var d=Sa(c.pendingLanes);if(d!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;d;){var O=1<<31-we(d);b.entanglements[1]|=O,d&=~O}cn(c),(Dt&6)===0&&(uo=ae()+500,Nr(0))}}break;case 31:case 13:b=wa(c,2),b!==null&&xe(b,c,2),so(),gs(c,2)}if(c=xs(l),c===null&&rs(t,e,l,Ro,n),c===u)break;u=c}u!==null&&l.stopPropagation()}else rs(t,e,l,null,n)}}function xs(t){return t=Ou(t),Ss(t)}var Ro=null;function Ss(t){if(Ro=null,t=Ja(t),t!==null){var e=f(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=p(e),t!==null)return t;t=null}else if(n===31){if(t=m(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Ro=t,null}function wm(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mi()){case Zl:return 2;case Kl:return 8;case xa:case Xb:return 32;case kf:return 268435456;default:return 32}default:return 32}}var Os=!1,sa=null,fa=null,da=null,Br=new Map,Hr=new Map,pa=[],n1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Rm(t,e){switch(t){case"focusin":case"focusout":sa=null;break;case"dragenter":case"dragleave":fa=null;break;case"mouseover":case"mouseout":da=null;break;case"pointerover":case"pointerout":Br.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hr.delete(e.pointerId)}}function qr(t,e,n,l,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:n,eventSystemFlags:l,nativeEvent:c,targetContainers:[u]},e!==null&&(e=Fa(e),e!==null&&Tm(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,u!==null&&e.indexOf(u)===-1&&e.push(u),t)}function a1(t,e,n,l,u){switch(e){case"focusin":return sa=qr(sa,t,e,n,l,u),!0;case"dragenter":return fa=qr(fa,t,e,n,l,u),!0;case"mouseover":return da=qr(da,t,e,n,l,u),!0;case"pointerover":var c=u.pointerId;return Br.set(c,qr(Br.get(c)||null,t,e,n,l,u)),!0;case"gotpointercapture":return c=u.pointerId,Hr.set(c,qr(Hr.get(c)||null,t,e,n,l,u)),!0}return!1}function Cm(t){var e=Ja(t.target);if(e!==null){var n=f(e);if(n!==null){if(e=n.tag,e===13){if(e=p(n),e!==null){t.blockedOn=e,Xf(t.priority,function(){Am(n)});return}}else if(e===31){if(e=m(n),e!==null){t.blockedOn=e,Xf(t.priority,function(){Am(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Co(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=xs(t.nativeEvent);if(n===null){n=t.nativeEvent;var l=new n.constructor(n.type,n);Su=l,n.target.dispatchEvent(l),Su=null}else return e=Fa(n),e!==null&&Tm(e),t.blockedOn=n,!1;e.shift()}return!0}function Dm(t,e,n){Co(t)&&n.delete(e)}function l1(){Os=!1,sa!==null&&Co(sa)&&(sa=null),fa!==null&&Co(fa)&&(fa=null),da!==null&&Co(da)&&(da=null),Br.forEach(Dm),Hr.forEach(Dm)}function Do(t,e){t.blockedOn===e&&(t.blockedOn=null,Os||(Os=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,l1)))}var No=null;function Nm(t){No!==t&&(No=t,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){No===t&&(No=null);for(var e=0;e<t.length;e+=3){var n=t[e],l=t[e+1],u=t[e+2];if(typeof l!="function"){if(Ss(l||n)===null)continue;break}var c=Fa(n);c!==null&&(t.splice(e,3),e-=3,xc(c,{pending:!0,data:u,method:n.method,action:l},l,u))}}))}function _l(t){function e(O){return Do(O,t)}sa!==null&&Do(sa,t),fa!==null&&Do(fa,t),da!==null&&Do(da,t),Br.forEach(e),Hr.forEach(e);for(var n=0;n<pa.length;n++){var l=pa[n];l.blockedOn===t&&(l.blockedOn=null)}for(;0<pa.length&&(n=pa[0],n.blockedOn===null);)Cm(n),n.blockedOn===null&&pa.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var u=n[l],c=n[l+1],d=u[he]||null;if(typeof c=="function")d||Nm(n);else if(d){var b=null;if(c&&c.hasAttribute("formAction")){if(u=c,d=c[he]||null)b=d.formAction;else if(Ss(u)!==null)continue}else b=d.action;typeof b=="function"?n[l+1]=b:(n.splice(l,3),l-=3),Nm(n)}}}function _m(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(d){return u=d})},focusReset:"manual",scroll:"manual"})}function e(){u!==null&&(u(),u=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),u!==null&&(u(),u=null)}}}function Es(t){this._internalRoot=t}_o.prototype.render=Es.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(o(409));var n=e.current,l=ze();Om(n,l,t,e,null,null)},_o.prototype.unmount=Es.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Om(t.current,2,null,t,null,null),so(),e[$a]=null}};function _o(t){this._internalRoot=t}_o.prototype.unstable_scheduleHydration=function(t){if(t){var e=Yf();t={blockedOn:null,target:t,priority:e};for(var n=0;n<pa.length&&e!==0&&e<pa[n].priority;n++);pa.splice(n,0,t),n===0&&Cm(t)}};var Mm=r.version;if(Mm!=="19.2.4")throw Error(o(527,Mm,"19.2.4"));Z.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(o(188)):(t=Object.keys(t).join(","),Error(o(268,t)));return t=h(e),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var r1={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:D,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Mo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Mo.isDisabled&&Mo.supportsFiber)try{$l=Mo.inject(r1),Ae=Mo}catch{}}return Yr.createRoot=function(t,e){if(!s(t))throw Error(o(299));var n=!1,l="",u=qp,c=Lp,d=Yp;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(u=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(d=e.onRecoverableError)),e=xm(t,1,!1,null,null,n,l,null,u,c,d,_m),t[$a]=e.current,ls(t),new Es(e)},Yr.hydrateRoot=function(t,e,n){if(!s(t))throw Error(o(299));var l=!1,u="",c=qp,d=Lp,b=Yp,O=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(u=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(b=n.onRecoverableError),n.formState!==void 0&&(O=n.formState)),e=xm(t,1,!0,e,n??null,l,u,O,c,d,b,_m),e.context=Sm(null),n=e.current,l=ze(),l=pu(l),u=Wn(l),u.callback=null,In(n,u,l),n=l,e.current.lanes=n,Fl(e,n),cn(e),t[$a]=e.current,ls(t),new _o(e)},Yr.version="19.2.4",Yr}var Xm;function h1(){if(Xm)return ws.exports;Xm=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(r){console.error(r)}}return a(),ws.exports=p1(),ws.exports}var m1=h1(),Ns={exports:{}};var Gm;function v1(){return Gm||(Gm=1,(function(a){(function(){var r={}.hasOwnProperty;function i(){for(var f="",p=0;p<arguments.length;p++){var m=arguments[p];m&&(f=s(f,o(m)))}return f}function o(f){if(typeof f=="string"||typeof f=="number")return f;if(typeof f!="object")return"";if(Array.isArray(f))return i.apply(null,f);if(f.toString!==Object.prototype.toString&&!f.toString.toString().includes("[native code]"))return f.toString();var p="";for(var m in f)r.call(f,m)&&f[m]&&(p=s(p,m));return p}function s(f,p){return p?f?f+" "+p:f+p:f}a.exports?(i.default=i,a.exports=i):window.classNames=i})()})(Ns)),Ns.exports}var b1=v1();const ct=ei(b1),g1=["as","disabled"];function y1(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)>=0)continue;i[o]=a[o]}return i}function x1(a){return!a||a.trim()==="#"}function of({tagName:a,disabled:r,href:i,target:o,rel:s,role:f,onClick:p,tabIndex:m=0,type:v}){a||(i!=null||o!=null||s!=null?a="a":a="button");const h={tagName:a};if(a==="button")return[{type:v||"button",disabled:r},h];const g=R=>{if((r||a==="a"&&x1(i))&&R.preventDefault(),r){R.stopPropagation();return}p?.(R)},y=R=>{R.key===" "&&(R.preventDefault(),g(R))};return a==="a"&&(i||(i="#"),r&&(i=void 0)),[{role:f??"button",disabled:void 0,tabIndex:r?void 0:m,href:i,target:a==="a"?o:void 0,"aria-disabled":r||void 0,rel:a==="a"?s:void 0,onClick:g,onKeyDown:y},h]}const uf=x.forwardRef((a,r)=>{let{as:i,disabled:o}=a,s=y1(a,g1);const[f,{tagName:p}]=of(Object.assign({tagName:i,disabled:o},s));return z.jsx(p,Object.assign({},s,f,{ref:r}))});uf.displayName="Button";const S1=["xxl","xl","lg","md","sm","xs"],O1="xs",ni=x.createContext({prefixes:{},breakpoints:S1,minBreakpoint:O1}),{Consumer:VO,Provider:ZO}=ni;function ht(a,r){const{prefixes:i}=x.useContext(ni);return a||i[r]||r}function E1(){const{breakpoints:a}=x.useContext(ni);return a}function T1(){const{minBreakpoint:a}=x.useContext(ni);return a}function A1(){const{dir:a}=x.useContext(ni);return a==="rtl"}const Fo=x.forwardRef(({as:a,bsPrefix:r,variant:i="primary",size:o,active:s=!1,disabled:f=!1,className:p,...m},v)=>{const h=ht(r,"btn"),[g,{tagName:y}]=of({tagName:a,disabled:f,...m}),R=y;return z.jsx(R,{...g,...m,ref:v,disabled:f,className:ct(p,h,s&&"active",i&&`${h}-${i}`,o&&`${h}-${o}`,m.href&&f&&"disabled")})});Fo.displayName="Button";const Z0=x.forwardRef(({bsPrefix:a,fluid:r=!1,as:i="div",className:o,...s},f)=>{const p=ht(a,"container"),m=typeof r=="string"?`-${r}`:"-fluid";return z.jsx(i,{ref:f,...s,className:ct(o,r?`${p}${m}`:p)})});Z0.displayName="Container";var _s={exports:{}},Ms,Qm;function w1(){if(Qm)return Ms;Qm=1;var a="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return Ms=a,Ms}var zs,Vm;function R1(){if(Vm)return zs;Vm=1;var a=w1();function r(){}function i(){}return i.resetWarningCache=r,zs=function(){function o(p,m,v,h,g,y){if(y!==a){var R=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw R.name="Invariant Violation",R}}o.isRequired=o;function s(){return o}var f={array:o,bigint:o,bool:o,func:o,number:o,object:o,string:o,symbol:o,any:o,arrayOf:s,element:o,elementType:o,instanceOf:s,node:o,objectOf:s,oneOf:s,oneOfType:s,shape:s,exact:s,checkPropTypes:i,resetWarningCache:r};return f.PropTypes=f,f},zs}var Zm;function C1(){return Zm||(Zm=1,_s.exports=R1()()),_s.exports}var D1=C1();const kn=ei(D1),N1={type:kn.string,tooltip:kn.bool,as:kn.elementType},Po=x.forwardRef(({as:a="div",className:r,type:i="valid",tooltip:o=!1,...s},f)=>z.jsx(a,{...s,ref:f,className:ct(r,`${i}-${o?"tooltip":"feedback"}`)}));Po.displayName="Feedback";Po.propTypes=N1;const Hn=x.createContext({}),cf=x.forwardRef(({id:a,bsPrefix:r,className:i,type:o="checkbox",isValid:s=!1,isInvalid:f=!1,as:p="input",...m},v)=>{const{controlId:h}=x.useContext(Hn);return r=ht(r,"form-check-input"),z.jsx(p,{...m,ref:v,type:o,id:a||h,className:ct(i,r,s&&"is-valid",f&&"is-invalid")})});cf.displayName="FormCheckInput";const Qo=x.forwardRef(({bsPrefix:a,className:r,htmlFor:i,...o},s)=>{const{controlId:f}=x.useContext(Hn);return a=ht(a,"form-check-label"),z.jsx("label",{...o,ref:s,htmlFor:i||f,className:ct(r,a)})});Qo.displayName="FormCheckLabel";function _1(a,r){return x.Children.toArray(a).some(i=>x.isValidElement(i)&&i.type===r)}const K0=x.forwardRef(({id:a,bsPrefix:r,bsSwitchPrefix:i,inline:o=!1,reverse:s=!1,disabled:f=!1,isValid:p=!1,isInvalid:m=!1,feedbackTooltip:v=!1,feedback:h,feedbackType:g,className:y,style:R,title:j="",type:S="checkbox",label:T,children:A,as:Q="input",...J},q)=>{r=ht(r,"form-check"),i=ht(i,"form-switch");const{controlId:G}=x.useContext(Hn),K=x.useMemo(()=>({controlId:a||G}),[G,a]),V=!A&&T!=null&&T!==!1||_1(A,Qo),X=z.jsx(cf,{...J,type:S==="switch"?"checkbox":S,ref:q,isValid:p,isInvalid:m,disabled:f,as:Q});return z.jsx(Hn.Provider,{value:K,children:z.jsx("div",{style:R,className:ct(y,V&&r,o&&`${r}-inline`,s&&`${r}-reverse`,S==="switch"&&i),children:A||z.jsxs(z.Fragment,{children:[X,V&&z.jsx(Qo,{title:j,children:T}),h&&z.jsx(Po,{type:g,tooltip:v,children:h})]})})})});K0.displayName="FormCheck";const Vo=Object.assign(K0,{Input:cf,Label:Qo});var js,Km;function M1(){if(Km)return js;Km=1;var a=function(){};return js=a,js}var z1=M1();const j1=ei(z1),$0=x.forwardRef(({bsPrefix:a,type:r,size:i,htmlSize:o,id:s,className:f,isValid:p=!1,isInvalid:m=!1,plaintext:v,readOnly:h,as:g="input",...y},R)=>{const{controlId:j}=x.useContext(Hn);return a=ht(a,"form-control"),z.jsx(g,{...y,type:r,size:o,ref:R,readOnly:h,id:s||j,className:ct(f,v?`${a}-plaintext`:a,i&&`${a}-${i}`,r==="color"&&`${a}-color`,p&&"is-valid",m&&"is-invalid")})});$0.displayName="FormControl";const U1=Object.assign($0,{Feedback:Po}),J0=x.forwardRef(({className:a,bsPrefix:r,as:i="div",...o},s)=>(r=ht(r,"form-floating"),z.jsx(i,{ref:s,className:ct(a,r),...o})));J0.displayName="FormFloating";const sf=x.forwardRef(({controlId:a,as:r="div",...i},o)=>{const s=x.useMemo(()=>({controlId:a}),[a]);return z.jsx(Hn.Provider,{value:s,children:z.jsx(r,{...i,ref:o})})});sf.displayName="FormGroup";function k1({as:a,bsPrefix:r,className:i,...o}){r=ht(r,"col");const s=E1(),f=T1(),p=[],m=[];return s.forEach(v=>{const h=o[v];delete o[v];let g,y,R;typeof h=="object"&&h!=null?{span:g,offset:y,order:R}=h:g=h;const j=v!==f?`-${v}`:"";g&&p.push(g===!0?`${r}${j}`:`${r}${j}-${g}`),R!=null&&m.push(`order${j}-${R}`),y!=null&&m.push(`offset${j}-${y}`)}),[{...o,className:ct(i,...p,...m)},{as:a,bsPrefix:r,spans:p}]}const F0=x.forwardRef((a,r)=>{const[{className:i,...o},{as:s="div",bsPrefix:f,spans:p}]=k1(a);return z.jsx(s,{...o,ref:r,className:ct(i,!p.length&&f)})});F0.displayName="Col";const P0=x.forwardRef(({as:a="label",bsPrefix:r,column:i=!1,visuallyHidden:o=!1,className:s,htmlFor:f,...p},m)=>{const{controlId:v}=x.useContext(Hn);r=ht(r,"form-label");let h="col-form-label";typeof i=="string"&&(h=`${h} ${h}-${i}`);const g=ct(s,r,o&&"visually-hidden",i&&h);return f=f||v,i?z.jsx(F0,{ref:m,as:"label",className:g,htmlFor:f,...p}):z.jsx(a,{ref:m,className:g,htmlFor:f,...p})});P0.displayName="FormLabel";const W0=x.forwardRef(({bsPrefix:a,className:r,id:i,...o},s)=>{const{controlId:f}=x.useContext(Hn);return a=ht(a,"form-range"),z.jsx("input",{...o,type:"range",ref:s,className:ct(r,a),id:i||f})});W0.displayName="FormRange";const I0=x.forwardRef(({bsPrefix:a,size:r,htmlSize:i,className:o,isValid:s=!1,isInvalid:f=!1,id:p,...m},v)=>{const{controlId:h}=x.useContext(Hn);return a=ht(a,"form-select"),z.jsx("select",{...m,size:i,ref:v,className:ct(o,a,r&&`${a}-${r}`,s&&"is-valid",f&&"is-invalid"),id:p||h})});I0.displayName="FormSelect";const tv=x.forwardRef(({bsPrefix:a,className:r,as:i="small",muted:o,...s},f)=>(a=ht(a,"form-text"),z.jsx(i,{...s,ref:f,className:ct(r,a,o&&"text-muted")})));tv.displayName="FormText";const ev=x.forwardRef((a,r)=>z.jsx(Vo,{...a,ref:r,type:"switch"}));ev.displayName="Switch";const B1=Object.assign(ev,{Input:Vo.Input,Label:Vo.Label}),nv=x.forwardRef(({bsPrefix:a,className:r,children:i,controlId:o,label:s,...f},p)=>(a=ht(a,"form-floating"),z.jsxs(sf,{ref:p,className:ct(r,a),controlId:o,...f,children:[i,z.jsx("label",{htmlFor:o,children:s})]})));nv.displayName="FloatingLabel";const H1={_ref:kn.any,validated:kn.bool,as:kn.elementType},ff=x.forwardRef(({className:a,validated:r,as:i="form",...o},s)=>z.jsx(i,{...o,ref:s,className:ct(a,r&&"was-validated")}));ff.displayName="Form";ff.propTypes=H1;const $m=Object.assign(ff,{Group:sf,Control:U1,Floating:J0,Check:Vo,Switch:B1,Label:P0,Text:tv,Range:W0,Select:I0,FloatingLabel:nv});function Ks(){return Ks=Object.assign?Object.assign.bind():function(a){for(var r=1;r<arguments.length;r++){var i=arguments[r];for(var o in i)({}).hasOwnProperty.call(i,o)&&(a[o]=i[o])}return a},Ks.apply(null,arguments)}function av(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)!==-1)continue;i[o]=a[o]}return i}function Jm(a){return"default"+a.charAt(0).toUpperCase()+a.substr(1)}function q1(a){var r=L1(a,"string");return typeof r=="symbol"?r:String(r)}function L1(a,r){if(typeof a!="object"||a===null)return a;var i=a[Symbol.toPrimitive];if(i!==void 0){var o=i.call(a,r);if(typeof o!="object")return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(a)}function Y1(a,r,i){var o=x.useRef(a!==void 0),s=x.useState(r),f=s[0],p=s[1],m=a!==void 0,v=o.current;return o.current=m,!m&&v&&f!==r&&p(r),[m?a:f,x.useCallback(function(h){for(var g=arguments.length,y=new Array(g>1?g-1:0),R=1;R<g;R++)y[R-1]=arguments[R];i&&i.apply(void 0,[h].concat(y)),p(h)},[i])]}function df(a,r){return Object.keys(r).reduce(function(i,o){var s,f=i,p=f[Jm(o)],m=f[o],v=av(f,[Jm(o),o].map(q1)),h=r[o],g=Y1(m,p,a[h]),y=g[0],R=g[1];return Ks({},v,(s={},s[o]=y,s[h]=R,s))},a)}function $s(a,r){return $s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(i,o){return i.__proto__=o,i},$s(a,r)}function X1(a,r){a.prototype=Object.create(r.prototype),a.prototype.constructor=a,$s(a,r)}var G1=Function.prototype.bind.call(Function.prototype.call,[].slice);function jn(a,r){return G1(a.querySelectorAll(r))}function lv(){const[,a]=x.useReducer(r=>r+1,0);return a}const Fm=a=>!a||typeof a=="function"?a:r=>{a.current=r};function Q1(a,r){const i=Fm(a),o=Fm(r);return s=>{i&&i(s),o&&o(s)}}function Wo(a,r){return x.useMemo(()=>Q1(a,r),[a,r])}const Io=x.createContext(null);Io.displayName="NavContext";const Qa=x.createContext(null),Pr=(a,r=null)=>a!=null?String(a):r||null,rv=x.createContext(null),V1="data-rr-ui-",Z1="rrUi";function Xl(a){return`${V1}${a}`}function K1(a){return`${Z1}${a}`}function $1(a){const r=x.useRef(a);return x.useEffect(()=>{r.current=a},[a]),r}function se(a){const r=$1(a);return x.useCallback(function(...i){return r.current&&r.current(...i)},[r])}const J1=["as","active","eventKey"];function F1(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)>=0)continue;i[o]=a[o]}return i}function iv({key:a,onClick:r,active:i,id:o,role:s,disabled:f}){const p=x.useContext(Qa),m=x.useContext(Io),v=x.useContext(rv);let h=i;const g={role:s};if(m){!s&&m.role==="tablist"&&(g.role="tab");const y=m.getControllerId(a??null),R=m.getControlledId(a??null);g[Xl("event-key")]=a,g.id=y||o,h=i==null&&a!=null?m.activeKey===a:i,(h||!(v!=null&&v.unmountOnExit)&&!(v!=null&&v.mountOnEnter))&&(g["aria-controls"]=R)}return g.role==="tab"&&(g["aria-selected"]=h,h||(g.tabIndex=-1),f&&(g.tabIndex=-1,g["aria-disabled"]=!0)),g.onClick=se(y=>{f||(r?.(y),a!=null&&p&&!y.isPropagationStopped()&&p(a,y))}),[g,{isActive:h}]}const ov=x.forwardRef((a,r)=>{let{as:i=uf,active:o,eventKey:s}=a,f=F1(a,J1);const[p,m]=iv(Object.assign({key:Pr(s,f.href),active:o},f));return p[Xl("active")]=m.isActive,z.jsx(i,Object.assign({},f,p,{ref:r}))});ov.displayName="NavItem";const P1=["as","onSelect","activeKey","role","onKeyDown"];function W1(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)>=0)continue;i[o]=a[o]}return i}const Pm=()=>{},Wm=Xl("event-key"),uv=x.forwardRef((a,r)=>{let{as:i="div",onSelect:o,activeKey:s,role:f,onKeyDown:p}=a,m=W1(a,P1);const v=lv(),h=x.useRef(!1),g=x.useContext(Qa),y=x.useContext(rv);let R,j;y&&(f=f||"tablist",s=y.activeKey,R=y.getControlledId,j=y.getControllerId);const S=x.useRef(null),T=q=>{const G=S.current;if(!G)return null;const K=jn(G,`[${Wm}]:not([aria-disabled=true])`),V=G.querySelector("[aria-selected=true]");if(!V||V!==document.activeElement)return null;const X=K.indexOf(V);if(X===-1)return null;let W=X+q;return W>=K.length&&(W=0),W<0&&(W=K.length-1),K[W]},A=(q,G)=>{q!=null&&(o?.(q,G),g?.(q,G))},Q=q=>{if(p?.(q),!y)return;let G;switch(q.key){case"ArrowLeft":case"ArrowUp":G=T(-1);break;case"ArrowRight":case"ArrowDown":G=T(1);break;default:return}G&&(q.preventDefault(),A(G.dataset[K1("EventKey")]||null,q),h.current=!0,v())};x.useEffect(()=>{if(S.current&&h.current){const q=S.current.querySelector(`[${Wm}][aria-selected=true]`);q?.focus()}h.current=!1});const J=Wo(r,S);return z.jsx(Qa.Provider,{value:A,children:z.jsx(Io.Provider,{value:{role:f,activeKey:Pr(s),getControlledId:R||Pm,getControllerId:j||Pm},children:z.jsx(i,Object.assign({},m,{onKeyDown:Q,ref:J,role:f}))})})});uv.displayName="Nav";const I1=Object.assign(uv,{Item:ov}),Ka=x.createContext(null);Ka.displayName="NavbarContext";const pf=x.createContext(null);pf.displayName="CardHeaderContext";const cv=x.forwardRef(({className:a,bsPrefix:r,as:i="div",...o},s)=>(r=ht(r,"nav-item"),z.jsx(i,{ref:s,className:ct(a,r),...o})));cv.displayName="NavItem";function tx(){return x.useState(null)}function ex(a,r,i,o=!1){const s=se(i);x.useEffect(()=>{const f=typeof a=="function"?a():a;return f.addEventListener(r,s,o),()=>f.removeEventListener(r,s,o)},[a])}function sv(){const a=x.useRef(!0),r=x.useRef(()=>a.current);return x.useEffect(()=>(a.current=!0,()=>{a.current=!1}),[]),r.current}function fv(a){const r=x.useRef(null);return x.useEffect(()=>{r.current=a}),r.current}const nx=typeof global<"u"&&global.navigator&&global.navigator.product==="ReactNative",ax=typeof document<"u",Im=ax||nx?x.useLayoutEffect:x.useEffect,lx=["onKeyDown"];function rx(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)>=0)continue;i[o]=a[o]}return i}function ix(a){return!a||a.trim()==="#"}const hf=x.forwardRef((a,r)=>{let{onKeyDown:i}=a,o=rx(a,lx);const[s]=of(Object.assign({tagName:"a"},o)),f=se(p=>{s.onKeyDown(p),i?.(p)});return ix(o.href)||o.role==="button"?z.jsx("a",Object.assign({ref:r},o,s,{onKeyDown:f})):z.jsx("a",Object.assign({ref:r},o,{onKeyDown:i}))});hf.displayName="Anchor";const mf=x.forwardRef(({bsPrefix:a,className:r,as:i=hf,active:o,eventKey:s,disabled:f=!1,...p},m)=>{a=ht(a,"nav-link");const[v,h]=iv({key:Pr(s,p.href),active:o,disabled:f,...p});return z.jsx(i,{...p,...v,ref:m,disabled:f,className:ct(r,a,f&&"disabled",h.isActive&&"active")})});mf.displayName="NavLink";const dv=x.forwardRef((a,r)=>{const{as:i="div",bsPrefix:o,variant:s,fill:f=!1,justify:p=!1,navbar:m,navbarScroll:v,className:h,activeKey:g,...y}=df(a,{activeKey:"onSelect"}),R=ht(o,"nav");let j,S,T=!1;const A=x.useContext(Ka),Q=x.useContext(pf);return A?(j=A.bsPrefix,T=m??!0):Q&&({cardHeaderBsPrefix:S}=Q),z.jsx(I1,{as:i,ref:r,activeKey:g,className:ct(h,{[R]:!T,[`${j}-nav`]:T,[`${j}-nav-scroll`]:T&&v,[`${S}-${s}`]:!!S,[`${R}-${s}`]:!!s,[`${R}-fill`]:f,[`${R}-justified`]:p}),...y})});dv.displayName="Nav";const zo=Object.assign(dv,{Item:cv,Link:mf}),pv=x.forwardRef(({bsPrefix:a,className:r,as:i,...o},s)=>{a=ht(a,"navbar-brand");const f=i||(o.href?"a":"span");return z.jsx(f,{...o,ref:s,className:ct(r,a)})});pv.displayName="NavbarBrand";function tu(a){return a&&a.ownerDocument||document}function ox(a){var r=tu(a);return r&&r.defaultView||window}function ux(a,r){return ox(a).getComputedStyle(a,r)}var cx=/([A-Z])/g;function sx(a){return a.replace(cx,"-$1").toLowerCase()}var fx=/^ms-/;function jo(a){return sx(a).replace(fx,"-ms-")}var dx=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function px(a){return!!(a&&dx.test(a))}function Bn(a,r){var i="",o="";if(typeof r=="string")return a.style.getPropertyValue(jo(r))||ux(a).getPropertyValue(jo(r));Object.keys(r).forEach(function(s){var f=r[s];!f&&f!==0?a.style.removeProperty(jo(s)):px(s)?o+=s+"("+f+") ":i+=jo(s)+": "+f+";"}),o&&(i+="transform: "+o+";"),a.style.cssText+=";"+i}var hx=V0();const kl=ei(hx),t0={disabled:!1},hv=Gt.createContext(null);var mx=function(r){return r.scrollTop},Zr="unmounted",va="exited",en="entering",Un="entered",Wr="exiting",Ln=(function(a){X1(r,a);function r(o,s){var f;f=a.call(this,o,s)||this;var p=s,m=p&&!p.isMounting?o.enter:o.appear,v;return f.appearStatus=null,o.in?m?(v=va,f.appearStatus=en):v=Un:o.unmountOnExit||o.mountOnEnter?v=Zr:v=va,f.state={status:v},f.nextCallback=null,f}r.getDerivedStateFromProps=function(s,f){var p=s.in;return p&&f.status===Zr?{status:va}:null};var i=r.prototype;return i.componentDidMount=function(){this.updateStatus(!0,this.appearStatus)},i.componentDidUpdate=function(s){var f=null;if(s!==this.props){var p=this.state.status;this.props.in?p!==en&&p!==Un&&(f=en):(p===en||p===Un)&&(f=Wr)}this.updateStatus(!1,f)},i.componentWillUnmount=function(){this.cancelNextCallback()},i.getTimeouts=function(){var s=this.props.timeout,f,p,m;return f=p=m=s,s!=null&&typeof s!="number"&&(f=s.exit,p=s.enter,m=s.appear!==void 0?s.appear:p),{exit:f,enter:p,appear:m}},i.updateStatus=function(s,f){if(s===void 0&&(s=!1),f!==null)if(this.cancelNextCallback(),f===en){if(this.props.unmountOnExit||this.props.mountOnEnter){var p=this.props.nodeRef?this.props.nodeRef.current:kl.findDOMNode(this);p&&mx(p)}this.performEnter(s)}else this.performExit();else this.props.unmountOnExit&&this.state.status===va&&this.setState({status:Zr})},i.performEnter=function(s){var f=this,p=this.props.enter,m=this.context?this.context.isMounting:s,v=this.props.nodeRef?[m]:[kl.findDOMNode(this),m],h=v[0],g=v[1],y=this.getTimeouts(),R=m?y.appear:y.enter;if(!s&&!p||t0.disabled){this.safeSetState({status:Un},function(){f.props.onEntered(h)});return}this.props.onEnter(h,g),this.safeSetState({status:en},function(){f.props.onEntering(h,g),f.onTransitionEnd(R,function(){f.safeSetState({status:Un},function(){f.props.onEntered(h,g)})})})},i.performExit=function(){var s=this,f=this.props.exit,p=this.getTimeouts(),m=this.props.nodeRef?void 0:kl.findDOMNode(this);if(!f||t0.disabled){this.safeSetState({status:va},function(){s.props.onExited(m)});return}this.props.onExit(m),this.safeSetState({status:Wr},function(){s.props.onExiting(m),s.onTransitionEnd(p.exit,function(){s.safeSetState({status:va},function(){s.props.onExited(m)})})})},i.cancelNextCallback=function(){this.nextCallback!==null&&(this.nextCallback.cancel(),this.nextCallback=null)},i.safeSetState=function(s,f){f=this.setNextCallback(f),this.setState(s,f)},i.setNextCallback=function(s){var f=this,p=!0;return this.nextCallback=function(m){p&&(p=!1,f.nextCallback=null,s(m))},this.nextCallback.cancel=function(){p=!1},this.nextCallback},i.onTransitionEnd=function(s,f){this.setNextCallback(f);var p=this.props.nodeRef?this.props.nodeRef.current:kl.findDOMNode(this),m=s==null&&!this.props.addEndListener;if(!p||m){setTimeout(this.nextCallback,0);return}if(this.props.addEndListener){var v=this.props.nodeRef?[this.nextCallback]:[p,this.nextCallback],h=v[0],g=v[1];this.props.addEndListener(h,g)}s!=null&&setTimeout(this.nextCallback,s)},i.render=function(){var s=this.state.status;if(s===Zr)return null;var f=this.props,p=f.children;f.in,f.mountOnEnter,f.unmountOnExit,f.appear,f.enter,f.exit,f.timeout,f.addEndListener,f.onEnter,f.onEntering,f.onEntered,f.onExit,f.onExiting,f.onExited,f.nodeRef;var m=av(f,["children","in","mountOnEnter","unmountOnExit","appear","enter","exit","timeout","addEndListener","onEnter","onEntering","onEntered","onExit","onExiting","onExited","nodeRef"]);return Gt.createElement(hv.Provider,{value:null},typeof p=="function"?p(s,m):Gt.cloneElement(Gt.Children.only(p),m))},r})(Gt.Component);Ln.contextType=hv;Ln.propTypes={};function Ml(){}Ln.defaultProps={in:!1,mountOnEnter:!1,unmountOnExit:!1,appear:!1,enter:!0,exit:!0,onEnter:Ml,onEntering:Ml,onEntered:Ml,onExit:Ml,onExiting:Ml,onExited:Ml};Ln.UNMOUNTED=Zr;Ln.EXITED=va;Ln.ENTERING=en;Ln.ENTERED=Un;Ln.EXITING=Wr;function vx(a){return a.code==="Escape"||a.keyCode===27}function bx(){const a=x.version.split(".");return{major:+a[0],minor:+a[1],patch:+a[2]}}function Gl(a){if(!a||typeof a=="function")return null;const{major:r}=bx();return r>=19?a.props.ref:a.ref}const eu=!!(typeof window<"u"&&window.document&&window.document.createElement);var Js=!1,Fs=!1;try{var Us={get passive(){return Js=!0},get once(){return Fs=Js=!0}};eu&&(window.addEventListener("test",Us,Us),window.removeEventListener("test",Us,!0))}catch{}function mv(a,r,i,o){if(o&&typeof o!="boolean"&&!Fs){var s=o.once,f=o.capture,p=i;!Fs&&s&&(p=i.__once||function m(v){this.removeEventListener(r,m,f),i.call(this,v)},i.__once=p),a.addEventListener(r,p,Js?o:f)}a.addEventListener(r,i,o)}function gx(a,r,i,o){var s=o&&typeof o!="boolean"?o.capture:o;a.removeEventListener(r,i,s),i.__once&&a.removeEventListener(r,i.__once,s)}function ba(a,r,i,o){return mv(a,r,i,o),function(){gx(a,r,i,o)}}function yx(a,r,i,o){if(o===void 0&&(o=!0),a){var s=document.createEvent("HTMLEvents");s.initEvent(r,i,o),a.dispatchEvent(s)}}function xx(a){var r=Bn(a,"transitionDuration")||"",i=r.indexOf("ms")===-1?1e3:1;return parseFloat(r)*i}function Sx(a,r,i){i===void 0&&(i=5);var o=!1,s=setTimeout(function(){o||yx(a,"transitionend",!0)},r+i),f=ba(a,"transitionend",function(){o=!0},{once:!0});return function(){clearTimeout(s),f()}}function Ox(a,r,i,o){i==null&&(i=xx(a)||0);var s=Sx(a,i,o),f=ba(a,"transitionend",r);return function(){s(),f()}}function e0(a,r){const i=Bn(a,r)||"",o=i.indexOf("ms")===-1?1e3:1;return parseFloat(i)*o}function vf(a,r){const i=e0(a,"transitionDuration"),o=e0(a,"transitionDelay"),s=Ox(a,f=>{f.target===a&&(s(),r(f))},i+o)}function Xr(...a){return a.filter(r=>r!=null).reduce((r,i)=>{if(typeof i!="function")throw new Error("Invalid Argument Type, must only provide functions, undefined, or null.");return r===null?i:function(...s){r.apply(this,s),i.apply(this,s)}},null)}function vv(a){a.offsetHeight}const n0=a=>!a||typeof a=="function"?a:r=>{a.current=r};function Ex(a,r){const i=n0(a),o=n0(r);return s=>{i&&i(s),o&&o(s)}}function bf(a,r){return x.useMemo(()=>Ex(a,r),[a,r])}function Tx(a){return a&&"setState"in a?kl.findDOMNode(a):a??null}const nu=Gt.forwardRef(({onEnter:a,onEntering:r,onEntered:i,onExit:o,onExiting:s,onExited:f,addEndListener:p,children:m,childRef:v,...h},g)=>{const y=x.useRef(null),R=bf(y,v),j=V=>{R(Tx(V))},S=V=>X=>{V&&y.current&&V(y.current,X)},T=x.useCallback(S(a),[a]),A=x.useCallback(S(r),[r]),Q=x.useCallback(S(i),[i]),J=x.useCallback(S(o),[o]),q=x.useCallback(S(s),[s]),G=x.useCallback(S(f),[f]),K=x.useCallback(S(p),[p]);return z.jsx(Ln,{ref:g,...h,onEnter:T,onEntered:Q,onEntering:A,onExit:J,onExited:G,onExiting:q,addEndListener:K,nodeRef:y,children:typeof m=="function"?(V,X)=>m(V,{...X,ref:j}):Gt.cloneElement(m,{ref:j})})});nu.displayName="TransitionWrapper";const Ax={height:["marginTop","marginBottom"],width:["marginLeft","marginRight"]};function wx(a,r){const i=`offset${a[0].toUpperCase()}${a.slice(1)}`,o=r[i],s=Ax[a];return o+parseInt(Bn(r,s[0]),10)+parseInt(Bn(r,s[1]),10)}const Rx={[va]:"collapse",[Wr]:"collapsing",[en]:"collapsing",[Un]:"collapse show"},bv=Gt.forwardRef(({onEnter:a,onEntering:r,onEntered:i,onExit:o,onExiting:s,className:f,children:p,dimension:m="height",in:v=!1,timeout:h=300,mountOnEnter:g=!1,unmountOnExit:y=!1,appear:R=!1,getDimensionValue:j=wx,...S},T)=>{const A=typeof m=="function"?m():m,Q=x.useMemo(()=>Xr(V=>{V.style[A]="0"},a),[A,a]),J=x.useMemo(()=>Xr(V=>{const X=`scroll${A[0].toUpperCase()}${A.slice(1)}`;V.style[A]=`${V[X]}px`},r),[A,r]),q=x.useMemo(()=>Xr(V=>{V.style[A]=null},i),[A,i]),G=x.useMemo(()=>Xr(V=>{V.style[A]=`${j(A,V)}px`,vv(V)},o),[o,j,A]),K=x.useMemo(()=>Xr(V=>{V.style[A]=null},s),[A,s]);return z.jsx(nu,{ref:T,addEndListener:vf,...S,"aria-expanded":S.role?v:null,onEnter:Q,onEntering:J,onEntered:q,onExit:G,onExiting:K,childRef:Gl(p),in:v,timeout:h,mountOnEnter:g,unmountOnExit:y,appear:R,children:(V,X)=>Gt.cloneElement(p,{...X,className:ct(f,p.props.className,Rx[V],A==="width"&&"collapse-horizontal")})})});bv.displayName="Collapse";const gv=x.forwardRef(({children:a,bsPrefix:r,...i},o)=>{r=ht(r,"navbar-collapse");const s=x.useContext(Ka);return z.jsx(bv,{in:!!(s&&s.expanded),...i,children:z.jsx("div",{ref:o,className:r,children:a})})});gv.displayName="NavbarCollapse";function Cx(a){const r=x.useRef(a);return x.useEffect(()=>{r.current=a},[a]),r}function ai(a){const r=Cx(a);return x.useCallback(function(...i){return r.current&&r.current(...i)},[r])}const yv=x.forwardRef(({bsPrefix:a,className:r,children:i,label:o="Toggle navigation",as:s="button",onClick:f,...p},m)=>{a=ht(a,"navbar-toggler");const{onToggle:v,expanded:h}=x.useContext(Ka)||{},g=ai(y=>{f&&f(y),v&&v()});return s==="button"&&(p.type="button"),z.jsx(s,{...p,ref:m,onClick:g,"aria-label":o,className:ct(r,a,!h&&"collapsed"),children:i||z.jsx("span",{className:`${a}-icon`})})});yv.displayName="NavbarToggle";const Dx=typeof global<"u"&&global.navigator&&global.navigator.product==="ReactNative",Nx=typeof document<"u",xv=Nx||Dx?x.useLayoutEffect:x.useEffect,Ps=new WeakMap,a0=(a,r)=>{if(!a||!r)return;const i=Ps.get(r)||new Map;Ps.set(r,i);let o=i.get(a);return o||(o=r.matchMedia(a),o.refCount=0,i.set(o.media,o)),o};function _x(a,r=typeof window>"u"?void 0:window){const i=a0(a,r),[o,s]=x.useState(()=>i?i.matches:!1);return xv(()=>{let f=a0(a,r);if(!f)return s(!1);let p=Ps.get(r);const m=()=>{s(f.matches)};return f.refCount++,f.addListener(m),m(),()=>{f.removeListener(m),f.refCount--,f.refCount<=0&&p?.delete(f.media),f=void 0}},[a]),o}function Mx(a){const r=Object.keys(a);function i(m,v){return m===v?v:m?`${m} and ${v}`:v}function o(m){return r[Math.min(r.indexOf(m)+1,r.length-1)]}function s(m){const v=o(m);let h=a[v];return typeof h=="number"?h=`${h-.2}px`:h=`calc(${h} - 0.2px)`,`(max-width: ${h})`}function f(m){let v=a[m];return typeof v=="number"&&(v=`${v}px`),`(min-width: ${v})`}function p(m,v,h){let g;typeof m=="object"?(g=m,h=v,v=!0):(v=v||!0,g={[m]:v});let y=x.useMemo(()=>Object.entries(g).reduce((R,[j,S])=>((S==="up"||S===!0)&&(R=i(R,f(j))),(S==="down"||S===!0)&&(R=i(R,s(j))),R),""),[JSON.stringify(g)]);return _x(y,h)}return p}const zx=Mx({xs:0,sm:576,md:768,lg:992,xl:1200,xxl:1400});function ks(a){a===void 0&&(a=tu());try{var r=a.activeElement;return!r||!r.nodeName?null:r}catch{return a.body}}function Zo(a,r){if(a.contains)return a.contains(r);if(a.compareDocumentPosition)return a===r||!!(a.compareDocumentPosition(r)&16)}function jx(a){const r=x.useRef(a);return r.current=a,r}function Ux(a){const r=jx(a);x.useEffect(()=>()=>r.current(),[])}function kx(a=document){const r=a.defaultView;return Math.abs(r.innerWidth-a.documentElement.clientWidth)}const l0=Xl("modal-open");class gf{constructor({ownerDocument:r,handleContainerOverflow:i=!0,isRTL:o=!1}={}){this.handleContainerOverflow=i,this.isRTL=o,this.modals=[],this.ownerDocument=r}getScrollbarWidth(){return kx(this.ownerDocument)}getElement(){return(this.ownerDocument||document).body}setModalAttributes(r){}removeModalAttributes(r){}setContainerStyle(r){const i={overflow:"hidden"},o=this.isRTL?"paddingLeft":"paddingRight",s=this.getElement();r.style={overflow:s.style.overflow,[o]:s.style[o]},r.scrollBarWidth&&(i[o]=`${parseInt(Bn(s,o)||"0",10)+r.scrollBarWidth}px`),s.setAttribute(l0,""),Bn(s,i)}reset(){[...this.modals].forEach(r=>this.remove(r))}removeContainerStyle(r){const i=this.getElement();i.removeAttribute(l0),Object.assign(i.style,r.style)}add(r){let i=this.modals.indexOf(r);return i!==-1||(i=this.modals.length,this.modals.push(r),this.setModalAttributes(r),i!==0)||(this.state={scrollBarWidth:this.getScrollbarWidth(),style:{}},this.handleContainerOverflow&&this.setContainerStyle(this.state)),i}remove(r){const i=this.modals.indexOf(r);i!==-1&&(this.modals.splice(i,1),!this.modals.length&&this.handleContainerOverflow&&this.removeContainerStyle(this.state),this.removeModalAttributes(r))}isTopModal(r){return!!this.modals.length&&this.modals[this.modals.length-1]===r}}const Sv=x.createContext(eu?window:void 0);Sv.Provider;function au(){return x.useContext(Sv)}const Bs=(a,r)=>eu?a==null?(r||tu()).body:(typeof a=="function"&&(a=a()),a&&"current"in a&&(a=a.current),a&&("nodeType"in a||a.getBoundingClientRect)?a:null):null;function Bx(a,r){const i=au(),[o,s]=x.useState(()=>Bs(a,i?.document));if(!o){const f=Bs(a);f&&s(f)}return x.useEffect(()=>{},[r,o]),x.useEffect(()=>{const f=Bs(a);f!==o&&s(f)},[a,o]),o}function Hx({children:a,in:r,onExited:i,mountOnEnter:o,unmountOnExit:s}){const f=x.useRef(null),p=x.useRef(r),m=se(i);x.useEffect(()=>{r?p.current=!0:m(f.current)},[r,m]);const v=Wo(f,Gl(a)),h=x.cloneElement(a,{ref:v});return r?h:s||!p.current&&o?null:h}const qx=["onEnter","onEntering","onEntered","onExit","onExiting","onExited","addEndListener","children"];function Lx(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)>=0)continue;i[o]=a[o]}return i}function Yx(a){let{onEnter:r,onEntering:i,onEntered:o,onExit:s,onExiting:f,onExited:p,addEndListener:m,children:v}=a,h=Lx(a,qx);const g=x.useRef(null),y=Wo(g,Gl(v)),R=G=>K=>{G&&g.current&&G(g.current,K)},j=x.useCallback(R(r),[r]),S=x.useCallback(R(i),[i]),T=x.useCallback(R(o),[o]),A=x.useCallback(R(s),[s]),Q=x.useCallback(R(f),[f]),J=x.useCallback(R(p),[p]),q=x.useCallback(R(m),[m]);return Object.assign({},h,{nodeRef:g},r&&{onEnter:j},i&&{onEntering:S},o&&{onEntered:T},s&&{onExit:A},f&&{onExiting:Q},p&&{onExited:J},m&&{addEndListener:q},{children:typeof v=="function"?(G,K)=>v(G,Object.assign({},K,{ref:y})):x.cloneElement(v,{ref:y})})}const Xx=["component"];function Gx(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)>=0)continue;i[o]=a[o]}return i}const Qx=x.forwardRef((a,r)=>{let{component:i}=a,o=Gx(a,Xx);const s=Yx(o);return z.jsx(i,Object.assign({ref:r},s))});function Vx({in:a,onTransition:r}){const i=x.useRef(null),o=x.useRef(!0),s=se(r);return Im(()=>{if(!i.current)return;let f=!1;return s({in:a,element:i.current,initial:o.current,isStale:()=>f}),()=>{f=!0}},[a,s]),Im(()=>(o.current=!1,()=>{o.current=!0}),[]),i}function Zx({children:a,in:r,onExited:i,onEntered:o,transition:s}){const[f,p]=x.useState(!r);r&&f&&p(!1);const m=Vx({in:!!r,onTransition:h=>{const g=()=>{h.isStale()||(h.in?o?.(h.element,h.initial):(p(!0),i?.(h.element)))};Promise.resolve(s(h)).then(g,y=>{throw h.in||p(!0),y})}}),v=Wo(m,Gl(a));return f&&!r?null:x.cloneElement(a,{ref:v})}function r0(a,r,i){return a?z.jsx(Qx,Object.assign({},i,{component:a})):r?z.jsx(Zx,Object.assign({},i,{transition:r})):z.jsx(Hx,Object.assign({},i))}const Kx=["show","role","className","style","children","backdrop","keyboard","onBackdropClick","onEscapeKeyDown","transition","runTransition","backdropTransition","runBackdropTransition","autoFocus","enforceFocus","restoreFocus","restoreFocusOptions","renderDialog","renderBackdrop","manager","container","onShow","onHide","onExit","onExited","onExiting","onEnter","onEntering","onEntered"];function $x(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)>=0)continue;i[o]=a[o]}return i}let Hs;function Jx(a){return Hs||(Hs=new gf({ownerDocument:a?.document})),Hs}function Fx(a){const r=au(),i=a||Jx(r),o=x.useRef({dialog:null,backdrop:null});return Object.assign(o.current,{add:()=>i.add(o.current),remove:()=>i.remove(o.current),isTopModal:()=>i.isTopModal(o.current),setDialogRef:x.useCallback(s=>{o.current.dialog=s},[]),setBackdropRef:x.useCallback(s=>{o.current.backdrop=s},[])})}const Ov=x.forwardRef((a,r)=>{let{show:i=!1,role:o="dialog",className:s,style:f,children:p,backdrop:m=!0,keyboard:v=!0,onBackdropClick:h,onEscapeKeyDown:g,transition:y,runTransition:R,backdropTransition:j,runBackdropTransition:S,autoFocus:T=!0,enforceFocus:A=!0,restoreFocus:Q=!0,restoreFocusOptions:J,renderDialog:q,renderBackdrop:G=kt=>z.jsx("div",Object.assign({},kt)),manager:K,container:V,onShow:X,onHide:W=()=>{},onExit:tt,onExited:bt,onExiting:rt,onEnter:lt,onEntering:ot,onEntered:gt}=a,wt=$x(a,Kx);const D=au(),Z=Bx(V),P=Fx(K),dt=sv(),st=fv(i),[E,B]=x.useState(!i),$=x.useRef(null);x.useImperativeHandle(r,()=>P,[P]),eu&&!st&&i&&($.current=ks(D?.document)),i&&E&&B(!1);const F=se(()=>{if(P.add(),Je.current=ba(document,"keydown",Ht),Nt.current=ba(document,"focus",()=>setTimeout(pt),!0),X&&X(),T){var kt,hn;const Xn=ks((kt=(hn=P.dialog)==null?void 0:hn.ownerDocument)!=null?kt:D?.document);P.dialog&&Xn&&!Zo(P.dialog,Xn)&&($.current=Xn,P.dialog.focus())}}),et=se(()=>{if(P.remove(),Je.current==null||Je.current(),Nt.current==null||Nt.current(),Q){var kt;(kt=$.current)==null||kt.focus==null||kt.focus(J),$.current=null}});x.useEffect(()=>{!i||!Z||F()},[i,Z,F]),x.useEffect(()=>{E&&et()},[E,et]),Ux(()=>{et()});const pt=se(()=>{if(!A||!dt()||!P.isTopModal())return;const kt=ks(D?.document);P.dialog&&kt&&!Zo(P.dialog,kt)&&P.dialog.focus()}),xt=se(kt=>{kt.target===kt.currentTarget&&(h?.(kt),m===!0&&W())}),Ht=se(kt=>{v&&vx(kt)&&P.isTopModal()&&(g?.(kt),kt.defaultPrevented||W())}),Nt=x.useRef(),Je=x.useRef(),ln=(...kt)=>{B(!0),bt?.(...kt)};if(!Z)return null;const Yn=Object.assign({role:o,ref:P.setDialogRef,"aria-modal":o==="dialog"?!0:void 0},wt,{style:f,className:s,tabIndex:-1});let pn=q?q(Yn):z.jsx("div",Object.assign({},Yn,{children:x.cloneElement(p,{role:"document"})}));pn=r0(y,R,{unmountOnExit:!0,mountOnEnter:!0,appear:!0,in:!!i,onExit:tt,onExiting:rt,onExited:ln,onEnter:lt,onEntering:ot,onEntered:gt,children:pn});let pe=null;return m&&(pe=G({ref:P.setBackdropRef,onClick:xt}),pe=r0(j,S,{in:!!i,appear:!0,mountOnEnter:!0,unmountOnExit:!0,children:pe})),z.jsx(z.Fragment,{children:kl.createPortal(z.jsxs(z.Fragment,{children:[pe,pn]}),Z)})});Ov.displayName="Modal";const Px=Object.assign(Ov,{Manager:gf}),Wx={[en]:"show",[Un]:"show"},Ev=x.forwardRef(({className:a,children:r,transitionClasses:i={},onEnter:o,...s},f)=>{const p={in:!1,timeout:300,mountOnEnter:!1,unmountOnExit:!1,appear:!1,...s},m=x.useCallback((v,h)=>{vv(v),o?.(v,h)},[o]);return z.jsx(nu,{ref:f,addEndListener:vf,...p,onEnter:m,childRef:Gl(r),children:(v,h)=>x.cloneElement(r,{...h,className:ct("fade",a,r.props.className,Wx[v],i[v])})})});Ev.displayName="Fade";const Tv=x.forwardRef(({className:a,bsPrefix:r,as:i="div",...o},s)=>(r=ht(r,"offcanvas-body"),z.jsx(i,{ref:s,className:ct(a,r),...o})));Tv.displayName="OffcanvasBody";const Ix={[en]:"show",[Un]:"show"},Av=x.forwardRef(({bsPrefix:a,className:r,children:i,in:o=!1,mountOnEnter:s=!1,unmountOnExit:f=!1,appear:p=!1,...m},v)=>(a=ht(a,"offcanvas"),z.jsx(nu,{ref:v,addEndListener:vf,in:o,mountOnEnter:s,unmountOnExit:f,appear:p,...m,childRef:Gl(i),children:(h,g)=>x.cloneElement(i,{...g,className:ct(r,i.props.className,(h===en||h===Wr)&&`${a}-toggling`,Ix[h])})})));Av.displayName="OffcanvasToggling";const wv=x.createContext({onHide(){}}),t5={"aria-label":kn.string,onClick:kn.func,variant:kn.oneOf(["white"])},yf=x.forwardRef(({className:a,variant:r,"aria-label":i="Close",...o},s)=>z.jsx("button",{ref:s,type:"button",className:ct("btn-close",r&&`btn-close-${r}`,a),"aria-label":i,...o}));yf.displayName="CloseButton";yf.propTypes=t5;const Rv=x.forwardRef(({closeLabel:a="Close",closeVariant:r,closeButton:i=!1,onHide:o,children:s,...f},p)=>{const m=x.useContext(wv),v=ai(()=>{m?.onHide(),o?.()});return z.jsxs("div",{ref:p,...f,children:[s,i&&z.jsx(yf,{"aria-label":a,variant:r,onClick:v})]})});Rv.displayName="AbstractModalHeader";const Cv=x.forwardRef(({bsPrefix:a,className:r,closeLabel:i="Close",closeButton:o=!1,...s},f)=>(a=ht(a,"offcanvas-header"),z.jsx(Rv,{ref:f,...s,className:ct(r,a),closeLabel:i,closeButton:o})));Cv.displayName="OffcanvasHeader";const xf=(a=>x.forwardRef((r,i)=>z.jsx("div",{...r,ref:i,className:ct(r.className,a)}))),e5=xf("h5"),Dv=x.forwardRef(({className:a,bsPrefix:r,as:i=e5,...o},s)=>(r=ht(r,"offcanvas-title"),z.jsx(i,{ref:s,className:ct(a,r),...o})));Dv.displayName="OffcanvasTitle";function n5(a,r){return a.classList?a.classList.contains(r):(" "+(a.className.baseVal||a.className)+" ").indexOf(" "+r+" ")!==-1}function a5(a,r){a.classList?a.classList.add(r):n5(a,r)||(typeof a.className=="string"?a.className=a.className+" "+r:a.setAttribute("class",(a.className&&a.className.baseVal||"")+" "+r))}function i0(a,r){return a.replace(new RegExp("(^|\\s)"+r+"(?:\\s|$)","g"),"$1").replace(/\s+/g," ").replace(/^\s*|\s*$/g,"")}function l5(a,r){a.classList?a.classList.remove(r):typeof a.className=="string"?a.className=i0(a.className,r):a.setAttribute("class",i0(a.className&&a.className.baseVal||"",r))}const zl={FIXED_CONTENT:".fixed-top, .fixed-bottom, .is-fixed, .sticky-top",STICKY_CONTENT:".sticky-top",NAVBAR_TOGGLER:".navbar-toggler"};class Nv extends gf{adjustAndStore(r,i,o){const s=i.style[r];i.dataset[r]=s,Bn(i,{[r]:`${parseFloat(Bn(i,r))+o}px`})}restore(r,i){const o=i.dataset[r];o!==void 0&&(delete i.dataset[r],Bn(i,{[r]:o}))}setContainerStyle(r){super.setContainerStyle(r);const i=this.getElement();if(a5(i,"modal-open"),!r.scrollBarWidth)return;const o=this.isRTL?"paddingLeft":"paddingRight",s=this.isRTL?"marginLeft":"marginRight";jn(i,zl.FIXED_CONTENT).forEach(f=>this.adjustAndStore(o,f,r.scrollBarWidth)),jn(i,zl.STICKY_CONTENT).forEach(f=>this.adjustAndStore(s,f,-r.scrollBarWidth)),jn(i,zl.NAVBAR_TOGGLER).forEach(f=>this.adjustAndStore(s,f,r.scrollBarWidth))}removeContainerStyle(r){super.removeContainerStyle(r);const i=this.getElement();l5(i,"modal-open");const o=this.isRTL?"paddingLeft":"paddingRight",s=this.isRTL?"marginLeft":"marginRight";jn(i,zl.FIXED_CONTENT).forEach(f=>this.restore(o,f)),jn(i,zl.STICKY_CONTENT).forEach(f=>this.restore(s,f)),jn(i,zl.NAVBAR_TOGGLER).forEach(f=>this.restore(s,f))}}let qs;function r5(a){return qs||(qs=new Nv(a)),qs}function i5(a){return z.jsx(Av,{...a})}function o5(a){return z.jsx(Ev,{...a})}const _v=x.forwardRef(({bsPrefix:a,className:r,children:i,"aria-labelledby":o,placement:s="start",responsive:f,show:p=!1,backdrop:m=!0,keyboard:v=!0,scroll:h=!1,onEscapeKeyDown:g,onShow:y,onHide:R,container:j,autoFocus:S=!0,enforceFocus:T=!0,restoreFocus:A=!0,restoreFocusOptions:Q,onEntered:J,onExit:q,onExiting:G,onEnter:K,onEntering:V,onExited:X,backdropClassName:W,manager:tt,renderStaticNode:bt=!1,...rt},lt)=>{const ot=x.useRef();a=ht(a,"offcanvas");const[gt,wt]=x.useState(!1),D=ai(R),Z=zx(f||"xs","up");x.useEffect(()=>{wt(f?p&&!Z:p)},[p,f,Z]);const P=x.useMemo(()=>({onHide:D}),[D]);function dt(){return tt||(h?(ot.current||(ot.current=new Nv({handleContainerOverflow:!1})),ot.current):r5())}const st=(F,...et)=>{F&&(F.style.visibility="visible"),K?.(F,...et)},E=(F,...et)=>{F&&(F.style.visibility=""),X?.(...et)},B=x.useCallback(F=>z.jsx("div",{...F,className:ct(`${a}-backdrop`,W)}),[W,a]),$=F=>z.jsx("div",{...F,...rt,className:ct(r,f?`${a}-${f}`:a,`${a}-${s}`),"aria-labelledby":o,children:i});return z.jsxs(z.Fragment,{children:[!gt&&(f||bt)&&$({}),z.jsx(wv.Provider,{value:P,children:z.jsx(Px,{show:gt,ref:lt,backdrop:m,container:j,keyboard:v,autoFocus:S,enforceFocus:T&&!h,restoreFocus:A,restoreFocusOptions:Q,onEscapeKeyDown:g,onShow:y,onHide:D,onEnter:st,onEntering:V,onEntered:J,onExit:q,onExiting:G,onExited:E,manager:dt(),transition:i5,backdropTransition:o5,renderBackdrop:B,renderDialog:$})})]})});_v.displayName="Offcanvas";const u5=Object.assign(_v,{Body:Tv,Header:Cv,Title:Dv}),Mv=x.forwardRef(({onHide:a,...r},i)=>{const o=x.useContext(Ka),s=ai(()=>{o==null||o.onToggle==null||o.onToggle(),a?.()});return z.jsx(u5,{ref:i,show:!!(o!=null&&o.expanded),...r,renderStaticNode:!0,onHide:s})});Mv.displayName="NavbarOffcanvas";const zv=x.forwardRef(({className:a,bsPrefix:r,as:i="span",...o},s)=>(r=ht(r,"navbar-text"),z.jsx(i,{ref:s,className:ct(a,r),...o})));zv.displayName="NavbarText";const jv=x.forwardRef((a,r)=>{const{bsPrefix:i,expand:o=!0,variant:s="light",bg:f,fixed:p,sticky:m,className:v,as:h="nav",expanded:g,onToggle:y,onSelect:R,collapseOnSelect:j=!1,...S}=df(a,{expanded:"onToggle"}),T=ht(i,"navbar"),A=x.useCallback((...q)=>{R?.(...q),j&&g&&y?.(!1)},[R,j,g,y]);S.role===void 0&&h!=="nav"&&(S.role="navigation");let Q=`${T}-expand`;typeof o=="string"&&(Q=`${Q}-${o}`);const J=x.useMemo(()=>({onToggle:()=>y?.(!g),bsPrefix:T,expanded:!!g,expand:o}),[T,g,o,y]);return z.jsx(Ka.Provider,{value:J,children:z.jsx(Qa.Provider,{value:A,children:z.jsx(h,{ref:r,...S,className:ct(v,T,o&&Q,s&&`${T}-${s}`,f&&`bg-${f}`,m&&`sticky-${m}`,p&&`fixed-${p}`)})})})});jv.displayName="Navbar";const Uo=Object.assign(jv,{Brand:pv,Collapse:gv,Offcanvas:Mv,Text:zv,Toggle:yv});function c5(a,r,i){const o=x.useRef(a!==void 0),[s,f]=x.useState(r),p=a!==void 0,m=o.current;return o.current=p,!p&&m&&s!==r&&f(r),[p?a:s,x.useCallback((...v)=>{const[h,...g]=v;let y=i?.(h,...g);return f(h),y},[i])]}const lu=x.createContext(null);var o0=Object.prototype.hasOwnProperty;function u0(a,r,i){for(i of a.keys())if($r(i,r))return i}function $r(a,r){var i,o,s;if(a===r)return!0;if(a&&r&&(i=a.constructor)===r.constructor){if(i===Date)return a.getTime()===r.getTime();if(i===RegExp)return a.toString()===r.toString();if(i===Array){if((o=a.length)===r.length)for(;o--&&$r(a[o],r[o]););return o===-1}if(i===Set){if(a.size!==r.size)return!1;for(o of a)if(s=o,s&&typeof s=="object"&&(s=u0(r,s),!s)||!r.has(s))return!1;return!0}if(i===Map){if(a.size!==r.size)return!1;for(o of a)if(s=o[0],s&&typeof s=="object"&&(s=u0(r,s),!s)||!$r(o[1],r.get(s)))return!1;return!0}if(i===ArrayBuffer)a=new Uint8Array(a),r=new Uint8Array(r);else if(i===DataView){if((o=a.byteLength)===r.byteLength)for(;o--&&a.getInt8(o)===r.getInt8(o););return o===-1}if(ArrayBuffer.isView(a)){if((o=a.byteLength)===r.byteLength)for(;o--&&a[o]===r[o];);return o===-1}if(!i||typeof a=="object"){o=0;for(i in a)if(o0.call(a,i)&&++o&&!o0.call(r,i)||!(i in r)||!$r(a[i],r[i]))return!1;return Object.keys(r).length===o}}return a!==a&&r!==r}function s5(a){const r=sv();return[a[0],x.useCallback(i=>{if(r())return a[1](i)},[r,a[1]])]}var Se="top",Ke="bottom",$e="right",Oe="left",Sf="auto",li=[Se,Ke,$e,Oe],Bl="start",Ir="end",f5="clippingParents",Uv="viewport",Gr="popper",d5="reference",c0=li.reduce(function(a,r){return a.concat([r+"-"+Bl,r+"-"+Ir])},[]),kv=[].concat(li,[Sf]).reduce(function(a,r){return a.concat([r,r+"-"+Bl,r+"-"+Ir])},[]),p5="beforeRead",h5="read",m5="afterRead",v5="beforeMain",b5="main",g5="afterMain",y5="beforeWrite",x5="write",S5="afterWrite",O5=[p5,h5,m5,v5,b5,g5,y5,x5,S5];function fn(a){return a.split("-")[0]}function Ue(a){if(a==null)return window;if(a.toString()!=="[object Window]"){var r=a.ownerDocument;return r&&r.defaultView||window}return a}function Va(a){var r=Ue(a).Element;return a instanceof r||a instanceof Element}function dn(a){var r=Ue(a).HTMLElement;return a instanceof r||a instanceof HTMLElement}function Of(a){if(typeof ShadowRoot>"u")return!1;var r=Ue(a).ShadowRoot;return a instanceof r||a instanceof ShadowRoot}var Xa=Math.max,Ko=Math.min,Hl=Math.round;function Ws(){var a=navigator.userAgentData;return a!=null&&a.brands&&Array.isArray(a.brands)?a.brands.map(function(r){return r.brand+"/"+r.version}).join(" "):navigator.userAgent}function Bv(){return!/^((?!chrome|android).)*safari/i.test(Ws())}function ql(a,r,i){r===void 0&&(r=!1),i===void 0&&(i=!1);var o=a.getBoundingClientRect(),s=1,f=1;r&&dn(a)&&(s=a.offsetWidth>0&&Hl(o.width)/a.offsetWidth||1,f=a.offsetHeight>0&&Hl(o.height)/a.offsetHeight||1);var p=Va(a)?Ue(a):window,m=p.visualViewport,v=!Bv()&&i,h=(o.left+(v&&m?m.offsetLeft:0))/s,g=(o.top+(v&&m?m.offsetTop:0))/f,y=o.width/s,R=o.height/f;return{width:y,height:R,top:g,right:h+y,bottom:g+R,left:h,x:h,y:g}}function Ef(a){var r=ql(a),i=a.offsetWidth,o=a.offsetHeight;return Math.abs(r.width-i)<=1&&(i=r.width),Math.abs(r.height-o)<=1&&(o=r.height),{x:a.offsetLeft,y:a.offsetTop,width:i,height:o}}function Hv(a,r){var i=r.getRootNode&&r.getRootNode();if(a.contains(r))return!0;if(i&&Of(i)){var o=r;do{if(o&&a.isSameNode(o))return!0;o=o.parentNode||o.host}while(o)}return!1}function ga(a){return a?(a.nodeName||"").toLowerCase():null}function qn(a){return Ue(a).getComputedStyle(a)}function E5(a){return["table","td","th"].indexOf(ga(a))>=0}function ya(a){return((Va(a)?a.ownerDocument:a.document)||window.document).documentElement}function ru(a){return ga(a)==="html"?a:a.assignedSlot||a.parentNode||(Of(a)?a.host:null)||ya(a)}function s0(a){return!dn(a)||qn(a).position==="fixed"?null:a.offsetParent}function T5(a){var r=/firefox/i.test(Ws()),i=/Trident/i.test(Ws());if(i&&dn(a)){var o=qn(a);if(o.position==="fixed")return null}var s=ru(a);for(Of(s)&&(s=s.host);dn(s)&&["html","body"].indexOf(ga(s))<0;){var f=qn(s);if(f.transform!=="none"||f.perspective!=="none"||f.contain==="paint"||["transform","perspective"].indexOf(f.willChange)!==-1||r&&f.willChange==="filter"||r&&f.filter&&f.filter!=="none")return s;s=s.parentNode}return null}function ri(a){for(var r=Ue(a),i=s0(a);i&&E5(i)&&qn(i).position==="static";)i=s0(i);return i&&(ga(i)==="html"||ga(i)==="body"&&qn(i).position==="static")?r:i||T5(a)||r}function Tf(a){return["top","bottom"].indexOf(a)>=0?"x":"y"}function Jr(a,r,i){return Xa(a,Ko(r,i))}function A5(a,r,i){var o=Jr(a,r,i);return o>i?i:o}function qv(){return{top:0,right:0,bottom:0,left:0}}function Lv(a){return Object.assign({},qv(),a)}function Yv(a,r){return r.reduce(function(i,o){return i[o]=a,i},{})}var w5=function(r,i){return r=typeof r=="function"?r(Object.assign({},i.rects,{placement:i.placement})):r,Lv(typeof r!="number"?r:Yv(r,li))};function R5(a){var r,i=a.state,o=a.name,s=a.options,f=i.elements.arrow,p=i.modifiersData.popperOffsets,m=fn(i.placement),v=Tf(m),h=[Oe,$e].indexOf(m)>=0,g=h?"height":"width";if(!(!f||!p)){var y=w5(s.padding,i),R=Ef(f),j=v==="y"?Se:Oe,S=v==="y"?Ke:$e,T=i.rects.reference[g]+i.rects.reference[v]-p[v]-i.rects.popper[g],A=p[v]-i.rects.reference[v],Q=ri(f),J=Q?v==="y"?Q.clientHeight||0:Q.clientWidth||0:0,q=T/2-A/2,G=y[j],K=J-R[g]-y[S],V=J/2-R[g]/2+q,X=Jr(G,V,K),W=v;i.modifiersData[o]=(r={},r[W]=X,r.centerOffset=X-V,r)}}function C5(a){var r=a.state,i=a.options,o=i.element,s=o===void 0?"[data-popper-arrow]":o;s!=null&&(typeof s=="string"&&(s=r.elements.popper.querySelector(s),!s)||Hv(r.elements.popper,s)&&(r.elements.arrow=s))}const D5={name:"arrow",enabled:!0,phase:"main",fn:R5,effect:C5,requires:["popperOffsets"],requiresIfExists:["preventOverflow"]};function Ll(a){return a.split("-")[1]}var N5={top:"auto",right:"auto",bottom:"auto",left:"auto"};function _5(a,r){var i=a.x,o=a.y,s=r.devicePixelRatio||1;return{x:Hl(i*s)/s||0,y:Hl(o*s)/s||0}}function f0(a){var r,i=a.popper,o=a.popperRect,s=a.placement,f=a.variation,p=a.offsets,m=a.position,v=a.gpuAcceleration,h=a.adaptive,g=a.roundOffsets,y=a.isFixed,R=p.x,j=R===void 0?0:R,S=p.y,T=S===void 0?0:S,A=typeof g=="function"?g({x:j,y:T}):{x:j,y:T};j=A.x,T=A.y;var Q=p.hasOwnProperty("x"),J=p.hasOwnProperty("y"),q=Oe,G=Se,K=window;if(h){var V=ri(i),X="clientHeight",W="clientWidth";if(V===Ue(i)&&(V=ya(i),qn(V).position!=="static"&&m==="absolute"&&(X="scrollHeight",W="scrollWidth")),V=V,s===Se||(s===Oe||s===$e)&&f===Ir){G=Ke;var tt=y&&V===K&&K.visualViewport?K.visualViewport.height:V[X];T-=tt-o.height,T*=v?1:-1}if(s===Oe||(s===Se||s===Ke)&&f===Ir){q=$e;var bt=y&&V===K&&K.visualViewport?K.visualViewport.width:V[W];j-=bt-o.width,j*=v?1:-1}}var rt=Object.assign({position:m},h&&N5),lt=g===!0?_5({x:j,y:T},Ue(i)):{x:j,y:T};if(j=lt.x,T=lt.y,v){var ot;return Object.assign({},rt,(ot={},ot[G]=J?"0":"",ot[q]=Q?"0":"",ot.transform=(K.devicePixelRatio||1)<=1?"translate("+j+"px, "+T+"px)":"translate3d("+j+"px, "+T+"px, 0)",ot))}return Object.assign({},rt,(r={},r[G]=J?T+"px":"",r[q]=Q?j+"px":"",r.transform="",r))}function M5(a){var r=a.state,i=a.options,o=i.gpuAcceleration,s=o===void 0?!0:o,f=i.adaptive,p=f===void 0?!0:f,m=i.roundOffsets,v=m===void 0?!0:m,h={placement:fn(r.placement),variation:Ll(r.placement),popper:r.elements.popper,popperRect:r.rects.popper,gpuAcceleration:s,isFixed:r.options.strategy==="fixed"};r.modifiersData.popperOffsets!=null&&(r.styles.popper=Object.assign({},r.styles.popper,f0(Object.assign({},h,{offsets:r.modifiersData.popperOffsets,position:r.options.strategy,adaptive:p,roundOffsets:v})))),r.modifiersData.arrow!=null&&(r.styles.arrow=Object.assign({},r.styles.arrow,f0(Object.assign({},h,{offsets:r.modifiersData.arrow,position:"absolute",adaptive:!1,roundOffsets:v})))),r.attributes.popper=Object.assign({},r.attributes.popper,{"data-popper-placement":r.placement})}const z5={name:"computeStyles",enabled:!0,phase:"beforeWrite",fn:M5,data:{}};var ko={passive:!0};function j5(a){var r=a.state,i=a.instance,o=a.options,s=o.scroll,f=s===void 0?!0:s,p=o.resize,m=p===void 0?!0:p,v=Ue(r.elements.popper),h=[].concat(r.scrollParents.reference,r.scrollParents.popper);return f&&h.forEach(function(g){g.addEventListener("scroll",i.update,ko)}),m&&v.addEventListener("resize",i.update,ko),function(){f&&h.forEach(function(g){g.removeEventListener("scroll",i.update,ko)}),m&&v.removeEventListener("resize",i.update,ko)}}const U5={name:"eventListeners",enabled:!0,phase:"write",fn:function(){},effect:j5,data:{}};var k5={left:"right",right:"left",bottom:"top",top:"bottom"};function Lo(a){return a.replace(/left|right|bottom|top/g,function(r){return k5[r]})}var B5={start:"end",end:"start"};function d0(a){return a.replace(/start|end/g,function(r){return B5[r]})}function Af(a){var r=Ue(a),i=r.pageXOffset,o=r.pageYOffset;return{scrollLeft:i,scrollTop:o}}function wf(a){return ql(ya(a)).left+Af(a).scrollLeft}function H5(a,r){var i=Ue(a),o=ya(a),s=i.visualViewport,f=o.clientWidth,p=o.clientHeight,m=0,v=0;if(s){f=s.width,p=s.height;var h=Bv();(h||!h&&r==="fixed")&&(m=s.offsetLeft,v=s.offsetTop)}return{width:f,height:p,x:m+wf(a),y:v}}function q5(a){var r,i=ya(a),o=Af(a),s=(r=a.ownerDocument)==null?void 0:r.body,f=Xa(i.scrollWidth,i.clientWidth,s?s.scrollWidth:0,s?s.clientWidth:0),p=Xa(i.scrollHeight,i.clientHeight,s?s.scrollHeight:0,s?s.clientHeight:0),m=-o.scrollLeft+wf(a),v=-o.scrollTop;return qn(s||i).direction==="rtl"&&(m+=Xa(i.clientWidth,s?s.clientWidth:0)-f),{width:f,height:p,x:m,y:v}}function Rf(a){var r=qn(a),i=r.overflow,o=r.overflowX,s=r.overflowY;return/auto|scroll|overlay|hidden/.test(i+s+o)}function Xv(a){return["html","body","#document"].indexOf(ga(a))>=0?a.ownerDocument.body:dn(a)&&Rf(a)?a:Xv(ru(a))}function Fr(a,r){var i;r===void 0&&(r=[]);var o=Xv(a),s=o===((i=a.ownerDocument)==null?void 0:i.body),f=Ue(o),p=s?[f].concat(f.visualViewport||[],Rf(o)?o:[]):o,m=r.concat(p);return s?m:m.concat(Fr(ru(p)))}function Is(a){return Object.assign({},a,{left:a.x,top:a.y,right:a.x+a.width,bottom:a.y+a.height})}function L5(a,r){var i=ql(a,!1,r==="fixed");return i.top=i.top+a.clientTop,i.left=i.left+a.clientLeft,i.bottom=i.top+a.clientHeight,i.right=i.left+a.clientWidth,i.width=a.clientWidth,i.height=a.clientHeight,i.x=i.left,i.y=i.top,i}function p0(a,r,i){return r===Uv?Is(H5(a,i)):Va(r)?L5(r,i):Is(q5(ya(a)))}function Y5(a){var r=Fr(ru(a)),i=["absolute","fixed"].indexOf(qn(a).position)>=0,o=i&&dn(a)?ri(a):a;return Va(o)?r.filter(function(s){return Va(s)&&Hv(s,o)&&ga(s)!=="body"}):[]}function X5(a,r,i,o){var s=r==="clippingParents"?Y5(a):[].concat(r),f=[].concat(s,[i]),p=f[0],m=f.reduce(function(v,h){var g=p0(a,h,o);return v.top=Xa(g.top,v.top),v.right=Ko(g.right,v.right),v.bottom=Ko(g.bottom,v.bottom),v.left=Xa(g.left,v.left),v},p0(a,p,o));return m.width=m.right-m.left,m.height=m.bottom-m.top,m.x=m.left,m.y=m.top,m}function Gv(a){var r=a.reference,i=a.element,o=a.placement,s=o?fn(o):null,f=o?Ll(o):null,p=r.x+r.width/2-i.width/2,m=r.y+r.height/2-i.height/2,v;switch(s){case Se:v={x:p,y:r.y-i.height};break;case Ke:v={x:p,y:r.y+r.height};break;case $e:v={x:r.x+r.width,y:m};break;case Oe:v={x:r.x-i.width,y:m};break;default:v={x:r.x,y:r.y}}var h=s?Tf(s):null;if(h!=null){var g=h==="y"?"height":"width";switch(f){case Bl:v[h]=v[h]-(r[g]/2-i[g]/2);break;case Ir:v[h]=v[h]+(r[g]/2-i[g]/2);break}}return v}function ti(a,r){r===void 0&&(r={});var i=r,o=i.placement,s=o===void 0?a.placement:o,f=i.strategy,p=f===void 0?a.strategy:f,m=i.boundary,v=m===void 0?f5:m,h=i.rootBoundary,g=h===void 0?Uv:h,y=i.elementContext,R=y===void 0?Gr:y,j=i.altBoundary,S=j===void 0?!1:j,T=i.padding,A=T===void 0?0:T,Q=Lv(typeof A!="number"?A:Yv(A,li)),J=R===Gr?d5:Gr,q=a.rects.popper,G=a.elements[S?J:R],K=X5(Va(G)?G:G.contextElement||ya(a.elements.popper),v,g,p),V=ql(a.elements.reference),X=Gv({reference:V,element:q,placement:s}),W=Is(Object.assign({},q,X)),tt=R===Gr?W:V,bt={top:K.top-tt.top+Q.top,bottom:tt.bottom-K.bottom+Q.bottom,left:K.left-tt.left+Q.left,right:tt.right-K.right+Q.right},rt=a.modifiersData.offset;if(R===Gr&&rt){var lt=rt[s];Object.keys(bt).forEach(function(ot){var gt=[$e,Ke].indexOf(ot)>=0?1:-1,wt=[Se,Ke].indexOf(ot)>=0?"y":"x";bt[ot]+=lt[wt]*gt})}return bt}function G5(a,r){r===void 0&&(r={});var i=r,o=i.placement,s=i.boundary,f=i.rootBoundary,p=i.padding,m=i.flipVariations,v=i.allowedAutoPlacements,h=v===void 0?kv:v,g=Ll(o),y=g?m?c0:c0.filter(function(S){return Ll(S)===g}):li,R=y.filter(function(S){return h.indexOf(S)>=0});R.length===0&&(R=y);var j=R.reduce(function(S,T){return S[T]=ti(a,{placement:T,boundary:s,rootBoundary:f,padding:p})[fn(T)],S},{});return Object.keys(j).sort(function(S,T){return j[S]-j[T]})}function Q5(a){if(fn(a)===Sf)return[];var r=Lo(a);return[d0(a),r,d0(r)]}function V5(a){var r=a.state,i=a.options,o=a.name;if(!r.modifiersData[o]._skip){for(var s=i.mainAxis,f=s===void 0?!0:s,p=i.altAxis,m=p===void 0?!0:p,v=i.fallbackPlacements,h=i.padding,g=i.boundary,y=i.rootBoundary,R=i.altBoundary,j=i.flipVariations,S=j===void 0?!0:j,T=i.allowedAutoPlacements,A=r.options.placement,Q=fn(A),J=Q===A,q=v||(J||!S?[Lo(A)]:Q5(A)),G=[A].concat(q).reduce(function(F,et){return F.concat(fn(et)===Sf?G5(r,{placement:et,boundary:g,rootBoundary:y,padding:h,flipVariations:S,allowedAutoPlacements:T}):et)},[]),K=r.rects.reference,V=r.rects.popper,X=new Map,W=!0,tt=G[0],bt=0;bt<G.length;bt++){var rt=G[bt],lt=fn(rt),ot=Ll(rt)===Bl,gt=[Se,Ke].indexOf(lt)>=0,wt=gt?"width":"height",D=ti(r,{placement:rt,boundary:g,rootBoundary:y,altBoundary:R,padding:h}),Z=gt?ot?$e:Oe:ot?Ke:Se;K[wt]>V[wt]&&(Z=Lo(Z));var P=Lo(Z),dt=[];if(f&&dt.push(D[lt]<=0),m&&dt.push(D[Z]<=0,D[P]<=0),dt.every(function(F){return F})){tt=rt,W=!1;break}X.set(rt,dt)}if(W)for(var st=S?3:1,E=function(et){var pt=G.find(function(xt){var Ht=X.get(xt);if(Ht)return Ht.slice(0,et).every(function(Nt){return Nt})});if(pt)return tt=pt,"break"},B=st;B>0;B--){var $=E(B);if($==="break")break}r.placement!==tt&&(r.modifiersData[o]._skip=!0,r.placement=tt,r.reset=!0)}}const Z5={name:"flip",enabled:!0,phase:"main",fn:V5,requiresIfExists:["offset"],data:{_skip:!1}};function h0(a,r,i){return i===void 0&&(i={x:0,y:0}),{top:a.top-r.height-i.y,right:a.right-r.width+i.x,bottom:a.bottom-r.height+i.y,left:a.left-r.width-i.x}}function m0(a){return[Se,$e,Ke,Oe].some(function(r){return a[r]>=0})}function K5(a){var r=a.state,i=a.name,o=r.rects.reference,s=r.rects.popper,f=r.modifiersData.preventOverflow,p=ti(r,{elementContext:"reference"}),m=ti(r,{altBoundary:!0}),v=h0(p,o),h=h0(m,s,f),g=m0(v),y=m0(h);r.modifiersData[i]={referenceClippingOffsets:v,popperEscapeOffsets:h,isReferenceHidden:g,hasPopperEscaped:y},r.attributes.popper=Object.assign({},r.attributes.popper,{"data-popper-reference-hidden":g,"data-popper-escaped":y})}const $5={name:"hide",enabled:!0,phase:"main",requiresIfExists:["preventOverflow"],fn:K5};function J5(a,r,i){var o=fn(a),s=[Oe,Se].indexOf(o)>=0?-1:1,f=typeof i=="function"?i(Object.assign({},r,{placement:a})):i,p=f[0],m=f[1];return p=p||0,m=(m||0)*s,[Oe,$e].indexOf(o)>=0?{x:m,y:p}:{x:p,y:m}}function F5(a){var r=a.state,i=a.options,o=a.name,s=i.offset,f=s===void 0?[0,0]:s,p=kv.reduce(function(g,y){return g[y]=J5(y,r.rects,f),g},{}),m=p[r.placement],v=m.x,h=m.y;r.modifiersData.popperOffsets!=null&&(r.modifiersData.popperOffsets.x+=v,r.modifiersData.popperOffsets.y+=h),r.modifiersData[o]=p}const P5={name:"offset",enabled:!0,phase:"main",requires:["popperOffsets"],fn:F5};function W5(a){var r=a.state,i=a.name;r.modifiersData[i]=Gv({reference:r.rects.reference,element:r.rects.popper,placement:r.placement})}const I5={name:"popperOffsets",enabled:!0,phase:"read",fn:W5,data:{}};function t2(a){return a==="x"?"y":"x"}function e2(a){var r=a.state,i=a.options,o=a.name,s=i.mainAxis,f=s===void 0?!0:s,p=i.altAxis,m=p===void 0?!1:p,v=i.boundary,h=i.rootBoundary,g=i.altBoundary,y=i.padding,R=i.tether,j=R===void 0?!0:R,S=i.tetherOffset,T=S===void 0?0:S,A=ti(r,{boundary:v,rootBoundary:h,padding:y,altBoundary:g}),Q=fn(r.placement),J=Ll(r.placement),q=!J,G=Tf(Q),K=t2(G),V=r.modifiersData.popperOffsets,X=r.rects.reference,W=r.rects.popper,tt=typeof T=="function"?T(Object.assign({},r.rects,{placement:r.placement})):T,bt=typeof tt=="number"?{mainAxis:tt,altAxis:tt}:Object.assign({mainAxis:0,altAxis:0},tt),rt=r.modifiersData.offset?r.modifiersData.offset[r.placement]:null,lt={x:0,y:0};if(V){if(f){var ot,gt=G==="y"?Se:Oe,wt=G==="y"?Ke:$e,D=G==="y"?"height":"width",Z=V[G],P=Z+A[gt],dt=Z-A[wt],st=j?-W[D]/2:0,E=J===Bl?X[D]:W[D],B=J===Bl?-W[D]:-X[D],$=r.elements.arrow,F=j&&$?Ef($):{width:0,height:0},et=r.modifiersData["arrow#persistent"]?r.modifiersData["arrow#persistent"].padding:qv(),pt=et[gt],xt=et[wt],Ht=Jr(0,X[D],F[D]),Nt=q?X[D]/2-st-Ht-pt-bt.mainAxis:E-Ht-pt-bt.mainAxis,Je=q?-X[D]/2+st+Ht+xt+bt.mainAxis:B+Ht+xt+bt.mainAxis,ln=r.elements.arrow&&ri(r.elements.arrow),Yn=ln?G==="y"?ln.clientTop||0:ln.clientLeft||0:0,pn=(ot=rt?.[G])!=null?ot:0,pe=Z+Nt-pn-Yn,kt=Z+Je-pn,hn=Jr(j?Ko(P,pe):P,Z,j?Xa(dt,kt):dt);V[G]=hn,lt[G]=hn-Z}if(m){var Xn,di=G==="x"?Se:Oe,Vl=G==="x"?Ke:$e,Fe=V[K],Gn=K==="y"?"height":"width",pi=Fe+A[di],hi=Fe-A[Vl],ae=[Se,Oe].indexOf(Q)!==-1,mi=(Xn=rt?.[K])!=null?Xn:0,Zl=ae?pi:Fe-X[Gn]-W[Gn]-mi+bt.altAxis,Kl=ae?Fe+X[Gn]+W[Gn]-mi-bt.altAxis:hi,xa=j&&ae?A5(Zl,Fe,Kl):Jr(j?Zl:pi,Fe,j?Kl:hi);V[K]=xa,lt[K]=xa-Fe}r.modifiersData[o]=lt}}const n2={name:"preventOverflow",enabled:!0,phase:"main",fn:e2,requiresIfExists:["offset"]};function a2(a){return{scrollLeft:a.scrollLeft,scrollTop:a.scrollTop}}function l2(a){return a===Ue(a)||!dn(a)?Af(a):a2(a)}function r2(a){var r=a.getBoundingClientRect(),i=Hl(r.width)/a.offsetWidth||1,o=Hl(r.height)/a.offsetHeight||1;return i!==1||o!==1}function i2(a,r,i){i===void 0&&(i=!1);var o=dn(r),s=dn(r)&&r2(r),f=ya(r),p=ql(a,s,i),m={scrollLeft:0,scrollTop:0},v={x:0,y:0};return(o||!o&&!i)&&((ga(r)!=="body"||Rf(f))&&(m=l2(r)),dn(r)?(v=ql(r,!0),v.x+=r.clientLeft,v.y+=r.clientTop):f&&(v.x=wf(f))),{x:p.left+m.scrollLeft-v.x,y:p.top+m.scrollTop-v.y,width:p.width,height:p.height}}function o2(a){var r=new Map,i=new Set,o=[];a.forEach(function(f){r.set(f.name,f)});function s(f){i.add(f.name);var p=[].concat(f.requires||[],f.requiresIfExists||[]);p.forEach(function(m){if(!i.has(m)){var v=r.get(m);v&&s(v)}}),o.push(f)}return a.forEach(function(f){i.has(f.name)||s(f)}),o}function u2(a){var r=o2(a);return O5.reduce(function(i,o){return i.concat(r.filter(function(s){return s.phase===o}))},[])}function c2(a){var r;return function(){return r||(r=new Promise(function(i){Promise.resolve().then(function(){r=void 0,i(a())})})),r}}function s2(a){var r=a.reduce(function(i,o){var s=i[o.name];return i[o.name]=s?Object.assign({},s,o,{options:Object.assign({},s.options,o.options),data:Object.assign({},s.data,o.data)}):o,i},{});return Object.keys(r).map(function(i){return r[i]})}var v0={placement:"bottom",modifiers:[],strategy:"absolute"};function b0(){for(var a=arguments.length,r=new Array(a),i=0;i<a;i++)r[i]=arguments[i];return!r.some(function(o){return!(o&&typeof o.getBoundingClientRect=="function")})}function f2(a){a===void 0&&(a={});var r=a,i=r.defaultModifiers,o=i===void 0?[]:i,s=r.defaultOptions,f=s===void 0?v0:s;return function(m,v,h){h===void 0&&(h=f);var g={placement:"bottom",orderedModifiers:[],options:Object.assign({},v0,f),modifiersData:{},elements:{reference:m,popper:v},attributes:{},styles:{}},y=[],R=!1,j={state:g,setOptions:function(Q){var J=typeof Q=="function"?Q(g.options):Q;T(),g.options=Object.assign({},f,g.options,J),g.scrollParents={reference:Va(m)?Fr(m):m.contextElement?Fr(m.contextElement):[],popper:Fr(v)};var q=u2(s2([].concat(o,g.options.modifiers)));return g.orderedModifiers=q.filter(function(G){return G.enabled}),S(),j.update()},forceUpdate:function(){if(!R){var Q=g.elements,J=Q.reference,q=Q.popper;if(b0(J,q)){g.rects={reference:i2(J,ri(q),g.options.strategy==="fixed"),popper:Ef(q)},g.reset=!1,g.placement=g.options.placement,g.orderedModifiers.forEach(function(bt){return g.modifiersData[bt.name]=Object.assign({},bt.data)});for(var G=0;G<g.orderedModifiers.length;G++){if(g.reset===!0){g.reset=!1,G=-1;continue}var K=g.orderedModifiers[G],V=K.fn,X=K.options,W=X===void 0?{}:X,tt=K.name;typeof V=="function"&&(g=V({state:g,options:W,name:tt,instance:j})||g)}}}},update:c2(function(){return new Promise(function(A){j.forceUpdate(),A(g)})}),destroy:function(){T(),R=!0}};if(!b0(m,v))return j;j.setOptions(h).then(function(A){!R&&h.onFirstUpdate&&h.onFirstUpdate(A)});function S(){g.orderedModifiers.forEach(function(A){var Q=A.name,J=A.options,q=J===void 0?{}:J,G=A.effect;if(typeof G=="function"){var K=G({state:g,name:Q,instance:j,options:q}),V=function(){};y.push(K||V)}})}function T(){y.forEach(function(A){return A()}),y=[]}return j}}const d2=f2({defaultModifiers:[$5,I5,z5,U5,P5,Z5,n2,D5]}),p2=["enabled","placement","strategy","modifiers"];function h2(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)>=0)continue;i[o]=a[o]}return i}const m2={name:"applyStyles",enabled:!1,phase:"afterWrite",fn:()=>{}},v2={name:"ariaDescribedBy",enabled:!0,phase:"afterWrite",effect:({state:a})=>()=>{const{reference:r,popper:i}=a.elements;if("removeAttribute"in r){const o=(r.getAttribute("aria-describedby")||"").split(",").filter(s=>s.trim()!==i.id);o.length?r.setAttribute("aria-describedby",o.join(",")):r.removeAttribute("aria-describedby")}},fn:({state:a})=>{var r;const{popper:i,reference:o}=a.elements,s=(r=i.getAttribute("role"))==null?void 0:r.toLowerCase();if(i.id&&s==="tooltip"&&"setAttribute"in o){const f=o.getAttribute("aria-describedby");if(f&&f.split(",").indexOf(i.id)!==-1)return;o.setAttribute("aria-describedby",f?`${f},${i.id}`:i.id)}}},b2=[];function g2(a,r,i={}){let{enabled:o=!0,placement:s="bottom",strategy:f="absolute",modifiers:p=b2}=i,m=h2(i,p2);const v=x.useRef(p),h=x.useRef(),g=x.useCallback(()=>{var A;(A=h.current)==null||A.update()},[]),y=x.useCallback(()=>{var A;(A=h.current)==null||A.forceUpdate()},[]),[R,j]=s5(x.useState({placement:s,update:g,forceUpdate:y,attributes:{},styles:{popper:{},arrow:{}}})),S=x.useMemo(()=>({name:"updateStateModifier",enabled:!0,phase:"write",requires:["computeStyles"],fn:({state:A})=>{const Q={},J={};Object.keys(A.elements).forEach(q=>{Q[q]=A.styles[q],J[q]=A.attributes[q]}),j({state:A,styles:Q,attributes:J,update:g,forceUpdate:y,placement:A.placement})}}),[g,y,j]),T=x.useMemo(()=>($r(v.current,p)||(v.current=p),v.current),[p]);return x.useEffect(()=>{!h.current||!o||h.current.setOptions({placement:s,strategy:f,modifiers:[...T,S,m2]})},[f,s,S,o,T]),x.useEffect(()=>{if(!(!o||a==null||r==null))return h.current=d2(a,r,Object.assign({},m,{placement:s,strategy:f,modifiers:[...T,v2,S]})),()=>{h.current!=null&&(h.current.destroy(),h.current=void 0,j(A=>Object.assign({},A,{attributes:{},styles:{popper:{}}})))}},[o,a,r]),R}const g0=()=>{};function y2(a){return a.button===0}function x2(a){return!!(a.metaKey||a.altKey||a.ctrlKey||a.shiftKey)}const Ls=a=>a&&("current"in a?a.current:a),y0={click:"mousedown",mouseup:"mousedown",pointerup:"pointerdown"};function S2(a,r=g0,{disabled:i,clickTrigger:o="click"}={}){const s=x.useRef(!1),f=x.useRef(!1),p=x.useCallback(h=>{const g=Ls(a);j1(!!g,"ClickOutside captured a close event but does not have a ref to compare it to. useClickOutside(), should be passed a ref that resolves to a DOM node"),s.current=!g||x2(h)||!y2(h)||!!Zo(g,h.target)||f.current,f.current=!1},[a]),m=se(h=>{const g=Ls(a);g&&Zo(g,h.target)?f.current=!0:f.current=!1}),v=se(h=>{s.current||r(h)});x.useEffect(()=>{var h,g;if(i||a==null)return;const y=tu(Ls(a)),R=y.defaultView||window;let j=(h=R.event)!=null?h:(g=R.parent)==null?void 0:g.event,S=null;y0[o]&&(S=ba(y,y0[o],m,!0));const T=ba(y,o,p,!0),A=ba(y,o,J=>{if(J===j){j=void 0;return}v(J)});let Q=[];return"ontouchstart"in y.documentElement&&(Q=[].slice.call(y.body.children).map(J=>ba(J,"mousemove",g0))),()=>{S?.(),T(),A(),Q.forEach(J=>J())}},[a,i,o,p,m,v])}function O2(a){const r={};return Array.isArray(a)?(a?.forEach(i=>{r[i.name]=i}),r):a||r}function E2(a={}){return Array.isArray(a)?a:Object.keys(a).map(r=>(a[r].name=r,a[r]))}function T2({enabled:a,enableEvents:r,placement:i,flip:o,offset:s,fixed:f,containerPadding:p,arrowElement:m,popperConfig:v={}}){var h,g,y,R,j;const S=O2(v.modifiers);return Object.assign({},v,{placement:i,enabled:a,strategy:f?"fixed":v.strategy,modifiers:E2(Object.assign({},S,{eventListeners:{enabled:r,options:(h=S.eventListeners)==null?void 0:h.options},preventOverflow:Object.assign({},S.preventOverflow,{options:p?Object.assign({padding:p},(g=S.preventOverflow)==null?void 0:g.options):(y=S.preventOverflow)==null?void 0:y.options}),offset:{options:Object.assign({offset:s},(R=S.offset)==null?void 0:R.options)},arrow:Object.assign({},S.arrow,{enabled:!!m,options:Object.assign({},(j=S.arrow)==null?void 0:j.options,{element:m})}),flip:Object.assign({enabled:!!o},S.flip)}))})}const A2=["children","usePopper"];function w2(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)>=0)continue;i[o]=a[o]}return i}const R2=()=>{};function Qv(a={}){const r=x.useContext(lu),[i,o]=tx(),s=x.useRef(!1),{flip:f,offset:p,rootCloseEvent:m,fixed:v=!1,placement:h,popperConfig:g={},enableEventListeners:y=!0,usePopper:R=!!r}=a,j=r?.show==null?!!a.show:r.show;j&&!s.current&&(s.current=!0);const S=V=>{r?.toggle(!1,V)},{placement:T,setMenu:A,menuElement:Q,toggleElement:J}=r||{},q=g2(J,Q,T2({placement:h||T||"bottom-start",enabled:R,enableEvents:y??j,offset:p,flip:f,fixed:v,arrowElement:i,popperConfig:g})),G=Object.assign({ref:A||R2,"aria-labelledby":J?.id},q.attributes.popper,{style:q.styles.popper}),K={show:j,placement:T,hasShown:s.current,toggle:r?.toggle,popper:R?q:null,arrowProps:R?Object.assign({ref:o},q.attributes.arrow,{style:q.styles.arrow}):{}};return S2(Q,S,{clickTrigger:m,disabled:!j}),[G,K]}function Vv(a){let{children:r,usePopper:i=!0}=a,o=w2(a,A2);const[s,f]=Qv(Object.assign({},o,{usePopper:i}));return z.jsx(z.Fragment,{children:r(s,f)})}Vv.displayName="DropdownMenu";const Zv={prefix:String(Math.round(Math.random()*1e10)),current:0},Kv=Gt.createContext(Zv),C2=Gt.createContext(!1);let Ys=new WeakMap;function D2(a=!1){let r=x.useContext(Kv),i=x.useRef(null);if(i.current===null&&!a){var o,s;let f=(s=Gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED)===null||s===void 0||(o=s.ReactCurrentOwner)===null||o===void 0?void 0:o.current;if(f){let p=Ys.get(f);p==null?Ys.set(f,{id:r.current,state:f.memoizedState}):f.memoizedState!==p.state&&(r.current=p.id,Ys.delete(f))}i.current=++r.current}return i.current}function N2(a){let r=x.useContext(Kv),i=D2(!!a),o=`react-aria${r.prefix}`;return a||`${o}-${i}`}function _2(a){let r=Gt.useId(),[i]=x.useState(k2()),o=i?"react-aria":`react-aria${Zv.prefix}`;return a||`${o}-${r}`}const M2=typeof Gt.useId=="function"?_2:N2;function z2(){return!1}function j2(){return!0}function U2(a){return()=>{}}function k2(){return typeof Gt.useSyncExternalStore=="function"?Gt.useSyncExternalStore(U2,z2,j2):x.useContext(C2)}const $v=a=>{var r;return((r=a.getAttribute("role"))==null?void 0:r.toLowerCase())==="menu"},x0=()=>{};function Jv(){const a=M2(),{show:r=!1,toggle:i=x0,setToggle:o,menuElement:s}=x.useContext(lu)||{},f=x.useCallback(m=>{i(!r,m)},[r,i]),p={id:a,ref:o||x0,onClick:f,"aria-expanded":!!r};return s&&$v(s)&&(p["aria-haspopup"]=!0),[p,{show:r,toggle:i}]}function Fv({children:a}){const[r,i]=Jv();return z.jsx(z.Fragment,{children:a(r,i)})}Fv.displayName="DropdownToggle";const B2=["eventKey","disabled","onClick","active","as"];function H2(a,r){if(a==null)return{};var i={};for(var o in a)if({}.hasOwnProperty.call(a,o)){if(r.indexOf(o)>=0)continue;i[o]=a[o]}return i}function Pv({key:a,href:r,active:i,disabled:o,onClick:s}){const f=x.useContext(Qa),p=x.useContext(Io),{activeKey:m}=p||{},v=Pr(a,r),h=i==null&&a!=null?Pr(m)===v:i;return[{onClick:se(y=>{o||(s?.(y),f&&!y.isPropagationStopped()&&f(v,y))}),"aria-disabled":o||void 0,"aria-selected":h,[Xl("dropdown-item")]:""},{isActive:h}]}const Wv=x.forwardRef((a,r)=>{let{eventKey:i,disabled:o,onClick:s,active:f,as:p=uf}=a,m=H2(a,B2);const[v]=Pv({key:i,href:m.href,disabled:o,onClick:s,active:f});return z.jsx(p,Object.assign({},m,{ref:r},v))});Wv.displayName="DropdownItem";function S0(){const a=lv(),r=x.useRef(null),i=x.useCallback(o=>{r.current=o,a()},[a]);return[r,i]}function ii({defaultShow:a,show:r,onSelect:i,onToggle:o,itemSelector:s=`* [${Xl("dropdown-item")}]`,focusFirstItemOnShow:f,placement:p="bottom-start",children:m}){const v=au(),[h,g]=c5(r,a,o),[y,R]=S0(),j=y.current,[S,T]=S0(),A=S.current,Q=fv(h),J=x.useRef(null),q=x.useRef(!1),G=x.useContext(Qa),K=x.useCallback((rt,lt,ot=lt?.type)=>{g(rt,{originalEvent:lt,source:ot})},[g]),V=se((rt,lt)=>{i?.(rt,lt),K(!1,lt,"select"),lt.isPropagationStopped()||G?.(rt,lt)}),X=x.useMemo(()=>({toggle:K,placement:p,show:h,menuElement:j,toggleElement:A,setMenu:R,setToggle:T}),[K,p,h,j,A,R,T]);j&&Q&&!h&&(q.current=j.contains(j.ownerDocument.activeElement));const W=se(()=>{A&&A.focus&&A.focus()}),tt=se(()=>{const rt=J.current;let lt=f;if(lt==null&&(lt=y.current&&$v(y.current)?"keyboard":!1),lt===!1||lt==="keyboard"&&!/^key.+$/.test(rt))return;const ot=jn(y.current,s)[0];ot&&ot.focus&&ot.focus()});x.useEffect(()=>{h?tt():q.current&&(q.current=!1,W())},[h,q,W,tt]),x.useEffect(()=>{J.current=null});const bt=(rt,lt)=>{if(!y.current)return null;const ot=jn(y.current,s);let gt=ot.indexOf(rt)+lt;return gt=Math.max(0,Math.min(gt,ot.length)),ot[gt]};return ex(x.useCallback(()=>v.document,[v]),"keydown",rt=>{var lt,ot;const{key:gt}=rt,wt=rt.target,D=(lt=y.current)==null?void 0:lt.contains(wt),Z=(ot=S.current)==null?void 0:ot.contains(wt);if(/input|textarea/i.test(wt.tagName)&&(gt===" "||gt!=="Escape"&&D||gt==="Escape"&&wt.type==="search")||!D&&!Z||gt==="Tab"&&(!y.current||!h))return;J.current=rt.type;const dt={originalEvent:rt,source:rt.type};switch(gt){case"ArrowUp":{const st=bt(wt,-1);st&&st.focus&&st.focus(),rt.preventDefault();return}case"ArrowDown":if(rt.preventDefault(),!h)g(!0,dt);else{const st=bt(wt,1);st&&st.focus&&st.focus()}return;case"Tab":mv(wt.ownerDocument,"keyup",st=>{var E;(st.key==="Tab"&&!st.target||!((E=y.current)!=null&&E.contains(st.target)))&&g(!1,dt)},{once:!0});break;case"Escape":gt==="Escape"&&(rt.preventDefault(),rt.stopPropagation()),g(!1,dt);break}}),z.jsx(Qa.Provider,{value:V,children:z.jsx(lu.Provider,{value:X,children:m})})}ii.displayName="Dropdown";ii.Menu=Vv;ii.Toggle=Fv;ii.Item=Wv;const Cf=x.createContext({});Cf.displayName="DropdownContext";const Iv=x.forwardRef(({className:a,bsPrefix:r,as:i="hr",role:o="separator",...s},f)=>(r=ht(r,"dropdown-divider"),z.jsx(i,{ref:f,className:ct(a,r),role:o,...s})));Iv.displayName="DropdownDivider";const tb=x.forwardRef(({className:a,bsPrefix:r,as:i="div",role:o="heading",...s},f)=>(r=ht(r,"dropdown-header"),z.jsx(i,{ref:f,className:ct(a,r),role:o,...s})));tb.displayName="DropdownHeader";const eb=x.forwardRef(({bsPrefix:a,className:r,eventKey:i,disabled:o=!1,onClick:s,active:f,as:p=hf,...m},v)=>{const h=ht(a,"dropdown-item"),[g,y]=Pv({key:i,href:m.href,disabled:o,onClick:s,active:f});return z.jsx(p,{...m,...g,ref:v,className:ct(r,h,y.isActive&&"active",o&&"disabled")})});eb.displayName="DropdownItem";const nb=x.forwardRef(({className:a,bsPrefix:r,as:i="span",...o},s)=>(r=ht(r,"dropdown-item-text"),z.jsx(i,{ref:s,className:ct(a,r),...o})));nb.displayName="DropdownItemText";const Df=x.createContext(null);Df.displayName="InputGroupContext";function ab(a,r){return a}function lb(a,r,i){const o=i?"top-end":"top-start",s=i?"top-start":"top-end",f=i?"bottom-end":"bottom-start",p=i?"bottom-start":"bottom-end",m=i?"right-start":"left-start",v=i?"right-end":"left-end",h=i?"left-start":"right-start",g=i?"left-end":"right-end";let y=a?p:f;return r==="up"?y=a?s:o:r==="end"?y=a?g:h:r==="start"?y=a?v:m:r==="down-centered"?y="bottom":r==="up-centered"&&(y="top"),y}const rb=x.forwardRef(({bsPrefix:a,className:r,align:i,rootCloseEvent:o,flip:s=!0,show:f,renderOnMount:p,as:m="div",popperConfig:v,variant:h,...g},y)=>{let R=!1;const j=x.useContext(Ka),S=ht(a,"dropdown-menu"),{align:T,drop:A,isRTL:Q}=x.useContext(Cf);i=i||T;const J=x.useContext(Df),q=[];if(i)if(typeof i=="object"){const rt=Object.keys(i);if(rt.length){const lt=rt[0],ot=i[lt];R=ot==="start",q.push(`${S}-${lt}-${ot}`)}}else i==="end"&&(R=!0);const G=lb(R,A,Q),[K,{hasShown:V,popper:X,show:W,toggle:tt}]=Qv({flip:s,rootCloseEvent:o,show:f,usePopper:!j&&q.length===0,offset:[0,2],popperConfig:v,placement:G});if(K.ref=bf(ab(y),K.ref),xv(()=>{W&&X?.update()},[W]),!V&&!p&&!J)return null;typeof m!="string"&&(K.show=W,K.close=()=>tt?.(!1),K.align=i);let bt=g.style;return X!=null&&X.placement&&(bt={...g.style,...K.style},g["x-placement"]=X.placement),z.jsx(m,{...g,...K,style:bt,...(q.length||j)&&{"data-bs-popper":"static"},className:ct(r,S,W&&"show",R&&`${S}-end`,h&&`${S}-${h}`,...q)})});rb.displayName="DropdownMenu";const ib=x.forwardRef(({bsPrefix:a,split:r,className:i,childBsPrefix:o,as:s=Fo,...f},p)=>{const m=ht(a,"dropdown-toggle"),v=x.useContext(lu);o!==void 0&&(f.bsPrefix=o);const[h]=Jv();return h.ref=bf(h.ref,ab(p)),z.jsx(s,{className:ct(i,m,r&&`${m}-split`,v?.show&&"show"),...h,...f})});ib.displayName="DropdownToggle";const ob=x.forwardRef((a,r)=>{const{bsPrefix:i,drop:o="down",show:s,className:f,align:p="start",onSelect:m,onToggle:v,focusFirstItemOnShow:h,as:g="div",navbar:y,autoClose:R=!0,...j}=df(a,{show:"onToggle"}),S=x.useContext(Df),T=ht(i,"dropdown"),A=A1(),Q=X=>R===!1?X==="click":R==="inside"?X!=="rootClose":R==="outside"?X!=="select":!0,J=ai((X,W)=>{var tt;!((tt=W.originalEvent)==null||(tt=tt.target)==null)&&tt.classList.contains("dropdown-toggle")&&W.source==="mousedown"||(W.originalEvent.currentTarget===document&&(W.source!=="keydown"||W.originalEvent.key==="Escape")&&(W.source="rootClose"),Q(W.source)&&v?.(X,W))}),G=lb(p==="end",o,A),K=x.useMemo(()=>({align:p,drop:o,isRTL:A}),[p,o,A]),V={down:T,"down-centered":`${T}-center`,up:"dropup","up-centered":"dropup-center dropup",end:"dropend",start:"dropstart"};return z.jsx(Cf.Provider,{value:K,children:z.jsx(ii,{placement:G,show:s,onSelect:m,onToggle:J,focusFirstItemOnShow:h,itemSelector:`.${T}-item:not(.disabled):not(:disabled)`,children:S?j.children:z.jsx(g,{...j,ref:r,className:ct(f,s&&"show",V[o])})})})});ob.displayName="Dropdown";const La=Object.assign(ob,{Toggle:ib,Menu:rb,Item:eb,ItemText:nb,Divider:Iv,Header:tb}),ub=x.forwardRef(({id:a,title:r,children:i,bsPrefix:o,className:s,rootCloseEvent:f,menuRole:p,disabled:m,active:v,renderMenuOnMount:h,menuVariant:g,...y},R)=>{const j=ht(void 0,"nav-item");return z.jsxs(La,{ref:R,...y,className:ct(s,j),children:[z.jsx(La.Toggle,{id:a,eventKey:null,active:v,disabled:m,childBsPrefix:o,as:mf,children:r}),z.jsx(La.Menu,{role:p,renderOnMount:h,rootCloseEvent:f,variant:g,children:i})]})});ub.displayName="NavDropdown";const Qr=Object.assign(ub,{Item:La.Item,ItemText:La.ItemText,Divider:La.Divider,Header:La.Header});function q2(){return z.jsx(z.Fragment,{children:z.jsx(Uo,{expand:"lg",className:"bg-body-tertiary",children:z.jsxs(Z0,{fluid:!0,children:[z.jsx(Uo.Brand,{href:"#",children:"Pseudo Store"}),z.jsx(Uo.Toggle,{"aria-controls":"navbarScroll"}),z.jsxs(Uo.Collapse,{id:"navbarScroll",children:[z.jsxs(zo,{className:"me-auto my-2 my-lg-0",style:{maxHeight:"100px"},navbarScroll:!0,children:[z.jsx(zo.Link,{href:"#action1",children:"Home"}),z.jsx(zo.Link,{href:"#action2",children:"Products"}),z.jsxs(Qr,{title:"Link",id:"navbarScrollingDropdown",children:[z.jsx(Qr.Item,{href:"#action3",children:"Action"}),z.jsx(Qr.Item,{href:"#action4",children:"Another action"}),z.jsx(Qr.Divider,{}),z.jsx(Qr.Item,{href:"#action5",children:"Something else here"})]}),z.jsx(zo.Link,{href:"#",disabled:!0,children:"Link"})]}),z.jsxs($m,{className:"d-flex",children:[z.jsx($m.Control,{type:"search",placeholder:"Search",className:"me-2","aria-label":"Search"}),z.jsx(Fo,{variant:"outline-success",children:"Search"})]})]})]})})})}const Nf=x.forwardRef(({className:a,bsPrefix:r,as:i="div",...o},s)=>(r=ht(r,"card-body"),z.jsx(i,{ref:s,className:ct(a,r),...o})));Nf.displayName="CardBody";const cb=x.forwardRef(({className:a,bsPrefix:r,as:i="div",...o},s)=>(r=ht(r,"card-footer"),z.jsx(i,{ref:s,className:ct(a,r),...o})));cb.displayName="CardFooter";const sb=x.forwardRef(({bsPrefix:a,className:r,as:i="div",...o},s)=>{const f=ht(a,"card-header"),p=x.useMemo(()=>({cardHeaderBsPrefix:f}),[f]);return z.jsx(pf.Provider,{value:p,children:z.jsx(i,{ref:s,...o,className:ct(r,f)})})});sb.displayName="CardHeader";const fb=x.forwardRef(({bsPrefix:a,className:r,variant:i,as:o="img",...s},f)=>{const p=ht(a,"card-img");return z.jsx(o,{ref:f,className:ct(i?`${p}-${i}`:p,r),...s})});fb.displayName="CardImg";const db=x.forwardRef(({className:a,bsPrefix:r,as:i="div",...o},s)=>(r=ht(r,"card-img-overlay"),z.jsx(i,{ref:s,className:ct(a,r),...o})));db.displayName="CardImgOverlay";const pb=x.forwardRef(({className:a,bsPrefix:r,as:i="a",...o},s)=>(r=ht(r,"card-link"),z.jsx(i,{ref:s,className:ct(a,r),...o})));pb.displayName="CardLink";const L2=xf("h6"),hb=x.forwardRef(({className:a,bsPrefix:r,as:i=L2,...o},s)=>(r=ht(r,"card-subtitle"),z.jsx(i,{ref:s,className:ct(a,r),...o})));hb.displayName="CardSubtitle";const mb=x.forwardRef(({className:a,bsPrefix:r,as:i="p",...o},s)=>(r=ht(r,"card-text"),z.jsx(i,{ref:s,className:ct(a,r),...o})));mb.displayName="CardText";const Y2=xf("h5"),vb=x.forwardRef(({className:a,bsPrefix:r,as:i=Y2,...o},s)=>(r=ht(r,"card-title"),z.jsx(i,{ref:s,className:ct(a,r),...o})));vb.displayName="CardTitle";const bb=x.forwardRef(({bsPrefix:a,className:r,bg:i,text:o,border:s,body:f=!1,children:p,as:m="div",...v},h)=>{const g=ht(a,"card");return z.jsx(m,{ref:h,...v,className:ct(r,g,i&&`bg-${i}`,o&&`text-${o}`,s&&`border-${s}`),children:f?z.jsx(Nf,{children:p}):p})});bb.displayName="Card";const jl=Object.assign(bb,{Img:fb,Title:vb,Subtitle:hb,Body:Nf,Link:pb,Text:mb,Header:sb,Footer:cb,ImgOverlay:db});function te(a,r){r===void 0&&(r={});var i=r.insertAt;if(a&&typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0],s=document.createElement("style");s.type="text/css",i==="top"&&o.firstChild?o.insertBefore(s,o.firstChild):o.appendChild(s),s.styleSheet?s.styleSheet.cssText=a:s.appendChild(document.createTextNode(a))}}te(`.react-loading-indicator-normalize,
[class$=rli-bounding-box] {
  font-size: 1rem;
  display: inline-block;
  box-sizing: border-box;
  text-align: unset;
  isolation: isolate;
}

.rli-d-i-b {
  display: inline-block;
}

.rli-text-format {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 600;
  width: 90%;
  text-transform: uppercase;
  text-align: center;
  font-size: 0.7em;
  letter-spacing: 0.5px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Avenir Next", "Avenir", "Segoe UI", "Lucida Grande", "Helvetica Neue", "Helvetica", "Fira Sans", "Roboto", "Noto", "Droid Sans", "Cantarell", "Oxygen", "Ubuntu", "Franklin Gothic Medium", "Century Gothic", "Liberation Sans", sans-serif;
}`);var sn=function(){return sn=Object.assign||function(a){for(var r,i=1,o=arguments.length;i<o;i++)for(var s in r=arguments[i])Object.prototype.hasOwnProperty.call(r,s)&&(a[s]=r[s]);return a},sn.apply(this,arguments)};function $o(a){return $o=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},$o(a)}var X2=/^\s+/,G2=/\s+$/;function at(a,r){if(r=r||{},(a=a||"")instanceof at)return a;if(!(this instanceof at))return new at(a,r);var i=(function(o){var s={r:0,g:0,b:0},f=1,p=null,m=null,v=null,h=!1,g=!1;typeof o=="string"&&(o=(function(S){S=S.replace(X2,"").replace(G2,"").toLowerCase();var T,A=!1;if(tf[S])S=tf[S],A=!0;else if(S=="transparent")return{r:0,g:0,b:0,a:0,format:"name"};return(T=tn.rgb.exec(S))?{r:T[1],g:T[2],b:T[3]}:(T=tn.rgba.exec(S))?{r:T[1],g:T[2],b:T[3],a:T[4]}:(T=tn.hsl.exec(S))?{h:T[1],s:T[2],l:T[3]}:(T=tn.hsla.exec(S))?{h:T[1],s:T[2],l:T[3],a:T[4]}:(T=tn.hsv.exec(S))?{h:T[1],s:T[2],v:T[3]}:(T=tn.hsva.exec(S))?{h:T[1],s:T[2],v:T[3],a:T[4]}:(T=tn.hex8.exec(S))?{r:je(T[1]),g:je(T[2]),b:je(T[3]),a:R0(T[4]),format:A?"name":"hex8"}:(T=tn.hex6.exec(S))?{r:je(T[1]),g:je(T[2]),b:je(T[3]),format:A?"name":"hex"}:(T=tn.hex4.exec(S))?{r:je(T[1]+""+T[1]),g:je(T[2]+""+T[2]),b:je(T[3]+""+T[3]),a:R0(T[4]+""+T[4]),format:A?"name":"hex8"}:(T=tn.hex3.exec(S))?{r:je(T[1]+""+T[1]),g:je(T[2]+""+T[2]),b:je(T[3]+""+T[3]),format:A?"name":"hex"}:!1})(o)),$o(o)=="object"&&(zn(o.r)&&zn(o.g)&&zn(o.b)?(y=o.r,R=o.g,j=o.b,s={r:255*Xt(y,255),g:255*Xt(R,255),b:255*Xt(j,255)},h=!0,g=String(o.r).substr(-1)==="%"?"prgb":"rgb"):zn(o.h)&&zn(o.s)&&zn(o.v)?(p=Kr(o.s),m=Kr(o.v),s=(function(S,T,A){S=6*Xt(S,360),T=Xt(T,100),A=Xt(A,100);var Q=Math.floor(S),J=S-Q,q=A*(1-T),G=A*(1-J*T),K=A*(1-(1-J)*T),V=Q%6,X=[A,G,q,q,K,A][V],W=[K,A,A,G,q,q][V],tt=[q,q,K,A,A,G][V];return{r:255*X,g:255*W,b:255*tt}})(o.h,p,m),h=!0,g="hsv"):zn(o.h)&&zn(o.s)&&zn(o.l)&&(p=Kr(o.s),v=Kr(o.l),s=(function(S,T,A){var Q,J,q;function G(X,W,tt){return tt<0&&(tt+=1),tt>1&&(tt-=1),tt<1/6?X+6*(W-X)*tt:tt<.5?W:tt<2/3?X+(W-X)*(2/3-tt)*6:X}if(S=Xt(S,360),T=Xt(T,100),A=Xt(A,100),T===0)Q=J=q=A;else{var K=A<.5?A*(1+T):A+T-A*T,V=2*A-K;Q=G(V,K,S+1/3),J=G(V,K,S),q=G(V,K,S-1/3)}return{r:255*Q,g:255*J,b:255*q}})(o.h,p,v),h=!0,g="hsl"),o.hasOwnProperty("a")&&(f=o.a));var y,R,j;return f=gb(f),{ok:h,format:o.format||g,r:Math.min(255,Math.max(s.r,0)),g:Math.min(255,Math.max(s.g,0)),b:Math.min(255,Math.max(s.b,0)),a:f}})(a);this._originalInput=a,this._r=i.r,this._g=i.g,this._b=i.b,this._a=i.a,this._roundA=Math.round(100*this._a)/100,this._format=r.format||i.format,this._gradientType=r.gradientType,this._r<1&&(this._r=Math.round(this._r)),this._g<1&&(this._g=Math.round(this._g)),this._b<1&&(this._b=Math.round(this._b)),this._ok=i.ok}function O0(a,r,i){a=Xt(a,255),r=Xt(r,255),i=Xt(i,255);var o,s,f=Math.max(a,r,i),p=Math.min(a,r,i),m=(f+p)/2;if(f==p)o=s=0;else{var v=f-p;switch(s=m>.5?v/(2-f-p):v/(f+p),f){case a:o=(r-i)/v+(r<i?6:0);break;case r:o=(i-a)/v+2;break;case i:o=(a-r)/v+4}o/=6}return{h:o,s,l:m}}function E0(a,r,i){a=Xt(a,255),r=Xt(r,255),i=Xt(i,255);var o,s,f=Math.max(a,r,i),p=Math.min(a,r,i),m=f,v=f-p;if(s=f===0?0:v/f,f==p)o=0;else{switch(f){case a:o=(r-i)/v+(r<i?6:0);break;case r:o=(i-a)/v+2;break;case i:o=(a-r)/v+4}o/=6}return{h:o,s,v:m}}function T0(a,r,i,o){var s=[nn(Math.round(a).toString(16)),nn(Math.round(r).toString(16)),nn(Math.round(i).toString(16))];return o&&s[0].charAt(0)==s[0].charAt(1)&&s[1].charAt(0)==s[1].charAt(1)&&s[2].charAt(0)==s[2].charAt(1)?s[0].charAt(0)+s[1].charAt(0)+s[2].charAt(0):s.join("")}function A0(a,r,i,o){return[nn(yb(o)),nn(Math.round(a).toString(16)),nn(Math.round(r).toString(16)),nn(Math.round(i).toString(16))].join("")}function Q2(a,r){r=r===0?0:r||10;var i=at(a).toHsl();return i.s-=r/100,i.s=iu(i.s),at(i)}function V2(a,r){r=r===0?0:r||10;var i=at(a).toHsl();return i.s+=r/100,i.s=iu(i.s),at(i)}function Z2(a){return at(a).desaturate(100)}function K2(a,r){r=r===0?0:r||10;var i=at(a).toHsl();return i.l+=r/100,i.l=iu(i.l),at(i)}function $2(a,r){r=r===0?0:r||10;var i=at(a).toRgb();return i.r=Math.max(0,Math.min(255,i.r-Math.round(-r/100*255))),i.g=Math.max(0,Math.min(255,i.g-Math.round(-r/100*255))),i.b=Math.max(0,Math.min(255,i.b-Math.round(-r/100*255))),at(i)}function J2(a,r){r=r===0?0:r||10;var i=at(a).toHsl();return i.l-=r/100,i.l=iu(i.l),at(i)}function F2(a,r){var i=at(a).toHsl(),o=(i.h+r)%360;return i.h=o<0?360+o:o,at(i)}function P2(a){var r=at(a).toHsl();return r.h=(r.h+180)%360,at(r)}function w0(a,r){if(isNaN(r)||r<=0)throw new Error("Argument to polyad must be a positive number");for(var i=at(a).toHsl(),o=[at(a)],s=360/r,f=1;f<r;f++)o.push(at({h:(i.h+f*s)%360,s:i.s,l:i.l}));return o}function W2(a){var r=at(a).toHsl(),i=r.h;return[at(a),at({h:(i+72)%360,s:r.s,l:r.l}),at({h:(i+216)%360,s:r.s,l:r.l})]}function I2(a,r,i){r=r||6,i=i||30;var o=at(a).toHsl(),s=360/i,f=[at(a)];for(o.h=(o.h-(s*r>>1)+720)%360;--r;)o.h=(o.h+s)%360,f.push(at(o));return f}function tS(a,r){r=r||6;for(var i=at(a).toHsv(),o=i.h,s=i.s,f=i.v,p=[],m=1/r;r--;)p.push(at({h:o,s,v:f})),f=(f+m)%1;return p}at.prototype={isDark:function(){return this.getBrightness()<128},isLight:function(){return!this.isDark()},isValid:function(){return this._ok},getOriginalInput:function(){return this._originalInput},getFormat:function(){return this._format},getAlpha:function(){return this._a},getBrightness:function(){var a=this.toRgb();return(299*a.r+587*a.g+114*a.b)/1e3},getLuminance:function(){var a,r,i,o=this.toRgb();return a=o.r/255,r=o.g/255,i=o.b/255,.2126*(a<=.03928?a/12.92:Math.pow((a+.055)/1.055,2.4))+.7152*(r<=.03928?r/12.92:Math.pow((r+.055)/1.055,2.4))+.0722*(i<=.03928?i/12.92:Math.pow((i+.055)/1.055,2.4))},setAlpha:function(a){return this._a=gb(a),this._roundA=Math.round(100*this._a)/100,this},toHsv:function(){var a=E0(this._r,this._g,this._b);return{h:360*a.h,s:a.s,v:a.v,a:this._a}},toHsvString:function(){var a=E0(this._r,this._g,this._b),r=Math.round(360*a.h),i=Math.round(100*a.s),o=Math.round(100*a.v);return this._a==1?"hsv("+r+", "+i+"%, "+o+"%)":"hsva("+r+", "+i+"%, "+o+"%, "+this._roundA+")"},toHsl:function(){var a=O0(this._r,this._g,this._b);return{h:360*a.h,s:a.s,l:a.l,a:this._a}},toHslString:function(){var a=O0(this._r,this._g,this._b),r=Math.round(360*a.h),i=Math.round(100*a.s),o=Math.round(100*a.l);return this._a==1?"hsl("+r+", "+i+"%, "+o+"%)":"hsla("+r+", "+i+"%, "+o+"%, "+this._roundA+")"},toHex:function(a){return T0(this._r,this._g,this._b,a)},toHexString:function(a){return"#"+this.toHex(a)},toHex8:function(a){return(function(r,i,o,s,f){var p=[nn(Math.round(r).toString(16)),nn(Math.round(i).toString(16)),nn(Math.round(o).toString(16)),nn(yb(s))];return f&&p[0].charAt(0)==p[0].charAt(1)&&p[1].charAt(0)==p[1].charAt(1)&&p[2].charAt(0)==p[2].charAt(1)&&p[3].charAt(0)==p[3].charAt(1)?p[0].charAt(0)+p[1].charAt(0)+p[2].charAt(0)+p[3].charAt(0):p.join("")})(this._r,this._g,this._b,this._a,a)},toHex8String:function(a){return"#"+this.toHex8(a)},toRgb:function(){return{r:Math.round(this._r),g:Math.round(this._g),b:Math.round(this._b),a:this._a}},toRgbString:function(){return this._a==1?"rgb("+Math.round(this._r)+", "+Math.round(this._g)+", "+Math.round(this._b)+")":"rgba("+Math.round(this._r)+", "+Math.round(this._g)+", "+Math.round(this._b)+", "+this._roundA+")"},toPercentageRgb:function(){return{r:Math.round(100*Xt(this._r,255))+"%",g:Math.round(100*Xt(this._g,255))+"%",b:Math.round(100*Xt(this._b,255))+"%",a:this._a}},toPercentageRgbString:function(){return this._a==1?"rgb("+Math.round(100*Xt(this._r,255))+"%, "+Math.round(100*Xt(this._g,255))+"%, "+Math.round(100*Xt(this._b,255))+"%)":"rgba("+Math.round(100*Xt(this._r,255))+"%, "+Math.round(100*Xt(this._g,255))+"%, "+Math.round(100*Xt(this._b,255))+"%, "+this._roundA+")"},toName:function(){return this._a===0?"transparent":!(this._a<1)&&(eS[T0(this._r,this._g,this._b,!0)]||!1)},toFilter:function(a){var r="#"+A0(this._r,this._g,this._b,this._a),i=r,o=this._gradientType?"GradientType = 1, ":"";if(a){var s=at(a);i="#"+A0(s._r,s._g,s._b,s._a)}return"progid:DXImageTransform.Microsoft.gradient("+o+"startColorstr="+r+",endColorstr="+i+")"},toString:function(a){var r=!!a;a=a||this._format;var i=!1,o=this._a<1&&this._a>=0;return r||!o||a!=="hex"&&a!=="hex6"&&a!=="hex3"&&a!=="hex4"&&a!=="hex8"&&a!=="name"?(a==="rgb"&&(i=this.toRgbString()),a==="prgb"&&(i=this.toPercentageRgbString()),a!=="hex"&&a!=="hex6"||(i=this.toHexString()),a==="hex3"&&(i=this.toHexString(!0)),a==="hex4"&&(i=this.toHex8String(!0)),a==="hex8"&&(i=this.toHex8String()),a==="name"&&(i=this.toName()),a==="hsl"&&(i=this.toHslString()),a==="hsv"&&(i=this.toHsvString()),i||this.toHexString()):a==="name"&&this._a===0?this.toName():this.toRgbString()},clone:function(){return at(this.toString())},_applyModification:function(a,r){var i=a.apply(null,[this].concat([].slice.call(r)));return this._r=i._r,this._g=i._g,this._b=i._b,this.setAlpha(i._a),this},lighten:function(){return this._applyModification(K2,arguments)},brighten:function(){return this._applyModification($2,arguments)},darken:function(){return this._applyModification(J2,arguments)},desaturate:function(){return this._applyModification(Q2,arguments)},saturate:function(){return this._applyModification(V2,arguments)},greyscale:function(){return this._applyModification(Z2,arguments)},spin:function(){return this._applyModification(F2,arguments)},_applyCombination:function(a,r){return a.apply(null,[this].concat([].slice.call(r)))},analogous:function(){return this._applyCombination(I2,arguments)},complement:function(){return this._applyCombination(P2,arguments)},monochromatic:function(){return this._applyCombination(tS,arguments)},splitcomplement:function(){return this._applyCombination(W2,arguments)},triad:function(){return this._applyCombination(w0,[3])},tetrad:function(){return this._applyCombination(w0,[4])}},at.fromRatio=function(a,r){if($o(a)=="object"){var i={};for(var o in a)a.hasOwnProperty(o)&&(i[o]=o==="a"?a[o]:Kr(a[o]));a=i}return at(a,r)},at.equals=function(a,r){return!(!a||!r)&&at(a).toRgbString()==at(r).toRgbString()},at.random=function(){return at.fromRatio({r:Math.random(),g:Math.random(),b:Math.random()})},at.mix=function(a,r,i){i=i===0?0:i||50;var o=at(a).toRgb(),s=at(r).toRgb(),f=i/100;return at({r:(s.r-o.r)*f+o.r,g:(s.g-o.g)*f+o.g,b:(s.b-o.b)*f+o.b,a:(s.a-o.a)*f+o.a})},at.readability=function(a,r){var i=at(a),o=at(r);return(Math.max(i.getLuminance(),o.getLuminance())+.05)/(Math.min(i.getLuminance(),o.getLuminance())+.05)},at.isReadable=function(a,r,i){var o,s,f=at.readability(a,r);switch(s=!1,(o=(function(p){var m,v;return m=((p=p||{level:"AA",size:"small"}).level||"AA").toUpperCase(),v=(p.size||"small").toLowerCase(),m!=="AA"&&m!=="AAA"&&(m="AA"),v!=="small"&&v!=="large"&&(v="small"),{level:m,size:v}})(i)).level+o.size){case"AAsmall":case"AAAlarge":s=f>=4.5;break;case"AAlarge":s=f>=3;break;case"AAAsmall":s=f>=7}return s},at.mostReadable=function(a,r,i){var o,s,f,p,m=null,v=0;s=(i=i||{}).includeFallbackColors,f=i.level,p=i.size;for(var h=0;h<r.length;h++)(o=at.readability(a,r[h]))>v&&(v=o,m=at(r[h]));return at.isReadable(a,m,{level:f,size:p})||!s?m:(i.includeFallbackColors=!1,at.mostReadable(a,["#fff","#000"],i))};var tf=at.names={aliceblue:"f0f8ff",antiquewhite:"faebd7",aqua:"0ff",aquamarine:"7fffd4",azure:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"000",blanchedalmond:"ffebcd",blue:"00f",blueviolet:"8a2be2",brown:"a52a2a",burlywood:"deb887",burntsienna:"ea7e5d",cadetblue:"5f9ea0",chartreuse:"7fff00",chocolate:"d2691e",coral:"ff7f50",cornflowerblue:"6495ed",cornsilk:"fff8dc",crimson:"dc143c",cyan:"0ff",darkblue:"00008b",darkcyan:"008b8b",darkgoldenrod:"b8860b",darkgray:"a9a9a9",darkgreen:"006400",darkgrey:"a9a9a9",darkkhaki:"bdb76b",darkmagenta:"8b008b",darkolivegreen:"556b2f",darkorange:"ff8c00",darkorchid:"9932cc",darkred:"8b0000",darksalmon:"e9967a",darkseagreen:"8fbc8f",darkslateblue:"483d8b",darkslategray:"2f4f4f",darkslategrey:"2f4f4f",darkturquoise:"00ced1",darkviolet:"9400d3",deeppink:"ff1493",deepskyblue:"00bfff",dimgray:"696969",dimgrey:"696969",dodgerblue:"1e90ff",firebrick:"b22222",floralwhite:"fffaf0",forestgreen:"228b22",fuchsia:"f0f",gainsboro:"dcdcdc",ghostwhite:"f8f8ff",gold:"ffd700",goldenrod:"daa520",gray:"808080",green:"008000",greenyellow:"adff2f",grey:"808080",honeydew:"f0fff0",hotpink:"ff69b4",indianred:"cd5c5c",indigo:"4b0082",ivory:"fffff0",khaki:"f0e68c",lavender:"e6e6fa",lavenderblush:"fff0f5",lawngreen:"7cfc00",lemonchiffon:"fffacd",lightblue:"add8e6",lightcoral:"f08080",lightcyan:"e0ffff",lightgoldenrodyellow:"fafad2",lightgray:"d3d3d3",lightgreen:"90ee90",lightgrey:"d3d3d3",lightpink:"ffb6c1",lightsalmon:"ffa07a",lightseagreen:"20b2aa",lightskyblue:"87cefa",lightslategray:"789",lightslategrey:"789",lightsteelblue:"b0c4de",lightyellow:"ffffe0",lime:"0f0",limegreen:"32cd32",linen:"faf0e6",magenta:"f0f",maroon:"800000",mediumaquamarine:"66cdaa",mediumblue:"0000cd",mediumorchid:"ba55d3",mediumpurple:"9370db",mediumseagreen:"3cb371",mediumslateblue:"7b68ee",mediumspringgreen:"00fa9a",mediumturquoise:"48d1cc",mediumvioletred:"c71585",midnightblue:"191970",mintcream:"f5fffa",mistyrose:"ffe4e1",moccasin:"ffe4b5",navajowhite:"ffdead",navy:"000080",oldlace:"fdf5e6",olive:"808000",olivedrab:"6b8e23",orange:"ffa500",orangered:"ff4500",orchid:"da70d6",palegoldenrod:"eee8aa",palegreen:"98fb98",paleturquoise:"afeeee",palevioletred:"db7093",papayawhip:"ffefd5",peachpuff:"ffdab9",peru:"cd853f",pink:"ffc0cb",plum:"dda0dd",powderblue:"b0e0e6",purple:"800080",rebeccapurple:"663399",red:"f00",rosybrown:"bc8f8f",royalblue:"4169e1",saddlebrown:"8b4513",salmon:"fa8072",sandybrown:"f4a460",seagreen:"2e8b57",seashell:"fff5ee",sienna:"a0522d",silver:"c0c0c0",skyblue:"87ceeb",slateblue:"6a5acd",slategray:"708090",slategrey:"708090",snow:"fffafa",springgreen:"00ff7f",steelblue:"4682b4",tan:"d2b48c",teal:"008080",thistle:"d8bfd8",tomato:"ff6347",turquoise:"40e0d0",violet:"ee82ee",wheat:"f5deb3",white:"fff",whitesmoke:"f5f5f5",yellow:"ff0",yellowgreen:"9acd32"},eS=at.hexNames=(function(a){var r={};for(var i in a)a.hasOwnProperty(i)&&(r[a[i]]=i);return r})(tf);function gb(a){return a=parseFloat(a),(isNaN(a)||a<0||a>1)&&(a=1),a}function Xt(a,r){(function(o){return typeof o=="string"&&o.indexOf(".")!=-1&&parseFloat(o)===1})(a)&&(a="100%");var i=(function(o){return typeof o=="string"&&o.indexOf("%")!=-1})(a);return a=Math.min(r,Math.max(0,parseFloat(a))),i&&(a=parseInt(a*r,10)/100),Math.abs(a-r)<1e-6?1:a%r/parseFloat(r)}function iu(a){return Math.min(1,Math.max(0,a))}function je(a){return parseInt(a,16)}function nn(a){return a.length==1?"0"+a:""+a}function Kr(a){return a<=1&&(a=100*a+"%"),a}function yb(a){return Math.round(255*parseFloat(a)).toString(16)}function R0(a){return je(a)/255}var ma,Bo,Ho,tn=(Bo="[\\s|\\(]+("+(ma="(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)")+")[,|\\s]+("+ma+")[,|\\s]+("+ma+")\\s*\\)?",Ho="[\\s|\\(]+("+ma+")[,|\\s]+("+ma+")[,|\\s]+("+ma+")[,|\\s]+("+ma+")\\s*\\)?",{CSS_UNIT:new RegExp(ma),rgb:new RegExp("rgb"+Bo),rgba:new RegExp("rgba"+Ho),hsl:new RegExp("hsl"+Bo),hsla:new RegExp("hsla"+Ho),hsv:new RegExp("hsv"+Bo),hsva:new RegExp("hsva"+Ho),hex3:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex6:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,hex4:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex8:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/});function zn(a){return!!tn.CSS_UNIT.exec(a)}var nS=function(a,r){var i=(typeof a=="string"?parseInt(a):a)||0;if(i>=-5&&i<=5){var o=i,s=parseFloat(r),f=s+o*(s/5)*-1;return(f==0||f<=Number.EPSILON)&&(f=.1),{animationPeriod:f+"s"}}return{animationPeriod:r}},aS=function(a,r){var i=a||{},o="";switch(r){case"small":o="12px";break;case"medium":o="16px";break;case"large":o="20px";break;default:o=void 0}var s={};if(i.fontSize){var f=i.fontSize;s=(function(p,m){var v={};for(var h in p)Object.prototype.hasOwnProperty.call(p,h)&&m.indexOf(h)<0&&(v[h]=p[h]);if(p!=null&&typeof Object.getOwnPropertySymbols=="function"){var g=0;for(h=Object.getOwnPropertySymbols(p);g<h.length;g++)m.indexOf(h[g])<0&&Object.prototype.propertyIsEnumerable.call(p,h[g])&&(v[h[g]]=p[h[g]])}return v})(i,["fontSize"]),o=f}return{fontSize:o,styles:s}},lS={color:"currentColor",mixBlendMode:"difference",width:"unset",display:"block",paddingTop:"2px"},rS=function(a){var r=a.className,i=a.text,o=a.textColor,s=a.staticText,f=a.style;return i?Gt.createElement("span",{className:"rli-d-i-b rli-text-format ".concat(r||"").trim(),style:sn(sn(sn({},s&&lS),o&&{color:o,mixBlendMode:"unset"}),f&&f)},typeof i=="string"&&i.length?i:"loading"):null},iS="rgb(50, 205, 50)";function oS(a,r){if(r===void 0&&(r=0),a.length===0)throw new Error("Input array cannot be empty!");var i=[];return(function o(s,f){return f===void 0&&(f=0),i.push.apply(i,s),i.length<f&&o(i,f),i.slice(0,f)})(a,r)}te(`.atom-rli-bounding-box {
  --atom-phase1-rgb: 50, 205, 50;
  color: rgba(var(--atom-phase1-rgb), 1);
  font-size: 16px;
  position: relative;
  text-align: unset;
  isolation: isolate;
}
.atom-rli-bounding-box .atom-indicator {
  width: 6em;
  height: 6em;
  position: relative;
  perspective: 6em;
  overflow: hidden;
  color: rgba(var(--atom-phase1-rgb), 1);
  animation: calc(var(--rli-animation-duration, 1s) * 4) var(--rli-animation-function, linear) infinite uxlv7gg;
}
.atom-rli-bounding-box .atom-indicator::after, .atom-rli-bounding-box .atom-indicator::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 0.48em;
  height: 0.48em;
  margin: auto;
  border-radius: 50%;
  background-image: radial-gradient(circle at 35% 15%, rgba(var(--atom-phase1-rgb), 0.1), rgba(var(--atom-phase1-rgb), 0.3) 37%, rgba(var(--atom-phase1-rgb), 1) 100%);
  animation: calc(var(--rli-animation-duration, 1s) * 4) var(--rli-animation-function, linear) infinite uxlv7eg;
}
.atom-rli-bounding-box .atom-indicator::before {
  filter: drop-shadow(0px 0px 0.0625em currentColor);
}
.atom-rli-bounding-box .atom-indicator .electron-orbit {
  color: rgba(var(--atom-phase1-rgb), 0.85);
  border: 0;
  border-left: 0.4em solid currentColor;
  box-sizing: border-box;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  margin: auto;
  width: 4.8em;
  height: 4.8em;
  background-color: transparent;
  border-radius: 50%;
  transform-style: preserve-3d;
  animation: var(--rli-animation-duration, 1s) var(--rli-animation-function, linear) infinite uxlv7fj, calc(var(--rli-animation-duration, 1s) * 4) var(--rli-animation-function, linear) infinite uxlv7gy;
}
.atom-rli-bounding-box .atom-indicator .electron-orbit::after {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: 50%;
  color: rgba(var(--atom-phase1-rgb), 0.18);
  animation: calc(var(--rli-animation-duration, 1s) * 4) var(--rli-animation-function, linear) infinite uxlv7hv;
  border: 0.125em solid currentColor;
}
.atom-rli-bounding-box .atom-indicator .electron-orbit::before {
  content: "";
  width: 0.192em;
  height: 0.192em;
  position: absolute;
  border-radius: 50%;
  top: -0.096em;
  right: 0;
  bottom: 0;
  left: 0;
  margin: 0 auto;
  color: rgba(var(--atom-phase1-rgb), 1);
  box-shadow: 0px 0px 0.0625em 0.0625em currentColor, 0px 0px 0.0625em 0.125em currentColor;
  background-color: currentColor;
  transform: rotateY(-70deg);
  animation: var(--rli-animation-duration, 1s) var(--rli-animation-function, linear) infinite uxlv7ew, calc(var(--rli-animation-duration, 1s) * 4) var(--rli-animation-function, linear) infinite uxlv7gg;
}
.atom-rli-bounding-box .atom-indicator .electron-orbit:nth-of-type(1) {
  --orbit-vector-factor: -1;
  transform: rotateY(65deg) rotateX(calc(54deg * var(--orbit-vector-factor)));
}
.atom-rli-bounding-box .atom-indicator .electron-orbit:nth-of-type(2) {
  --orbit-vector-factor: 1;
  transform: rotateY(65deg) rotateX(calc(54deg * var(--orbit-vector-factor)));
}
.atom-rli-bounding-box .atom-indicator .electron-orbit:nth-of-type(3) {
  --orbit-vector-factor: 0;
  transform: rotateY(65deg) rotateX(calc(54deg * var(--orbit-vector-factor)));
  animation-delay: calc(var(--rli-animation-duration, 1s) * 0.5 * -1), calc(var(--rli-animation-duration, 1s) * 4 * -1);
}
.atom-rli-bounding-box .atom-indicator .electron-orbit:nth-of-type(3)::before {
  animation-delay: calc(var(--rli-animation-duration, 1s) * 0.5 * -1), calc(var(--rli-animation-duration, 1s) * 4 * -1);
}
.atom-rli-bounding-box .atom-text {
  color: currentColor;
  mix-blend-mode: difference;
  width: unset;
  display: block;
}

@property --atom-phase1-rgb {
  syntax: "<number>#";
  inherits: true;
  initial-value: 50, 205, 50;
}
@property --atom-phase2-rgb {
  syntax: "<number>#";
  inherits: true;
  initial-value: 50, 205, 50;
}
@property --atom-phase3-rgb {
  syntax: "<number>#";
  inherits: true;
  initial-value: 50, 205, 50;
}
@property --atom-phase4-rgb {
  syntax: "<number>#";
  inherits: true;
  initial-value: 50, 205, 50;
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1s;
}
@keyframes uxlv7fj {
  from {
    transform: rotateY(70deg) rotateX(calc(54deg * var(--orbit-vector-factor))) rotateZ(0deg);
  }
  to {
    transform: rotateY(70deg) rotateX(calc(54deg * var(--orbit-vector-factor))) rotateZ(360deg);
  }
}
@keyframes uxlv7ew {
  from {
    transform: rotateY(-70deg) rotateX(0deg);
  }
  to {
    transform: rotateY(-70deg) rotateX(-360deg);
  }
}
@keyframes uxlv7eg {
  100%, 0% {
    background-image: radial-gradient(circle at 35% 15%, rgba(var(--atom-phase1-rgb), 0.1), rgba(var(--atom-phase1-rgb), 0.3) 37%, rgba(var(--atom-phase1-rgb), 1) 100%);
  }
  20% {
    background-image: radial-gradient(circle at 35% 15%, rgba(var(--atom-phase1-rgb), 0.1), rgba(var(--atom-phase1-rgb), 0.3) 37%, rgba(var(--atom-phase1-rgb), 1) 100%);
  }
  25% {
    background-image: radial-gradient(circle at 35% 15%, rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 0.1), rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 0.3) 37%, rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 1) 100%);
  }
  45% {
    background-image: radial-gradient(circle at 35% 15%, rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 0.1), rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 0.3) 37%, rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 1) 100%);
  }
  50% {
    background-image: radial-gradient(circle at 35% 15%, rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 0.1), rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 0.3) 37%, rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 1) 100%);
  }
  70% {
    background-image: radial-gradient(circle at 35% 15%, rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 0.1), rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 0.3) 37%, rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 1) 100%);
  }
  75% {
    background-image: radial-gradient(circle at 35% 15%, rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 0.1), rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 0.3) 37%, rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 1) 100%);
  }
  95% {
    background-image: radial-gradient(circle at 35% 15%, rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 0.1), rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 0.3) 37%, rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 1) 100%);
  }
}
@keyframes uxlv7gg {
  100%, 0% {
    color: rgba(var(--atom-phase1-rgb), 1);
  }
  20% {
    color: rgba(var(--atom-phase1-rgb), 1);
  }
  25% {
    color: rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 1);
  }
  45% {
    color: rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 1);
  }
  50% {
    color: rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 1);
  }
  70% {
    color: rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 1);
  }
  75% {
    color: rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 1);
  }
  95% {
    color: rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 1);
  }
}
@keyframes uxlv7gy {
  100%, 0% {
    color: rgba(var(--atom-phase1-rgb), 0.85);
  }
  20% {
    color: rgba(var(--atom-phase1-rgb), 0.85);
  }
  25% {
    color: rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 0.85);
  }
  45% {
    color: rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 0.85);
  }
  50% {
    color: rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 0.85);
  }
  70% {
    color: rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 0.85);
  }
  75% {
    color: rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 0.85);
  }
  95% {
    color: rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 0.85);
  }
}
@keyframes uxlv7hv {
  100%, 0% {
    color: rgba(var(--atom-phase1-rgb), 0.18);
  }
  20% {
    color: rgba(var(--atom-phase1-rgb), 0.18);
  }
  25% {
    color: rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 0.18);
  }
  45% {
    color: rgba(var(--atom-phase2-rgb, var(--atom-phase1-rgb)), 0.18);
  }
  50% {
    color: rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 0.18);
  }
  70% {
    color: rgba(var(--atom-phase3-rgb, var(--atom-phase1-rgb)), 0.18);
  }
  75% {
    color: rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 0.18);
  }
  95% {
    color: rgba(var(--atom-phase4-rgb, var(--atom-phase1-rgb)), 0.18);
  }
}`);var Ul=at(iS).toRgb(),qa=Array.from({length:4},(function(a,r){return"--atom-phase".concat(r+1,"-rgb")})),uS=function(a){var r,i=aS(a?.style,a?.size),o=i.styles,s=i.fontSize,f=a?.easing,p=nS(a?.speedPlus,"1s").animationPeriod,m=(function(v){var h={};if(v instanceof Array){for(var g=oS(v,qa.length),y=0;y<g.length&&!(y>=4);y++)try{if(!(T=at(g[y])).isValid())throw new Error("invalid color");var R=(A=T.toRgb()).r,j=A.g,S=A.b;h[qa[y]]="".concat(R,", ").concat(j,", ").concat(S)}catch{R=Ul.r,j=Ul.g,S=Ul.b,h[qa[y]]="".concat(R,", ").concat(j,", ").concat(S),console.warn("Possibly an invalid color( ".concat(g[y]," ) passed to Atom indicator!"))}return h}try{if(typeof v!="string")throw new Error("Color String expected");var T;if(!(T=at(v)).isValid())throw new Error("Invalid color");var A;for(R=(A=T.toRgb()).r,j=A.g,S=A.b,y=0;y<qa.length;y++)h[qa[y]]="".concat(R,", ").concat(j,", ").concat(S)}catch(Q){for(Q instanceof Error?console.warn("[".concat(Q.message,']: Received "').concat(typeof v,'" instead with value, ').concat(JSON.stringify(v))):console.warn("".concat(JSON.stringify(v)," received in <Atom /> indicator cannot be processed. Using default instead!")),y=0;y<qa.length;y++)R=Ul.r,j=Ul.g,S=Ul.b,h[qa[y]]="".concat(R,", ").concat(j,", ").concat(S)}return h})((r=a?.color)!==null&&r!==void 0?r:"");return Gt.createElement("span",{className:"rli-d-i-b atom-rli-bounding-box",style:sn(sn(sn(sn(sn({},s&&{fontSize:s}),p&&{"--rli-animation-duration":p}),f&&{"--rli-animation-function":f}),m),o),role:"status","aria-live":"polite","aria-label":"Loading"},Gt.createElement("span",{className:"rli-d-i-b atom-indicator"},Gt.createElement("span",{className:"rli-d-i-b electron-orbit"}),Gt.createElement("span",{className:"rli-d-i-b electron-orbit"}),Gt.createElement("span",{className:"rli-d-i-b electron-orbit"})),Gt.createElement(rS,{className:"atom-text",staticText:!0,text:a?.text,textColor:a?.textColor}))};te(`.commet-rli-bounding-box {
  --commet-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  width: 6.85em;
  height: 6.85em;
  overflow: hidden;
  display: inline-block;
  box-sizing: border-box;
  position: relative;
  isolation: isolate;
}
.commet-rli-bounding-box .commet-indicator {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  margin: auto;
  box-sizing: border-box;
  width: 6em;
  height: 6em;
  color: var(--commet-phase1-color);
  display: inline-block;
  isolation: isolate;
  position: absolute;
  z-index: 0;
  animation: calc(var(--rli-animation-duration, 1.2s) * 4) var(--rli-animation-function, cubic-bezier(0.08, 0.03, 0.91, 0.93)) infinite uxlv7cp;
}
.commet-rli-bounding-box .commet-indicator .commet-box {
  position: absolute;
  display: inline-block;
  top: 0;
  right: 0;
  bottom: 0;
  bottom: 0;
  left: 0;
  margin: auto;
  animation: uxlv7bx var(--rli-animation-duration, 1.2s) var(--rli-animation-function, cubic-bezier(0.08, 0.03, 0.91, 0.93)) infinite;
}
.commet-rli-bounding-box .commet-indicator .commet-box:nth-of-type(1) {
  width: 100%;
  height: 100%;
  animation-direction: normal;
}
.commet-rli-bounding-box .commet-indicator .commet-box:nth-of-type(2) {
  width: 70%;
  height: 70%;
  animation-direction: reverse;
}
.commet-rli-bounding-box .commet-indicator .commet-box .commetball-box {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  bottom: 0;
  left: 0;
  display: inline-block;
}
.commet-rli-bounding-box .commet-indicator .commet-box .commetball-box::before {
  content: "";
  width: 0.5em;
  height: 0.5em;
  border-radius: 50%;
  background-color: currentColor;
  position: absolute;
  top: -0.125em;
  left: 50%;
  transform: translateX(-50%);
  box-shadow: 0 0 0.2em 0em currentColor, 0 0 0.6em 0em currentColor;
}
.commet-rli-bounding-box .commet-indicator .commet-box .commet-trail {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  bottom: 0;
  left: 0;
  border-radius: 50%;
  box-sizing: border-box;
  border-style: solid;
}
.commet-rli-bounding-box .commet-indicator .commet-box .commet-trail.trail1 {
  border-color: currentColor transparent transparent currentColor;
  border-width: 0.25em 0.25em 0 0;
  transform: rotateZ(-45deg);
}
.commet-rli-bounding-box .commet-indicator .commet-box .commet-trail.trail2 {
  border-color: currentColor currentColor transparent transparent;
  border-width: 0.25em 0 0 0.25em;
  transform: rotateZ(45deg);
}
.commet-rli-bounding-box .commet-text {
  mix-blend-mode: difference;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: var(--commet-phase1-color);
}

@property --commet-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --commet-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --commet-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --commet-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1.2s;
}
@keyframes uxlv7bx {
  to {
    transform: rotate(1turn);
  }
}
@keyframes uxlv7cp {
  100%, 0% {
    color: var(--commet-phase1-color);
  }
  20% {
    color: var(--commet-phase1-color);
  }
  25% {
    color: var(--commet-phase2-color, var(--commet-phase1-color));
  }
  45% {
    color: var(--commet-phase2-color, var(--commet-phase1-color));
  }
  50% {
    color: var(--commet-phase3-color, var(--commet-phase1-color));
  }
  70% {
    color: var(--commet-phase3-color, var(--commet-phase1-color));
  }
  75% {
    color: var(--commet-phase4-color, var(--commet-phase1-color));
  }
  95% {
    color: var(--commet-phase4-color, var(--commet-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--commet-phase".concat(r+1,"-color")}));te(`.OP-annulus-rli-bounding-box {
  --OP-annulus-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  display: inline-block;
}
.OP-annulus-rli-bounding-box .OP-annulus-indicator {
  width: 5em;
  height: 5em;
  color: var(--OP-annulus-phase1-color);
  display: inline-block;
  position: relative;
  z-index: 0;
}
.OP-annulus-rli-bounding-box .OP-annulus-indicator .whirl {
  animation: uxlv7n7 calc(var(--rli-animation-duration, 1.5s) * 1.33) linear infinite;
  height: 100%;
  transform-origin: center center;
  width: 100%;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  margin: auto;
}
.OP-annulus-rli-bounding-box .OP-annulus-indicator .path {
  stroke-dasharray: 1, 125;
  stroke-dashoffset: 0;
  animation: var(--rli-animation-duration, 1.5s) var(--rli-animation-function, ease-in-out) infinite uxlv7oa, calc(var(--rli-animation-duration, 1.5s) * 4) var(--rli-animation-function, ease-in-out) infinite uxlv7p5;
  stroke-linecap: round;
}
.OP-annulus-rli-bounding-box .OP-annulus-text {
  mix-blend-mode: difference;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: -2;
}

@property --OP-annulus-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-annulus-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-annulus-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-annulus-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1.5s;
}
@keyframes uxlv7n7 {
  100% {
    transform: rotate(360deg);
  }
}
@keyframes uxlv7oa {
  0% {
    stroke-dasharray: 1, 125;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 98, 125;
    stroke-dashoffset: -35px;
  }
  100% {
    stroke-dasharray: 98, 125;
    stroke-dashoffset: -124px;
  }
}
@keyframes uxlv7p5 {
  100%, 0% {
    stroke: var(--OP-annulus-phase1-color);
  }
  22% {
    stroke: var(--OP-annulus-phase1-color);
  }
  25% {
    stroke: var(--OP-annulus-phase2-color, var(--OP-annulus-phase1-color));
  }
  42% {
    stroke: var(--OP-annulus-phase2-color, var(--OP-annulus-phase1-color));
  }
  50% {
    stroke: var(--OP-annulus-phase3-color, var(--OP-annulus-phase1-color));
  }
  72% {
    stroke: var(--OP-annulus-phase3-color, var(--OP-annulus-phase1-color));
  }
  75% {
    stroke: var(--OP-annulus-phase4-color, var(--OP-annulus-phase1-color));
  }
  97% {
    stroke: var(--OP-annulus-phase4-color, var(--OP-annulus-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--OP-annulus-phase".concat(r+1,"-color")}));function Xs(a){return a&&a.Math===Math&&a}te(`.OP-dotted-rli-bounding-box {
  --OP-dotted-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  box-sizing: border-box;
  display: inline-block;
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator {
  width: 5em;
  height: 5em;
  color: var(--OP-dotted-phase1-color);
  display: inline-block;
  position: relative;
  z-index: 0;
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .OP-dotted-text {
  mix-blend-mode: difference;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: -2;
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  right: 0;
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder .dot {
  display: block;
  margin: 0 auto;
  width: 15%;
  height: 15%;
  background-color: currentColor;
  border-radius: 50%;
  animation: var(--rli-animation-duration, 1.2s) var(--rli-animation-function, ease-in-out) infinite uxlv7nu, calc(var(--rli-animation-duration, 1.2s) * 4) var(--rli-animation-function, ease-in-out) infinite uxlv7ol;
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(1) {
  transform: rotate(0deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(1) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 12 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(2) {
  transform: rotate(30deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(2) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 11 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(3) {
  transform: rotate(60deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(3) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 10 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(4) {
  transform: rotate(90deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(4) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 9 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(5) {
  transform: rotate(120deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(5) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 8 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(6) {
  transform: rotate(150deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(6) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 7 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(7) {
  transform: rotate(180deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(7) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 6 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(8) {
  transform: rotate(210deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(8) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 5 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(9) {
  transform: rotate(240deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(9) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 4 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(10) {
  transform: rotate(270deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(10) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 3 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(11) {
  transform: rotate(300deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(11) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 2 * -1);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(12) {
  transform: rotate(330deg);
}
.OP-dotted-rli-bounding-box .OP-dotted-indicator .dot-shape-holder:nth-of-type(12) .dot {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) / 12 * 1 * -1);
}

@property --OP-dotted-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-dotted-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-dotted-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-dotted-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1.2s;
}
@keyframes uxlv7nu {
  0%, 39%, 100% {
    opacity: 0;
  }
  40% {
    opacity: 1;
  }
}
@keyframes uxlv7ol {
  100%, 0% {
    background-color: var(--OP-dotted-phase1-color);
  }
  22% {
    background-color: var(--OP-dotted-phase1-color);
  }
  25% {
    background-color: var(--OP-dotted-phase2-color, var(--OP-dotted-phase1-color));
  }
  47% {
    background-color: var(--OP-dotted-phase2-color, var(--OP-dotted-phase1-color));
  }
  50% {
    background-color: var(--OP-dotted-phase3-color, var(--OP-dotted-phase1-color));
  }
  72% {
    background-color: var(--OP-dotted-phase3-color, var(--OP-dotted-phase1-color));
  }
  75% {
    background-color: var(--OP-dotted-phase4-color, var(--OP-dotted-phase1-color));
  }
  97% {
    background-color: var(--OP-dotted-phase4-color, var(--OP-dotted-phase1-color));
  }
}`);Xs(typeof window=="object"&&window)||Xs(typeof self=="object"&&self)||Xs(typeof global=="object"&&global)||(function(){return this})()||Function("return this")();Array.from({length:4},(function(a,r){return"--OP-dotted-phase".concat(r+1,"-color")}));te(`.OP-spokes-rli-bounding-box {
  --OP-spokes-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  position: relative;
  color: var(--OP-spokes-phase1-color);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator {
  width: 4.8em;
  height: 4.8em;
  display: block;
  position: relative;
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke {
  position: absolute;
  height: 1.2em;
  width: 0.4em;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto auto auto 50%;
  background-color: var(--OP-spokes-phase1-color);
  border-radius: 0.24em;
  opacity: 0;
  animation: var(--rli-animation-duration, 1.2s) var(--rli-animation-function, ease-in-out) backwards infinite uxlv7pw, calc(var(--rli-animation-duration, 1.2s) * 4) var(--rli-animation-function, ease-in-out) infinite uxlv7qn;
  transform-origin: left center;
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(1) {
  transform: rotate(calc(0 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(11 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(2) {
  transform: rotate(calc(1 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(10 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(3) {
  transform: rotate(calc(2 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(9 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(4) {
  transform: rotate(calc(3 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(8 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(5) {
  transform: rotate(calc(4 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(7 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(6) {
  transform: rotate(calc(5 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(6 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(7) {
  transform: rotate(calc(6 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(5 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(8) {
  transform: rotate(calc(7 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(4 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(9) {
  transform: rotate(calc(8 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(3 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(10) {
  transform: rotate(calc(9 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(2 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(11) {
  transform: rotate(calc(10 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(1 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator .spoke:nth-of-type(12) {
  transform: rotate(calc(11 * 360deg / 12)) translate(-50%, -1.56em);
  animation-delay: calc(0 * var(--rli-animation-duration, 1.2s) / 12 * -1);
}
.OP-spokes-rli-bounding-box .OP-spokes-indicator-text {
  mix-blend-mode: difference;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: var(--OP-spokes-phase1-color);
  z-index: -2;
}

@property --OP-spokes-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-spokes-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-spokes-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-spokes-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1.2s;
}
@keyframes uxlv7pw {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
@keyframes uxlv7qn {
  100%, 0% {
    background-color: var(--OP-spokes-phase1-color);
  }
  22% {
    background-color: var(--OP-spokes-phase1-color);
  }
  25% {
    background-color: var(--OP-spokes-phase2-color, var(--OP-spokes-phase1-color));
  }
  42% {
    background-color: var(--OP-spokes-phase2-color, var(--OP-spokes-phase1-color));
  }
  50% {
    background-color: var(--OP-spokes-phase3-color, var(--OP-spokes-phase1-color));
  }
  72% {
    background-color: var(--OP-spokes-phase3-color, var(--OP-spokes-phase1-color));
  }
  75% {
    background-color: var(--OP-spokes-phase4-color, var(--OP-spokes-phase1-color));
  }
  97% {
    background-color: var(--OP-spokes-phase4-color, var(--OP-spokes-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--OP-spokes-phase".concat(r+1,"-color")}));te(`.OP-annulus-dual-sectors-rli-bounding-box {
  --OP-annulus-dual-sectors-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  box-sizing: border-box;
  display: inline-block;
}
.OP-annulus-dual-sectors-rli-bounding-box .OP-annulus-dual-sectors-indicator {
  width: 5em;
  height: 5em;
  display: inline-block;
  position: relative;
  z-index: 0;
  color: var(--OP-annulus-dual-sectors-phase1-color);
}
.OP-annulus-dual-sectors-rli-bounding-box .OP-annulus-dual-sectors-indicator .annulus-sectors {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border-width: 0.34em;
  border-style: solid;
  border-color: var(--OP-annulus-dual-sectors-phase1-color) transparent var(--OP-annulus-dual-sectors-phase1-color) transparent;
  background-color: transparent;
  animation: var(--rli-animation-duration, 1.2s) var(--rli-animation-function, linear) infinite uxlv7ra, calc(var(--rli-animation-duration, 1.2s) * 4) var(--rli-animation-function, linear) infinite uxlv7sv;
}
.OP-annulus-dual-sectors-rli-bounding-box .OP-annulus-dual-sectors-indicator .OP-annulus-dual-sectors-text {
  mix-blend-mode: difference;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: -2;
}

@property --OP-annulus-dual-sectors-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-annulus-dual-sectors-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-annulus-dual-sectors-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-annulus-dual-sectors-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1.2s;
}
@keyframes uxlv7ra {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes uxlv7sv {
  100%, 0% {
    border-color: var(--OP-annulus-dual-sectors-phase1-color) transparent;
  }
  20% {
    border-color: var(--OP-annulus-dual-sectors-phase1-color) transparent;
  }
  25% {
    border-color: var(--OP-annulus-dual-sectors-phase2-color, var(--OP-annulus-dual-sectors-phase1-color)) transparent;
  }
  45% {
    border-color: var(--OP-annulus-dual-sectors-phase2-color, var(--OP-annulus-dual-sectors-phase1-color)) transparent;
  }
  50% {
    border-color: var(--OP-annulus-dual-sectors-phase3-color, var(--OP-annulus-dual-sectors-phase1-color)) transparent;
  }
  70% {
    border-color: var(--OP-annulus-dual-sectors-phase3-color, var(--OP-annulus-dual-sectors-phase1-color)) transparent;
  }
  75% {
    border-color: var(--OP-annulus-dual-sectors-phase4-color, var(--OP-annulus-dual-sectors-phase1-color)) transparent;
  }
  95% {
    border-color: var(--OP-annulus-dual-sectors-phase4-color, var(--OP-annulus-dual-sectors-phase1-color)) transparent;
  }
}`);Array.from({length:4},(function(a,r){return"--OP-annulus-dual-sectors-phase".concat(r+1,"-color")}));te(`.OP-annulus-sector-track-rli-bounding-box {
  --OP-annulus-track-phase1-color: rgba(50, 205, 50, 0.22);
  --OP-annulus-sector-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  display: inline-block;
}
.OP-annulus-sector-track-rli-bounding-box .OP-annulus-sector-track-indicator {
  width: 5em;
  height: 5em;
  color: var(--OP-annulus-sector-phase1-color);
  display: inline-block;
  position: relative;
  z-index: 0;
}
.OP-annulus-sector-track-rli-bounding-box .OP-annulus-sector-track-indicator .annulus-track-ring {
  width: 100%;
  height: 100%;
  border-width: 0.34em;
  border-style: solid;
  border-radius: 50%;
  box-sizing: border-box;
  border-color: var(--OP-annulus-track-phase1-color);
  border-top-color: var(--OP-annulus-sector-phase1-color);
  animation: var(--rli-animation-duration, 1s) var(--rli-animation-function, linear) infinite uxlv7rl, calc(var(--rli-animation-duration, 1s) * 4) var(--rli-animation-function, linear) infinite uxlv7tf;
}
.OP-annulus-sector-track-rli-bounding-box .OP-annulus-sector-track-indicator .OP-annulus-sector-text {
  mix-blend-mode: difference;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: -2;
}

@property --OP-annulus-track-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgba(50, 205, 50, 0.22);
}
@property --OP-annulus-track-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgba(50, 205, 50, 0.22);
}
@property --OP-annulus-track-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgba(50, 205, 50, 0.22);
}
@property --OP-annulus-track-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgba(50, 205, 50, 0.22);
}
@property --OP-annulus-sector-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-annulus-sector-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-annulus-sector-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --OP-annulus-sector-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1s;
}
@keyframes uxlv7rl {
  to {
    transform: rotate(1turn);
  }
}
@keyframes uxlv7tf {
  100%, 0% {
    border-color: var(--OP-annulus-track-phase1-color);
    border-top-color: var(--OP-annulus-sector-phase1-color);
  }
  18% {
    border-color: var(--OP-annulus-track-phase1-color);
    border-top-color: var(--OP-annulus-sector-phase1-color);
  }
  25% {
    border-color: var(--OP-annulus-track-phase2-color, var(--OP-annulus-track-phase1-color));
    border-top-color: var(--OP-annulus-sector-phase2-color, var(--OP-annulus-sector-phase1-color));
  }
  43% {
    border-color: var(--OP-annulus-track-phase2-color, var(--OP-annulus-track-phase1-color));
    border-top-color: var(--OP-annulus-sector-phase2-color, var(--OP-annulus-sector-phase1-color));
  }
  50% {
    border-color: var(--OP-annulus-track-phase3-color, var(--OP-annulus-track-phase1-color));
    border-top-color: var(--OP-annulus-sector-phase3-color, var(--OP-annulus-sector-phase1-color));
  }
  68% {
    border-color: var(--OP-annulus-track-phase3-color, var(--OP-annulus-track-phase1-color));
    border-top-color: var(--OP-annulus-sector-phase3-color, var(--OP-annulus-sector-phase1-color));
  }
  75% {
    border-color: var(--OP-annulus-track-phase4-color, var(--OP-annulus-track-phase1-color));
    border-top-color: var(--OP-annulus-sector-phase4-color, var(--OP-annulus-sector-phase1-color));
  }
  93% {
    border-color: var(--OP-annulus-track-phase4-color, var(--OP-annulus-track-phase1-color));
    border-top-color: var(--OP-annulus-sector-phase4-color, var(--OP-annulus-sector-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return["--OP-annulus-track-phase".concat(r+1,"-color"),"--OP-annulus-sector-phase".concat(r+1,"-color")]}));te(`.foursquare-rli-bounding-box {
  --four-square-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  box-sizing: border-box;
  color: var(--four-square-phase1-color);
  display: inline-block;
  overflow: hidden;
}
.foursquare-rli-bounding-box .foursquare-indicator {
  height: 5.3033008589em;
  width: 5.3033008589em;
  position: relative;
  display: block;
}
.foursquare-rli-bounding-box .foursquare-indicator .squares-container {
  position: absolute;
  z-index: 0;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  margin: auto;
  height: 2.5em;
  width: 2.5em;
  color: inherit;
  will-change: color, width, height;
  transform: rotate(45deg);
  animation: var(--rli-animation-duration, 1s) var(--rli-animation-function, cubic-bezier(0.05, 0.28, 0.79, 0.98)) infinite uxlv7dk, calc(var(--rli-animation-duration, 1s) * 4) var(--rli-animation-function, cubic-bezier(0.05, 0.28, 0.79, 0.98)) infinite uxlv7es;
}
.foursquare-rli-bounding-box .foursquare-indicator .squares-container .square {
  position: absolute;
  width: 1.25em;
  height: 1.25em;
  border-radius: 0.1875em;
  background-color: currentColor;
  animation: uxlv7dd var(--rli-animation-duration, 1s) var(--rli-animation-function, cubic-bezier(0.05, 0.28, 0.79, 0.98)) both infinite;
}
.foursquare-rli-bounding-box .foursquare-indicator .squares-container .square.square1 {
  top: 0;
  left: 0;
}
.foursquare-rli-bounding-box .foursquare-indicator .squares-container .square.square2 {
  top: 0;
  right: 0;
}
.foursquare-rli-bounding-box .foursquare-indicator .squares-container .square.square3 {
  bottom: 0;
  left: 0;
}
.foursquare-rli-bounding-box .foursquare-indicator .squares-container .square.square4 {
  bottom: 0;
  right: 0;
}

@property --four-square-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --four-square-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --four-square-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --four-square-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1s;
}
@keyframes uxlv7dk {
  0% {
    width: 2.5em;
    height: 2.5em;
  }
  10% {
    width: 2.5em;
    height: 2.5em;
  }
  50% {
    width: 3.75em;
    height: 3.75em;
  }
  90% {
    width: 2.5em;
    height: 2.5em;
  }
  100% {
    width: 2.5em;
    height: 2.5em;
  }
}
@keyframes uxlv7dd {
  0% {
    transform: rotateZ(0deg);
  }
  10% {
    transform: rotateZ(0deg);
  }
  50% {
    transform: rotateZ(90deg);
  }
  90% {
    transform: rotateZ(90deg);
  }
  100% {
    transform: rotateZ(90deg);
  }
}
@keyframes uxlv7es {
  100%, 0% {
    color: var(--four-square-phase1-color);
  }
  20% {
    color: var(--four-square-phase1-color);
  }
  25% {
    color: var(--four-square-phase2-color, var(--four-square-phase1-color));
  }
  45% {
    color: var(--four-square-phase2-color, var(--four-square-phase1-color));
  }
  50% {
    color: var(--four-square-phase3-color, var(--four-square-phase1-color));
  }
  70% {
    color: var(--four-square-phase3-color, var(--four-square-phase1-color));
  }
  75% {
    color: var(--four-square-phase4-color, var(--four-square-phase1-color));
  }
  95% {
    color: var(--four-square-phase4-color, var(--four-square-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--four-square-phase".concat(r+1,"-color")}));te(`.mosaic-rli-bounding-box {
  --mosaic-phase1-color: rgb(50, 205, 50);
  box-sizing: border-box;
  font-size: 16px;
  color: var(--mosaic-phase1-color);
}
.mosaic-rli-bounding-box .mosaic-indicator {
  width: 5em;
  height: 5em;
  color: currentColor;
  display: grid;
  gap: 0.125em;
  grid-template-columns: repeat(3, 1fr);
  grid-template-areas: "a b c" "d e f" "g h i";
  position: relative;
  z-index: 0;
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube-text {
  mix-blend-mode: difference;
  position: absolute;
  top: 105%;
  left: 50%;
  transform: translateX(-50%);
  z-index: -2;
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube {
  background-color: var(--mosaic-phase1-color);
  animation-name: uxlv7i4, uxlv7is;
  animation-duration: var(--rli-animation-duration, 1.5s), calc(var(--rli-animation-duration, 1.5s) * 4);
  animation-timing-function: var(--rli-animation-function, ease-in-out);
  animation-iteration-count: infinite;
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube1 {
  animation-delay: calc(var(--mosaic-skip-interval, 0.1s) * 2);
  grid-area: a;
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube2 {
  animation-delay: calc(var(--mosaic-skip-interval, 0.1s) * 3);
  grid-area: b;
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube3 {
  grid-area: c;
  animation-delay: calc(var(--mosaic-skip-interval, 0.1s) * 4);
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube4 {
  grid-area: d;
  animation-delay: calc(var(--mosaic-skip-interval, 0.1s) * 1);
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube5 {
  grid-area: e;
  animation-delay: calc(var(--mosaic-skip-interval, 0.1s) * 2);
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube6 {
  grid-area: f;
  animation-delay: calc(var(--mosaic-skip-interval, 0.1s) * 3);
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube7 {
  grid-area: g;
  animation-delay: 0s;
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube8 {
  grid-area: h;
  animation-delay: calc(var(--mosaic-skip-interval, 0.1s) * 1);
}
.mosaic-rli-bounding-box .mosaic-indicator .mosaic-cube9 {
  grid-area: i;
  animation-delay: calc(var(--mosaic-skip-interval, 0.1s) * 2);
}

@property --mosaic-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --mosaic-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --mosaic-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --mosaic-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1.5s;
}
@keyframes uxlv7i4 {
  0%, 60%, 100% {
    transform: scale3D(1, 1, 1);
  }
  30% {
    transform: scale3D(0, 0, 1);
  }
}
@keyframes uxlv7is {
  100%, 0% {
    background-color: var(--mosaic-phase1-color);
  }
  25% {
    background-color: var(--mosaic-phase2-color, var(--mosaic-phase1-color));
  }
  50% {
    background-color: var(--mosaic-phase3-color, var(--mosaic-phase1-color));
  }
  75% {
    background-color: var(--mosaic-phase4-color, var(--mosaic-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--mosaic-phase".concat(r+1,"-color")}));te(`.riple-rli-bounding-box {
  --riple-phase1-color: rgb(50, 205, 50);
  box-sizing: border-box;
  font-size: 16px;
  display: inline-block;
  color: var(--riple-phase1-color);
}
.riple-rli-bounding-box .riple-indicator {
  display: inline-block;
  width: 5em;
  height: 5em;
  position: relative;
  z-index: 0;
}
.riple-rli-bounding-box .riple-indicator .riple-text {
  mix-blend-mode: difference;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: -2;
}
.riple-rli-bounding-box .riple-indicator .riple {
  --border-width: 0.25em;
  position: absolute;
  border: var(--border-width) solid var(--riple-phase1-color);
  opacity: 1;
  border-radius: 50%;
  will-change: top, right, left, bottom, border-color;
  animation: var(--rli-animation-duration, 1s) var(--rli-animation-function, cubic-bezier(0, 0.2, 0.8, 1)) infinite uxlv7i1, calc(var(--rli-animation-duration, 1s) * 4) var(--rli-animation-function, cubic-bezier(0, 0.2, 0.8, 1)) infinite uxlv7io;
}
.riple-rli-bounding-box .riple-indicator .riple:nth-of-type(2) {
  animation-delay: calc(var(--rli-animation-duration, 1s) / 2 * -1);
}

@property --riple-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --riple-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --riple-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --riple-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1s;
}
@keyframes uxlv7i1 {
  0% {
    top: calc(50% - var(--border-width));
    left: calc(50% - var(--border-width));
    right: calc(50% - var(--border-width));
    bottom: calc(50% - var(--border-width));
    opacity: 0;
  }
  4.9% {
    top: calc(50% - var(--border-width));
    left: calc(50% - var(--border-width));
    right: calc(50% - var(--border-width));
    bottom: calc(50% - var(--border-width));
    opacity: 0;
  }
  5% {
    top: calc(50% - var(--border-width));
    left: calc(50% - var(--border-width));
    right: calc(50% - var(--border-width));
    bottom: calc(50% - var(--border-width));
    opacity: 1;
  }
  100% {
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    opacity: 0;
  }
}
@keyframes uxlv7io {
  100%, 0% {
    border-color: var(--riple-phase1-color);
  }
  24.9% {
    border-color: var(--riple-phase1-color);
  }
  25% {
    border-color: var(--riple-phase2-color, var(--riple-phase1-color));
  }
  49.9% {
    border-color: var(--riple-phase2-color, var(--riple-phase1-color));
  }
  50% {
    border-color: var(--riple-phase3-color, var(--riple-phase1-color));
  }
  74.9% {
    border-color: var(--riple-phase3-color, var(--riple-phase1-color));
  }
  75% {
    border-color: var(--riple-phase4-color, var(--riple-phase1-color));
  }
  99.9% {
    border-color: var(--riple-phase4-color, var(--riple-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--riple-phase".concat(r+1,"-color")}));te(`.pulsate-rli-bounding-box {
  --TD-pulsate-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  display: inline-block;
  box-sizing: border-box;
  color: var(--TD-pulsate-phase1-color);
}
.pulsate-rli-bounding-box .pulsate-indicator {
  width: 4.4em;
  height: 1.1em;
  text-align: center;
  position: relative;
  z-index: 0;
  display: flex;
  justify-content: space-between;
  flex-wrap: nowrap;
  align-items: center;
}
.pulsate-rli-bounding-box .pulsate-indicator .pulsate-dot {
  width: 1.1em;
  height: 1.1em;
  border-radius: 50%;
  background-color: var(--TD-pulsate-phase1-color);
  transform: scale(0);
  animation: var(--rli-animation-duration, 1.2s) var(--rli-animation-function, ease-in-out) var(--delay) infinite uxlv7s0, calc(var(--rli-animation-duration, 1.2s) * 4) var(--rli-animation-function, ease-in-out) var(--delay) infinite uxlv7to;
}
.pulsate-rli-bounding-box .pulsate-indicator .pulsate-dot:nth-of-type(1) {
  --delay: calc(var(--rli-animation-duration, 1.2s) * 0.15 * -1);
}
.pulsate-rli-bounding-box .pulsate-indicator .pulsate-dot:nth-of-type(2) {
  --delay: calc(var(--rli-animation-duration, 1.2s) * 0);
}
.pulsate-rli-bounding-box .pulsate-indicator .pulsate-dot:nth-of-type(3) {
  --delay: calc(var(--rli-animation-duration, 1.2s) * 0.15);
}
.pulsate-rli-bounding-box .pulsate-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 80%;
  text-transform: uppercase;
  text-align: center;
  font-size: 0.6em;
  letter-spacing: 0.5px;
  font-family: sans-serif;
  mix-blend-mode: difference;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: -2;
}

@property --TD-pulsate-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-pulsate-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-pulsate-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-pulsate-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1.2s;
}
@keyframes uxlv7s0 {
  0%, 90%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}
@keyframes uxlv7to {
  0%, 100% {
    background-color: var(--TD-pulsate-phase1-color);
  }
  24.9% {
    background-color: var(--TD-pulsate-phase1-color);
  }
  25% {
    background-color: var(--TD-pulsate-phase2-color, var(--TD-pulsate-phase1-color));
  }
  49.9% {
    background-color: var(--TD-pulsate-phase2-color, var(--TD-pulsate-phase1-color));
  }
  50% {
    background-color: var(--TD-pulsate-phase3-color, var(--TD-pulsate-phase1-color));
  }
  74.9% {
    background-color: var(--TD-pulsate-phase3-color, var(--TD-pulsate-phase1-color));
  }
  75% {
    background-color: var(--TD-pulsate-phase4-color, var(--TD-pulsate-phase1-color));
  }
  99.9% {
    background-color: var(--TD-pulsate-phase4-color, var(--TD-pulsate-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--TD-pulsate-phase".concat(r+1,"-color")}));te(`.brick-stack-rli-bounding-box {
  --TD-brick-stack-phase1-color: rgb(50, 205, 50);
  box-sizing: border-box;
  font-size: 16px;
  display: inline-block;
  color: var(--TD-brick-stack-phase1-color);
}
.brick-stack-rli-bounding-box .brick-stack-indicator {
  width: 2.8em;
  height: 2.8em;
  position: relative;
  display: block;
  margin: 0 auto;
}
.brick-stack-rli-bounding-box .brick-stack {
  width: 100%;
  height: 100%;
  background: radial-gradient(circle closest-side, currentColor 0% 95%, rgba(0, 0, 0, 0) calc(95% + 1px)) 0 0/40% 40% no-repeat, radial-gradient(circle closest-side, currentColor 0% 95%, rgba(0, 0, 0, 0) calc(95% + 1px)) 0 100%/40% 40% no-repeat, radial-gradient(circle closest-side, currentColor 0% 95%, rgba(0, 0, 0, 0) calc(95% + 1px)) 100% 100%/40% 40% no-repeat;
  animation: var(--rli-animation-duration, 1s) var(--rli-animation-function, ease-out) infinite uxlv7tu, calc(var(--rli-animation-duration, 1s) * 4) var(--rli-animation-function, ease-out) infinite uxlv7us;
}

@property --TD-brick-stack-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-brick-stack-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-brick-stack-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-brick-stack-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1s;
}
@keyframes uxlv7tu {
  0% {
    background-position: 0 0, 0 100%, 100% 100%;
  }
  25% {
    background-position: 100% 0, 0 100%, 100% 100%;
  }
  50% {
    background-position: 100% 0, 0 0, 100% 100%;
  }
  75% {
    background-position: 100% 0, 0 0, 0 100%;
  }
  100% {
    background-position: 100% 100%, 0 0, 0 100%;
  }
}
@keyframes uxlv7us {
  100%, 0% {
    color: var(--TD-brick-stack-phase1-color);
  }
  20% {
    color: var(--TD-brick-stack-phase1-color);
  }
  25% {
    color: var(--TD-brick-stack-phase2-color, var(--TD-brick-stack-phase1-color));
  }
  45% {
    color: var(--TD-brick-stack-phase2-color, var(--TD-brick-stack-phase1-color));
  }
  50% {
    color: var(--TD-brick-stack-phase3-color, var(--TD-brick-stack-phase1-color));
  }
  70% {
    color: var(--TD-brick-stack-phase3-color, var(--TD-brick-stack-phase1-color));
  }
  75% {
    color: var(--TD-brick-stack-phase4-color, var(--TD-brick-stack-phase1-color));
  }
  95% {
    color: var(--TD-brick-stack-phase4-color, var(--TD-brick-stack-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--TD-brick-stack-phase".concat(r+1,"-color")}));te(`.bob-rli-bounding-box {
  --TD-bob-phase1-color: rgb(50, 205, 50);
  box-sizing: border-box;
  font-size: 16px;
  display: inline-block;
  color: var(--TD-bob-phase1-color);
}
.bob-rli-bounding-box .bob-indicator {
  width: 4.4em;
  height: 2.2em;
  position: relative;
  display: block;
  margin: 0 auto;
}
.bob-rli-bounding-box .bob-indicator .bobbing,
.bob-rli-bounding-box .bob-indicator .bobbing::before,
.bob-rli-bounding-box .bob-indicator .bobbing::after {
  width: 1.1em;
  height: 100%;
  display: grid;
  animation: var(--rli-animation-duration, 1.2s) var(--rli-animation-function, linear) var(--delay) infinite uxlv7u0, calc(var(--rli-animation-duration, 1.2s) * 4) var(--rli-animation-function, linear) var(--delay) infinite uxlv7vq;
}
.bob-rli-bounding-box .bob-indicator .bobbing::before,
.bob-rli-bounding-box .bob-indicator .bobbing::after {
  content: "";
  grid-area: 1/1;
}
.bob-rli-bounding-box .bob-indicator .bobbing {
  --delay: calc(var(--rli-animation-duration, 1.2s) * 0.12 * -1);
  background: radial-gradient(circle closest-side at center, currentColor 0% 92%, rgba(0, 0, 0, 0) calc(92% + 1px)) 50% 50%/100% 50% no-repeat;
}
.bob-rli-bounding-box .bob-indicator .bobbing::before {
  --delay: calc(var(--rli-animation-duration, 1.2s) * 0);
  transform: translateX(150%);
  background: radial-gradient(circle closest-side at center, currentColor 0% 92%, rgba(0, 0, 0, 0) calc(92% + 1px)) 50% 50%/100% 50% no-repeat;
}
.bob-rli-bounding-box .bob-indicator .bobbing::after {
  --delay: calc(var(--rli-animation-duration, 1.2s) * 0.12);
  transform: translateX(300%);
  background: radial-gradient(circle closest-side at center, currentColor 0% 92%, rgba(0, 0, 0, 0) calc(92% + 1px)) 50% 50%/100% 50% no-repeat;
}

@property --TD-bob-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-bob-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-bob-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-bob-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1.2s;
}
@keyframes uxlv7u0 {
  100%, 0% {
    background-position: 50% 50%;
  }
  15% {
    background-position: 50% 10%;
  }
  30% {
    background-position: 50% 100%;
  }
  40% {
    background-position: 50% 0%;
  }
  50% {
    background-position: 50% 90%;
  }
  70% {
    background-position: 50% 10%;
  }
  98% {
    background-position: 50% 50%;
  }
}
@keyframes uxlv7vq {
  100%, 0% {
    color: var(--TD-bob-phase1-color);
  }
  22% {
    color: var(--TD-bob-phase1-color);
  }
  25% {
    color: var(--TD-bob-phase2-color, var(--TD-bob-phase1-color));
  }
  47% {
    color: var(--TD-bob-phase2-color, var(--TD-bob-phase1-color));
  }
  50% {
    color: var(--TD-bob-phase3-color, var(--TD-bob-phase1-color));
  }
  72% {
    color: var(--TD-bob-phase3-color, var(--TD-bob-phase1-color));
  }
  75% {
    color: var(--TD-bob-phase4-color, var(--TD-bob-phase1-color));
  }
  97% {
    color: var(--TD-bob-phase4-color, var(--TD-bob-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--TD-bob-phase".concat(r+1,"-color")}));te(`.bounce-rli-bounding-box {
  --TD-bounce-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  color: var(--TD-bounce-phase1-color);
  display: inline-block;
  padding-bottom: 0.25125em;
}
.bounce-rli-bounding-box .wrapper {
  --dot1-delay: 0s;
  --dot1-x-offset: 0.55em;
  --dot2-delay: calc((var(--rli-animation-duration, 0.5s) + var(--rli-animation-duration, 0.5s) * 0.75) * -1);
  --dot2-x-offset: 2.2em;
  --dot3-delay: calc((var(--rli-animation-duration, 0.5s) + var(--rli-animation-duration, 0.5s) * 0.5) * -1);
  --dot3-x-offset: 3.85em;
  width: 5.5em;
  height: 3.125em;
  position: relative;
  display: block;
  margin: 0 auto;
}
.bounce-rli-bounding-box .wrapper .group {
  display: block;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}
.bounce-rli-bounding-box .wrapper .group .dot {
  width: 1.1em;
  height: 1.1em;
  position: absolute;
  border-radius: 50%;
  background-color: var(--TD-bounce-phase1-color);
  transform-origin: 50%;
  animation: var(--rli-animation-duration, 0.5s) var(--rli-animation-function, cubic-bezier(0.74, 0.1, 0.74, 1)) alternate infinite uxlv7wc, calc(var(--rli-animation-duration, 0.5s) * 4) var(--rli-animation-function, cubic-bezier(0.74, 0.1, 0.74, 1)) infinite uxlv7x6;
}
.bounce-rli-bounding-box .wrapper .group .dot:nth-of-type(1) {
  left: var(--dot1-x-offset);
  animation-delay: var(--dot1-delay), 0s;
}
.bounce-rli-bounding-box .wrapper .group .dot:nth-of-type(2) {
  left: var(--dot2-x-offset);
  animation-delay: var(--dot2-delay), 0s;
}
.bounce-rli-bounding-box .wrapper .group .dot:nth-of-type(3) {
  left: var(--dot3-x-offset);
  animation-delay: var(--dot3-delay), 0s;
}
.bounce-rli-bounding-box .wrapper .group .shadow {
  width: 1.1em;
  height: 0.22em;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.5);
  position: absolute;
  top: 101%;
  transform-origin: 50%;
  z-index: -1;
  filter: blur(1px);
  animation: var(--rli-animation-duration, 0.5s) var(--rli-animation-function, cubic-bezier(0.74, 0.1, 0.74, 1)) alternate infinite uxlv7ww;
}
.bounce-rli-bounding-box .wrapper .group .shadow:nth-of-type(1) {
  left: var(--dot1-x-offset);
  animation-delay: var(--dot1-delay);
}
.bounce-rli-bounding-box .wrapper .group .shadow:nth-of-type(2) {
  left: var(--dot2-x-offset);
  animation-delay: var(--dot2-delay);
}
.bounce-rli-bounding-box .wrapper .group .shadow:nth-of-type(3) {
  left: var(--dot3-x-offset);
  animation-delay: var(--dot3-delay);
}

@property --TD-bounce-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-bounce-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-bounce-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --TD-bounce-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 0.5s;
}
@keyframes uxlv7wc {
  0% {
    top: 0%;
  }
  60% {
    height: 1.25em;
    border-radius: 50%;
    transform: scaleX(1);
  }
  100% {
    top: 100%;
    height: 0.22em;
    transform: scaleX(1.5);
    filter: blur(0.4px);
  }
}
@keyframes uxlv7ww {
  0% {
    transform: scaleX(0.2);
    opacity: 0.2;
  }
  60% {
    opacity: 0.4;
  }
  100% {
    transform: scaleX(1.5);
    opacity: 0.6;
  }
}
@keyframes uxlv7x6 {
  0%, 100% {
    background-color: var(--TD-bounce-phase1-color);
  }
  20% {
    background-color: var(--TD-bounce-phase1-color);
  }
  25% {
    background-color: var(--TD-bounce-phase2-color, var(--TD-bounce-phase1-color));
  }
  45% {
    background-color: var(--TD-bounce-phase2-color, var(--TD-bounce-phase1-color));
  }
  50% {
    background-color: var(--TD-bounce-phase3-color, var(--TD-bounce-phase1-color));
  }
  70% {
    background-color: var(--TD-bounce-phase3-color, var(--TD-bounce-phase1-color));
  }
  75% {
    background-color: var(--TD-bounce-phase4-color, var(--TD-bounce-phase1-color));
  }
  95% {
    background-color: var(--TD-bounce-phase4-color, var(--TD-bounce-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--TD-bounce-phase".concat(r+1,"-color")}));te(`.blink-blur-rli-bounding-box {
  --shape-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  color: var(--shape-phase1-color);
}
.blink-blur-rli-bounding-box .blink-blur-indicator {
  isolation: isolate;
  display: flex;
  flex-direction: row;
  -moz-column-gap: 0.4em;
       column-gap: 0.4em;
}
.blink-blur-rli-bounding-box .blink-blur-indicator .blink-blur-shape {
  --x-deg: -20deg;
  width: 1.8em;
  height: 2.25em;
  border-radius: 0.25em;
  color: inherit;
  transform: skewX(var(--x-deg));
  background-color: var(--shape-phase1-color);
  animation-name: uxlv7id, uxlv7jl;
  animation-duration: var(--rli-animation-duration, 1.2s), calc(var(--rli-animation-duration, 1.2s) * 4);
  animation-timing-function: var(--rli-animation-function, ease-in);
  animation-iteration-count: infinite;
}
.blink-blur-rli-bounding-box .blink-blur-indicator .blink-blur-shape.blink-blur-shape1 {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) * 0.5 * -1);
}
.blink-blur-rli-bounding-box .blink-blur-indicator .blink-blur-shape.blink-blur-shape2 {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) * 0.4 * -1);
}
.blink-blur-rli-bounding-box .blink-blur-indicator .blink-blur-shape.blink-blur-shape3 {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) * 0.3 * -1);
}
.blink-blur-rli-bounding-box .blink-blur-indicator .blink-blur-shape.blink-blur-shape4 {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) * 0.2 * -1);
}
.blink-blur-rli-bounding-box .blink-blur-indicator .blink-blur-shape.blink-blur-shape5 {
  animation-delay: calc(var(--rli-animation-duration, 1.2s) * 0.1 * -1);
}

@property --shape-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --shape-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --shape-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --shape-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 1.2s;
}
@keyframes uxlv7id {
  100%, 0% {
    opacity: 0.3;
    filter: blur(0.0675em) drop-shadow(0 0 0.0625em);
    transform: skewX(var(--x-deg)) scale(1.2, 1.45);
  }
  39% {
    opacity: 0.8;
  }
  40%, 41%, 42% {
    opacity: 0;
  }
  43% {
    opacity: 0.8;
  }
  50% {
    opacity: 1;
    filter: blur(0em) drop-shadow(0 0 0em);
    transform: skewX(var(--x-deg)) scale(1, 1);
  }
}
@keyframes uxlv7jl {
  100%, 0% {
    color: var(--shape-phase1-color);
    background-color: var(--shape-phase1-color);
  }
  25% {
    color: var(--shape-phase2-color, var(--shape-phase1-color));
    background-color: var(--shape-phase2-color, var(--shape-phase1-color));
  }
  50% {
    color: var(--shape-phase3-color, var(--shape-phase1-color));
    background-color: var(--shape-phase3-color, var(--shape-phase1-color));
  }
  75% {
    color: var(--shape-phase4-color, var(--shape-phase1-color));
    background-color: var(--shape-phase4-color, var(--shape-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--shape-phase".concat(r+1,"-color")}));te(`.trophy-spin-rli-bounding-box {
  --trophySpin-phase1-color: rgb(50, 205, 50);
  box-sizing: border-box;
  font-size: 16px;
  position: relative;
  isolation: isolate;
  color: var(--trophySpin-phase1-color);
}
.trophy-spin-rli-bounding-box .trophy-spin-indicator {
  width: 4em;
  perspective: 1000px;
  transform-style: preserve-3d;
  display: block;
  margin: 0 auto;
}
.trophy-spin-rli-bounding-box .trophy-spin-indicator .blade {
  display: block;
  width: 4em;
  height: 0.5em;
  background: var(--trophySpin-phase1-color);
  animation: uxlv7ki var(--rli-animation-duration, 2.5s) var(--rli-animation-function, linear) infinite, uxlv7l2 calc(var(--rli-animation-duration, 2.5s) * 0.5) var(--rli-animation-function, linear) infinite, uxlv7ly calc(var(--rli-animation-duration, 2.5s) * 4) var(--rli-animation-function, linear) infinite;
}
.trophy-spin-rli-bounding-box .trophy-spin-indicator .blade:nth-of-type(8) {
  animation-delay: calc(var(--rli-animation-duration, 2.5s) / 2 / 8 * 0 * -1);
}
.trophy-spin-rli-bounding-box .trophy-spin-indicator .blade:nth-of-type(7) {
  animation-delay: calc(var(--rli-animation-duration, 2.5s) / 2 / 8 * 1 * -1);
}
.trophy-spin-rli-bounding-box .trophy-spin-indicator .blade:nth-of-type(6) {
  animation-delay: calc(var(--rli-animation-duration, 2.5s) / 2 / 8 * 2 * -1);
}
.trophy-spin-rli-bounding-box .trophy-spin-indicator .blade:nth-of-type(5) {
  animation-delay: calc(var(--rli-animation-duration, 2.5s) / 2 / 8 * 3 * -1);
}
.trophy-spin-rli-bounding-box .trophy-spin-indicator .blade:nth-of-type(4) {
  animation-delay: calc(var(--rli-animation-duration, 2.5s) / 2 / 8 * 4 * -1);
}
.trophy-spin-rli-bounding-box .trophy-spin-indicator .blade:nth-of-type(3) {
  animation-delay: calc(var(--rli-animation-duration, 2.5s) / 2 / 8 * 5 * -1);
}
.trophy-spin-rli-bounding-box .trophy-spin-indicator .blade:nth-of-type(2) {
  animation-delay: calc(var(--rli-animation-duration, 2.5s) / 2 / 8 * 6 * -1);
}
.trophy-spin-rli-bounding-box .trophy-spin-indicator .blade:nth-of-type(1) {
  animation-delay: calc(var(--rli-animation-duration, 2.5s) / 2 / 8 * 7 * -1);
}

@property --trophySpin-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --trophySpin-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --trophySpin-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --trophySpin-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 2.5s;
}
@keyframes uxlv7ki {
  to {
    transform: rotateY(1turn) rotateX(-25deg);
  }
}
@keyframes uxlv7l2 {
  100%, 0% {
    filter: brightness(1);
    opacity: 1;
  }
  15% {
    filter: brightness(1);
  }
  25% {
    opacity: 0.96;
  }
  30% {
    filter: brightness(0.92);
  }
  50% {
    filter: brightness(0.7);
    opacity: 1;
  }
  75% {
    filter: brightness(0.92);
    opacity: 0.96;
  }
  90% {
    filter: brightness(1);
  }
}
@keyframes uxlv7ly {
  100%, 0% {
    background-color: var(--trophySpin-phase1-color);
  }
  18% {
    background-color: var(--trophySpin-phase1-color);
  }
  25% {
    background-color: var(--trophySpin-phase2-color, var(--trophySpin-phase1-color));
  }
  43% {
    background-color: var(--trophySpin-phase2-color, var(--trophySpin-phase1-color));
  }
  50% {
    background-color: var(--trophySpin-phase3-color, var(--trophySpin-phase1-color));
  }
  68% {
    background-color: var(--trophySpin-phase3-color, var(--trophySpin-phase1-color));
  }
  75% {
    background-color: var(--trophySpin-phase4-color, var(--trophySpin-phase1-color));
  }
  93% {
    background-color: var(--trophySpin-phase4-color, var(--trophySpin-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--trophySpin-phase".concat(r+1,"-color")}));te(`.slab-rli-bounding-box {
  --slab-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  color: var(--slab-phase1-color);
  position: relative;
}
.slab-rli-bounding-box .slab-indicator {
  position: relative;
  display: block;
  width: 7em;
  height: 4em;
  margin: 0 auto;
  overflow: hidden;
}
.slab-rli-bounding-box .slab-indicator .slabs-wrapper {
  width: 4em;
  height: 4em;
  transform: perspective(15em) rotateX(66deg) rotateZ(-25deg);
  transform-style: preserve-3d;
  transform-origin: 50% 100%;
  display: block;
  position: absolute;
  bottom: 0;
  right: 0;
}
.slab-rli-bounding-box .slab-indicator .slabs-wrapper .slab {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--slab-phase1-color);
  opacity: 0;
  box-shadow: -0.08em 0.15em 0 rgba(0, 0, 0, 0.45);
  transform-origin: 0% 0%;
  animation: calc(var(--rli-animation-duration-unitless, 3) * 1s) var(--rli-animation-function, linear) infinite uxlv7md, calc(var(--rli-animation-duration-unitless, 3) * 4s) var(--rli-animation-function, linear) infinite uxlv7n0;
}
.slab-rli-bounding-box .slab-indicator .slabs-wrapper .slab:nth-child(1) {
  animation-delay: calc(4 / (16 / var(--rli-animation-duration-unitless, 3)) * 3 * -1 * 1s);
}
.slab-rli-bounding-box .slab-indicator .slabs-wrapper .slab:nth-child(2) {
  animation-delay: calc(4 / (16 / var(--rli-animation-duration-unitless, 3)) * 2 * -1 * 1s);
}
.slab-rli-bounding-box .slab-indicator .slabs-wrapper .slab:nth-child(3) {
  animation-delay: calc(4 / (16 / var(--rli-animation-duration-unitless, 3)) * -1 * 1s);
}
.slab-rli-bounding-box .slab-indicator .slabs-wrapper .slab:nth-child(4) {
  animation-delay: 0s;
}

@property --slab-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --slab-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --slab-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --slab-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration-unitless {
  syntax: "<number>";
  inherits: true;
  initial-value: 3;
}
@keyframes uxlv7md {
  0% {
    transform: translateY(0) rotateX(30deg);
    opacity: 0;
  }
  10% {
    transform: translateY(-40%) rotateX(0deg);
    opacity: 1;
  }
  25% {
    opacity: 1;
  }
  100% {
    transform: translateY(-400%) rotateX(0deg);
    opacity: 0;
  }
}
@keyframes uxlv7n0 {
  100%, 0% {
    background-color: var(--slab-phase1-color);
  }
  24.9% {
    background-color: var(--slab-phase1-color);
  }
  25% {
    background-color: var(--slab-phase2-color, var(--slab-phase1-color));
  }
  49.9% {
    background-color: var(--slab-phase2-color, var(--slab-phase1-color));
  }
  50% {
    background-color: var(--slab-phase3-color, var(--slab-phase1-color));
  }
  74.9% {
    background-color: var(--slab-phase3-color, var(--slab-phase1-color));
  }
  75% {
    background-color: var(--slab-phase4-color, var(--slab-phase1-color));
  }
  99.9% {
    background-color: var(--slab-phase4-color, var(--slab-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--slab-phase".concat(r+1,"-color")}));te(`.lifeline-rli-bounding-box {
  --life-line-phase1-color: rgb(50, 205, 50);
  font-size: 16px;
  isolation: isolate;
  color: var(--life-line-phase1-color);
}
.lifeline-rli-bounding-box .lifeline-indicator {
  position: relative;
  text-align: center;
}
.lifeline-rli-bounding-box .lifeline-indicator path.rli-lifeline {
  stroke-dasharray: 474.7616760254 30.3039367676;
  animation: var(--rli-animation-duration, 2s) var(--rli-animation-function, linear) infinite uxlv7k3, calc(var(--rli-animation-duration, 2s) * 4) var(--rli-animation-function, linear) infinite uxlv7kg;
}
.lifeline-rli-bounding-box .lifeline-text {
  color: currentColor;
  mix-blend-mode: difference;
  width: unset;
  display: block;
}

@property --life-line-phase1-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --life-line-phase2-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --life-line-phase3-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --life-line-phase4-color {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(50, 205, 50);
}
@property --rli-animation-duration {
  syntax: "<time>";
  inherits: true;
  initial-value: 2s;
}
@keyframes uxlv7k3 {
  to {
    stroke-dashoffset: -1010.1312255859;
  }
}
@keyframes uxlv7kg {
  100%, 0% {
    color: var(--life-line-phase1-color);
  }
  20% {
    color: var(--life-line-phase1-color);
  }
  25% {
    color: var(--life-line-phase2-color, var(--life-line-phase1-color));
  }
  45% {
    color: var(--life-line-phase2-color, var(--life-line-phase1-color));
  }
  50% {
    color: var(--life-line-phase3-color, var(--life-line-phase1-color));
  }
  70% {
    color: var(--life-line-phase3-color, var(--life-line-phase1-color));
  }
  75% {
    color: var(--life-line-phase4-color, var(--life-line-phase1-color));
  }
  95% {
    color: var(--life-line-phase4-color, var(--life-line-phase1-color));
  }
}`);Array.from({length:4},(function(a,r){return"--life-line-phase".concat(r+1,"-color")}));function xb(a,r){return function(){return a.apply(r,arguments)}}const{toString:cS}=Object.prototype,{getPrototypeOf:_f}=Object,{iterator:ou,toStringTag:Sb}=Symbol,uu=(a=>r=>{const i=cS.call(r);return a[i]||(a[i]=i.slice(8,-1).toLowerCase())})(Object.create(null)),an=a=>(a=a.toLowerCase(),r=>uu(r)===a),cu=a=>r=>typeof r===a,{isArray:Ql}=Array,Yl=cu("undefined");function oi(a){return a!==null&&!Yl(a)&&a.constructor!==null&&!Yl(a.constructor)&&Ee(a.constructor.isBuffer)&&a.constructor.isBuffer(a)}const Ob=an("ArrayBuffer");function sS(a){let r;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?r=ArrayBuffer.isView(a):r=a&&a.buffer&&Ob(a.buffer),r}const fS=cu("string"),Ee=cu("function"),Eb=cu("number"),ui=a=>a!==null&&typeof a=="object",dS=a=>a===!0||a===!1,Yo=a=>{if(uu(a)!=="object")return!1;const r=_f(a);return(r===null||r===Object.prototype||Object.getPrototypeOf(r)===null)&&!(Sb in a)&&!(ou in a)},pS=a=>{if(!ui(a)||oi(a))return!1;try{return Object.keys(a).length===0&&Object.getPrototypeOf(a)===Object.prototype}catch{return!1}},hS=an("Date"),mS=an("File"),vS=a=>!!(a&&typeof a.uri<"u"),bS=a=>a&&typeof a.getParts<"u",gS=an("Blob"),yS=an("FileList"),xS=a=>ui(a)&&Ee(a.pipe);function SS(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const C0=SS(),D0=typeof C0.FormData<"u"?C0.FormData:void 0,OS=a=>{let r;return a&&(D0&&a instanceof D0||Ee(a.append)&&((r=uu(a))==="formdata"||r==="object"&&Ee(a.toString)&&a.toString()==="[object FormData]"))},ES=an("URLSearchParams"),[TS,AS,wS,RS]=["ReadableStream","Request","Response","Headers"].map(an),CS=a=>a.trim?a.trim():a.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function ci(a,r,{allOwnKeys:i=!1}={}){if(a===null||typeof a>"u")return;let o,s;if(typeof a!="object"&&(a=[a]),Ql(a))for(o=0,s=a.length;o<s;o++)r.call(null,a[o],o,a);else{if(oi(a))return;const f=i?Object.getOwnPropertyNames(a):Object.keys(a),p=f.length;let m;for(o=0;o<p;o++)m=f[o],r.call(null,a[m],m,a)}}function Tb(a,r){if(oi(a))return null;r=r.toLowerCase();const i=Object.keys(a);let o=i.length,s;for(;o-- >0;)if(s=i[o],r===s.toLowerCase())return s;return null}const Ya=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Ab=a=>!Yl(a)&&a!==Ya;function ef(){const{caseless:a,skipUndefined:r}=Ab(this)&&this||{},i={},o=(s,f)=>{if(f==="__proto__"||f==="constructor"||f==="prototype")return;const p=a&&Tb(i,f)||f;Yo(i[p])&&Yo(s)?i[p]=ef(i[p],s):Yo(s)?i[p]=ef({},s):Ql(s)?i[p]=s.slice():(!r||!Yl(s))&&(i[p]=s)};for(let s=0,f=arguments.length;s<f;s++)arguments[s]&&ci(arguments[s],o);return i}const DS=(a,r,i,{allOwnKeys:o}={})=>(ci(r,(s,f)=>{i&&Ee(s)?Object.defineProperty(a,f,{value:xb(s,i),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(a,f,{value:s,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:o}),a),NS=a=>(a.charCodeAt(0)===65279&&(a=a.slice(1)),a),_S=(a,r,i,o)=>{a.prototype=Object.create(r.prototype,o),Object.defineProperty(a.prototype,"constructor",{value:a,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(a,"super",{value:r.prototype}),i&&Object.assign(a.prototype,i)},MS=(a,r,i,o)=>{let s,f,p;const m={};if(r=r||{},a==null)return r;do{for(s=Object.getOwnPropertyNames(a),f=s.length;f-- >0;)p=s[f],(!o||o(p,a,r))&&!m[p]&&(r[p]=a[p],m[p]=!0);a=i!==!1&&_f(a)}while(a&&(!i||i(a,r))&&a!==Object.prototype);return r},zS=(a,r,i)=>{a=String(a),(i===void 0||i>a.length)&&(i=a.length),i-=r.length;const o=a.indexOf(r,i);return o!==-1&&o===i},jS=a=>{if(!a)return null;if(Ql(a))return a;let r=a.length;if(!Eb(r))return null;const i=new Array(r);for(;r-- >0;)i[r]=a[r];return i},US=(a=>r=>a&&r instanceof a)(typeof Uint8Array<"u"&&_f(Uint8Array)),kS=(a,r)=>{const o=(a&&a[ou]).call(a);let s;for(;(s=o.next())&&!s.done;){const f=s.value;r.call(a,f[0],f[1])}},BS=(a,r)=>{let i;const o=[];for(;(i=a.exec(r))!==null;)o.push(i);return o},HS=an("HTMLFormElement"),qS=a=>a.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(i,o,s){return o.toUpperCase()+s}),N0=(({hasOwnProperty:a})=>(r,i)=>a.call(r,i))(Object.prototype),LS=an("RegExp"),wb=(a,r)=>{const i=Object.getOwnPropertyDescriptors(a),o={};ci(i,(s,f)=>{let p;(p=r(s,f,a))!==!1&&(o[f]=p||s)}),Object.defineProperties(a,o)},YS=a=>{wb(a,(r,i)=>{if(Ee(a)&&["arguments","caller","callee"].indexOf(i)!==-1)return!1;const o=a[i];if(Ee(o)){if(r.enumerable=!1,"writable"in r){r.writable=!1;return}r.set||(r.set=()=>{throw Error("Can not rewrite read-only method '"+i+"'")})}})},XS=(a,r)=>{const i={},o=s=>{s.forEach(f=>{i[f]=!0})};return Ql(a)?o(a):o(String(a).split(r)),i},GS=()=>{},QS=(a,r)=>a!=null&&Number.isFinite(a=+a)?a:r;function VS(a){return!!(a&&Ee(a.append)&&a[Sb]==="FormData"&&a[ou])}const ZS=a=>{const r=new Array(10),i=(o,s)=>{if(ui(o)){if(r.indexOf(o)>=0)return;if(oi(o))return o;if(!("toJSON"in o)){r[s]=o;const f=Ql(o)?[]:{};return ci(o,(p,m)=>{const v=i(p,s+1);!Yl(v)&&(f[m]=v)}),r[s]=void 0,f}}return o};return i(a,0)},KS=an("AsyncFunction"),$S=a=>a&&(ui(a)||Ee(a))&&Ee(a.then)&&Ee(a.catch),Rb=((a,r)=>a?setImmediate:r?((i,o)=>(Ya.addEventListener("message",({source:s,data:f})=>{s===Ya&&f===i&&o.length&&o.shift()()},!1),s=>{o.push(s),Ya.postMessage(i,"*")}))(`axios@${Math.random()}`,[]):i=>setTimeout(i))(typeof setImmediate=="function",Ee(Ya.postMessage)),JS=typeof queueMicrotask<"u"?queueMicrotask.bind(Ya):typeof process<"u"&&process.nextTick||Rb,FS=a=>a!=null&&Ee(a[ou]),U={isArray:Ql,isArrayBuffer:Ob,isBuffer:oi,isFormData:OS,isArrayBufferView:sS,isString:fS,isNumber:Eb,isBoolean:dS,isObject:ui,isPlainObject:Yo,isEmptyObject:pS,isReadableStream:TS,isRequest:AS,isResponse:wS,isHeaders:RS,isUndefined:Yl,isDate:hS,isFile:mS,isReactNativeBlob:vS,isReactNative:bS,isBlob:gS,isRegExp:LS,isFunction:Ee,isStream:xS,isURLSearchParams:ES,isTypedArray:US,isFileList:yS,forEach:ci,merge:ef,extend:DS,trim:CS,stripBOM:NS,inherits:_S,toFlatObject:MS,kindOf:uu,kindOfTest:an,endsWith:zS,toArray:jS,forEachEntry:kS,matchAll:BS,isHTMLForm:HS,hasOwnProperty:N0,hasOwnProp:N0,reduceDescriptors:wb,freezeMethods:YS,toObjectSet:XS,toCamelCase:qS,noop:GS,toFiniteNumber:QS,findKey:Tb,global:Ya,isContextDefined:Ab,isSpecCompliantForm:VS,toJSONObject:ZS,isAsyncFn:KS,isThenable:$S,setImmediate:Rb,asap:JS,isIterable:FS};let ft=class Cb extends Error{static from(r,i,o,s,f,p){const m=new Cb(r.message,i||r.code,o,s,f);return m.cause=r,m.name=r.name,r.status!=null&&m.status==null&&(m.status=r.status),p&&Object.assign(m,p),m}constructor(r,i,o,s,f){super(r),Object.defineProperty(this,"message",{value:r,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,i&&(this.code=i),o&&(this.config=o),s&&(this.request=s),f&&(this.response=f,this.status=f.status)}toJSON(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:U.toJSONObject(this.config),code:this.code,status:this.status}}};ft.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";ft.ERR_BAD_OPTION="ERR_BAD_OPTION";ft.ECONNABORTED="ECONNABORTED";ft.ETIMEDOUT="ETIMEDOUT";ft.ERR_NETWORK="ERR_NETWORK";ft.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";ft.ERR_DEPRECATED="ERR_DEPRECATED";ft.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";ft.ERR_BAD_REQUEST="ERR_BAD_REQUEST";ft.ERR_CANCELED="ERR_CANCELED";ft.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";ft.ERR_INVALID_URL="ERR_INVALID_URL";const PS=null;function nf(a){return U.isPlainObject(a)||U.isArray(a)}function Db(a){return U.endsWith(a,"[]")?a.slice(0,-2):a}function Gs(a,r,i){return a?a.concat(r).map(function(s,f){return s=Db(s),!i&&f?"["+s+"]":s}).join(i?".":""):r}function WS(a){return U.isArray(a)&&!a.some(nf)}const IS=U.toFlatObject(U,{},null,function(r){return/^is[A-Z]/.test(r)});function su(a,r,i){if(!U.isObject(a))throw new TypeError("target must be an object");r=r||new FormData,i=U.toFlatObject(i,{metaTokens:!0,dots:!1,indexes:!1},!1,function(T,A){return!U.isUndefined(A[T])});const o=i.metaTokens,s=i.visitor||g,f=i.dots,p=i.indexes,v=(i.Blob||typeof Blob<"u"&&Blob)&&U.isSpecCompliantForm(r);if(!U.isFunction(s))throw new TypeError("visitor must be a function");function h(S){if(S===null)return"";if(U.isDate(S))return S.toISOString();if(U.isBoolean(S))return S.toString();if(!v&&U.isBlob(S))throw new ft("Blob is not supported. Use a Buffer instead.");return U.isArrayBuffer(S)||U.isTypedArray(S)?v&&typeof Blob=="function"?new Blob([S]):Buffer.from(S):S}function g(S,T,A){let Q=S;if(U.isReactNative(r)&&U.isReactNativeBlob(S))return r.append(Gs(A,T,f),h(S)),!1;if(S&&!A&&typeof S=="object"){if(U.endsWith(T,"{}"))T=o?T:T.slice(0,-2),S=JSON.stringify(S);else if(U.isArray(S)&&WS(S)||(U.isFileList(S)||U.endsWith(T,"[]"))&&(Q=U.toArray(S)))return T=Db(T),Q.forEach(function(q,G){!(U.isUndefined(q)||q===null)&&r.append(p===!0?Gs([T],G,f):p===null?T:T+"[]",h(q))}),!1}return nf(S)?!0:(r.append(Gs(A,T,f),h(S)),!1)}const y=[],R=Object.assign(IS,{defaultVisitor:g,convertValue:h,isVisitable:nf});function j(S,T){if(!U.isUndefined(S)){if(y.indexOf(S)!==-1)throw Error("Circular reference detected in "+T.join("."));y.push(S),U.forEach(S,function(Q,J){(!(U.isUndefined(Q)||Q===null)&&s.call(r,Q,U.isString(J)?J.trim():J,T,R))===!0&&j(Q,T?T.concat(J):[J])}),y.pop()}}if(!U.isObject(a))throw new TypeError("data must be an object");return j(a),r}function _0(a){const r={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(a).replace(/[!'()~]|%20|%00/g,function(o){return r[o]})}function Mf(a,r){this._pairs=[],a&&su(a,this,r)}const Nb=Mf.prototype;Nb.append=function(r,i){this._pairs.push([r,i])};Nb.toString=function(r){const i=r?function(o){return r.call(this,o,_0)}:_0;return this._pairs.map(function(s){return i(s[0])+"="+i(s[1])},"").join("&")};function tO(a){return encodeURIComponent(a).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function _b(a,r,i){if(!r)return a;const o=i&&i.encode||tO,s=U.isFunction(i)?{serialize:i}:i,f=s&&s.serialize;let p;if(f?p=f(r,s):p=U.isURLSearchParams(r)?r.toString():new Mf(r,s).toString(o),p){const m=a.indexOf("#");m!==-1&&(a=a.slice(0,m)),a+=(a.indexOf("?")===-1?"?":"&")+p}return a}class M0{constructor(){this.handlers=[]}use(r,i,o){return this.handlers.push({fulfilled:r,rejected:i,synchronous:o?o.synchronous:!1,runWhen:o?o.runWhen:null}),this.handlers.length-1}eject(r){this.handlers[r]&&(this.handlers[r]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(r){U.forEach(this.handlers,function(o){o!==null&&r(o)})}}const zf={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0},eO=typeof URLSearchParams<"u"?URLSearchParams:Mf,nO=typeof FormData<"u"?FormData:null,aO=typeof Blob<"u"?Blob:null,lO={isBrowser:!0,classes:{URLSearchParams:eO,FormData:nO,Blob:aO},protocols:["http","https","file","blob","url","data"]},jf=typeof window<"u"&&typeof document<"u",af=typeof navigator=="object"&&navigator||void 0,rO=jf&&(!af||["ReactNative","NativeScript","NS"].indexOf(af.product)<0),iO=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",oO=jf&&window.location.href||"http://localhost",uO=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:jf,hasStandardBrowserEnv:rO,hasStandardBrowserWebWorkerEnv:iO,navigator:af,origin:oO},Symbol.toStringTag,{value:"Module"})),fe={...uO,...lO};function cO(a,r){return su(a,new fe.classes.URLSearchParams,{visitor:function(i,o,s,f){return fe.isNode&&U.isBuffer(i)?(this.append(o,i.toString("base64")),!1):f.defaultVisitor.apply(this,arguments)},...r})}function sO(a){return U.matchAll(/\w+|\[(\w*)]/g,a).map(r=>r[0]==="[]"?"":r[1]||r[0])}function fO(a){const r={},i=Object.keys(a);let o;const s=i.length;let f;for(o=0;o<s;o++)f=i[o],r[f]=a[f];return r}function Mb(a){function r(i,o,s,f){let p=i[f++];if(p==="__proto__")return!0;const m=Number.isFinite(+p),v=f>=i.length;return p=!p&&U.isArray(s)?s.length:p,v?(U.hasOwnProp(s,p)?s[p]=[s[p],o]:s[p]=o,!m):((!s[p]||!U.isObject(s[p]))&&(s[p]=[]),r(i,o,s[p],f)&&U.isArray(s[p])&&(s[p]=fO(s[p])),!m)}if(U.isFormData(a)&&U.isFunction(a.entries)){const i={};return U.forEachEntry(a,(o,s)=>{r(sO(o),s,i,0)}),i}return null}function dO(a,r,i){if(U.isString(a))try{return(r||JSON.parse)(a),U.trim(a)}catch(o){if(o.name!=="SyntaxError")throw o}return(i||JSON.stringify)(a)}const si={transitional:zf,adapter:["xhr","http","fetch"],transformRequest:[function(r,i){const o=i.getContentType()||"",s=o.indexOf("application/json")>-1,f=U.isObject(r);if(f&&U.isHTMLForm(r)&&(r=new FormData(r)),U.isFormData(r))return s?JSON.stringify(Mb(r)):r;if(U.isArrayBuffer(r)||U.isBuffer(r)||U.isStream(r)||U.isFile(r)||U.isBlob(r)||U.isReadableStream(r))return r;if(U.isArrayBufferView(r))return r.buffer;if(U.isURLSearchParams(r))return i.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),r.toString();let m;if(f){if(o.indexOf("application/x-www-form-urlencoded")>-1)return cO(r,this.formSerializer).toString();if((m=U.isFileList(r))||o.indexOf("multipart/form-data")>-1){const v=this.env&&this.env.FormData;return su(m?{"files[]":r}:r,v&&new v,this.formSerializer)}}return f||s?(i.setContentType("application/json",!1),dO(r)):r}],transformResponse:[function(r){const i=this.transitional||si.transitional,o=i&&i.forcedJSONParsing,s=this.responseType==="json";if(U.isResponse(r)||U.isReadableStream(r))return r;if(r&&U.isString(r)&&(o&&!this.responseType||s)){const p=!(i&&i.silentJSONParsing)&&s;try{return JSON.parse(r,this.parseReviver)}catch(m){if(p)throw m.name==="SyntaxError"?ft.from(m,ft.ERR_BAD_RESPONSE,this,null,this.response):m}}return r}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:fe.classes.FormData,Blob:fe.classes.Blob},validateStatus:function(r){return r>=200&&r<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};U.forEach(["delete","get","head","post","put","patch"],a=>{si.headers[a]={}});const pO=U.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),hO=a=>{const r={};let i,o,s;return a&&a.split(`
`).forEach(function(p){s=p.indexOf(":"),i=p.substring(0,s).trim().toLowerCase(),o=p.substring(s+1).trim(),!(!i||r[i]&&pO[i])&&(i==="set-cookie"?r[i]?r[i].push(o):r[i]=[o]:r[i]=r[i]?r[i]+", "+o:o)}),r},z0=Symbol("internals");function Vr(a){return a&&String(a).trim().toLowerCase()}function Xo(a){return a===!1||a==null?a:U.isArray(a)?a.map(Xo):String(a)}function mO(a){const r=Object.create(null),i=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let o;for(;o=i.exec(a);)r[o[1]]=o[2];return r}const vO=a=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(a.trim());function Qs(a,r,i,o,s){if(U.isFunction(o))return o.call(this,r,i);if(s&&(r=i),!!U.isString(r)){if(U.isString(o))return r.indexOf(o)!==-1;if(U.isRegExp(o))return o.test(r)}}function bO(a){return a.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(r,i,o)=>i.toUpperCase()+o)}function gO(a,r){const i=U.toCamelCase(" "+r);["get","set","has"].forEach(o=>{Object.defineProperty(a,o+i,{value:function(s,f,p){return this[o].call(this,r,s,f,p)},configurable:!0})})}let Te=class{constructor(r){r&&this.set(r)}set(r,i,o){const s=this;function f(m,v,h){const g=Vr(v);if(!g)throw new Error("header name must be a non-empty string");const y=U.findKey(s,g);(!y||s[y]===void 0||h===!0||h===void 0&&s[y]!==!1)&&(s[y||v]=Xo(m))}const p=(m,v)=>U.forEach(m,(h,g)=>f(h,g,v));if(U.isPlainObject(r)||r instanceof this.constructor)p(r,i);else if(U.isString(r)&&(r=r.trim())&&!vO(r))p(hO(r),i);else if(U.isObject(r)&&U.isIterable(r)){let m={},v,h;for(const g of r){if(!U.isArray(g))throw TypeError("Object iterator must return a key-value pair");m[h=g[0]]=(v=m[h])?U.isArray(v)?[...v,g[1]]:[v,g[1]]:g[1]}p(m,i)}else r!=null&&f(i,r,o);return this}get(r,i){if(r=Vr(r),r){const o=U.findKey(this,r);if(o){const s=this[o];if(!i)return s;if(i===!0)return mO(s);if(U.isFunction(i))return i.call(this,s,o);if(U.isRegExp(i))return i.exec(s);throw new TypeError("parser must be boolean|regexp|function")}}}has(r,i){if(r=Vr(r),r){const o=U.findKey(this,r);return!!(o&&this[o]!==void 0&&(!i||Qs(this,this[o],o,i)))}return!1}delete(r,i){const o=this;let s=!1;function f(p){if(p=Vr(p),p){const m=U.findKey(o,p);m&&(!i||Qs(o,o[m],m,i))&&(delete o[m],s=!0)}}return U.isArray(r)?r.forEach(f):f(r),s}clear(r){const i=Object.keys(this);let o=i.length,s=!1;for(;o--;){const f=i[o];(!r||Qs(this,this[f],f,r,!0))&&(delete this[f],s=!0)}return s}normalize(r){const i=this,o={};return U.forEach(this,(s,f)=>{const p=U.findKey(o,f);if(p){i[p]=Xo(s),delete i[f];return}const m=r?bO(f):String(f).trim();m!==f&&delete i[f],i[m]=Xo(s),o[m]=!0}),this}concat(...r){return this.constructor.concat(this,...r)}toJSON(r){const i=Object.create(null);return U.forEach(this,(o,s)=>{o!=null&&o!==!1&&(i[s]=r&&U.isArray(o)?o.join(", "):o)}),i}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([r,i])=>r+": "+i).join(`
`)}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(r){return r instanceof this?r:new this(r)}static concat(r,...i){const o=new this(r);return i.forEach(s=>o.set(s)),o}static accessor(r){const o=(this[z0]=this[z0]={accessors:{}}).accessors,s=this.prototype;function f(p){const m=Vr(p);o[m]||(gO(s,p),o[m]=!0)}return U.isArray(r)?r.forEach(f):f(r),this}};Te.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);U.reduceDescriptors(Te.prototype,({value:a},r)=>{let i=r[0].toUpperCase()+r.slice(1);return{get:()=>a,set(o){this[i]=o}}});U.freezeMethods(Te);function Vs(a,r){const i=this||si,o=r||i,s=Te.from(o.headers);let f=o.data;return U.forEach(a,function(m){f=m.call(i,f,s.normalize(),r?r.status:void 0)}),s.normalize(),f}function zb(a){return!!(a&&a.__CANCEL__)}let fi=class extends ft{constructor(r,i,o){super(r??"canceled",ft.ERR_CANCELED,i,o),this.name="CanceledError",this.__CANCEL__=!0}};function jb(a,r,i){const o=i.config.validateStatus;!i.status||!o||o(i.status)?a(i):r(new ft("Request failed with status code "+i.status,[ft.ERR_BAD_REQUEST,ft.ERR_BAD_RESPONSE][Math.floor(i.status/100)-4],i.config,i.request,i))}function yO(a){const r=/^([-+\w]{1,25})(:?\/\/|:)/.exec(a);return r&&r[1]||""}function xO(a,r){a=a||10;const i=new Array(a),o=new Array(a);let s=0,f=0,p;return r=r!==void 0?r:1e3,function(v){const h=Date.now(),g=o[f];p||(p=h),i[s]=v,o[s]=h;let y=f,R=0;for(;y!==s;)R+=i[y++],y=y%a;if(s=(s+1)%a,s===f&&(f=(f+1)%a),h-p<r)return;const j=g&&h-g;return j?Math.round(R*1e3/j):void 0}}function SO(a,r){let i=0,o=1e3/r,s,f;const p=(h,g=Date.now())=>{i=g,s=null,f&&(clearTimeout(f),f=null),a(...h)};return[(...h)=>{const g=Date.now(),y=g-i;y>=o?p(h,g):(s=h,f||(f=setTimeout(()=>{f=null,p(s)},o-y)))},()=>s&&p(s)]}const Jo=(a,r,i=3)=>{let o=0;const s=xO(50,250);return SO(f=>{const p=f.loaded,m=f.lengthComputable?f.total:void 0,v=p-o,h=s(v),g=p<=m;o=p;const y={loaded:p,total:m,progress:m?p/m:void 0,bytes:v,rate:h||void 0,estimated:h&&m&&g?(m-p)/h:void 0,event:f,lengthComputable:m!=null,[r?"download":"upload"]:!0};a(y)},i)},j0=(a,r)=>{const i=a!=null;return[o=>r[0]({lengthComputable:i,total:a,loaded:o}),r[1]]},U0=a=>(...r)=>U.asap(()=>a(...r)),OO=fe.hasStandardBrowserEnv?((a,r)=>i=>(i=new URL(i,fe.origin),a.protocol===i.protocol&&a.host===i.host&&(r||a.port===i.port)))(new URL(fe.origin),fe.navigator&&/(msie|trident)/i.test(fe.navigator.userAgent)):()=>!0,EO=fe.hasStandardBrowserEnv?{write(a,r,i,o,s,f,p){if(typeof document>"u")return;const m=[`${a}=${encodeURIComponent(r)}`];U.isNumber(i)&&m.push(`expires=${new Date(i).toUTCString()}`),U.isString(o)&&m.push(`path=${o}`),U.isString(s)&&m.push(`domain=${s}`),f===!0&&m.push("secure"),U.isString(p)&&m.push(`SameSite=${p}`),document.cookie=m.join("; ")},read(a){if(typeof document>"u")return null;const r=document.cookie.match(new RegExp("(?:^|; )"+a+"=([^;]*)"));return r?decodeURIComponent(r[1]):null},remove(a){this.write(a,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function TO(a){return typeof a!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(a)}function AO(a,r){return r?a.replace(/\/?\/$/,"")+"/"+r.replace(/^\/+/,""):a}function Ub(a,r,i){let o=!TO(r);return a&&(o||i==!1)?AO(a,r):r}const k0=a=>a instanceof Te?{...a}:a;function Za(a,r){r=r||{};const i={};function o(h,g,y,R){return U.isPlainObject(h)&&U.isPlainObject(g)?U.merge.call({caseless:R},h,g):U.isPlainObject(g)?U.merge({},g):U.isArray(g)?g.slice():g}function s(h,g,y,R){if(U.isUndefined(g)){if(!U.isUndefined(h))return o(void 0,h,y,R)}else return o(h,g,y,R)}function f(h,g){if(!U.isUndefined(g))return o(void 0,g)}function p(h,g){if(U.isUndefined(g)){if(!U.isUndefined(h))return o(void 0,h)}else return o(void 0,g)}function m(h,g,y){if(y in r)return o(h,g);if(y in a)return o(void 0,h)}const v={url:f,method:f,data:f,baseURL:p,transformRequest:p,transformResponse:p,paramsSerializer:p,timeout:p,timeoutMessage:p,withCredentials:p,withXSRFToken:p,adapter:p,responseType:p,xsrfCookieName:p,xsrfHeaderName:p,onUploadProgress:p,onDownloadProgress:p,decompress:p,maxContentLength:p,maxBodyLength:p,beforeRedirect:p,transport:p,httpAgent:p,httpsAgent:p,cancelToken:p,socketPath:p,responseEncoding:p,validateStatus:m,headers:(h,g,y)=>s(k0(h),k0(g),y,!0)};return U.forEach(Object.keys({...a,...r}),function(g){if(g==="__proto__"||g==="constructor"||g==="prototype")return;const y=U.hasOwnProp(v,g)?v[g]:s,R=y(a[g],r[g],g);U.isUndefined(R)&&y!==m||(i[g]=R)}),i}const kb=a=>{const r=Za({},a);let{data:i,withXSRFToken:o,xsrfHeaderName:s,xsrfCookieName:f,headers:p,auth:m}=r;if(r.headers=p=Te.from(p),r.url=_b(Ub(r.baseURL,r.url,r.allowAbsoluteUrls),a.params,a.paramsSerializer),m&&p.set("Authorization","Basic "+btoa((m.username||"")+":"+(m.password?unescape(encodeURIComponent(m.password)):""))),U.isFormData(i)){if(fe.hasStandardBrowserEnv||fe.hasStandardBrowserWebWorkerEnv)p.setContentType(void 0);else if(U.isFunction(i.getHeaders)){const v=i.getHeaders(),h=["content-type","content-length"];Object.entries(v).forEach(([g,y])=>{h.includes(g.toLowerCase())&&p.set(g,y)})}}if(fe.hasStandardBrowserEnv&&(o&&U.isFunction(o)&&(o=o(r)),o||o!==!1&&OO(r.url))){const v=s&&f&&EO.read(f);v&&p.set(s,v)}return r},wO=typeof XMLHttpRequest<"u",RO=wO&&function(a){return new Promise(function(i,o){const s=kb(a);let f=s.data;const p=Te.from(s.headers).normalize();let{responseType:m,onUploadProgress:v,onDownloadProgress:h}=s,g,y,R,j,S;function T(){j&&j(),S&&S(),s.cancelToken&&s.cancelToken.unsubscribe(g),s.signal&&s.signal.removeEventListener("abort",g)}let A=new XMLHttpRequest;A.open(s.method.toUpperCase(),s.url,!0),A.timeout=s.timeout;function Q(){if(!A)return;const q=Te.from("getAllResponseHeaders"in A&&A.getAllResponseHeaders()),K={data:!m||m==="text"||m==="json"?A.responseText:A.response,status:A.status,statusText:A.statusText,headers:q,config:a,request:A};jb(function(X){i(X),T()},function(X){o(X),T()},K),A=null}"onloadend"in A?A.onloadend=Q:A.onreadystatechange=function(){!A||A.readyState!==4||A.status===0&&!(A.responseURL&&A.responseURL.indexOf("file:")===0)||setTimeout(Q)},A.onabort=function(){A&&(o(new ft("Request aborted",ft.ECONNABORTED,a,A)),A=null)},A.onerror=function(G){const K=G&&G.message?G.message:"Network Error",V=new ft(K,ft.ERR_NETWORK,a,A);V.event=G||null,o(V),A=null},A.ontimeout=function(){let G=s.timeout?"timeout of "+s.timeout+"ms exceeded":"timeout exceeded";const K=s.transitional||zf;s.timeoutErrorMessage&&(G=s.timeoutErrorMessage),o(new ft(G,K.clarifyTimeoutError?ft.ETIMEDOUT:ft.ECONNABORTED,a,A)),A=null},f===void 0&&p.setContentType(null),"setRequestHeader"in A&&U.forEach(p.toJSON(),function(G,K){A.setRequestHeader(K,G)}),U.isUndefined(s.withCredentials)||(A.withCredentials=!!s.withCredentials),m&&m!=="json"&&(A.responseType=s.responseType),h&&([R,S]=Jo(h,!0),A.addEventListener("progress",R)),v&&A.upload&&([y,j]=Jo(v),A.upload.addEventListener("progress",y),A.upload.addEventListener("loadend",j)),(s.cancelToken||s.signal)&&(g=q=>{A&&(o(!q||q.type?new fi(null,a,A):q),A.abort(),A=null)},s.cancelToken&&s.cancelToken.subscribe(g),s.signal&&(s.signal.aborted?g():s.signal.addEventListener("abort",g)));const J=yO(s.url);if(J&&fe.protocols.indexOf(J)===-1){o(new ft("Unsupported protocol "+J+":",ft.ERR_BAD_REQUEST,a));return}A.send(f||null)})},CO=(a,r)=>{const{length:i}=a=a?a.filter(Boolean):[];if(r||i){let o=new AbortController,s;const f=function(h){if(!s){s=!0,m();const g=h instanceof Error?h:this.reason;o.abort(g instanceof ft?g:new fi(g instanceof Error?g.message:g))}};let p=r&&setTimeout(()=>{p=null,f(new ft(`timeout of ${r}ms exceeded`,ft.ETIMEDOUT))},r);const m=()=>{a&&(p&&clearTimeout(p),p=null,a.forEach(h=>{h.unsubscribe?h.unsubscribe(f):h.removeEventListener("abort",f)}),a=null)};a.forEach(h=>h.addEventListener("abort",f));const{signal:v}=o;return v.unsubscribe=()=>U.asap(m),v}},DO=function*(a,r){let i=a.byteLength;if(i<r){yield a;return}let o=0,s;for(;o<i;)s=o+r,yield a.slice(o,s),o=s},NO=async function*(a,r){for await(const i of _O(a))yield*DO(i,r)},_O=async function*(a){if(a[Symbol.asyncIterator]){yield*a;return}const r=a.getReader();try{for(;;){const{done:i,value:o}=await r.read();if(i)break;yield o}}finally{await r.cancel()}},B0=(a,r,i,o)=>{const s=NO(a,r);let f=0,p,m=v=>{p||(p=!0,o&&o(v))};return new ReadableStream({async pull(v){try{const{done:h,value:g}=await s.next();if(h){m(),v.close();return}let y=g.byteLength;if(i){let R=f+=y;i(R)}v.enqueue(new Uint8Array(g))}catch(h){throw m(h),h}},cancel(v){return m(v),s.return()}},{highWaterMark:2})},H0=64*1024,{isFunction:qo}=U,MO=(({Request:a,Response:r})=>({Request:a,Response:r}))(U.global),{ReadableStream:q0,TextEncoder:L0}=U.global,Y0=(a,...r)=>{try{return!!a(...r)}catch{return!1}},zO=a=>{a=U.merge.call({skipUndefined:!0},MO,a);const{fetch:r,Request:i,Response:o}=a,s=r?qo(r):typeof fetch=="function",f=qo(i),p=qo(o);if(!s)return!1;const m=s&&qo(q0),v=s&&(typeof L0=="function"?(S=>T=>S.encode(T))(new L0):async S=>new Uint8Array(await new i(S).arrayBuffer())),h=f&&m&&Y0(()=>{let S=!1;const T=new i(fe.origin,{body:new q0,method:"POST",get duplex(){return S=!0,"half"}}).headers.has("Content-Type");return S&&!T}),g=p&&m&&Y0(()=>U.isReadableStream(new o("").body)),y={stream:g&&(S=>S.body)};s&&["text","arrayBuffer","blob","formData","stream"].forEach(S=>{!y[S]&&(y[S]=(T,A)=>{let Q=T&&T[S];if(Q)return Q.call(T);throw new ft(`Response type '${S}' is not supported`,ft.ERR_NOT_SUPPORT,A)})});const R=async S=>{if(S==null)return 0;if(U.isBlob(S))return S.size;if(U.isSpecCompliantForm(S))return(await new i(fe.origin,{method:"POST",body:S}).arrayBuffer()).byteLength;if(U.isArrayBufferView(S)||U.isArrayBuffer(S))return S.byteLength;if(U.isURLSearchParams(S)&&(S=S+""),U.isString(S))return(await v(S)).byteLength},j=async(S,T)=>{const A=U.toFiniteNumber(S.getContentLength());return A??R(T)};return async S=>{let{url:T,method:A,data:Q,signal:J,cancelToken:q,timeout:G,onDownloadProgress:K,onUploadProgress:V,responseType:X,headers:W,withCredentials:tt="same-origin",fetchOptions:bt}=kb(S),rt=r||fetch;X=X?(X+"").toLowerCase():"text";let lt=CO([J,q&&q.toAbortSignal()],G),ot=null;const gt=lt&&lt.unsubscribe&&(()=>{lt.unsubscribe()});let wt;try{if(V&&h&&A!=="get"&&A!=="head"&&(wt=await j(W,Q))!==0){let E=new i(T,{method:"POST",body:Q,duplex:"half"}),B;if(U.isFormData(Q)&&(B=E.headers.get("content-type"))&&W.setContentType(B),E.body){const[$,F]=j0(wt,Jo(U0(V)));Q=B0(E.body,H0,$,F)}}U.isString(tt)||(tt=tt?"include":"omit");const D=f&&"credentials"in i.prototype,Z={...bt,signal:lt,method:A.toUpperCase(),headers:W.normalize().toJSON(),body:Q,duplex:"half",credentials:D?tt:void 0};ot=f&&new i(T,Z);let P=await(f?rt(ot,bt):rt(T,Z));const dt=g&&(X==="stream"||X==="response");if(g&&(K||dt&&gt)){const E={};["status","statusText","headers"].forEach(et=>{E[et]=P[et]});const B=U.toFiniteNumber(P.headers.get("content-length")),[$,F]=K&&j0(B,Jo(U0(K),!0))||[];P=new o(B0(P.body,H0,$,()=>{F&&F(),gt&&gt()}),E)}X=X||"text";let st=await y[U.findKey(y,X)||"text"](P,S);return!dt&&gt&&gt(),await new Promise((E,B)=>{jb(E,B,{data:st,headers:Te.from(P.headers),status:P.status,statusText:P.statusText,config:S,request:ot})})}catch(D){throw gt&&gt(),D&&D.name==="TypeError"&&/Load failed|fetch/i.test(D.message)?Object.assign(new ft("Network Error",ft.ERR_NETWORK,S,ot,D&&D.response),{cause:D.cause||D}):ft.from(D,D&&D.code,S,ot,D&&D.response)}}},jO=new Map,Bb=a=>{let r=a&&a.env||{};const{fetch:i,Request:o,Response:s}=r,f=[o,s,i];let p=f.length,m=p,v,h,g=jO;for(;m--;)v=f[m],h=g.get(v),h===void 0&&g.set(v,h=m?new Map:zO(r)),g=h;return h};Bb();const Uf={http:PS,xhr:RO,fetch:{get:Bb}};U.forEach(Uf,(a,r)=>{if(a){try{Object.defineProperty(a,"name",{value:r})}catch{}Object.defineProperty(a,"adapterName",{value:r})}});const X0=a=>`- ${a}`,UO=a=>U.isFunction(a)||a===null||a===!1;function kO(a,r){a=U.isArray(a)?a:[a];const{length:i}=a;let o,s;const f={};for(let p=0;p<i;p++){o=a[p];let m;if(s=o,!UO(o)&&(s=Uf[(m=String(o)).toLowerCase()],s===void 0))throw new ft(`Unknown adapter '${m}'`);if(s&&(U.isFunction(s)||(s=s.get(r))))break;f[m||"#"+p]=s}if(!s){const p=Object.entries(f).map(([v,h])=>`adapter ${v} `+(h===!1?"is not supported by the environment":"is not available in the build"));let m=i?p.length>1?`since :
`+p.map(X0).join(`
`):" "+X0(p[0]):"as no adapter specified";throw new ft("There is no suitable adapter to dispatch the request "+m,"ERR_NOT_SUPPORT")}return s}const Hb={getAdapter:kO,adapters:Uf};function Zs(a){if(a.cancelToken&&a.cancelToken.throwIfRequested(),a.signal&&a.signal.aborted)throw new fi(null,a)}function G0(a){return Zs(a),a.headers=Te.from(a.headers),a.data=Vs.call(a,a.transformRequest),["post","put","patch"].indexOf(a.method)!==-1&&a.headers.setContentType("application/x-www-form-urlencoded",!1),Hb.getAdapter(a.adapter||si.adapter,a)(a).then(function(o){return Zs(a),o.data=Vs.call(a,a.transformResponse,o),o.headers=Te.from(o.headers),o},function(o){return zb(o)||(Zs(a),o&&o.response&&(o.response.data=Vs.call(a,a.transformResponse,o.response),o.response.headers=Te.from(o.response.headers))),Promise.reject(o)})}const qb="1.13.6",fu={};["object","boolean","number","function","string","symbol"].forEach((a,r)=>{fu[a]=function(o){return typeof o===a||"a"+(r<1?"n ":" ")+a}});const Q0={};fu.transitional=function(r,i,o){function s(f,p){return"[Axios v"+qb+"] Transitional option '"+f+"'"+p+(o?". "+o:"")}return(f,p,m)=>{if(r===!1)throw new ft(s(p," has been removed"+(i?" in "+i:"")),ft.ERR_DEPRECATED);return i&&!Q0[p]&&(Q0[p]=!0,console.warn(s(p," has been deprecated since v"+i+" and will be removed in the near future"))),r?r(f,p,m):!0}};fu.spelling=function(r){return(i,o)=>(console.warn(`${o} is likely a misspelling of ${r}`),!0)};function BO(a,r,i){if(typeof a!="object")throw new ft("options must be an object",ft.ERR_BAD_OPTION_VALUE);const o=Object.keys(a);let s=o.length;for(;s-- >0;){const f=o[s],p=r[f];if(p){const m=a[f],v=m===void 0||p(m,f,a);if(v!==!0)throw new ft("option "+f+" must be "+v,ft.ERR_BAD_OPTION_VALUE);continue}if(i!==!0)throw new ft("Unknown option "+f,ft.ERR_BAD_OPTION)}}const Go={assertOptions:BO,validators:fu},Ze=Go.validators;let Ga=class{constructor(r){this.defaults=r||{},this.interceptors={request:new M0,response:new M0}}async request(r,i){try{return await this._request(r,i)}catch(o){if(o instanceof Error){let s={};Error.captureStackTrace?Error.captureStackTrace(s):s=new Error;const f=s.stack?s.stack.replace(/^.+\n/,""):"";try{o.stack?f&&!String(o.stack).endsWith(f.replace(/^.+\n.+\n/,""))&&(o.stack+=`
`+f):o.stack=f}catch{}}throw o}}_request(r,i){typeof r=="string"?(i=i||{},i.url=r):i=r||{},i=Za(this.defaults,i);const{transitional:o,paramsSerializer:s,headers:f}=i;o!==void 0&&Go.assertOptions(o,{silentJSONParsing:Ze.transitional(Ze.boolean),forcedJSONParsing:Ze.transitional(Ze.boolean),clarifyTimeoutError:Ze.transitional(Ze.boolean),legacyInterceptorReqResOrdering:Ze.transitional(Ze.boolean)},!1),s!=null&&(U.isFunction(s)?i.paramsSerializer={serialize:s}:Go.assertOptions(s,{encode:Ze.function,serialize:Ze.function},!0)),i.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?i.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:i.allowAbsoluteUrls=!0),Go.assertOptions(i,{baseUrl:Ze.spelling("baseURL"),withXsrfToken:Ze.spelling("withXSRFToken")},!0),i.method=(i.method||this.defaults.method||"get").toLowerCase();let p=f&&U.merge(f.common,f[i.method]);f&&U.forEach(["delete","get","head","post","put","patch","common"],S=>{delete f[S]}),i.headers=Te.concat(p,f);const m=[];let v=!0;this.interceptors.request.forEach(function(T){if(typeof T.runWhen=="function"&&T.runWhen(i)===!1)return;v=v&&T.synchronous;const A=i.transitional||zf;A&&A.legacyInterceptorReqResOrdering?m.unshift(T.fulfilled,T.rejected):m.push(T.fulfilled,T.rejected)});const h=[];this.interceptors.response.forEach(function(T){h.push(T.fulfilled,T.rejected)});let g,y=0,R;if(!v){const S=[G0.bind(this),void 0];for(S.unshift(...m),S.push(...h),R=S.length,g=Promise.resolve(i);y<R;)g=g.then(S[y++],S[y++]);return g}R=m.length;let j=i;for(;y<R;){const S=m[y++],T=m[y++];try{j=S(j)}catch(A){T.call(this,A);break}}try{g=G0.call(this,j)}catch(S){return Promise.reject(S)}for(y=0,R=h.length;y<R;)g=g.then(h[y++],h[y++]);return g}getUri(r){r=Za(this.defaults,r);const i=Ub(r.baseURL,r.url,r.allowAbsoluteUrls);return _b(i,r.params,r.paramsSerializer)}};U.forEach(["delete","get","head","options"],function(r){Ga.prototype[r]=function(i,o){return this.request(Za(o||{},{method:r,url:i,data:(o||{}).data}))}});U.forEach(["post","put","patch"],function(r){function i(o){return function(f,p,m){return this.request(Za(m||{},{method:r,headers:o?{"Content-Type":"multipart/form-data"}:{},url:f,data:p}))}}Ga.prototype[r]=i(),Ga.prototype[r+"Form"]=i(!0)});let HO=class Lb{constructor(r){if(typeof r!="function")throw new TypeError("executor must be a function.");let i;this.promise=new Promise(function(f){i=f});const o=this;this.promise.then(s=>{if(!o._listeners)return;let f=o._listeners.length;for(;f-- >0;)o._listeners[f](s);o._listeners=null}),this.promise.then=s=>{let f;const p=new Promise(m=>{o.subscribe(m),f=m}).then(s);return p.cancel=function(){o.unsubscribe(f)},p},r(function(f,p,m){o.reason||(o.reason=new fi(f,p,m),i(o.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(r){if(this.reason){r(this.reason);return}this._listeners?this._listeners.push(r):this._listeners=[r]}unsubscribe(r){if(!this._listeners)return;const i=this._listeners.indexOf(r);i!==-1&&this._listeners.splice(i,1)}toAbortSignal(){const r=new AbortController,i=o=>{r.abort(o)};return this.subscribe(i),r.signal.unsubscribe=()=>this.unsubscribe(i),r.signal}static source(){let r;return{token:new Lb(function(s){r=s}),cancel:r}}};function qO(a){return function(i){return a.apply(null,i)}}function LO(a){return U.isObject(a)&&a.isAxiosError===!0}const lf={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(lf).forEach(([a,r])=>{lf[r]=a});function Yb(a){const r=new Ga(a),i=xb(Ga.prototype.request,r);return U.extend(i,Ga.prototype,r,{allOwnKeys:!0}),U.extend(i,r,null,{allOwnKeys:!0}),i.create=function(s){return Yb(Za(a,s))},i}const $t=Yb(si);$t.Axios=Ga;$t.CanceledError=fi;$t.CancelToken=HO;$t.isCancel=zb;$t.VERSION=qb;$t.toFormData=su;$t.AxiosError=ft;$t.Cancel=$t.CanceledError;$t.all=function(r){return Promise.all(r)};$t.spread=qO;$t.isAxiosError=LO;$t.mergeConfig=Za;$t.AxiosHeaders=Te;$t.formToJSON=a=>Mb(U.isHTMLForm(a)?new FormData(a):a);$t.getAdapter=Hb.getAdapter;$t.HttpStatusCode=lf;$t.default=$t;const{Axios:FO,AxiosError:PO,CanceledError:WO,isCancel:IO,CancelToken:tE,VERSION:eE,all:nE,Cancel:aE,isAxiosError:lE,spread:rE,toFormData:iE,AxiosHeaders:oE,HttpStatusCode:uE,formToJSON:cE,getAdapter:sE,mergeConfig:fE}=$t;function YO(a){let[r,i]=x.useState([]),[o,s]=x.useState(""),[f,p]=x.useState(!0);return x.useEffect(()=>{(async()=>{try{let v=await $t.get(a);i(v.data)}catch(v){s(v.message)}finally{p(!1)}})()},[]),{products:r,err:o,isLoading:f}}function XO(){let{products:a,err:r,isLoading:i}=YO("https://fakestoreapi.com/products");return z.jsxs(z.Fragment,{children:[z.jsx("h1",{children:"Product List"}),i?z.jsx("center",{children:z.jsx(uS,{color:"#32cd32",size:"medium",text:"",textColor:""})}):z.jsx("section",{style:{display:"flex",width:"95%",flexWrap:"wrap",padding:"10px",gap:"20px",alignItems:"center",justifyContent:"center"},children:a.map(o=>z.jsx("div",{children:z.jsxs(jl,{style:{width:"18rem",display:"flex",alignItems:"center",justifyContent:"center"},children:[z.jsx(jl.Img,{variant:"top",src:o.image,style:{width:"9rem",height:"12rem"}}),z.jsxs(jl.Body,{children:[z.jsx(jl.Title,{children:o.title}),z.jsx(jl.Text,{style:{height:"100px",overflow:"scroll"},children:o.description})]}),z.jsxs(jl.Footer,{style:{display:"flex",gap:"30px",alignItems:"center",justifyContent:"center",width:"100%"},children:[z.jsxs("div",{style:{fontSize:"20px",fontWeight:"bold"},children:["$",o.price]}),z.jsx(Fo,{variant:"primary",children:"Add to Cart"})]})]})}))}),r&&z.jsx("div",{children:r})]})}function GO(){return z.jsxs(z.Fragment,{children:[z.jsx(q2,{}),z.jsx(XO,{})]})}function QO(){const[a,r]=x.useState(0);return z.jsx(z.Fragment,{children:z.jsx(GO,{})})}m1.createRoot(document.getElementById("root")).render(z.jsx(x.StrictMode,{children:z.jsx(QO,{})}));
