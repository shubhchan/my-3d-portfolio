var rA=Object.defineProperty;var sA=(s,e,t)=>e in s?rA(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var qe=(s,e,t)=>sA(s,typeof e!="symbol"?e+"":e,t);function q0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Mm={exports:{}},nc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var NS;function aA(){if(NS)return nc;NS=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function t(n,r,o){var l=null;if(o!==void 0&&(l=""+o),r.key!==void 0&&(l=""+r.key),"key"in r){o={};for(var c in r)c!=="key"&&(o[c]=r[c])}else o=r;return r=o.ref,{$$typeof:s,type:n,key:l,ref:r!==void 0?r:null,props:o}}return nc.Fragment=e,nc.jsx=t,nc.jsxs=t,nc}var DS;function oA(){return DS||(DS=1,Mm.exports=aA()),Mm.exports}var Bo=oA(),Em={exports:{}},ht={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var IS;function lA(){if(IS)return ht;IS=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),o=Symbol.for("react.consumer"),l=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),g=Symbol.iterator;function b(I){return I===null||typeof I!="object"?null:(I=g&&I[g]||I["@@iterator"],typeof I=="function"?I:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function T(I,J,fe){this.props=I,this.context=J,this.refs=S,this.updater=fe||M}T.prototype.isReactComponent={},T.prototype.setState=function(I,J){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,J,"setState")},T.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function R(){}R.prototype=T.prototype;function w(I,J,fe){this.props=I,this.context=J,this.refs=S,this.updater=fe||M}var P=w.prototype=new R;P.constructor=w,y(P,T.prototype),P.isPureReactComponent=!0;var C=Array.isArray;function E(){}var A={H:null,A:null,T:null,S:null},z=Object.prototype.hasOwnProperty;function U(I,J,fe){var xe=fe.ref;return{$$typeof:s,type:I,key:J,ref:xe!==void 0?xe:null,props:fe}}function H(I,J){return U(I.type,J,I.props)}function B(I){return typeof I=="object"&&I!==null&&I.$$typeof===s}function $(I){var J={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(fe){return J[fe]})}var k=/\/+/g;function K(I,J){return typeof I=="object"&&I!==null&&I.key!=null?$(""+I.key):J.toString(36)}function W(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(E,E):(I.status="pending",I.then(function(J){I.status==="pending"&&(I.status="fulfilled",I.value=J)},function(J){I.status==="pending"&&(I.status="rejected",I.reason=J)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function G(I,J,fe,xe,Se){var Ce=typeof I;(Ce==="undefined"||Ce==="boolean")&&(I=null);var it=!1;if(I===null)it=!0;else switch(Ce){case"bigint":case"string":case"number":it=!0;break;case"object":switch(I.$$typeof){case s:case e:it=!0;break;case p:return it=I._init,G(it(I._payload),J,fe,xe,Se)}}if(it)return Se=Se(I),it=xe===""?"."+K(I,0):xe,C(Se)?(fe="",it!=null&&(fe=it.replace(k,"$&/")+"/"),G(Se,J,fe,"",function(Ye){return Ye})):Se!=null&&(B(Se)&&(Se=H(Se,fe+(Se.key==null||I&&I.key===Se.key?"":(""+Se.key).replace(k,"$&/")+"/")+it)),J.push(Se)),1;it=0;var ke=xe===""?".":xe+":";if(C(I))for(var Qe=0;Qe<I.length;Qe++)xe=I[Qe],Ce=ke+K(xe,Qe),it+=G(xe,J,fe,Ce,Se);else if(Qe=b(I),typeof Qe=="function")for(I=Qe.call(I),Qe=0;!(xe=I.next()).done;)xe=xe.value,Ce=ke+K(xe,Qe++),it+=G(xe,J,fe,Ce,Se);else if(Ce==="object"){if(typeof I.then=="function")return G(W(I),J,fe,xe,Se);throw J=String(I),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return it}function ne(I,J,fe){if(I==null)return I;var xe=[],Se=0;return G(I,xe,"","",function(Ce){return J.call(fe,Ce,Se++)}),xe}function Z(I){if(I._status===-1){var J=I._result,fe=J();fe.then(function(xe){(I._status===0||I._status===-1)&&(I._status=1,I._result=xe,fe.status===void 0&&(fe.status="fulfilled",fe.value=xe))},function(xe){(I._status===0||I._status===-1)&&(I._status=2,I._result=xe,fe.status===void 0&&(fe.status="rejected",fe.reason=xe))}),I._status===-1&&(I._status=0,I._result=fe)}if(I._status===1)return I._result.default;throw I._result}var F=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function pe(I){var J=A.T,fe={};fe.types=J!==null?J.types:null,A.T=fe;try{var xe=I(),Se=A.S;Se!==null&&Se(fe,xe),typeof xe=="object"&&xe!==null&&typeof xe.then=="function"&&xe.then(E,F)}catch(Ce){F(Ce)}finally{J!==null&&fe.types!==null&&(J.types=fe.types),A.T=J}}function ze(I){var J=A.T;if(J!==null){var fe=J.types;fe===null?J.types=[I]:fe.indexOf(I)===-1&&fe.push(I)}else pe(ze.bind(null,I))}var We={map:ne,forEach:function(I,J,fe){ne(I,function(){J.apply(this,arguments)},fe)},count:function(I){var J=0;return ne(I,function(){J++}),J},toArray:function(I){return ne(I,function(J){return J})||[]},only:function(I){if(!B(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return ht.Activity=_,ht.Children=We,ht.Component=T,ht.Fragment=t,ht.Profiler=r,ht.PureComponent=w,ht.StrictMode=n,ht.Suspense=d,ht.ViewTransition=v,ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=A,ht.__COMPILER_RUNTIME={__proto__:null,c:function(I){return A.H.useMemoCache(I)}},ht.addTransitionType=ze,ht.cache=function(I){return function(){return I.apply(null,arguments)}},ht.cacheSignal=function(){return null},ht.cloneElement=function(I,J,fe){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var xe=y({},I.props),Se=I.key;if(J!=null)for(Ce in J.key!==void 0&&(Se=""+J.key),J)!z.call(J,Ce)||Ce==="key"||Ce==="__self"||Ce==="__source"||Ce==="ref"&&J.ref===void 0||(xe[Ce]=J[Ce]);var Ce=arguments.length-2;if(Ce===1)xe.children=fe;else if(1<Ce){for(var it=Array(Ce),ke=0;ke<Ce;ke++)it[ke]=arguments[ke+2];xe.children=it}return U(I.type,Se,xe)},ht.createContext=function(I){return I={$$typeof:l,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:o,_context:I},I},ht.createElement=function(I,J,fe){var xe,Se={},Ce=null;if(J!=null)for(xe in J.key!==void 0&&(Ce=""+J.key),J)z.call(J,xe)&&xe!=="key"&&xe!=="__self"&&xe!=="__source"&&(Se[xe]=J[xe]);var it=arguments.length-2;if(it===1)Se.children=fe;else if(1<it){for(var ke=Array(it),Qe=0;Qe<it;Qe++)ke[Qe]=arguments[Qe+2];Se.children=ke}if(I&&I.defaultProps)for(xe in it=I.defaultProps,it)Se[xe]===void 0&&(Se[xe]=it[xe]);return U(I,Ce,Se)},ht.createRef=function(){return{current:null}},ht.forwardRef=function(I){return{$$typeof:c,render:I}},ht.isValidElement=B,ht.lazy=function(I){return{$$typeof:p,_payload:{_status:-1,_result:I},_init:Z}},ht.memo=function(I,J){return{$$typeof:h,type:I,compare:J===void 0?null:J}},ht.startTransition=pe,ht.unstable_useCacheRefresh=function(){return A.H.useCacheRefresh()},ht.use=function(I){return A.H.use(I)},ht.useActionState=function(I,J,fe){return A.H.useActionState(I,J,fe)},ht.useCallback=function(I,J){return A.H.useCallback(I,J)},ht.useContext=function(I){return A.H.useContext(I)},ht.useDebugValue=function(){},ht.useDeferredValue=function(I,J){return A.H.useDeferredValue(I,J)},ht.useEffect=function(I,J){return A.H.useEffect(I,J)},ht.useEffectEvent=function(I){return A.H.useEffectEvent(I)},ht.useId=function(){return A.H.useId()},ht.useImperativeHandle=function(I,J,fe){return A.H.useImperativeHandle(I,J,fe)},ht.useInsertionEffect=function(I,J){return A.H.useInsertionEffect(I,J)},ht.useLayoutEffect=function(I,J){return A.H.useLayoutEffect(I,J)},ht.useMemo=function(I,J){return A.H.useMemo(I,J)},ht.useOptimistic=function(I,J){return A.H.useOptimistic(I,J)},ht.useReducer=function(I,J,fe){return A.H.useReducer(I,J,fe)},ht.useRef=function(I){return A.H.useRef(I)},ht.useState=function(I){return A.H.useState(I)},ht.useSyncExternalStore=function(I,J,fe){return A.H.useSyncExternalStore(I,J,fe)},ht.useTransition=function(){return A.H.useTransition()},ht.version="19.3.1",ht}var US;function $0(){return US||(US=1,Em.exports=lA()),Em.exports}var Tn=$0();const $b=q0(Tn);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const K0="187",uA=0,OS=1,cA=2,fA=0,Ec=1,Wd=2,su=3,Jo=0,or=1,da=2,cu=0,Tc=1,FS=2,zS=3,kS=4,dA=5,nu=100,hA=101,pA=102,mA=103,gA=104,_A=200,vA=201,xA=202,SA=203,Kb=204,Zb=205,yA=206,bA=207,MA=208,EA=209,TA=210,wA=211,AA=212,RA=213,CA=214,Cg=0,Pg=1,Lg=2,Hc=3,Ng=4,Dg=5,Ig=6,Ug=7,Jb=0,PA=1,LA=2,Vs=0,Qb=1,jb=2,eM=3,Z0=4,tM=5,nM=6,iM=7,rM=300,Su=301,Gc=302,Tm=303,wm=304,Og=1e3,pa=1001,Fg=1002,wi=1003,NA=1004,ad=1005,zi=1006,Am=1007,qa=1008,Cr=1009,sM=1010,aM=1011,Vc=1012,J0=1013,Xs=1014,ts=1015,ys=1016,Q0=1017,j0=1018,yu=1020,oM=35902,lM=35899,uM=1021,cM=1022,_s=1023,ao=1026,$a=1027,e_=1028,t_=1029,Qo=1030,n_=1031,i_=1033,Xd=33776,Yd=33777,qd=33778,$d=33779,zg=35840,kg=35841,Bg=35842,Hg=35843,Gg=36196,Vg=37492,Wg=37496,Xg=37488,Yg=37489,oh=37490,qg=37491,$g=37808,Kg=37809,Zg=37810,Jg=37811,Qg=37812,jg=37813,e0=37814,t0=37815,n0=37816,i0=37817,r0=37818,s0=37819,a0=37820,o0=37821,l0=36492,u0=36494,c0=36495,f0=36283,d0=36284,lh=36285,h0=36286,DA=3200,BS=0,IA=1,Ya="",Ki="srgb",Wc="srgb-linear",uh="linear",sn="srgb",Rm=7680,UA=519,OA=512,FA=513,zA=514,fM=515,kA=516,BA=517,dM=518,hM=519,HA=35044,HS="300 es",vs=2e3,ch=2001;function GA(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function VA(){const s=Xc("canvas");return s.style.display="block",s}const GS={};function VS(...s){const e="THREE."+s.shift();console.log(e,...s)}function pM(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function dt(...s){s=pM(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Jt(...s){s=pM(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Kd(...s){const e=s.join(" ");e in GS||(GS[e]=!0,dt(...s))}function WA(s,e,t){return new Promise(function(n,r){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}const XA={[Cg]:Cg,[Lg]:Ig,[Ng]:Ng,[Hc]:Dg,[Pg]:Pg,[Ig]:Lg,[Ug]:Ug,[Dg]:Hc};class sl{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let o=0,l=r.length;o<l;o++)r[o].call(this,e);e.target=null}}}const Ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cm=Math.PI/180,p0=180/Math.PI;function of(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ni[s&255]+Ni[s>>8&255]+Ni[s>>16&255]+Ni[s>>24&255]+"-"+Ni[e&255]+Ni[e>>8&255]+"-"+Ni[e>>16&15|64]+Ni[e>>24&255]+"-"+Ni[t&63|128]+Ni[t>>8&255]+"-"+Ni[t>>16&255]+Ni[t>>24&255]+Ni[n&255]+Ni[n>>8&255]+Ni[n>>16&255]+Ni[n>>24&255]).toLowerCase()}function Ut(s,e,t){return Math.max(e,Math.min(t,s))}function YA(s,e){return(s%e+e)%e}function Pm(s,e,t){return(1-t)*s+t*e}function qA(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function r_(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $A(s,e){if(e.constructor===Float32Array)return s;const t=r_(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function KA(s,e){if(e.constructor===Float32Array)return s;const t=r_(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const $_=class $_{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),o=this.x-e.x,l=this.y-e.y;return this.x=o*n-l*r+e.x,this.y=o*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$_.prototype.isVector2=!0;let ot=$_;class Cu{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,o,l,c){let d=n[r+0],h=n[r+1],p=n[r+2],_=n[r+3],v=o[l+0],g=o[l+1],b=o[l+2],M=o[l+3];if(_!==M||d!==v||h!==g||p!==b){let y=d*v+h*g+p*b+_*M;y<0&&(v=-v,g=-g,b=-b,M=-M,y=-y);let S=1-c;if(y<.9995){const T=Math.acos(y),R=Math.sin(T);S=Math.sin(S*T)/R,c=Math.sin(c*T)/R,d=d*S+v*c,h=h*S+g*c,p=p*S+b*c,_=_*S+M*c}else{d=d*S+v*c,h=h*S+g*c,p=p*S+b*c,_=_*S+M*c;const T=1/Math.sqrt(d*d+h*h+p*p+_*_);d*=T,h*=T,p*=T,_*=T}}e[t]=d,e[t+1]=h,e[t+2]=p,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,r,o,l){const c=n[r],d=n[r+1],h=n[r+2],p=n[r+3],_=o[l],v=o[l+1],g=o[l+2],b=o[l+3];return e[t]=c*b+p*_+d*g-h*v,e[t+1]=d*b+p*v+h*_-c*g,e[t+2]=h*b+p*g+c*v-d*_,e[t+3]=p*b-c*_-d*v-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,o=e._z,l=e._order,c=Math.cos,d=Math.sin,h=c(n/2),p=c(r/2),_=c(o/2),v=d(n/2),g=d(r/2),b=d(o/2);switch(l){case"XYZ":this._x=v*p*_+h*g*b,this._y=h*g*_-v*p*b,this._z=h*p*b+v*g*_,this._w=h*p*_-v*g*b;break;case"YXZ":this._x=v*p*_+h*g*b,this._y=h*g*_-v*p*b,this._z=h*p*b-v*g*_,this._w=h*p*_+v*g*b;break;case"ZXY":this._x=v*p*_-h*g*b,this._y=h*g*_+v*p*b,this._z=h*p*b+v*g*_,this._w=h*p*_-v*g*b;break;case"ZYX":this._x=v*p*_-h*g*b,this._y=h*g*_+v*p*b,this._z=h*p*b-v*g*_,this._w=h*p*_+v*g*b;break;case"YZX":this._x=v*p*_+h*g*b,this._y=h*g*_+v*p*b,this._z=h*p*b-v*g*_,this._w=h*p*_-v*g*b;break;case"XZY":this._x=v*p*_-h*g*b,this._y=h*g*_-v*p*b,this._z=h*p*b+v*g*_,this._w=h*p*_+v*g*b;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],o=t[8],l=t[1],c=t[5],d=t[9],h=t[2],p=t[6],_=t[10],v=n+c+_;if(v>0){const g=.5/Math.sqrt(v+1);this._w=.25/g,this._x=(p-d)*g,this._y=(o-h)*g,this._z=(l-r)*g}else if(n>c&&n>_){const g=2*Math.sqrt(1+n-c-_);this._w=(p-d)/g,this._x=.25*g,this._y=(r+l)/g,this._z=(o+h)/g}else if(c>_){const g=2*Math.sqrt(1+c-n-_);this._w=(o-h)/g,this._x=(r+l)/g,this._y=.25*g,this._z=(d+p)/g}else{const g=2*Math.sqrt(1+_-n-c);this._w=(l-r)/g,this._x=(o+h)/g,this._y=(d+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,o=e._z,l=e._w,c=t._x,d=t._y,h=t._z,p=t._w;return this._x=n*p+l*c+r*h-o*d,this._y=r*p+l*d+o*c-n*h,this._z=o*p+l*h+n*d-r*c,this._w=l*p-n*c-r*d-o*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,o=e._z,l=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,o=-o,l=-l,c=-c);let d=1-t;if(c<.9995){const h=Math.acos(c),p=Math.sin(h);d=Math.sin(d*h)/p,t=Math.sin(t*h)/p,this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+o*t,this._w=this._w*d+l*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+o*t,this._w=this._w*d+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const K_=class K_{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(WS.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(WS.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*r,this.y=o[1]*t+o[4]*n+o[7]*r,this.z=o[2]*t+o[5]*n+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,o=e.elements,l=1/(o[3]*t+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*r+o[12])*l,this.y=(o[1]*t+o[5]*n+o[9]*r+o[13])*l,this.z=(o[2]*t+o[6]*n+o[10]*r+o[14])*l,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,o=e.x,l=e.y,c=e.z,d=e.w,h=2*(l*r-c*n),p=2*(c*t-o*r),_=2*(o*n-l*t);return this.x=t+d*h+l*_-c*p,this.y=n+d*p+c*h-o*_,this.z=r+d*_+o*p-l*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r,this.y=o[1]*t+o[5]*n+o[9]*r,this.z=o[2]*t+o[6]*n+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,o=e.z,l=t.x,c=t.y,d=t.z;return this.x=r*d-o*c,this.y=o*l-n*d,this.z=n*c-r*l,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lm.copy(this).projectOnVector(e),this.sub(Lm)}reflect(e){return this.sub(Lm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};K_.prototype.isVector3=!0;let Q=K_;const Lm=new Q,WS=new Cu,Z_=class Z_{constructor(e,t,n,r,o,l,c,d,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,l,c,d,h)}set(e,t,n,r,o,l,c,d,h){const p=this.elements;return p[0]=e,p[1]=r,p[2]=c,p[3]=t,p[4]=o,p[5]=d,p[6]=n,p[7]=l,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,o=this.elements,l=n[0],c=n[3],d=n[6],h=n[1],p=n[4],_=n[7],v=n[2],g=n[5],b=n[8],M=r[0],y=r[3],S=r[6],T=r[1],R=r[4],w=r[7],P=r[2],C=r[5],E=r[8];return o[0]=l*M+c*T+d*P,o[3]=l*y+c*R+d*C,o[6]=l*S+c*w+d*E,o[1]=h*M+p*T+_*P,o[4]=h*y+p*R+_*C,o[7]=h*S+p*w+_*E,o[2]=v*M+g*T+b*P,o[5]=v*y+g*R+b*C,o[8]=v*S+g*w+b*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],l=e[4],c=e[5],d=e[6],h=e[7],p=e[8];return t*l*p-t*c*h-n*o*p+n*c*d+r*o*h-r*l*d}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],l=e[4],c=e[5],d=e[6],h=e[7],p=e[8],_=p*l-c*h,v=c*d-p*o,g=h*o-l*d,b=t*_+n*v+r*g;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/b;return e[0]=_*M,e[1]=(r*h-p*n)*M,e[2]=(c*n-r*l)*M,e[3]=v*M,e[4]=(p*t-r*d)*M,e[5]=(r*o-c*t)*M,e[6]=g*M,e[7]=(n*d-h*t)*M,e[8]=(l*t-n*o)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,o,l,c){const d=Math.cos(o),h=Math.sin(o);return this.set(n*d,n*h,-n*(d*l+h*c)+l+e,-r*h,r*d,-r*(-h*l+d*c)+c+t,0,0,1),this}scale(e,t){return Kd("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nm.makeScale(e,t)),this}rotate(e){return Kd("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nm.makeRotation(-e)),this}translate(e,t){return Kd("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Z_.prototype.isMatrix3=!0;let mt=Z_;const Nm=new mt,XS=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),YS=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ZA(){const s={enabled:!0,workingColorSpace:Wc,spaces:{},convert:function(r,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===sn&&(r.r=ga(r.r),r.g=ga(r.g),r.b=ga(r.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===sn&&(r.r=fu(r.r),r.g=fu(r.g),r.b=fu(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ya?uh:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wc]:{primaries:e,whitePoint:n,transfer:uh,toXYZ:XS,fromXYZ:YS,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ki},outputColorSpaceConfig:{drawingBufferColorSpace:Ki}},[Ki]:{primaries:e,whitePoint:n,transfer:sn,toXYZ:XS,fromXYZ:YS,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ki}}}),s}const kt=ZA();function ga(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fu(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Fl;class JA{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fl===void 0&&(Fl=Xc("canvas")),Fl.width=e.width,Fl.height=e.height;const r=Fl.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Fl}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let l=0;l<o.length;l++)o[l]=ga(o[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ga(t[n]/255)*255):t[n]=ga(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let QA=0;class s_{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:QA++}),this.uuid=of(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?o.push(Dm(r[l].image)):o.push(Dm(r[l]))}else o=Dm(r);n.url=o}return t||(e.images[this.uuid]=n),n}}function Dm(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?JA.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}let jA=0;const Im=new Q;class Ri extends sl{constructor(e=Ri.DEFAULT_IMAGE,t=Ri.DEFAULT_MAPPING,n=pa,r=pa,o=zi,l=qa,c=_s,d=Cr,h=Ri.DEFAULT_ANISOTROPY,p=Ya){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jA++}),this.uuid=of(),this.name="",this.source=new s_(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=l,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=d,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Im).x}get height(){return this.source.getSize(Im).y}get depth(){return this.source.getSize(Im).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rM)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Og:e.x=e.x-Math.floor(e.x);break;case pa:e.x=e.x<0?0:1;break;case Fg:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Og:e.y=e.y-Math.floor(e.y);break;case pa:e.y=e.y<0?0:1;break;case Fg:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ri.DEFAULT_IMAGE=null;Ri.DEFAULT_MAPPING=rM;Ri.DEFAULT_ANISOTROPY=1;const J_=class J_{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,o=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*o,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*o,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*o,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,o;const d=e.elements,h=d[0],p=d[4],_=d[8],v=d[1],g=d[5],b=d[9],M=d[2],y=d[6],S=d[10];if(Math.abs(p-v)<.01&&Math.abs(_-M)<.01&&Math.abs(b-y)<.01){if(Math.abs(p+v)<.1&&Math.abs(_+M)<.1&&Math.abs(b+y)<.1&&Math.abs(h+g+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(h+1)/2,w=(g+1)/2,P=(S+1)/2,C=(p+v)/4,E=(_+M)/4,A=(b+y)/4;return R>w&&R>P?R<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(R),r=C/n,o=E/n):w>P?w<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(w),n=C/r,o=A/r):P<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(P),n=E/o,r=A/o),this.set(n,r,o,t),this}let T=Math.sqrt((y-b)*(y-b)+(_-M)*(_-M)+(v-p)*(v-p));return Math.abs(T)<.001&&(T=1),this.x=(y-b)/T,this.y=(_-M)/T,this.z=(v-p)/T,this.w=Math.acos((h+g+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};J_.prototype.isVector4=!0;let Gn=J_;class eR extends sl{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gn(0,0,e,t),this.scissorTest=!1,this.viewport=new Gn(0,0,e,t),this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=new Ri({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:zi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new s_(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ss extends eR{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class mM extends Ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wi,this.minFilter=wi,this.wrapR=pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tR extends Ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wi,this.minFilter=wi,this.wrapR=pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Dh=class Dh{constructor(e,t,n,r,o,l,c,d,h,p,_,v,g,b,M,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,l,c,d,h,p,_,v,g,b,M,y)}set(e,t,n,r,o,l,c,d,h,p,_,v,g,b,M,y){const S=this.elements;return S[0]=e,S[4]=t,S[8]=n,S[12]=r,S[1]=o,S[5]=l,S[9]=c,S[13]=d,S[2]=h,S[6]=p,S[10]=_,S[14]=v,S[3]=g,S[7]=b,S[11]=M,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dh().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/zl.setFromMatrixColumn(e,0).length(),o=1/zl.setFromMatrixColumn(e,1).length(),l=1/zl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,o=e.z,l=Math.cos(n),c=Math.sin(n),d=Math.cos(r),h=Math.sin(r),p=Math.cos(o),_=Math.sin(o);if(e.order==="XYZ"){const v=l*p,g=l*_,b=c*p,M=c*_;t[0]=d*p,t[4]=-d*_,t[8]=h,t[1]=g+b*h,t[5]=v-M*h,t[9]=-c*d,t[2]=M-v*h,t[6]=b+g*h,t[10]=l*d}else if(e.order==="YXZ"){const v=d*p,g=d*_,b=h*p,M=h*_;t[0]=v+M*c,t[4]=b*c-g,t[8]=l*h,t[1]=l*_,t[5]=l*p,t[9]=-c,t[2]=g*c-b,t[6]=M+v*c,t[10]=l*d}else if(e.order==="ZXY"){const v=d*p,g=d*_,b=h*p,M=h*_;t[0]=v-M*c,t[4]=-l*_,t[8]=b+g*c,t[1]=g+b*c,t[5]=l*p,t[9]=M-v*c,t[2]=-l*h,t[6]=c,t[10]=l*d}else if(e.order==="ZYX"){const v=l*p,g=l*_,b=c*p,M=c*_;t[0]=d*p,t[4]=b*h-g,t[8]=v*h+M,t[1]=d*_,t[5]=M*h+v,t[9]=g*h-b,t[2]=-h,t[6]=c*d,t[10]=l*d}else if(e.order==="YZX"){const v=l*d,g=l*h,b=c*d,M=c*h;t[0]=d*p,t[4]=M-v*_,t[8]=b*_+g,t[1]=_,t[5]=l*p,t[9]=-c*p,t[2]=-h*p,t[6]=g*_+b,t[10]=v-M*_}else if(e.order==="XZY"){const v=l*d,g=l*h,b=c*d,M=c*h;t[0]=d*p,t[4]=-_,t[8]=h*p,t[1]=v*_+M,t[5]=l*p,t[9]=g*_-b,t[2]=b*_-g,t[6]=c*p,t[10]=M*_+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nR,e,iR)}lookAt(e,t,n){const r=this.elements;return br.subVectors(e,t),br.lengthSq()===0&&(br.z=1),br.normalize(),za.crossVectors(n,br),za.lengthSq()===0&&(Math.abs(n.z)===1?br.x+=1e-4:br.z+=1e-4,br.normalize(),za.crossVectors(n,br)),za.normalize(),od.crossVectors(br,za),r[0]=za.x,r[4]=od.x,r[8]=br.x,r[1]=za.y,r[5]=od.y,r[9]=br.y,r[2]=za.z,r[6]=od.z,r[10]=br.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,o=this.elements,l=n[0],c=n[4],d=n[8],h=n[12],p=n[1],_=n[5],v=n[9],g=n[13],b=n[2],M=n[6],y=n[10],S=n[14],T=n[3],R=n[7],w=n[11],P=n[15],C=r[0],E=r[4],A=r[8],z=r[12],U=r[1],H=r[5],B=r[9],$=r[13],k=r[2],K=r[6],W=r[10],G=r[14],ne=r[3],Z=r[7],F=r[11],pe=r[15];return o[0]=l*C+c*U+d*k+h*ne,o[4]=l*E+c*H+d*K+h*Z,o[8]=l*A+c*B+d*W+h*F,o[12]=l*z+c*$+d*G+h*pe,o[1]=p*C+_*U+v*k+g*ne,o[5]=p*E+_*H+v*K+g*Z,o[9]=p*A+_*B+v*W+g*F,o[13]=p*z+_*$+v*G+g*pe,o[2]=b*C+M*U+y*k+S*ne,o[6]=b*E+M*H+y*K+S*Z,o[10]=b*A+M*B+y*W+S*F,o[14]=b*z+M*$+y*G+S*pe,o[3]=T*C+R*U+w*k+P*ne,o[7]=T*E+R*H+w*K+P*Z,o[11]=T*A+R*B+w*W+P*F,o[15]=T*z+R*$+w*G+P*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],o=e[12],l=e[1],c=e[5],d=e[9],h=e[13],p=e[2],_=e[6],v=e[10],g=e[14],b=e[3],M=e[7],y=e[11],S=e[15],T=d*g-h*v,R=c*g-h*_,w=c*v-d*_,P=l*g-h*p,C=l*v-d*p,E=l*_-c*p;return t*(M*T-y*R+S*w)-n*(b*T-y*P+S*C)+r*(b*R-M*P+S*E)-o*(b*w-M*C+y*E)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],o=e[1],l=e[5],c=e[9],d=e[2],h=e[6],p=e[10];return t*(l*p-c*h)-n*(o*p-c*d)+r*(o*h-l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],l=e[4],c=e[5],d=e[6],h=e[7],p=e[8],_=e[9],v=e[10],g=e[11],b=e[12],M=e[13],y=e[14],S=e[15],T=t*c-n*l,R=t*d-r*l,w=t*h-o*l,P=n*d-r*c,C=n*h-o*c,E=r*h-o*d,A=p*M-_*b,z=p*y-v*b,U=p*S-g*b,H=_*y-v*M,B=_*S-g*M,$=v*S-g*y,k=T*$-R*B+w*H+P*U-C*z+E*A;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/k;return e[0]=(c*$-d*B+h*H)*K,e[1]=(r*B-n*$-o*H)*K,e[2]=(M*E-y*C+S*P)*K,e[3]=(v*C-_*E-g*P)*K,e[4]=(d*U-l*$-h*z)*K,e[5]=(t*$-r*U+o*z)*K,e[6]=(y*w-b*E-S*R)*K,e[7]=(p*E-v*w+g*R)*K,e[8]=(l*B-c*U+h*A)*K,e[9]=(n*U-t*B-o*A)*K,e[10]=(b*C-M*w+S*T)*K,e[11]=(_*w-p*C-g*T)*K,e[12]=(c*z-l*H-d*A)*K,e[13]=(t*H-n*z+r*A)*K,e[14]=(M*R-b*P-y*T)*K,e[15]=(p*P-_*R+v*T)*K,this}scale(e){const t=this.elements,n=e.x,r=e.y,o=e.z;return t[0]*=n,t[4]*=r,t[8]*=o,t[1]*=n,t[5]*=r,t[9]*=o,t[2]*=n,t[6]*=r,t[10]*=o,t[3]*=n,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),o=1-n,l=e.x,c=e.y,d=e.z,h=o*l,p=o*c;return this.set(h*l+n,h*c-r*d,h*d+r*c,0,h*c+r*d,p*c+n,p*d-r*l,0,h*d-r*c,p*d+r*l,o*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,o,l){return this.set(1,n,o,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,o=t._x,l=t._y,c=t._z,d=t._w,h=o+o,p=l+l,_=c+c,v=o*h,g=o*p,b=o*_,M=l*p,y=l*_,S=c*_,T=d*h,R=d*p,w=d*_,P=n.x,C=n.y,E=n.z;return r[0]=(1-(M+S))*P,r[1]=(g+w)*P,r[2]=(b-R)*P,r[3]=0,r[4]=(g-w)*C,r[5]=(1-(v+S))*C,r[6]=(y+T)*C,r[7]=0,r[8]=(b+R)*E,r[9]=(y-T)*E,r[10]=(1-(v+M))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let l=zl.set(r[0],r[1],r[2]).length();const c=zl.set(r[4],r[5],r[6]).length(),d=zl.set(r[8],r[9],r[10]).length();o<0&&(l=-l),cs.copy(this);const h=1/l,p=1/c,_=1/d;return cs.elements[0]*=h,cs.elements[1]*=h,cs.elements[2]*=h,cs.elements[4]*=p,cs.elements[5]*=p,cs.elements[6]*=p,cs.elements[8]*=_,cs.elements[9]*=_,cs.elements[10]*=_,t.setFromRotationMatrix(cs),n.x=l,n.y=c,n.z=d,this}makePerspective(e,t,n,r,o,l,c=vs,d=!1){const h=this.elements,p=2*o/(t-e),_=2*o/(n-r),v=(t+e)/(t-e),g=(n+r)/(n-r);let b,M;if(d)b=o/(l-o),M=l*o/(l-o);else if(c===vs)b=-(l+o)/(l-o),M=-2*l*o/(l-o);else if(c===ch)b=-l/(l-o),M=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=_,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=b,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,r,o,l,c=vs,d=!1){const h=this.elements,p=2/(t-e),_=2/(n-r),v=-(t+e)/(t-e),g=-(n+r)/(n-r);let b,M;if(d)b=1/(l-o),M=l/(l-o);else if(c===vs)b=-2/(l-o),M=-(l+o)/(l-o);else if(c===ch)b=-1/(l-o),M=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=0,h[12]=v,h[1]=0,h[5]=_,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=b,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Dh.prototype.isMatrix4=!0;let mn=Dh;const zl=new Q,cs=new mn,nR=new Q(0,0,0),iR=new Q(1,1,1),za=new Q,od=new Q,br=new Q,qS=new mn,$S=new Cu;class jo{constructor(e=0,t=0,n=0,r=jo.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,o=r[0],l=r[4],c=r[8],d=r[1],h=r[5],p=r[9],_=r[2],v=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-_,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-l,h)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-Ut(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,g),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-l,h));break;case"YZX":this._z=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-_,o)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-p,g),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qS,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $S.setFromEuler(this),this.setFromQuaternion($S,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jo.DEFAULT_ORDER="XYZ";class Yc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rR=0;const KS=new Q,kl=new Cu,ia=new mn,ld=new Q,ic=new Q,sR=new Q,aR=new Cu,ZS=new Q(1,0,0),JS=new Q(0,1,0),QS=new Q(0,0,1),jS={type:"added"},oR={type:"removed"},Bl={type:"childadded",child:null},Um={type:"childremoved",child:null};class Dr extends sl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rR++}),this.uuid=of(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dr.DEFAULT_UP.clone();const e=new Q,t=new jo,n=new Cu,r=new Q(1,1,1);function o(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mn},normalMatrix:{value:new mt}}),this.matrix=new mn,this.matrixWorld=new mn,this.matrixAutoUpdate=Dr.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kl.setFromAxisAngle(e,t),this.quaternion.multiply(kl),this}rotateOnWorldAxis(e,t){return kl.setFromAxisAngle(e,t),this.quaternion.premultiply(kl),this}rotateX(e){return this.rotateOnAxis(ZS,e)}rotateY(e){return this.rotateOnAxis(JS,e)}rotateZ(e){return this.rotateOnAxis(QS,e)}translateOnAxis(e,t){return KS.copy(e).applyQuaternion(this.quaternion),this.position.add(KS.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ZS,e)}translateY(e){return this.translateOnAxis(JS,e)}translateZ(e){return this.translateOnAxis(QS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ia.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ld.copy(e):ld.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ic.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ia.lookAt(ic,ld,this.up):ia.lookAt(ld,ic,this.up),this.quaternion.setFromRotationMatrix(ia),r&&(ia.extractRotation(r.matrixWorld),kl.setFromRotationMatrix(ia),this.quaternion.premultiply(kl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Jt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jS),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oR),Um.child=e,this.dispatchEvent(Um),Um.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ia.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ia.multiply(e.parent.matrixWorld)),e.applyMatrix4(ia),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jS),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,e,sR),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,aR,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*r,o[13]+=n-o[1]*t-o[5]*n-o[9]*r,o[14]+=r-o[2]*t-o[6]*n-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const _=d[h];o(e.shapes,_)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,h=this.material.length;d<h;d++)c.push(o(e.materials,this.material[d]));r.material=c}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];r.animations.push(o(e.animations,d))}}if(t){const c=l(e.geometries),d=l(e.materials),h=l(e.textures),p=l(e.images),_=l(e.shapes),v=l(e.skeletons),g=l(e.animations),b=l(e.nodes);c.length>0&&(n.geometries=c),d.length>0&&(n.materials=d),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),_.length>0&&(n.shapes=_),v.length>0&&(n.skeletons=v),g.length>0&&(n.animations=g),b.length>0&&(n.nodes=b)}return n.object=r,n;function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Dr.DEFAULT_UP=new Q(0,1,0);Dr.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ks extends Dr{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lR={type:"move"};class Om{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,o=null,l=null;const c=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){l=!0;for(const M of e.hand.values()){const y=t.getJointPose(M,n),S=this._getHandJoint(h,M);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const p=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],v=p.position.distanceTo(_.position),g=.02,b=.005;h.inputState.pinching&&v>g+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=g-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(lR)))}return c!==null&&(c.visible=r!==null),d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ks;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const gM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},ud={h:0,s:0,l:0};function Fm(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class qt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ki){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=kt.workingColorSpace){if(e=YA(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,l=2*n-o;this.r=Fm(l,o,e+1/3),this.g=Fm(l,o,e),this.b=Fm(l,o,e-1/3)}return kt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ki){function n(o){o!==void 0&&parseFloat(o)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(o,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ki){const n=gM[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}copyLinearToSRGB(e){return this.r=fu(e.r),this.g=fu(e.g),this.b=fu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ki){return kt.workingToColorSpace(Di.copy(this),e),Math.round(Ut(Di.r*255,0,255))*65536+Math.round(Ut(Di.g*255,0,255))*256+Math.round(Ut(Di.b*255,0,255))}getHexString(e=Ki){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.workingToColorSpace(Di.copy(this),t);const n=Di.r,r=Di.g,o=Di.b,l=Math.max(n,r,o),c=Math.min(n,r,o);let d,h;const p=(c+l)/2;if(c===l)d=0,h=0;else{const _=l-c;switch(h=p<=.5?_/(l+c):_/(2-l-c),l){case n:d=(r-o)/_+(r<o?6:0);break;case r:d=(o-n)/_+2;break;case o:d=(n-r)/_+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,t=kt.workingColorSpace){return kt.workingToColorSpace(Di.copy(this),t),e.r=Di.r,e.g=Di.g,e.b=Di.b,e}getStyle(e=Ki){kt.workingToColorSpace(Di.copy(this),e);const t=Di.r,n=Di.g,r=Di.b;return e!==Ki?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ka),this.setHSL(ka.h+e,ka.s+t,ka.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ka),e.getHSL(ud);const n=Pm(ka.h,ud.h,t),r=Pm(ka.s,ud.s,t),o=Pm(ka.l,ud.l,t);return this.setHSL(n,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*r,this.g=o[1]*t+o[4]*n+o[7]*r,this.b=o[2]*t+o[5]*n+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Di=new qt;qt.NAMES=gM;class uR extends Dr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jo,this.environmentIntensity=1,this.environmentRotation=new jo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fs=new Q,ra=new Q,zm=new Q,sa=new Q,Hl=new Q,Gl=new Q,ey=new Q,km=new Q,Bm=new Q,Hm=new Q,Gm=new Gn,Vm=new Gn,Wm=new Gn;class ms{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fs.subVectors(e,t),r.cross(fs);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,n,r,o){fs.subVectors(r,t),ra.subVectors(n,t),zm.subVectors(e,t);const l=fs.dot(fs),c=fs.dot(ra),d=fs.dot(zm),h=ra.dot(ra),p=ra.dot(zm),_=l*h-c*c;if(_===0)return o.set(0,0,0),null;const v=1/_,g=(h*d-c*p)*v,b=(l*p-c*d)*v;return o.set(1-g-b,b,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sa)===null?!1:sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(e,t,n,r,o,l,c,d){return this.getBarycoord(e,t,n,r,sa)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,sa.x),d.addScaledVector(l,sa.y),d.addScaledVector(c,sa.z),d)}static getInterpolatedAttribute(e,t,n,r,o,l){return Gm.setScalar(0),Vm.setScalar(0),Wm.setScalar(0),Gm.fromBufferAttribute(e,t),Vm.fromBufferAttribute(e,n),Wm.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(Gm,o.x),l.addScaledVector(Vm,o.y),l.addScaledVector(Wm,o.z),l}static isFrontFacing(e,t,n,r){return fs.subVectors(n,t),ra.subVectors(e,t),fs.cross(ra).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fs.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),fs.cross(ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ms.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ms.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,o){return ms.getInterpolation(e,this.a,this.b,this.c,t,n,r,o)}containsPoint(e){return ms.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ms.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,o=this.c;let l,c;Hl.subVectors(r,n),Gl.subVectors(o,n),km.subVectors(e,n);const d=Hl.dot(km),h=Gl.dot(km);if(d<=0&&h<=0)return t.copy(n);Bm.subVectors(e,r);const p=Hl.dot(Bm),_=Gl.dot(Bm);if(p>=0&&_<=p)return t.copy(r);const v=d*_-p*h;if(v<=0&&d>=0&&p<=0&&d-p>0)return l=d/(d-p),t.copy(n).addScaledVector(Hl,l);Hm.subVectors(e,o);const g=Hl.dot(Hm),b=Gl.dot(Hm);if(b>=0&&g<=b)return t.copy(o);const M=g*h-d*b;if(M<=0&&h>=0&&b<=0)return c=h/(h-b),t.copy(n).addScaledVector(Gl,c);const y=p*b-g*_;if(y<=0&&_-p>=0&&g-b>=0)return ey.subVectors(o,r),c=(_-p)/(_-p+(g-b)),t.copy(r).addScaledVector(ey,c);const S=1/(y+M+v);return l=M*S,c=v*S,t.copy(n).addScaledVector(Hl,l).addScaledVector(Gl,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class al{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ds.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ds.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ds.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,c=o.count;l<c;l++)e.isMesh===!0?e.getVertexPosition(l,ds):ds.fromBufferAttribute(o,l),ds.applyMatrix4(e.matrixWorld),this.expandByPoint(ds);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cd.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cd.copy(n.boundingBox)),cd.applyMatrix4(e.matrixWorld),this.union(cd)}const r=e.children;for(let o=0,l=r.length;o<l;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ds),ds.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rc),fd.subVectors(this.max,rc),Vl.subVectors(e.a,rc),Wl.subVectors(e.b,rc),Xl.subVectors(e.c,rc),Ba.subVectors(Wl,Vl),Ha.subVectors(Xl,Wl),Ro.subVectors(Vl,Xl);let t=[0,-Ba.z,Ba.y,0,-Ha.z,Ha.y,0,-Ro.z,Ro.y,Ba.z,0,-Ba.x,Ha.z,0,-Ha.x,Ro.z,0,-Ro.x,-Ba.y,Ba.x,0,-Ha.y,Ha.x,0,-Ro.y,Ro.x,0];return!Xm(t,Vl,Wl,Xl,fd)||(t=[1,0,0,0,1,0,0,0,1],!Xm(t,Vl,Wl,Xl,fd))?!1:(dd.crossVectors(Ba,Ha),t=[dd.x,dd.y,dd.z],Xm(t,Vl,Wl,Xl,fd))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ds).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ds).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const aa=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],ds=new Q,cd=new al,Vl=new Q,Wl=new Q,Xl=new Q,Ba=new Q,Ha=new Q,Ro=new Q,rc=new Q,fd=new Q,dd=new Q,Co=new Q;function Xm(s,e,t,n,r){for(let o=0,l=s.length-3;o<=l;o+=3){Co.fromArray(s,o);const c=r.x*Math.abs(Co.x)+r.y*Math.abs(Co.y)+r.z*Math.abs(Co.z),d=e.dot(Co),h=t.dot(Co),p=n.dot(Co);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>c)return!1}return!0}const jn=new Q,hd=new ot;let cR=0;class eo extends sl{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cR++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=HA,this.updateRanges=[],this.gpuType=ts,this.version=0,this._normalizationScale=e!==void 0?r_(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hd.fromBufferAttribute(this,t),hd.applyMatrix3(e),this.setXY(t,hd.x,hd.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix3(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$A(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):KA(e,this.array)}}class _M extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vM extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Sn extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}}const fR=new al,sc=new Q,Ym=new Q;class lf{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fR.setFromPoints(e).getCenter(n);let r=0;for(let o=0,l=e.length;o<l;o++)r=Math.max(r,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sc.subVectors(e,this.center);const t=sc.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(sc,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ym.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sc.copy(e.center).add(Ym)),this.expandByPoint(sc.copy(e.center).sub(Ym))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let dR=0;const Kr=new mn,qm=new Dr,Yl=new Q,Mr=new al,ac=new al,mi=new Q;class zr extends sl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dR++}),this.uuid=of(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(GA(e)?vM:_M)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new mt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kr.makeRotationFromQuaternion(e),this.applyMatrix4(Kr),this}rotateX(e){return Kr.makeRotationX(e),this.applyMatrix4(Kr),this}rotateY(e){return Kr.makeRotationY(e),this.applyMatrix4(Kr),this}rotateZ(e){return Kr.makeRotationZ(e),this.applyMatrix4(Kr),this}translate(e,t,n){return Kr.makeTranslation(e,t,n),this.applyMatrix4(Kr),this}scale(e,t,n){return Kr.makeScale(e,t,n),this.applyMatrix4(Kr),this}lookAt(e){return qm.lookAt(e),qm.updateMatrix(),this.applyMatrix4(qm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yl).negate(),this.translate(Yl.x,Yl.y,Yl.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,o=e.length;r<o;r++){const l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Sn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new al);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const o=t[n];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(mi.addVectors(this.boundingBox.min,Mr.min),this.boundingBox.expandByPoint(mi),mi.addVectors(this.boundingBox.max,Mr.max),this.boundingBox.expandByPoint(mi)):(this.boundingBox.expandByPoint(Mr.min),this.boundingBox.expandByPoint(Mr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const n=this.boundingSphere.center;if(Mr.setFromBufferAttribute(e),t)for(let o=0,l=t.length;o<l;o++){const c=t[o];ac.setFromBufferAttribute(c),this.morphTargetsRelative?(mi.addVectors(Mr.min,ac.min),Mr.expandByPoint(mi),mi.addVectors(Mr.max,ac.max),Mr.expandByPoint(mi)):(Mr.expandByPoint(ac.min),Mr.expandByPoint(ac.max))}Mr.getCenter(n);let r=0;for(let o=0,l=e.count;o<l;o++)mi.fromBufferAttribute(e,o),r=Math.max(r,n.distanceToSquared(mi));if(t)for(let o=0,l=t.length;o<l;o++){const c=t[o],d=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)mi.fromBufferAttribute(c,h),d&&(Yl.fromBufferAttribute(e,h),mi.add(Yl)),r=Math.max(r,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,o=t.uv;let l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new eo(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));const c=[],d=[],h=new Uint8Array(n.count);for(let z=0;z<n.count;z++)c[z]=new Q,d[z]=new Q;const p=new Q,_=new Q,v=new Q,g=new ot,b=new ot,M=new ot,y=new Q,S=new Q;function T(z,U,H){h[z]=h[U]=h[H]=1,p.fromBufferAttribute(n,z),_.fromBufferAttribute(n,U),v.fromBufferAttribute(n,H),g.fromBufferAttribute(o,z),b.fromBufferAttribute(o,U),M.fromBufferAttribute(o,H),_.sub(p),v.sub(p),b.sub(g),M.sub(g);const B=1/(b.x*M.y-M.x*b.y);isFinite(B)&&(y.copy(_).multiplyScalar(M.y).addScaledVector(v,-b.y).multiplyScalar(B),S.copy(v).multiplyScalar(b.x).addScaledVector(_,-M.x).multiplyScalar(B),c[z].add(y),c[U].add(y),c[H].add(y),d[z].add(S),d[U].add(S),d[H].add(S))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let z=0,U=R.length;z<U;++z){const H=R[z],B=H.start,$=H.count;for(let k=B,K=B+$;k<K;k+=3)T(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const w=new Q,P=new Q,C=new Q,E=new Q;function A(z){C.fromBufferAttribute(r,z),E.copy(C);const U=c[z];w.copy(U),w.sub(C.multiplyScalar(C.dot(U))).normalize(),P.crossVectors(E,U);const B=P.dot(d[z])<0?-1:1;l.setXYZW(z,w.x,w.y,w.z,B)}for(let z=0,U=n.count;z<U;++z)h[z]&&A(z);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let v=0,g=n.count;v<g;v++)n.setXYZ(v,0,0,0);const r=new Q,o=new Q,l=new Q,c=new Q,d=new Q,h=new Q,p=new Q,_=new Q;if(e)for(let v=0,g=e.count;v<g;v+=3){const b=e.getX(v+0),M=e.getX(v+1),y=e.getX(v+2);r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,y),p.subVectors(l,o),_.subVectors(r,o),p.cross(_),c.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),c.add(p),d.add(p),h.add(p),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(M,d.x,d.y,d.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let v=0,g=t.count;v<g;v+=3)r.fromBufferAttribute(t,v+0),o.fromBufferAttribute(t,v+1),l.fromBufferAttribute(t,v+2),p.subVectors(l,o),_.subVectors(r,o),p.cross(_),n.setXYZ(v+0,p.x,p.y,p.z),n.setXYZ(v+1,p.x,p.y,p.z),n.setXYZ(v+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(c,d){const h=c.array,p=c.itemSize,_=c.normalized,v=new h.constructor(d.length*p);let g=0,b=0;for(let M=0,y=d.length;M<y;M++){c.isInterleavedBufferAttribute?g=d[M]*c.data.stride+c.offset:g=d[M]*p;for(let S=0;S<p;S++)v[b++]=h[g++]}return new eo(v,p,_)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zr,n=this.index.array,r=this.attributes;for(const c in r){const d=r[c],h=e(d,n);t.setAttribute(c,h)}const o=this.morphAttributes;for(const c in o){const d=[],h=o[c];for(let p=0,_=h.length;p<_;p++){const v=h[p],g=e(v,n);d.push(g)}t.morphAttributes[c]=d}t.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let c=0,d=l.length;c<d;c++){const h=l[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const d in n){const h=n[d];e.data.attributes[d]=h.toJSON(e.data)}const r={};let o=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let _=0,v=h.length;_<v;_++){const g=h[_];p.push(g.toJSON(e.data))}p.length>0&&(r[d]=p,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const h in r){const p=r[h];this.setAttribute(h,p.clone(t))}const o=e.morphAttributes;for(const h in o){const p=[],_=o[h];for(let v=0,g=_.length;v<g;v++)p.push(_[v].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const l=e.groups;for(let h=0,p=l.length;h<p;h++){const _=l[h];this.addGroup(_.start,_.count,_.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $m=new Q,hR=new Q,pR=new mt;class Xa{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=$m.subVectors(n,t).cross(hR.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta($m),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pR.getNormalMatrix(e),r=this.coplanarPoint($m).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let mR=0;class Ih extends sl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mR++}),this.uuid=of(),this.name="",this.type="Material",this.blending=Tc,this.side=Jo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kb,this.blendDst=Zb,this.blendEquation=nu,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Hc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=UA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rm,this.stencilZFail=Rm,this.stencilZPass=Rm,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}if(t){const o=r(e.textures),l=r(e.images);o.length>0&&(n.textures=o),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xa().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const oa=new Q,Km=new Q,pd=new Q,md=new Q;class xM{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=oa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oa.copy(this.origin).addScaledVector(this.direction,t),oa.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Km.copy(e).add(t).multiplyScalar(.5),pd.copy(t).sub(e).normalize(),md.copy(this.origin).sub(Km);const o=e.distanceTo(t)*.5,l=-this.direction.dot(pd),c=md.dot(this.direction),d=-md.dot(pd),h=md.lengthSq(),p=Math.abs(1-l*l);let _,v,g,b;if(p>0)if(_=l*d-c,v=l*c-d,b=o*p,_>=0)if(v>=-b)if(v<=b){const M=1/p;_*=M,v*=M,g=_*(_+l*v+2*c)+v*(l*_+v+2*d)+h}else v=o,_=Math.max(0,-(l*v+c)),g=-_*_+v*(v+2*d)+h;else v=-o,_=Math.max(0,-(l*v+c)),g=-_*_+v*(v+2*d)+h;else v<=-b?(_=Math.max(0,-(-l*o+c)),v=_>0?-o:Math.min(Math.max(-o,-d),o),g=-_*_+v*(v+2*d)+h):v<=b?(_=0,v=Math.min(Math.max(-o,-d),o),g=v*(v+2*d)+h):(_=Math.max(0,-(l*o+c)),v=_>0?o:Math.min(Math.max(-o,-d),o),g=-_*_+v*(v+2*d)+h);else v=l>0?-o:o,_=Math.max(0,-(l*v+c)),g=-_*_+v*(v+2*d)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,_),r&&r.copy(Km).addScaledVector(pd,v),g}intersectSphere(e,t){if(e.radius<0)return null;oa.subVectors(e.center,this.origin);const n=oa.dot(this.direction),r=oa.dot(oa)-n*n,o=e.radius*e.radius;if(r>o)return null;const l=Math.sqrt(o-r),c=n-l,d=n+l;return d<0?null:c<0?this.at(d,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,o,l,c,d;const h=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,v=this.origin;return h>=0?(n=(e.min.x-v.x)*h,r=(e.max.x-v.x)*h):(n=(e.max.x-v.x)*h,r=(e.min.x-v.x)*h),p>=0?(o=(e.min.y-v.y)*p,l=(e.max.y-v.y)*p):(o=(e.max.y-v.y)*p,l=(e.min.y-v.y)*p),n>l||o>r||((o>n||isNaN(n))&&(n=o),(l<r||isNaN(r))&&(r=l),_>=0?(c=(e.min.z-v.z)*_,d=(e.max.z-v.z)*_):(c=(e.max.z-v.z)*_,d=(e.min.z-v.z)*_),n>d||c>r)||((c>n||n!==n)&&(n=c),(d<r||r!==r)&&(r=d),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oa)!==null}intersectTriangle(e,t,n,r,o){const l=this.origin,c=this.direction,d=c.x,h=c.y,p=c.z,_=e.x-l.x,v=e.y-l.y,g=e.z-l.z,b=t.x-l.x,M=t.y-l.y,y=t.z-l.z,S=n.x-l.x,T=n.y-l.y,R=n.z-l.z,w=Math.abs(d),P=Math.abs(h),C=Math.abs(p);let E,A,z,U,H,B,$,k,K,W,G,ne;if(w>=P&&w>=C?(z=d,B=_,K=b,ne=S,d>=0?(E=h,A=p,U=v,H=g,$=M,k=y,W=T,G=R):(E=p,A=h,U=g,H=v,$=y,k=M,W=R,G=T)):P>=C?(z=h,B=v,K=M,ne=T,h>=0?(E=p,A=d,U=g,H=_,$=y,k=b,W=R,G=S):(E=d,A=p,U=_,H=g,$=b,k=y,W=S,G=R)):(z=p,B=g,K=y,ne=R,p>=0?(E=d,A=h,U=_,H=v,$=b,k=M,W=S,G=T):(E=h,A=d,U=v,H=_,$=M,k=b,W=T,G=S)),z===0)return null;const Z=E/z,F=A/z,pe=1/z,ze=U-Z*B,We=H-F*B,I=$-Z*K,J=k-F*K,fe=W-Z*ne,xe=G-F*ne,Se=fe*J-xe*I,Ce=ze*xe-We*fe,it=I*We-J*ze;if(r){if(Se<0||Ce<0||it<0)return null}else if((Se<0||Ce<0||it<0)&&(Se>0||Ce>0||it>0))return null;const ke=Se+Ce+it;if(ke===0)return null;const Qe=pe*(Se*B+Ce*K+it*ne);return(ke>0?Qe<0:Qe>0)?null:this.at(Qe/ke,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class m0 extends Ih{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jo,this.combine=Jb,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ty=new mn,Po=new xM,gd=new lf,ny=new Q,_d=new Q,vd=new Q,xd=new Q,Zm=new Q,Sd=new Q,iy=new Q,yd=new Q;class Ur extends Dr{constructor(e=new zr,t=new m0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){const c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,o=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(o&&c){Sd.set(0,0,0);for(let d=0,h=o.length;d<h;d++){const p=c[d],_=o[d];p!==0&&(Zm.fromBufferAttribute(_,e),l?Sd.addScaledVector(Zm,p):Sd.addScaledVector(Zm.sub(t),p))}t.add(Sd)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gd.copy(n.boundingSphere),gd.applyMatrix4(o),Po.copy(e.ray).recast(e.near),!(gd.containsPoint(Po.origin)===!1&&(Po.intersectSphere(gd,ny)===null||Po.origin.distanceToSquared(ny)>(e.far-e.near)**2))&&(ty.copy(o).invert(),Po.copy(e.ray).applyMatrix4(ty),!(n.boundingBox!==null&&Po.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Po)))}_computeIntersections(e,t,n){let r;const o=this.geometry,l=this.material,c=o.index,d=o.attributes.position,h=o.attributes.uv,p=o.attributes.uv1,_=o.attributes.normal,v=o.groups,g=o.drawRange;if(c!==null)if(Array.isArray(l))for(let b=0,M=v.length;b<M;b++){const y=v[b],S=l[y.materialIndex],T=Math.max(y.start,g.start),R=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let w=T,P=R;w<P;w+=3){const C=c.getX(w),E=c.getX(w+1),A=c.getX(w+2);r=bd(this,S,e,n,h,p,_,C,E,A),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const b=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let y=b,S=M;y<S;y+=3){const T=c.getX(y),R=c.getX(y+1),w=c.getX(y+2);r=bd(this,l,e,n,h,p,_,T,R,w),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(d!==void 0)if(Array.isArray(l))for(let b=0,M=v.length;b<M;b++){const y=v[b],S=l[y.materialIndex],T=Math.max(y.start,g.start),R=Math.min(d.count,Math.min(y.start+y.count,g.start+g.count));for(let w=T,P=R;w<P;w+=3){const C=w,E=w+1,A=w+2;r=bd(this,S,e,n,h,p,_,C,E,A),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const b=Math.max(0,g.start),M=Math.min(d.count,g.start+g.count);for(let y=b,S=M;y<S;y+=3){const T=y,R=y+1,w=y+2;r=bd(this,l,e,n,h,p,_,T,R,w),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}}function gR(s,e,t,n,r,o,l,c){let d;if(e.side===or?d=n.intersectTriangle(l,o,r,!0,c):d=n.intersectTriangle(r,o,l,e.side===Jo,c),d===null)return null;yd.copy(c),yd.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(yd);return h<t.near||h>t.far?null:{distance:h,point:yd.clone(),object:s}}function bd(s,e,t,n,r,o,l,c,d,h){s.getVertexPosition(c,_d),s.getVertexPosition(d,vd),s.getVertexPosition(h,xd);const p=gR(s,e,t,n,_d,vd,xd,iy);if(p){const _=new Q;ms.getBarycoord(iy,_d,vd,xd,_),r&&(p.uv=ms.getInterpolatedAttribute(r,c,d,h,_,new ot)),o&&(p.uv1=ms.getInterpolatedAttribute(o,c,d,h,_,new ot)),l&&(p.normal=ms.getInterpolatedAttribute(l,c,d,h,_,new Q),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const v={a:c,b:d,c:h,normal:new Q,materialIndex:0};ms.getNormal(_d,vd,xd,v.normal),p.face=v,p.barycoord=_}return p}class SM extends Ri{constructor(e=null,t=1,n=1,r,o,l,c,d,h=wi,p=wi,_,v){super(null,l,c,d,h,p,r,o,_,v),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ry extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ql=new mn,sy=new mn,Md=[],ay=new al,_R=new mn,oc=new Ur,lc=new lf;class vR extends Ur{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ry(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,_R)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new al),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ql),ay.copy(e.boundingBox).applyMatrix4(ql),this.boundingBox.union(ay)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lf),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ql),lc.copy(e.boundingSphere).applyMatrix4(ql),this.boundingSphere.union(lc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=n.length+1,l=e*o+1;for(let c=0;c<n.length;c++)n[c]=r[l+c]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(oc.geometry=this.geometry,oc.material=this.material,oc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(n),e.ray.intersectsSphere(lc)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,ql),sy.multiplyMatrices(n,ql),oc.matrixWorld=sy,oc.raycast(e,Md);for(let l=0,c=Md.length;l<c;l++){const d=Md[l];d.instanceId=o,d.object=this,t.push(d)}Md.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ry(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new SM(new Float32Array(r*this.count),r,this.count,e_,ts));const o=this.morphTexture.source.data.data;let l=0;for(let h=0;h<n.length;h++)l+=n[h];const c=this.geometry.morphTargetsRelative?1:1-l,d=r*e;return o[d]=c,o.set(n,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Lo=new lf,xR=new ot(.5,.5),Ed=new Q;class fh{constructor(e=new Xa,t=new Xa,n=new Xa,r=new Xa,o=new Xa,l=new Xa){this.planes=[e,t,n,r,o,l]}set(e,t,n,r,o,l){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(o),c[5].copy(l),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vs,n=!1){const r=this.planes,o=e.elements,l=o[0],c=o[1],d=o[2],h=o[3],p=o[4],_=o[5],v=o[6],g=o[7],b=o[8],M=o[9],y=o[10],S=o[11],T=o[12],R=o[13],w=o[14],P=o[15];if(r[0].setComponents(h-l,g-p,S-b,P-T).normalize(),r[1].setComponents(h+l,g+p,S+b,P+T).normalize(),r[2].setComponents(h+c,g+_,S+M,P+R).normalize(),r[3].setComponents(h-c,g-_,S-M,P-R).normalize(),n)r[4].setComponents(d,v,y,w).normalize(),r[5].setComponents(h-d,g-v,S-y,P-w).normalize();else if(r[4].setComponents(h-d,g-v,S-y,P-w).normalize(),t===vs)r[5].setComponents(h+d,g+v,S+y,P+w).normalize();else if(t===ch)r[5].setComponents(d,v,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lo)}intersectsSprite(e){Lo.center.set(0,0,0);const t=xR.distanceTo(e.center);return Lo.radius=.7071067811865476+t,Lo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lo)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Ed.x=r.normal.x>0?e.max.x:e.min.x,Ed.y=r.normal.y>0?e.max.y:e.min.y,Ed.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ed)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const oy=new mn;class a_{constructor(){this.coordinateSystem=vs,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const o=t[r];oy.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[r]===void 0&&(n[r]=new fh),n[r].setFromProjectionMatrix(oy,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fh),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new a_().copy(this)}}class yM extends Ri{constructor(e=[],t=Su,n,r,o,l,c,d,h,p){super(e,t,n,r,o,l,c,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class SR extends Ri{constructor(e,t,n,r,o,l,c,d,h){super(e,t,n,r,o,l,c,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class el extends Ri{constructor(e,t,n=Xs,r,o,l,c=wi,d=wi,h,p=ao,_=1){if(p!==ao&&p!==$a)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:_};super(v,r,o,l,c,d,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new s_(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class bM extends el{constructor(e,t=Xs,n=Su,r,o,l=wi,c=wi,d,h=ao){const p={width:e,height:e,depth:1},_=[p,p,p,p,p,p];super(e,e,t,n,r,o,l,c,d,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class MM extends Ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ar extends zr{constructor(e=1,t=1,n=1,r=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:o,depthSegments:l};const c=this;r=Math.floor(r),o=Math.floor(o),l=Math.floor(l);const d=[],h=[],p=[],_=[];let v=0,g=0;b("z","y","x",-1,-1,n,t,e,l,o,0),b("z","y","x",1,-1,n,t,-e,l,o,1),b("x","z","y",1,1,e,n,t,r,l,2),b("x","z","y",1,-1,e,n,-t,r,l,3),b("x","y","z",1,-1,e,t,n,r,o,4),b("x","y","z",-1,-1,e,t,-n,r,o,5),this.setIndex(d),this.setAttribute("position",new Sn(h,3)),this.setAttribute("normal",new Sn(p,3)),this.setAttribute("uv",new Sn(_,2));function b(M,y,S,T,R,w,P,C,E,A,z){const U=w/E,H=P/A,B=w/2,$=P/2,k=C/2,K=E+1,W=A+1;let G=0,ne=0;const Z=new Q;for(let F=0;F<W;F++){const pe=F*H-$;for(let ze=0;ze<K;ze++){const We=ze*U-B;Z[M]=We*T,Z[y]=pe*R,Z[S]=k,h.push(Z.x,Z.y,Z.z),Z[M]=0,Z[y]=0,Z[S]=C>0?1:-1,p.push(Z.x,Z.y,Z.z),_.push(ze/E),_.push(1-F/A),G+=1}}for(let F=0;F<A;F++)for(let pe=0;pe<E;pe++){const ze=v+pe+K*F,We=v+pe+K*(F+1),I=v+(pe+1)+K*(F+1),J=v+(pe+1)+K*F;d.push(ze,We,J),d.push(We,I,J),ne+=6}c.addGroup(g,ne,z),g+=ne,v+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ar(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class la extends zr{constructor(e=1,t=1,n=1,r=32,o=1,l=!1,c=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:d};const h=this;r=Math.floor(r),o=Math.floor(o);const p=[],_=[],v=[],g=[];let b=0;const M=[],y=n/2;let S=0;T(),l===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(p),this.setAttribute("position",new Sn(_,3)),this.setAttribute("normal",new Sn(v,3)),this.setAttribute("uv",new Sn(g,2));function T(){const w=new Q,P=new Q;let C=0;const E=(t-e)/n;for(let A=0;A<=o;A++){const z=[],U=A/o,H=U*(t-e)+e;for(let B=0;B<=r;B++){const $=B/r,k=$*d+c,K=Math.sin(k),W=Math.cos(k);P.x=H*K,P.y=-U*n+y,P.z=H*W,_.push(P.x,P.y,P.z),w.set(K,E,W).normalize(),v.push(w.x,w.y,w.z),g.push($,1-U),z.push(b++)}M.push(z)}for(let A=0;A<r;A++)for(let z=0;z<o;z++){const U=M[z][A],H=M[z+1][A],B=M[z+1][A+1],$=M[z][A+1];(e>0||z!==0)&&(p.push(U,H,$),C+=3),(t>0||z!==o-1)&&(p.push(H,B,$),C+=3)}h.addGroup(S,C,0),S+=C}function R(w){const P=b,C=new ot,E=new Q;let A=0;const z=w===!0?e:t,U=w===!0?1:-1;for(let B=1;B<=r;B++)_.push(0,y*U,0),v.push(0,U,0),g.push(.5,.5),b++;const H=b;for(let B=0;B<=r;B++){const k=B/r*d+c,K=Math.cos(k),W=Math.sin(k);E.x=z*W,E.y=y*U,E.z=z*K,_.push(E.x,E.y,E.z),v.push(0,U,0),C.x=K*.5+.5,C.y=W*.5*U+.5,g.push(C.x,C.y),b++}for(let B=0;B<r;B++){const $=P+B,k=H+B;w===!0?p.push(k,k+1,$):p.push(k+1,k,$),A+=3}h.addGroup(S,A,w===!0?1:2),S+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ya{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),o=0;t.push(0);for(let l=1;l<=e;l++)n=this.getPoint(l/e),o+=n.distanceTo(r),t.push(o),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const o=n.length;let l;t?l=t:l=e*n[o-1];let c=0,d=o-1,h;for(;c<=d;)if(r=Math.floor(c+(d-c)/2),h=n[r]-l,h<0)c=r+1;else if(h>0)d=r-1;else{d=r;break}if(r=d,n[r]===l)return r/(o-1);const p=n[r],v=n[r+1]-p,g=(l-p)/v;return(r+g)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);const l=this.getPoint(r),c=this.getPoint(o),d=t||(l.isVector2?new ot:new Q);return d.copy(c).sub(l).normalize(),d}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new Q,r=[],o=[],l=[],c=new Q,d=new mn;for(let g=0;g<=e;g++){const b=g/e;r[g]=this.getTangentAt(b,new Q)}o[0]=new Q,l[0]=new Q;let h=Number.MAX_VALUE;const p=Math.abs(r[0].x),_=Math.abs(r[0].y),v=Math.abs(r[0].z);p<=h&&(h=p,n.set(1,0,0)),_<=h&&(h=_,n.set(0,1,0)),v<=h&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),o[0].crossVectors(r[0],c),l[0].crossVectors(r[0],o[0]);for(let g=1;g<=e;g++){if(o[g]=o[g-1].clone(),l[g]=l[g-1].clone(),c.crossVectors(r[g-1],r[g]),c.length()>Number.EPSILON){c.normalize();const b=Math.acos(Ut(r[g-1].dot(r[g]),-1,1));o[g].applyMatrix4(d.makeRotationAxis(c,b))}l[g].crossVectors(r[g],o[g])}if(t===!0){let g=Math.acos(Ut(o[0].dot(o[e]),-1,1));g/=e,r[0].dot(c.crossVectors(o[0],o[e]))>0&&(g=-g);for(let b=1;b<=e;b++)o[b].applyMatrix4(d.makeRotationAxis(r[b],g*b)),l[b].crossVectors(r[b],o[b])}return{tangents:r,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class EM extends ya{constructor(e=0,t=0,n=1,r=1,o=0,l=Math.PI*2,c=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=c,this.aRotation=d}getPoint(e,t=new ot){const n=t,r=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const l=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(l?o=0:o=r),this.aClockwise===!0&&!l&&(o===r?o=-r:o=o-r);const c=this.aStartAngle+e*o;let d=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const p=Math.cos(this.aRotation),_=Math.sin(this.aRotation),v=d-this.aX,g=h-this.aY;d=v*p-g*_+this.aX,h=v*_+g*p+this.aY}return n.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yR extends EM{constructor(e,t,n,r,o,l){super(e,t,n,n,r,o,l),this.isArcCurve=!0,this.type="ArcCurve"}}function o_(){let s=0,e=0,t=0,n=0;function r(o,l,c,d){s=o,e=c,t=-3*o+3*l-2*c-d,n=2*o-2*l+c+d}return{initCatmullRom:function(o,l,c,d,h){r(l,c,h*(c-o),h*(d-l))},initNonuniformCatmullRom:function(o,l,c,d,h,p,_){let v=(l-o)/h-(c-o)/(h+p)+(c-l)/p,g=(c-l)/p-(d-l)/(p+_)+(d-c)/_;v*=p,g*=p,r(l,c,v,g)},calc:function(o){const l=o*o,c=l*o;return s+e*o+t*l+n*c}}}const ly=new Q,uy=new Q,Jm=new o_,Qm=new o_,jm=new o_;class TM extends ya{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Q){const n=t,r=this.points,o=r.length,l=(o-(this.closed?0:1))*e;let c=Math.floor(l),d=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:d===0&&c===o-1&&(c=o-2,d=1);let h,p;this.closed||c>0?h=r[(c-1)%o]:(uy.subVectors(r[0],r[1]).add(r[0]),h=uy);const _=r[c%o],v=r[(c+1)%o];if(this.closed||c+2<o?p=r[(c+2)%o]:(ly.subVectors(r[o-1],r[o-2]).add(r[o-1]),p=ly),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let b=Math.pow(h.distanceToSquared(_),g),M=Math.pow(_.distanceToSquared(v),g),y=Math.pow(v.distanceToSquared(p),g);M<1e-4&&(M=1),b<1e-4&&(b=M),y<1e-4&&(y=M),Jm.initNonuniformCatmullRom(h.x,_.x,v.x,p.x,b,M,y),Qm.initNonuniformCatmullRom(h.y,_.y,v.y,p.y,b,M,y),jm.initNonuniformCatmullRom(h.z,_.z,v.z,p.z,b,M,y)}else this.curveType==="catmullrom"&&(Jm.initCatmullRom(h.x,_.x,v.x,p.x,this.tension),Qm.initCatmullRom(h.y,_.y,v.y,p.y,this.tension),jm.initCatmullRom(h.z,_.z,v.z,p.z,this.tension));return n.set(Jm.calc(d),Qm.calc(d),jm.calc(d)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Q().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function cy(s,e,t,n,r){const o=(n-e)*.5,l=(r-t)*.5,c=s*s,d=s*c;return(2*t-2*n+o+l)*d+(-3*t+3*n-2*o-l)*c+o*s+t}function bR(s,e){const t=1-s;return t*t*e}function MR(s,e){return 2*(1-s)*s*e}function ER(s,e){return s*s*e}function wc(s,e,t,n){return bR(s,e)+MR(s,t)+ER(s,n)}function TR(s,e){const t=1-s;return t*t*t*e}function wR(s,e){const t=1-s;return 3*t*t*s*e}function AR(s,e){return 3*(1-s)*s*s*e}function RR(s,e){return s*s*s*e}function Ac(s,e,t,n,r){return TR(s,e)+wR(s,t)+AR(s,n)+RR(s,r)}class CR extends ya{constructor(e=new ot,t=new ot,n=new ot,r=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ot){const n=t,r=this.v0,o=this.v1,l=this.v2,c=this.v3;return n.set(Ac(e,r.x,o.x,l.x,c.x),Ac(e,r.y,o.y,l.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class PR extends ya{constructor(e=new Q,t=new Q,n=new Q,r=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Q){const n=t,r=this.v0,o=this.v1,l=this.v2,c=this.v3;return n.set(Ac(e,r.x,o.x,l.x,c.x),Ac(e,r.y,o.y,l.y,c.y),Ac(e,r.z,o.z,l.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class LR extends ya{constructor(e=new ot,t=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ot){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ot){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class NR extends ya{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Q){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class DR extends ya{constructor(e=new ot,t=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ot){const n=t,r=this.v0,o=this.v1,l=this.v2;return n.set(wc(e,r.x,o.x,l.x),wc(e,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wM extends ya{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){const n=t,r=this.v0,o=this.v1,l=this.v2;return n.set(wc(e,r.x,o.x,l.x),wc(e,r.y,o.y,l.y),wc(e,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class IR extends ya{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ot){const n=t,r=this.points,o=(r.length-1)*e,l=Math.floor(o),c=o-l,d=r[l===0?l:l-1],h=r[l],p=r[l>r.length-2?r.length-1:l+1],_=r[l>r.length-3?r.length-1:l+2];return n.set(cy(c,d.x,h.x,p.x,_.x),cy(c,d.y,h.y,p.y,_.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ot().fromArray(r))}return this}}var UR=Object.freeze({__proto__:null,ArcCurve:yR,CatmullRomCurve3:TM,CubicBezierCurve:CR,CubicBezierCurve3:PR,EllipseCurve:EM,LineCurve:LR,LineCurve3:NR,QuadraticBezierCurve:DR,QuadraticBezierCurve3:wM,SplineCurve:IR});class tl extends zr{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const o=e/2,l=t/2,c=Math.floor(n),d=Math.floor(r),h=c+1,p=d+1,_=e/c,v=t/d,g=[],b=[],M=[],y=[];for(let S=0;S<p;S++){const T=S*v-l;for(let R=0;R<h;R++){const w=R*_-o;b.push(w,-T,0),M.push(0,0,1),y.push(R/c),y.push(1-S/d)}}for(let S=0;S<d;S++)for(let T=0;T<c;T++){const R=T+h*S,w=T+h*(S+1),P=T+1+h*(S+1),C=T+1+h*S;g.push(R,w,C),g.push(w,P,C)}this.setIndex(g),this.setAttribute("position",new Sn(b,3)),this.setAttribute("normal",new Sn(M,3)),this.setAttribute("uv",new Sn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.width,e.height,e.widthSegments,e.heightSegments)}}class l_ extends zr{constructor(e=.5,t=1,n=32,r=1,o=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:o,thetaLength:l},n=Math.max(3,n),r=Math.max(1,r);const c=[],d=[],h=[],p=[];let _=e;const v=(t-e)/r,g=new Q,b=new ot;for(let M=0;M<=r;M++){for(let y=0;y<=n;y++){const S=o+y/n*l;g.x=_*Math.cos(S),g.y=_*Math.sin(S),d.push(g.x,g.y,g.z),h.push(0,0,1),b.x=(g.x/t+1)/2,b.y=(g.y/t+1)/2,p.push(b.x,b.y)}_+=v}for(let M=0;M<r;M++){const y=M*(n+1);for(let S=0;S<n;S++){const T=S+y,R=T,w=T+n+1,P=T+n+2,C=T+1;c.push(R,w,C),c.push(w,P,C)}}this.setIndex(c),this.setAttribute("position",new Sn(d,3)),this.setAttribute("normal",new Sn(h,3)),this.setAttribute("uv",new Sn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l_(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class u_ extends zr{constructor(e=1,t=.4,n=12,r=48,o=Math.PI*2,l=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:o,thetaStart:l,thetaLength:c},n=Math.floor(n),r=Math.floor(r);const d=[],h=[],p=[],_=[],v=new Q,g=new Q,b=new Q;for(let M=0;M<=n;M++){const y=l+M/n*c;for(let S=0;S<=r;S++){const T=S/r*o;g.x=(e+t*Math.cos(y))*Math.cos(T),g.y=(e+t*Math.cos(y))*Math.sin(T),g.z=t*Math.sin(y),h.push(g.x,g.y,g.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),b.subVectors(g,v).normalize(),p.push(b.x,b.y,b.z),_.push(S/r),_.push(M/n)}}for(let M=1;M<=n;M++)for(let y=1;y<=r;y++){const S=(r+1)*M+y-1,T=(r+1)*(M-1)+y-1,R=(r+1)*(M-1)+y,w=(r+1)*M+y;d.push(S,T,w),d.push(T,R,w)}this.setIndex(d),this.setAttribute("position",new Sn(h,3)),this.setAttribute("normal",new Sn(p,3)),this.setAttribute("uv",new Sn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new u_(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class c_ extends zr{constructor(e=new wM(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),t=64,n=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:o};const l=e.computeFrenetFrames(t,o);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;const c=new Q,d=new Q,h=new ot;let p=new Q;const _=[],v=[],g=[],b=[];M(),this.setIndex(b),this.setAttribute("position",new Sn(_,3)),this.setAttribute("normal",new Sn(v,3)),this.setAttribute("uv",new Sn(g,2));function M(){for(let R=0;R<t;R++)y(R);y(o===!1?t:0),T(),S()}function y(R){p=e.getPointAt(R/t,p);const w=l.normals[R],P=l.binormals[R];for(let C=0;C<=r;C++){const E=C/r*Math.PI*2,A=Math.sin(E),z=-Math.cos(E);d.x=z*w.x+A*P.x,d.y=z*w.y+A*P.y,d.z=z*w.z+A*P.z,d.normalize(),v.push(d.x,d.y,d.z),c.x=p.x+n*d.x,c.y=p.y+n*d.y,c.z=p.z+n*d.z,_.push(c.x,c.y,c.z)}}function S(){for(let R=1;R<=t;R++)for(let w=1;w<=r;w++){const P=(r+1)*(R-1)+(w-1),C=(r+1)*R+(w-1),E=(r+1)*R+w,A=(r+1)*(R-1)+w;b.push(P,C,A),b.push(C,E,A)}}function T(){for(let R=0;R<=t;R++)for(let w=0;w<=r;w++)h.x=R/t,h.y=w/r,g.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new c_(new UR[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function bu(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const r=s[t][n];if(fy(r))r.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(fy(r[0])){const o=[];for(let l=0,c=r.length;l<c;l++)o[l]=r[l].clone();e[t][n]=o}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Xi(s){const e={};for(let t=0;t<s.length;t++){const n=bu(s[t]);for(const r in n)e[r]=n[r]}return e}function fy(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function OR(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function AM(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}const FR={clone:bu,merge:Xi};var zR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ys extends Ih{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zR,this.fragmentShader=kR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bu(e.uniforms),this.uniformsGroups=OR(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(r.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Gn().fromArray(r.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new mn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class BR extends Ys{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class HR extends Ih{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=DA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class GR extends Ih{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const eg={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(dy(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!dy(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function dy(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class VR{constructor(e,t,n){const r=this;let o=!1,l=0,c=0,d;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){c++,o===!1&&r.onStart!==void 0&&r.onStart(p,l,c),o=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,c),l===c&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,_){return h.push(p,_),this},this.removeHandler=function(p){const _=h.indexOf(p);return _!==-1&&h.splice(_,2),this},this.getHandler=function(p){for(let _=0,v=h.length;_<v;_+=2){const g=h[_],b=h[_+1];if(g.global&&(g.lastIndex=0),g.test(p))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const WR=new VR;class f_{constructor(e){this.manager=e!==void 0?e:WR,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,o){n.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}f_.DEFAULT_MATERIAL_NAME="__DEFAULT";const $l=new WeakMap;class XR extends f_{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,l=eg.get(`image:${e}`);if(l!==void 0){if(l.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(l),o.manager.itemEnd(e)},0);else{let _=$l.get(l);_===void 0&&(_=[],$l.set(l,_)),_.push({onLoad:t,onError:r})}return l}const c=Xc("img");function d(){p(),t&&t(this);const _=$l.get(this)||[];for(let v=0;v<_.length;v++){const g=_[v];g.onLoad&&g.onLoad(this)}$l.delete(this),o.manager.itemEnd(e)}function h(_){p(),r&&r(_),eg.remove(`image:${e}`);const v=$l.get(this)||[];for(let g=0;g<v.length;g++){const b=v[g];b.onError&&b.onError(_)}$l.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function p(){c.removeEventListener("load",d,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",d,!1),c.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),eg.add(`image:${e}`,c),o.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}}class YR extends f_{constructor(e){super(e)}load(e,t,n,r){const o=new Ri,l=new XR(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(e,function(c){o.image=c,o.needsUpdate=!0,t!==void 0&&t(o)},n,r),o}}const Td=new Q,wd=new Cu,Ds=new Q;class RM extends Dr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mn,this.projectionMatrix=new mn,this.projectionMatrixInverse=new mn,this.coordinateSystem=vs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Td,wd,Ds),Ds.x===1&&Ds.y===1&&Ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Td,wd,Ds.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Td,wd,Ds),Ds.x===1&&Ds.y===1&&Ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Td,wd,Ds.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ga=new Q,hy=new ot,py=new ot;class ps extends RM{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=p0*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return p0*2*Math.atan(Math.tan(Cm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ga.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ga.x,Ga.y).multiplyScalar(-e/Ga.z),Ga.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ga.x,Ga.y).multiplyScalar(-e/Ga.z)}getViewSize(e,t){return this.getViewBounds(e,hy,py),t.subVectors(py,hy)}setViewOffset(e,t,n,r,o,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cm*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,o=-.5*r;const l=this.view;if(this.view!==null&&this.view.enabled){const d=l.fullWidth,h=l.fullHeight;o+=l.offsetX*r/d,t-=l.offsetY*n/h,r*=l.width/d,n*=l.height/h}const c=this.filmOffset;c!==0&&(o+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}let d_=class extends RM{constructor(e=-1,t=1,n=1,r=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=n-e,l=n+e,c=r+t,d=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,l=o+h*this.view.width,c-=p*this.view.offsetY,d=c-p*this.view.height}this.projectionMatrix.makeOrthographic(o,l,c,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};const Kl=-90,Zl=1;class g0 extends Dr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ps(Kl,Zl,e,t);r.layers=this.layers,this.add(r);const o=new ps(Kl,Zl,e,t);o.layers=this.layers,this.add(o);const l=new ps(Kl,Zl,e,t);l.layers=this.layers,this.add(l);const c=new ps(Kl,Zl,e,t);c.layers=this.layers,this.add(c);const d=new ps(Kl,Zl,e,t);d.layers=this.layers,this.add(d);const h=new ps(Kl,Zl,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,o,l,c,d]=t;for(const h of t)this.remove(h);if(e===vs)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===ch)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,l,c,d,h,p]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(_,v,g),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}}class qR extends ps{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const my=new mn;class $R{constructor(e,t,n=0,r=1/0){this.ray=new xM(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Yc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Jt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return my.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(my),this}intersectObject(e,t=!0,n=[]){return _0(e,this,n,t),n.sort(gy),n}intersectObjects(e,t=!0,n=[]){for(let r=0,o=e.length;r<o;r++)_0(e[r],this,n,t);return n.sort(gy),n}}function gy(s,e){return s.distance-e.distance}function _0(s,e,t,n){let r=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const o=s.children;for(let l=0,c=o.length;l<c;l++)_0(o[l],e,t,!0)}}class KR{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,dt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function _y(s,e,t,n){const r=ZR(n);switch(t){case uM:return s*e;case e_:return s*e/r.components*r.byteLength;case t_:return s*e/r.components*r.byteLength;case Qo:return s*e*2/r.components*r.byteLength;case n_:return s*e*2/r.components*r.byteLength;case cM:return s*e*3/r.components*r.byteLength;case _s:return s*e*4/r.components*r.byteLength;case i_:return s*e*4/r.components*r.byteLength;case Xd:case Yd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qd:case $d:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kg:case Hg:return Math.max(s,16)*Math.max(e,8)/4;case zg:case Bg:return Math.max(s,8)*Math.max(e,8)/2;case Gg:case Vg:case Xg:case Yg:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wg:case oh:case qg:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $g:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kg:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zg:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Jg:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qg:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jg:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case e0:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case t0:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case n0:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case i0:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case r0:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case s0:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case a0:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case o0:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case l0:case u0:case c0:return Math.ceil(s/4)*Math.ceil(e/4)*16;case f0:case d0:return Math.ceil(s/4)*Math.ceil(e/4)*8;case lh:case h0:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ZR(s){switch(s){case Cr:case sM:return{byteLength:1,components:1};case Vc:case aM:case ys:return{byteLength:2,components:1};case Q0:case j0:return{byteLength:2,components:4};case Xs:case J0:case ts:return{byteLength:4,components:1};case oM:case lM:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:K0}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=K0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function CM(){let s=null,e=!1,t=null,n=null;function r(o,l){n=s.requestAnimationFrame(r),t(o,l)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(r),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function JR(s){const e=new WeakMap;function t(c,d){const h=c.array,p=c.usage,_=h.byteLength,v=s.createBuffer();s.bindBuffer(d,v),s.bufferData(d,h,p),c.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:_}}function n(c,d,h){const p=d.array,_=d.updateRanges;if(s.bindBuffer(h,c),_.length===0)s.bufferSubData(h,0,p);else{_.sort((g,b)=>g.start-b.start);let v=0;for(let g=1;g<_.length;g++){const b=_[v],M=_[g];M.start<=b.start+b.count+1?b.count=Math.max(b.count,M.start+M.count-b.start):(++v,_[v]=M)}_.length=v+1;for(let g=0,b=_.length;g<b;g++){const M=_[g];s.bufferSubData(h,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=e.get(c);d&&(s.deleteBuffer(d.buffer),e.delete(c))}function l(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,d));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,d),h.version=c.version}}return{get:r,remove:o,update:l}}var QR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jR=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,eC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rC=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aC=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,oC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cC=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fC=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dC=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hC=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_C=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,SC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yC=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bC=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,MC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,EC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AC="gl_FragColor = linearToOutputTexel( gl_FragColor );",RC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,PC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,LC=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,NC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,IC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,UC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zC=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,BC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HC=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,GC=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,VC=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,WC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XC=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qC=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$C=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,KC=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ZC=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,JC=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,QC=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jC=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,e3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,o3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f3=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,p3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,g3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,y3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,A3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,I3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,U3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,O3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,F3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,k3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B3=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,H3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,X3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Y3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Z3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const J3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eP=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nP=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iP=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rP=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sP=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,aP=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,oP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lP=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uP=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cP=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fP=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dP=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hP=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pP=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mP=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gP=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_P=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vP=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xP=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SP=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yP=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bP=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MP=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,EP=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TP=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wP=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,AP=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RP=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,CP=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,PP=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bt={alphahash_fragment:QR,alphahash_pars_fragment:jR,alphamap_fragment:eC,alphamap_pars_fragment:tC,alphatest_fragment:nC,alphatest_pars_fragment:iC,aomap_fragment:rC,aomap_pars_fragment:sC,batching_pars_vertex:aC,batching_vertex:oC,begin_vertex:lC,beginnormal_vertex:uC,bsdfs:cC,iridescence_fragment:fC,bumpmap_pars_fragment:dC,clipping_planes_fragment:hC,clipping_planes_pars_fragment:pC,clipping_planes_pars_vertex:mC,clipping_planes_vertex:gC,color_fragment:_C,color_pars_fragment:vC,color_pars_vertex:xC,color_vertex:SC,common:yC,defaultnormal_vertex:bC,displacementmap_pars_vertex:MC,displacementmap_vertex:EC,emissivemap_fragment:TC,emissivemap_pars_fragment:wC,colorspace_fragment:AC,colorspace_pars_fragment:RC,envmap_fragment:CC,envmap_common_pars_fragment:PC,envmap_pars_fragment:LC,envmap_pars_vertex:NC,envmap_physical_pars_fragment:VC,envmap_vertex:DC,fog_vertex:IC,fog_pars_vertex:UC,fog_fragment:OC,fog_pars_fragment:FC,gradientmap_pars_fragment:zC,lightmap_pars_fragment:kC,lights_lambert_fragment:BC,lights_lambert_pars_fragment:HC,lights_pars_begin:GC,lights_toon_fragment:WC,lights_toon_pars_fragment:XC,lights_phong_fragment:YC,lights_phong_pars_fragment:qC,lights_physical_fragment:$C,lights_physical_pars_fragment:KC,lights_fragment_begin:ZC,lights_fragment_maps:JC,lights_fragment_end:QC,lightprobes_pars_fragment:jC,logdepthbuf_fragment:e3,logdepthbuf_pars_fragment:t3,logdepthbuf_pars_vertex:n3,logdepthbuf_vertex:i3,map_fragment:r3,map_pars_fragment:s3,map_particle_fragment:a3,map_particle_pars_fragment:o3,metalnessmap_fragment:l3,metalnessmap_pars_fragment:u3,morphinstance_vertex:c3,morphcolor_vertex:f3,morphnormal_vertex:d3,morphtarget_pars_vertex:h3,morphtarget_vertex:p3,normal_fragment_begin:m3,normal_fragment_maps:g3,normal_pars_fragment:_3,normal_pars_vertex:v3,normal_vertex:x3,normalmap_pars_fragment:S3,clearcoat_normal_fragment_begin:y3,clearcoat_normal_fragment_maps:b3,clearcoat_pars_fragment:M3,iridescence_pars_fragment:E3,opaque_fragment:T3,packing:w3,premultiplied_alpha_fragment:A3,project_vertex:R3,dithering_fragment:C3,dithering_pars_fragment:P3,roughnessmap_fragment:L3,roughnessmap_pars_fragment:N3,shadowmap_pars_fragment:D3,shadowmap_pars_vertex:I3,shadowmap_vertex:U3,shadowmask_pars_fragment:O3,skinbase_vertex:F3,skinning_pars_vertex:z3,skinning_vertex:k3,skinnormal_vertex:B3,specularmap_fragment:H3,specularmap_pars_fragment:G3,tonemapping_fragment:V3,tonemapping_pars_fragment:W3,transmission_fragment:X3,transmission_pars_fragment:Y3,uv_pars_fragment:q3,uv_pars_vertex:$3,uv_vertex:K3,worldpos_vertex:Z3,background_vert:J3,background_frag:Q3,backgroundCube_vert:j3,backgroundCube_frag:eP,cube_vert:tP,cube_frag:nP,depth_vert:iP,depth_frag:rP,distance_vert:sP,distance_frag:aP,equirect_vert:oP,equirect_frag:lP,linedashed_vert:uP,linedashed_frag:cP,meshbasic_vert:fP,meshbasic_frag:dP,meshlambert_vert:hP,meshlambert_frag:pP,meshmatcap_vert:mP,meshmatcap_frag:gP,meshnormal_vert:_P,meshnormal_frag:vP,meshphong_vert:xP,meshphong_frag:SP,meshphysical_vert:yP,meshphysical_frag:bP,meshtoon_vert:MP,meshtoon_frag:EP,points_vert:TP,points_frag:wP,shadow_vert:AP,shadow_frag:RP,sprite_vert:CP,sprite_frag:PP},Xe={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Fs={basic:{uniforms:Xi([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Xi([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Xi([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Xi([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Xi([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new qt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Xi([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Xi([Xe.points,Xe.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Xi([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Xi([Xe.common,Xe.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Xi([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Xi([Xe.sprite,Xe.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Xi([Xe.common,Xe.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Xi([Xe.lights,Xe.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Fs.physical={uniforms:Xi([Fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};const Ad={r:0,b:0,g:0},LP=new mn,PM=new mt;PM.set(-1,0,0,0,1,0,0,0,1);function NP(s,e,t,n,r,o){const l=new qt(0);let c=r===!0?0:1,d,h,p=null,_=0,v=null;function g(T){let R=T.isScene===!0?T.background:null;if(R&&R.isTexture){const w=T.backgroundBlurriness>0;R=e.get(R,w)}return R}function b(T){let R=!1;const w=g(T);w===null?y(l,c):w&&w.isColor&&(y(w,1),R=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(s.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(T,R){const w=g(R);w&&w.isCubeTexture?(h===void 0&&(h=new Ur(new Ar(1,1,1),new Ys({name:"BackgroundCubeMaterial",uniforms:bu(Fs.backgroundCube.uniforms),vertexShader:Fs.backgroundCube.vertexShader,fragmentShader:Fs.backgroundCube.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=w,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(LP.makeRotationFromEuler(R.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(PM),h.material.toneMapped=kt.getTransfer(w.colorSpace)!==sn,(p!==w||_!==w.version||v!==s.toneMapping)&&(h.material.needsUpdate=!0,p=w,_=w.version,v=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(d===void 0&&(d=new Ur(new tl(2,2),new Ys({name:"BackgroundMaterial",uniforms:bu(Fs.background.uniforms),vertexShader:Fs.background.vertexShader,fragmentShader:Fs.background.fragmentShader,side:Jo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=w,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.toneMapped=kt.getTransfer(w.colorSpace)!==sn,w.matrixAutoUpdate===!0&&w.updateMatrix(),d.material.uniforms.uvTransform.value.copy(w.matrix),(p!==w||_!==w.version||v!==s.toneMapping)&&(d.material.needsUpdate=!0,p=w,_=w.version,v=s.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null))}function y(T,R){T.getRGB(Ad,AM(s)),t.buffers.color.setClear(Ad.r,Ad.g,Ad.b,R,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(T,R=1){l.set(T),c=R,y(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,y(l,c)},render:b,addToRenderList:M,dispose:S}}function DP(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},r=v(null);let o=r,l=!1;function c(H,B,$,k,K){let W=!1;const G=_(H,k,$,B);o!==G&&(o=G,h(o.object)),W=g(H,k,$,K),W&&b(H,k,$,K),K!==null&&e.update(K,s.ELEMENT_ARRAY_BUFFER),(W||l)&&(l=!1,w(H,B,$,k),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function d(){return s.createVertexArray()}function h(H){return s.bindVertexArray(H)}function p(H){return s.deleteVertexArray(H)}function _(H,B,$,k){const K=k.wireframe===!0;let W=n[B.id];W===void 0&&(W={},n[B.id]=W);const G=H.isInstancedMesh===!0?H.id:0;let ne=W[G];ne===void 0&&(ne={},W[G]=ne);let Z=ne[$.id];Z===void 0&&(Z={},ne[$.id]=Z);let F=Z[K];return F===void 0&&(F=v(d()),Z[K]=F),F}function v(H){const B=[],$=[],k=[];for(let K=0;K<t;K++)B[K]=0,$[K]=0,k[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:$,attributeDivisors:k,object:H,attributes:{},index:null}}function g(H,B,$,k){const K=o.attributes,W=B.attributes;let G=0;const ne=$.getAttributes();for(const Z in ne)if(ne[Z].location>=0){const pe=K[Z];let ze=W[Z];if(ze===void 0&&(Z==="instanceMatrix"&&H.instanceMatrix&&(ze=H.instanceMatrix),Z==="instanceColor"&&H.instanceColor&&(ze=H.instanceColor)),pe===void 0||pe.attribute!==ze||ze&&pe.data!==ze.data)return!0;G++}return o.attributesNum!==G||o.index!==k}function b(H,B,$,k){const K={},W=B.attributes;let G=0;const ne=$.getAttributes();for(const Z in ne)if(ne[Z].location>=0){let pe=W[Z];pe===void 0&&(Z==="instanceMatrix"&&H.instanceMatrix&&(pe=H.instanceMatrix),Z==="instanceColor"&&H.instanceColor&&(pe=H.instanceColor));const ze={};ze.attribute=pe,pe&&pe.data&&(ze.data=pe.data),K[Z]=ze,G++}o.attributes=K,o.attributesNum=G,o.index=k}function M(){const H=o.newAttributes;for(let B=0,$=H.length;B<$;B++)H[B]=0}function y(H){S(H,0)}function S(H,B){const $=o.newAttributes,k=o.enabledAttributes,K=o.attributeDivisors;$[H]=1,k[H]===0&&(s.enableVertexAttribArray(H),k[H]=1),K[H]!==B&&(s.vertexAttribDivisor(H,B),K[H]=B)}function T(){const H=o.newAttributes,B=o.enabledAttributes;for(let $=0,k=B.length;$<k;$++)B[$]!==H[$]&&(s.disableVertexAttribArray($),B[$]=0)}function R(H,B,$,k,K,W,G){G===!0?s.vertexAttribIPointer(H,B,$,K,W):s.vertexAttribPointer(H,B,$,k,K,W)}function w(H,B,$,k){M();const K=k.attributes,W=$.getAttributes(),G=B.defaultAttributeValues;for(const ne in W){const Z=W[ne];if(Z.location>=0){let F=K[ne];if(F===void 0&&(ne==="instanceMatrix"&&H.instanceMatrix&&(F=H.instanceMatrix),ne==="instanceColor"&&H.instanceColor&&(F=H.instanceColor)),F!==void 0){const pe=F.normalized,ze=F.itemSize,We=e.get(F);if(We===void 0)continue;const I=We.buffer,J=We.type,fe=We.bytesPerElement,xe=J===s.INT||J===s.UNSIGNED_INT||F.gpuType===J0;if(F.isInterleavedBufferAttribute){const Se=F.data,Ce=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,it=F.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let ke=0;ke<Z.locationSize;ke++)S(Z.location+ke,Se.meshPerAttribute);H.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ke=0;ke<Z.locationSize;ke++)y(Z.location+ke);s.bindBuffer(s.ARRAY_BUFFER,I);for(let ke=0;ke<Z.locationSize;ke++)R(Z.location+ke,ze/Z.locationSize,J,pe,Ce*fe,(it+ze/Z.locationSize*ke)*fe,xe)}else{if(F.isInstancedBufferAttribute){for(let Se=0;Se<Z.locationSize;Se++)S(Z.location+Se,F.meshPerAttribute);H.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Se=0;Se<Z.locationSize;Se++)y(Z.location+Se);s.bindBuffer(s.ARRAY_BUFFER,I);for(let Se=0;Se<Z.locationSize;Se++)R(Z.location+Se,ze/Z.locationSize,J,pe,ze*fe,ze/Z.locationSize*Se*fe,xe)}}else if(G!==void 0){const pe=G[ne];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(Z.location,pe);break;case 3:s.vertexAttrib3fv(Z.location,pe);break;case 4:s.vertexAttrib4fv(Z.location,pe);break;default:s.vertexAttrib1fv(Z.location,pe)}}}}T()}function P(){z();for(const H in n){const B=n[H];for(const $ in B){const k=B[$];for(const K in k){const W=k[K];for(const G in W)p(W[G].object),delete W[G];delete k[K]}}delete n[H]}}function C(H){if(n[H.id]===void 0)return;const B=n[H.id];for(const $ in B){const k=B[$];for(const K in k){const W=k[K];for(const G in W)p(W[G].object),delete W[G];delete k[K]}}delete n[H.id]}function E(H){for(const B in n){const $=n[B];for(const k in $){const K=$[k];if(K[H.id]===void 0)continue;const W=K[H.id];for(const G in W)p(W[G].object),delete W[G];delete K[H.id]}}}function A(H){for(const B in n){const $=n[B],k=H.isInstancedMesh===!0?H.id:0,K=$[k];if(K!==void 0){for(const W in K){const G=K[W];for(const ne in G)p(G[ne].object),delete G[ne];delete K[W]}delete $[k],Object.keys($).length===0&&delete n[B]}}}function z(){U(),l=!0,o!==r&&(o=r,h(o.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:z,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:A,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:y,disableUnusedAttributes:T}}function IP(s,e,t){let n;function r(d){n=d}function o(d,h){s.drawArrays(n,d,h),t.update(h,n,1)}function l(d,h,p){p!==0&&(s.drawArraysInstanced(n,d,h,p),t.update(h,n,p))}function c(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,h,0,p);let v=0;for(let g=0;g<p;g++)v+=h[g];t.update(v,n,1)}this.setMode=r,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function UP(s,e,t,n){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(E){return!(E!==_s&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(E){const A=E===ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Cr&&E!==ts&&!A&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function d(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=d(h);p!==h&&(dt("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:l,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:b,maxTextureSize:M,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:w,maxSamples:P,samples:C}}function OP(s){const e=this;let t=null,n=0,r=!1,o=!1;const l=new Xa,c=new mt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const g=_.length!==0||v||n!==0||r;return r=v,n=_.length,g},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(_,v){t=p(_,v,0)},this.setState=function(_,v,g){const b=_.clippingPlanes,M=_.clipIntersection,y=_.clipShadows,S=s.get(_);if(!r||b===null||b.length===0||o&&!y)o?p(null):h();else{const T=o?0:n,R=T*4;let w=S.clippingState||null;d.value=w,w=p(b,v,R,g);for(let P=0;P!==R;++P)w[P]=t[P];S.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(_,v,g,b){const M=_!==null?_.length:0;let y=null;if(M!==0){if(y=d.value,b!==!0||y===null){const S=g+M*4,T=v.matrixWorldInverse;c.getNormalMatrix(T),(y===null||y.length<S)&&(y=new Float32Array(S));for(let R=0,w=g;R!==M;++R,w+=4)l.copy(_[R]).applyMatrix4(T,c),l.normal.toArray(y,w),y[w+3]=l.constant}d.value=y,d.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}class h_ extends Ss{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yM(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ar(5,5,5),o=new Ys({name:"CubemapFromEquirect",uniforms:bu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:or,blending:cu});o.uniforms.tEquirect.value=t;const l=new Ur(r,o),c=t.minFilter;return t.minFilter===qa&&(t.minFilter=zi),new g0(1,10,this).update(e,l),t.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const o=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(o)}}const vy=256,FP=3,zP=20,LM=256,NM=16,kP=3,BP=new Q,HP=new qt;class dh{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new g0(1,10,null),this._boxMesh=new Ur(new Ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,o={}){const{size:l=256,position:c=BP}=o,d=this._renderer;this._setSize(l);const h=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);const _=d.autoClear,v=d.autoClearColor,g=d.autoClearDepth,b=d.autoClearStencil,M=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,M===null&&(e.background=d.getClearColor(HP));const y=new g0(n,r,p);return y.position.copy(c),y.update(d,e),d.autoClear=_,d.autoClearColor=v,d.autoClearDepth=g,d.autoClearStencil=b,e.background=M,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vy,qA(e))}_fromTexture(e,t){e.mapping===Su||e.mapping===Gc?this._setSize(e.image.length===0?vy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=xy(e,!1,!1),n=Math.log2(e)-FP;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xy(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,o=this._cubeCamera;r.material=n,o.renderTarget=e,o.activeMipmapLevel=t;const l=e.width>>t;e.viewport.set(0,0,l,l),o.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Su||e.mapping===Gc?(this._cubemapMaterial===null&&(this._cubemapMaterial=yy()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sy()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=GP(),this._integrationMaterial=VP());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/NM);for(let l=0;l<=n;l++){const c=dh.lodToRoughness(l,n);if(l>n-kP)o.roughness.value=c,this._renderCube(e,l,this._integrationMaterial);else{const d=c>0?Math.log2(t)+.5*Math.log2(6/(LM*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=d,this._renderCube(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=WP());const n=this._blurMaterial,r=n.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(o,0,n)}}function xy(s,e,t){return new h_(s,{minFilter:qa,generateMipmaps:e,type:ys,colorSpace:Wc,depthBuffer:t})}function uf(s,e,t){return new Ys({name:s,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:or,blending:cu,depthTest:!1,depthWrite:!1})}function GP(){return uf("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${LM}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function VP(){return uf("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:NM}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function WP(){return uf("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zP}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sy(){return uf("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yy(){return uf("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function XP(s){let e=new WeakMap,t=new WeakMap,n=null;function r(v,g=!1){return v==null?null:g?l(v):o(v)}function o(v){if(v&&v.isTexture){const g=v.mapping;if(g===Tm||g===wm)if(e.has(v)){const b=e.get(v).texture;return c(b,v.mapping)}else{const b=v.image;if(b&&b.height>0){const M=new h_(b.height);return M.fromEquirectangularTexture(s,v),e.set(v,M),v.addEventListener("dispose",h),c(M.texture,v.mapping)}else return null}}return v}function l(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const g=v.mapping,b=g===Tm||g===wm,M=g===Su||g===Gc;if(b||M){let y=t.get(v);const S=y!==void 0?y.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==S)return n===null&&(n=new dh(s)),y=b?n.fromEquirectangular(v,y):n.fromCubemap(v,y),y.texture.pmremVersion=v.pmremVersion,t.set(v,y),y.texture;if(y!==void 0)return y.texture;{const T=v.image;return b&&T&&T.height>0||M&&T&&d(T)?(n===null&&(n=new dh(s)),y=b?n.fromEquirectangular(v):n.fromCubemap(v),y.texture.pmremVersion=v.pmremVersion,t.set(v,y),v.addEventListener("dispose",p),y.texture):null}}}return v}function c(v,g){return g===Tm?v.mapping=Su:g===wm&&(v.mapping=Gc),v}function d(v){let g=0;const b=6;for(let M=0;M<b;M++)v[M]!==void 0&&g++;return g===b}function h(v){const g=v.target;g.removeEventListener("dispose",h);const b=e.get(g);b!==void 0&&(e.delete(g),b.dispose())}function p(v){const g=v.target;g.removeEventListener("dispose",p);const b=t.get(g);b!==void 0&&(t.delete(g),b.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:_}}function YP(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=s.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Kd("WebGLRenderer: "+n+" extension not supported."),r}}}function qP(s,e,t,n){const r={},o=new WeakMap,l=new FinalizationRegistry(b=>delete r[b]);function c(b){d(b.target)}function d(b){b.index!==null&&e.remove(b.index);for(const y in b.attributes)e.remove(b.attributes[y]);b.removeEventListener("dispose",c),delete r[b.id],l.unregister(b);const M=o.get(b);M&&(e.remove(M),o.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function h(b,M){return r[M.id]!==void 0||(M.addEventListener("dispose",c),r[M.id]=new WeakRef(M),l.register(M,M.id,M),t.memory.geometries++),M}function p(b){const M=b.attributes;for(const y in M)e.update(M[y],s.ARRAY_BUFFER)}function _(b){const M=b.index,y=b.attributes.position;let S=0;if(y===void 0)return;const T=M!==null?M.array.length:y.array.length/3-1,R=y.count>=65535?vM:_M,w=new R(Math.ceil(T/3)*6,1),P=w.array;if(M!==null){const E=M.array;S=M.version;for(let A=0,z=0;A<T;A+=3){const U=E[A+0],H=E[A+1],B=E[A+2];P[z++]=U,P[z++]=H,P[z++]=H,P[z++]=B,P[z++]=B,P[z++]=U}}else{S=y.version;for(let E=0,A=0;E<T;E+=3){const z=E+0,U=E+1,H=E+2;P[A++]=z,P[A++]=U,P[A++]=U,P[A++]=H,P[A++]=H,P[A++]=z}}w.version=S;const C=o.get(b);C&&e.remove(C),o.set(b,w)}function v(b){const M=o.get(b);if(M){const y=b.index;y!==null&&M.version<y.version&&_(b)}else _(b);return o.get(b)}function g(){for(const b in r){const M=r[b].deref();M!==void 0&&d(M)}}return{get:h,update:p,getWireframeAttribute:v,dispose:g}}function $P(s,e,t){let n;function r(_){n=_}let o,l;function c(_){o=_.type,l=_.bytesPerElement}function d(_,v){s.drawElements(n,v,o,_*l),t.update(v,n,1)}function h(_,v,g){g!==0&&(s.drawElementsInstanced(n,v,o,_*l,g),t.update(v,n,g))}function p(_,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,o,_,0,g);let M=0;for(let y=0;y<g;y++)M+=v[y];t.update(M,n,1)}this.setMode=r,this.setIndex=c,this.render=d,this.renderInstances=h,this.renderMultiDraw=p}function KP(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,l,c){switch(t.calls++,l){case s.TRIANGLES:t.triangles+=c*(o/3);break;case s.LINES:t.lines+=c*(o/2);break;case s.LINE_STRIP:t.lines+=c*(o-1);break;case s.LINE_LOOP:t.lines+=c*o;break;case s.POINTS:t.points+=c*o;break;default:Jt("WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ZP(s,e,t){const n=new WeakMap,r=new Gn;function o(l,c,d){const h=l.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=p!==void 0?p.length:0;let v=n.get(c);if(v===void 0||v.count!==_){let z=function(){E.dispose(),n.delete(c),c.removeEventListener("dispose",z)};v!==void 0&&v.texture.dispose();const g=c.morphAttributes.position!==void 0,b=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],S=c.morphAttributes.normal||[],T=c.morphAttributes.color||[];let R=0;g===!0&&(R=1),b===!0&&(R=2),M===!0&&(R=3);let w=c.attributes.position.count*R,P=1;w>e.maxTextureSize&&(P=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const C=new Float32Array(w*P*4*_),E=new mM(C,w,P,_);E.type=ts,E.needsUpdate=!0;const A=R*4;for(let U=0;U<_;U++){const H=y[U],B=S[U],$=T[U],k=w*P*4*U;for(let K=0;K<H.count;K++){const W=K*A;g===!0&&(r.fromBufferAttribute(H,K),C[k+W+0]=r.x,C[k+W+1]=r.y,C[k+W+2]=r.z,C[k+W+3]=0),b===!0&&(r.fromBufferAttribute(B,K),C[k+W+4]=r.x,C[k+W+5]=r.y,C[k+W+6]=r.z,C[k+W+7]=0),M===!0&&(r.fromBufferAttribute($,K),C[k+W+8]=r.x,C[k+W+9]=r.y,C[k+W+10]=r.z,C[k+W+11]=$.itemSize===4?r.w:1)}}v={count:_,texture:E,size:new ot(w,P)},n.set(c,v),c.addEventListener("dispose",z)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",l.morphTexture,t);else{let g=0;for(let M=0;M<h.length;M++)g+=h[M];const b=c.morphTargetsRelative?1:1-g;d.getUniforms().setValue(s,"morphTargetBaseInfluence",b),d.getUniforms().setValue(s,"morphTargetInfluences",h)}d.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:o}}function JP(s,e,t,n,r){let o=new WeakMap;function l(h){const p=r.render.frame,_=h.geometry,v=e.get(h,_);if(o.get(v)!==p&&(e.update(v),o.set(v,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==p&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,p))),h.isSkinnedMesh){const g=h.skeleton;o.get(g)!==p&&(g.update(),o.set(g,p))}return v}function c(){o=new WeakMap}function d(h){const p=h.target;p.removeEventListener("dispose",d),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:c}}const QP={[Qb]:"LINEAR_TONE_MAPPING",[jb]:"REINHARD_TONE_MAPPING",[eM]:"CINEON_TONE_MAPPING",[Z0]:"ACES_FILMIC_TONE_MAPPING",[nM]:"AGX_TONE_MAPPING",[iM]:"NEUTRAL_TONE_MAPPING",[tM]:"CUSTOM_TONE_MAPPING"};function jP(s,e,t,n,r,o){const l=new Ss(e,t,{type:s,depthBuffer:r,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,d=null,h=null;const p=new zr;p.setAttribute("position",new Sn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Sn([0,2,0,0,2,0],2));const _=new BR({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new Ur(p,_),g=new d_(-1,1,1,-1,0,1);let b=null,M=null,y=!1,S,T=null,R=[],w=!1;this.setSize=function(P,C){l.setSize(P,C),c!==null&&c.setSize(P,C),d!==null&&d.setSize(P,C);for(let E=0;E<R.length;E++){const A=R[E];A.setSize&&A.setSize(P,C)}},this.setEffects=function(P){R=P,w=R.length>0&&R[0].isRenderPass===!0;const C=l.width,E=l.height;R.length>0&&c===null&&(c=new Ss(C,E,{type:ys,depthBuffer:!1,stencilBuffer:!1}),d=new Ss(C,E,{type:ys,depthBuffer:!1,stencilBuffer:!1}));const A=r===!0&&R.some(z=>z.needsDepthTexture===!0);A!==(l.depthTexture!==null)&&(A===!0&&h===null&&(h=new el(C,E),o===!0&&(h.format=$a,h.type=yu)),l.dispose(),l.depthTexture=A?h:null,l.resolveDepthBuffer=A,l.storeMultisampledDepthBuffer=A);for(let z=0;z<R.length;z++){const U=R[z];U.setSize&&U.setSize(C,E),A&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(h)}},this.begin=function(P,C){if(y||P.toneMapping===Vs&&R.length===0)return!1;if(T=C,C!==null){const E=C.width,A=C.height;(l.width!==E||l.height!==A)&&this.setSize(E,A)}return w===!1&&P.setRenderTarget(l),S=P.toneMapping,P.toneMapping=Vs,!0},this.hasRenderPass=function(){return w},this.end=function(P,C){P.toneMapping=S,y=!0;let E=l,A=c;for(let z=0;z<R.length;z++){const U=R[z];U.enabled!==!1&&(U.render(P,A,E,C),U.needsSwap!==!1&&(E=A,A=A===c?d:c))}if(b!==P.outputColorSpace||M!==P.toneMapping){b=P.outputColorSpace,M=P.toneMapping,_.defines={},kt.getTransfer(b)===sn&&(_.defines.SRGB_TRANSFER="");const z=QP[M];z&&(_.defines[z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=E.texture,P.setRenderTarget(T),P.render(v,g),T=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){l.dispose(),c!==null&&c.dispose(),d!==null&&d.dispose(),p.dispose(),_.dispose()}}const DM=new Ri,IM=new el(1,1),UM=new bM(1),OM=new mM,FM=new tR,zM=new yM,by=[],My=[],Ey=new Float32Array(16),Ty=new Float32Array(9),wy=new Float32Array(4);function Pu(s,e,t){const n=s[0];if(n<=0||n>0)return s;const r=e*t;let o=by[r];if(o===void 0&&(o=new Float32Array(r),by[r]=o),e!==0){n.toArray(o,0);for(let l=1,c=0;l!==e;++l)c+=t,s[l].toArray(o,c)}return o}function oi(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function li(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Uh(s,e){let t=My[e];t===void 0&&(t=new Int32Array(e),My[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function eL(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function tL(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(oi(t,e))return;s.uniform2fv(this.addr,e),li(t,e)}}function nL(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(oi(t,e))return;s.uniform3fv(this.addr,e),li(t,e)}}function iL(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(oi(t,e))return;s.uniform4fv(this.addr,e),li(t,e)}}function rL(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(oi(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),li(t,e)}else{if(oi(t,n))return;wy.set(n),s.uniformMatrix2fv(this.addr,!1,wy),li(t,n)}}function sL(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(oi(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),li(t,e)}else{if(oi(t,n))return;Ty.set(n),s.uniformMatrix3fv(this.addr,!1,Ty),li(t,n)}}function aL(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(oi(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),li(t,e)}else{if(oi(t,n))return;Ey.set(n),s.uniformMatrix4fv(this.addr,!1,Ey),li(t,n)}}function oL(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function lL(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(oi(t,e))return;s.uniform2iv(this.addr,e),li(t,e)}}function uL(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(oi(t,e))return;s.uniform3iv(this.addr,e),li(t,e)}}function cL(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(oi(t,e))return;s.uniform4iv(this.addr,e),li(t,e)}}function fL(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function dL(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(oi(t,e))return;s.uniform2uiv(this.addr,e),li(t,e)}}function hL(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(oi(t,e))return;s.uniform3uiv(this.addr,e),li(t,e)}}function pL(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(oi(t,e))return;s.uniform4uiv(this.addr,e),li(t,e)}}function Oh(s){return s.version===0&&(s.compareFunction=hM,s.needsUpdate=!0),s}function mL(s,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r);let o;this.type===s.SAMPLER_2D_SHADOW?o=Oh(IM):o=DM,t.setTexture2D(e||o,r)}function gL(s,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||FM,r)}function _L(s,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r);let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Oh(UM):o=zM,t.setTextureCube(e||o,r)}function vL(s,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||OM,r)}function xL(s){switch(s){case 5126:return eL;case 35664:return tL;case 35665:return nL;case 35666:return iL;case 35674:return rL;case 35675:return sL;case 35676:return aL;case 5124:case 35670:return oL;case 35667:case 35671:return lL;case 35668:case 35672:return uL;case 35669:case 35673:return cL;case 5125:return fL;case 36294:return dL;case 36295:return hL;case 36296:return pL;case 35678:case 36198:case 36298:case 36306:case 35682:return mL;case 35679:case 36299:case 36307:return gL;case 35680:case 36300:case 36308:case 36293:return _L;case 36289:case 36303:case 36311:case 36292:return vL}}function SL(s,e){s.uniform1fv(this.addr,e)}function yL(s,e){const t=Pu(e,this.size,2);s.uniform2fv(this.addr,t)}function bL(s,e){const t=Pu(e,this.size,3);s.uniform3fv(this.addr,t)}function ML(s,e){const t=Pu(e,this.size,4);s.uniform4fv(this.addr,t)}function EL(s,e){const t=Pu(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function TL(s,e){const t=Pu(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function wL(s,e){const t=Pu(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function AL(s,e){s.uniform1iv(this.addr,e)}function RL(s,e){s.uniform2iv(this.addr,e)}function CL(s,e){s.uniform3iv(this.addr,e)}function PL(s,e){s.uniform4iv(this.addr,e)}function LL(s,e){s.uniform1uiv(this.addr,e)}function NL(s,e){s.uniform2uiv(this.addr,e)}function DL(s,e){s.uniform3uiv(this.addr,e)}function IL(s,e){s.uniform4uiv(this.addr,e)}function UL(s,e,t){const n=this.cache,r=e.length,o=Uh(t,r);oi(n,o)||(s.uniform1iv(this.addr,o),li(n,o));let l;this.type===s.SAMPLER_2D_SHADOW?l=Oh(IM):l=DM;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||l,o[c])}function OL(s,e,t){const n=this.cache,r=e.length,o=Uh(t,r);oi(n,o)||(s.uniform1iv(this.addr,o),li(n,o));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||FM,o[l])}function FL(s,e,t){const n=this.cache,r=e.length,o=Uh(t,r);oi(n,o)||(s.uniform1iv(this.addr,o),li(n,o));let l;this.type===s.SAMPLER_CUBE_SHADOW?l=Oh(UM):l=zM;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||l,o[c])}function zL(s,e,t){const n=this.cache,r=e.length,o=Uh(t,r);oi(n,o)||(s.uniform1iv(this.addr,o),li(n,o));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||OM,o[l])}function kL(s){switch(s){case 5126:return SL;case 35664:return yL;case 35665:return bL;case 35666:return ML;case 35674:return EL;case 35675:return TL;case 35676:return wL;case 5124:case 35670:return AL;case 35667:case 35671:return RL;case 35668:case 35672:return CL;case 35669:case 35673:return PL;case 5125:return LL;case 36294:return NL;case 36295:return DL;case 36296:return IL;case 35678:case 36198:case 36298:case 36306:case 35682:return UL;case 35679:case 36299:case 36307:return OL;case 35680:case 36300:case 36308:case 36293:return FL;case 36289:case 36303:case 36311:case 36292:return zL}}class BL{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xL(t.type)}}class HL{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kL(t.type)}}class GL{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let o=0,l=r.length;o!==l;++o){const c=r[o];c.setValue(e,t[c.id],n)}}}const tg=/(\w+)(\])?(\[|\.)?/g;function Ay(s,e){s.seq.push(e),s.map[e.id]=e}function VL(s,e,t){const n=s.name,r=n.length;for(tg.lastIndex=0;;){const o=tg.exec(n),l=tg.lastIndex;let c=o[1];const d=o[2]==="]",h=o[3];if(d&&(c=c|0),h===void 0||h==="["&&l+2===r){Ay(t,h===void 0?new BL(c,s,e):new HL(c,s,e));break}else{let _=t.map[c];_===void 0&&(_=new GL(c),Ay(t,_)),t=_}}}class Zd{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){const c=e.getActiveUniform(t,l),d=e.getUniformLocation(t,c.name);VL(c,d,this)}const r=[],o=[];for(const l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(l):o.push(l);r.length>0&&(this.seq=r.concat(o))}setValue(e,t,n,r){const o=this.map[t];o!==void 0&&o.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let o=0,l=t.length;o!==l;++o){const c=t[o],d=n[c.id];d.needsUpdate!==!1&&c.setValue(e,d.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,o=e.length;r!==o;++r){const l=e[r];l.id in t&&n.push(l)}return n}}function Ry(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const WL=37297;let XL=0;function YL(s,e){const t=s.split(`
`),n=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let l=r;l<o;l++){const c=l+1;n.push(`${c===e?">":" "} ${c}: ${t[l]}`)}return n.join(`
`)}const Cy=new mt;function qL(s){kt._getMatrix(Cy,kt.workingColorSpace,s);const e=`mat3( ${Cy.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(s)){case uh:return[e,"LinearTransferOETF"];case sn:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Py(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),o=(s.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+YL(s.getShaderSource(e),c)}else return o}function $L(s,e){const t=qL(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const KL={[Qb]:"Linear",[jb]:"Reinhard",[eM]:"Cineon",[Z0]:"ACESFilmic",[nM]:"AgX",[iM]:"Neutral",[tM]:"Custom"};function ZL(s,e){const t=KL[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rd=new Q;function JL(){kt.getLuminanceCoefficients(Rd);const s=Rd.x.toFixed(4),e=Rd.y.toFixed(4),t=Rd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QL(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gc).join(`
`)}function jL(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function eN(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const o=s.getActiveAttrib(e,r),l=o.name;let c=1;o.type===s.FLOAT_MAT2&&(c=2),o.type===s.FLOAT_MAT3&&(c=3),o.type===s.FLOAT_MAT4&&(c=4),t[l]={type:o.type,location:s.getAttribLocation(e,l),locationSize:c}}return t}function gc(s){return s!==""}function Ly(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ny(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tN=/^[ \t]*#include +<([\w\d./]+)>/gm;function v0(s){return s.replace(tN,nN)}function nN(s,e){const t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return v0(t)}const iN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dy(s){return s.replace(iN,rN)}function rN(s,e,t,n){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Iy(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const sN={[Ec]:"SHADOWMAP_TYPE_PCF",[su]:"SHADOWMAP_TYPE_VSM"};function aN(s){return sN[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const oN={[Gc]:"ENVMAP_MODE_REFRACTION"};function lN(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":oN[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const uN={[Jb]:"ENVMAP_BLENDING_MULTIPLY",[PA]:"ENVMAP_BLENDING_MIX",[LA]:"ENVMAP_BLENDING_ADD"};function cN(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":uN[s.combine]||"ENVMAP_BLENDING_NONE"}function fN(s,e,t,n){const r=s.getContext(),o=t.defines;let l=t.vertexShader,c=t.fragmentShader;const d=aN(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=lN(t),_=cN(t),v=QL(t),g=jL(o),b=r.createProgram();let M,y,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gc).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gc).join(`
`),y.length>0&&(y+=`
`)):(M=[Iy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gc).join(`
`),y=[Iy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vs?"#define TONE_MAPPING":"",t.toneMapping!==Vs?bt.tonemapping_pars_fragment:"",t.toneMapping!==Vs?ZL("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,$L("linearToOutputTexel",t.outputColorSpace),JL(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gc).join(`
`)),l=v0(l),l=Ly(l,t),l=Ny(l,t),c=v0(c),c=Ly(c,t),c=Ny(c,t),l=Dy(l),c=Dy(c),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,M=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",t.glslVersion===HS?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===HS?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const T=S+M+l,R=S+y+c,w=Ry(r,r.VERTEX_SHADER,T),P=Ry(r,r.FRAGMENT_SHADER,R);r.attachShader(b,w),r.attachShader(b,P),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function C(U){if(s.debug.checkShaderErrors){const H=r.getProgramInfoLog(b)||"",B=r.getShaderInfoLog(w)||"",$=r.getShaderInfoLog(P)||"",k=H.trim(),K=B.trim(),W=$.trim();let G=!0,ne=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,b,w,P);else{const Z=Py(r,w,"vertex"),F=Py(r,P,"fragment");Jt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+Z+`
`+F)}else k!==""?dt("WebGLProgram: Program Info Log:",k):(K===""||W==="")&&(ne=!1);ne&&(U.diagnostics={runnable:G,programLog:k,vertexShader:{log:K,prefix:M},fragmentShader:{log:W,prefix:y}})}r.deleteShader(w),r.deleteShader(P),E=new Zd(r,b),A=eN(r,b)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(b,WL)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XL++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=P,this}let dN=0;class hN{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new pN(e),t.set(e,n)),n}}class pN{constructor(e){this.id=dN++,this.code=e,this.usedTimes=0}}function mN(s){return s===Qo||s===oh||s===lh}function gN(s,e,t,n,r,o){const l=new Yc,c=new hN,d=new Set,h=[],p=new Map,_=n.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return d.add(E),E===0?"uv":`uv${E}`}function b(E,A,z,U,H,B){const $=U.fog,k=H.geometry,K=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,W=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,G=e.get(E.envMap||K,W),ne=v[E.type];let Z=n.precision;E.precision!==null&&(Z=n.getMaxPrecision(E.precision),Z!==E.precision&&dt("WebGLProgram.getParameters:",E.precision,"not supported, using",Z,"instead."));const F=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pe=F!==void 0?F.length:0;let ze=0;k.morphAttributes.position!==void 0&&(ze=1),k.morphAttributes.normal!==void 0&&(ze=2),k.morphAttributes.color!==void 0&&(ze=3);let We,I,J,fe;if(ne){const he=Fs[ne];We=he.vertexShader,I=he.fragmentShader}else{We=E.vertexShader,I=E.fragmentShader;const he=c.getVertexShaderStage(E),Ve=c.getFragmentShaderStage(E);c.update(E,he,Ve),J=he.id,fe=Ve.id}const xe=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),Ce=H.isInstancedMesh===!0,it=H.isBatchedMesh===!0,ke=!!E.map,Qe=!!E.matcap,Ye=!!G,rt=Ye&&G.isPMREMTexture===!0,Lt=!!E.aoMap,xt=!!E.lightMap,ae=!!E.bumpMap&&E.wireframe===!1,_t=!!E.normalMap,gn=!!E.displacementMap,Ot=!!E.emissiveMap,pt=!!E.metalnessMap,fn=!!E.roughnessMap,yn=E.anisotropy>0,q=E.clearcoat>0,Ft=E.diffuseRoughness>0,vt=E.dispersion>0,nt=E.retroreflectivity>0,Ae=E.iridescence>0,Bt=E.sheen>0,je=E.transmission>0,st=yn&&!!E.anisotropyMap,O=q&&!!E.clearcoatMap,N=q&&!!E.clearcoatNormalMap,j=q&&!!E.clearcoatRoughnessMap,ye=Ft&&!!E.diffuseRoughnessMap,ge=Ae&&!!E.iridescenceMap,we=Ae&&!!E.iridescenceThicknessMap,De=Bt&&!!E.sheenColorMap,ie=Bt&&!!E.sheenRoughnessMap,me=!!E.specularMap,Te=!!E.specularColorMap,V=!!E.specularIntensityMap,de=je&&!!E.transmissionMap,ce=je&&!!E.thicknessMap,Le=!!E.gradientMap,Ee=!!E.alphaMap,Pe=E.alphaTest>0,Me=!!E.alphaHash,Ne=!!E.extensions;let ve=Vs;E.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(ve=s.toneMapping);const _e=rt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Oe={shaderID:ne,shaderType:E.type,shaderName:E.name,vertexShader:We,fragmentShader:I,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:fe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:Z,batching:it,batchingColor:it&&H._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&H.instanceColor!==null,instancingMorph:Ce&&H.morphTexture!==null,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:kt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:ke,matcap:Qe,envMap:Ye,envMapMode:Ye&&G.mapping,envMapPMREM:rt,envMapMaxLod:rt?_e.length-1:null,envMapSize:rt?_e[0].width:null,aoMap:Lt,lightMap:xt,bumpMap:ae,normalMap:_t,displacementMap:gn,emissiveMap:Ot,normalMapObjectSpace:_t&&E.normalMapType===IA,normalMapTangentSpace:_t&&E.normalMapType===BS,packedNormalMap:_t&&E.normalMapType===BS&&mN(E.normalMap.format),metalnessMap:pt,roughnessMap:fn,anisotropy:yn,anisotropyMap:st,clearcoat:q,clearcoatMap:O,clearcoatNormalMap:N,clearcoatRoughnessMap:j,diffuseRoughness:Ft,diffuseRoughnessMap:ye,dispersion:vt,retroreflection:nt,iridescence:Ae,iridescenceMap:ge,iridescenceThicknessMap:we,sheen:Bt,sheenColorMap:De,sheenRoughnessMap:ie,specularMap:me,specularColorMap:Te,specularIntensityMap:V,transmission:je,transmissionMap:de,thicknessMap:ce,gradientMap:Le,opaque:E.transparent===!1&&E.blending===Tc&&E.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Pe,alphaHash:Me,combine:E.combine,mapUv:ke&&g(E.map.channel),aoMapUv:Lt&&g(E.aoMap.channel),lightMapUv:xt&&g(E.lightMap.channel),bumpMapUv:ae&&g(E.bumpMap.channel),normalMapUv:_t&&g(E.normalMap.channel),displacementMapUv:gn&&g(E.displacementMap.channel),emissiveMapUv:Ot&&g(E.emissiveMap.channel),metalnessMapUv:pt&&g(E.metalnessMap.channel),roughnessMapUv:fn&&g(E.roughnessMap.channel),anisotropyMapUv:st&&g(E.anisotropyMap.channel),clearcoatMapUv:O&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:N&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&g(E.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:we&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:De&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:ie&&g(E.sheenRoughnessMap.channel),specularMapUv:me&&g(E.specularMap.channel),specularColorMapUv:Te&&g(E.specularColorMap.channel),specularIntensityMapUv:V&&g(E.specularIntensityMap.channel),transmissionMapUv:de&&g(E.transmissionMap.channel),thicknessMapUv:ce&&g(E.thicknessMap.channel),alphaMapUv:Ee&&g(E.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(_t||yn),vertexNormals:!!k.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!k.attributes.uv&&(ke||Ee),fog:!!$,useFog:E.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||k.attributes.normal===void 0&&_t===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Se,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ze,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:B.filter(he=>he.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:ve,decodeVideoTexture:ke&&E.map.isVideoTexture===!0&&kt.getTransfer(E.map.colorSpace)===sn,decodeVideoTextureEmissive:Ot&&E.emissiveMap.isVideoTexture===!0&&kt.getTransfer(E.emissiveMap.colorSpace)===sn,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===da,flipSided:E.side===or,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ne&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&E.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Oe.vertexUv1s=d.has(1),Oe.vertexUv2s=d.has(2),Oe.vertexUv3s=d.has(3),d.clear(),Oe}function M(E){const A=[];if(E.shaderID?A.push(E.shaderID):(A.push(E.customVertexShaderID),A.push(E.customFragmentShaderID)),E.defines!==void 0)for(const z in E.defines)A.push(z),A.push(E.defines[z]);return E.isRawShaderMaterial===!1&&(y(A,E),S(A,E),A.push(s.outputColorSpace)),A.push(E.customProgramCacheKey),A.join()}function y(E,A){E.push(A.precision),E.push(A.outputColorSpace),E.push(A.envMapMode),E.push(A.envMapPMREM),E.push(A.envMapMaxLod),E.push(A.envMapSize),E.push(A.mapUv),E.push(A.alphaMapUv),E.push(A.lightMapUv),E.push(A.aoMapUv),E.push(A.bumpMapUv),E.push(A.normalMapUv),E.push(A.displacementMapUv),E.push(A.emissiveMapUv),E.push(A.metalnessMapUv),E.push(A.roughnessMapUv),E.push(A.anisotropyMapUv),E.push(A.clearcoatMapUv),E.push(A.clearcoatNormalMapUv),E.push(A.clearcoatRoughnessMapUv),E.push(A.diffuseRoughnessMapUv),E.push(A.iridescenceMapUv),E.push(A.iridescenceThicknessMapUv),E.push(A.sheenColorMapUv),E.push(A.sheenRoughnessMapUv),E.push(A.specularMapUv),E.push(A.specularColorMapUv),E.push(A.specularIntensityMapUv),E.push(A.transmissionMapUv),E.push(A.thicknessMapUv),E.push(A.combine),E.push(A.fogExp2),E.push(A.sizeAttenuation),E.push(A.morphTargetsCount),E.push(A.numSunLights),E.push(A.numDirLights),E.push(A.numPointLights),E.push(A.numSpotLights),E.push(A.numSpotLightMaps),E.push(A.numHemiLights),E.push(A.numRectAreaLights),E.push(A.numSunLightShadows),E.push(A.numDirLightShadows),E.push(A.numPointLightShadows),E.push(A.numSpotLightShadows),E.push(A.numSpotLightShadowsWithMaps),E.push(A.numLightProbes),E.push(A.numLightProbeGrids),E.push(A.shadowMapType),E.push(A.toneMapping),E.push(A.numClippingPlanes),E.push(A.numClipIntersection),E.push(A.depthPacking)}function S(E,A){l.disableAll(),A.instancing&&l.enable(0),A.instancingColor&&l.enable(1),A.instancingMorph&&l.enable(2),A.matcap&&l.enable(3),A.envMap&&l.enable(4),A.normalMapObjectSpace&&l.enable(5),A.normalMapTangentSpace&&l.enable(6),A.clearcoat&&l.enable(7),A.iridescence&&l.enable(8),A.alphaTest&&l.enable(9),A.vertexColors&&l.enable(10),A.vertexAlphas&&l.enable(11),A.vertexUv1s&&l.enable(12),A.vertexUv2s&&l.enable(13),A.vertexUv3s&&l.enable(14),A.vertexTangents&&l.enable(15),A.anisotropy&&l.enable(16),A.alphaHash&&l.enable(17),A.batching&&l.enable(18),A.dispersion&&l.enable(19),A.retroreflection&&l.enable(24),A.diffuseRoughness&&l.enable(25),A.batchingColor&&l.enable(20),A.gradientMap&&l.enable(21),A.packedNormalMap&&l.enable(22),A.vertexNormals&&l.enable(23),E.push(l.mask),l.disableAll(),A.fog&&l.enable(0),A.useFog&&l.enable(1),A.flatShading&&l.enable(2),A.logarithmicDepthBuffer&&l.enable(3),A.reversedDepthBuffer&&l.enable(4),A.skinning&&l.enable(5),A.morphTargets&&l.enable(6),A.morphNormals&&l.enable(7),A.morphColors&&l.enable(8),A.premultipliedAlpha&&l.enable(9),A.shadowMapEnabled&&l.enable(10),A.doubleSided&&l.enable(11),A.flipSided&&l.enable(12),A.useDepthPacking&&l.enable(13),A.dithering&&l.enable(14),A.transmission&&l.enable(15),A.sheen&&l.enable(16),A.opaque&&l.enable(17),A.pointsUvs&&l.enable(18),A.decodeVideoTexture&&l.enable(19),A.decodeVideoTextureEmissive&&l.enable(20),A.alphaToCoverage&&l.enable(21),A.numLightProbeGrids>0&&l.enable(22),A.hasPositionAttribute&&l.enable(23),E.push(l.mask)}function T(E){const A=v[E.type];let z;if(A){const U=Fs[A];z=FR.clone(U.uniforms)}else z=E.uniforms;return z}function R(E,A){let z=p.get(A);return z!==void 0?++z.usedTimes:(z=new fN(s,A,E,r),h.push(z),p.set(A,z)),z}function w(E){if(--E.usedTimes===0){const A=h.indexOf(E);h[A]=h[h.length-1],h.pop(),p.delete(E.cacheKey),E.destroy()}}function P(E){c.remove(E)}function C(){c.dispose()}return{getParameters:b,getProgramCacheKey:M,getUniforms:T,acquireProgram:R,releaseProgram:w,releaseShaderCache:P,programs:h,dispose:C}}function _N(){let s=new WeakMap;function e(l){return s.has(l)}function t(l){let c=s.get(l);return c===void 0&&(c={},s.set(l,c)),c}function n(l){s.delete(l)}function r(l,c,d){s.get(l)[c]=d}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:o}}function vN(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Uy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Oy(){const s=[];let e=0;const t=[],n=[],r=[];function o(){e=0,t.length=0,n.length=0,r.length=0}function l(v){let g=0;return v.isInstancedMesh&&(g+=2),v.isSkinnedMesh&&(g+=1),g}function c(v,g,b,M,y,S){let T=s[e];return T===void 0?(T={id:v.id,object:v,geometry:g,material:b,materialVariant:l(v),groupOrder:M,renderOrder:v.renderOrder,z:y,group:S},s[e]=T):(T.id=v.id,T.object=v,T.geometry=g,T.material=b,T.materialVariant=l(v),T.groupOrder=M,T.renderOrder=v.renderOrder,T.z=y,T.group=S),e++,T}function d(v,g,b,M,y,S,T){T.reversedDepth===!0&&(y=-y);const R=c(v,g,b,M,y,S);b.transmission>0?n.push(R):b.transparent===!0?r.push(R):t.push(R)}function h(v,g,b,M,y,S){const T=c(v,g,b,M,y,S);b.transmission>0?n.unshift(T):b.transparent===!0?r.unshift(T):t.unshift(T)}function p(v,g){t.length>1&&t.sort(v||vN),n.length>1&&n.sort(g||Uy),r.length>1&&r.sort(g||Uy)}function _(){for(let v=e,g=s.length;v<g;v++){const b=s[v];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:r,init:o,push:d,unshift:h,finish:_,sort:p}}function xN(){let s=new WeakMap;function e(n,r){const o=s.get(n);let l;return o===void 0?(l=new Oy,s.set(n,[l])):r>=o.length?(l=new Oy,o.push(l)):l=o[r],l}function t(){s=new WeakMap}return{get:e,dispose:t}}function SN(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new qt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new qt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":t={color:new qt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return s[e.id]=t,t}}}function yN(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let bN=0;function MN(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function EN(s){const e=new SN,t=yN(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new Q);const r=new Q,o=new mn,l=new mn;function c(h){let p=0,_=0,v=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let g=0,b=0,M=0,y=0,S=0,T=0,R=0,w=0,P=0,C=0,E=0,A=0,z=0,U=0;h.sort(MN);for(let B=0,$=h.length;B<$;B++){const k=h[B],K=k.color,W=k.intensity,G=k.distance;let ne=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Qo?ne=k.shadow.map.texture:ne=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)p+=K.r*W,_+=K.g*W,v+=K.b*W;else if(k.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(k.sh.coefficients[Z],W);U++}else if(k.isSunLight){const Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const F=k.shadow,pe=t.get(k);pe.shadowIntensity=F.intensity,pe.shadowBias=F.bias,pe.shadowNormalBias=F.normalBias,pe.shadowRadius=F.radius,pe.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[b]=pe,n.sunShadowMap[b]=ne;const ze=F.getViewportCount();for(let We=0;We<ze;We++)n.sunShadowMatrix[M+We]=F.getMatrix(We),n.sunShadowCascade[M+We]=F._cascadeData[We];M+=ze,b++}n.sun[g]=Z,g++}else if(k.isDirectionalLight){const Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const F=k.shadow,pe=t.get(k);pe.shadowIntensity=F.intensity,pe.shadowBias=F.bias,pe.shadowNormalBias=F.normalBias,pe.shadowRadius=F.radius,pe.shadowMapSize=F.mapSize,n.directionalShadow[y]=pe,n.directionalShadowMap[y]=ne,n.directionalShadowMatrix[y]=k.shadow.matrix,P++}n.directional[y]=Z,y++}else if(k.isSpotLight){const Z=e.get(k);Z.position.setFromMatrixPosition(k.matrixWorld),Z.color.copy(K).multiplyScalar(W),Z.distance=G,Z.coneCos=Math.cos(k.angle),Z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Z.decay=k.decay,n.spot[T]=Z;const F=k.shadow;if(k.map&&(n.spotLightMap[A]=k.map,A++,F.updateMatrices(k),k.castShadow&&z++),n.spotLightMatrix[T]=F.matrix,k.castShadow){const pe=t.get(k);pe.shadowIntensity=F.intensity,pe.shadowBias=F.bias,pe.shadowNormalBias=F.normalBias,pe.shadowRadius=F.radius,pe.shadowMapSize=F.mapSize,n.spotShadow[T]=pe,n.spotShadowMap[T]=ne,E++}T++}else if(k.isRectAreaLight){const Z=e.get(k);Z.color.copy(K).multiplyScalar(W),Z.halfWidth.set(k.width*.5,0,0),Z.halfHeight.set(0,k.height*.5,0),n.rectArea[R]=Z,R++}else if(k.isPointLight){const Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),Z.distance=k.distance,Z.decay=k.decay,k.castShadow){const F=k.shadow,pe=t.get(k);pe.shadowIntensity=F.intensity,pe.shadowBias=F.bias,pe.shadowNormalBias=F.normalBias,pe.shadowRadius=F.radius,pe.shadowMapSize=F.mapSize,pe.shadowCameraNear=F.camera.near,pe.shadowCameraFar=F.camera.far,n.pointShadow[S]=pe,n.pointShadowMap[S]=ne,n.pointShadowMatrix[S]=k.shadow.matrix,C++}n.point[S]=Z,S++}else if(k.isHemisphereLight){const Z=e.get(k);Z.skyColor.copy(k.color).multiplyScalar(W),Z.groundColor.copy(k.groundColor).multiplyScalar(W),n.hemi[w]=Z,w++}}R>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=_,n.ambient[2]=v;const H=n.hash;(H.sunLength!==g||H.directionalLength!==y||H.pointLength!==S||H.spotLength!==T||H.rectAreaLength!==R||H.hemiLength!==w||H.numSunShadows!==b||H.numDirectionalShadows!==P||H.numPointShadows!==C||H.numSpotShadows!==E||H.numSpotMaps!==A||H.numLightProbes!==U)&&(n.sun.length=g,n.directional.length=y,n.spot.length=T,n.rectArea.length=R,n.point.length=S,n.hemi.length=w,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+A-z,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=U,H.sunLength=g,H.directionalLength=y,H.pointLength=S,H.spotLength=T,H.rectAreaLength=R,H.hemiLength=w,H.numSunShadows=b,H.numDirectionalShadows=P,H.numPointShadows=C,H.numSpotShadows=E,H.numSpotMaps=A,H.numLightProbes=U,n.version=bN++)}function d(h,p){let _=0,v=0,g=0,b=0,M=0,y=0;const S=p.matrixWorldInverse;for(let T=0,R=h.length;T<R;T++){const w=h[T];if(w.isSunLight){const P=n.sun[_];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(S),_++}else if(w.isDirectionalLight){const P=n.directional[v];P.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(S),v++}else if(w.isSpotLight){const P=n.spot[b];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(S),P.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(S),b++}else if(w.isRectAreaLight){const P=n.rectArea[M];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(S),l.identity(),o.copy(w.matrixWorld),o.premultiply(S),l.extractRotation(o),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(l),P.halfHeight.applyMatrix4(l),M++}else if(w.isPointLight){const P=n.point[g];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(S),g++}else if(w.isHemisphereLight){const P=n.hemi[y];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(S),y++}}}return{setup:c,setupView:d,state:n}}function Fy(s){const e=new EN(s),t=[],n=[],r=[];function o(_){p.camera=_,t.length=0,n.length=0,r.length=0}function l(_){_.isLightProbeGrid?r.push(_):t.push(_)}function c(_){n.push(_)}function d(){e.setup(t),r.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function h(_){e.setupView(t,_)}const p={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:c}}function TN(s){let e=new WeakMap;function t(r,o=0){const l=e.get(r);let c;return l===void 0?(c=new Fy(s),e.set(r,[c])):o>=l.length?(c=new Fy(s),l.push(c)):c=l[o],c}function n(){e=new WeakMap}return{get:t,dispose:n}}const wN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AN=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,RN=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],CN=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],zy=new mn,uc=new Q,ng=new Q;function PN(s,e,t){let n=new fh;const r=new ot,o=new ot,l=new Gn,c=new HR,d=new GR,h={},p=t.maxTextureSize,_={[Jo]:or,[or]:Jo,[da]:da},v=new Ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:wN,fragmentShader:AN}),g=v.clone();g.defines.HORIZONTAL_PASS=1;const b=new zr;b.setAttribute("position",new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ur(b,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let S=this.type;this.render=function(C,E,A){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||C.length===0)return;this.type===Wd&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ec);const z=s.getRenderTarget(),U=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),B=s.state;B.setBlending(cu),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const $=S!==this.type;$&&E.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(K=>K.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,K=C.length;k<K;k++){const W=C[k],G=W.shadow;if(G===void 0){dt("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ne=G.getFrameExtents();r.multiply(ne),o.copy(G.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(o.x=Math.floor(p/ne.x),r.x=o.x*ne.x,G.mapSize.x=o.x),r.y>p&&(o.y=Math.floor(p/ne.y),r.y=o.y*ne.y,G.mapSize.y=o.y));const Z=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Z,G.map===null||$===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===su){if(W.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ss(r.x,r.y,{format:Qo,type:ys,minFilter:zi,magFilter:zi,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new el(r.x,r.y,ts),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=ao,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wi,G.map.depthTexture.magFilter=wi}else W.isPointLight?(G.map=new h_(r.x),G.map.depthTexture=new bM(r.x,Xs)):(G.map=new Ss(r.x,r.y),G.map.depthTexture=new el(r.x,r.y,Xs)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=ao,this.type===Ec?(G.map.depthTexture.compareFunction=Z?dM:fM,G.map.depthTexture.minFilter=zi,G.map.depthTexture.magFilter=zi):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wi,G.map.depthTexture.magFilter=wi);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const F=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,A);const pe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:A.layers;for(let ze=0;ze<F;ze++){const We=G.getCamera(ze);if(W.isPointLight){const I=G.camera,J=G.matrix,fe=W.distance||I.far;fe!==I.far&&(I.far=fe,I.updateProjectionMatrix()),uc.setFromMatrixPosition(W.matrixWorld),I.position.copy(uc),ng.copy(I.position),ng.add(RN[ze]),I.up.copy(CN[ze]),I.lookAt(ng),I.updateMatrixWorld(),J.makeTranslation(-uc.x,-uc.y,-uc.z),zy.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),G._frustum.setFromProjectionMatrix(zy,I.coordinateSystem,I.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,ze),s.clear();else{ze===0&&(s.setRenderTarget(G.map),s.clear());const I=G.getViewport(ze);l.set(o.x*I.x,o.y*I.y,o.x*I.z,o.y*I.w),B.viewport(l)}n=G.getFrustum(ze),w(E,A,We,W,pe,this.type)}G.isPointLightShadow!==!0&&this.type===su&&T(G,A),G.needsUpdate=!1}S=this.type,y.needsUpdate=!1,s.setRenderTarget(z,U,H)};function T(C,E){const A=e.update(M);v.defines.VSM_SAMPLES!==C.blurSamples&&(v.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,v.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null?C.mapPass=new Ss(r.x,r.y,{format:Qo,type:ys}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),v.uniforms.shadow_pass.value=C.map.depthTexture,v.uniforms.resolution.value.set(C.map.width,C.map.height),v.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(E,null,A,v,M,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(E,null,A,g,M,null)}function R(C,E,A,z){let U=null;const H=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(H!==void 0)U=H;else if(U=A.isPointLight===!0?d:c,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const B=U.uuid,$=E.uuid;let k=h[B];k===void 0&&(k={},h[B]=k);let K=k[$];K===void 0&&(K=U.clone(),k[$]=K,E.addEventListener("dispose",P)),U=K}if(U.visible=E.visible,U.wireframe=E.wireframe,z===su?U.side=E.shadowSide!==null?E.shadowSide:E.side:U.side=E.shadowSide!==null?E.shadowSide:_[E.side],U.alphaMap=E.alphaMap,U.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,U.map=E.map,U.clipShadows=E.clipShadows,U.clippingPlanes=E.clippingPlanes,U.clipIntersection=E.clipIntersection,U.displacementMap=E.displacementMap,U.displacementScale=E.displacementScale,U.displacementBias=E.displacementBias,U.wireframeLinewidth=E.wireframeLinewidth,U.linewidth=E.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const B=s.properties.get(U);B.light=A}return U}function w(C,E,A,z,U,H){if(C.visible===!1)return;if(C.layers.test(U)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&H===su)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);const k=e.update(C),K=C.material;if(Array.isArray(K)){const W=k.groups;for(let G=0,ne=W.length;G<ne;G++){const Z=W[G],F=K[Z.materialIndex];if(F&&F.visible){const pe=R(C,F,z,H);C.onBeforeShadow(s,C,E,A,k,pe,Z),s.renderBufferDirect(A,null,k,pe,C,Z),C.onAfterShadow(s,C,E,A,k,pe,Z)}}}else if(K.visible){const W=R(C,K,z,H);C.onBeforeShadow(s,C,E,A,k,W,null),s.renderBufferDirect(A,null,k,W,C,null),C.onAfterShadow(s,C,E,A,k,W,null)}}const $=C.children;for(let k=0,K=$.length;k<K;k++)w($[k],E,A,z,U,H)}function P(C){C.target.removeEventListener("dispose",P);for(const A in h){const z=h[A],U=C.target.uuid;U in z&&(z[U].dispose(),delete z[U])}}}function LN(s,e){function t(){let V=!1;const de=new Gn;let ce=null;const Le=new Gn(0,0,0,0);return{setMask:function(Ee){ce!==Ee&&!V&&(s.colorMask(Ee,Ee,Ee,Ee),ce=Ee)},setLocked:function(Ee){V=Ee},setClear:function(Ee,Pe,Me,Ne,ve){ve===!0&&(Ee*=Ne,Pe*=Ne,Me*=Ne),de.set(Ee,Pe,Me,Ne),Le.equals(de)===!1&&(s.clearColor(Ee,Pe,Me,Ne),Le.copy(de))},reset:function(){V=!1,ce=null,Le.set(-1,0,0,0)}}}function n(){let V=!1,de=!1,ce=null,Le=null,Ee=null;return{setReversed:function(Pe){if(de!==Pe){const Me=e.get("EXT_clip_control");Pe?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),de=Pe;const Ne=Ee;Ee=null,this.setClear(Ne)}},getReversed:function(){return de},setTest:function(Pe){Pe?Se(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(Pe){ce!==Pe&&!V&&(s.depthMask(Pe),ce=Pe)},setFunc:function(Pe){if(de&&(Pe=XA[Pe]),Le!==Pe){switch(Pe){case Cg:s.depthFunc(s.NEVER);break;case Pg:s.depthFunc(s.ALWAYS);break;case Lg:s.depthFunc(s.LESS);break;case Hc:s.depthFunc(s.LEQUAL);break;case Ng:s.depthFunc(s.EQUAL);break;case Dg:s.depthFunc(s.GEQUAL);break;case Ig:s.depthFunc(s.GREATER);break;case Ug:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=Pe}},setLocked:function(Pe){V=Pe},setClear:function(Pe){Ee!==Pe&&(Ee=Pe,de&&(Pe=1-Pe),s.clearDepth(Pe))},reset:function(){V=!1,ce=null,Le=null,Ee=null,de=!1}}}function r(){let V=!1,de=null,ce=null,Le=null,Ee=null,Pe=null,Me=null,Ne=null,ve=null;return{setTest:function(_e){V||(_e?Se(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(_e){de!==_e&&!V&&(s.stencilMask(_e),de=_e)},setFunc:function(_e,Oe,he){(ce!==_e||Le!==Oe||Ee!==he)&&(s.stencilFunc(_e,Oe,he),ce=_e,Le=Oe,Ee=he)},setOp:function(_e,Oe,he){(Pe!==_e||Me!==Oe||Ne!==he)&&(s.stencilOp(_e,Oe,he),Pe=_e,Me=Oe,Ne=he)},setLocked:function(_e){V=_e},setClear:function(_e){ve!==_e&&(s.clearStencil(_e),ve=_e)},reset:function(){V=!1,de=null,ce=null,Le=null,Ee=null,Pe=null,Me=null,Ne=null,ve=null}}}const o=new t,l=new n,c=new r;let d={};const h=new WeakMap;let p={},_={},v={},g=new WeakMap,b=[],M=null,y=!1,S=null,T=null,R=null,w=null,P=null,C=null,E=null,A=new qt(0,0,0),z=0,U=!1,H=null,B=null,$=null,k=null,K=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ne=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=ne>=2);let F=null,pe={};const ze=s.getParameter(s.SCISSOR_BOX),We=s.getParameter(s.VIEWPORT),I=new Gn().fromArray(ze),J=new Gn().fromArray(We);function fe(V,de,ce,Le){const Ee=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(V,Pe),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Me=0;Me<ce;Me++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(de+Me,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return Pe}const xe={};xe[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Se(s.DEPTH_TEST),l.setFunc(Hc),ae(!1),_t(OS),Se(s.CULL_FACE),Lt(cu);function Se(V){p[V]!==!0&&(s.enable(V),p[V]=!0)}function Ce(V){p[V]!==!1&&(s.disable(V),p[V]=!1)}function it(V,de){return v[V]!==de?(s.bindFramebuffer(V,de),v[V]=de,V===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=de),V===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=de),!0):!1}function ke(V,de){let ce=b,Le=!1;if(V){ce=g.get(de),ce===void 0&&(ce=[],g.set(de,ce));const Ee=V.textures;if(ce.length!==Ee.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,Me=Ee.length;Pe<Me;Pe++)ce[Pe]=s.COLOR_ATTACHMENT0+Pe;ce.length=Ee.length,Le=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,Le=!0);Le&&s.drawBuffers(ce)}function Qe(V){return M!==V?(s.useProgram(V),M=V,!0):!1}const Ye={[nu]:s.FUNC_ADD,[hA]:s.FUNC_SUBTRACT,[pA]:s.FUNC_REVERSE_SUBTRACT};Ye[mA]=s.MIN,Ye[gA]=s.MAX;const rt={[_A]:s.ZERO,[vA]:s.ONE,[xA]:s.SRC_COLOR,[Kb]:s.SRC_ALPHA,[TA]:s.SRC_ALPHA_SATURATE,[MA]:s.DST_COLOR,[yA]:s.DST_ALPHA,[SA]:s.ONE_MINUS_SRC_COLOR,[Zb]:s.ONE_MINUS_SRC_ALPHA,[EA]:s.ONE_MINUS_DST_COLOR,[bA]:s.ONE_MINUS_DST_ALPHA,[wA]:s.CONSTANT_COLOR,[AA]:s.ONE_MINUS_CONSTANT_COLOR,[RA]:s.CONSTANT_ALPHA,[CA]:s.ONE_MINUS_CONSTANT_ALPHA};function Lt(V,de,ce,Le,Ee,Pe,Me,Ne,ve,_e){if(V===cu){y===!0&&(Ce(s.BLEND),y=!1);return}if(y===!1&&(Se(s.BLEND),y=!0),V!==dA){if(V!==S||_e!==U){if((T!==nu||P!==nu)&&(s.blendEquation(s.FUNC_ADD),T=nu,P=nu),_e)switch(V){case Tc:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case FS:s.blendFunc(s.ONE,s.ONE);break;case zS:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kS:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Jt("WebGLState: Invalid blending: ",V);break}else switch(V){case Tc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case FS:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zS:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kS:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",V);break}R=null,w=null,C=null,E=null,A.set(0,0,0),z=0,S=V,U=_e}return}Ee=Ee||de,Pe=Pe||ce,Me=Me||Le,(de!==T||Ee!==P)&&(s.blendEquationSeparate(Ye[de],Ye[Ee]),T=de,P=Ee),(ce!==R||Le!==w||Pe!==C||Me!==E)&&(s.blendFuncSeparate(rt[ce],rt[Le],rt[Pe],rt[Me]),R=ce,w=Le,C=Pe,E=Me),(Ne.equals(A)===!1||ve!==z)&&(s.blendColor(Ne.r,Ne.g,Ne.b,ve),A.copy(Ne),z=ve),S=V,U=!1}function xt(V,de){V.side===da?Ce(s.CULL_FACE):Se(s.CULL_FACE);let ce=V.side===or;de&&(ce=!ce),ae(ce),V.blending===Tc&&V.transparent===!1?Lt(cu):Lt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),o.setMask(V.colorWrite);const Le=V.stencilWrite;c.setTest(Le),Le&&(c.setMask(V.stencilWriteMask),c.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),c.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ot(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(V){H!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),H=V)}function _t(V){V!==uA?(Se(s.CULL_FACE),V!==B&&(V===OS?s.cullFace(s.BACK):V===cA?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),B=V}function gn(V){V!==$&&(G&&s.lineWidth(V),$=V)}function Ot(V,de,ce){V?(Se(s.POLYGON_OFFSET_FILL),(k!==de||K!==ce)&&(k=de,K=ce,l.getReversed()&&(de=-de,ce=-ce),s.polygonOffset(de,ce))):Ce(s.POLYGON_OFFSET_FILL)}function pt(V){V?Se(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function fn(V){V===void 0&&(V=s.TEXTURE0+W-1),F!==V&&(s.activeTexture(V),F=V)}function yn(V,de,ce){ce===void 0&&(F===null?ce=s.TEXTURE0+W-1:ce=F);let Le=pe[ce];Le===void 0&&(Le={type:void 0,texture:void 0},pe[ce]=Le),(Le.type!==V||Le.texture!==de)&&(F!==ce&&(s.activeTexture(ce),F=ce),s.bindTexture(V,de||xe[V]),Le.type=V,Le.texture=de)}function q(){const V=pe[F];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ft(){try{s.compressedTexImage2D(...arguments)}catch(V){Jt("WebGLState:",V)}}function vt(){try{s.compressedTexImage3D(...arguments)}catch(V){Jt("WebGLState:",V)}}function nt(){try{s.texSubImage2D(...arguments)}catch(V){Jt("WebGLState:",V)}}function Ae(){try{s.texSubImage3D(...arguments)}catch(V){Jt("WebGLState:",V)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(V){Jt("WebGLState:",V)}}function je(){try{s.compressedTexSubImage3D(...arguments)}catch(V){Jt("WebGLState:",V)}}function st(){try{s.texStorage2D(...arguments)}catch(V){Jt("WebGLState:",V)}}function O(){try{s.texStorage3D(...arguments)}catch(V){Jt("WebGLState:",V)}}function N(){try{s.texImage2D(...arguments)}catch(V){Jt("WebGLState:",V)}}function j(){try{s.texImage3D(...arguments)}catch(V){Jt("WebGLState:",V)}}function ye(V){return _[V]!==void 0?_[V]:s.getParameter(V)}function ge(V,de){_[V]!==de&&(s.pixelStorei(V,de),_[V]=de)}function we(V){I.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),I.copy(V))}function De(V){J.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),J.copy(V))}function ie(V,de){let ce=h.get(de);ce===void 0&&(ce=new WeakMap,h.set(de,ce));let Le=ce.get(V);Le===void 0&&(Le=s.getUniformBlockIndex(de,V.name),s.uniformBlockBinding(de,Le,Le),ce.set(V,Le))}function me(V,de,ce){const Ee=h.get(de).get(V);d[Ee]!==ce&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ee,ce),d[Ee]=ce)}function Te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),p={},_={},F=null,pe={},v={},d={},g=new WeakMap,b=[],M=null,y=!1,S=null,T=null,R=null,w=null,P=null,C=null,E=null,A=new qt(0,0,0),z=0,U=!1,H=null,B=null,$=null,k=null,K=null,I.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Se,disable:Ce,bindFramebuffer:it,drawBuffers:ke,useProgram:Qe,setBlending:Lt,setMaterial:xt,setFlipSided:ae,setCullFace:_t,setLineWidth:gn,setPolygonOffset:Ot,setScissorTest:pt,activeTexture:fn,bindTexture:yn,unbindTexture:q,compressedTexImage2D:Ft,compressedTexImage3D:vt,texImage2D:N,texImage3D:j,pixelStorei:ge,getParameter:ye,updateUBOMapping:ie,uniformBlockBinding:me,texStorage2D:st,texStorage3D:O,texSubImage2D:nt,texSubImage3D:Ae,compressedTexSubImage2D:Bt,compressedTexSubImage3D:je,scissor:we,viewport:De,reset:Te}}function NN(s,e,t,n,r,o,l){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ot,p=new WeakMap,_=new Set;let v;const g=new WeakMap,b=new Set,M=new FinalizationRegistry(O=>b.delete(O));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(O,N){return y?new OffscreenCanvas(O,N):Xc("canvas")}function T(O,N,j){let ye=1;const ge=st(O);if((ge.width>j||ge.height>j)&&(ye=j/Math.max(ge.width,ge.height)),ye<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const we=Math.floor(ye*ge.width),De=Math.floor(ye*ge.height);v===void 0&&(v=S(we,De));const ie=N?S(we,De):v;return ie.width=we,ie.height=De,ie.getContext("2d").drawImage(O,0,0,we,De),dt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+we+"x"+De+")."),ie}else return"data"in O&&dt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),O;return O}function R(O){return O.generateMipmaps}function w(O){s.generateMipmap(O)}function P(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(O,N,j,ye,ge,we=!1){if(O!==null){if(s[O]!==void 0)return s[O];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let De;ye&&(De=e.get("EXT_texture_norm16"),De||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=N;if(N===s.RED&&(j===s.FLOAT&&(ie=s.R32F),j===s.HALF_FLOAT&&(ie=s.R16F),j===s.UNSIGNED_BYTE&&(ie=s.R8),j===s.UNSIGNED_SHORT&&De&&(ie=De.R16_EXT),j===s.SHORT&&De&&(ie=De.R16_SNORM_EXT)),N===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ie=s.R8UI),j===s.UNSIGNED_SHORT&&(ie=s.R16UI),j===s.UNSIGNED_INT&&(ie=s.R32UI),j===s.BYTE&&(ie=s.R8I),j===s.SHORT&&(ie=s.R16I),j===s.INT&&(ie=s.R32I)),N===s.RG&&(j===s.FLOAT&&(ie=s.RG32F),j===s.HALF_FLOAT&&(ie=s.RG16F),j===s.UNSIGNED_BYTE&&(ie=s.RG8),j===s.UNSIGNED_SHORT&&De&&(ie=De.RG16_EXT),j===s.SHORT&&De&&(ie=De.RG16_SNORM_EXT)),N===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(ie=s.RG8UI),j===s.UNSIGNED_SHORT&&(ie=s.RG16UI),j===s.UNSIGNED_INT&&(ie=s.RG32UI),j===s.BYTE&&(ie=s.RG8I),j===s.SHORT&&(ie=s.RG16I),j===s.INT&&(ie=s.RG32I)),N===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),j===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),j===s.UNSIGNED_INT&&(ie=s.RGB32UI),j===s.BYTE&&(ie=s.RGB8I),j===s.SHORT&&(ie=s.RGB16I),j===s.INT&&(ie=s.RGB32I)),N===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),j===s.UNSIGNED_INT&&(ie=s.RGBA32UI),j===s.BYTE&&(ie=s.RGBA8I),j===s.SHORT&&(ie=s.RGBA16I),j===s.INT&&(ie=s.RGBA32I)),N===s.RGB&&(j===s.UNSIGNED_SHORT&&De&&(ie=De.RGB16_EXT),j===s.SHORT&&De&&(ie=De.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),N===s.RGBA){const me=we?uh:kt.getTransfer(ge);j===s.FLOAT&&(ie=s.RGBA32F),j===s.HALF_FLOAT&&(ie=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ie=me===sn?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&De&&(ie=De.RGBA16_EXT),j===s.SHORT&&De&&(ie=De.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function E(O,N){let j;return O?N===null||N===Xs||N===yu?j=s.DEPTH24_STENCIL8:N===ts?j=s.DEPTH32F_STENCIL8:N===Vc&&(j=s.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Xs||N===yu?j=s.DEPTH_COMPONENT24:N===ts?j=s.DEPTH_COMPONENT32F:N===Vc&&(j=s.DEPTH_COMPONENT16),j}function A(O,N){return R(O)===!0||O.isFramebufferTexture&&O.minFilter!==wi&&O.minFilter!==zi?Math.log2(Math.max(N.width,N.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?N.mipmaps.length:1}function z(O){const N=new WeakRef(O);n.get(O).__ref=N,b.add(N),M.register(O,N,N)}function U(O){const N=n.get(O).__ref;N!==void 0&&(b.delete(N),M.unregister(N))}function H(O){$(O.target)}function B(O){k(O.target)}function $(O){O.removeEventListener("dispose",H),U(O),W(O),O.isVideoTexture&&p.delete(O),O.isHTMLTexture&&_.delete(O)}function k(O){O.removeEventListener("dispose",B),U(O),ne(O)}function K(){for(const O of b){const N=O.deref();N!==void 0&&(N.isRenderTarget===!0?k(N):$(N))}b.clear(),_.clear()}function W(O){const N=n.get(O);if(N.__webglInit===void 0)return;const j=O.source,ye=g.get(j);if(ye){const ge=ye[N.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&G(O),Object.keys(ye).length===0&&g.delete(j)}n.remove(O)}function G(O){const N=n.get(O);s.deleteTexture(N.__webglTexture);const j=O.source,ye=g.get(j);delete ye[N.__cacheKey],l.memory.textures--}function ne(O){const N=n.get(O);N.__depthDisposeCallback&&N.__depthDisposeCallback();const j=O.depthTexture;if(j&&j.renderTarget===O&&$(j),O.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(N.__webglFramebuffer[ge]))for(let we=0;we<N.__webglFramebuffer[ge].length;we++)s.deleteFramebuffer(N.__webglFramebuffer[ge][we]);else s.deleteFramebuffer(N.__webglFramebuffer[ge]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[ge])}else{if(Array.isArray(N.__webglFramebuffer))for(let ge=0;ge<N.__webglFramebuffer.length;ge++)s.deleteFramebuffer(N.__webglFramebuffer[ge]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let ge=0;ge<N.__webglColorRenderbuffer.length;ge++)N.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[ge]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const ye=O.textures;for(let ge=0,we=ye.length;ge<we;ge++){const De=n.get(ye[ge]);De.__webglTexture&&(s.deleteTexture(De.__webglTexture),l.memory.textures--),n.remove(ye[ge])}n.remove(O)}let Z=0;function F(){Z=0}function pe(){return Z}function ze(O){Z=O}function We(){const O=Z;return O>=r.maxTextures&&dt("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,O}function I(O){const N=[];return N.push(O.wrapS),N.push(O.wrapT),N.push(O.wrapR||0),N.push(O.magFilter),N.push(O.minFilter),N.push(O.anisotropy),N.push(O.internalFormat),N.push(O.format),N.push(O.type),N.push(O.generateMipmaps),N.push(O.mipmapsAutoUpdate),N.push(O.premultiplyAlpha),N.push(O.flipY),N.push(O.unpackAlignment),N.push(O.colorSpace),N.join()}function J(O,N){const j=n.get(O);if(O.isVideoTexture&&Bt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&j.__version!==O.version){const ye=O.image;if(ye===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(j,O,N);return}}else O.isExternalTexture&&(j.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+N)}function fe(O,N){const j=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&j.__version!==O.version){xt(j,O,N);return}else O.isExternalTexture&&(j.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+N)}function xe(O,N){const j=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&j.__version!==O.version){xt(j,O,N);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+N)}function Se(O,N){const j=n.get(O);if(O.version>0&&j.__version!==O.version){ae(j,O,N);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+N)}const Ce={[Og]:s.REPEAT,[pa]:s.CLAMP_TO_EDGE,[Fg]:s.MIRRORED_REPEAT},it={[wi]:s.NEAREST,[NA]:s.NEAREST_MIPMAP_NEAREST,[ad]:s.NEAREST_MIPMAP_LINEAR,[zi]:s.LINEAR,[Am]:s.LINEAR_MIPMAP_NEAREST,[qa]:s.LINEAR_MIPMAP_LINEAR},ke={[OA]:s.NEVER,[hM]:s.ALWAYS,[FA]:s.LESS,[fM]:s.LEQUAL,[zA]:s.EQUAL,[dM]:s.GEQUAL,[kA]:s.GREATER,[BA]:s.NOTEQUAL};function Qe(O,N){if(N.type===ts&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===zi||N.magFilter===Am||N.magFilter===ad||N.magFilter===qa||N.minFilter===zi||N.minFilter===Am||N.minFilter===ad||N.minFilter===qa)&&dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,Ce[N.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,Ce[N.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,Ce[N.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,it[N.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,it[N.minFilter]),N.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,ke[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===wi||N.minFilter!==ad&&N.minFilter!==qa||N.type===ts&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,r.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function Ye(O,N){let j=!1;O.__webglInit===void 0&&(O.__webglInit=!0,N.addEventListener("dispose",H),z(N));const ye=N.source;let ge=g.get(ye);ge===void 0&&(ge={},g.set(ye,ge));const we=I(N);if(we!==O.__cacheKey){ge[we]===void 0&&(ge[we]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,j=!0),ge[we].usedTimes++;const De=ge[O.__cacheKey];De!==void 0&&(ge[O.__cacheKey].usedTimes--,De.usedTimes===0&&G(N)),O.__cacheKey=we,O.__webglTexture=ge[we].texture}return j}function rt(O,N,j){return Math.floor(Math.floor(O/j)/N)}function Lt(O,N,j,ye){const we=O.updateRanges;if(we.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,N.width,N.height,j,ye,N.data);else{we.sort((V,de)=>V.start-de.start);let De=0;for(let V=1;V<we.length;V++){const de=we[De],ce=we[V],Le=de.start+de.count,Ee=rt(ce.start,N.width,4),Pe=rt(de.start,N.width,4);ce.start<=Le+1&&Ee===Pe&&rt(ce.start+ce.count-1,N.width,4)===Ee?de.count=Math.max(de.count,ce.start+ce.count-de.start):(++De,we[De]=ce)}we.length=De+1;const ie=t.getParameter(s.UNPACK_ROW_LENGTH),me=t.getParameter(s.UNPACK_SKIP_PIXELS),Te=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,N.width);for(let V=0,de=we.length;V<de;V++){const ce=we[V],Le=Math.floor(ce.start/4),Ee=Math.ceil(ce.count/4),Pe=Le%N.width,Me=Math.floor(Le/N.width),Ne=Ee,ve=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(s.TEXTURE_2D,0,Pe,Me,Ne,ve,j,ye,N.data)}O.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ie),t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function xt(O,N,j){let ye=s.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),N.isData3DTexture&&(ye=s.TEXTURE_3D);const ge=Ye(O,N),we=N.source;t.bindTexture(ye,O.__webglTexture,s.TEXTURE0+j);const De=n.get(we);if(we.version!==De.__version||ge===!0){if(t.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){const ve=kt.getPrimaries(kt.workingColorSpace),_e=N.colorSpace===Ya?null:kt.getPrimaries(N.colorSpace),Oe=N.colorSpace===Ya||ve===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment);let me=T(N.image,!1,r.maxTextureSize);me=je(N,me);const Te=o.convert(N.format,N.colorSpace),V=o.convert(N.type);let de=C(N.internalFormat,Te,V,N.normalized,N.colorSpace,N.isVideoTexture);Qe(ye,N);let ce;const Le=N.mipmaps,Ee=N.isVideoTexture!==!0,Pe=De.__version===void 0||ge===!0,Me=we.dataReady,Ne=A(N,me);if(N.isDepthTexture)de=E(N.format===$a,N.type),Pe&&(Ee?t.texStorage2D(s.TEXTURE_2D,1,de,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,de,me.width,me.height,0,Te,V,null));else if(N.isDataTexture)if(Le.length>0){Ee&&Pe&&t.texStorage2D(s.TEXTURE_2D,Ne,de,Le[0].width,Le[0].height);for(let ve=0,_e=Le.length;ve<_e;ve++)ce=Le[ve],Ee?Me&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,ce.width,ce.height,Te,V,ce.data):t.texImage2D(s.TEXTURE_2D,ve,de,ce.width,ce.height,0,Te,V,ce.data);N.generateMipmaps=!1}else Ee?(Pe&&t.texStorage2D(s.TEXTURE_2D,Ne,de,me.width,me.height),Me&&Lt(N,me,Te,V)):t.texImage2D(s.TEXTURE_2D,0,de,me.width,me.height,0,Te,V,me.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Ee&&Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,de,Le[0].width,Le[0].height,me.depth);for(let ve=0,_e=Le.length;ve<_e;ve++)if(ce=Le[ve],N.format!==_s)if(Te!==null)if(Ee){if(Me)if(N.layerUpdates.size>0){const Oe=_y(ce.width,ce.height,N.format,N.type);for(const he of N.layerUpdates){const Ve=ce.data.subarray(he*Oe/ce.data.BYTES_PER_ELEMENT,(he+1)*Oe/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,he,ce.width,ce.height,1,Te,Ve)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,ce.width,ce.height,me.depth,Te,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,de,ce.width,ce.height,me.depth,0,ce.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,ce.width,ce.height,me.depth,Te,V,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,de,ce.width,ce.height,me.depth,0,Te,V,ce.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{Ee&&Pe&&t.texStorage2D(s.TEXTURE_2D,Ne,de,Le[0].width,Le[0].height);for(let ve=0,_e=Le.length;ve<_e;ve++)ce=Le[ve],N.format!==_s?Te!==null?Ee?Me&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,ce.width,ce.height,Te,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,de,ce.width,ce.height,0,ce.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Me&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,ce.width,ce.height,Te,V,ce.data):t.texImage2D(s.TEXTURE_2D,ve,de,ce.width,ce.height,0,Te,V,ce.data)}else if(N.isDataArrayTexture)if(Ee){if(Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,de,me.width,me.height,me.depth),Me)if(N.layerUpdates.size>0){const ve=_y(me.width,me.height,N.format,N.type);for(const _e of N.layerUpdates){const Oe=me.data.subarray(_e*ve/me.data.BYTES_PER_ELEMENT,(_e+1)*ve/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,me.width,me.height,1,Te,V,Oe)}N.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Te,V,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,de,me.width,me.height,me.depth,0,Te,V,me.data);else if(N.isData3DTexture)Ee?(Pe&&t.texStorage3D(s.TEXTURE_3D,Ne,de,me.width,me.height,me.depth),Me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Te,V,me.data)):t.texImage3D(s.TEXTURE_3D,0,de,me.width,me.height,me.depth,0,Te,V,me.data);else if(N.isFramebufferTexture){if(Pe)if(Ee)t.texStorage2D(s.TEXTURE_2D,Ne,de,me.width,me.height);else{let ve=me.width,_e=me.height;for(let Oe=0;Oe<Ne;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,de,ve,_e,0,Te,V,null),ve>>=1,_e>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in s){const ve=s.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),me.parentNode!==ve){ve.appendChild(me),_.add(N),ve.onpaint=_e=>{const Oe=_e.changedElements;for(const he of _)Oe.includes(he.image)&&(he.needsUpdate=!0)},ve.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,me);else{const Oe=s.RGBA,he=s.RGBA,Ve=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Oe,he,Ve,me)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Ee&&Pe){const ve=st(Le[0]);t.texStorage2D(s.TEXTURE_2D,Ne,de,ve.width,ve.height)}for(let ve=0,_e=Le.length;ve<_e;ve++)ce=Le[ve],Ee?Me&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,Te,V,ce):t.texImage2D(s.TEXTURE_2D,ve,de,Te,V,ce);N.generateMipmaps=!1}else if(Ee){if(Pe){const ve=st(me);t.texStorage2D(s.TEXTURE_2D,Ne,de,ve.width,ve.height)}Me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,V,me)}else t.texImage2D(s.TEXTURE_2D,0,de,Te,V,me);R(N)&&N.mipmapsAutoUpdate===!0&&w(ye),De.__version=we.version,N.onUpdate&&N.onUpdate(N)}O.__version=N.version}function ae(O,N,j){if(N.image.length!==6)return;const ye=Ye(O,N),ge=N.source;t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+j);const we=n.get(ge);if(ge.version!==we.__version||ye===!0){t.activeTexture(s.TEXTURE0+j);const De=kt.getPrimaries(kt.workingColorSpace),ie=N.colorSpace===Ya?null:kt.getPrimaries(N.colorSpace),me=N.colorSpace===Ya||De===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Te=N.isCompressedTexture||N.image[0].isCompressedTexture,V=N.image[0]&&N.image[0].isDataTexture,de=[];for(let he=0;he<6;he++)!Te&&!V?de[he]=T(N.image[he],!0,r.maxCubemapSize):de[he]=V?N.image[he].image:N.image[he],de[he]=je(N,de[he]);const ce=de[0],Le=o.convert(N.format,N.colorSpace),Ee=o.convert(N.type);let Pe=C(N.internalFormat,Le,Ee,N.normalized,N.colorSpace);const Me=N.isVideoTexture!==!0,Ne=we.__version===void 0||ye===!0,ve=ge.dataReady;let _e=A(N,ce);Qe(s.TEXTURE_CUBE_MAP,N);let Oe;if(N.isDepthTexture){if(Pe=E(N.format===$a,N.type),Ne)if(Me)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pe,ce.width,ce.height);else for(let he=0;he<6;he++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Pe,ce.width,ce.height,0,Le,Ee,null)}else if(Te){Me&&Ne&&t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,Pe,ce.width,ce.height);for(let he=0;he<6;he++){Oe=de[he].mipmaps;for(let Ve=0;Ve<Oe.length;Ve++){const St=Oe[Ve];N.format!==_s?Le!==null?Me?ve&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,0,0,St.width,St.height,Le,St.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,Pe,St.width,St.height,0,St.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,0,0,St.width,St.height,Le,Ee,St.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,Pe,St.width,St.height,0,Le,Ee,St.data)}}}else{if(Oe=N.mipmaps,Me&&Ne){Oe.length>0&&_e++;const he=st(de[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,Pe,he.width,he.height)}for(let he=0;he<6;he++)if(V){Me?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,de[he].width,de[he].height,Le,Ee,de[he].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Pe,de[he].width,de[he].height,0,Le,Ee,de[he].data);for(let Ve=0;Ve<Oe.length;Ve++){const ct=Oe[Ve].image[he].image;Me?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,0,0,ct.width,ct.height,Le,Ee,ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,Pe,ct.width,ct.height,0,Le,Ee,ct.data)}}else{Me?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Le,Ee,de[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Pe,Le,Ee,de[he]);for(let Ve=0;Ve<Oe.length;Ve++){const St=Oe[Ve];Me?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,0,0,Le,Ee,St.image[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,Pe,Le,Ee,St.image[he])}}}R(N)&&N.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),we.__version=ge.version,N.onUpdate&&N.onUpdate(N)}O.__version=N.version}function _t(O,N,j,ye,ge,we){const De=o.convert(j.format,j.colorSpace),ie=o.convert(j.type),me=C(j.internalFormat,De,ie,j.normalized,j.colorSpace),Te=n.get(N),V=n.get(j);if(V.__renderTarget=N,!Te.__hasExternalTextures){const de=Math.max(1,N.width>>we),ce=Math.max(1,N.height>>we);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,we,me,de,ce,N.depth,0,De,ie,null):t.texImage2D(ge,we,me,de,ce,0,De,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,O),Ae(N)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,ge,V.__webglTexture,0,nt(N)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,ge,V.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function gn(O,N,j){if(s.bindRenderbuffer(s.RENDERBUFFER,O),N.depthBuffer){const ye=N.depthTexture,ge=ye&&ye.isDepthTexture?ye.type:null,we=E(N.stencilBuffer,ge),De=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ae(N)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt(N),we,N.width,N.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt(N),we,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,we,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,O)}else{const ye=N.textures;for(let ge=0;ge<ye.length;ge++){const we=ye[ge],De=o.convert(we.format,we.colorSpace),ie=o.convert(we.type),me=C(we.internalFormat,De,ie,we.normalized,we.colorSpace);Ae(N)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt(N),me,N.width,N.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt(N),me,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,me,N.width,N.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ot(O,N,j){const ye=N.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,O),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=n.get(N.depthTexture);ge.__renderTarget=N;const we=ye?N.depthTexture.image[0]:N.depthTexture.image;(!ge.__webglTexture||we.width!==N.width||we.height!==N.height)&&(we.width=N.width,we.height=N.height,N.depthTexture.needsUpdate=!0),ye?Se(N.depthTexture,0):J(N.depthTexture,0);const De=ge.__webglTexture,ie=nt(N),me=ye?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,Te=N.depthTexture.format===$a?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(N.depthTexture.format===ao)Ae(N)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,me,De,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Te,me,De,0);else if(N.depthTexture.format===$a)Ae(N)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,me,De,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Te,me,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(O){const N=n.get(O),j=O.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==O.depthTexture){const ye=O.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),ye){const ge=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,ye.removeEventListener("dispose",ge)};ye.addEventListener("dispose",ge),N.__depthDisposeCallback=ge}N.__boundDepthTexture=ye}if(O.depthTexture&&!N.__autoAllocateDepthBuffer)if(j)for(let ye=0;ye<6;ye++)Ot(N.__webglFramebuffer[ye],O,ye);else O.texture.mipmaps.length>0?Ot(N.__webglFramebuffer[0],O,0):Ot(N.__webglFramebuffer,O,0);else if(j){N.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer[ye]),N.__webglDepthbuffer[ye]===void 0)N.__webglDepthbuffer[ye]=s.createRenderbuffer(),gn(N.__webglDepthbuffer[ye],O,!1);else{const ge=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=N.__webglDepthbuffer[ye];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,we)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=s.createRenderbuffer(),gn(N.__webglDepthbuffer,O,!1);else{const ge=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=N.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,we)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function fn(O,N,j){const ye=n.get(O);N!==void 0&&_t(ye.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&pt(O)}function yn(O){const N=O.texture,j=n.get(O),ye=n.get(N);O.addEventListener("dispose",B),z(O);const ge=O.textures,we=O.isWebGLCubeRenderTarget===!0,De=ge.length>1;if(De||(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=N.version,l.memory.textures++),we){j.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(N.mipmaps.length>0){j.__webglFramebuffer[ie]=[];for(let me=0;me<N.mipmaps.length;me++)j.__webglFramebuffer[ie][me]=s.createFramebuffer()}else j.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(N.mipmaps.length>0){j.__webglFramebuffer=[];for(let ie=0;ie<N.mipmaps.length;ie++)j.__webglFramebuffer[ie]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(De)for(let ie=0,me=ge.length;ie<me;ie++){const Te=n.get(ge[ie]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),l.memory.textures++)}if(O.samples>0&&Ae(O)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ie=0;ie<ge.length;ie++){const me=ge[ie];j.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[ie]);const Te=o.convert(me.format,me.colorSpace),V=o.convert(me.type),de=C(me.internalFormat,Te,V,me.normalized,me.colorSpace,O.isXRRenderTarget===!0),ce=nt(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,de,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,j.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),gn(j.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,N);for(let ie=0;ie<6;ie++)if(N.mipmaps.length>0)for(let me=0;me<N.mipmaps.length;me++)_t(j.__webglFramebuffer[ie][me],O,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me);else _t(j.__webglFramebuffer[ie],O,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);R(N)?w(s.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),t.unbindTexture()}else if(De){for(let ie=0,me=ge.length;ie<me;ie++){const Te=ge[ie],V=n.get(Te);let de=s.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(de=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,V.__webglTexture),Qe(de,Te),_t(j.__webglFramebuffer,O,Te,s.COLOR_ATTACHMENT0+ie,de,0),R(Te)&&w(de)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ie=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,ye.__webglTexture),Qe(ie,N),N.mipmaps.length>0)for(let me=0;me<N.mipmaps.length;me++)_t(j.__webglFramebuffer[me],O,N,s.COLOR_ATTACHMENT0,ie,me);else _t(j.__webglFramebuffer,O,N,s.COLOR_ATTACHMENT0,ie,0);R(N)?w(ie):N.mipmaps.length>0&&s.texParameteri(ie,s.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&pt(O)}function q(O){const N=O.textures;for(let j=0,ye=N.length;j<ye;j++){const ge=N[j];if(R(ge)&&ge.mipmapsAutoUpdate===!0){const we=P(O),De=n.get(ge).__webglTexture;t.bindTexture(we,De),w(we),t.unbindTexture()}}}const Ft=[];function vt(O){if(O.samples>0){if(Ae(O)===!1){const N=O.textures,j=O.width,ye=O.height;let ge=s.COLOR_BUFFER_BIT;const we=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=n.get(O),ie=N.length>1;if(ie)for(let Te=0;Te<N.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Te=0;Te<N.length;Te++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Te]);const V=n.get(N[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,V,0)}s.blitFramebuffer(0,0,j,ye,0,0,j,ye,ge,s.NEAREST),d===!0&&(Ft.length=0,Ft.push(s.COLOR_ATTACHMENT0+Te),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Ft.push(we),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Te=0;Te<N.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,De.__webglColorRenderbuffer[Te]);const V=n.get(N[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,V,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&d){const N=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[N])}}}function nt(O){return Math.min(r.maxSamples,O.samples)}function Ae(O){const N=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Bt(O){const N=l.render.frame;p.get(O)!==N&&(p.set(O,N),O.update())}function je(O,N){const j=O.colorSpace,ye=O.format,ge=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||j!==Wc&&j!==Ya&&(kt.getTransfer(j)===sn?(ye!==_s||ge!==Cr)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",j)),N}function st(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=We,this.resetTextureUnits=F,this.getTextureUnits=pe,this.setTextureUnits=ze,this.setTexture2D=J,this.setTexture2DArray=fe,this.setTexture3D=xe,this.setTextureCube=Se,this.rebindTextures=fn,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Ae,this.dispose=K}function DN(s,e){function t(n,r=Ya){let o;const l=kt.getTransfer(r);if(n===Cr)return s.UNSIGNED_BYTE;if(n===Q0)return s.UNSIGNED_SHORT_4_4_4_4;if(n===j0)return s.UNSIGNED_SHORT_5_5_5_1;if(n===oM)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lM)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===sM)return s.BYTE;if(n===aM)return s.SHORT;if(n===Vc)return s.UNSIGNED_SHORT;if(n===J0)return s.INT;if(n===Xs)return s.UNSIGNED_INT;if(n===ts)return s.FLOAT;if(n===ys)return s.HALF_FLOAT;if(n===uM)return s.ALPHA;if(n===cM)return s.RGB;if(n===_s)return s.RGBA;if(n===ao)return s.DEPTH_COMPONENT;if(n===$a)return s.DEPTH_STENCIL;if(n===e_)return s.RED;if(n===t_)return s.RED_INTEGER;if(n===Qo)return s.RG;if(n===n_)return s.RG_INTEGER;if(n===i_)return s.RGBA_INTEGER;if(n===Xd||n===Yd||n===qd||n===$d)if(l===sn)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Xd)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yd)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qd)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$d)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Xd)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yd)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qd)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$d)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zg||n===kg||n===Bg||n===Hg)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===zg)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kg)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bg)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hg)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gg||n===Vg||n===Wg||n===Xg||n===Yg||n===oh||n===qg)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Gg||n===Vg)return l===sn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Wg)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xg)return o.COMPRESSED_R11_EAC;if(n===Yg)return o.COMPRESSED_SIGNED_R11_EAC;if(n===oh)return o.COMPRESSED_RG11_EAC;if(n===qg)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$g||n===Kg||n===Zg||n===Jg||n===Qg||n===jg||n===e0||n===t0||n===n0||n===i0||n===r0||n===s0||n===a0||n===o0)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===$g)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kg)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zg)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jg)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qg)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jg)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===e0)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===t0)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===n0)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===i0)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===r0)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===s0)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===a0)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===o0)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===l0||n===u0||n===c0)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===l0)return l===sn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===u0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===c0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===f0||n===d0||n===lh||n===h0)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===f0)return o.COMPRESSED_RED_RGTC1_EXT;if(n===d0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===h0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yu?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const IN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UN=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ON{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new MM(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ys({vertexShader:IN,fragmentShader:UN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ur(new tl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FN extends sl{constructor(e,t){super();const n=this;let r=null,o=1,l=null,c="local-floor",d=1,h=null,p=null,_=null,v=null,g=null,b=null;const M=typeof XRWebGLBinding<"u",y=new ON,S={},T=t.getContextAttributes();let R=null,w=null;const P=[],C=[],E=new ot;let A=null,z=null;const U=new ps;U.viewport=new Gn;const H=new ps;H.viewport=new Gn;const B=[U,H],$=new qR;let k=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let J=P[I];return J===void 0&&(J=new Om,P[I]=J),J.getTargetRaySpace()},this.getControllerGrip=function(I){let J=P[I];return J===void 0&&(J=new Om,P[I]=J),J.getGripSpace()},this.getHand=function(I){let J=P[I];return J===void 0&&(J=new Om,P[I]=J),J.getHandSpace()};function W(I){const J=C.indexOf(I.inputSource);if(J===-1)return;const fe=P[J];fe!==void 0&&(fe.update(I.inputSource,I.frame,h||l),fe.dispatchEvent({type:I.type,data:I.inputSource}))}function G(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ne);for(let I=0;I<P.length;I++){const J=C[I];J!==null&&(C[I]=null,P[I].disconnect(J))}k=null,K=null,y.reset();for(const I in S)delete S[I];if(e.setRenderTarget(R),g=null,v=null,_=null,r=null,w=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),z!==null){const I=z.camera;I.fov=z.fov,I.zoom=z.zoom,I.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){o=I,n.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){c=I,n.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||l},this.setReferenceSpace=function(I){h=I},this.getBaseLayer=function(){return v!==null?v:g},this.getBinding=function(){return _===null&&M&&(_=new XRWebGLBinding(r,t)),_},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(I){if(r=I,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ne),T.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,xe=null,Se=null;T.depth&&(Se=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=T.stencil?$a:ao,xe=T.stencil?yu:Xs);const Ce={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:o};_=this.getBinding(),v=_.createProjectionLayer(Ce),r.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),w=new Ss(v.textureWidth,v.textureHeight,{format:_s,type:Cr,depthTexture:new el(v.textureWidth,v.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const fe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new Ss(g.framebufferWidth,g.framebufferHeight,{format:_s,type:Cr,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(d),h=null,l=await r.requestReferenceSpace(c),We.setContext(r),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ne(I){for(let J=0;J<I.removed.length;J++){const fe=I.removed[J],xe=C.indexOf(fe);xe>=0&&(C[xe]=null,P[xe].disconnect(fe))}for(let J=0;J<I.added.length;J++){const fe=I.added[J];let xe=C.indexOf(fe);if(xe===-1){for(let Ce=0;Ce<P.length;Ce++)if(Ce>=C.length){C.push(fe),xe=Ce;break}else if(C[Ce]===null){C[Ce]=fe,xe=Ce;break}if(xe===-1)break}const Se=P[xe];Se&&Se.connect(fe)}}function Z(I,J){J===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(J.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(r===null)return;let J=I.near,fe=I.far;y.texture!==null&&(y.depthNear>0&&(J=y.depthNear),y.depthFar>0&&(fe=y.depthFar)),$.near=H.near=U.near=J,$.far=H.far=U.far=fe,(k!==$.near||K!==$.far)&&(r.updateRenderState({depthNear:$.near,depthFar:$.far}),k=$.near,K=$.far),$.layers.mask=I.layers.mask|6,U.layers.mask=$.layers.mask&-5,H.layers.mask=$.layers.mask&-3;const xe=I.parent,Se=$.cameras;Z($,xe);for(let Ce=0;Ce<Se.length;Ce++)Z(Se[Ce],xe);$.projectionMatrix.copy(U.projectionMatrix),$.projectionMatrixInverse.copy(U.projectionMatrixInverse),z===null&&I.isPerspectiveCamera&&(z={camera:I,fov:I.fov,zoom:I.zoom}),F(I,$,xe)};function F(I,J,fe){fe===null?I.matrix.copy(J.matrixWorld):(I.matrix.copy(fe.matrixWorld),I.matrix.invert(),I.matrix.multiply(J.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(J.projectionMatrix),I.projectionMatrixInverse.copy(J.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=p0*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(v===null&&g===null))return d},this.setFoveation=function(I){d=I,v!==null&&(v.fixedFoveation=I),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=I)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh($)},this.getCameraTexture=function(I){return S[I]};let pe=null;function ze(I,J){if(p=J.getViewerPose(h||l),b=J,p!==null){const fe=p.views;g!==null&&(e.setRenderTargetFramebuffer(w,g.framebuffer),e.setRenderTarget(w));let xe=!1;fe.length!==$.cameras.length&&($.cameras.length=0,xe=!0);for(let ke=0;ke<fe.length;ke++){const Qe=fe[ke];let Ye=null;if(g!==null)Ye=g.getViewport(Qe);else{const Lt=_.getViewSubImage(v,Qe);Ye=Lt.viewport,ke===0&&(e.setRenderTargetTextures(w,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(w))}let rt=B[ke];rt===void 0&&(rt=new ps,rt.layers.enable(ke),rt.viewport=new Gn,B[ke]=rt),rt.matrix.fromArray(Qe.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Qe.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),ke===0&&($.matrix.copy(rt.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),xe===!0&&$.cameras.push(rt)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){_=n.getBinding();const ke=_.getDepthInformation(fe[0]);ke&&ke.isValid&&ke.texture&&y.init(ke,r.renderState)}if(Se&&Se.includes("camera-access")&&M){e.state.unbindTexture(),_=n.getBinding();for(let ke=0;ke<fe.length;ke++){const Qe=fe[ke].camera;if(Qe){let Ye=S[Qe];Ye||(Ye=new MM,S[Qe]=Ye);const rt=_.getCameraImage(Qe);Ye.sourceTexture=rt}}}}for(let fe=0;fe<P.length;fe++){const xe=C[fe],Se=P[fe];xe!==null&&Se!==void 0&&Se.update(xe,J,h||l)}pe&&pe(I,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),b=null}const We=new CM;We.setAnimationLoop(ze),this.setAnimationLoop=function(I){pe=I},this.dispose=function(){}}}const zN=new mn,kM=new mt;kM.set(-1,0,0,0,1,0,0,0,1);function kN(s,e){function t(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function n(y,S){S.color.getRGB(y.fogColor.value,AM(s)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function r(y,S,T,R,w){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?o(y,S):S.isMeshLambertMaterial?(o(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(o(y,S),_(y,S)):S.isMeshPhongMaterial?(o(y,S),p(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(o(y,S),v(y,S),S.isMeshPhysicalMaterial&&g(y,S,w)):S.isMeshMatcapMaterial?(o(y,S),b(y,S)):S.isMeshDepthMaterial?o(y,S):S.isMeshDistanceMaterial?(o(y,S),M(y,S)):S.isMeshNormalMaterial?o(y,S):S.isLineBasicMaterial?(l(y,S),S.isLineDashedMaterial&&c(y,S)):S.isPointsMaterial?d(y,S,T,R):S.isSpriteMaterial?h(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function o(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,t(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===or&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,t(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===or&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,t(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,t(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const T=e.get(S),R=T.envMap,w=T.envMapRotation;R&&(y.envMap.value=R,y.envMapRotation.value.setFromMatrix4(zN.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(kM),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,y.aoMapTransform))}function l(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform))}function c(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function d(y,S,T,R){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*T,y.scale.value=R*.5,S.map&&(y.map.value=S.map,t(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function p(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function _(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function v(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function g(y,S,T){y.ior.value=S.ior,S.diffuseRoughness>0&&(y.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===or&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=T.texture,y.transmissionSamplerSize.value.set(T.width,T.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,S){S.matcap&&(y.matcap.value=S.matcap)}function M(y,S){const T=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(T.matrixWorld),y.nearDistance.value=T.shadow.camera.near,y.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function BN(s,e,t,n){let r={},o={};function l(T,R){const w=R.program;n.uniformBlockBinding(T,w,r[T.id])}function c(T,R){let w=r[T.id];w===void 0&&(b(T),w=d(T),r[T.id]=w,T.addEventListener("dispose",y));const P=R.program;n.updateUBOMapping(T,P);const C=e.render.frame;o[T.id]!==C&&(h(T),o[T.id]=C)}function d(T){const R=s.createBuffer(),w=T.__size,P=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,w,P),s.bindBuffer(s.UNIFORM_BUFFER,null),R}function h(T){const R=r[T.id],w=T.uniforms,P=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let C=0,E=w.length;C<E;C++){const A=w[C];if(Array.isArray(A))for(let z=0,U=A.length;z<U;z++)p(A[z],C,z,P);else p(A,C,0,P)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(T,R,w,P){if(v(T,R,w,P)===!0){const C=T.__offset,E=T.value;if(Array.isArray(E)){let A=0;for(let z=0;z<E.length;z++){const U=E[z],H=M(U,!0);_(U,T.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else _(E,T.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,T.__data)}}function _(T,R,w){typeof T=="number"||typeof T=="boolean"?R[w]=T:T.isMatrix3?(R[w]=T.elements[0],R[w+1]=T.elements[1],R[w+2]=T.elements[2],R[w+3]=0,R[w+4]=T.elements[3],R[w+5]=T.elements[4],R[w+6]=T.elements[5],R[w+7]=0,R[w+8]=T.elements[6],R[w+9]=T.elements[7],R[w+10]=T.elements[8],R[w+11]=0):ArrayBuffer.isView(T)?R.set(T.subarray(0,R.length-w),w):T.toArray(R,w)}function v(T,R,w,P){const C=T.value,E=R+"_"+w;if(Array.isArray(C)){P[E]===void 0&&(P[E]=[]);const A=P[E];let z=!1;for(let U=0;U<C.length;U++)g(C[U],A,U)===!0&&(z=!0);return z}return g(C,P,E)}function g(T,R,w){if(R[w]===void 0)return typeof T=="number"||typeof T=="boolean"?R[w]=T:ArrayBuffer.isView(T)?R[w]=T.slice():R[w]=T.clone(),!0;{const P=R[w];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[w]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(P.equals(T)===!1)return P.copy(T),!0}}return!1}function b(T){const R=T.uniforms;let w=0;const P=16;for(let E=0,A=R.length;E<A;E++){const z=Array.isArray(R[E])?R[E]:[R[E]];for(let U=0,H=z.length;U<H;U++){const B=z[U],$=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(R[E])||Array.isArray(B.value);let K=w;for(let G=0,ne=$.length;G<ne;G++){const Z=$[G],F=M(Z,k),pe=w%P,ze=pe%F.boundary,We=pe+ze;w+=ze,We!==0&&P-We<F.storage&&(w+=P-We),G===0&&(K=w),w+=F.storage}const W=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new W((w-K)/Float32Array.BYTES_PER_ELEMENT),B.__offset=K}}const C=w%P;return C>0&&(w+=P-C),T.__size=w,T.__cache={},this}function M(T,R){const w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=16,w.storage=48):T.isMatrix4?(w.boundary=16,w.storage=64):T.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(w.boundary=16,w.storage=T.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",T),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function y(T){const R=T.target;R.removeEventListener("dispose",y),s.deleteBuffer(r[R.id]),delete r[R.id],delete o[R.id]}function S(){for(const T in r)s.deleteBuffer(r[T]);r={},o={}}return{bind:l,update:c,dispose:S}}const HN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Is=null;function GN(){return Is===null&&(Is=new SM(HN,16,16,Qo,ys),Is.name="DFG_LUT",Is.minFilter=zi,Is.magFilter=zi,Is.wrapS=pa,Is.wrapT=pa,Is.generateMipmaps=!1,Is.needsUpdate=!0),Is}class VN{constructor(e={}){const{canvas:t=VA(),context:n=null,depth:r=!0,stencil:o=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:g=Cr}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=l;const M=g,y=new Set([i_,n_,t_]),S=new Set([Cr,Xs,Vc,yu,Q0,j0]),T=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let P=null,C=null;const E=[],A=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let H=!1,B=null,$=null,k=null,K=null;this._outputColorSpace=Ki;let W=0,G=0,ne=null,Z=-1,F=null;const pe=new Gn,ze=new Gn;let We=null;const I=new qt(0);let J=0,fe=t.width,xe=t.height,Se=1,Ce=null,it=null;const ke=new Gn(0,0,fe,xe),Qe=new Gn(0,0,fe,xe);let Ye=!1;const rt=new fh,Lt=new a_;let xt=!1,ae=!1;const _t=new mn,gn=new Q,Ot=new Gn,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fn=!1;function yn(){return ne===null?Se:1}let q=n;function Ft(D,Y){return t.getContext(D,Y)}let vt,nt,Ae,Bt,je,st,O,N,j,ye,ge,we,De,ie,me,Te,V,de,ce,Le,Ee,Pe,Me;try{const D={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${K0}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",he,!1),q===null){const Y="webgl2";if(q=Ft(Y,D),q===null)throw Ft(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(D){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Jt("WebGLRenderer: "+D.message),D}function Ne(){vt=new YP(q),vt.init(),Ee=new DN(q,vt),nt=new UP(q,vt,e,Ee),Ae=new LN(q,vt),nt.reversedDepthBuffer&&v&&Ae.buffers.depth.setReversed(!0),$=q.createFramebuffer(),k=q.createFramebuffer(),K=q.createFramebuffer(),Bt=new KP(q),je=new _N,st=new NN(q,vt,Ae,je,nt,Ee,Bt),O=new XP(U),N=new JR(q),Pe=new DP(q,N),j=new qP(q,N,Bt,Pe),ye=new JP(q,j,N,Pe,Bt),de=new ZP(q,nt,st),me=new OP(je),ge=new gN(U,O,vt,nt,Pe,me),we=new kN(U,je),De=new xN,ie=new TN(vt),V=new NP(U,O,Ae,ye,b,d),Te=new PN(U,ye,nt),Me=new BN(q,Bt,nt,Ae),ce=new IP(q,vt,Bt),Le=new $P(q,vt,Bt),Bt.programs=ge.programs,U.capabilities=nt,U.extensions=vt,U.properties=je,U.renderLists=De,U.shadowMap=Te,U.state=Ae,U.info=Bt}M!==Cr&&(z=new jP(M,t.width,t.height,c,r,o));const ve=new FN(U,q);this.xr=ve,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const D=vt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=vt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(D){D!==void 0&&(Se=D,this.setSize(fe,xe,!1))},this.getSize=function(D){return D.set(fe,xe)},this.setSize=function(D,Y,se=!0){if(ve.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=D,xe=Y,t.width=Math.floor(D*Se),t.height=Math.floor(Y*Se),se===!0&&(t.style.width=D+"px",t.style.height=Y+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,D,Y)},this.getDrawingBufferSize=function(D){return D.set(fe*Se,xe*Se).floor()},this.setDrawingBufferSize=function(D,Y,se){fe=D,xe=Y,Se=se,t.width=Math.floor(D*se),t.height=Math.floor(Y*se),this.setViewport(0,0,D,Y)},this.setEffects=function(D){if(M===Cr){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let Y=0;Y<D.length;Y++)if(D[Y].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(pe)},this.getViewport=function(D){return D.copy(ke)},this.setViewport=function(D,Y,se,ee){D.isVector4?ke.set(D.x,D.y,D.z,D.w):ke.set(D,Y,se,ee),Ae.viewport(pe.copy(ke).multiplyScalar(yn()).round())},this.getScissor=function(D){return D.copy(Qe)},this.setScissor=function(D,Y,se,ee){D.isVector4?Qe.set(D.x,D.y,D.z,D.w):Qe.set(D,Y,se,ee),Ae.scissor(ze.copy(Qe).multiplyScalar(yn()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(D){Ae.setScissorTest(Ye=D)},this.setOpaqueSort=function(D){Ce=D},this.setTransparentSort=function(D){it=D},this.getClearColor=function(D){return D.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(D=!0,Y=!0,se=!0){let ee=0;if(D){let re=!1;if(ne!==null){const Ue=ne.texture.format;re=y.has(Ue)}if(re){const Ue=ne.texture.type,He=S.has(Ue),Fe=V.getClearColor(),Ge=V.getClearAlpha(),et=Fe.r,Ke=Fe.g,yt=Fe.b;He?(T[0]=et,T[1]=Ke,T[2]=yt,T[3]=Ge,q.clearBufferuiv(q.COLOR,0,T)):(R[0]=et,R[1]=Ke,R[2]=yt,R[3]=Ge,q.clearBufferiv(q.COLOR,0,R))}else ee|=q.COLOR_BUFFER_BIT}Y&&(ee|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&q.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),B=D},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),V.dispose(),De.dispose(),ie.dispose(),st.dispose(),je.dispose(),O.dispose(),ye.dispose(),j.dispose(),Pe.dispose(),Me.dispose(),ge.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",$t),ve.removeEventListener("sessionend",Ht),An.stop()};function _e(D){D.preventDefault(),VS("WebGLRenderer: Context Lost."),H=!0}function Oe(){VS("WebGLRenderer: Context Restored."),H=!1;const D=Bt.autoReset,Y=Te.enabled,se=Te.autoUpdate,ee=Te.needsUpdate,re=Te.type;Ne(),Bt.autoReset=D,Te.enabled=Y,Te.autoUpdate=se,Te.needsUpdate=ee,Te.type=re}function he(D){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ve(D){const Y=D.target;Y.removeEventListener("dispose",Ve),St(Y)}function St(D){ct(D),je.remove(D)}function ct(D){const Y=je.get(D).programs;Y!==void 0&&(Y.forEach(function(se){ge.releaseProgram(se)}),D.isShaderMaterial&&ge.releaseShaderCache(D))}this.renderBufferDirect=function(D,Y,se,ee,re,Ue){Y===null&&(Y=pt);const He=re.isMesh&&re.matrixWorld.determinantAffine()<0,Fe=ci(D,Y,se,ee,re);Ae.setMaterial(ee,He);let Ge=se.index,et=1;if(ee.wireframe===!0){if(Ge=j.getWireframeAttribute(se),Ge===void 0)return;et=2}const Ke=se.drawRange,yt=se.attributes.position;let Ze=Ke.start*et,Mt=(Ke.start+Ke.count)*et;Ue!==null&&(Ze=Math.max(Ze,Ue.start*et),Mt=Math.min(Mt,(Ue.start+Ue.count)*et)),Ge!==null?(Ze=Math.max(Ze,0),Mt=Math.min(Mt,Ge.count)):yt!=null&&(Ze=Math.max(Ze,0),Mt=Math.min(Mt,yt.count));const Cn=Mt-Ze;if(Cn<0||Cn===1/0)return;Pe.setup(re,ee,Fe,se,Ge);let ln,Qt=ce;if(Ge!==null&&(ln=N.get(Ge),Qt=Le,Qt.setIndex(ln)),re.isMesh)ee.wireframe===!0?(Ae.setLineWidth(ee.wireframeLinewidth*yn()),Qt.setMode(q.LINES)):Qt.setMode(q.TRIANGLES);else if(re.isLine){let $n=ee.linewidth;$n===void 0&&($n=1),Ae.setLineWidth($n*yn()),re.isLineSegments?Qt.setMode(q.LINES):re.isLineLoop?Qt.setMode(q.LINE_LOOP):Qt.setMode(q.LINE_STRIP)}else re.isPoints?Qt.setMode(q.POINTS):re.isSprite&&Qt.setMode(q.TRIANGLES);if(re.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const $n=re._multiDrawStarts,Je=re._multiDrawCounts,jt=re._multiDrawCount,at=Ge?N.get(Ge).bytesPerElement:1,Br=je.get(ee).currentProgram.getUniforms();for(let Bn=0;Bn<jt;Bn++)Br.setValue(q,"_gl_DrawID",Bn),Qt.render($n[Bn]/at,Je[Bn])}else if(re.isInstancedMesh)Qt.renderInstances(Ze,Cn,re.count);else if(se.isInstancedBufferGeometry){const $n=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Je=Math.min(se.instanceCount,$n);Qt.renderInstances(Ze,Cn,Je)}else Qt.render(Ze,Cn)};function Xt(D,Y,se,ee){B!==null&&D.isNodeMaterial&&B.setObject(ee,D),xt===!0&&me.setState(D,se,!1),D.transparent===!0&&D.side===da&&D.forceSinglePass===!1?(D.side=or,D.needsUpdate=!0,kn(D,Y,ee),D.side=Jo,D.needsUpdate=!0,kn(D,Y,ee),D.side=da):kn(D,Y,ee)}this.compile=function(D,Y,se=null){se===null&&(se=D),B!==null&&B.renderStart(D,Y,se),C=ie.get(se),C.init(Y),A.push(C),se.traverseVisible(function(re){re.isLight&&re.layers.test(Y.layers)&&(C.pushLight(re),re.castShadow&&C.pushShadow(re))}),D!==se&&D.traverseVisible(function(re){re.isLight&&re.layers.test(Y.layers)&&(C.pushLight(re),re.castShadow&&C.pushShadow(re))}),C.setupLights(),B!==null&&B.updateLights(C.state.lightsArray),ae=this.localClippingEnabled,xt=me.init(this.clippingPlanes,ae),xt===!0&&me.setGlobalState(this.clippingPlanes,Y),B!==null&&Te.render(C.state.shadowsArray,se,Y);const ee=new Set;return D.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Ue=re.material;if(Ue)if(Array.isArray(Ue))for(let He=0;He<Ue.length;He++){const Fe=Ue[He];Xt(Fe,se,Y,re),ee.add(Fe)}else Xt(Ue,se,Y,re),ee.add(Ue)}),C=A.pop(),B!==null&&B.renderEnd(),ee},this.compileAsync=function(D,Y,se=null){const ee=this.compile(D,Y,se);return new Promise(re=>{function Ue(){if(ee.forEach(function(He){const Ge=je.get(He).currentProgram;(Ge===void 0||Ge.isReady())&&ee.delete(He)}),ee.size===0){re(D);return}setTimeout(Ue,10)}vt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let bn=null;function dn(D){bn&&bn(D)}function $t(){An.stop()}function Ht(){An.start()}const An=new CM;An.setAnimationLoop(dn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(D){bn=D,ve.setAnimationLoop(D),D===null?An.stop():An.start()},ve.addEventListener("sessionstart",$t),ve.addEventListener("sessionend",Ht),this.render=function(D,Y){if(Y!==void 0&&Y.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;B!==null&&B.renderStart(D,Y);const se=ve.enabled===!0&&ve.isPresenting===!0,ee=z!==null&&(ne===null||se)&&z.begin(U,ne);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(Y),Y=ve.getCamera()),D.isScene===!0&&D.onBeforeRender(U,D,Y,ne),C=ie.get(D,A.length),C.init(Y),C.state.textureUnits=st.getTextureUnits(),A.push(C),_t.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Lt.setFromArrayCamera(Y):rt.setFromProjectionMatrix(_t,vs,Y.reversedDepth),ae=this.localClippingEnabled,xt=me.init(this.clippingPlanes,ae),P=De.get(D,E.length),P.init(),E.push(P),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){const He=U.xr.getDepthSensingMesh();He!==null&&Gt(He,Y,-1/0,U.sortObjects)}Gt(D,Y,0,U.sortObjects),P.finish(),B!==null&&B.updateLights(C.state.lightsArray),U.sortObjects===!0&&P.sort(Ce,it),fn=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,fn&&V.addToRenderList(P,D),this.info.autoReset===!0&&this.info.reset(),xt===!0&&me.beginShadows();const re=C.state.shadowsArray;if(Te.render(re,D,Y),xt===!0&&me.endShadows(),(ee&&z.hasRenderPass())===!1){const He=P.opaque,Fe=P.transmissive;if(C.setupLights(),Y.isArrayCamera){const Ge=Y.cameras;if(Fe.length>0)for(let et=0,Ke=Ge.length;et<Ke;et++){const yt=Ge[et];ui(He,Fe,D,yt)}fn&&V.render(D);for(let et=0,Ke=Ge.length;et<Ke;et++){const yt=Ge[et];ii(P,D,yt,yt.viewport)}}else Fe.length>0&&ui(He,Fe,D,Y),fn&&V.render(D),ii(P,D,Y)}ne!==null&&G===0&&(st.updateMultisampleRenderTarget(ne),st.updateRenderTargetMipmap(ne)),ee&&z.end(U),D.isScene===!0&&D.onAfterRender(U,D,Y),Pe.resetDefaultState(),Z=-1,F=null,A.pop(),A.length>0?(C=A[A.length-1],st.setTextureUnits(C.state.textureUnits),xt===!0&&me.setGlobalState(U.clippingPlanes,C.state.camera)):C=null,E.pop(),E.length>0?P=E[E.length-1]:P=null,B!==null&&B.renderEnd()};function Gt(D,Y,se,ee){if(D.visible===!1)return;if(D.layers.test(Y.layers)){if(D.isGroup)se=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Y);else if(D.isLight)C.pushLight(D),D.castShadow&&C.pushShadow(D);else if(D.isSprite){const He=Y.isArrayCamera?Lt:rt;if(!D.frustumCulled||D.intersectsFrustum(He)){ee&&Ot.setFromMatrixPosition(D.matrixWorld).applyMatrix4(_t);const Fe=ye.update(D),Ge=D.material;Ge.visible&&P.push(D,Fe,Ge,se,Ot.z,null,Y)}}else if(D.isMesh||D.isLine||D.isPoints){const He=Y.isArrayCamera?Lt:rt;if(!D.frustumCulled||D.intersectsFrustum(He)){const Fe=ye.update(D),Ge=D.material;if(ee&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ot.copy(D.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ot.copy(Fe.boundingSphere.center)),Ot.applyMatrix4(D.matrixWorld).applyMatrix4(_t)),Array.isArray(Ge)){const et=Fe.groups;for(let Ke=0,yt=et.length;Ke<yt;Ke++){const Ze=et[Ke],Mt=Ge[Ze.materialIndex];Mt&&Mt.visible&&P.push(D,Fe,Mt,se,Ot.z,Ze,Y)}}else Ge.visible&&P.push(D,Fe,Ge,se,Ot.z,null,Y)}}}const Ue=D.children;for(let He=0,Fe=Ue.length;He<Fe;He++)Gt(Ue[He],Y,se,ee)}function ii(D,Y,se,ee){const{opaque:re,transmissive:Ue,transparent:He}=D;C.setupLightsView(se),xt===!0&&me.setGlobalState(U.clippingPlanes,se),ee&&Ae.viewport(pe.copy(ee)),re.length>0&&_n(re,Y,se),Ue.length>0&&_n(Ue,Y,se),He.length>0&&_n(He,Y,se),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function ui(D,Y,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[ee.id]===void 0){const Ze=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[ee.id]=new Ss(1,1,{generateMipmaps:!0,type:Ze?ys:Cr,minFilter:qa,samples:Math.max(4,nt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:kt.workingColorSpace})}const Ue=C.state.transmissionRenderTarget[ee.id],He=ee.viewport||pe;Ue.setSize(He.z*U.transmissionResolutionScale,He.w*U.transmissionResolutionScale);const Fe=U.getRenderTarget(),Ge=U.getActiveCubeFace(),et=U.getActiveMipmapLevel();U.setRenderTarget(Ue),U.getClearColor(I),J=U.getClearAlpha(),J<1&&U.setClearColor(16777215,.5),U.clear(),fn&&V.render(se);const Ke=U.toneMapping;U.toneMapping=Vs;const yt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),C.setupLightsView(ee),xt===!0&&me.setGlobalState(U.clippingPlanes,ee),_n(D,se,ee),st.updateMultisampleRenderTarget(Ue),st.updateRenderTargetMipmap(Ue),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Mt=0,Cn=Y.length;Mt<Cn;Mt++){const ln=Y[Mt],{object:Qt,geometry:$n,material:Je,group:jt}=ln;if(Je.side===da&&Qt.layers.test(ee.layers)){const at=Je.side;Je.side=or,Je.needsUpdate=!0,Mn(Qt,se,ee,$n,Je,jt),Je.side=at,Je.needsUpdate=!0,Ze=!0}}Ze===!0&&(st.updateMultisampleRenderTarget(Ue),st.updateRenderTargetMipmap(Ue))}U.setRenderTarget(Fe,Ge,et),U.setClearColor(I,J),yt!==void 0&&(ee.viewport=yt),U.toneMapping=Ke}function _n(D,Y,se){const ee=Y.isScene===!0?Y.overrideMaterial:null;for(let re=0,Ue=D.length;re<Ue;re++){const He=D[re],{object:Fe,geometry:Ge,group:et}=He;let Ke=He.material;Ke.allowOverride===!0&&ee!==null&&(Ke=ee),Fe.layers.test(se.layers)&&Mn(Fe,Y,se,Ge,Ke,et)}}function Mn(D,Y,se,ee,re,Ue){B!==null&&re.isNodeMaterial&&B.setObject(D,re),D.onBeforeRender(U,Y,se,ee,re,Ue),D.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),re.onBeforeRender(U,Y,se,ee,D,Ue),re.transparent===!0&&re.side===da&&re.forceSinglePass===!1?(re.side=or,re.needsUpdate=!0,U.renderBufferDirect(se,Y,ee,re,D,Ue),re.side=Jo,re.needsUpdate=!0,U.renderBufferDirect(se,Y,ee,re,D,Ue),re.side=da):U.renderBufferDirect(se,Y,ee,re,D,Ue),D.onAfterRender(U,Y,se,ee,re,Ue)}function an(D){let Y=0;for(const se of D)se.texture!==null&&Y++;return Y}function kn(D,Y,se){Y.isScene!==!0&&(Y=pt);const ee=je.get(D),re=C.state.lights,Ue=C.state.shadowsArray,He=re.state.version,Fe=ge.getParameters(D,re.state,Ue,Y,se,C.state.lightProbeGridArray),Ge=ge.getProgramCacheKey(Fe);let et=ee.programs;ee.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?Y.environment:null,ee.fog=Y.fog;const Ke=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;ee.envMap=O.get(D.envMap||ee.environment,Ke),ee.envMapRotation=ee.environment!==null&&D.envMap===null?Y.environmentRotation:D.envMapRotation,et===void 0&&(D.addEventListener("dispose",Ve),et=new Map,ee.programs=et,ee.programVariants=new Map);let yt=et.get(Ge);if(yt!==void 0){if(ee.currentProgram===yt&&ee.lightsStateVersion===He)return on(D,Fe),yt}else Fe.uniforms=ge.getUniforms(D),B!==null&&D.isNodeMaterial&&B.build(D,se,Fe),D.onBeforeCompile(Fe,U),yt=ge.acquireProgram(Fe,Ge),et.set(Ge,yt),ee.uniforms=Fe.uniforms;const Ze=ee.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ze.clippingPlanes=me.uniform),on(D,Fe),ee.needsLights=ho(D),ee.lightsStateVersion=He,ee.needsLights&&(Ze.ambientLightColor.value=re.state.ambient,Ze.lightProbe.value=re.state.probe,Ze.sunLights.value=re.state.sun,Ze.sunLightShadows.value=re.state.sunShadow,Ze.directionalLights.value=re.state.directional,Ze.directionalLightShadows.value=re.state.directionalShadow,Ze.spotLights.value=re.state.spot,Ze.spotLightShadows.value=re.state.spotShadow,Ze.rectAreaLights.value=re.state.rectArea,Ze.ltc_1.value=re.state.rectAreaLTC1,Ze.ltc_2.value=re.state.rectAreaLTC2,Ze.pointLights.value=re.state.point,Ze.pointLightShadows.value=re.state.pointShadow,Ze.hemisphereLights.value=re.state.hemi,Ze.sunShadowMatrix.value=re.state.sunShadowMatrix,Ze.sunShadowCascade.value=re.state.sunShadowCascade,Ze.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ze.spotLightMatrix.value=re.state.spotLightMatrix,Ze.spotLightMap.value=re.state.spotLightMap,Ze.pointShadowMatrix.value=re.state.pointShadowMatrix),ee.numLightProbeGrids=an(C.state.lightProbeGridArray),ee.currentProgram=yt,ee.uniformsList=null,yt}function kr(D,Y,se,ee,re){const Ue=je.get(D),He=Ue.currentProgram.id+","+ee+","+re;let Fe=Ue.programVariants.get(He);return Fe===void 0?(Fe=kn(D,Y,se),Ue.programVariants.set(He,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=ee,Ue.toneMapping=re),Fe}function Rn(D){if(D.uniformsList===null){const Y=D.currentProgram.getUniforms();D.uniformsList=Zd.seqWithValue(Y.seq,D.uniforms)}return D.uniformsList}function on(D,Y){const se=je.get(D);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function ci(D,Y,se,ee,re){Y.isScene!==!0&&(Y=pt),st.resetTextureUnits();const Ue=Y.fog,He=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?Y.environment:null,Fe=ne===null?U.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:kt.workingColorSpace,Ge=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,et=O.get(ee.envMap||He,Ge),Ke=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,yt=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ze=!!se.morphAttributes.position,Mt=!!se.morphAttributes.normal,Cn=!!se.morphAttributes.color;let ln=Vs;ee.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ln=U.toneMapping);const Qt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,$n=Qt!==void 0?Qt.length:0,Je=je.get(ee),jt=C.state.lights;if(xt===!0&&(ae===!0||D!==F)){const vn=D===F&&ee.id===Z;me.setState(ee,D,vn)}let at=!1,Br=!1;ee.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==jt.state.version||re.isBatchedMesh&&Je.batching===!1||!re.isBatchedMesh&&Je.batching===!0||re.isBatchedMesh&&Je.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Je.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Je.instancing===!1||!re.isInstancedMesh&&Je.instancing===!0||re.isSkinnedMesh&&Je.skinning===!1||!re.isSkinnedMesh&&Je.skinning===!0||re.isInstancedMesh&&Je.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Je.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Je.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Je.instancingMorph===!1&&re.morphTexture!==null||Je.envMap!==et||ee.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==me.numPlanes||Je.numIntersection!==me.numIntersection)||Je.vertexAlphas!==Ke||Je.vertexTangents!==yt||Je.morphTargets!==Ze||Je.morphNormals!==Mt||Je.morphColors!==Cn||Je.morphTargetsCount!==$n||Je.numLightProbeGrids!==an(C.state.lightProbeGridArray)?at=!0:(Je.outputColorSpace!==Fe||Je.toneMapping!==ln)&&(Br=!0):(at=!0,Je.__version=ee.version);let Bn=Je.currentProgram;(at===!0||Br===!0)&&(Bn=Br===!0?kr(ee,Y,re,Fe,ln):kn(ee,Y,re),B&&ee.isNodeMaterial&&B.onUpdateProgram(ee,Bn,Je));let $s=!1,Hr=!1,xi=!1;const Ct=Bn.getUniforms(),Wn=Je.uniforms;if(Ae.useProgram(Bn.program)&&($s=!0,Hr=!0,xi=!0),ee.id!==Z&&(Z=ee.id,Hr=!0),$s||F!==D){Ae.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ct.setValue(q,"projectionMatrix",D.projectionMatrix),Ct.setValue(q,"viewMatrix",D.matrixWorldInverse);const Xn=Ct.map.cameraPosition;Xn!==void 0&&Xn.setValue(q,gn.setFromMatrixPosition(D.matrixWorld)),nt.logarithmicDepthBuffer&&Ct.setValue(q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ct.setValue(q,"isOrthographic",D.isOrthographicCamera===!0),F!==D&&(F=D,Hr=!0,xi=!0)}if(Je.needsLights&&(jt.state.sunShadowMap.length>0&&Ct.setValue(q,"sunShadowMap",jt.state.sunShadowMap,st),jt.state.directionalShadowMap.length>0&&Ct.setValue(q,"directionalShadowMap",jt.state.directionalShadowMap,st),jt.state.spotShadowMap.length>0&&Ct.setValue(q,"spotShadowMap",jt.state.spotShadowMap,st),jt.state.pointShadowMap.length>0&&Ct.setValue(q,"pointShadowMap",jt.state.pointShadowMap,st)),re.isSkinnedMesh){Ct.setOptional(q,re,"bindMatrix"),Ct.setOptional(q,re,"bindMatrixInverse");const vn=re.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Ct.setValue(q,"boneTexture",vn.boneTexture,st))}re.isBatchedMesh&&(Ct.setOptional(q,re,"batchingTexture"),Ct.setValue(q,"batchingTexture",re._matricesTexture,st),Ct.setOptional(q,re,"batchingIdTexture"),Ct.setValue(q,"batchingIdTexture",re._indirectTexture,st),Ct.setOptional(q,re,"batchingColorTexture"),re._colorsTexture!==null&&Ct.setValue(q,"batchingColorTexture",re._colorsTexture,st));const Hi=se.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&de.update(re,se,Bn),(Hr||Je.receiveShadow!==re.receiveShadow)&&(Je.receiveShadow=re.receiveShadow,Ct.setValue(q,"receiveShadow",re.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&Y.environment!==null&&(Wn.envMapIntensity.value=Y.environmentIntensity),Wn.dfgLUT!==void 0&&(Wn.dfgLUT.value=GN()),Hr){if(Ct.setValue(q,"toneMappingExposure",U.toneMappingExposure),Je.needsLights&&ba(Wn,xi),Ue&&ee.fog===!0&&we.refreshFogUniforms(Wn,Ue),we.refreshMaterialUniforms(Wn,ee,Se,xe,C.state.transmissionRenderTarget[D.id]),Je.needsLights&&Je.numLightProbeGrids>0){const vn=w;let Xn=0;for(const Gr of C.state.lightProbeGridArray)Gr.texture!==null&&(vn.textures[Xn]=Gr.texture,vn.min[Xn]=Gr.boundingBox.min,vn.max[Xn]=Gr.boundingBox.max,vn.resolution[Xn]=Gr.resolution,Xn++);for(const Gr in vn)vn[Gr].length=Xn;Wn.probesSH.value=vn.textures,Wn.probesMin.value=vn.min,Wn.probesMax.value=vn.max,Wn.probesResolution.value=vn.resolution}Zd.upload(q,Rn(Je),Wn,st)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Zd.upload(q,Rn(Je),Wn,st),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ct.setValue(q,"center",re.center),Ct.setValue(q,"modelViewMatrix",re.modelViewMatrix),Ct.setValue(q,"normalMatrix",re.normalMatrix),Ct.setValue(q,"modelMatrix",re.matrixWorld),ee.uniformsGroups!==void 0){const vn=ee.uniformsGroups;for(let Xn=0,Gr=vn.length;Xn<Gr;Xn++){const Lu=vn[Xn];Me.update(Lu,Bn),Me.bind(Lu,Bn)}}return Bn}function ba(D,Y){D.ambientLightColor.needsUpdate=Y,D.lightProbe.needsUpdate=Y,D.sunLights.needsUpdate=Y,D.sunLightShadows.needsUpdate=Y,D.directionalLights.needsUpdate=Y,D.directionalLightShadows.needsUpdate=Y,D.pointLights.needsUpdate=Y,D.pointLightShadows.needsUpdate=Y,D.spotLights.needsUpdate=Y,D.spotLightShadows.needsUpdate=Y,D.rectAreaLights.needsUpdate=Y,D.hemisphereLights.needsUpdate=Y}function ho(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(D,Y,se){const ee=je.get(D);ee.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),je.get(D.texture).__webglTexture=Y,je.get(D.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Y){const se=je.get(D);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(D,Y=0,se=0){ne=D,W=Y,G=se;let ee=null,re=!1,Ue=!1;if(D){const Fe=je.get(D);if(Fe.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(q.FRAMEBUFFER,Fe.__webglFramebuffer),pe.copy(D.viewport),ze.copy(D.scissor),We=D.scissorTest,Ae.viewport(pe),Ae.scissor(ze),Ae.setScissorTest(We),Z=-1;return}else if(Fe.__webglFramebuffer===void 0)st.setupRenderTarget(D);else if(Fe.__hasExternalTextures)st.rebindTextures(D,je.get(D.texture).__webglTexture,je.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Ke=D.depthTexture;if(Fe.__boundDepthTexture!==Ke){if(Ke!==null&&je.has(Ke)&&(D.width!==Ke.image.width||D.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(D)}}const Ge=D.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ue=!0);const et=je.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(et[Y])?ee=et[Y][se]:ee=et[Y],re=!0):D.samples>0&&st.useMultisampledRTT(D)===!1?ee=je.get(D).__webglMultisampledFramebuffer:Array.isArray(et)?ee=et[se]:ee=et,pe.copy(D.viewport),ze.copy(D.scissor),We=D.scissorTest}else pe.copy(ke).multiplyScalar(Se).floor(),ze.copy(Qe).multiplyScalar(Se).floor(),We=Ye;if(se!==0&&(ee=$),Ae.bindFramebuffer(q.FRAMEBUFFER,ee)&&Ae.drawBuffers(D,ee),Ae.viewport(pe),Ae.scissor(ze),Ae.setScissorTest(We),re){const Fe=je.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Fe.__webglTexture,se)}else if(Ue){const Fe=Y;for(let Ge=0;Ge<D.textures.length;Ge++){const et=je.get(D.textures[Ge]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ge,et.__webglTexture,se,Fe)}}else if(D!==null&&se!==0){const Fe=je.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Fe.__webglTexture,se)}Z=-1};function ss(D){const Y=je.get(D);return(Y.__readFormat!==D.format||Y.__readType!==D.type)&&(Y.__readFormat=D.format,Y.__readType=D.type,Y.__formatReadable=nt.textureFormatReadable(D.format),Y.__typeReadable=nt.textureTypeReadable(D.type)),Y}this.readRenderTargetPixels=function(D,Y,se,ee,re,Ue,He,Fe=0){if(!(D&&D.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=je.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&He!==void 0&&(Ge=Ge[He],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Ae.bindFramebuffer(q.FRAMEBUFFER,Ge);try{const et=D.textures[Fe],Ke=et.format,yt=et.type;D.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Fe);const Ze=ss(et);if(Ze.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=D.width-ee&&se>=0&&se<=D.height-re&&q.readPixels(Y,se,ee,re,Ee.convert(Ke),Ee.convert(yt),Ue)}finally{const et=ne!==null?je.get(ne).__webglFramebuffer:null;Ae.bindFramebuffer(q.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(D,Y,se,ee,re,Ue,He,Fe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=je.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&He!==void 0&&(Ge=Ge[He],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(Y>=0&&Y<=D.width-ee&&se>=0&&se<=D.height-re){Ae.bindFramebuffer(q.FRAMEBUFFER,Ge);const et=D.textures[Fe],Ke=et.format,yt=et.type;D.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Fe);const Ze=ss(et);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Mt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Mt),q.bufferData(q.PIXEL_PACK_BUFFER,Ue.byteLength,q.STREAM_READ),q.readPixels(Y,se,ee,re,Ee.convert(Ke),Ee.convert(yt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const Cn=ne!==null?je.get(ne).__webglFramebuffer:null;Ae.bindFramebuffer(q.FRAMEBUFFER,Cn);const ln=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await WA(q,ln,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Mt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ue),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Mt),q.deleteSync(ln),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Y=null,se=0){const ee=Math.pow(2,-se),re=Math.floor(D.image.width*ee),Ue=Math.floor(D.image.height*ee),He=Y!==null?Y.x:0,Fe=Y!==null?Y.y:0;st.setTexture2D(D,0),q.copyTexSubImage2D(q.TEXTURE_2D,se,0,0,He,Fe,re,Ue),Ae.unbindTexture()},this.copyTextureToTexture=function(D,Y,se=null,ee=null,re=0,Ue=0){let He,Fe,Ge,et,Ke,yt,Ze,Mt,Cn;const ln=D.isCompressedTexture?D.mipmaps[Ue]:D.image;if(se!==null)He=se.max.x-se.min.x,Fe=se.max.y-se.min.y,Ge=se.isBox3?se.max.z-se.min.z:1,et=se.min.x,Ke=se.min.y,yt=se.isBox3?se.min.z:0;else{const Ct=Math.pow(2,-re);He=Math.floor(ln.width*Ct),Fe=Math.floor(ln.height*Ct),D.isDataArrayTexture?Ge=ln.depth:D.isData3DTexture?Ge=Math.floor(ln.depth*Ct):Ge=1,et=0,Ke=0,yt=0}ee!==null?(Ze=ee.x,Mt=ee.y,Cn=ee.z):(Ze=0,Mt=0,Cn=0);const Qt=Ee.convert(Y.format),$n=Ee.convert(Y.type);let Je;Y.isData3DTexture?(st.setTexture3D(Y,0),Je=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(st.setTexture2DArray(Y,0),Je=q.TEXTURE_2D_ARRAY):(st.setTexture2D(Y,0),Je=q.TEXTURE_2D),Ae.activeTexture(q.TEXTURE0),Ae.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ae.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ae.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);const jt=Ae.getParameter(q.UNPACK_ROW_LENGTH),at=Ae.getParameter(q.UNPACK_IMAGE_HEIGHT),Br=Ae.getParameter(q.UNPACK_SKIP_PIXELS),Bn=Ae.getParameter(q.UNPACK_SKIP_ROWS),$s=Ae.getParameter(q.UNPACK_SKIP_IMAGES);Ae.pixelStorei(q.UNPACK_ROW_LENGTH,ln.width),Ae.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ln.height),Ae.pixelStorei(q.UNPACK_SKIP_PIXELS,et),Ae.pixelStorei(q.UNPACK_SKIP_ROWS,Ke),Ae.pixelStorei(q.UNPACK_SKIP_IMAGES,yt);const Hr=D.isDataArrayTexture||D.isData3DTexture,xi=Y.isDataArrayTexture||Y.isData3DTexture;if(D.isDepthTexture){const Ct=je.get(D),Wn=je.get(Y),Hi=je.get(Ct.__renderTarget),vn=je.get(Wn.__renderTarget);Ae.bindFramebuffer(q.READ_FRAMEBUFFER,Hi.__webglFramebuffer),Ae.bindFramebuffer(q.DRAW_FRAMEBUFFER,vn.__webglFramebuffer);for(let Xn=0;Xn<Ge;Xn++)Hr&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,je.get(D).__webglTexture,re,yt+Xn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,je.get(Y).__webglTexture,Ue,Cn+Xn)),q.blitFramebuffer(et,Ke,et+He,Ke+Fe,Ze,Mt,Ze+He,Mt+Fe,q.DEPTH_BUFFER_BIT,q.NEAREST);Ae.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(re!==0||D.isRenderTargetTexture||je.has(D)){const Ct=je.get(D),Wn=je.get(Y);Ae.bindFramebuffer(q.READ_FRAMEBUFFER,k),Ae.bindFramebuffer(q.DRAW_FRAMEBUFFER,K);for(let Hi=0;Hi<Ge;Hi++)Hr?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ct.__webglTexture,re,yt+Hi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ct.__webglTexture,re),xi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Wn.__webglTexture,Ue,Cn+Hi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Wn.__webglTexture,Ue),re!==0?q.blitFramebuffer(et,Ke,et+He,Ke+Fe,Ze,Mt,Ze+He,Mt+Fe,q.COLOR_BUFFER_BIT,q.NEAREST):xi?q.copyTexSubImage3D(Je,Ue,Ze,Mt,Cn+Hi,et,Ke,He,Fe):q.copyTexSubImage2D(Je,Ue,Ze,Mt,et,Ke,He,Fe);Ae.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else xi?D.isDataTexture||D.isData3DTexture?q.texSubImage3D(Je,Ue,Ze,Mt,Cn,He,Fe,Ge,Qt,$n,ln.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(Je,Ue,Ze,Mt,Cn,He,Fe,Ge,Qt,ln.data):q.texSubImage3D(Je,Ue,Ze,Mt,Cn,He,Fe,Ge,Qt,$n,ln):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ue,Ze,Mt,He,Fe,Qt,$n,ln.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ue,Ze,Mt,ln.width,ln.height,Qt,ln.data):q.texSubImage2D(q.TEXTURE_2D,Ue,Ze,Mt,He,Fe,Qt,$n,ln);Ae.pixelStorei(q.UNPACK_ROW_LENGTH,jt),Ae.pixelStorei(q.UNPACK_IMAGE_HEIGHT,at),Ae.pixelStorei(q.UNPACK_SKIP_PIXELS,Br),Ae.pixelStorei(q.UNPACK_SKIP_ROWS,Bn),Ae.pixelStorei(q.UNPACK_SKIP_IMAGES,$s),Ue===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&q.generateMipmap(Je),Ae.unbindTexture()},this.initRenderTarget=function(D){je.get(D).__webglFramebuffer===void 0&&st.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?st.setTextureCube(D,0):D.isData3DTexture?st.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?st.setTexture2DArray(D,0):st.setTexture2D(D,0),Ae.unbindTexture()},this.resetState=function(){W=0,G=0,ne=null,Ae.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}}var ig={exports:{}},rg={},sg={exports:{}},ag={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ky;function WN(){if(ky)return ag;ky=1;var s=$0();function e(_,v){return _===v&&(_!==0||1/_===1/v)||_!==_&&v!==v}var t=typeof Object.is=="function"?Object.is:e,n=s.useState,r=s.useEffect,o=s.useLayoutEffect,l=s.useDebugValue;function c(_,v){var g=v(),b=n({inst:{value:g,getSnapshot:v}}),M=b[0].inst,y=b[1];return o(function(){M.value=g,M.getSnapshot=v,d(M)&&y({inst:M})},[_,g,v]),r(function(){return d(M)&&y({inst:M}),_(function(){d(M)&&y({inst:M})})},[_]),l(g),g}function d(_){var v=_.getSnapshot;_=_.value;try{var g=v();return!t(_,g)}catch{return!0}}function h(_,v){return v()}var p=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:c;return ag.useSyncExternalStore=s.useSyncExternalStore!==void 0?s.useSyncExternalStore:p,ag}var By;function XN(){return By||(By=1,sg.exports=WN()),sg.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hy;function YN(){if(Hy)return rg;Hy=1;var s=$0(),e=XN();function t(h,p){return h===p&&(h!==0||1/h===1/p)||h!==h&&p!==p}var n=typeof Object.is=="function"?Object.is:t,r=e.useSyncExternalStore,o=s.useRef,l=s.useEffect,c=s.useMemo,d=s.useDebugValue;return rg.useSyncExternalStoreWithSelector=function(h,p,_,v,g){var b=o(null);if(b.current===null){var M={hasValue:!1,value:null};b.current=M}else M=b.current;b=c(function(){function S(C){if(!T){if(T=!0,R=C,C=v(C),g!==void 0&&M.hasValue){var E=M.value;if(g(E,C))return w=E}return w=C}if(E=w,n(R,C))return E;var A=v(C);return g!==void 0&&g(E,A)?(R=C,E):(R=C,w=A)}var T=!1,R,w,P=_===void 0?null:_;return[function(){return S(p())},P===null?void 0:function(){return S(P())}]},[p,_,v,g]);var y=r(h,b[0],b[1]);return l(function(){M.hasValue=!0,M.value=y},[y]),d(y),y},rg}var Gy;function qN(){return Gy||(Gy=1,ig.exports=YN()),ig.exports}var $N=qN();const KN=q0($N),Vy=s=>{let e;const t=new Set,n=(h,p)=>{const _=typeof h=="function"?h(e):h;if(!Object.is(_,e)){const v=e;e=p??(typeof _!="object"||_===null)?_:Object.assign({},e,_),t.forEach(g=>g(e,v))}},r=()=>e,c={setState:n,getState:r,getInitialState:()=>d,subscribe:h=>(t.add(h),()=>t.delete(h))},d=e=s(n,r,c);return c},ZN=(s=>s?Vy(s):Vy),{useSyncExternalStoreWithSelector:JN}=KN,QN=s=>s;function jN(s,e=QN,t){const n=JN(s.subscribe,s.getState,s.getInitialState,e,t);return $b.useDebugValue(n),n}const Wy=(s,e)=>{const t=ZN(s),n=(r,o=e)=>jN(t,r,o);return Object.assign(n,t),n},eD=((s,e)=>s?Wy(s,e):Wy);var og={exports:{}},lg={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xy;function tD(){return Xy||(Xy=1,(function(s){function e(W,G){var ne=W.length;W.push(G);e:for(;0<ne;){var Z=ne-1>>>1,F=W[Z];if(0<r(F,G))W[Z]=G,W[ne]=F,ne=Z;else break e}}function t(W){return W.length===0?null:W[0]}function n(W){if(W.length===0)return null;var G=W[0],ne=W.pop();if(ne!==G){W[0]=ne;e:for(var Z=0,F=W.length,pe=F>>>1;Z<pe;){var ze=2*(Z+1)-1,We=W[ze],I=ze+1,J=W[I];if(0>r(We,ne))I<F&&0>r(J,We)?(W[Z]=J,W[I]=ne,Z=I):(W[Z]=We,W[ze]=ne,Z=ze);else if(I<F&&0>r(J,ne))W[Z]=J,W[I]=ne,Z=I;else break e}}return G}function r(W,G){var ne=W.sortIndex-G.sortIndex;return ne!==0?ne:W.id-G.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var o=performance;s.unstable_now=function(){return o.now()}}else{var l=Date,c=l.now();s.unstable_now=function(){return l.now()-c}}var d=[],h=[],p=1,_=null,v=3,g=!1,b=!1,M=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,T=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function w(W){for(var G=t(h);G!==null;){if(G.callback===null)n(h);else if(G.startTime<=W)n(h),G.sortIndex=G.expirationTime,e(d,G);else break;G=t(h)}}function P(W){if(M=!1,w(W),!b)if(t(d)!==null)b=!0,C||(C=!0,B());else{var G=t(h);G!==null&&K(P,G.startTime-W)}}var C=!1,E=-1,A=5,z=-1;function U(){return y?!0:!(s.unstable_now()-z<A)}function H(){if(y=!1,C){var W=s.unstable_now();z=W;var G=!0;try{e:{b=!1,M&&(M=!1,T(E),E=-1),g=!0;var ne=v;try{t:{for(w(W),_=t(d);_!==null&&!(_.expirationTime>W&&U());){var Z=_.callback;if(typeof Z=="function"){_.callback=null,v=_.priorityLevel;var F=Z(_.expirationTime<=W);if(W=s.unstable_now(),typeof F=="function"){_.callback=F,w(W),G=!0;break t}_===t(d)&&n(d),w(W)}else n(d);_=t(d)}if(_!==null)G=!0;else{var pe=t(h);pe!==null&&K(P,pe.startTime-W),G=!1}}break e}finally{_=null,v=ne,g=!1}G=void 0}}finally{G?B():C=!1}}}var B;if(typeof R=="function")B=function(){R(H)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,k=$.port2;$.port1.onmessage=H,B=function(){k.postMessage(null)}}else B=function(){S(H,0)};function K(W,G){E=S(function(){W(s.unstable_now())},G)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(W){W.callback=null},s.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<W?Math.floor(1e3/W):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_next=function(W){switch(v){case 1:case 2:case 3:var G=3;break;default:G=v}var ne=v;v=G;try{return W()}finally{v=ne}},s.unstable_requestPaint=function(){y=!0},s.unstable_runWithPriority=function(W,G){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var ne=v;v=W;try{return G()}finally{v=ne}},s.unstable_scheduleCallback=function(W,G,ne){var Z=s.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?Z+ne:Z):ne=Z,W){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=ne+F,W={id:p++,callback:G,priorityLevel:W,startTime:ne,expirationTime:F,sortIndex:-1},ne>Z?(W.sortIndex=ne,e(h,W),t(d)===null&&W===t(h)&&(M?(T(E),E=-1):M=!0,K(P,ne-Z))):(W.sortIndex=F,e(d,W),b||g||(b=!0,C||(C=!0,B()))),W},s.unstable_shouldYield=U,s.unstable_wrapCallback=function(W){var G=v;return function(){var ne=v;v=G;try{return W.apply(this,arguments)}finally{v=ne}}}})(lg)),lg}var Yy;function nD(){return Yy||(Yy=1,og.exports=tD()),og.exports}var ca=nD();const iD=q0(ca),p_=((s,e)=>typeof window<"u"&&(((s=window.document)==null?void 0:s.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative"))()?Tn.useLayoutEffect:Tn.useEffect;function rD(s){const e=Tn.useRef(s);return p_(()=>void(e.current=s),[s]),e}function m_(s){let e=s.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}const BM=s=>s&&s.isOrthographicCamera,sD=s=>s!=null&&(typeof s=="string"||typeof s=="number"||s.isColor),qy=()=>{};function g_(s){var e;const t=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(s)?Math.min(Math.max(s[0],t),s[1]):s}function aD(s){if(typeof window>"u"||typeof window.matchMedia!="function"||!window.devicePixelRatio)return()=>{};let e;const t=()=>{try{var o,l;e=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof((o=e)==null?void 0:o.addEventListener)=="function"?e.addEventListener("change",r):(l=e)==null||l.addListener==null||l.addListener(r)}catch{e=void 0}},n=()=>{var o,l;typeof((o=e)==null?void 0:o.removeEventListener)=="function"?e.removeEventListener("change",r):(l=e)==null||l.removeListener==null||l.removeListener(r),e=void 0},r=()=>{n(),t(),s()};return t(),n}const ti={obj:s=>s===Object(s)&&!ti.arr(s)&&typeof s!="function",fun:s=>typeof s=="function",str:s=>typeof s=="string",num:s=>typeof s=="number",boo:s=>typeof s=="boolean",und:s=>s===void 0,nul:s=>s===null,arr:s=>Array.isArray(s),equ(s,e,{arrays:t="shallow",objects:n="reference",strict:r=!0}={}){if(typeof s!=typeof e||!!s!=!!e)return!1;if(ti.str(s)||ti.num(s)||ti.boo(s))return s===e;const o=ti.obj(s);if(o&&n==="reference")return s===e;const l=ti.arr(s);if(l&&t==="reference")return s===e;if((l||o)&&s===e)return!0;let c;for(c in s)if(!(c in e))return!1;if(o&&t==="shallow"&&n==="shallow"){for(c in r?e:s)if(!ti.equ(s[c],e[c],{strict:r,objects:"reference"}))return!1}else for(c in r?e:s)if(s[c]!==e[c])return!1;if(ti.und(c)){if(l&&s.length===0&&e.length===0||o&&Object.keys(s).length===0&&Object.keys(e).length===0)return!0;if(s!==e)return!1}return!0}};function oD(s){s.type!=="Scene"&&(s.dispose==null||s.dispose());for(const e in s){const t=s[e];(t==null?void 0:t.type)!=="Scene"&&(t==null||t.dispose==null||t.dispose())}}const HM=["children","key","ref"];function x0(s){const e={};for(const t in s)HM.includes(t)||(e[t]=s[t]);return e}function hh(s,e,t,n){const r=s;let o=r==null?void 0:r.__r3f;return o||(o={root:e,type:t,parent:null,children:[],props:x0(n),object:r,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},r&&(r.__r3f=o)),o}function qc(s,e){if(!e.includes("-"))return{root:s,key:e,target:s[e]};if(e in s)return{root:s,key:e,target:s[e]};let t=s;const n=e.split("-");for(const r of n){if(typeof t!="object"||t===null){if(t!==void 0){const o=n.slice(n.indexOf(r)).join("-");return{root:t,key:o,target:void 0}}return{root:s,key:e,target:void 0}}e=r,s=t,t=t[e]}return{root:s,key:e,target:t}}const $y=/-\d+$/;function ph(s,e){if(ti.str(e.props.attach)){if($y.test(e.props.attach)){const r=e.props.attach.replace($y,""),{root:o,key:l}=qc(s.object,r);Array.isArray(o[l])||(o[l]=[])}const{root:t,key:n}=qc(s.object,e.props.attach);e.previousAttach=t[n],t[n]=e.object}else ti.fun(e.props.attach)&&(e.previousAttach=e.props.attach(s.object,e.object))}function mh(s,e){if(ti.str(e.props.attach)){const{root:t,key:n}=qc(s.object,e.props.attach),r=e.previousAttach;r===void 0?delete t[n]:t[n]=r}else e.previousAttach==null||e.previousAttach(s.object,e.object);delete e.previousAttach}const S0=[...HM,"args","dispose","attach","object","onUpdate","dispose"],Ky=new Map;function lD(s){let e=Ky.get(s.constructor);try{e||(e=new s.constructor,Ky.set(s.constructor,e))}catch{}return e}function uD(s,e){const t={};for(const n in e)if(!S0.includes(n)&&!ti.equ(e[n],s.props[n])){t[n]=e[n];for(const r in e)r.startsWith(`${n}-`)&&(t[r]=e[r])}for(const n in s.props){if(S0.includes(n)||e.hasOwnProperty(n))continue;const{root:r,key:o}=qc(s.object,n);if(r.constructor&&r.constructor.length===0){const l=lD(r);ti.und(l)||(t[n]=l[o])}else t[n]=0}return t}const cD=["map","emissiveMap","sheenColorMap","specularColorMap","envMap"],fD=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function Ho(s,e){var t;const n=s.__r3f,r=n&&m_(n).getState(),o=n==null?void 0:n.eventCount;for(const c in e){let d=e[c];if(S0.includes(c))continue;if(n&&fD.test(c)){typeof d=="function"?n.handlers[c]=d:delete n.handlers[c],n.eventCount=Object.keys(n.handlers).length;continue}if(d===void 0)continue;if(c==="visible"&&n!=null&&n.isHidden&&n.previousVisible!==void 0){n.previousVisible=d;continue}let{root:h,key:p,target:_}=qc(s,c);if(_===void 0&&(typeof h!="object"||h===null))throw Error(`R3F: Cannot set "${c}". Ensure it is an object before setting "${p}".`);if(_ instanceof Yc&&d instanceof Yc)_.mask=d.mask;else if(_ instanceof qt&&sD(d))_.set(d);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&typeof _.copy=="function"&&d!=null&&d.constructor&&_.constructor===d.constructor)_.copy(d);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&Array.isArray(d))typeof _.fromArray=="function"?_.fromArray(d):_.set(...d);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&typeof d=="number")typeof _.setScalar=="function"?_.setScalar(d):_.set(d);else if(h instanceof Ys&&p==="uniforms"&&ti.obj(d)){ti.obj(h.uniforms)||(h.uniforms={});const v=h.uniforms,g=d;for(const b in g){const M=g[b],y=v[b];y?Object.assign(y,M):v[b]={...M}}}else{var l;h[p]=d,r&&!r.linear&&cD.includes(p)&&(l=h[p])!=null&&l.isTexture&&h[p].format===_s&&h[p].type===Cr&&(h[p].colorSpace=Ki)}}if(n!=null&&n.parent&&r!=null&&r.internal&&(t=n.object)!=null&&t.isObject3D&&o!==n.eventCount){const c=n.object,d=r.internal.interaction.indexOf(c);d>-1&&r.internal.interaction.splice(d,1),n.eventCount&&c.raycast!==null&&r.internal.interaction.push(c)}return n&&n.props.attach===void 0&&(n.object.isBufferGeometry?n.props.attach="geometry":n.object.isMaterial&&(n.props.attach="material")),n&&cf(n),s}function cf(s){var e;if(!s.parent)return;s.props.onUpdate==null||s.props.onUpdate(s.object);const t=(e=s.root)==null||e.getState==null?void 0:e.getState();t&&t.internal.frames===0&&t.invalidate()}function dD(s,e){s.manual||(BM(s)?(s.left=e.width/-2,s.right=e.width/2,s.top=e.height/2,s.bottom=e.height/-2):s.aspect=e.width/e.height,s.updateProjectionMatrix())}const rr=s=>s==null?void 0:s.isObject3D;function hD(s){return(s.eventObject||s.object).uuid+"/"+s.index+s.instanceId}function pD(s,e,t,n){const r=t.get(e);r&&(t.delete(e),t.size===0&&(s.delete(n),r.target.releasePointerCapture(n)))}function mD(s,e,t){const{internal:n}=s.getState();for(let r=0;r<n.interaction.length;r++)n.interaction[r]===e&&(n.interaction[r]=t);for(let r=0;r<n.initialHits.length;r++)n.initialHits[r]===e&&(n.initialHits[r]=t);n.hovered.forEach((r,o)=>{if(r.eventObject===e||r.object===e){n.hovered.delete(o);const l={...r,eventObject:r.eventObject===e?t:r.eventObject,object:r.object===e?t:r.object};n.hovered.set(hD(l),l)}}),n.capturedMap.forEach(r=>{for(const[o,l]of Array.from(r)){const{intersection:c}=l;o!==e&&c.object!==e&&c.eventObject!==e||(o===e&&r.delete(o),r.set(o===e?t:o,{...l,intersection:{...c,object:c.object===e?t:c.object,eventObject:c.eventObject===e?t:c.eventObject}}))}})}function gD(s,e){const{internal:t}=s.getState();t.interaction=t.interaction.filter(n=>n!==e),t.initialHits=t.initialHits.filter(n=>n!==e),t.hovered.forEach((n,r)=>{(n.eventObject===e||n.object===e)&&t.hovered.delete(r)}),t.capturedMap.forEach((n,r)=>{pD(t.capturedMap,e,n,r)})}const __=s=>typeof(s==null?void 0:s.then)=="function",_D=s=>Object.assign(Promise.resolve(s),{status:"fulfilled",value:s}),vD=s=>{const e=Promise.reject(s);return e.catch(()=>{}),Object.assign(e,{status:"rejected",reason:s})},xD=()=>{let s,e;const t=new Promise((n,r)=>{s=o=>{Object.assign(t,{status:"fulfilled",value:o}),n(o)},e=o=>{Object.assign(t,{status:"rejected",reason:o}),r(o)}});return t.status="pending",t.catch(()=>{}),{promise:t,resolve:s,reject:e}},v_=s=>!!(s!=null&&s.render);function SD(s,e){const t={canvas:s,powerPreference:"high-performance",antialias:!0,alpha:!0};return typeof e=="function"?e(t):v_(e)?e:new VN({...t,...e})}function yD(s){if((s.hasInitialized==null?void 0:s.hasInitialized())===!1)return;const e=Rc(()=>{var t;return s.dispose?s.dispose():(t=s.renderLists)==null||t.dispose==null?void 0:t.dispose()});if(__(e))return Promise.resolve(e).catch(t=>console.warn("[R3F] Error disposing renderer",t)).then(()=>Rc(()=>s.forceContextLoss==null?void 0:s.forceContextLoss()));Rc(()=>s.forceContextLoss==null?void 0:s.forceContextLoss())}function bD(s,e){if(s){if(e)return yD(s);Rc(()=>{var t;return(t=s.renderLists)==null||t.dispose==null?void 0:t.dispose()}),Rc(()=>s.forceContextLoss==null?void 0:s.forceContextLoss())}}function Rc(s){try{return s()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}const GM=Tn.createContext(null),MD=(s,e)=>{const t=eD((c,d)=>{const h=new Q,p=new Q,_=new Q;function v(S=d().camera,T=p,R=d().size){const{width:w,height:P,top:C,left:E}=R,A=w/P;T.isVector3?_.copy(T):_.set(...T);const z=S.getWorldPosition(h).distanceTo(_);if(BM(S))return{width:w/S.zoom,height:P/S.zoom,top:C,left:E,factor:1,distance:z,aspect:A};{const U=S.fov*Math.PI/180,H=2*Math.tan(U/2)*z,B=H*(w/P);return{width:B,height:H,top:C,left:E,factor:w/B,distance:z,aspect:A}}}let g;const b=S=>c(T=>({performance:{...T.performance,current:S}})),M=new ot;return{set:c,get:d,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(S=1)=>s(d(),S),advance:(S,T)=>e(S,T,d()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new KR,pointer:M,mouse:M,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{const S=d();g&&clearTimeout(g),S.performance.current!==S.performance.min&&b(S.performance.min),g=setTimeout(()=>b(d().performance.max),S.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:v},setEvents:S=>c(T=>({...T,events:{...T.events,...S}})),setSize:(S,T,R=0,w=0)=>{const P=d().camera,C={width:S,height:T,top:R,left:w};c(E=>({size:C,viewport:{...E.viewport,...v(P,p,C)}}))},setDpr:S=>c(T=>{const R=g_(S);return{viewport:{...T.viewport,dpr:R,initialDpr:T.viewport.initialDpr||R}}}),setFrameloop:(S="always")=>{const T=d().clock;T.stop(),T.elapsedTime=0,S!=="never"&&(T.start(),T.elapsedTime=0),c(()=>({frameloop:S}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:Tn.createRef(),active:!1,frames:0,priority:0,subscribe:(S,T,R)=>{const w=d().internal;return w.priority=w.priority+(T>0?1:0),w.subscribers.push({ref:S,priority:T,store:R}),w.subscribers=w.subscribers.sort((P,C)=>P.priority-C.priority),()=>{const P=d().internal;P!=null&&P.subscribers&&(P.priority=P.priority-(T>0?1:0),P.subscribers=P.subscribers.filter(C=>C.ref!==S))}}}}}),n=t.getState();let r=n.size,o=n.viewport.dpr,l=n.camera;return t.subscribe(()=>{const{camera:c,size:d,viewport:h,gl:p,set:_}=t.getState();if(d.width!==r.width||d.height!==r.height||h.dpr!==o){r=d,o=h.dpr,dD(c,d),h.dpr>0&&p.setPixelRatio(h.dpr);const v=typeof HTMLCanvasElement<"u"&&p.domElement instanceof HTMLCanvasElement;p.setSize(d.width,d.height,v)}c!==l&&(l=c,_(v=>({viewport:{...v.viewport,...v.viewport.getCurrentViewport(c)}})))}),t.subscribe(c=>s(c)),t};function VM(){const s=Tn.useContext(GM);if(!s)throw new Error("R3F: Hooks can only be used within the Canvas component!");return s}function du(s=t=>t,e){return VM()(s,e)}function WM(s,e=0){const t=VM(),n=t.getState().internal.subscribe,r=rD(s);return p_(()=>n(r,e,t),[e,n,t]),null}/**
 * @license React
 * react-reconciler-constants.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */const ED=1,Zy=8,Jd=32,Jy=2,TD=268435456,wD={objects:"shallow"};function AD(s,e){if(!e&&typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement&&s.parentElement){const{width:t,height:n,top:r,left:o}=s.parentElement.getBoundingClientRect();return{width:t,height:n,top:r,left:o}}else if(!e&&typeof OffscreenCanvas<"u"&&s instanceof OffscreenCanvas)return{width:s.width,height:s.height,top:0,left:0};return{width:0,height:0,top:0,left:0,...e}}function RD({store:s,configuration:e},t,n){const{gl:r,scene:o,camera:l,shadows:c=!1,linear:d=!1,flat:h=!1,legacy:p=!1,frameloop:_="always",dpr:v=[1,2],performance:g,onPointerMissed:b}=n,M=AD(t,n.size),y={...n,shadows:c,linear:d,flat:h,legacy:p,frameloop:_,size:M},S=s.getState(),T=S.gl,R=e.previous,w=U=>!R||!ti.equ(y[U],R[U],wD);e.previous=void 0;let P=S.raycaster;if(P||S.set({raycaster:P=new $R}),w("raycaster")){var C;const{params:U,...H}=(C=n.raycaster)!=null?C:{};Ho(P,{...H,params:{...P.params,...U}})}if(!S.camera||S.camera===e.camera&&w("camera")){e.camera=l;const U=l==null?void 0:l.isCamera,H=U?l:n.orthographic?new d_(0,0,0,0,.1,1e3):new ps(75,0,.1,1e3);U||(H.position.z=5,l&&(Ho(H,l),H.manual||("aspect"in l||"left"in l||"right"in l||"bottom"in l||"top"in l)&&(H.manual=!0,H.updateProjectionMatrix())),!S.camera&&!(l!=null&&l.rotation)&&H.lookAt(0,0,0)),S.set({camera:H}),P.camera=H}if(!S.scene){let U;o!=null&&o.isScene?(U=o,hh(U,s,"",{})):(U=new uR,hh(U,s,"",{}),o&&Ho(U,o)),S.set({scene:U})}if(n.events&&!S.events.handlers&&S.set({events:n.events(s)}),w("size")&&S.setSize(M.width,M.height,M.top,M.left),S.viewport.dpr!==g_(v)&&S.setDpr(v),w("frameloop")&&S.setFrameloop(_),w("onPointerMissed")&&S.set({onPointerMissed:b}),g&&w("performance")&&S.set(U=>({performance:{...U.performance,...g}})),!S.xr){var E;const U=($,k)=>{const K=s.getState();K.frameloop!=="never"&&ZM($,!0,K,k)},H=()=>{const $=s.getState();$.gl.xr.enabled=$.gl.xr.isPresenting,$.gl.xr.setAnimationLoop($.gl.xr.isPresenting?U:null),$.gl.xr.isPresenting||y_($)},B={connect(){const $=s.getState().gl;$.xr.addEventListener("sessionstart",H),$.xr.addEventListener("sessionend",H)},disconnect(){const $=s.getState().gl;$.xr.removeEventListener("sessionstart",H),$.xr.removeEventListener("sessionend",H)}};typeof((E=T.xr)==null?void 0:E.addEventListener)=="function"&&B.connect(),S.set({xr:B})}if(T.shadowMap&&w("shadows")){const U=T.shadowMap.enabled,H=T.shadowMap.type;if(T.shadowMap.enabled=!!c,ti.boo(c))T.shadowMap.type=Wd;else if(ti.str(c)){var A;const B={basic:fA,percentage:Ec,soft:Wd,variance:su};T.shadowMap.type=(A=B[c])!=null?A:Wd}else ti.obj(c)&&Object.assign(T.shadowMap,c);(U!==T.shadowMap.enabled||H!==T.shadowMap.type)&&(T.shadowMap.needsUpdate=!0)}const z=r&&!ti.fun(r)&&!v_(r)?r:void 0;w("legacy")&&(kt.enabled=!p,S.set({legacy:p})),w("linear")&&((z==null?void 0:z.outputColorSpace)===void 0&&(T.outputColorSpace=d?Wc:Ki),S.set({linear:d})),w("flat")&&((z==null?void 0:z.toneMapping)===void 0&&(T.toneMapping=h?Vs:Z0),S.set({flat:h})),z&&w("gl")&&Ho(T,z),e.previous=y}function CD(s){const e=()=>{var r;return(r=s.store.getState().gl)==null?void 0:r.xr},t=()=>{var r,o,l,c;const d=s.store.getState();if((r=e())!=null&&r.isPresenting||(o=e())!=null&&o.getSession!=null&&o.getSession()){e().addEventListener("sessionend",t);return}(l=e())==null||l.removeEventListener==null||l.removeEventListener("sessionend",t);const h=s.configuration.previous;if(!h)return;const p=(c=h.dpr)!=null?c:[1,2];d.viewport.dpr!==g_(p)&&d.setDpr(p)},n=aD(t);return()=>{var r;n(),(r=e())==null||r.removeEventListener==null||r.removeEventListener("sessionend",t)}}var PD={version:"9.8.2"};function LD(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Qy={exports:{}},jy={exports:{}},eb;function ND(){return eb||(eb=1,(function(s){s.exports=function(e){function t(i,a,u,f){return new qE(i,a,u,f)}function n(){}function r(i){var a="https://react.dev/errors/"+i;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var u=2;u<arguments.length;u++)a+="&args[]="+encodeURIComponent(arguments[u])}return"Minified React error #"+i+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(i){for(var a=i,u=a;u&&!u.alternate;)a=u,(a.flags&4098)!==0&&(i=a.return),u=a.return;for(;a.return;)a=a.return;return a.tag===3?i:null}function l(i){if(o(i)!==i)throw Error(r(188))}function c(i){var a=i.alternate;if(!a){if(a=o(i),a===null)throw Error(r(188));return a!==i?null:i}for(var u=i,f=a;;){var m=u.return;if(m===null)break;var x=m.alternate;if(x===null){if(f=m.return,f!==null){u=f;continue}break}if(m.child===x.child){for(x=m.child;x;){if(x===u)return l(m),i;if(x===f)return l(m),a;x=x.sibling}throw Error(r(188))}if(u.return!==f.return)u=m,f=x;else{for(var L=!1,X=m.child;X;){if(X===u){L=!0,u=m,f=x;break}if(X===f){L=!0,f=m,u=x;break}X=X.sibling}if(!L){for(X=x.child;X;){if(X===u){L=!0,u=x,f=m;break}if(X===f){L=!0,f=x,u=m;break}X=X.sibling}if(!L)throw Error(r(189))}}if(u.alternate!==f)throw Error(r(190))}if(u.tag!==3)throw Error(r(188));return u.stateNode.current===u?i:a}function d(i){var a=i.tag;if(a===5||a===26||a===27||a===6)return i;for(i=i.child;i!==null;){if(a=d(i),a!==null)return a;i=i.sibling}return null}function h(i){var a=i.tag;if(a===5||a===26||a===27||a===6)return i;for(i=i.child;i!==null;){if(i.tag!==4&&(a=h(i),a!==null))return a;i=i.sibling}return null}function p(i){return i===null||typeof i!="object"?null:(i=$x&&i[$x]||i["@@iterator"],typeof i=="function"?i:null)}function _(i){if(i==null)return null;if(typeof i=="function")return i.$$typeof===eT?null:i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case _l:return"Fragment";case Hp:return"Profiler";case Yx:return"StrictMode";case Vp:return"Suspense";case Wp:return"SuspenseList";case Yp:return"Activity";case qp:return"ViewTransition"}if(typeof i=="object")switch(i.$$typeof){case gl:return"Portal";case Js:return i.displayName||"Context";case qx:return(i._context.displayName||"Context")+".Consumer";case Gp:var a=i.render;return i=i.displayName,i||(i=a.displayName||a.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case Xp:return a=i.displayName||null,a!==null?a:_(i.type)||"Memo";case Aa:a=i._payload,i=i._init;try{return _(i(a))}catch{}}return null}function v(i){return{current:i}}function g(i){0>Sl||(i.current=tm[Sl],tm[Sl]=null,Sl--)}function b(i,a){Sl++,tm[Sl]=i.current,i.current=a}function M(i){return i>>>=0,i===0?32:31-(Bw(i)/Hw|0)|0}function y(i){var a=i&42;if(a!==0)return a;switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return i&-i;case 262144:case 524288:case 1048576:case 2097152:return i&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return i&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return i}}function S(i,a,u){var f=i.pendingLanes;if(f===0)return 0;var m=0,x=i.suspendedLanes,L=i.pingedLanes;i=i.warmLanes;var X=f&134217727;return X!==0?(f=X&~x,f!==0?m=y(f):(L&=X,L!==0?m=y(L):u||(u=X&~i,u!==0&&(m=y(u))))):(X=f&~x,X!==0?m=y(X):L!==0?m=y(L):u||(u=f&~i,u!==0&&(m=y(u)))),m===0?0:a!==0&&a!==m&&(a&x)===0&&(x=m&-m,u=a&-a,x>=u||x===32&&(u&4194048)!==0)?a:m}function T(i,a){return(i.pendingLanes&~(i.suspendedLanes&~i.pingedLanes)&a)===0}function R(i,a){(a&8)!==0&&(a|=a&32);var u=i.entangledLanes;if(u!==0)for(i=i.entanglements,u&=a;0<u;){var f=31-gr(u),m=1<<f;a|=i[f],u&=~m}return a}function w(i,a){switch(i){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function P(){var i=zf;return zf<<=1,(zf&62914560)===0&&(zf=4194304),i}function C(i){for(var a=[],u=0;31>u;u++)a.push(i);return a}function E(i,a){i.pendingLanes|=a,a!==268435456&&(i.suspendedLanes=0,i.pingedLanes=0,i.warmLanes=0)}function A(i,a,u,f,m,x){var L=i.pendingLanes;i.pendingLanes=u,i.suspendedLanes=0,i.pingedLanes=0,i.warmLanes=0,i.expiredLanes&=u,i.entangledLanes&=u,i.errorRecoveryDisabledLanes&=u,i.shellSuspendCounter=0;var X=i.entanglements,le=i.expirationTimes,be=i.hiddenUpdates;for(u=L&~u;0<u;){var Re=31-gr(u),Be=1<<Re;X[Re]=0,le[Re]=-1;var $e=be[Re];if($e!==null)for(be[Re]=null,Re=0;Re<$e.length;Re++){var Pt=$e[Re];Pt!==null&&(Pt.lane&=-536870913)}u&=~Be}f!==0&&z(i,f,0),x!==0&&m===0&&i.tag!==0&&(i.suspendedLanes|=x&~(L&~a))}function z(i,a,u){i.pendingLanes|=a,i.suspendedLanes&=~a;var f=31-gr(a);i.entangledLanes|=a,i.entanglements[f]=i.entanglements[f]|1073741824|u&261930}function U(i,a){var u=i.entangledLanes|=a;for(i=i.entanglements;u;){var f=31-gr(u),m=1<<f;m&a|i[f]&a&&(i[f]|=a),u&=~m}}function H(i,a){var u=a&-a;return u=(u&42)!==0?1:B(u),(u&(i.suspendedLanes|a))!==0?0:u}function B(i){switch(i){case 2:i=1;break;case 8:i=4;break;case 32:i=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:i=128;break;case 268435456:i=134217728;break;default:i=0}return i}function $(i){return i&=-i,2<i?8<i?(i&134217727)!==0?32:268435456:8:2}function k(i){if(typeof Yw=="function"&&qw(i),_r&&typeof _r.setStrictMode=="function")try{_r.setStrictMode(Wu,i)}catch{}}function K(i,a){if(i.name!=null&&i.name!=="auto")return i.name;if(a.autoName!==null)return a.autoName;i=us.identifierPrefix;var u=$w++;return i="_"+i+"t_"+u.toString(32)+"_",a.autoName=i}function W(i){var a;if(i==null||typeof i=="string")return i;var u=null,f=Ol;if(f!==null)for(var m=0;m<f.length;m++){var x=i[f[m]];if(x!=null){if(x==="none")return"none";u=u==null?x:u+(" "+x)}}return(a=u)!=null?a:i.default}function G(i,a){return i=W(i),a=W(a),a==null?i==="auto"?null:i:a==="auto"?null:a}function ne(i,a){return i===a&&(i!==0||1/i===1/a)||i!==i&&a!==a}function Z(i){if(rm===void 0)try{throw Error()}catch(u){var a=u.stack.trim().match(/\n( *(at )?)/);rm=a&&a[1]||"",MS=-1<u.stack.indexOf(`
    at`)?" (<anonymous>)":-1<u.stack.indexOf("@")?"@unknown:0:0":""}return`
`+rm+i+MS}function F(i,a){if(!i||sm)return"";sm=!0;var u=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var f={DetermineComponentFrameRoot:function(){try{if(a){var Be=function(){throw Error()};if(Object.defineProperty(Be.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Be,[])}catch(Yt){var $e=Yt}Reflect.construct(i,[],Be)}else{try{Be.call()}catch(Yt){$e=Yt}Be=!1;try{var Pt=Object.getOwnPropertyDescriptor(i.prototype,"props");Object.defineProperty(i.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Be=!0,new i}finally{Be&&(Pt!==void 0?Object.defineProperty(i.prototype,"props",Pt):delete i.prototype.props)}}}else{try{throw Error()}catch(Yt){$e=Yt}(Be=i())&&typeof Be.catch=="function"&&Be.catch(function(){})}}catch(Yt){if(Yt&&$e&&typeof Yt.stack=="string")return[Yt.stack,$e.stack]}return[null,null]}};f.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var m=Object.getOwnPropertyDescriptor(f.DetermineComponentFrameRoot,"name");m&&m.configurable&&Object.defineProperty(f.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var x=f.DetermineComponentFrameRoot(),L=x[0],X=x[1];if(L&&X){var le=L.split(`
`),be=X.split(`
`);for(m=f=0;f<le.length&&!le[f].includes("DetermineComponentFrameRoot");)f++;for(;m<be.length&&!be[m].includes("DetermineComponentFrameRoot");)m++;if(f===le.length||m===be.length)for(f=le.length-1,m=be.length-1;1<=f&&0<=m&&le[f]!==be[m];)m--;for(;1<=f&&0<=m;f--,m--)if(le[f]!==be[m]){if(f!==1||m!==1)do if(f--,m--,0>m||le[f]!==be[m]){var Re=`
`+le[f].replace(" at new "," at ");return i.displayName&&Re.includes("<anonymous>")&&(Re=Re.replace("<anonymous>",i.displayName)),Re}while(1<=f&&0<=m);break}}}finally{sm=!1,Error.prepareStackTrace=u}return(u=i?i.displayName||i.name:"")?Z(u):""}function pe(i,a){switch(i.tag){case 26:case 27:case 5:return Z(i.type);case 16:return Z("Lazy");case 13:return i.child!==a&&a!==null?Z("Suspense Fallback"):Z("Suspense");case 19:return Z("SuspenseList");case 0:case 15:return F(i.type,!1);case 11:return F(i.type.render,!1);case 1:return F(i.type,!0);case 31:return Z("Activity");case 30:return Z("ViewTransition");default:return""}}function ze(i){try{var a="",u=null;do a+=pe(i,u),u=i,i=i.return;while(i);return a}catch(f){return`
Error generating stack: `+f.message+`
`+f.stack}}function We(i,a){if(typeof i=="object"&&i!==null){var u=ES.get(i);return u!==void 0?u:(a={value:i,source:a,stack:ze(a)},ES.set(i,a),a)}return{value:i,source:a,stack:ze(a)}}function I(i,a){bl[Ml++]=Xu,bl[Ml++]=Bf,Bf=i,Xu=a}function J(i,a,u){Xr[Yr++]=As,Xr[Yr++]=Rs,Xr[Yr++]=Ra,Ra=i;var f=As;i=Rs;var m=32-gr(f)-1;f&=~(1<<m),u+=1;var x=32-gr(a)+m;if(30<x){var L=m-m%5;x=(f&(1<<L)-1).toString(32),f>>=L,m-=L,As=1<<32-gr(a)+m|u<<m|f,Rs=x+i}else As=1<<x|u<<m|f,Rs=i}function fe(i){i.return!==null&&(I(i,1),J(i,1,0))}function xe(i){for(;i===Bf;)Bf=bl[--Ml],bl[Ml]=null,Xu=bl[--Ml],bl[Ml]=null;for(;i===Ra;)Ra=Xr[--Yr],Xr[Yr]=null,Rs=Xr[--Yr],Xr[Yr]=null,As=Xr[--Yr],Xr[Yr]=null}function Se(i,a){Xr[Yr++]=As,Xr[Yr++]=Rs,Xr[Yr++]=Ra,As=a.id,Rs=a.overflow,Ra=i}function Ce(i,a){b(Ca,a),b(Yu,i),b(Mi,null),i=iT(a),g(Mi),b(Mi,i)}function it(){g(Mi),g(Yu),g(Ca)}function ke(i){var a=i.memoizedState;a!==null&&(a=a.memoizedState,Ts?js._currentValue=a:js._currentValue2=a,b(Hf,i)),a=Mi.current;var u=rT(a,i.type);a!==u&&(b(Yu,i),b(Mi,u))}function Qe(i){Yu.current===i&&(g(Mi),g(Yu)),Hf.current===i&&(g(Hf),Ts?js._currentValue=vl:js._currentValue2=vl)}function Ye(i){var a=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw gn(We(a,i)),am}function rt(i,a){if(!bi)throw Error(r(175));_w(i.stateNode,i.type,i.memoizedProps,a,i)||Ye(i,!0)}function Lt(i){for(di=i.return;di;)switch(di.tag){case 5:case 31:case 13:qr=!1;return;case 27:case 3:qr=!0;return;default:di=di.return}}function xt(i){if(!bi||i!==di)return!1;if(!Et)return Lt(i),Et=!0,!1;var a=i.tag;if(Ln?a!==3&&a!==27&&(a!==5||fS(i.type)&&!Df(i.type,i.memoizedProps))&&En&&Ye(i):a!==3&&(a!==5||fS(i.type)&&!Df(i.type,i.memoizedProps))&&En&&Ye(i),Lt(i),a===13){if(!bi)throw Error(r(316));if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(r(317));En=bw(i)}else if(a===31){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(r(317));En=yw(i)}else En=Ln&&a===27?ow(i.type,En):di?cS(i.stateNode):null;return!0}function ae(){bi&&(En=di=null,Et=!1)}function _t(){var i=Pa;return i!==null&&(tr===null?tr=i:tr.push.apply(tr,i),Pa=null),i}function gn(i){Pa===null?Pa=[i]:Pa.push(i)}function Ot(i,a,u){Ts?(b(Gf,a._currentValue),a._currentValue=u):(b(Gf,a._currentValue2),a._currentValue2=u)}function pt(i){var a=Gf.current;Ts?i._currentValue=a:i._currentValue2=a,g(Gf)}function fn(i,a,u){for(;i!==null;){var f=i.alternate;if((i.childLanes&a)!==a?(i.childLanes|=a,f!==null&&(f.childLanes|=a)):f!==null&&(f.childLanes&a)!==a&&(f.childLanes|=a),i===u)break;i=i.return}}function yn(i,a,u,f){var m=i.child;for(m!==null&&(m.return=i);m!==null;){var x=m.dependencies;if(x!==null){var L=m.child;x=x.firstContext;e:for(;x!==null;){var X=x;x=m;for(var le=0;le<a.length;le++)if(X.context===a[le]){x.lanes|=u,X=x.alternate,X!==null&&(X.lanes|=u),fn(x.return,u,i),f||(L=null);break e}x=X.next}}else if(m.tag===18){if(L=m.return,L===null)throw Error(r(341));L.lanes|=u,x=L.alternate,x!==null&&(x.lanes|=u),fn(L,u,i),L=null}else m.tag===13&&m.memoizedState!==null&&m.memoizedState.dehydrated===null?(m.lanes|=u,L=m.alternate,L!==null&&(L.lanes|=u),fn(m.return,u,i),L=m.child,L=L!==null?L.sibling:null):L=m.child;if(L!==null)L.return=m;else for(L=m;L!==null;){if(L===i){L=null;break}if(m=L.sibling,m!==null){m.return=L.return,L=m;break}L=L.return}m=L}}function q(i,a,u,f){i=null;for(var m=a,x=!1;m!==null;){if(!x){if((m.flags&524288)!==0)x=!0;else if((m.flags&262144)!==0)break}if(m.tag===10){var L=m.alternate;if(L===null)throw Error(r(387));if(L=L.memoizedProps,L!==null){var X=m.type;vr(m.pendingProps.value,L.value)||(i!==null?i.push(X):i=[X])}}else if(m===Hf.current){if(L=m.alternate,L===null)throw Error(r(387));L.memoizedState.memoizedState!==m.memoizedState.memoizedState&&(i!==null?i.push(js):i=[js])}m=m.return}return i!==null&&yn(a,i,u,f),a.flags|=262144,i!==null}function Ft(i){for(i=i.firstContext;i!==null;){var a=i.context;if(!vr(Ts?a._currentValue:a._currentValue2,i.memoizedValue))return!0;i=i.next}return!1}function vt(i){_o=i,ea=null,i=i.dependencies,i!==null&&(i.firstContext=null)}function nt(i){return Bt(_o,i)}function Ae(i,a){return _o===null&&vt(i),Bt(i,a)}function Bt(i,a){var u=Ts?a._currentValue:a._currentValue2;if(a={context:a,memoizedValue:u,next:null},ea===null){if(i===null)throw Error(r(308));ea=a,i.dependencies={lanes:0,firstContext:a},i.flags|=524288}else ea=ea.next=a;return u}function je(){return{controller:new Zw,data:new Map,refCount:0}}function st(i){i.refCount--,i.refCount===0&&Jw(Qw,function(){i.controller.abort()})}function O(i,a){if((i.pendingLanes&4194048)!==0){var u=i.transitionTypes;for(u===null&&(u=i.transitionTypes=[]),i=0;i<a.length;i++){var f=a[i];u.indexOf(f)===-1&&u.push(f)}}}function N(i){var a=i.transitionTypes;return i.transitionTypes=null,a}function j(){}function ye(i){i!==Tl&&i.next===null&&(Tl===null?El=Tl=i:Tl=Tl.next=i),Vf=!0,om||(om=!0,V())}function ge(i,a){if(!lm&&Vf){lm=!0;do for(var u=!1,f=El;f!==null;){if(i!==0){var m=f.pendingLanes;if(m===0)var x=0;else{var L=f.suspendedLanes,X=f.pingedLanes;x=(1<<31-gr(42|i)+1)-1,x&=m&~(L&~X),x=x&201326741?x&201326741|1:x?x|2:0}x!==0&&(u=!0,Te(f,x))}else x=zt,x=S(f,f===hn?x:0,f.cancelPendingCommit!==null||f.timeoutHandle!==go),(x&3)===0||T(f,x)||(u=!0,Te(f,x));f=f.next}while(u);lm=!1}}function we(){De()}function De(){Vf=om=!1;var i=0;vo!==0&&hT()&&(i=vo);for(var a=Qi(),u=null,f=El;f!==null;){var m=f.next,x=ie(f,a);x===0?(f.next=null,u===null?El=m:u.next=m,m===null&&(Tl=u)):(u=f,(i!==0||(x&3)!==0)&&(Vf=!0)),f=m}Dn!==0&&Dn!==5||ge(i),vo!==0&&(vo=0)}function ie(i,a){for(var u=i.suspendedLanes,f=i.pingedLanes,m=i.expirationTimes,x=i.pendingLanes&-62914561;0<x;){var L=31-gr(x),X=1<<L,le=m[L];le===-1?((X&u)===0||(X&f)!==0)&&(m[L]=w(X,a)):le<=a&&(i.expiredLanes|=X),x&=~X}if(a=hn,u=zt,u=S(i,i===a?u:0,i.cancelPendingCommit!==null||i.timeoutHandle!==go),f=i.callbackNode,u===0||i===a&&(nn===2||nn===9)||i.cancelPendingCommit!==null)return f!==null&&f!==null&&nm(f),i.callbackNode=null,i.callbackPriority=0;if((u&3)===0||T(i,u)){if(a=u&-u,a===i.callbackPriority)return a;switch(f!==null&&nm(f),$(u)){case 2:case 8:u=Ww;break;case 32:u=im;break;case 268435456:u=Xw;break;default:u=im}return f=me.bind(null,i),u=kf(u,f),i.callbackPriority=a,i.callbackNode=u,a}return f!==null&&f!==null&&nm(f),i.callbackPriority=2,i.callbackNode=null,2}function me(i,a){if(Dn!==0&&Dn!==5)return i.callbackNode=null,i.callbackPriority=0,null;var u=i.callbackNode;if(Bu()&&i.callbackNode!==u)return null;var f=zt;return f=S(i,i===hn?f:0,i.cancelPendingCommit!==null||i.timeoutHandle!==go),f===0?null:(Tx(i,f,a),ie(i,Qi()),i.callbackNode!=null&&i.callbackNode===u?me.bind(null,i):null)}function Te(i,a){if(Bu())return null;Tx(i,a,!0)}function V(){yT?bT(function(){(Dt&6)!==0?kf(yS,we):De()}):kf(yS,we)}function de(){if(vo===0){var i=xo;i===0&&(i=Of,Of<<=1,(Of&261888)===0&&(Of=256)),vo=i}return vo}function ce(i,a){if($u===null){var u=$u=[];um=0,xo=de(),wl={status:"pending",value:void 0,then:function(f){u.push(f)}}}return um++,a.then(Le,Le),a}function Le(){if(--um===0&&(qu=null,$u!==null)){wl!==null&&(wl.status="fulfilled");var i=$u;$u=null,xo=0,wl=null;for(var a=0;a<i.length;a++)(0,i[a])()}}function Ee(i,a){var u=[],f={status:"pending",value:null,reason:null,then:function(m){u.push(m)}};return i.then(function(){f.status="fulfilled",f.value=a;for(var m=0;m<u.length;m++)(0,u[m])(a)},function(m){for(f.status="rejected",f.reason=m,m=0;m<u.length;m++)(0,u[m])(void 0)}),f}function Pe(){var i=So.current;return i!==null?i:hn.pooledCache}function Me(i,a){a===null?b(So,So.current):b(So,a.pool)}function Ne(){var i=Pe();return i===null?null:{parent:Ts?Nn._currentValue:Nn._currentValue2,pool:i}}function ve(i,a){if(vr(i,a))return!0;if(typeof i!="object"||i===null||typeof a!="object"||a===null)return!1;var u=Object.keys(i),f=Object.keys(a);if(u.length!==f.length)return!1;for(f=0;f<u.length;f++){var m=u[f];if(!Kw.call(a,m)||!vr(i[m],a[m]))return!1}return!0}function _e(i){return i=i.status,i==="fulfilled"||i==="rejected"}function Oe(i,a,u){switch(u=i[u],u===void 0?i.push(a):u!==a&&(a.then(j,j),a=u),a.status){case"fulfilled":return a.value;case"rejected":throw i=a.reason,St(i),i===void 0&&!("reason"in a)?Error(r(600)):i;default:if(typeof a.status=="string")a.then(j,j);else{if(i=hn,i!==null&&100<i.shellSuspendCounter)throw Error(r(482));i=a,i.status="pending",i.then(function(f){if(a.status==="pending"){var m=a;m.status="fulfilled",m.value=f}},function(f){if(a.status==="pending"){var m=a;m.status="rejected",m.reason=f}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw i=a.reason,St(i),i}throw yo=a,Al}}function he(i){try{var a=i._init;return a(i._payload)}catch(u){throw u!==null&&typeof u=="object"&&typeof u.then=="function"?(yo=u,Al):u}}function Ve(){if(yo===null)throw Error(r(459));var i=yo;return yo=null,i}function St(i){if(i===Al||i===Wf)throw Error(r(483))}function ct(i){var a=Ku;return Ku+=1,Rl===null&&(Rl=[]),Oe(Rl,i,a)}function Xt(i,a){a=a.props.ref,i.ref=a!==void 0?a:null}function bn(i,a){throw a.$$typeof===ZE?Error(r(525)):(i=Object.prototype.toString.call(a),Error(r(31,i==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":i)))}function dn(i){function a(oe,te){if(i){var ue=oe.deletions;ue===null?(oe.deletions=[te],oe.flags|=16):ue.push(te)}}function u(oe,te){if(!i)return null;for(;te!==null;)a(oe,te),te=te.sibling;return null}function f(oe){for(var te=new Map;oe!==null;)oe.key===null?te.set(oe.index,oe):te.set(oe.key,oe),oe=oe.sibling;return te}function m(oe,te){return oe=Zs(oe,te),oe.index=0,oe.sibling=null,oe}function x(oe,te,ue){return oe.index=ue,i?(ue=oe.alternate,ue!==null?(ue=ue.index,ue<te?(oe.flags|=2,te):ue):(oe.flags|=134217730,te)):(oe.flags|=1048576,te)}function L(oe){return i&&oe.alternate===null&&(oe.flags|=134217730),oe}function X(oe,te,ue,Ie){return te===null||te.tag!==6?(te=Fp(ue,oe.mode,Ie),te.return=oe,te):(te=m(te,ue),te.return=oe,te)}function le(oe,te,ue,Ie){var ut=ue.type;return ut===_l?(oe=Re(oe,te,ue.props.children,Ie,ue.key),Xt(oe,ue),oe):te!==null&&(te.elementType===ut||typeof ut=="object"&&ut!==null&&ut.$$typeof===Aa&&he(ut)===te.type)?(te=m(te,ue.props),Xt(te,ue),te.return=oe,te):(te=Pf(ue.type,ue.key,ue.props,null,oe.mode,Ie),Xt(te,ue),te.return=oe,te)}function be(oe,te,ue,Ie){return te===null||te.tag!==4||te.stateNode.containerInfo!==ue.containerInfo||te.stateNode.implementation!==ue.implementation?(te=zp(ue,oe.mode,Ie),te.return=oe,te):(te=m(te,ue.children||[]),te.return=oe,te)}function Re(oe,te,ue,Ie,ut){return te===null||te.tag!==7?(te=mo(ue,oe.mode,Ie,ut),te.return=oe,te):(te=m(te,ue),te.return=oe,te)}function Be(oe,te,ue){if(typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint")return te=Fp(""+te,oe.mode,ue),te.return=oe,te;if(typeof te=="object"&&te!==null){switch(te.$$typeof){case Lf:return ue=Pf(te.type,te.key,te.props,null,oe.mode,ue),Xt(ue,te),ue.return=oe,ue;case gl:return te=zp(te,oe.mode,ue),te.return=oe,te;case Aa:return te=he(te),Be(oe,te,ue)}if(Nf(te)||p(te))return te=mo(te,oe.mode,ue,null),te.return=oe,te;if(typeof te.then=="function")return Be(oe,ct(te),ue);if(te.$$typeof===Js)return Be(oe,Ae(oe,te),ue);bn(oe,te)}return null}function $e(oe,te,ue,Ie){var ut=te!==null?te.key:null;if(typeof ue=="string"&&ue!==""||typeof ue=="number"||typeof ue=="bigint")return ut!==null?null:X(oe,te,""+ue,Ie);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case Lf:return ue.key===ut?le(oe,te,ue,Ie):null;case gl:return ue.key===ut?be(oe,te,ue,Ie):null;case Aa:return ue=he(ue),$e(oe,te,ue,Ie)}if(Nf(ue)||p(ue))return ut!==null?null:Re(oe,te,ue,Ie,null);if(typeof ue.then=="function")return $e(oe,te,ct(ue),Ie);if(ue.$$typeof===Js)return $e(oe,te,Ae(oe,ue),Ie);bn(oe,ue)}return null}function Pt(oe,te,ue,Ie,ut){if(typeof Ie=="string"&&Ie!==""||typeof Ie=="number"||typeof Ie=="bigint")return oe=oe.get(ue)||null,X(te,oe,""+Ie,ut);if(typeof Ie=="object"&&Ie!==null){switch(Ie.$$typeof){case Lf:return oe=oe.get(Ie.key===null?ue:Ie.key)||null,le(te,oe,Ie,ut);case gl:return oe=oe.get(Ie.key===null?ue:Ie.key)||null,be(te,oe,Ie,ut);case Aa:return Ie=he(Ie),Pt(oe,te,ue,Ie,ut)}if(Nf(Ie)||p(Ie))return oe=oe.get(ue)||null,Re(te,oe,Ie,ut,null);if(typeof Ie.then=="function")return Pt(oe,te,ue,ct(Ie),ut);if(Ie.$$typeof===Js)return Pt(oe,te,ue,Ae(te,Ie),ut);bn(te,Ie)}return null}function Yt(oe,te,ue,Ie){for(var ut=null,In=null,ft=te,Zt=te=0,Qn=null;ft!==null&&Zt<ue.length;Zt++){ft.index>Zt?(Qn=ft,ft=null):Qn=ft.sibling;var Wt=$e(oe,ft,ue[Zt],Ie);if(Wt===null){ft===null&&(ft=Qn);break}i&&ft&&Wt.alternate===null&&a(oe,ft),te=x(Wt,te,Zt),In===null?ut=Wt:In.sibling=Wt,In=Wt,ft=Qn}if(Zt===ue.length)return u(oe,ft),Et&&I(oe,Zt),ut;if(ft===null){for(;Zt<ue.length;Zt++)ft=Be(oe,ue[Zt],Ie),ft!==null&&(te=x(ft,te,Zt),In===null?ut=ft:In.sibling=ft,In=ft);return Et&&I(oe,Zt),ut}for(ft=f(ft);Zt<ue.length;Zt++)Qn=Pt(ft,oe,Zt,ue[Zt],Ie),Qn!==null&&(i&&(Wt=Qn.alternate,Wt!==null&&ft.delete(Wt.key===null?Zt:Wt.key)),te=x(Qn,te,Zt),In===null?ut=Qn:In.sibling=Qn,In=Qn);return i&&ft.forEach(function(Fa){return a(oe,Fa)}),Et&&I(oe,Zt),ut}function Oa(oe,te,ue,Ie){if(ue==null)throw Error(r(151));for(var ut=null,In=null,ft=te,Zt=te=0,Qn=null,Wt=ue.next();ft!==null&&!Wt.done;Zt++,Wt=ue.next()){ft.index>Zt?(Qn=ft,ft=null):Qn=ft.sibling;var Fa=$e(oe,ft,Wt.value,Ie);if(Fa===null){ft===null&&(ft=Qn);break}i&&ft&&Fa.alternate===null&&a(oe,ft),te=x(Fa,te,Zt),In===null?ut=Fa:In.sibling=Fa,In=Fa,ft=Qn}if(Wt.done)return u(oe,ft),Et&&I(oe,Zt),ut;if(ft===null){for(;!Wt.done;Zt++,Wt=ue.next())Wt=Be(oe,Wt.value,Ie),Wt!==null&&(te=x(Wt,te,Zt),In===null?ut=Wt:In.sibling=Wt,In=Wt);return Et&&I(oe,Zt),ut}for(ft=f(ft);!Wt.done;Zt++,Wt=ue.next())Wt=Pt(ft,oe,Zt,Wt.value,Ie),Wt!==null&&(i&&(Qn=Wt.alternate,Qn!==null&&ft.delete(Qn.key===null?Zt:Qn.key)),te=x(Wt,te,Zt),In===null?ut=Wt:In.sibling=Wt,In=Wt);return i&&ft.forEach(function(iA){return a(oe,iA)}),Et&&I(oe,Zt),ut}function Ao(oe,te,ue,Ie){if(typeof ue=="object"&&ue!==null&&ue.type===_l&&ue.key===null&&ue.props.ref===void 0&&(ue=ue.props.children),typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case Lf:e:{for(var ut=ue.key;te!==null;){if(te.key===ut){if(ut=ue.type,ut===_l){if(te.tag===7){u(oe,te.sibling),Ie=m(te,ue.props.children),Xt(Ie,ue),Ie.return=oe,oe=Ie;break e}}else if(te.elementType===ut||typeof ut=="object"&&ut!==null&&ut.$$typeof===Aa&&he(ut)===te.type){u(oe,te.sibling),Ie=m(te,ue.props),Xt(Ie,ue),Ie.return=oe,oe=Ie;break e}u(oe,te);break}else a(oe,te);te=te.sibling}ue.type===_l?(Ie=mo(ue.props.children,oe.mode,Ie,ue.key),Xt(Ie,ue),Ie.return=oe,oe=Ie):(Ie=Pf(ue.type,ue.key,ue.props,null,oe.mode,Ie),Xt(Ie,ue),Ie.return=oe,oe=Ie)}return L(oe);case gl:e:{for(ut=ue.key;te!==null;){if(te.key===ut)if(te.tag===4&&te.stateNode.containerInfo===ue.containerInfo&&te.stateNode.implementation===ue.implementation){u(oe,te.sibling),Ie=m(te,ue.children||[]),Ie.return=oe,oe=Ie;break e}else{u(oe,te);break}else a(oe,te);te=te.sibling}Ie=zp(ue,oe.mode,Ie),Ie.return=oe,oe=Ie}return L(oe);case Aa:return ue=he(ue),Ao(oe,te,ue,Ie)}if(Nf(ue))return Yt(oe,te,ue,Ie);if(p(ue)){if(ut=p(ue),typeof ut!="function")throw Error(r(150));return ue=ut.call(ue),Oa(oe,te,ue,Ie)}if(typeof ue.then=="function")return Ao(oe,te,ct(ue),Ie);if(ue.$$typeof===Js)return Ao(oe,te,Ae(oe,ue),Ie);bn(oe,ue)}return typeof ue=="string"&&ue!==""||typeof ue=="number"||typeof ue=="bigint"?(ue=""+ue,te!==null&&te.tag===6?(u(oe,te.sibling),Ie=m(te,ue),Ie.return=oe,oe=Ie):(u(oe,te),Ie=Fp(ue,oe.mode,Ie),Ie.return=oe,oe=Ie),L(oe)):u(oe,te)}return function(oe,te,ue,Ie){try{Ku=0;var ut=Ao(oe,te,ue,Ie);return Rl=null,ut}catch(ft){if(ft===Al||ft===Wf)throw ft;var In=t(29,ft,null,oe.mode);return In.lanes=Ie,In.return=oe,In}finally{}}}function $t(){for(var i=Cl,a=fm=Cl=0;a<i;){var u=$r[a];$r[a++]=null;var f=$r[a];$r[a++]=null;var m=$r[a];$r[a++]=null;var x=$r[a];if($r[a++]=null,f!==null&&m!==null){var L=f.pending;L===null?m.next=m:(m.next=L.next,L.next=m),f.pending=m}x!==0&&ii(u,m,x)}}function Ht(i,a,u,f){$r[Cl++]=i,$r[Cl++]=a,$r[Cl++]=u,$r[Cl++]=f,fm|=f,i.lanes|=f,i=i.alternate,i!==null&&(i.lanes|=f)}function An(i,a,u,f){return Ht(i,a,u,f),ui(i)}function Gt(i,a){return Ht(i,null,null,a),ui(i)}function ii(i,a,u){i.lanes|=u;var f=i.alternate;f!==null&&(f.lanes|=u);for(var m=!1,x=i.return;x!==null;)x.childLanes|=u,f=x.alternate,f!==null&&(f.childLanes|=u),x.tag===22&&(i=x.stateNode,i===null||i._visibility&1||(m=!0)),i=x,x=x.return;return i.tag===3?(x=i.stateNode,m&&a!==null&&(m=31-gr(u),i=x.hiddenUpdates,f=i[m],f===null?i[m]=[a]:f.push(a),a.lane=u|536870912),x):null}function ui(i){if(50<tc)throw tc=0,sd=null,Error(r(185));for(var a=i.return;a!==null;)i=a,a=i.return;return i.tag===3?i.stateNode:null}function _n(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Mn(i,a){i=i.updateQueue,a.updateQueue===i&&(a.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,callbacks:null})}function an(i){return{lane:i,tag:0,payload:null,callback:null,next:null}}function kn(i,a,u){var f=i.updateQueue;if(f===null)return null;if(f=f.shared,(Dt&2)!==0){var m=f.pending;return m===null?a.next=a:(a.next=m.next,m.next=a),f.pending=a,a=ui(i),ii(i,null,u),a}return Ht(i,f,a,u),ui(i)}function kr(i,a,u){if(a=a.updateQueue,a!==null&&(a=a.shared,(u&4194048)!==0)){var f=a.lanes;f&=i.pendingLanes,u|=f,a.lanes=u,U(i,u)}}function Rn(i,a){var u=i.updateQueue,f=i.alternate;if(f!==null&&(f=f.updateQueue,u===f)){var m=null,x=null;if(u=u.firstBaseUpdate,u!==null){do{var L={lane:u.lane,tag:u.tag,payload:u.payload,callback:null,next:null};x===null?m=x=L:x=x.next=L,u=u.next}while(u!==null);x===null?m=x=a:x=x.next=a}else m=x=a;u={baseState:f.baseState,firstBaseUpdate:m,lastBaseUpdate:x,shared:f.shared,callbacks:f.callbacks},i.updateQueue=u;return}i=u.lastBaseUpdate,i===null?u.firstBaseUpdate=a:i.next=a,u.lastBaseUpdate=a}function on(){if(dm){var i=wl;if(i!==null)throw i}}function ci(i,a,u,f){dm=!1;var m=i.updateQueue;La=!1;var x=m.firstBaseUpdate,L=m.lastBaseUpdate,X=m.shared.pending;if(X!==null){m.shared.pending=null;var le=X,be=le.next;le.next=null,L===null?x=be:L.next=be,L=le;var Re=i.alternate;Re!==null&&(Re=Re.updateQueue,X=Re.lastBaseUpdate,X!==L&&(X===null?Re.firstBaseUpdate=be:X.next=be,Re.lastBaseUpdate=le))}if(x!==null){var Be=m.baseState;L=0,Re=be=le=null,X=x;do{var $e=X.lane&-536870913,Pt=$e!==X.lane;if(Pt?(zt&$e)===$e:(f&$e)===$e){$e!==0&&$e===xo&&(dm=!0),Re!==null&&(Re=Re.next={lane:0,tag:X.tag,payload:X.payload,callback:null,next:null});e:{var Yt=i,Oa=X;$e=a;var Ao=u;switch(Oa.tag){case 1:if(Yt=Oa.payload,typeof Yt=="function"){Be=Yt.call(Ao,Be,$e);break e}Be=Yt;break e;case 3:Yt.flags=Yt.flags&-65537|128;case 0:if(Yt=Oa.payload,$e=typeof Yt=="function"?Yt.call(Ao,Be,$e):Yt,$e==null)break e;Be=Bp({},Be,$e);break e;case 2:La=!0}}$e=X.callback,$e!==null&&(i.flags|=64,Pt&&(i.flags|=8192),Pt=m.callbacks,Pt===null?m.callbacks=[$e]:Pt.push($e))}else Pt={lane:$e,tag:X.tag,payload:X.payload,callback:X.callback,next:null},Re===null?(be=Re=Pt,le=Be):Re=Re.next=Pt,L|=$e;if(X=X.next,X===null){if(X=m.shared.pending,X===null)break;Pt=X,X=Pt.next,Pt.next=null,m.lastBaseUpdate=Pt,m.shared.pending=null}}while(!0);Re===null&&(le=Be),m.baseState=le,m.firstBaseUpdate=be,m.lastBaseUpdate=Re,x===null&&(m.shared.lanes=0),Ia|=L,i.lanes=L,i.memoizedState=Be}}function ba(i,a){if(typeof i!="function")throw Error(r(191,i));i.call(a)}function ho(i,a){var u=i.callbacks;if(u!==null)for(i.callbacks=null,i=0;i<u.length;i++)ba(u[i],a)}function ss(i,a){i=na,b(Yf,i),b(Na,a),na=i|a.baseLanes}function D(){b(Yf,na),b(Na,Na.current)}function Y(){na=Yf.current,g(Na),g(Yf)}function se(i){var a=i.alternate;b(Ti,Ti.current&1),b(Ei,i),Gi===null&&(a===null||Na.current!==null||a.memoizedState!==null)&&(Gi=i)}function ee(i){b(Ti,Ti.current),b(Ei,i),Gi===null&&(Gi=i)}function re(i){i.tag===22?(b(Ti,Ti.current),b(Ei,i),Gi===null&&(Gi=i)):Ue()}function Ue(){b(Ti,Ti.current),b(Ei,Ei.current)}function He(i){g(Ei),Gi===i&&(Gi=null),g(Ti)}function Fe(i,a){b(Ei,Ei.current),b(Ti,a)}function Ge(i){g(Ti),g(Ei),Gi===i&&(Gi=null)}function et(i){for(var a=i;a!==null;){if(a.tag===13){var u=a.memoizedState;if(u!==null&&(u=u.dehydrated,u===null||Jp(u)||Qp(u)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}function Ke(){throw Error(r(321))}function yt(i,a){if(a===null)return!1;for(var u=0;u<a.length&&u<i.length;u++)if(!vr(i[u],a[u]))return!1;return!0}function Ze(i,a,u,f,m,x){return ta=x,gt=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,lt.H=i===null||i.memoizedState===null?AS:RS,Mo=!1,x=u(f,m),Mo=!1,Pl&&(x=Cn(a,u,f,m)),Mt(i),x}function Mt(i){lt.H=Kf;var a=un!==null&&un.next!==null;if(ta=0,Kn=un=gt=null,qf=!1,Zu=0,Ll=null,a)throw Error(r(300));i===null||Zn||(i=i.dependencies,i!==null&&Ft(i)&&(Zn=!0))}function Cn(i,a,u,f){gt=i;var m=0;do{if(Pl&&(Ll=null),Zu=0,Pl=!1,25<=m)throw Error(r(301));if(m+=1,Kn=un=null,i.updateQueue!=null){var x=i.updateQueue;x.lastEffect=null,x.events=null,x.stores=null,x.memoCache!=null&&(x.memoCache.index=0)}lt.H=eA,x=a(u,f)}while(Pl);return x}function ln(){var i=lt.H,a=i.useState()[0];return a=typeof a.then=="function"?Bn(a):a,i=i.useState()[0],(un!==null?un.memoizedState:null)!==i&&(gt.flags|=1024),a}function Qt(){var i=$f!==0;return $f=0,i}function $n(i,a,u){a.updateQueue=i.updateQueue,a.flags&=-2053,i.lanes&=~u}function Je(i){if(qf){for(i=i.memoizedState;i!==null;){var a=i.queue;a!==null&&(a.pending=null),i=i.next}qf=!1}ta=0,Kn=un=gt=null,Pl=!1,Zu=$f=0,Ll=null}function jt(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Kn===null?gt.memoizedState=Kn=i:Kn=Kn.next=i,Kn}function at(){if(un===null){var i=gt.alternate;i=i!==null?i.memoizedState:null}else i=un.next;var a=Kn===null?gt.memoizedState:Kn.next;if(a!==null)Kn=a,un=i;else{if(i===null)throw gt.alternate===null?Error(r(467)):Error(r(310));un=i,i={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},Kn===null?gt.memoizedState=Kn=i:Kn=Kn.next=i}return Kn}function Br(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bn(i){var a=Zu;return Zu+=1,Ll===null&&(Ll=[]),i=Oe(Ll,i,a),a=gt,(Kn===null?a.memoizedState:Kn.next)===null&&(a=a.alternate,lt.H=a===null||a.memoizedState===null?AS:RS),i}function $s(i){if(i!==null&&typeof i=="object"){if(typeof i.then=="function")return Bn(i);if(i.$$typeof===jE)return;if(i.$$typeof===Js)return nt(i)}throw Error(r(438,String(i)))}function Hr(i){var a=null,u=gt.updateQueue;if(u!==null&&(a=u.memoCache),a==null){var f=gt.alternate;f!==null&&(f=f.updateQueue,f!==null&&(f=f.memoCache,f!=null&&(a={data:f.data.map(function(m){return m.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),u===null&&(u=Br(),gt.updateQueue=u),u.memoCache=a,u=a.data[a.index],u===void 0)for(u=a.data[a.index]=Array(i),f=0;f<i;f++)u[f]=QE;return a.index++,u}function xi(i,a){return typeof a=="function"?a(i):a}function Ct(i){var a=at();return Wn(a,un,i)}function Wn(i,a,u){var f=i.queue;if(f===null)throw Error(r(311));f.lastRenderedReducer=u;var m=i.baseQueue,x=f.pending;if(x!==null){if(m!==null){var L=m.next;m.next=x.next,x.next=L}a.baseQueue=m=x,f.pending=null}if(x=i.baseState,m===null)i.memoizedState=x;else{a=m.next;var X=L=null,le=null,be=a,Re=!1;do{var Be=be.lane&-536870913;if(Be!==be.lane?(zt&Be)===Be:(ta&Be)===Be){var $e=be.revertLane;if($e===0)le!==null&&(le=le.next={lane:0,revertLane:0,gesture:null,action:be.action,hasEagerState:be.hasEagerState,eagerState:be.eagerState,next:null}),Be===xo&&(Re=!0);else if((ta&$e)===$e){be=be.next,$e===xo&&(Re=!0);continue}else Be={lane:0,revertLane:be.revertLane,gesture:null,action:be.action,hasEagerState:be.hasEagerState,eagerState:be.eagerState,next:null},le===null?(X=le=Be,L=x):le=le.next=Be,gt.lanes|=$e,Ia|=$e;Be=be.action,Mo&&u(x,Be),x=be.hasEagerState?be.eagerState:u(x,Be)}else $e={lane:Be,revertLane:be.revertLane,gesture:be.gesture,action:be.action,hasEagerState:be.hasEagerState,eagerState:be.eagerState,next:null},le===null?(X=le=$e,L=x):le=le.next=$e,gt.lanes|=Be,Ia|=Be;be=be.next}while(be!==null&&be!==a);if(le===null?L=x:le.next=X,!vr(x,i.memoizedState)&&(Zn=!0,Re&&(u=wl,u!==null)))throw u;i.memoizedState=x,i.baseState=L,i.baseQueue=le,f.lastRenderedState=x}return m===null&&(f.lanes=0),[i.memoizedState,f.dispatch]}function Hi(i){var a=at(),u=a.queue;if(u===null)throw Error(r(311));u.lastRenderedReducer=i;var f=u.dispatch,m=u.pending,x=a.memoizedState;if(m!==null){u.pending=null;var L=m=m.next;do x=i(x,L.action),L=L.next;while(L!==m);vr(x,a.memoizedState)||(Zn=!0),a.memoizedState=x,a.baseQueue===null&&(a.baseState=x),u.lastRenderedState=x}return[x,f]}function vn(i,a,u){var f=gt,m=at(),x=Et;if(x){if(u===void 0)throw Error(r(407));u=u()}else u=a();var L=!vr((un||m).memoizedState,u);if(L&&(m.memoizedState=u,Zn=!0),m=m.queue,Xh(Lu.bind(null,f,m,i),[i]),i=m.getSnapshot!==a||L||Kn!==null&&(Kn.memoizedState.tag&1)!==0,ll(i?9:8,{destroy:void 0},Gr.bind(null,f,m,u,a),null),i){if(f.flags|=2048,hn===null)throw Error(r(349));x||(ta&127)!==0||Xn(f,a,u)}return u}function Xn(i,a,u){i.flags|=16384,i={getSnapshot:a,value:u},a=gt.updateQueue,a===null?(a=Br(),gt.updateQueue=a,a.stores=[i]):(u=a.stores,u===null?a.stores=[i]:u.push(i))}function Gr(i,a,u,f){a.value=u,a.getSnapshot=f,Q_(a)&&j_(i)}function Lu(i,a,u){return u(function(){Q_(a)&&j_(i)})}function Q_(i){var a=i.getSnapshot;i=i.value;try{var u=a();return!vr(i,u)}catch{return!0}}function j_(i){var a=Gt(i,2);a!==null&&Ji(a,i,2)}function Vh(i){var a=jt();if(typeof i=="function"){var u=i;if(i=u(),Mo){k(!0);try{u()}finally{k(!1)}}}return a.memoizedState=a.baseState=i,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xi,lastRenderedState:i},a}function ev(i,a,u,f){return i.baseState=u,Wn(i,un,typeof f=="function"?f:xi)}function ME(i,a,u,f,m){if(pf(i))throw Error(r(485));if(i=a.action,i!==null){var x={payload:m,action:i,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(L){x.listeners.push(L)}};lt.T!==null?u(!0):x.isTransition=!1,f(x),u=a.pending,u===null?(x.next=a.pending=x,tv(a,x)):(x.next=u.next,a.pending=u.next=x)}}function tv(i,a){var u=a.action,f=a.payload,m=i.state;if(a.isTransition){var x=lt.T,L={};L.types=x!==null?x.types:null,lt.T=L;try{var X=u(m,f),le=lt.S;le!==null&&le(L,X),nv(i,a,X)}catch(be){Wh(i,a,be)}finally{x!==null&&L.types!==null&&(x.types=L.types),lt.T=x}}else try{x=u(m,f),nv(i,a,x)}catch(be){Wh(i,a,be)}}function nv(i,a,u){u!==null&&typeof u=="object"&&typeof u.then=="function"?u.then(function(f){iv(i,a,f)},function(f){return Wh(i,a,f)}):iv(i,a,u)}function iv(i,a,u){a.status="fulfilled",a.value=u,rv(a),i.state=u,a=i.pending,a!==null&&(u=a.next,u===a?i.pending=null:(u=u.next,a.next=u,tv(i,u)))}function Wh(i,a,u){var f=i.pending;if(i.pending=null,f!==null){f=f.next;do a.status="rejected",a.reason=u,rv(a),a=a.next;while(a!==f)}i.action=null}function rv(i){i=i.listeners;for(var a=0;a<i.length;a++)(0,i[a])()}function sv(i,a){return a}function av(i,a){if(Et){var u=hn.formState;if(u!==null){e:{var f=gt;if(Et){if(En){var m=sw(En,qr);if(m){En=cS(m),f=aw(m);break e}}Ye(f)}f=!1}f&&(a=u[0])}}u=jt(),u.memoizedState=u.baseState=a,f={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sv,lastRenderedState:a},u.queue=f,u=Ev.bind(null,gt,f),f.dispatch=u,f=Vh(!1);var x=Kh.bind(null,gt,!1,f.queue);return f=jt(),m={state:a,dispatch:null,action:i,pending:null},f.queue=m,u=ME.bind(null,gt,m,x,u),m.dispatch=u,f.memoizedState=i,[a,u,!1]}function ov(i){var a=at();return lv(a,un,i)}function lv(i,a,u){if(a=Wn(i,a,sv)[0],i=Ct(xi)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var f=Bn(a)}catch(L){throw L===Al?Wf:L}else f=a;a=at();var m=a.queue,x=m.dispatch;return u!==a.memoizedState&&(gt.flags|=2048,ll(9,{destroy:void 0},EE.bind(null,m,u),null)),[f,x,i]}function EE(i,a){i.action=a}function uv(i){var a=at(),u=un;if(u!==null)return lv(a,u,i);at(),a=a.memoizedState,u=at();var f=u.queue.dispatch;return u.memoizedState=i,[a,f,!1]}function ll(i,a,u,f){return i={tag:i,create:u,deps:f,inst:a,next:null},a=gt.updateQueue,a===null&&(a=Br(),gt.updateQueue=a),u=a.lastEffect,u===null?a.lastEffect=i.next=i:(f=u.next,u.next=i,i.next=f,a.lastEffect=i),i}function cv(){return at().memoizedState}function df(i,a,u,f){var m=jt();gt.flags|=i,m.memoizedState=ll(1|a,{destroy:void 0},u,f===void 0?null:f)}function hf(i,a,u,f){var m=at();f=f===void 0?null:f;var x=m.memoizedState.inst;un!==null&&f!==null&&yt(f,un.memoizedState.deps)?m.memoizedState=ll(a,x,u,f):(gt.flags|=i,m.memoizedState=ll(1|a,x,u,f))}function fv(i,a){df(8390656,8,i,a)}function Xh(i,a){hf(2048,8,i,a)}function TE(i){gt.flags|=4;var a=gt.updateQueue;if(a===null)a=Br(),gt.updateQueue=a,a.events=[i];else{var u=a.events;u===null?a.events=[i]:u.push(i)}}function dv(i){var a=at().memoizedState;return TE({ref:a,nextImpl:i}),function(){if((Dt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}function hv(i,a){return hf(4,2,i,a)}function pv(i,a){return hf(4,4,i,a)}function mv(i,a){if(typeof a=="function"){i=i();var u=a(i);return function(){typeof u=="function"?u():a(null)}}if(a!=null)return i=i(),a.current=i,function(){a.current=null}}function gv(i,a,u){u=u!=null?u.concat([i]):null,hf(4,4,mv.bind(null,a,i),u)}function Yh(){}function _v(i,a){var u=at();a=a===void 0?null:a;var f=u.memoizedState;return a!==null&&yt(a,f[1])?f[0]:(u.memoizedState=[i,a],i)}function vv(i,a){var u=at();a=a===void 0?null:a;var f=u.memoizedState;if(a!==null&&yt(a,f[1]))return f[0];if(f=i(),Mo){k(!0);try{i()}finally{k(!1)}}return u.memoizedState=[f,a],f}function qh(i,a,u){return u===void 0||(ta&1073741824)!==0&&(zt&261930)===0?i.memoizedState=a:(i.memoizedState=u,i=Ex(),gt.lanes|=i,Ia|=i,u)}function xv(i,a,u,f){return vr(u,a)?u:Na.current!==null?(i=qh(i,u,f),vr(i,a)||(Zn=!0),i):(ta&106)===0||(ta&1073741824)!==0&&(zt&261930)===0?(Zn=!0,i.memoizedState=u):(i=Ex(),gt.lanes|=i,Ia|=i,a)}function Sv(i,a,u,f,m){var x=Qs();fi(x!==0&&8>x?x:8);var L=lt.T,X={};X.types=L!==null?L.types:null,lt.T=X,Kh(i,!1,a,u);try{var le=m(),be=lt.S;if(be!==null&&be(X,le),le!==null&&typeof le=="object"&&typeof le.then=="function"){var Re=Ee(le,f);Nu(i,a,Re,pr(i))}else Nu(i,a,f,pr(i))}catch(Be){Nu(i,a,{then:function(){},status:"rejected",reason:Be},pr())}finally{fi(x),L!==null&&X.types!==null&&(L.types=X.types),lt.T=L}}function yv(i){var a=i.memoizedState;if(a!==null)return a;a={memoizedState:vl,baseState:vl,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xi,lastRenderedState:vl},next:null};var u={};return a.next={memoizedState:u,baseState:u,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xi,lastRenderedState:u},next:null},i.memoizedState=a,i=i.alternate,i!==null&&(i.memoizedState=a),a}function $h(){return nt(js)}function bv(){return at().memoizedState}function Mv(){return at().memoizedState}function wE(i){for(var a=i.return;a!==null;){switch(a.tag){case 24:case 3:var u=pr();i=an(u);var f=kn(a,i,u);f!==null&&(Ji(f,a,u),kr(f,a,u)),a={cache:je()},i.payload=a;return}a=a.return}}function AE(i,a,u){var f=pr();u={lane:f,revertLane:0,gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null},pf(i)?Tv(a,u):(u=An(i,a,u,f),u!==null&&(Ji(u,i,f),wv(u,a,f)))}function Ev(i,a,u){var f=pr();Nu(i,a,u,f)}function Nu(i,a,u,f){var m={lane:f,revertLane:0,gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null};if(pf(i))Tv(a,m);else{var x=i.alternate;if(i.lanes===0&&(x===null||x.lanes===0)&&(x=a.lastRenderedReducer,x!==null))try{var L=a.lastRenderedState,X=x(L,u);if(m.hasEagerState=!0,m.eagerState=X,vr(X,L))return Ht(i,a,m,0),hn===null&&$t(),!1}catch{}finally{}if(u=An(i,a,m,f),u!==null)return Ji(u,i,f),wv(u,a,f),!0}return!1}function Kh(i,a,u,f){if(f={lane:2,revertLane:de(),gesture:null,action:f,hasEagerState:!1,eagerState:null,next:null},pf(i)){if(a)throw Error(r(479))}else a=An(i,u,f,2),a!==null&&Ji(a,i,2)}function pf(i){var a=i.alternate;return i===gt||a!==null&&a===gt}function Tv(i,a){Pl=qf=!0;var u=i.pending;u===null?a.next=a:(a.next=u.next,u.next=a),i.pending=a}function wv(i,a,u){if((u&4194048)!==0){var f=a.lanes;f&=i.pendingLanes,u|=f,a.lanes=u,U(i,u)}}function Zh(i,a,u,f){a=i.memoizedState,u=u(f,a),u=u==null?a:Bp({},a,u),i.memoizedState=u,i.lanes===0&&(i.updateQueue.baseState=u)}function Av(i,a,u,f,m,x,L){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(f,x,L):a.prototype&&a.prototype.isPureReactComponent?!ve(u,f)||!ve(m,x):!0}function Rv(i,a,u,f){i=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(u,f),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(u,f),a.state!==i&&hm.enqueueReplaceState(a,a.state,null)}function po(i,a){var u=a;if("ref"in a){u={};for(var f in a)f!=="ref"&&(u[f]=a[f])}if(i=i.defaultProps){u===a&&(u=Bp({},u));for(var m in i)u[m]===void 0&&(u[m]=i[m])}return u}function mf(i,a){try{var u=i.onUncaughtError;u(a.value,{componentStack:a.stack})}catch(f){setTimeout(function(){throw f})}}function Cv(i,a,u){try{var f=i.onCaughtError;f(u.value,{componentStack:u.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(m){setTimeout(function(){throw m})}}function Jh(i,a,u){return u=an(u),u.tag=3,u.payload={element:null},u.callback=function(){mf(i,a)},u}function Pv(i){return i=an(i),i.tag=3,i}function Lv(i,a,u,f){var m=u.type.getDerivedStateFromError;if(typeof m=="function"){var x=f.value;i.payload=function(){return m(x)},i.callback=function(){Cv(a,u,f)}}var L=u.stateNode;L!==null&&typeof L.componentDidCatch=="function"&&(i.callback=function(){Cv(a,u,f),typeof m!="function"&&(Ua===null?Ua=new Set([this]):Ua.add(this));var X=f.stack;this.componentDidCatch(f.value,{componentStack:X!==null?X:""})})}function RE(i,a,u,f,m){if(u.flags|=32768,f!==null&&typeof f=="object"&&typeof f.then=="function"){if(a=u.alternate,a!==null&&q(a,u,m,!0),u=Ei.current,u!==null){switch(u.tag){case 31:case 13:case 19:return Gi===null?Rf():u.alternate===null&&Hn===0&&(Hn=3),u.flags&=-257,u.flags|=65536,u.lanes=m,f===Xf?u.flags|=16384:(a=u.updateQueue,a===null?u.updateQueue=new Set([f]):a.add(f),Up(i,f,m)),!1;case 22:return u.flags|=65536,f===Xf?u.flags|=16384:(a=u.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([f])},u.updateQueue=a):(u=a.retryQueue,u===null?a.retryQueue=new Set([f]):u.add(f)),Up(i,f,m)),!1}throw Error(r(435,u.tag))}return Up(i,f,m),Rf(),!1}if(Et)return a=Ei.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=m,f!==am&&(i=Error(r(422),{cause:f}),gn(We(i,u)))):(f!==am&&(a=Error(r(423),{cause:f}),gn(We(a,u))),i=i.current.alternate,i.flags|=65536,m&=-m,i.lanes|=m,f=We(f,u),m=Jh(i.stateNode,f,m),Rn(i,m),Hn!==4&&(Hn=2)),!1;var x=Error(r(520),{cause:f});if(x=We(x,u),ju===null?ju=[x]:ju.push(x),Hn!==4&&(Hn=2),a===null)return!0;f=We(f,u),u=a;do{switch(u.tag){case 3:return u.flags|=65536,i=m&-m,u.lanes|=i,i=Jh(u.stateNode,f,i),Rn(u,i),!1;case 1:if(a=u.type,x=u.stateNode,(u.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Ua===null||!Ua.has(x))))return u.flags|=65536,m&=-m,u.lanes|=m,m=Pv(m),Lv(m,i,u,f),Rn(u,m),!1;break;case 22:if(u.memoizedState!==null)return u.flags|=65536,!1}u=u.return}while(u!==null);return!1}function ri(i,a,u,f){a.child=i===null?wS(a,null,u,f):bo(a,i.child,u,f)}function Nv(i,a,u,f,m){u=u.render;var x=a.ref;if("ref"in f){var L={};for(var X in f)X!=="ref"&&(L[X]=f[X])}else L=f;return vt(a),f=Ze(i,a,u,L,x,m),X=Qt(),i!==null&&!Zn?($n(i,a,m),Ks(i,a,m)):(Et&&X&&fe(a),a.flags|=1,ri(i,a,f,m),a.child)}function Dv(i,a,u,f,m){if(i===null){var x=u.type;return typeof x=="function"&&!Op(x)&&x.defaultProps===void 0&&u.compare===null?(a.tag=15,a.type=x,Iv(i,a,x,f,m)):(i=Pf(u.type,null,f,a,a.mode,m),i.ref=a.ref,i.return=a,a.child=i)}if(x=i.child,!rp(i,m)){var L=x.memoizedProps;if(u=u.compare,u=u!==null?u:ve,u(L,f)&&i.ref===a.ref)return Ks(i,a,m)}return a.flags|=1,i=Zs(x,f),i.ref=a.ref,i.return=a,a.child=i}function Iv(i,a,u,f,m){if(i!==null){var x=i.memoizedProps;if(ve(x,f)&&i.ref===a.ref)if(Zn=!1,a.pendingProps=f=x,rp(i,m))(i.flags&131072)!==0&&(Zn=!0);else return a.lanes=i.lanes,Ks(i,a,m)}return Qh(i,a,u,f,m)}function Uv(i,a,u,f){var m=f.children,x=i!==null?i.memoizedState:null;if(i===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),f.mode==="hidden"){if((a.flags&128)!==0){if(x=x!==null?x.baseLanes|u:u,i!==null){for(f=a.child=i.child,m=0;f!==null;)m=m|f.lanes|f.childLanes,f=f.sibling;f=m&~x}else f=0,a.child=null;return Ov(i,a,x,u,f)}if((u&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},i!==null&&Me(a,x!==null?x.cachePool:null),x!==null?ss(a,x):D(),re(a);else return f=a.lanes=536870912,Ov(i,a,x!==null?x.baseLanes|u:u,u,f)}else x!==null?(Me(a,x.cachePool),ss(a,x),Ue(),a.memoizedState=null):(i!==null&&Me(a,null),D(),Ue());return ri(i,a,m,u),a.child}function Du(i,a){return i!==null&&i.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function Ov(i,a,u,f,m){var x=Pe();return x=x===null?null:{parent:Ts?Nn._currentValue:Nn._currentValue2,pool:x},a.memoizedState={baseLanes:u,cachePool:x},i!==null&&Me(a,null),D(),re(a),i!==null&&q(i,a,f,!0),a.childLanes=m,null}function gf(i,a){return a=_f({mode:a.mode,children:a.children},i.mode),a.ref=i.ref,i.child=a,a.return=i,a}function Fv(i,a,u){return bo(a,i.child,null,u),i=gf(a,a.pendingProps),i.flags|=2,He(a),a.memoizedState=null,i}function CE(i,a,u){var f=a.pendingProps,m=(a.flags&128)!==0;if(a.flags&=-129,i===null){if(Et){if(f.mode==="hidden")return i=gf(a,f),a.lanes=536870912,i.memoizedState={baseLanes:0,cachePool:null},Du(null,i);if(ee(a),(i=En)?(i=mw(i,qr),i!==null&&(a.memoizedState={dehydrated:i,treeContext:Ra!==null?{id:As,overflow:Rs}:null,retryLane:536870912,hydrationErrors:null},u=Bx(i),u.return=a,a.child=u,di=a,En=null)):i=null,i===null)throw Ye(a);return a.lanes=536870912,null}return gf(a,f)}var x=i.memoizedState;if(x!==null){var L=x.dehydrated;if(ee(a),m)if(a.flags&256)a.flags&=-257,a=Fv(i,a,u);else if(a.memoizedState!==null)a.child=i.child,a.flags|=128,a=null;else throw Error(r(558));else if(Zn||q(i,a,u,!1),m=(u&i.childLanes)!==0,Zn||m){if(Na.current===null){if(f=hn,f!==null&&(L=H(f,u),L!==0&&L!==x.retryLane))throw x.retryLane=L,Gt(i,L),Ji(f,i,L),pm;Rf()}a=Fv(i,a,u)}else i=x.treeContext,bi&&(En=cw(L),di=a,Et=!0,Pa=null,qr=!1,i!==null&&Se(a,i)),a=gf(a,f),a.flags|=134221824;return a}return i=Zs(i.child,{mode:f.mode,children:f.children}),i.ref=a.ref,a.child=i,i.return=a,i}function ul(i,a){var u=a.ref;if(u===null)i!==null&&i.ref!==null&&(a.flags|=4194816);else{if(typeof u!="function"&&typeof u!="object")throw Error(r(284));(i===null||i.ref!==u)&&(a.flags|=4194816)}}function Qh(i,a,u,f,m){return vt(a),u=Ze(i,a,u,f,void 0,m),f=Qt(),i!==null&&!Zn?($n(i,a,m),Ks(i,a,m)):(Et&&f&&fe(a),a.flags|=1,ri(i,a,u,m),a.child)}function zv(i,a,u,f,m,x){return vt(a),a.updateQueue=null,u=Cn(a,f,u,m),Mt(i),f=Qt(),i!==null&&!Zn?($n(i,a,x),Ks(i,a,x)):(Et&&f&&fe(a),a.flags|=1,ri(i,a,u,x),a.child)}function kv(i,a,u,f,m){if(vt(a),a.stateNode===null){var x=yl,L=u.contextType;typeof L=="object"&&L!==null&&(x=nt(L)),x=new u(f,x),a.memoizedState=x.state!==null&&x.state!==void 0?x.state:null,x.updater=hm,a.stateNode=x,x._reactInternals=a,x=a.stateNode,x.props=f,x.state=a.memoizedState,x.refs={},_n(a),L=u.contextType,x.context=typeof L=="object"&&L!==null?nt(L):yl,x.state=a.memoizedState,L=u.getDerivedStateFromProps,typeof L=="function"&&(Zh(a,u,L,f),x.state=a.memoizedState),typeof u.getDerivedStateFromProps=="function"||typeof x.getSnapshotBeforeUpdate=="function"||typeof x.UNSAFE_componentWillMount!="function"&&typeof x.componentWillMount!="function"||(L=x.state,typeof x.componentWillMount=="function"&&x.componentWillMount(),typeof x.UNSAFE_componentWillMount=="function"&&x.UNSAFE_componentWillMount(),L!==x.state&&hm.enqueueReplaceState(x,x.state,null),ci(a,f,x,m),on(),x.state=a.memoizedState),typeof x.componentDidMount=="function"&&(a.flags|=4194308),f=!0}else if(i===null){x=a.stateNode;var X=a.memoizedProps,le=po(u,X);x.props=le;var be=x.context,Re=u.contextType;L=yl,typeof Re=="object"&&Re!==null&&(L=nt(Re));var Be=u.getDerivedStateFromProps;Re=typeof Be=="function"||typeof x.getSnapshotBeforeUpdate=="function",X=a.pendingProps!==X,Re||typeof x.UNSAFE_componentWillReceiveProps!="function"&&typeof x.componentWillReceiveProps!="function"||(X||be!==L)&&Rv(a,x,f,L),La=!1;var $e=a.memoizedState;x.state=$e,ci(a,f,x,m),on(),be=a.memoizedState,X||$e!==be||La?(typeof Be=="function"&&(Zh(a,u,Be,f),be=a.memoizedState),(le=La||Av(a,u,le,f,$e,be,L))?(Re||typeof x.UNSAFE_componentWillMount!="function"&&typeof x.componentWillMount!="function"||(typeof x.componentWillMount=="function"&&x.componentWillMount(),typeof x.UNSAFE_componentWillMount=="function"&&x.UNSAFE_componentWillMount()),typeof x.componentDidMount=="function"&&(a.flags|=4194308)):(typeof x.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=f,a.memoizedState=be),x.props=f,x.state=be,x.context=L,f=le):(typeof x.componentDidMount=="function"&&(a.flags|=4194308),f=!1)}else{x=a.stateNode,Mn(i,a),L=a.memoizedProps,Re=po(u,L),x.props=Re,Be=a.pendingProps,$e=x.context,be=u.contextType,le=yl,typeof be=="object"&&be!==null&&(le=nt(be)),X=u.getDerivedStateFromProps,(be=typeof X=="function"||typeof x.getSnapshotBeforeUpdate=="function")||typeof x.UNSAFE_componentWillReceiveProps!="function"&&typeof x.componentWillReceiveProps!="function"||(L!==Be||$e!==le)&&Rv(a,x,f,le),La=!1,$e=a.memoizedState,x.state=$e,ci(a,f,x,m),on();var Pt=a.memoizedState;L!==Be||$e!==Pt||La||i!==null&&i.dependencies!==null&&Ft(i.dependencies)?(typeof X=="function"&&(Zh(a,u,X,f),Pt=a.memoizedState),(Re=La||Av(a,u,Re,f,$e,Pt,le)||i!==null&&i.dependencies!==null&&Ft(i.dependencies))?(be||typeof x.UNSAFE_componentWillUpdate!="function"&&typeof x.componentWillUpdate!="function"||(typeof x.componentWillUpdate=="function"&&x.componentWillUpdate(f,Pt,le),typeof x.UNSAFE_componentWillUpdate=="function"&&x.UNSAFE_componentWillUpdate(f,Pt,le)),typeof x.componentDidUpdate=="function"&&(a.flags|=4),typeof x.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof x.componentDidUpdate!="function"||L===i.memoizedProps&&$e===i.memoizedState||(a.flags|=4),typeof x.getSnapshotBeforeUpdate!="function"||L===i.memoizedProps&&$e===i.memoizedState||(a.flags|=1024),a.memoizedProps=f,a.memoizedState=Pt),x.props=f,x.state=Pt,x.context=le,f=Re):(typeof x.componentDidUpdate!="function"||L===i.memoizedProps&&$e===i.memoizedState||(a.flags|=4),typeof x.getSnapshotBeforeUpdate!="function"||L===i.memoizedProps&&$e===i.memoizedState||(a.flags|=1024),f=!1)}return x=f,ul(i,a),f=(a.flags&128)!==0,x||f?(x=a.stateNode,u=f&&typeof u.getDerivedStateFromError!="function"?null:x.render(),a.flags|=1,i!==null&&f?(a.child=bo(a,i.child,null,m),a.child=bo(a,null,u,m)):ri(i,a,u,m),a.memoizedState=x.state,i=a.child):i=Ks(i,a,m),i}function Bv(i,a,u,f){return ae(),a.flags|=256,ri(i,a,u,f),a.child}function jh(i){return{baseLanes:i,cachePool:Ne()}}function ep(i,a,u){return i=i!==null?i.childLanes&~u:0,a&&(i|=yr),i}function Hv(i,a,u){var f=a.pendingProps,m=!1,x=(a.flags&128)!==0,L;if((L=x)||(L=i!==null&&i.memoizedState===null?!1:(Ti.current&2)!==0),L&&(m=!0,a.flags&=-129),L=(a.flags&32)!==0,a.flags&=-33,i===null){if(Et){if(m?se(a):Ue(),(i=En)?(i=gw(i,qr),i!==null&&(a.memoizedState={dehydrated:i,treeContext:Ra!==null?{id:As,overflow:Rs}:null,retryLane:536870912,hydrationErrors:null},u=Bx(i),u.return=a,a.child=u,di=a,En=null)):i=null,i===null)throw Ye(a);return Qp(i)?a.lanes=32:a.lanes=536870912,null}return x=f.children,f=f.fallback,m?(Ue(),m=a.mode,x=_f({mode:"hidden",children:x},m),f=mo(f,m,u,null),x.return=a,f.return=a,x.sibling=f,a.child=x,f=a.child,f.memoizedState=jh(u),f.childLanes=ep(i,L,u),a.memoizedState=mm,Du(null,f)):(se(a),tp(a,x))}var X=i.memoizedState;if(X!==null){var le=X.dehydrated;if(le!==null)return PE(i,a,x,L,f,le,X,u)}return m?(Ue(),m=f.fallback,x=a.mode,X=i.child,le=X.sibling,f=Zs(X,{mode:"hidden",children:f.children}),f.subtreeFlags=X.subtreeFlags&1206910976,le!==null?m=Zs(le,m):(m=mo(m,x,u,null),m.flags|=2),m.return=a,f.return=a,f.sibling=m,a.child=f,Du(null,f),f=a.child,m=i.child.memoizedState,m===null?m=jh(u):(x=m.cachePool,x!==null?(X=Ts?Nn._currentValue:Nn._currentValue2,x=x.parent!==X?{parent:X,pool:X}:x):x=Ne(),m={baseLanes:m.baseLanes|u,cachePool:x}),f.memoizedState=m,f.childLanes=ep(i,L,u),a.memoizedState=mm,Du(i.child,f)):(se(a),u=i.child,i=u.sibling,u=Zs(u,{mode:"visible",children:f.children}),u.return=a,u.sibling=null,i!==null&&(L=a.deletions,L===null?(a.deletions=[i],a.flags|=16):L.push(i)),a.child=u,a.memoizedState=null,u)}function tp(i,a){return a=_f({mode:"visible",children:a},i.mode),a.return=i,i.child=a}function _f(i,a){return i=t(22,i,null,a),i.lanes=0,i}function vf(i,a,u){return bo(a,i.child,null,u),i=tp(a,a.pendingProps.children),i.flags|=2,a.memoizedState=null,i}function PE(i,a,u,f,m,x,L,X){if(u)return a.flags&256?(se(a),a.flags&=-257,vf(i,a,X)):a.memoizedState!==null?(Ue(),a.child=i.child,a.flags|=128,null):(Ue(),x=m.fallback,L=a.mode,m=_f({mode:"visible",children:m.children},L),x=mo(x,L,X,null),x.flags|=2,m.return=a,x.return=a,m.sibling=x,a.child=m,bo(a,i.child,null,X),m=a.child,m.memoizedState=jh(X),m.childLanes=ep(i,f,X),a.memoizedState=mm,Du(null,m));if(se(a),Qp(x))return f=iw(x).digest,f!==""&&(m=Error(r(419)),m.stack="",m.digest=f,gn({value:m,source:null,stack:null})),vf(i,a,X);if(Zn||q(i,a,X,!1),f=(X&i.childLanes)!==0,Zn||f){if(Na.current!==null)return vf(i,a,X);if(f=hn,f!==null&&(m=H(f,X),m!==0&&m!==L.retryLane))throw L.retryLane=m,Gt(i,m),Ji(f,i,m),pm;return Jp(x)||Rf(),vf(i,a,X)}return Jp(x)?(a.flags|=192,a.child=i.child,null):(i=L.treeContext,bi&&(En=fw(x),di=a,Et=!0,Pa=null,qr=!1,i!==null&&Se(a,i)),a=tp(a,m.children),a.flags|=134221824,a)}function Gv(i,a,u){i.lanes|=a;var f=i.alternate;f!==null&&(f.lanes|=a),fn(i.return,a,u)}function Vv(i){for(var a=null;i!==null;){var u=i.alternate;u!==null&&et(u)===null&&(a=i),i=i.sibling}return a}function xf(i,a,u,f,m,x){var L=i.memoizedState;L===null?i.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:f,tail:u,tailMode:m,treeForkCount:x}:(L.isBackwards=a,L.rendering=null,L.renderingStartTime=0,L.last=f,L.tail=u,L.tailMode=m,L.treeForkCount=x)}function np(i){var a=i.child;for(i.child=null;a!==null;){var u=a.sibling;a.sibling=i.child,i.child=a,a=u}}function ip(i,a,u){var f=a.pendingProps,m=f.revealOrder,x=f.tail;f=f.children;var L=Ti.current;if(a.flags&128)return Fe(a,L),null;var X=(L&2)!==0;if(X?(L=L&1|2,a.flags|=128):L&=1,Fe(a,L),m==="backwards"&&i!==null?(np(i),ri(i,a,f,u),np(i)):ri(i,a,f,u),f=Et?Xu:0,!X&&i!==null&&(i.flags&128)!==0)e:for(i=a.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&Gv(i,u,a);else if(i.tag===19)Gv(i,u,a);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===a)break e;for(;i.sibling===null;){if(i.return===null||i.return===a)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}switch(m){case"backwards":u=Vv(a.child),u===null?(m=a.child,a.child=null):(m=u.sibling,u.sibling=null,np(a)),xf(a,!0,m,null,x,f);break;case"unstable_legacy-backwards":for(u=null,m=a.child,a.child=null;m!==null;){if(i=m.alternate,i!==null&&et(i)===null){a.child=m;break}i=m.sibling,m.sibling=u,u=m,m=i}xf(a,!0,u,null,x,f);break;case"together":xf(a,!1,null,null,void 0,f);break;case"independent":a.memoizedState=null;break;default:u=Vv(a.child),u===null?(m=a.child,a.child=null):(m=u.sibling,u.sibling=null),xf(a,!1,m,u,x,f)}return a.child}function Wv(i,a,u){var f=a.pendingProps;return Ot(a,a.type,f.value),ri(i,a,f.children,u),a.child}function Ks(i,a,u){if(i!==null&&(a.dependencies=i.dependencies),Ia|=a.lanes,(u&a.childLanes)===0)if(i!==null){if(q(i,a,u,!1),(u&a.childLanes)===0)return null}else return null;if(i!==null&&a.child!==i.child)throw Error(r(153));if(a.child!==null){for(i=a.child,u=Zs(i,i.pendingProps),a.child=u,u.return=a;i.sibling!==null;)i=i.sibling,u=u.sibling=Zs(i,i.pendingProps),u.return=a;u.sibling=null}return a.child}function rp(i,a){return(i.lanes&a)!==0?!0:(i=i.dependencies,!!(i!==null&&Ft(i)))}function LE(i,a,u){switch(a.tag){case 3:Ce(a,a.stateNode.containerInfo),Ot(a,Nn,i.memoizedState.cache),ae();break;case 27:case 5:ke(a);break;case 4:Ce(a,a.stateNode.containerInfo);break;case 10:Ot(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,ee(a),null;break;case 13:var f=a.memoizedState;if(f!==null){if(f.dehydrated!==null)return se(a),a.flags|=128,null;f=q(i,a,u,!1);var m=a.child.childLanes;return f||(u&m)!==0?Hv(i,a,u):(se(a),i=Ks(i,a,u),i!==null?i.sibling:null)}se(a);break;case 19:if(a.flags&128)return ip(i,a,u);if(m=(i.flags&128)!==0,f=(u&a.childLanes)!==0,f||(q(i,a,u,!1),f=(u&a.childLanes)!==0),m){if(f)return ip(i,a,u);a.flags|=128}if(m=a.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Fe(a,Ti.current),f)break;return null;case 22:return a.lanes=0,Uv(i,a,u,a.pendingProps);case 24:Ot(a,Nn,i.memoizedState.cache)}return Ks(i,a,u)}function Xv(i,a,u){if(i!==null)if(i.memoizedProps!==a.pendingProps)Zn=!0;else{if(!rp(i,u)&&(a.flags&128)===0)return Zn=!1,LE(i,a,u);Zn=(i.flags&131072)!==0}else Zn=!1,Et&&(a.flags&1048576)!==0&&J(a,Xu,a.index);switch(a.lanes=0,a.tag){case 16:e:{var f=a.pendingProps;if(i=he(a.elementType),a.type=i,typeof i=="function")Op(i)?(f=po(i,f),a.tag=1,a=kv(null,a,i,f,u)):(a.tag=0,a=Qh(null,a,i,f,u));else{if(i!=null){var m=i.$$typeof;if(m===Gp){a.tag=11,a=Nv(null,a,i,f,u);break e}else if(m===Xp){a.tag=14,a=Dv(null,a,i,f,u);break e}else if(m===Js){a.tag=10,a.type=i,a=Wv(null,a,u);break e}}throw a=_(i)||i,Error(r(306,a,""))}}return a;case 0:return Qh(i,a,a.type,a.pendingProps,u);case 1:return f=a.type,m=po(f,a.pendingProps),kv(i,a,f,m,u);case 3:e:{if(Ce(a,a.stateNode.containerInfo),i===null)throw Error(r(387));var x=a.pendingProps;m=a.memoizedState,f=m.element,Mn(i,a),ci(a,x,null,u);var L=a.memoizedState;if(x=L.cache,Ot(a,Nn,x),x!==m.cache&&yn(a,[Nn],u,!0),on(),x=L.element,bi&&m.isDehydrated)if(m={element:x,isDehydrated:!1,cache:L.cache},a.updateQueue.baseState=m,a.memoizedState=m,a.flags&256){a=Bv(i,a,x,u);break e}else if(x!==f){f=We(Error(r(424)),a),gn(f),a=Bv(i,a,x,u);break e}else for(bi&&(En=uw(a.stateNode.containerInfo),di=a,Et=!0,Pa=null,qr=!0),u=wS(a,null,x,u),a.child=u;u;)u.flags=u.flags&-3|134221824,u=u.sibling;else{if(ae(),x===f){a=Ks(i,a,u);break e}ri(i,a,x,u)}a=a.child}return a;case 26:if(Wr)return ul(i,a),i===null?(u=hS(a.type,null,a.pendingProps,null))?a.memoizedState=u:Et||(a.stateNode=gS(a.type,a.pendingProps,Ca.current,a)):a.memoizedState=hS(a.type,i.memoizedProps,a.pendingProps,i.memoizedState),null;case 27:if(Ln)return ke(a),i===null&&Ln&&Et&&(f=a.stateNode=vS(a.type,a.pendingProps,Ca.current,Mi.current,!1),di=a,qr=!0,En=dw(a.type,f,En)),ri(i,a,a.pendingProps.children,u),ul(i,a),i===null&&(a.flags|=4194304),a.child;case 5:return i===null&&Et&&(Dw(a.type,a.pendingProps,Mi.current),(m=f=En)&&(f=hw(f,a.type,a.pendingProps,qr),f!==null?(a.stateNode=f,di=a,En=lw(f),qr=!1,m=!0):m=!1),m||Ye(a)),ke(a),m=a.type,x=a.pendingProps,L=i!==null?i.memoizedProps:null,f=x.children,Df(m,x)?f=null:L!==null&&Df(m,L)&&(a.flags|=32),a.memoizedState!==null&&(m=Ze(i,a,ln,null,null,u),Ts?js._currentValue=m:js._currentValue2=m),ul(i,a),ri(i,a,f,u),a.child;case 6:return i===null&&Et&&(Iw(a.pendingProps,Mi.current),(i=u=En)&&(u=pw(u,a.pendingProps,qr),u!==null?(a.stateNode=u,di=a,En=null,i=!0):i=!1),i||Ye(a)),null;case 13:return Hv(i,a,u);case 4:return Ce(a,a.stateNode.containerInfo),f=a.pendingProps,i===null?a.child=bo(a,null,f,u):ri(i,a,f,u),a.child;case 11:return Nv(i,a,a.type,a.pendingProps,u);case 7:return f=a.pendingProps,ul(i,a),ri(i,a,f,u),a.child;case 8:return ri(i,a,a.pendingProps.children,u),a.child;case 12:return ri(i,a,a.pendingProps.children,u),a.child;case 10:return Wv(i,a,u);case 9:return m=a.type._context,f=a.pendingProps.children,vt(a),m=nt(m),f=f(m),a.flags|=1,ri(i,a,f,u),a.child;case 14:return Dv(i,a,a.type,a.pendingProps,u);case 15:return Iv(i,a,a.type,a.pendingProps,u);case 19:return ip(i,a,u);case 31:return CE(i,a,u);case 22:return Uv(i,a,u,a.pendingProps);case 24:return vt(a),f=nt(Nn),i===null?(m=Pe(),m===null&&(m=hn,x=je(),m.pooledCache=x,x.refCount++,x!==null&&(m.pooledCacheLanes|=u),m=x),a.memoizedState={parent:f,cache:m},_n(a),Ot(a,Nn,m)):((i.lanes&u)!==0&&(Mn(i,a),ci(a,null,null,u),on()),m=i.memoizedState,x=a.memoizedState,m.parent!==f?(m={parent:f,cache:f},a.memoizedState=m,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=m),Ot(a,Nn,f)):(f=x.cache,Ot(a,Nn,f),f!==m.cache&&yn(a,[Nn],u,!0))),ri(i,a,a.pendingProps.children,u),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),f=a.pendingProps,f.name!=null&&f.name!=="auto"?a.flags|=i===null?18882560:18874368:Et&&fe(a),i!==null&&i.memoizedProps.name!==f.name?a.flags|=4194816:ul(i,a),ri(i,a,f.children,u),a.child;case 29:throw a.pendingProps}throw Error(r(156,a.tag))}function as(i){i.flags|=4}function Sf(i){ws&&(i.flags|=8)}function Yv(i,a){if(i!==null&&i.child===a.child)return!1;if((a.flags&16)!==0)return!0;for(i=a.child;i!==null;){if((i.flags&8218)!==0||(i.subtreeFlags&8218)!==0)return!0;i=i.sibling}return!1}function sp(i,a,u,f){if(Pn)for(u=a.child;u!==null;){if(u.tag===5||u.tag===6)$p(i,u.stateNode);else if(!(u.tag===4||Ln&&u.tag===27)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===a)break;for(;u.sibling===null;){if(u.return===null||u.return===a)return;u=u.return}u.sibling.return=u.return,u=u.sibling}else if(ws)for(var m=a.child;m!==null;){if(m.tag===5){var x=m.stateNode;u&&f&&(x=lS(x,m.type,m.memoizedProps)),$p(i,x)}else if(m.tag===6)x=m.stateNode,u&&f&&(x=uS(x,m.memoizedProps)),$p(i,x);else if(m.tag!==4){if(m.tag===22&&m.memoizedState!==null)x=m.child,x!==null&&(x.return=m),sp(i,m,!0,!0);else if(m.child!==null){m.child.return=m,m=m.child;continue}}if(m===a)break;for(;m.sibling===null;){if(m.return===null||m.return===a)return;m=m.return}m.sibling.return=m.return,m=m.sibling}}function qv(i,a,u,f){var m=!1;if(ws)for(var x=a.child;x!==null;){if(x.tag===5){var L=x.stateNode;u&&f&&(L=lS(L,x.type,x.memoizedProps)),aS(i,L)}else if(x.tag===6)L=x.stateNode,u&&f&&(L=uS(L,x.memoizedProps)),aS(i,L);else if(x.tag!==4){if(x.tag===22&&x.memoizedState!==null)m=x.child,m!==null&&(m.return=x),qv(i,x,!0,!0),m=!0;else if(x.child!==null){x.child.return=x,x=x.child;continue}}if(x===a)break;for(;x.sibling===null;){if(x.return===null||x.return===a)return m;x=x.return}x.sibling.return=x.return,x=x.sibling}return m}function $v(i,a){if(ws&&Yv(i,a)){i=a.stateNode;var u=i.containerInfo,f=sS();qv(f,a,!1,!1),i.pendingChildren=f,as(a),nw(u,f)}}function ap(i,a,u,f){if(Pn)i.memoizedProps!==f&&as(a);else if(ws){var m=i.stateNode,x=i.memoizedProps;if((i=Yv(i,a))||x!==f){var L=Mi.current;x=tw(m,u,x,f,!i,null),x===m?a.stateNode=m:(Sf(a),Jx(x,u,f,L)&&as(a),a.stateNode=x,i&&sp(x,a,!1,!1))}else a.stateNode=m}}function op(i,a,u,f,m){if((i.mode&32)!==0&&(u===null?mT(a,f):gT(a,u,f))){if(i.flags|=16777216,(m&335544128)===m||Kp(a,f))if(jx(i.stateNode,a,f))i.flags|=8192;else if(Cx())i.flags|=8192;else throw yo=Xf,cm}else i.flags&=-16777217}function Kv(i,a){if(Fw(a)){if(i.flags|=16777216,!_S(a))if(Cx())i.flags|=8192;else throw yo=Xf,cm}else i.flags&=-16777217}function yf(i,a){a!==null&&(i.flags|=4),i.flags&16384&&(a=i.tag!==22?P():536870912,i.lanes|=a,Dl|=a)}function Iu(i,a){if(!Et)switch(i.tailMode){case"visible":break;case"collapsed":for(var u=i.tail,f=null;u!==null;)u.alternate!==null&&(f=u),u=u.sibling;f===null?a||i.tail===null?i.tail=null:i.tail.sibling=null:f.sibling=null;break;default:for(a=i.tail,u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i.tail=null:u.sibling=null}}function xn(i){var a=i.alternate!==null&&i.alternate.child===i.child,u=0,f=0;if(a)for(var m=i.child;m!==null;)u|=m.lanes|m.childLanes,f|=m.subtreeFlags&1206910976,f|=m.flags&1206910976,m.return=i,m=m.sibling;else for(m=i.child;m!==null;)u|=m.lanes|m.childLanes,f|=m.subtreeFlags,f|=m.flags,m.return=i,m=m.sibling;return i.subtreeFlags|=f,i.childLanes=u,a}function NE(i,a,u){var f=a.pendingProps;switch(xe(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xn(a),null;case 1:return xn(a),null;case 3:return u=a.stateNode,f=null,i!==null&&(f=i.memoizedState.cache),a.memoizedState.cache!==f&&(a.flags|=2048),pt(Nn),it(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(i===null||i.child===null)&&(xt(a)?as(a):i===null||i.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,_t())),$v(i,a),xn(a),null;case 26:if(Wr){var m=a.type,x=a.memoizedState;return i===null?(as(a),x!==null?(xn(a),Kv(a,x)):(xn(a),op(a,m,null,f,u))):x?x!==i.memoizedState?(as(a),xn(a),Kv(a,x)):(xn(a),a.flags&=-16777217):(x=i.memoizedProps,Pn?x!==f&&as(a):ap(i,a,m,f),xn(a),op(a,m,x,f,u)),null}case 27:if(Ln){if(Qe(a),u=Ca.current,m=a.type,i!==null&&a.stateNode!=null)Pn?i.memoizedProps!==f&&as(a):ap(i,a,m,f);else{if(!f){if(a.stateNode===null)throw Error(r(166));return xn(a),a.subtreeFlags&=-33554433,null}i=Mi.current,xt(a)?rt(a,i):(i=vS(m,f,u,i,!0),a.stateNode=i,as(a))}return xn(a),a.subtreeFlags&=-33554433,null}case 5:if(Qe(a),m=a.type,i!==null&&a.stateNode!=null)ap(i,a,m,f);else{if(!f){if(a.stateNode===null)throw Error(r(166));return xn(a),a.subtreeFlags&=-33554433,null}if(x=Mi.current,xt(a))rt(a,x),Aw(a.stateNode,m,f,x)&&(a.flags|=64);else{var L=oT(m,f,Ca.current,x,a);Sf(a),sp(L,a,!1,!1),a.stateNode=L,Jx(L,m,f,x)&&as(a)}}return xn(a),a.subtreeFlags&=-33554433,op(a,a.type,i===null?null:i.memoizedProps,a.pendingProps,u),null;case 6:if(i&&a.stateNode!=null)u=i.memoizedProps,Pn?u!==f&&as(a):ws&&(u!==f?(i=Ca.current,u=Mi.current,Sf(a),a.stateNode=Qx(f,i,u,a)):a.stateNode=i.stateNode);else{if(typeof f!="string"&&a.stateNode===null)throw Error(r(166));if(i=Ca.current,u=Mi.current,xt(a)){if(!bi)throw Error(r(176));if(i=a.stateNode,u=a.memoizedProps,f=null,m=di,m!==null)switch(m.tag){case 27:case 5:f=m.memoizedProps}vw(i,u,a,f)||Ye(a,!0)}else Sf(a),a.stateNode=Qx(f,i,u,a)}return xn(a),null;case 31:if(u=a.memoizedState,i===null||i.memoizedState!==null){if(f=xt(a),u!==null){if(i===null){if(!f)throw Error(r(318));if(!bi)throw Error(r(556));if(i=a.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(r(557));xw(i,a)}else ae(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;xn(a),i=!1}else u=_t(),i!==null&&i.memoizedState!==null&&(i.memoizedState.hydrationErrors=u),i=!0;if(!i)return a.flags&256?(He(a),a):(He(a),null);if((a.flags&128)!==0)throw Error(r(558))}return xn(a),null;case 13:if(f=a.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(m=xt(a),f!==null&&f.dehydrated!==null){if(i===null){if(!m)throw Error(r(318));if(!bi)throw Error(r(344));if(m=a.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(r(317));Sw(m,a)}else ae(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;xn(a),m=!1}else m=_t(),i!==null&&i.memoizedState!==null&&(i.memoizedState.hydrationErrors=m),m=!0;if(!m)return a.flags&256?(He(a),a):(He(a),null)}return He(a),(a.flags&128)!==0?(a.lanes=u,a):(u=f!==null,i=i!==null&&i.memoizedState!==null,u&&(f=a.child,m=null,f.alternate!==null&&f.alternate.memoizedState!==null&&f.alternate.memoizedState.cachePool!==null&&(m=f.alternate.memoizedState.cachePool.pool),x=null,f.memoizedState!==null&&f.memoizedState.cachePool!==null&&(x=f.memoizedState.cachePool.pool),x!==m&&(f.flags|=2048)),u!==i&&u&&(a.child.flags|=8192),yf(a,a.updateQueue),xn(a),null);case 4:return it(),$v(i,a),i===null&&fT(a.stateNode.containerInfo),a.flags|=67108864,xn(a),null;case 10:return pt(a.type),xn(a),null;case 19:if(Ge(a),f=a.memoizedState,f===null)return xn(a),null;if(m=(a.flags&128)!==0,x=f.rendering,x===null)if(m)Iu(f,!1);else{if(Hn!==0||i!==null&&(i.flags&128)!==0)for(i=a.child;i!==null;){if(x=et(i),x!==null){for(a.flags|=128,Iu(f,!1),i=x.updateQueue,a.updateQueue=i,yf(a,i),a.subtreeFlags=0,i=u,u=a.child;u!==null;)kx(u,i),u=u.sibling;return Fe(a,Ti.current&1|2),Et&&I(a,f.treeForkCount),a.child}i=i.sibling}f.tail!==null&&Qi()>ec&&(a.flags|=128,m=!0,Iu(f,!1),a.lanes=4194304)}else{if(!m)if(i=et(x),i!==null){if(a.flags|=128,m=!0,i=i.updateQueue,a.updateQueue=i,yf(a,i),Iu(f,!0),f.tail===null&&f.tailMode!=="collapsed"&&f.tailMode!=="visible"&&!x.alternate&&!Et)return xn(a),null}else 2*Qi()-f.renderingStartTime>ec&&u!==536870912&&(a.flags|=128,m=!0,Iu(f,!1),a.lanes=4194304);f.isBackwards?(x.sibling=a.child,a.child=x):(i=f.last,i!==null?i.sibling=x:a.child=x,f.last=x)}if(f.tail!==null){i=f.tail;e:{for(u=i;u!==null;){if(u.alternate!==null){u=!1;break e}u=u.sibling}u=!0}return f.rendering=i,f.tail=i.sibling,f.renderingStartTime=Qi(),i.sibling=null,x=Ti.current,x=m?x&1|2:x&1,f.tailMode==="visible"||f.tailMode==="collapsed"||!u||Et?Fe(a,x):(u=x,b(Ei,a),b(Ti,u),Gi===null&&(Gi=a)),Et&&I(a,f.treeForkCount),i}return xn(a),null;case 22:case 23:return He(a),Y(),f=a.memoizedState!==null,i!==null?i.memoizedState!==null!==f&&(a.flags|=8192):f&&(a.flags|=8192),f?(u&536870912)!==0&&(a.flags&128)===0&&(xn(a),a.subtreeFlags&6&&(a.flags|=8192)):xn(a),u=a.updateQueue,u!==null&&yf(a,u.retryQueue),u=null,i!==null&&i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(u=i.memoizedState.cachePool.pool),f=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(f=a.memoizedState.cachePool.pool),f!==u&&(a.flags|=2048),i!==null&&g(So),null;case 24:return u=null,i!==null&&(u=i.memoizedState.cache),a.memoizedState.cache!==u&&(a.flags|=2048),pt(Nn),xn(a),null;case 25:return null;case 30:return a.flags|=33554432,xn(a),null}throw Error(r(156,a.tag))}function DE(i,a){switch(xe(a),a.tag){case 1:return i=a.flags,i&65536?(a.flags=i&-65537|128,a):null;case 3:return pt(Nn),it(),i=a.flags,(i&65536)!==0&&(i&128)===0?(a.flags=i&-65537|128,a):null;case 26:case 27:case 5:return Qe(a),null;case 31:if(a.memoizedState!==null){if(He(a),a.alternate===null)throw Error(r(340));ae()}return i=a.flags,i&65536?(a.flags=i&-65537|128,a):null;case 13:if(He(a),i=a.memoizedState,i!==null&&i.dehydrated!==null){if(a.alternate===null)throw Error(r(340));ae()}return i=a.flags,i&65536?(a.flags=i&-65537|128,a):null;case 19:return Ge(a),i=a.flags,i&65536?(a.flags=i&-65537|128,i=a.memoizedState,i!==null&&(i.rendering=null,i.tail=null),a.flags|=4,a):null;case 4:return it(),null;case 10:return pt(a.type),null;case 22:case 23:return He(a),Y(),i!==null&&g(So),i=a.flags,i&65536?(a.flags=i&-65537|128,a):null;case 24:return pt(Nn),null;case 25:return null;default:return null}}function Zv(i,a){switch(xe(a),a.tag){case 3:pt(Nn),it();break;case 26:case 27:case 5:Qe(a);break;case 4:it();break;case 31:a.memoizedState!==null&&He(a);break;case 13:He(a);break;case 19:Ge(a);break;case 10:pt(a.type);break;case 22:case 23:He(a),Y(),i!==null&&g(So);break;case 24:pt(Nn)}}function Uu(i,a){try{var u=a.updateQueue,f=u!==null?u.lastEffect:null;if(f!==null){var m=f.next;u=m;do{if((u.tag&i)===i){f=void 0;var x=u.create,L=u.inst;f=x(),L.destroy=f}u=u.next}while(u!==m)}}catch(X){Kt(a,a.return,X)}}function Ma(i,a,u){try{var f=a.updateQueue,m=f!==null?f.lastEffect:null;if(m!==null){var x=m.next;f=x;do{if((f.tag&i)===i){var L=f.inst,X=L.destroy;if(X!==void 0){L.destroy=void 0,m=a;var le=u,be=X;try{be()}catch(Re){Kt(m,le,Re)}}}f=f.next}while(f!==x)}}catch(Re){Kt(a,a.return,Re)}}function Jv(i){var a=i.updateQueue;if(a!==null){var u=i.stateNode;try{ho(a,u)}catch(f){Kt(i,i.return,f)}}}function Qv(i,a,u){u.props=po(i.type,i.memoizedProps),u.state=i.memoizedState;try{u.componentWillUnmount()}catch(f){Kt(i,a,f)}}function bs(i,a){try{var u=i.ref;if(u!==null){switch(i.tag){case 26:case 27:case 5:var f=Hu(i.stateNode);break;case 30:var m=i.stateNode,x=K(i.memoizedProps,m);(m.ref===null||m.ref.name!==x)&&(m.ref=iS(x)),f=m.ref;break;case 7:i.stateNode===null&&(i.stateNode=QT(i)),f=i.stateNode;break;default:f=i.stateNode}typeof u=="function"?i.refCleanup=u(f):u.current=f}}catch(L){Kt(i,a,L)}}function Si(i,a){var u=i.ref,f=i.refCleanup;if(u!==null)if(typeof f=="function")try{f()}catch(m){Kt(i,a,m)}finally{i.refCleanup=null,i=i.alternate,i!=null&&(i.refCleanup=null)}else if(typeof u=="function")try{u(null)}catch(m){Kt(i,a,m)}else u.current=null}function jv(){var i=Li;return Li=!1,i}function Ou(i,a){if((i.tag===5||i.tag===27||i.tag===6)&&i.alternate===null&&a!==null)for(var u=0;u<a.length;u++)rS(i.stateNode,a[u])}function ex(i){for(var a=i.return;a!==null&&(up(a)&&rS(i.stateNode,a.stateNode),!lp(a));)a=a.return}function Fu(i){for(var a=i.return;a!==null&&(up(a)&&ew(i.stateNode,a.stateNode),!lp(a));)a=a.return}function lp(i){return i.tag===5||i.tag===3||(Ln?i.tag===27:!1)}function up(i){return i&&i.tag===7&&i.stateNode!==null}function cp(i){var a=i.type,u=i.memoizedProps,f=i.stateNode;try{NT(f,a,u,i)}catch(m){Kt(i,i.return,m)}}function fp(i,a,u){try{DT(i.stateNode,i.type,u,a,i)}catch(f){Kt(i,i.return,f)}}function tx(i){return i.tag===5||i.tag===3||(Wr?i.tag===26:!1)||(Ln?i.tag===27&&xl(i.type):!1)||i.tag===4}function dp(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||tx(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(Ln&&i.tag===27&&xl(i.type)||i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function hp(i,a,u,f){var m=i.tag;if(m===5||m===6)m=i.stateNode,a?UT(u,m,a):PT(u,m),Ou(i,f),Li=!0;else if(m!==4&&(Ln&&m===27&&(Ou(i,f),f=null,xl(i.type)&&(u=i.stateNode,a=null)),i=i.child,i!==null))for(hp(i,a,u,f),i=i.sibling;i!==null;)hp(i,a,u,f),i=i.sibling}function bf(i,a,u,f){var m=i.tag;if(m===5||m===6)m=i.stateNode,a?IT(u,m,a):CT(u,m),Ou(i,f),Li=!0;else if(m!==4&&(Ln&&m===27&&(Ou(i,f),f=null,xl(i.type)&&(u=i.stateNode)),i=i.child,i!==null))for(bf(i,a,u,f),i=i.sibling;i!==null;)bf(i,a,u,f),i=i.sibling}function pp(i,a){if(i.tag===5||Ln&&i.tag===27)Ou(i,a);else if(i.tag!==4&&(i=i.child,i!==null))for(pp(i,a),i=i.sibling;i!==null;)pp(i,a),i=i.sibling}function nx(i,a,u){i=i.containerInfo;try{oS(i,u)}catch(f){Kt(a,a.return,f)}}function ix(i){var a=i.stateNode,u=i.memoizedProps;try{kw(i.type,u,a,i)}catch(f){Kt(i,i.return,f)}}function rx(i){(i.tag===30||(i.subtreeFlags&33554432)!==0)&&(Zf=!0)}function sx(){var i=Cs;return Cs=null,i}function cl(i,a,u,f,m){return ji=0,ax(i.child,a,u,f,m)}function ax(i,a,u,f,m){if(!Pn)return!1;for(var x=!1;i!==null;){if(i.tag===5){var L=i.stateNode;if(f!==null){var X=Zp(L);f.push(X),If(X)&&(x=!0)}else x||If(Zp(L))&&(x=!0);Zf=!0,nS(L,ji===0?a:a+"_"+ji,u),ji++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&m||ax(i.child,a,u,f,m)&&(x=!0));i=i.sibling}return x}function Ms(i,a){if(Pn)for(;i!==null;)i.tag===5?GT(i.stateNode,i.memoizedProps):(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&a||Ms(i.child,a)),i=i.sibling}function Mf(i){if((i.subtreeFlags&18874368)!==0)for(i=i.child;i!==null;){if((i.tag!==22||i.memoizedState===null)&&(Mf(i),i.tag===30&&(i.flags&18874368)!==0&&i.stateNode.paired)){var a=i.memoizedProps;if(a.name==null||a.name==="auto")throw Error(r(544));var u=a.name;a=G(a.default,a.share),a!=="none"&&(cl(i,u,a,null,!1)||Ms(i.child,!1))}i=i.sibling}}function mp(i,a){if(i.tag===30){var u=i.stateNode,f=i.memoizedProps,m=K(f,u),x=G(f.default,u.paired?f.share:f.enter);x!=="none"?cl(i,m,x,null,!1)?(Mf(i),u.paired||a||hl(i,f.onEnter)):Ms(i.child,!1):Mf(i)}else if((i.subtreeFlags&33554432)!==0)for(i=i.child;i!==null;)mp(i,a),i=i.sibling;else Mf(i)}function gp(i){if(xr!==null&&xr.size!==0){var a=xr;if((i.subtreeFlags&18874368)!==0)for(i=i.child;i!==null;){if(i.tag!==22||i.memoizedState===null){if(i.tag===30&&(i.flags&18874368)!==0){var u=i.memoizedProps,f=u.name;if(f!=null&&f!=="auto"){var m=a.get(f);if(m!==void 0){var x=G(u.default,u.share);if(x!=="none"&&(cl(i,f,x,null,!1)?(x=i.stateNode,m.paired=x,x.paired=m,hl(i,u.onShare)):Ms(i.child,!1)),a.delete(f),a.size===0)break}}}gp(i)}i=i.sibling}}}function _p(i){if(i.tag===30){var a=i.memoizedProps,u=K(a,i.stateNode),f=xr!==null?xr.get(u):void 0,m=G(a.default,f!==void 0?a.share:a.exit);m!=="none"&&(cl(i,u,m,null,!1)?f!==void 0?(m=i.stateNode,f.paired=m,m.paired=f,xr.delete(u),hl(i,a.onShare)):hl(i,a.onExit):Ms(i.child,!1)),xr!==null&&gp(i)}else if((i.subtreeFlags&33554432)!==0)for(i=i.child;i!==null;)_p(i),i=i.sibling;else xr!==null&&gp(i)}function ox(i){for(i=i.child;i!==null;){if(i.tag===30){var a=i.memoizedProps,u=K(a,i.stateNode);a=G(a.default,a.update),i.flags&=-5,a!=="none"&&cl(i,u,a,i.memoizedState=[],!1)}else(i.subtreeFlags&33554432)!==0&&ox(i);i=i.sibling}}function vp(i){if((i.subtreeFlags&18874368)!==0)for(i=i.child;i!==null;){if(i.tag!==22||i.memoizedState===null){if(i.tag===30&&(i.flags&18874368)!==0){var a=i.stateNode;a.paired!==null&&(a.paired=null,Ms(i.child,!1))}vp(i)}i=i.sibling}}function Ef(i){if(i.tag===30)i.stateNode.paired=null,Ms(i.child,!1),vp(i);else if((i.subtreeFlags&33554432)!==0)for(i=i.child;i!==null;)Ef(i),i=i.sibling;else vp(i)}function lx(i){for(i=i.child;i!==null;)i.tag===30?Ms(i.child,!1):(i.subtreeFlags&33554432)!==0&&lx(i),i=i.sibling}function xp(i,a,u,f,m,x,L){if(!Pn)return!1;for(var X=!1;a!==null;){if(a.tag===5){var le=a.stateNode;if(x!==null&&ji<x.length){var be=x[ji],Re=Zp(le);(If(be)||If(Re))&&(X=!0),(i.flags&4)===0&&YT(be,Re)&&(i.flags|=4),qT(be,Re)&&(i.flags|=32)}else i.flags|=32;(i.flags&4)!==0&&nS(le,ji===0?u:u+"_"+ji,m),X&&(i.flags&4)!==0||(Cs===null&&(Cs=[]),Cs.push(le,ji===0?f:f+"_"+ji,a.memoizedProps)),ji++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&L?i.flags|=a.flags&32:xp(i,a.child,u,f,m,x,L)&&(X=!0));a=a.sibling}return X}function ux(i,a){for(i=i.child;i!==null;){if(i.tag===30){var u=i.memoizedProps,f=i.stateNode,m=K(u,f),x=G(u.default,u.update),L;L=i.memoizedState,i.memoizedState=null,f=i;var X=i.child;ji=0,m=xp(f,X,m,m,x,L,!1),(i.flags&4)!==0&&m&&hl(i,u.onUpdate)}else(i.subtreeFlags&33554432)!==0&&ux(i);i=i.sibling}}function IE(i,a,u){for(sT(i.containerInfo),i=(u&335544064)===u,pi=a,a=i?9270:1024;pi!==null;){if(u=pi,i){var f=u.deletions;if(f!==null)for(var m=0;m<f.length;m++)i&&_p(f[m])}if(u.alternate===null&&(u.flags&2)!==0)i&&rx(u),Tf(i);else{if(u.tag===22){if(f=u.alternate,u.memoizedState!==null){f!==null&&f.memoizedState===null&&i&&_p(f),Tf(i);continue}else if(f!==null&&f.memoizedState!==null){i&&rx(u),Tf(i);continue}}f=u.child,(u.subtreeFlags&a)!==0&&f!==null?(f.return=u,pi=f):(i&&ox(u),Tf(i))}}xr=null}function Tf(i){for(;pi!==null;){var a=pi,u=i,f=a.alternate,m=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((m&1024)!==0&&f!==null){u=void 0,m=f.memoizedProps,f=f.memoizedState;var x=a.stateNode;try{var L=po(a.type,m);u=x.getSnapshotBeforeUpdate(L,f),x.__reactInternalSnapshotBeforeUpdate=u}catch(X){Kt(a,a.return,X)}}break;case 3:(m&1024)!==0&&Pn&&JT(a.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:u&&f!==null&&(u=K(f.memoizedProps,f.stateNode),m=a.memoizedProps,m=G(m.default,m.update),m!=="none"&&cl(f,u,m,f.memoizedState=[],!0));break;default:if((m&1024)!==0)throw Error(r(163))}if(f=a.sibling,f!==null){f.return=a.return,pi=f;break}pi=a.return}}function cx(i,a,u){var f=u.flags;switch(u.tag){case 0:case 11:case 15:Es(i,u),f&4&&Uu(5,u);break;case 1:if(Es(i,u),f&4)if(i=u.stateNode,a===null)try{i.componentDidMount()}catch(L){Kt(u,u.return,L)}else{var m=po(u.type,a.memoizedProps);a=a.memoizedState;try{i.componentDidUpdate(m,a,i.__reactInternalSnapshotBeforeUpdate)}catch(L){Kt(u,u.return,L)}}f&64&&Jv(u),f&512&&bs(u,u.return);break;case 3:if(Es(i,u),f&64&&(f=u.updateQueue,f!==null)){if(i=null,u.child!==null)switch(u.child.tag){case 27:case 5:i=Hu(u.child.stateNode);break;case 1:i=u.child.stateNode}try{ho(f,i)}catch(L){Kt(u,u.return,L)}}break;case 27:Ln&&a===null&&f&4&&ix(u);case 26:case 5:if(Es(i,u),a===null){if(f&4)cp(u);else if(f&64){i=u.type,a=u.memoizedProps,m=u.stateNode;try{Mw(m,i,a,u)}catch(L){Kt(u,u.return,L)}}}f&512&&bs(u,u.return);break;case 12:Es(i,u);break;case 31:Es(i,u),f&4&&hx(i,u);break;case 13:Es(i,u),f&4&&px(i,u),f&64&&(f=u.memoizedState,f!==null&&(f=f.dehydrated,f!==null&&(u=WE.bind(null,u),rw(f,u))));break;case 22:if(f=u.memoizedState!==null||hi,!f){var x=a!==null&&a.memoizedState!==null||en;a=hi,m=en,hi=f,(en=x)&&!m?(f=Ln?2:0,(u.subtreeFlags&8772)!==0&&(f|=1),os(i,u,f)):Es(i,u),hi=a,en=m}break;case 30:Es(i,u),f&512&&bs(u,u.return);break;case 7:f&512&&bs(u,u.return);default:Es(i,u)}}function Sp(i,a){if(Pn)for(i=i.child;i!==null;)fx(i,a),i=i.sibling}function fx(i,a){if(Pn)switch(i.tag){case 5:case 26:try{var u=i.stateNode;a?zT(u):BT(i.stateNode,i.memoizedProps)}catch(x){Kt(i,i.return,x)}yp(i,a);break;case 6:try{var f=i.stateNode;a?kT(f):HT(f,i.memoizedProps),Li=!0}catch(x){Kt(i,i.return,x)}break;case 18:try{var m=i.stateNode;a?Lw(m):Nw(i.stateNode)}catch(x){Kt(i,i.return,x)}break;case 22:case 23:i.memoizedState===null&&Sp(i,a);break;default:Sp(i,a)}}function yp(i,a){if(Pn&&i.subtreeFlags&67108864)for(i=i.child;i!==null;){var u=i,f=a;if(Pn)switch(u.tag){case 4:fx(u,f);break;case 22:u.memoizedState===null&&yp(u,f);break;default:yp(u,f)}i=i.sibling}}function dx(i){var a=i.alternate;a!==null&&(i.alternate=null,dx(a)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(a=i.stateNode,a!==null&&pT(a)),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function hr(i,a,u){for(u=u.child;u!==null;)bp(i,a,u),u=u.sibling}function bp(i,a,u){if(_r&&typeof _r.onCommitFiberUnmount=="function")try{_r.onCommitFiberUnmount(Wu,u)}catch{}switch(u.tag){case 26:if(Wr){en||Si(u,a),hr(i,a,u),u.memoizedState?mS(u.memoizedState):u.stateNode&&(en||em(u.stateNode));break}case 27:if(Ln){en||Si(u,a),Fu(u);var f=Jn,m=er;xl(u.type)&&(Jn=u.stateNode,er=!1),hr(i,a,u),xS(u.stateNode,u.type,u.memoizedProps),Jn=f,er=m;break}case 5:en||Si(u,a),Fu(u);case 6:if(u.tag===6&&Fu(u),Pn){if(f=Jn,m=er,Jn=null,hr(i,a,u),Jn=f,er=m,Jn!==null)if(er)try{FT(Jn,u.stateNode),Li=!0}catch(x){Kt(u,a,x)}else try{OT(Jn,u.stateNode),Li=!0}catch(x){Kt(u,a,x)}}else hr(i,a,u);break;case 18:Pn&&Jn!==null&&(er?Pw(Jn,u.stateNode):Cw(Jn,u.stateNode));break;case 4:Pn?(f=Jn,m=er,Jn=u.stateNode.containerInfo,er=!0,hr(i,a,u),Jn=f,er=m):(ws&&nx(u.stateNode,u,sS()),hr(i,a,u));break;case 0:case 11:case 14:case 15:Ma(2,u,a),en||Ma(4,u,a),hr(i,a,u);break;case 1:en||(Si(u,a),f=u.stateNode,typeof f.componentWillUnmount=="function"&&Qv(u,a,f)),hr(i,a,u);break;case 21:hr(i,a,u);break;case 22:en=(f=en)||u.memoizedState!==null,hr(i,a,u),en=f;break;case 30:Si(u,a),hr(i,a,u);break;case 7:en||Si(u,a),hr(i,a,u);break;default:hr(i,a,u)}}function hx(i,a){if(bi&&a.memoizedState===null&&(i=a.alternate,i!==null&&(i=i.memoizedState,i!==null))){i=i.dehydrated;try{Tw(i)}catch(u){Kt(a,a.return,u)}}}function px(i,a){if(bi&&a.memoizedState===null&&(i=a.alternate,i!==null&&(i=i.memoizedState,i!==null&&(i=i.dehydrated,i!==null))))try{ww(i)}catch(u){Kt(a,a.return,u)}}function UE(i){switch(i.tag){case 31:case 13:case 19:var a=i.stateNode;return a===null&&(a=i.stateNode=new CS),a;case 22:return i=i.stateNode,a=i._retryCache,a===null&&(a=i._retryCache=new CS),a;default:throw Error(r(435,i.tag))}}function wf(i,a){var u=UE(i);a.forEach(function(f){if(!u.has(f)){u.add(f);var m=XE.bind(null,i,f);f.then(m,m)}})}function yi(i,a,u){var f=a.deletions;if(f!==null)for(var m=0;m<f.length;m++){var x=f[m],L=i,X=a;if(Pn){var le=X;e:for(;le!==null;){switch(le.tag){case 27:if(Ln){if(xl(le.type)){Jn=le.stateNode,er=!1;break e}break}case 5:Jn=le.stateNode,er=!1;break e;case 3:case 4:Jn=le.stateNode.containerInfo,er=!0;break e}le=le.return}if(Jn===null)throw Error(r(160));bp(L,X,x),Jn=null,er=!1}else bp(L,X,x);L=x.alternate,L!==null&&(L.return=null),x.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)mx(a,i,u),a=a.sibling}function mx(i,a,u){var f=i.alternate,m=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(m&4&&(f=i.updateQueue,f=f!==null?f.events:null,f!==null))for(var x=0;x<f.length;x++){var L=f[x];L.ref.impl=L.nextImpl}yi(a,i,u),Pi(i),m&4&&(Ma(3,i,i.return),Uu(3,i),Ma(5,i,i.return));break;case 1:yi(a,i,u),Pi(i),m&512&&(en||f===null||Si(f,f.return)),m&64&&hi&&(i=i.updateQueue,i!==null&&(a=i.callbacks,a!==null&&(m=i.shared.hiddenCallbacks,i.shared.hiddenCallbacks=m===null?a:m.concat(a))));break;case 26:if(Wr){x=ls,yi(a,i,u),Pi(i),m&512&&(en||f===null||Si(f,f.return)),m&4&&(u=f!==null?f.memoizedState:null,m=i.memoizedState,f===null?m===null?i.stateNode===null?i.stateNode=hi?gS(i.type,i.memoizedProps,a.containerInfo,i):Uw(x,i.type,i.memoizedProps,i):hi||jp(x,i.type,i.stateNode):i.stateNode=pS(x,m,i.memoizedProps):u!==m?(u===null?(a=f.stateNode,a===null||en||em(a)):mS(u),m===null?hi||jp(x,i.type,i.stateNode):pS(x,m,i.memoizedProps)):m===null&&i.stateNode!==null&&fp(i,i.memoizedProps,f.memoizedProps));break}case 27:if(Ln){yi(a,i,u),Pi(i),m&512&&(en||f===null||Si(f,f.return)),f!==null&&m&4&&fp(i,i.memoizedProps,f.memoizedProps);break}case 5:if(x=Ps,Ps=!1,yi(a,i,u),Ps=x,Pi(i),m&512&&(en||f===null||Si(f,f.return)),Pn){if(i.flags&32){a=i.stateNode;try{tS(a),Li=!0}catch(Re){Kt(i,i.return,Re)}}m&4&&i.stateNode!=null&&(a=i.memoizedProps,fp(i,a,f!==null?f.memoizedProps:a)),m&1024&&(gm=!0)}else ws&&i.alternate!==null&&(i.alternate.stateNode=i.stateNode);break;case 6:if(yi(a,i,u),Pi(i),m&4&&Pn){if(i.stateNode===null)throw Error(r(162));a=i.memoizedProps,m=f!==null?f.memoizedProps:a,u=i.stateNode;try{LT(u,m,a),Li=!0}catch(Re){Kt(i,i.return,Re)}}break;case 3:if(Li=!1,Wr?(Ow(),x=ls,ls=Uf(a.containerInfo),yi(a,i,u),ls=x):yi(a,i,u),Pi(i),m&4){if(Pn&&bi&&f!==null&&f.memoizedState.isDehydrated)try{Ew(a.containerInfo)}catch(Re){Kt(i,i.return,Re)}if(ws){m=a.containerInfo,a=a.pendingChildren;try{oS(m,a),Li=!0}catch(Re){Kt(i,i.return,Re)}}}gm&&(gm=!1,gx(i)),Li=!1;break;case 4:f=Ps,Ps=hi,x=jv(),Wr?(L=ls,ls=Uf(i.stateNode.containerInfo),yi(a,i,u),Pi(i),ls=L):(yi(a,i,u),Pi(i)),Li&&Ju&&(Jf=!0),Li=x,Ps=f,m&4&&ws&&nx(i.stateNode,i,i.stateNode.pendingChildren);break;case 12:yi(a,i,u),Pi(i);break;case 31:yi(a,i,u),Pi(i),m&4&&(a=i.updateQueue,a!==null&&(i.updateQueue=null,wf(i,a)));break;case 13:yi(a,i,u),Pi(i),i.child.flags&8192&&i.memoizedState!==null!=(f!==null&&f.memoizedState!==null)&&(id=Qi()),m&4&&(a=i.updateQueue,a!==null&&(i.updateQueue=null,wf(i,a)));break;case 22:x=i.memoizedState!==null,L=f!==null&&f.memoizedState!==null;var X=hi,le=en,be=Ps;hi=X||x,Ps=be||x,en=le||L,yi(a,i,u),en=le,Ps=be,hi=X,Pi(i),m&8192&&(a=i.stateNode,a._visibility=x?a._visibility&-2:a._visibility|1,!x||f===null||L||hi||en||(a=Ln?2:0,u=L||en,f=hi,L=en,hi=x||hi,en=u,Ea(i,a),hi=f,en=L),Pn&&(x||!Ps)&&Sp(i,x)),m&4&&(a=i.updateQueue,a!==null&&(m=a.retryQueue,m!==null&&(a.retryQueue=null,wf(i,m))));break;case 19:yi(a,i,u),Pi(i),m&4&&(a=i.updateQueue,a!==null&&(i.updateQueue=null,wf(i,a)));break;case 30:m&512&&(en||f===null||Si(f,f.return)),m=jv(),x=Ju,L=(u&335544064)===u,X=i.memoizedProps,Ju=L&&G(X.default,X.update)!=="none",yi(a,i,u),Pi(i),L&&f!==null&&Li&&(i.flags|=4),Ju=x,Li=m;break;case 21:break;case 7:m&512&&(en||f===null||Si(f,f.return)),f&&f.stateNode!==null&&jT(i,f.stateNode);default:yi(a,i,u),Pi(i)}}function Pi(i){var a=i.flags;if(a&2){try{for(var u,f=i.return;f!==null;){if(tx(f)){u=f;break}f=f.return}f=null;for(var m=i.return;m!==null;){if(up(m)){var x=m.stateNode;f===null?f=[x]:f.push(x)}if(lp(m))break;m=m.return}var L=f;if(Pn){if(u==null)throw Error(r(160));switch(u.tag){case 27:if(Ln){var X=u.stateNode,le=dp(i);bf(i,le,X,L);break}case 5:var be=u.stateNode;u.flags&32&&(tS(be),u.flags&=-33);var Re=dp(i);bf(i,Re,be,L);break;case 3:case 4:var Be=u.stateNode.containerInfo,$e=dp(i);hp(i,$e,Be,L);break;default:throw Error(r(161))}}else pp(i,L)}catch(Pt){Kt(i,i.return,Pt)}i.flags&=-3}a&4096&&(i.flags&=-4097)}function gx(i){if(i.subtreeFlags&1024)for(i=i.child;i!==null;){var a=i;gx(a),a.tag===5&&a.flags&1024&&ST(a.stateNode),i=i.sibling}}function fl(i,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)_x(a,i),a=a.sibling;else ux(a)}function _x(i,a){var u=i.alternate;if(u===null)mp(i,!1);else switch(i.tag){case 3:if(_m=Ls=!1,sx(),fl(a,i),!Ls&&!Jf){if(i=Cs,i!==null)for(var f=0;f<i.length;f+=3)VT(i[f],i[f+1],i[f+2]);WT(a.containerInfo),_m=!0}Cs=null;break;case 5:fl(a,i);break;case 4:f=Ls,Ls=!1,fl(a,i),Ls&&(Jf=!0),Ls=f;break;case 22:i.memoizedState===null&&(u.memoizedState!==null?mp(i,!1):fl(a,i));break;case 30:f=Ls;var m=sx();Ls=!1,fl(a,i),Ls&&(i.flags|=4);var x=i.memoizedProps,L=i.stateNode;a=K(x,L),L=K(u.memoizedProps,L);var X=G(x.default,x.update);X==="none"?u=!1:(x=u.memoizedState,u.memoizedState=null,u=i.child,ji=0,u=xp(i,u,a,L,X,x,!0),ji!==(x===null?0:x.length)&&(i.flags|=32)),(i.flags&4)!==0&&u?(hl(i,i.memoizedProps.onUpdate),Cs=m):m!==null&&(m.push.apply(m,Cs),Cs=m),Ls=(i.flags&32)!==0?!0:f;break;default:fl(a,i)}}function Es(i,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)cx(i,a.alternate,a),a=a.sibling}function Ea(i,a){for(i=i.child;i!==null;){var u=i,f=a;switch(u.tag){case 0:case 11:case 14:case 15:Ma(4,u,u.return),Ea(u,f);break;case 1:Si(u,u.return);var m=u.stateNode;typeof m.componentWillUnmount=="function"&&Qv(u,u.return,m),Ea(u,f);break;case 27:Ln&&(f&2)!==0&&xS(u.stateNode,u.type,u.memoizedProps);case 5:Si(u,u.return),u.tag!==5&&u.tag!==27||Fu(u),Ea(u,f);break;case 6:Fu(u);break;case 26:Si(u,u.return),Wr&&(m=u.stateNode,u.memoizedState!==null||m===null||en||em(m)),Ea(u,f);break;case 22:u.memoizedState===null&&Ea(u,f);break;case 30:Si(u,u.return),Ea(u,f);break;case 7:Si(u,u.return);default:Ea(u,f)}i=i.sibling}}function os(i,a,u){for(u=(a.subtreeFlags&8772)!==0?u:u&-2,a=a.child;a!==null;){var f=a.alternate,m=i,x=a,L=x.flags,X=(u&1)!==0;switch(x.tag){case 0:case 11:case 15:os(m,x,u),Uu(4,x);break;case 1:if(os(m,x,u),f=x,m=f.stateNode,typeof m.componentDidMount=="function")try{m.componentDidMount()}catch(Re){Kt(f,f.return,Re)}if(f=x,m=f.updateQueue,m!==null){var le=f.stateNode;try{var be=m.shared.hiddenCallbacks;if(be!==null)for(m.shared.hiddenCallbacks=null,m=0;m<be.length;m++)ba(be[m],le)}catch(Re){Kt(f,f.return,Re)}}X&&L&64&&Jv(x),bs(x,x.return);break;case 27:Ln&&(u&2)!==0&&ix(x);case 5:x.tag!==5&&x.tag!==27||ex(x),os(m,x,u),X&&f===null&&L&4&&cp(x),bs(x,x.return);break;case 6:ex(x);break;case 26:Wr&&(le=x.stateNode,x.memoizedState!==null||le===null||hi||jp(Uf(le.ownerDocument),x.type,le)),os(m,x,u),X&&f===null&&L&4&&cp(x),bs(x,x.return);break;case 12:os(m,x,u);break;case 31:os(m,x,u),X&&L&4&&hx(m,x);break;case 13:os(m,x,u),X&&L&4&&px(m,x);break;case 22:x.memoizedState===null&&os(m,x,u),bs(x,x.return);break;case 30:os(m,x,u),bs(x,x.return);break;case 7:bs(x,x.return);default:os(m,x,u)}a=a.sibling}}function Mp(i,a){var u=null;i!==null&&i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(u=i.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==u&&(i!=null&&i.refCount++,u!=null&&st(u))}function Ep(i,a){i=null,a.alternate!==null&&(i=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==i&&(a.refCount++,i!=null&&st(i))}function Vr(i,a,u,f){var m=(u&335544064)===u;if(a.subtreeFlags&(m?10262:10256))for(a=a.child;a!==null;)vx(i,a,u,f),a=a.sibling;else m&&lx(a)}function vx(i,a,u,f){var m=(u&335544064)===u;m&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Ef(a);var x=a.flags;switch(a.tag){case 0:case 11:case 15:Vr(i,a,u,f),x&2048&&Uu(9,a);break;case 1:Vr(i,a,u,f);break;case 3:Vr(i,a,u,f),m&&Pn&&_m&&XT(i.containerInfo),x&2048&&(i=null,a.alternate!==null&&(i=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==i&&(a.refCount++,i!=null&&st(i)));break;case 12:if(x&2048){Vr(i,a,u,f),i=a.stateNode;try{var L=a.memoizedProps,X=L.id,le=L.onPostCommit;typeof le=="function"&&le(X,a.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(be){Kt(a,a.return,be)}}else Vr(i,a,u,f);break;case 31:Vr(i,a,u,f);break;case 13:Vr(i,a,u,f);break;case 23:break;case 22:L=a.stateNode,X=a.alternate,a.memoizedState!==null?(m&&X!==null&&X.memoizedState===null&&Ef(X),L._visibility&2?Vr(i,a,u,f):zu(i,a)):(m&&X!==null&&X.memoizedState!==null&&Ef(a),L._visibility&2?Vr(i,a,u,f):(L._visibility|=2,dl(i,a,u,f,(a.subtreeFlags&10256)!==0||!1))),x&2048&&Mp(X,a);break;case 24:Vr(i,a,u,f),x&2048&&Ep(a.alternate,a);break;case 30:m&&(m=a.alternate,m!==null&&(Ms(m.child,!0),Ms(a.child,!0))),Vr(i,a,u,f);break;default:Vr(i,a,u,f)}}function dl(i,a,u,f,m){for(m=m&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var x=i,L=a,X=u,le=f,be=L.flags;switch(L.tag){case 0:case 11:case 15:dl(x,L,X,le,m),Uu(8,L);break;case 23:break;case 22:var Re=L.stateNode;L.memoizedState!==null?Re._visibility&2?dl(x,L,X,le,m):zu(x,L):(Re._visibility|=2,dl(x,L,X,le,m)),m&&be&2048&&Mp(L.alternate,L);break;case 24:dl(x,L,X,le,m),m&&be&2048&&Ep(L.alternate,L);break;default:dl(x,L,X,le,m)}a=a.sibling}}function zu(i,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var u=i,f=a,m=f.flags;switch(f.tag){case 22:zu(u,f),m&2048&&Mp(f.alternate,f);break;case 24:zu(u,f),m&2048&&Ep(f.alternate,f);break;default:zu(u,f)}a=a.sibling}}function Ta(i,a,u){if(i.subtreeFlags&Eo)for(i=i.child;i!==null;)xx(i,a,u),i=i.sibling}function xx(i,a,u){switch(i.tag){case 26:if(Ta(i,a,u),i.flags&Eo)if(i.memoizedState!==null)zw(u,ls,i.memoizedState,i.memoizedProps);else{var f=i.stateNode,m=i.type;i=i.memoizedProps,((a&335544128)===a||Kp(m,i))&&eS(u,f,m,i)}break;case 5:Ta(i,a,u),i.flags&Eo&&(f=i.stateNode,m=i.type,i=i.memoizedProps,((a&335544128)===a||Kp(m,i))&&eS(u,f,m,i));break;case 3:case 4:Wr?(f=ls,ls=Uf(i.stateNode.containerInfo),Ta(i,a,u),ls=f):Ta(i,a,u);break;case 22:i.memoizedState===null&&(f=i.alternate,f!==null&&f.memoizedState!==null?(f=Eo,Eo=16777216,Ta(i,a,u),Eo=f):Ta(i,a,u));break;case 30:(i.flags&Eo)!==0&&(f=i.memoizedProps.name,f!=null&&f!=="auto"&&(m=i.stateNode,m.paired=null,xr===null&&(xr=new Map),xr.set(f,m))),Ta(i,a,u);break;default:Ta(i,a,u)}}function Sx(i){var a=i.alternate;if(a!==null&&(i=a.child,i!==null)){a.child=null;do a=i.sibling,i.sibling=null,i=a;while(i!==null)}}function ku(i){var a=i.deletions;if((i.flags&16)!==0){if(a!==null)for(var u=0;u<a.length;u++){var f=a[u];pi=f,bx(f,i)}Sx(i)}if(i.subtreeFlags&10256)for(i=i.child;i!==null;)yx(i),i=i.sibling}function yx(i){switch(i.tag){case 0:case 11:case 15:ku(i),i.flags&2048&&Ma(9,i,i.return);break;case 3:ku(i);break;case 12:ku(i);break;case 22:var a=i.stateNode;i.memoizedState!==null&&a._visibility&2&&(i.return===null||i.return.tag!==13)?(a._visibility&=-3,Af(i)):ku(i);break;default:ku(i)}}function Af(i){var a=i.deletions;if((i.flags&16)!==0){if(a!==null)for(var u=0;u<a.length;u++){var f=a[u];pi=f,bx(f,i)}Sx(i)}for(i=i.child;i!==null;){switch(a=i,a.tag){case 0:case 11:case 15:Ma(8,a,a.return),Af(a);break;case 22:u=a.stateNode,u._visibility&2&&(u._visibility&=-3,Af(a));break;default:Af(a)}i=i.sibling}}function bx(i,a){for(;pi!==null;){var u=pi;switch(u.tag){case 0:case 11:case 15:Ma(8,u,a);break;case 23:case 22:if(u.memoizedState!==null&&u.memoizedState.cachePool!==null){var f=u.memoizedState.cachePool.pool;f!=null&&f.refCount++}break;case 24:st(u.memoizedState.cache)}if(f=u.child,f!==null)f.return=u,pi=f;else e:for(u=i;pi!==null;){f=pi;var m=f.sibling,x=f.return;if(dx(f),f===u){pi=null;break e}if(m!==null){m.return=x,pi=m;break e}pi=x}}}function Tp(i){var a=cT(i);if(a!=null){if(typeof a.memoizedProps["data-testname"]!="string")throw Error(r(364));return a}if(i=MT(i),i===null)throw Error(r(362));return i.stateNode.current}function wp(i,a){var u=i.tag;switch(a.$$typeof){case Qf:if(i.type===a.value)return!0;break;case jf:e:{for(a=a.value,i=[i,0],u=0;u<i.length;){var f=i[u++],m=f.tag,x=i[u++],L=a[x];if(m!==5&&m!==26&&m!==27||!Vu(f)){for(;L!=null&&wp(f,L);)x++,L=a[x];if(x===a.length){a=!0;break e}else for(f=f.child;f!==null;)i.push(f,x),f=f.sibling}}a=!1}return a;case ed:if((u===5||u===26||u===27)&&wT(i.stateNode,a.value))return!0;break;case nd:if((u===5||u===6||u===26||u===27)&&(i=TT(i),i!==null&&0<=i.indexOf(a.value)))return!0;break;case td:if((u===5||u===26||u===27)&&(i=i.memoizedProps["data-testname"],typeof i=="string"&&i.toLowerCase()===a.value.toLowerCase()))return!0;break;default:throw Error(r(365))}return!1}function Ap(i){switch(i.$$typeof){case Qf:return"<"+(_(i.value)||"Unknown")+">";case jf:return":has("+(Ap(i)||"")+")";case ed:return'[role="'+i.value+'"]';case nd:return'"'+i.value+'"';case td:return'[data-testname="'+i.value+'"]';default:throw Error(r(365))}}function Mx(i,a){var u=[];i=[i,0];for(var f=0;f<i.length;){var m=i[f++],x=m.tag,L=i[f++],X=a[L];if(x!==5&&x!==26&&x!==27||!Vu(m)){for(;X!=null&&wp(m,X);)L++,X=a[L];if(L===a.length)u.push(m);else for(m=m.child;m!==null;)i.push(m,L),m=m.sibling}}return u}function Rp(i,a){if(!Gu)throw Error(r(363));i=Tp(i),i=Mx(i,a),a=[],i=Array.from(i);for(var u=0;u<i.length;){var f=i[u++],m=f.tag;if(m===5||m===26||m===27)Vu(f)||a.push(f.stateNode);else for(f=f.child;f!==null;)i.push(f),f=f.sibling}return a}function pr(){return(Dt&2)!==0&&zt!==0?zt&-zt:lt.T!==null?de():dT()}function Ex(){if(yr===0)if((zt&536870912)===0||Et){var i=Ff;Ff<<=1,(Ff&3932160)===0&&(Ff=262144),yr=i}else yr=536870912;return i=Ei.current,i!==null&&(i.flags|=32),yr}function hl(i,a){if(a!=null){var u=i.stateNode,f=u.ref;f===null&&(f=u.ref=iS(K(i.memoizedProps,u))),Ul===null&&(Ul=[]),Ul.push(a.bind(null,f))}}function Ji(i,a,u){(i===hn&&(nn===2||nn===9)||i.cancelPendingCommit!==null)&&(pl(i,0),wa(i,zt,yr,!1)),E(i,u),((Dt&2)===0||i!==hn)&&(i===hn&&((Dt&2)===0&&(To|=u),Hn===4&&wa(i,zt,yr,!1)),ye(i))}function Tx(i,a,u){if((Dt&6)!==0)throw Error(r(327));var f=!u&&(a&127)===0&&(a&i.expiredLanes)===0||T(i,a),m=f?zE(i,a):Pp(i,a,!0),x=f;do{if(m===0){Nl&&!f&&wa(i,a,0,!1);break}else{if(u=i.current.alternate,x&&!OE(u)){m=Pp(i,a,!1),x=!1;continue}if(m===2){if(x=a,i.errorRecoveryDisabledLanes&x)var L=0;else L=i.pendingLanes&-536870913,L=L!==0?L:L&536870912?536870912:0;if(L!==0){a=L;e:{var X=i;m=ju;var le=bi&&X.current.memoizedState.isDehydrated;if(le&&(pl(X,L).flags|=256),L=Pp(X,L,!1),L!==2&&L!==6){if(vm&&!le){X.errorRecoveryDisabledLanes|=x,To|=x,m=4;break e}x=tr,tr=m,x!==null&&(tr===null?tr=x:tr.push.apply(tr,x))}m=L}if(x=!1,m!==2)continue}}if(m===1){pl(i,0),wa(i,a,0,!0);break}e:{switch(f=i,x=m,x){case 0:case 1:throw Error(r(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:wa(f,a,yr,!Da);break e;case 2:tr=null;break;case 3:case 5:break;default:throw Error(r(329))}if((a&62914560)===a&&(m=id+300-Qi(),10<m)){if(wa(f,a,yr,!Da),S(f,0,!0)!==0)break e;Ns=a,f.timeoutHandle=lT(wx.bind(null,f,u,tr,rd,Sm,a,yr,To,Dl,Da,x,"Throttled",-0,0),m);break e}wx(f,u,tr,rd,Sm,a,yr,To,Dl,Da,x,null,-0,0)}}break}while(!0);ye(i)}function wx(i,a,u,f,m,x,L,X,le,be,Re,Be,$e,Pt){i.timeoutHandle=go;var Yt=a.subtreeFlags,Oa=(x&335544064)===x;if(Be=null,(Oa||Yt&8192||(Yt&16785408)===16785408)&&(Be=_T(),xr=null,xx(a,x,Be),Oa&&vT(Be,i.containerInfo),Yt=(x&62914560)===x?id-Qi():(x&4194048)===x?PS-Qi():0,Yt=xT(Be,Yt),Yt!==null)){Ns=x,i.cancelPendingCommit=Yt(Ux.bind(null,i,a,x,u,f,m,L,X,le,be,Re,Be,null,$e,Pt)),wa(i,x,L,!be);return}Ux(i,a,x,u,f,m,L,X,le,be,Re,Be)}function OE(i){for(var a=i;;){var u=a.tag;if((u===0||u===11||u===15)&&a.flags&16384&&(u=a.updateQueue,u!==null&&(u=u.stores,u!==null)))for(var f=0;f<u.length;f++){var m=u[f],x=m.getSnapshot;m=m.value;try{if(!vr(x(),m))return!1}catch{return!1}}if(u=a.child,a.subtreeFlags&16384&&u!==null)u.return=a,a=u;else{if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function wa(i,a,u,f){a=R(i,a),a&=~xm,a&=~To,i.suspendedLanes|=a,i.pingedLanes&=~a,f&&(i.warmLanes|=a),f=i.expirationTimes;for(var m=a;0<m;){var x=31-gr(m),L=1<<x;f[x]=-1,m&=~L}u!==0&&z(i,u,a)}function Ax(){return(Dt&6)===0?(ge(0),!1):!0}function Cp(){if(It!==null){if(nn===0)var i=It.return;else i=It,ea=_o=null,Je(i),Rl=null,Ku=0,i=It;for(;i!==null;)Zv(i.alternate,i),i=i.return;It=null}}function pl(i,a){var u=i.timeoutHandle;return u!==go&&(i.timeoutHandle=go,uT(u)),u=i.cancelPendingCommit,u!==null&&(i.cancelPendingCommit=null,u()),Ns=0,Cp(),hn=i,It=u=Zs(i.current,null),zt=a,nn=0,Sr=null,Da=!1,Nl=T(i,a),vm=!1,Dl=yr=xm=To=Ia=Hn=0,tr=ju=null,Sm=!1,na=R(i,a),$t(),u}function Rx(i,a){gt=null,lt.H=Kf,a===Al||a===Wf?(a=Ve(),nn=3):a===cm?(a=Ve(),nn=4):nn=a===pm?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Sr=a,It===null&&(Hn=1,mf(i,We(a,i.current)))}function Cx(){var i=Ei.current;return i===null?!0:(zt&4194048)===zt?Gi===null:(zt&62914560)===zt||(zt&536870912)!==0?i===Gi:!1}function Px(){var i=lt.H;return lt.H=Kf,i===null?Kf:i}function Lx(){var i=lt.A;return lt.A=tA,i}function Rf(){Hn=4,Da||(zt&4194048)!==zt&&Ei.current!==null||(Nl=!0),(Ia&134217727)===0&&(To&134217727)===0||hn===null||wa(hn,zt,yr,!1)}function Pp(i,a,u){var f=Dt;Dt|=2;var m=Px(),x=Lx();(hn!==i||zt!==a)&&(rd=null,pl(i,a)),a=!1;var L=Hn;e:do try{if(nn!==0&&It!==null){var X=It,le=Sr;switch(nn){case 8:Cp(),L=6;break e;case 3:case 2:case 9:case 6:Ei.current===null&&(a=!0);var be=nn;if(nn=0,Sr=null,ml(i,X,le,be),u&&Nl){L=0;break e}break;default:be=nn,nn=0,Sr=null,ml(i,X,le,be)}}FE(),L=Hn;break}catch(Re){Rx(i,Re)}while(!0);return a&&i.shellSuspendCounter++,ea=_o=null,Dt=f,lt.H=m,lt.A=x,It===null&&(hn=null,zt=0,$t()),L}function FE(){for(;It!==null;)Nx(It)}function zE(i,a){var u=Dt;Dt|=2;var f=Px(),m=Lx();hn!==i||zt!==a?(rd=null,ec=Qi()+500,pl(i,a)):Nl=T(i,a);e:do try{if(nn!==0&&It!==null){a=It;var x=Sr;t:switch(nn){case 1:nn=0,Sr=null,ml(i,a,x,1);break;case 2:case 9:if(_e(x)){nn=0,Sr=null,Dx(a);break}a=function(){nn!==2&&nn!==9||hn!==i||(nn=7),ye(i)},x.then(a,a);break e;case 3:nn=7;break e;case 4:nn=5;break e;case 7:_e(x)?(nn=0,Sr=null,Dx(a)):(nn=0,Sr=null,ml(i,a,x,7));break;case 5:var L=null;switch(It.tag){case 26:L=It.memoizedState;case 5:case 27:var X=It,le=X.type,be=X.pendingProps;if(L?_S(L):jx(X.stateNode,le,be)){nn=0,Sr=null;var Re=X.sibling;if(Re!==null)It=Re;else{var Be=X.return;Be!==null?(It=Be,Cf(Be)):It=null}break t}}nn=0,Sr=null,ml(i,a,x,5);break;case 6:nn=0,Sr=null,ml(i,a,x,6);break;case 8:Cp(),Hn=6;break e;default:throw Error(r(462))}}kE();break}catch($e){Rx(i,$e)}while(!0);return ea=_o=null,lt.H=f,lt.A=m,Dt=u,It!==null?0:(hn=null,zt=0,$t(),Hn)}function kE(){for(;It!==null&&!Gw();)Nx(It)}function Nx(i){var a=Xv(i.alternate,i,na);i.memoizedProps=i.pendingProps,a===null?Cf(i):It=a}function Dx(i){var a=i,u=a.alternate;switch(a.tag){case 15:case 0:a=zv(u,a,a.pendingProps,a.type,void 0,zt);break;case 11:a=zv(u,a,a.pendingProps,a.type.render,a.ref,zt);break;case 5:Je(a);var f=a;bi&&f===di&&(Et?(Lt(f),f.tag===5&&f.stateNode!=null&&(En=f.stateNode)):(Lt(f),Et=!0));default:Zv(u,a),a=It=kx(a,na),a=Xv(u,a,na)}i.memoizedProps=i.pendingProps,a===null?Cf(i):It=a}function ml(i,a,u,f){ea=_o=null,Je(a),Rl=null,Ku=0;var m=a.return;try{if(RE(i,m,a,u,zt)){Hn=1,mf(i,We(u,i.current)),It=null;return}}catch(x){if(m!==null)throw It=m,x;Hn=1,mf(i,We(u,i.current)),It=null;return}a.flags&32768?(Et||f===1?i=!0:Nl||(zt&536870912)!==0?i=!1:(Da=i=!0,(f===2||f===9||f===3||f===6)&&(f=Ei.current,f!==null&&f.tag===13&&(f.flags|=16384))),Ix(a,i)):Cf(a)}function Cf(i){var a=i;do{if((a.flags&32768)!==0){Ix(a,Da);return}i=a.return;var u=NE(a.alternate,a,na);if(u!==null){It=u;return}if(a=a.sibling,a!==null){It=a;return}It=a=i}while(a!==null);Hn===0&&(Hn=5)}function Ix(i,a){do{var u=DE(i.alternate,i);if(u!==null){u.flags&=32767,It=u;return}if(u=i.return,u!==null&&(u.flags|=32768,u.subtreeFlags=0,u.deletions=null),!a&&(i=i.sibling,i!==null)){It=i;return}It=i=u}while(i!==null);Hn=6,It=null}function Ux(i,a,u,f,m,x,L,X,le,be,Re,Be){i.cancelPendingCommit=null;do Bu();while(Dn!==0);if((Dt&6)!==0)throw Error(r(327));if(a!==null){if(a===i.current)throw Error(r(177));i===hn&&(It=hn=null,zt=0),wo=a,us=i,Ns=u,bm=m,LS=f,BE(i,a,u,L,X,le,Be)}}function BE(i,a,u,f,m,x,L){var X=a.lanes|a.childLanes;if(ym=X,X|=fm,A(i,u,X,f,m,x),Ul=null,(u&335544064)===u?(Ol=N(i),f=10262):(Ol=null,f=10256),(a.subtreeFlags&f)!==0||(a.flags&f)!==0?(i.callbackNode=null,i.callbackPriority=0,YE(im,function(){return Ip(),null})):(i.callbackNode=null,i.callbackPriority=0),Zf=!1,f=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||f){f=lt.T,lt.T=null,m=Qs(),fi(2),x=Dt,Dt|=4;try{IE(i,a,u)}finally{Dt=x,fi(m),lt.T=f}}Dn=1,Zf?Il=$T(L,i.containerInfo,Ol,Lp,Np,GE,Dp,Ip,HE,null,null):(Lp(),Np(),Dp())}function HE(i){if(Dn!==0){var a=us.onRecoverableError;a(i,{componentStack:null})}}function GE(){Dn===3&&(Dn=0,_x(wo,us),Dn=4)}function Lp(){if(Dn===1){Dn=0;var i=us,a=wo,u=Ns,f=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||f){f=lt.T,lt.T=null;var m=Qs();fi(2);var x=Dt;Dt|=4;try{Ju=Jf=!1,mx(a,i,u),aT(i.containerInfo)}finally{Dt=x,fi(m),lt.T=f}}i.current=a,Dn=2}}function Np(){if(Dn===2){Dn=0;var i=us,a=wo,u=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||u){u=lt.T,lt.T=null;var f=Qs();fi(2);var m=Dt;Dt|=4;try{cx(i,a.alternate,a)}finally{Dt=m,fi(f),lt.T=u}}Dn=3}}function Dp(){if(Dn===4||Dn===3){Dn=0;var i=Il;Il=null,Vw();var a=us,u=wo,f=Ns,m=LS,x=(f&335544064)===f?10262:10256;if((u.subtreeFlags&x)!==0||(u.flags&x)!==0?Dn=5:(Dn=0,wo=us=null,Ox(a,a.pendingLanes)),x=a.pendingLanes,x===0&&(Ua=null),$(f),u=u.stateNode,_r&&typeof _r.onCommitFiberRoot=="function")try{_r.onCommitFiberRoot(Wu,u,void 0,(u.current.flags&128)===128)}catch{}if(m!==null){u=lt.T,x=Qs(),fi(2),lt.T=null;try{for(var L=a.onRecoverableError,X=0;X<m.length;X++){var le=m[X];L(le.value,{componentStack:le.stack})}}finally{lt.T=u,fi(x)}}if(m=Ul,L=Ol,Ol=null,m!==null&&(Ul=null,L===null&&(L=[]),i!==null))for(le=0;le<m.length;le++)u=(0,m[le])(L),u!==void 0&&ZT(i,u);(Ns&3)!==0&&Bu(),ye(a),x=a.pendingLanes,(f&261930)!==0&&(x&42)!==0?a===sd?tc++:(tc=0,sd=a):(tc=0,sd=null),bi&&Rw(),ge(0)}}function Ox(i,a){(i.pooledCacheLanes&=a)===0&&(a=i.pooledCache,a!=null&&(i.pooledCache=null,st(a)))}function Bu(){return Il!==null&&(KT(Il),Il=null),Lp(),Np(),Dp(),Ip()}function Ip(){if(Dn!==5)return!1;var i=us,a=ym;ym=0;var u=$(Ns),f=32>u?32:u;u=lt.T;var m=Qs();try{fi(f),lt.T=null,f=bm,bm=null;var x=us,L=Ns;if(Dn=0,wo=us=null,Ns=0,(Dt&6)!==0)throw Error(r(331));var X=Dt;if(Dt|=4,yx(x.current),vx(x,x.current,L,f),Dt=X,ge(0,!1),_r&&typeof _r.onPostCommitFiberRoot=="function")try{_r.onPostCommitFiberRoot(Wu,x)}catch{}return!0}finally{fi(m),lt.T=u,Ox(i,a)}}function Fx(i,a,u){a=We(u,a),a=Jh(i.stateNode,a,2),i=kn(i,a,2),i!==null&&(E(i,2),ye(i))}function Kt(i,a,u){if(i.tag===3)Fx(i,i,u);else for(;a!==null;){if(a.tag===3){Fx(a,i,u);break}else if(a.tag===1){var f=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Ua===null||!Ua.has(f))){i=We(u,i),u=Pv(2),f=kn(a,u,2),f!==null&&(Lv(u,f,a,i),E(f,2),ye(f));break}}a=a.return}}function Up(i,a,u){var f=i.pingCache;if(f===null){f=i.pingCache=new nA;var m=new Set;f.set(a,m)}else m=f.get(a),m===void 0&&(m=new Set,f.set(a,m));m.has(u)||(vm=!0,m.add(u),i=VE.bind(null,i,a,u),a.then(i,i))}function VE(i,a,u){var f=i.pingCache;f!==null&&f.delete(a),i.pingedLanes|=i.suspendedLanes&u,i.warmLanes&=~u,hn===i&&(zt&u)===u&&((Hn===4||Hn===3&&(zt&62914560)===zt&&300>Qi()-id)&&(Dt&2)===0?pl(i,0):xm|=u,Dl===zt&&(Dl=0)),ye(i)}function zx(i,a){a===0&&(a=P()),i=Gt(i,a),i!==null&&(E(i,a),ye(i))}function WE(i){var a=i.memoizedState,u=0;a!==null&&(u=a.retryLane),zx(i,u)}function XE(i,a){var u=0;switch(i.tag){case 31:case 13:var f=i.stateNode,m=i.memoizedState;m!==null&&(u=m.retryLane);break;case 19:f=i.stateNode;break;case 22:f=i.stateNode._retryCache;break;default:throw Error(r(314))}f!==null&&f.delete(a),zx(i,u)}function YE(i,a){return kf(i,a)}function qE(i,a,u,f){this.tag=i,this.key=u,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Op(i){return i=i.prototype,!(!i||!i.isReactComponent)}function Zs(i,a){var u=i.alternate;return u===null?(u=t(i.tag,a,i.key,i.mode),u.elementType=i.elementType,u.type=i.type,u.stateNode=i.stateNode,u.alternate=i,i.alternate=u):(u.pendingProps=a,u.type=i.type,u.flags=0,u.subtreeFlags=0,u.deletions=null),u.flags=i.flags&1206910976,u.childLanes=i.childLanes,u.lanes=i.lanes,u.child=i.child,u.memoizedProps=i.memoizedProps,u.memoizedState=i.memoizedState,u.updateQueue=i.updateQueue,a=i.dependencies,u.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},u.sibling=i.sibling,u.index=i.index,u.ref=i.ref,u.refCleanup=i.refCleanup,u}function kx(i,a){i.flags&=1206910978;var u=i.alternate;return u===null?(i.childLanes=0,i.lanes=a,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=u.childLanes,i.lanes=u.lanes,i.child=u.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=u.memoizedProps,i.memoizedState=u.memoizedState,i.updateQueue=u.updateQueue,i.type=u.type,a=u.dependencies,i.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),i}function Pf(i,a,u,f,m,x){var L=0;if(f=i,typeof f=="function")Op(f)&&(L=1);else if(typeof f=="string")L=Wr&&Ln?dS(i,u,Mi.current)?26:SS(i)?27:5:Wr?dS(i,u,Mi.current)?26:5:Ln&&SS(i)?27:5;else e:switch(f){case Yp:return i=t(31,u,a,m),i.elementType=Yp,i.lanes=x,i;case _l:return mo(u.children,m,x,a);case Yx:L=8,m|=24;break;case Hp:return i=t(12,u,a,m|2),i.elementType=Hp,i.lanes=x,i;case Vp:return i=t(13,u,a,m),i.elementType=Vp,i.lanes=x,i;case Wp:return i=t(19,u,a,m),i.elementType=Wp,i.lanes=x,i;case JE:case qp:return i=m|32,i=t(30,u,a,i),i.elementType=qp,i.lanes=x,i.stateNode={autoName:null,paired:null,clones:null,ref:null},i;default:if(typeof f=="object"&&f!==null)switch(f.$$typeof){case Js:L=10;break e;case qx:L=9;break e;case Gp:L=11;break e;case Xp:L=14;break e;case Aa:L=16,f=null;break e}L=29,u=Error(r(130,i===null?"null":typeof i,"")),f=null}return a=t(L,u,a,m),a.elementType=i,a.type=f,a.lanes=x,a}function mo(i,a,u,f){return i=t(7,i,f,a),i.lanes=u,i}function Fp(i,a,u){return i=t(6,i,null,a),i.lanes=u,i}function Bx(i){var a=t(18,null,null,0);return a.stateNode=i,a}function zp(i,a,u){return a=t(4,i.children!==null?i.children:[],i.key,a),a.lanes=u,a.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},a}function $E(i,a,u,f,m,x,L,X,le){this.tag=1,this.containerInfo=i,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=go,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=C(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=C(0),this.hiddenUpdates=C(null),this.identifierPrefix=f,this.onUncaughtError=m,this.onCaughtError=x,this.onRecoverableError=L,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=le,this.transitionTypes=null,this.incompleteTransitions=new Map}function Hx(i,a,u,f,m,x,L,X,le,be,Re,Be){return i=new $E(i,a,u,L,le,be,Re,Be,X),a=1,x===!0&&(a|=24),x=t(3,null,null,a),i.current=x,x.stateNode=i,a=je(),a.refCount++,i.pooledCache=a,a.refCount++,x.memoizedState={element:f,isDehydrated:u,cache:a},_n(x),i}function Gx(i){return i?(i=yl,i):yl}function Vx(i){var a=i._reactInternals;if(a===void 0)throw typeof i.render=="function"?Error(r(188)):(i=Object.keys(i).join(","),Error(r(268,i)));return i=c(a),i=i!==null?d(i):null,i===null?null:Hu(i.stateNode)}function Wx(i,a,u,f,m,x){m=Gx(m),f.context===null?f.context=m:f.pendingContext=m,f=an(a),f.payload={element:u},x=x===void 0?null:x,x!==null&&(f.callback=x),u=kn(i,f,a),u!==null&&(Ji(u,i,a),kr(u,i,a))}function Xx(i,a){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var u=i.retryLane;i.retryLane=u!==0&&u<a?u:a}}function kp(i,a){Xx(i,a),(i=i.alternate)&&Xx(i,a)}var Nt={},KE=$b,mr=iD,Bp=Object.assign,ZE=Symbol.for("react.element"),Lf=Symbol.for("react.transitional.element"),gl=Symbol.for("react.portal"),_l=Symbol.for("react.fragment"),Yx=Symbol.for("react.strict_mode"),Hp=Symbol.for("react.profiler"),qx=Symbol.for("react.consumer"),Js=Symbol.for("react.context"),Gp=Symbol.for("react.forward_ref"),Vp=Symbol.for("react.suspense"),Wp=Symbol.for("react.suspense_list"),Xp=Symbol.for("react.memo"),Aa=Symbol.for("react.lazy"),Yp=Symbol.for("react.activity"),JE=Symbol.for("react.legacy_hidden"),QE=Symbol.for("react.memo_cache_sentinel"),qp=Symbol.for("react.view_transition"),jE=Symbol.for("react.recoverable"),$x=Symbol.iterator,Kx=Symbol.for("react.optimistic_key"),eT=Symbol.for("react.client.reference"),Nf=Array.isArray,lt=KE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,tT=e.rendererVersion,nT=e.rendererPackageName,Zx=e.extraDevToolsConfig,Hu=e.getPublicInstance,iT=e.getRootHostContext,rT=e.getChildHostContext,sT=e.prepareForCommit,aT=e.resetAfterCommit,oT=e.createInstance;e.cloneMutableInstance;var $p=e.appendInitialChild,Jx=e.finalizeInitialChildren,Df=e.shouldSetTextContent,Qx=e.createTextInstance;e.cloneMutableTextInstance;var lT=e.scheduleTimeout,uT=e.cancelTimeout,go=e.noTimeout,Ts=e.isPrimaryRenderer;e.warnsIfNotActing;var Pn=e.supportsMutation,ws=e.supportsPersistence,bi=e.supportsHydration,cT=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var fT=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var fi=e.setCurrentUpdatePriority,Qs=e.getCurrentUpdatePriority,dT=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var hT=e.shouldAttemptEagerTransition,pT=e.detachDeletedInstance;e.requestPostPaintCallback;var mT=e.maySuspendCommit,gT=e.maySuspendCommitOnUpdate,Kp=e.maySuspendCommitInSyncRender,jx=e.preloadInstance,_T=e.startSuspendingCommit,eS=e.suspendInstance,vT=e.suspendOnActiveViewTransition,xT=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var vl=e.NotPendingTransition,js=e.HostTransitionContext,ST=e.resetFormInstance;e.bindToConsole;var yT=e.supportsMicrotasks,bT=e.scheduleMicrotask,Gu=e.supportsTestSelectors,MT=e.findFiberRoot,ET=e.getBoundingRect,TT=e.getTextContent,Vu=e.isHiddenSubtree,wT=e.matchAccessibilityRole,AT=e.setFocusIfFocusable,RT=e.setupIntersectionObserver,CT=e.appendChild,PT=e.appendChildToContainer,LT=e.commitTextUpdate,NT=e.commitMount,DT=e.commitUpdate,IT=e.insertBefore,UT=e.insertInContainerBefore,OT=e.removeChild,FT=e.removeChildFromContainer,tS=e.resetTextContent,zT=e.hideInstance,kT=e.hideTextInstance,BT=e.unhideInstance,HT=e.unhideTextInstance,nS=e.applyViewTransitionName,GT=e.restoreViewTransitionName,VT=e.cancelViewTransitionName,WT=e.cancelRootViewTransitionName,XT=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var Zp=e.measureInstance;e.measureClonedInstance;var If=e.wasInstanceInViewport,YT=e.hasInstanceChanged,qT=e.hasInstanceAffectedParent,$T=e.startViewTransition;e.startGestureTransition;var KT=e.stopViewTransition,ZT=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var iS=e.createViewTransitionInstance,JT=e.clearContainer,QT=e.createFragmentInstance,jT=e.updateFragmentInstanceFiber,rS=e.commitNewChildToFragmentInstance,ew=e.deleteChildFromFragmentInstance,tw=e.cloneInstance,sS=e.createContainerChildSet,aS=e.appendChildToContainerChildSet,nw=e.finalizeContainerChildren,oS=e.replaceContainerChildren,lS=e.cloneHiddenInstance,uS=e.cloneHiddenTextInstance,Jp=e.isSuspenseInstancePending,Qp=e.isSuspenseInstanceFallback,iw=e.getSuspenseInstanceFallbackErrorDetails,rw=e.registerSuspenseInstanceRetry,sw=e.canHydrateFormStateMarker,aw=e.isFormStateMarkerMatching,cS=e.getNextHydratableSibling,ow=e.getNextHydratableSiblingAfterSingleton,lw=e.getFirstHydratableChild,uw=e.getFirstHydratableChildWithinContainer,cw=e.getFirstHydratableChildWithinActivityInstance,fw=e.getFirstHydratableChildWithinSuspenseInstance,dw=e.getFirstHydratableChildWithinSingleton,hw=e.canHydrateInstance,pw=e.canHydrateTextInstance,mw=e.canHydrateActivityInstance,gw=e.canHydrateSuspenseInstance,_w=e.hydrateInstance,vw=e.hydrateTextInstance,xw=e.hydrateActivityInstance,Sw=e.hydrateSuspenseInstance,yw=e.getNextHydratableInstanceAfterActivityInstance,bw=e.getNextHydratableInstanceAfterSuspenseInstance,Mw=e.commitHydratedInstance,Ew=e.commitHydratedContainer,Tw=e.commitHydratedActivityInstance,ww=e.commitHydratedSuspenseInstance,Aw=e.finalizeHydratedChildren,Rw=e.flushHydrationEvents;e.clearActivityBoundary;var Cw=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var Pw=e.clearSuspenseBoundaryFromContainer,Lw=e.hideDehydratedBoundary,Nw=e.unhideDehydratedBoundary,fS=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var Dw=e.validateHydratableInstance,Iw=e.validateHydratableTextInstance,Wr=e.supportsResources,dS=e.isHostHoistableType,Uf=e.getHoistableRoot,hS=e.getResource,pS=e.acquireResource,mS=e.releaseResource,Uw=e.hydrateHoistable,jp=e.mountHoistable,em=e.unmountHoistable,gS=e.createHoistableInstance,Ow=e.prepareToCommitHoistables,Fw=e.mayResourceSuspendCommit,_S=e.preloadResource,zw=e.suspendResource,Ln=e.supportsSingletons,vS=e.resolveSingletonInstance,kw=e.acquireSingletonInstance,xS=e.releaseSingletonInstance,SS=e.isHostSingletonType,xl=e.isSingletonScope,tm=[],Sl=-1,yl={},gr=Math.clz32?Math.clz32:M,Bw=Math.log,Hw=Math.LN2,Of=256,Ff=262144,zf=4194304,kf=mr.unstable_scheduleCallback,nm=mr.unstable_cancelCallback,Gw=mr.unstable_shouldYield,Vw=mr.unstable_requestPaint,Qi=mr.unstable_now,yS=mr.unstable_ImmediatePriority,Ww=mr.unstable_UserBlockingPriority,im=mr.unstable_NormalPriority,Xw=mr.unstable_IdlePriority,Yw=mr.log,qw=mr.unstable_setDisableYieldValue,Wu=null,_r=null,$w=0,vr=typeof Object.is=="function"?Object.is:ne,bS=typeof reportError=="function"?reportError:function(i){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof i=="object"&&i!==null&&typeof i.message=="string"?String(i.message):String(i),error:i});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",i);return}console.error(i)},Kw=Object.prototype.hasOwnProperty,rm,MS,sm=!1,ES=new WeakMap,bl=[],Ml=0,Bf=null,Xu=0,Xr=[],Yr=0,Ra=null,As=1,Rs="",Mi=v(null),Yu=v(null),Ca=v(null),Hf=v(null),di=null,En=null,Et=!1,Pa=null,qr=!1,am=Error(r(519)),Gf=v(null),_o=null,ea=null,Zw=typeof AbortController<"u"?AbortController:function(){var i=[],a=this.signal={aborted:!1,addEventListener:function(u,f){i.push(f)}};this.abort=function(){a.aborted=!0,i.forEach(function(u){return u()})}},Jw=mr.unstable_scheduleCallback,Qw=mr.unstable_NormalPriority,Nn={$$typeof:Js,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},qu=null,El=null,Tl=null,om=!1,Vf=!1,lm=!1,vo=0,$u=null,um=0,xo=0,wl=null,TS=lt.S;lt.S=function(i,a){if(PS=Qi(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&ce(i,a),qu!==null)for(var u=El;u!==null;)O(u,qu),u=u.next;if(u=i.types,u!=null){for(var f=El;f!==null;)O(f,u),f=f.next;if(xo!==0){f=qu,f===null&&(f=qu=[]);for(var m=0;m<u.length;m++){var x=u[m];f.indexOf(x)===-1&&f.push(x)}}}TS!==null&&TS(i,a)};var So=v(null),Al=Error(r(460)),cm=Error(r(474)),Wf=Error(r(542)),Xf={then:function(){}},yo=null,Rl=null,Ku=0,bo=dn(!0),wS=dn(!1),$r=[],Cl=0,fm=0,La=!1,dm=!1,Na=v(null),Yf=v(0),Ei=v(null),Gi=null,Ti=v(0),ta=0,gt=null,un=null,Kn=null,qf=!1,Pl=!1,Mo=!1,$f=0,Zu=0,Ll=null,jw=0,Kf={readContext:nt,use:$s,useCallback:Ke,useContext:Ke,useEffect:Ke,useImperativeHandle:Ke,useLayoutEffect:Ke,useInsertionEffect:Ke,useMemo:Ke,useReducer:Ke,useRef:Ke,useState:Ke,useDebugValue:Ke,useDeferredValue:Ke,useTransition:Ke,useSyncExternalStore:Ke,useId:Ke,useHostTransitionStatus:Ke,useFormState:Ke,useActionState:Ke,useOptimistic:Ke,useMemoCache:Ke,useCacheRefresh:Ke,useEffectEvent:Ke},AS={readContext:nt,use:$s,useCallback:function(i,a){return jt().memoizedState=[i,a===void 0?null:a],i},useContext:nt,useEffect:fv,useImperativeHandle:function(i,a,u){u=u!=null?u.concat([i]):null,df(4194308,4,mv.bind(null,a,i),u)},useLayoutEffect:function(i,a){return df(4194308,4,i,a)},useInsertionEffect:function(i,a){df(4,2,i,a)},useMemo:function(i,a){var u=jt();a=a===void 0?null:a;var f=i();if(Mo){k(!0);try{i()}finally{k(!1)}}return u.memoizedState=[f,a],f},useReducer:function(i,a,u){var f=jt();if(u!==void 0){var m=u(a);if(Mo){k(!0);try{u(a)}finally{k(!1)}}}else m=a;return f.memoizedState=f.baseState=m,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:m},f.queue=i,i=i.dispatch=AE.bind(null,gt,i),[f.memoizedState,i]},useRef:function(i){var a=jt();return i={current:i},a.memoizedState=i},useState:function(i){i=Vh(i);var a=i.queue,u=Ev.bind(null,gt,a);return a.dispatch=u,[i.memoizedState,u]},useDebugValue:Yh,useDeferredValue:function(i,a){var u=jt();return qh(u,i,a)},useTransition:function(){var i=Vh(!1);return i=Sv.bind(null,gt,i.queue,!0,!1),jt().memoizedState=i,[!1,i]},useSyncExternalStore:function(i,a,u){var f=gt,m=jt();if(Et){if(u===void 0)throw Error(r(407));u=u()}else{if(u=a(),hn===null)throw Error(r(349));(zt&127)!==0||Xn(f,a,u)}m.memoizedState=u;var x={value:u,getSnapshot:a};return m.queue=x,fv(Lu.bind(null,f,x,i),[i]),f.flags|=2048,ll(9,{destroy:void 0},Gr.bind(null,f,x,u,a),null),u},useId:function(){var i=jt(),a=hn.identifierPrefix;if(Et){var u=Rs,f=As;u=(f&~(1<<32-gr(f)-1)).toString(32)+u,a="_"+a+"R_"+u,u=$f++,0<u&&(a+="H"+u.toString(32)),a+="_"}else u=jw++,a="_"+a+"r_"+u.toString(32)+"_";return i.memoizedState=a},useHostTransitionStatus:$h,useFormState:av,useActionState:av,useOptimistic:function(i){var a=jt();a.memoizedState=a.baseState=i;var u={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=u,a=Kh.bind(null,gt,!0,u),u.dispatch=a,[i,a]},useMemoCache:Hr,useCacheRefresh:function(){return jt().memoizedState=wE.bind(null,gt)},useEffectEvent:function(i){var a=jt(),u={impl:i};return a.memoizedState=u,function(){if((Dt&2)!==0)throw Error(r(440));return u.impl.apply(void 0,arguments)}}},RS={readContext:nt,use:$s,useCallback:_v,useContext:nt,useEffect:Xh,useImperativeHandle:gv,useInsertionEffect:hv,useLayoutEffect:pv,useMemo:vv,useReducer:Ct,useRef:cv,useState:function(){return Ct(xi)},useDebugValue:Yh,useDeferredValue:function(i,a){var u=at();return xv(u,un.memoizedState,i,a)},useTransition:function(){var i=Ct(xi)[0],a=at().memoizedState;return[typeof i=="boolean"?i:Bn(i),a]},useSyncExternalStore:vn,useId:bv,useHostTransitionStatus:$h,useFormState:ov,useActionState:ov,useOptimistic:function(i,a){var u=at();return ev(u,un,i,a)},useMemoCache:Hr,useCacheRefresh:Mv,useEffectEvent:dv},eA={readContext:nt,use:$s,useCallback:_v,useContext:nt,useEffect:Xh,useImperativeHandle:gv,useInsertionEffect:hv,useLayoutEffect:pv,useMemo:vv,useReducer:Hi,useRef:cv,useState:function(){return Hi(xi)},useDebugValue:Yh,useDeferredValue:function(i,a){var u=at();return un===null?qh(u,i,a):xv(u,un.memoizedState,i,a)},useTransition:function(){var i=Hi(xi)[0],a=at().memoizedState;return[typeof i=="boolean"?i:Bn(i),a]},useSyncExternalStore:vn,useId:bv,useHostTransitionStatus:$h,useFormState:uv,useActionState:uv,useOptimistic:function(i,a){var u=at();return un!==null?ev(u,un,i,a):(u.baseState=i,[i,u.queue.dispatch])},useMemoCache:Hr,useCacheRefresh:Mv,useEffectEvent:dv},hm={enqueueSetState:function(i,a,u){i=i._reactInternals;var f=pr(),m=an(f);m.payload=a,u!=null&&(m.callback=u),a=kn(i,m,f),a!==null&&(Ji(a,i,f),kr(a,i,f))},enqueueReplaceState:function(i,a,u){i=i._reactInternals;var f=pr(),m=an(f);m.tag=1,m.payload=a,u!=null&&(m.callback=u),a=kn(i,m,f),a!==null&&(Ji(a,i,f),kr(a,i,f))},enqueueForceUpdate:function(i,a){i=i._reactInternals;var u=pr(),f=an(u);f.tag=2,a!=null&&(f.callback=a),a=kn(i,f,u),a!==null&&(Ji(a,i,u),kr(a,i,u))}},pm=Error(r(461)),Zn=!1,mm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},Li=!1,Zf=!1,xr=null,Cs=null,ji=0,hi=!1,en=!1,Ps=!1,gm=!1,CS=typeof WeakSet=="function"?WeakSet:Set,pi=null,Ls=!1,Ju=!1,Jf=!1,_m=!1,Jn=null,er=!1,ls=null,Eo=8192,tA={getCacheForType:function(i){var a=nt(Nn),u=a.data.get(i);return u===void 0&&(u=i(),a.data.set(i,u)),u},cacheSignal:function(){return nt(Nn).controller.signal}},Qf=0,jf=1,ed=2,td=3,nd=4;if(typeof Symbol=="function"&&Symbol.for){var Qu=Symbol.for;Qf=Qu("selector.component"),jf=Qu("selector.has_pseudo_class"),ed=Qu("selector.role"),td=Qu("selector.test_id"),nd=Qu("selector.text")}var nA=typeof WeakMap=="function"?WeakMap:Map,Dt=0,hn=null,It=null,zt=0,nn=0,Sr=null,Da=!1,Nl=!1,vm=!1,na=0,Hn=0,Ia=0,To=0,xm=0,yr=0,Dl=0,ju=null,tr=null,Sm=!1,id=0,PS=0,ec=1/0,rd=null,Ua=null,Dn=0,us=null,wo=null,Ns=0,ym=0,bm=null,LS=null,Il=null,Ul=null,Ol=null,tc=0,sd=null;return Nt.attemptContinuousHydration=function(i){if(i.tag===13||i.tag===31){var a=Gt(i,67108864);a!==null&&Ji(a,i,67108864),kp(i,67108864)}},Nt.attemptHydrationAtCurrentPriority=function(i){if(i.tag===13||i.tag===31){var a=pr();a=B(a);var u=Gt(i,a);u!==null&&Ji(u,i,a),kp(i,a)}},Nt.attemptSynchronousHydration=function(i){switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var a=y(i.pendingLanes);if(a!==0){for(i.pendingLanes|=2,i.entangledLanes|=2;a;){var u=1<<31-gr(a);i.entanglements[1]|=u,a&=~u}ye(i),(Dt&6)===0&&(ec=Qi()+500,ge(0))}}break;case 31:case 13:a=Gt(i,2),a!==null&&Ji(a,i,2),Ax(),kp(i,2)}},Nt.batchedUpdates=function(i,a){return i(a)},Nt.createComponentSelector=function(i){return{$$typeof:Qf,value:i}},Nt.createContainer=function(i,a,u,f,m,x,L,X,le,be){return Hx(i,a,!1,null,u,f,x,null,L,X,le,be)},Nt.createHasPseudoClassSelector=function(i){return{$$typeof:jf,value:i}},Nt.createHydrationContainer=function(i,a,u,f,m,x,L,X,le,be,Re,Be,$e,Pt){var Yt;return i=Hx(u,f,!0,i,m,x,X,Pt,le,be,Re,Be),i.context=Gx(null),u=i.current,f=pr(),f=B(f),m=an(f),m.callback=(Yt=a)!=null?Yt:null,kn(u,m,f),a=f,i.current.lanes=a,E(i,a),ye(i),i},Nt.createPortal=function(i,a,u){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:gl,key:f==null?null:f===Kx?Kx:""+f,children:i,containerInfo:a,implementation:u}},Nt.createRoleSelector=function(i){return{$$typeof:ed,value:i}},Nt.createTestNameSelector=function(i){return{$$typeof:td,value:i}},Nt.createTextSelector=function(i){return{$$typeof:nd,value:i}},Nt.defaultOnCaughtError=function(i){console.error(i)},Nt.defaultOnRecoverableError=function(i){bS(i)},Nt.defaultOnUncaughtError=function(i){bS(i)},Nt.deferredUpdates=function(i){var a=lt.T,u=Qs();try{return fi(32),lt.T=null,i()}finally{fi(u),lt.T=a}},Nt.discreteUpdates=function(i,a,u,f,m){var x=lt.T,L=Qs();try{return fi(2),lt.T=null,i(a,u,f,m)}finally{fi(L),lt.T=x,Dt===0&&(ec=Qi()+500)}},Nt.findAllNodes=Rp,Nt.findBoundingRects=function(i,a){if(!Gu)throw Error(r(363));a=Rp(i,a),i=[];for(var u=0;u<a.length;u++)i.push(ET(a[u]));for(a=i.length-1;0<a;a--){u=i[a];for(var f=u.x,m=f+u.width,x=u.y,L=x+u.height,X=a-1;0<=X;X--)if(a!==X){var le=i[X],be=le.x,Re=be+le.width,Be=le.y,$e=Be+le.height;if(f>=be&&x>=Be&&m<=Re&&L<=$e){i.splice(a,1);break}else if(f!==be||u.width!==le.width||$e<x||Be>L){if(!(x!==Be||u.height!==le.height||Re<f||be>m)){be>f&&(le.width+=be-f,le.x=f),Re<m&&(le.width=m-be),i.splice(a,1);break}}else{Be>x&&(le.height+=Be-x,le.y=x),$e<L&&(le.height=L-Be),i.splice(a,1);break}}}return i},Nt.findHostInstance=Vx,Nt.findHostInstanceWithNoPortals=function(i){return i=c(i),i=i!==null?h(i):null,i===null?null:Hu(i.stateNode)},Nt.findHostInstanceWithWarning=function(i){return Vx(i)},Nt.flushPassiveEffects=Bu,Nt.flushSyncFromReconciler=function(i){var a=Dt;Dt|=1;var u=lt.T,f=Qs();try{if(fi(2),lt.T=null,i)return i()}finally{fi(f),lt.T=u,Dt=a,(Dt&6)===0&&ge(0)}},Nt.flushSyncWork=Ax,Nt.focusWithin=function(i,a){if(!Gu)throw Error(r(363));for(i=Tp(i),a=Mx(i,a),a=Array.from(a),i=0;i<a.length;){var u=a[i++],f=u.tag;if(!Vu(u)){if((f===5||f===26||f===27)&&AT(u.stateNode))return!0;for(u=u.child;u!==null;)a.push(u),u=u.sibling}}return!1},Nt.getFindAllNodesFailureDescription=function(i,a){if(!Gu)throw Error(r(363));var u=0,f=[];i=[Tp(i),0];for(var m=0;m<i.length;){var x=i[m++],L=x.tag,X=i[m++],le=a[X];if((L!==5&&L!==26&&L!==27||!Vu(x))&&(wp(x,le)&&(f.push(Ap(le)),X++,X>u&&(u=X)),X<a.length))for(x=x.child;x!==null;)i.push(x,X),x=x.sibling}if(u<a.length){for(i=[];u<a.length;u++)i.push(Ap(a[u]));return`findAllNodes was able to match part of the selector:
  `+(f.join(" > ")+`

No matching component was found for:
  `)+i.join(" > ")}return null},Nt.getPublicRootInstance=function(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 27:case 5:return Hu(i.child.stateNode);default:return i.child.stateNode}},Nt.injectIntoDevTools=function(){var i={bundleType:0,version:tT,rendererPackageName:nT,currentDispatcherRef:lt,reconcilerVersion:"19.3.0"};if(Zx!==null&&(i.rendererConfig=Zx),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")i=!1;else{var a=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(a.isDisabled||!a.supportsFiber)i=!0;else{try{Wu=a.inject(i),_r=a}catch{}i=!!a.checkDCE}}return i},Nt.isAlreadyRendering=function(){return(Dt&6)!==0},Nt.observeVisibleRects=function(i,a,u,f){if(!Gu)throw Error(r(363));i=Rp(i,a);var m=RT(i,u,f).disconnect;return{disconnect:function(){m()}}},Nt.shouldError=function(){return null},Nt.shouldSuspend=function(){return!1},Nt.startHostTransition=function(i,a,u,f){if(i.tag!==5)throw Error(r(476));var m=yv(i).queue;Sv(i,m,a,vl,u===null?n:function(){var x=yv(i);return x.next===null&&(x=i.alternate.memoizedState),Nu(i,x.next.queue,{},pr()),u(f)})},Nt.updateContainer=function(i,a,u,f){var m=a.current,x=pr();return Wx(m,x,i,a,u,f),x},Nt.updateContainerSync=function(i,a,u,f){return Wx(a.current,2,i,a,u,f),2},Nt},s.exports.default=s.exports,Object.defineProperty(s.exports,"__esModule",{value:!0})})(jy)),jy.exports}var tb;function DD(){return tb||(tb=1,Qy.exports=ND()),Qy.exports}var ID=DD();const UD=LD(ID),gh={};let OD=0;const Fh=s=>`${s[0].toUpperCase()}${s.slice(1)}`;function FD(s){return s in gh}function x_(s){return gh[s]}function zD(s){if(typeof s=="function"){const e=`${OD++}`;return gh[e]=s,e}else Object.assign(gh,s)}function kD(s){const e=UD(s);return e.injectIntoDevTools(),e}const XM=0,BD=/^three(?=[A-Z])/;function YM(s,e){const t=Fh(s),n=x_(t);if(s!=="primitive"&&!n)throw new Error(`R3F: ${t} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(s==="primitive"&&!e.object)throw new Error("R3F: Primitives without 'object' are invalid!");if(e.args!==void 0&&!Array.isArray(e.args))throw new Error("R3F: The args prop must be an array!")}function HD(s,e,t){var n;return s=FD(Fh(s))?s:s.replace(BD,""),YM(s,e),s==="primitive"&&(n=e.object)!=null&&n.__r3f&&delete e.object.__r3f,hh(e.object,t,s,e)}function GD(s){if(!s.isHidden){var e;s.props.attach&&(e=s.parent)!=null&&e.object?mh(s.parent,s):rr(s.object)&&(s.previousVisible=s.object.visible,s.object.visible=!1),s.isHidden=!0,cf(s)}}function qM(s){if(s.isHidden){var e;if(s.props.attach&&(e=s.parent)!=null&&e.object)ph(s.parent,s);else if(rr(s.object)){var t;s.object.visible=(t=s.previousVisible)!=null?t:!0}s.previousVisible=void 0,s.isHidden=!1,cf(s)}}function S_(s,e,t){const n=e.root.getState();if(!(!s.parent&&s.object!==n.scene)){if(!e.object){var r,o;const l=x_(Fh(e.type));e.object=(r=e.props.object)!=null?r:new l(...(o=e.props.args)!=null?o:[]),e.object.__r3f=e}if(Ho(e.object,e.props),e.props.attach)ph(s,e);else if(rr(e.object)&&rr(s.object)){const l=s.object.children.indexOf(t==null?void 0:t.object);if(t&&l!==-1){const c=s.object.children.indexOf(e.object);if(c!==-1){s.object.children.splice(c,1);const d=c<l?l-1:l;s.object.children.splice(d,0,e.object)}else e.object.parent=s.object,s.object.children.splice(l,0,e.object),e.object.dispatchEvent({type:"added"}),s.object.dispatchEvent({type:"childadded",child:e.object})}else s.object.add(e.object)}for(const l of e.children)S_(e,l);cf(e)}}function ug(s,e){if(e){if(e.parent===s){const t=s.children.indexOf(e);t!==-1&&s.children.splice(t,1)}e.parent=s,s.children.push(e),S_(s,e)}}function nb(s,e,t){if(!e||!t)return;if(e.parent===s){const r=s.children.indexOf(e);r!==-1&&s.children.splice(r,1)}e.parent=s;const n=s.children.indexOf(t);n!==-1?s.children.splice(n,0,e):s.children.push(e),S_(s,e,t)}function $M(s){if(typeof s.dispose=="function"){const e=()=>{try{s.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<"u"?e():ca.unstable_scheduleCallback(ca.unstable_IdlePriority,e)}}function y0(s,e,t){if(!e)return;const n=!!e.parent;e.parent=null;const r=s.children.indexOf(e);r!==-1&&s.children.splice(r,1),e.props.attach?mh(s,e):rr(e.object)&&rr(s.object)&&(s.object.remove(e.object),gD(m_(e),e.object));const o=e.props.dispose!==null&&t!==!1;for(let c=e.children.length-1;c>=0;c--){const d=e.children[c];y0(e,d,o)}if(e.children.length=0,delete e.object.__r3f,o&&e.type!=="primitive"&&e.object.type!=="Scene"&&$M(e.object),t===void 0&&n){var l;const c=(l=e.root)==null||l.getState==null?void 0:l.getState();c&&c.internal.frames===0&&c.invalidate()}}function VD(s,e){for(const t of[s,s.alternate])if(t!==null)if(typeof t.ref=="function"){t.refCleanup==null||t.refCleanup();const n=t.ref(e);typeof n=="function"&&(t.refCleanup=n)}else t.ref&&(t.ref.current=e)}const $c=[];function WD(){if($c.length!==0)try{XD()}finally{$c.length=0}}function XD(){for(const[t]of $c){const n=t.parent;if(n){t.props.attach?mh(n,t):rr(t.object)&&rr(n.object)&&n.object.remove(t.object);for(const r of t.children)r.props.attach?mh(t,r):rr(r.object)&&rr(t.object)&&t.object.remove(r.object)}t.isHidden&&qM(t),t.object.__r3f&&delete t.object.__r3f,t.type!=="primitive"&&$M(t.object)}for(const[t,n,r]of $c){t.props=n;const o=t.parent;if(o){var s,e;const l=x_(Fh(t.type)),c=t.object;t.object=(s=t.props.object)!=null?s:new l(...(e=t.props.args)!=null?e:[]),t.object.__r3f=t,VD(r,t.object),mD(m_(t),c,t.object),Ho(t.object,t.props),t.props.attach?ph(o,t):rr(t.object)&&rr(o.object)&&o.object.add(t.object);for(const d of t.children)d.props.attach?ph(t,d):rr(d.object)&&rr(t.object)&&t.object.add(d.object);cf(t)}}}const cg=()=>{},ib={};let Cd=XM;function YD(s){switch(s){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return Jy;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return Zy;case"message":switch(ca.unstable_getCurrentPriorityLevel()){case ca.unstable_ImmediatePriority:return Jy;case ca.unstable_UserBlockingPriority:return Zy;case ca.unstable_NormalPriority:case ca.unstable_LowPriority:return Jd;case ca.unstable_IdlePriority:return TD;default:return Jd}default:return Jd}}function qD(s){typeof queueMicrotask=="function"?queueMicrotask(s):typeof Promise<"u"?Promise.resolve().then(s).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(s)}const au=kD({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:HD,removeChild:y0,appendChild:ug,appendInitialChild:ug,insertBefore:nb,appendChildToContainer(s,e){const t=s.getState().scene.__r3f;!e||!t||ug(t,e)},removeChildFromContainer(s,e){const t=s.getState().scene.__r3f;!e||!t||y0(t,e)},insertInContainerBefore(s,e,t){const n=s.getState().scene.__r3f;!e||!t||!n||nb(n,e,t)},getRootHostContext:()=>ib,getChildHostContext:()=>ib,commitUpdate(s,e,t,n,r){var o,l,c;YM(e,n);let d=!1;if((s.type==="primitive"&&t.object!==n.object||((o=n.args)==null?void 0:o.length)!==((l=t.args)==null?void 0:l.length)||(c=n.args)!=null&&c.some((h,p)=>{var _;return h!==((_=t.args)==null?void 0:_[p])}))&&(d=!0),d)$c.push([s,x0(n),r]);else{const h=uD(s,n),p=s.props.attach;s.props=x0(n),p!==void 0?s.props.attach=p:delete s.props.attach,Object.keys(h).length&&Ho(s.object,h)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:s=>s==null?void 0:s.object,prepareForCommit:()=>null,preparePortalMount:s=>hh(s.getState().scene,s,"",{}),resetAfterCommit:WD,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:GD,unhideInstance:qM,createTextInstance:cg,hideTextInstance:cg,unhideTextInstance:cg,supportsMicrotasks:!0,scheduleMicrotask:qD,scheduleTimeout:typeof setTimeout=="function"?setTimeout:void 0,cancelTimeout:typeof clearTimeout=="function"?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:Tn.createContext(null),setCurrentUpdatePriority(s){Cd=s},getCurrentUpdatePriority(){return Cd},resolveUpdatePriority(){var s;if(Cd!==XM)return Cd;const e=typeof window<"u"?(s=window.event)==null?void 0:s.type:void 0;return e===void 0?Jd:YD(e)},resetFormInstance(){},rendererPackageName:"@react-three/fiber",rendererVersion:PD.version,applyViewTransitionName(s,e,t){},restoreViewTransitionName(s,e){},cancelViewTransitionName(s,e,t){},cancelRootViewTransitionName(s){},restoreRootViewTransitionName(s){},InstanceMeasurement:null,measureInstance:s=>null,wasInstanceInViewport:s=>!0,hasInstanceChanged:(s,e)=>!1,hasInstanceAffectedParent:(s,e)=>!1,suspendOnActiveViewTransition(s,e){},startViewTransition(s,e,t,n,r,o,l,c,d,h,p){return n(),r(),p==null||p(),l(),null},startGestureTransition(s,e,t,n,r,o,l,c,d,h){return l(),c(),h==null||h(),null},stopViewTransition(s){},addViewTransitionFinishedListener(s,e){e()},createViewTransitionInstance:s=>null,getCurrentGestureOffset(s){throw new Error("startGestureTransition is not yet supported in react-three-fiber.")},cloneMutableInstance(s,e){return s},cloneMutableTextInstance(s){return s},cloneRootViewTransitionContainer(s){throw new Error("Not implemented.")},removeRootViewTransitionClone(s,e){throw new Error("Not implemented.")},createFragmentInstance:s=>null,updateFragmentInstanceFiber(s,e){},commitNewChildToFragmentInstance(s,e){},deleteChildFromFragmentInstance(s,e){},measureClonedInstance:s=>null,maySuspendCommitOnUpdate:(s,e,t)=>!1,maySuspendCommitInSyncRender:(s,e)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(s,e)=>null}),to=new Map;function _h(s,e){const t=s.state;switch(e.type){case"use":return t.status==="disposed"?!1:(s.state={status:"open"},!0);case"unmount":return t.status==="disposed"?!1:(s.state={status:"closing",token:e.token},!0);case"dispose":return t.status!=="closing"||t.token!==e.token?!1:(s.state={status:"disposed"},!0)}}function $D(s){const e=to.get(s),t=e==null?void 0:e.fiber,n=e==null?void 0:e.store;e&&console.warn("R3F.createRoot should only be called once!");const r=typeof reportError=="function"?reportError:console.error,o=n||MD(y_,ZM),l=t||au.createContainer(o,ED,null,!1,null,"",r,r,r,null),c=e||{fiber:l,store:o,state:{status:"open"},ready:_D(void 0),configuration:{},ownsRenderer:!1};e||to.set(s,c);let d=!1;return{get ready(){return c.ready},configure(h={}){if(!_h(c,{type:"use"}))return vD(new Error("R3F: Cannot configure a root after disposal has started."));const p=c.ready,{promise:_,resolve:v,reject:g}=xD();c.ready=_;const b=y=>{const S=o.getState();S.gl||(c.ownsRenderer=!v_(h.gl),S.set({gl:y})),RD(c,s,h),!c.unwatchDpr&&(h.dpr===void 0||Array.isArray(h.dpr))&&(c.unwatchDpr=CD(c)),v(this)},M=()=>{try{var y;const S=(y=o.getState().gl)!=null?y:SD(s,h.gl);__(S)?Promise.resolve(S).then(b).catch(g):b(S)}catch(S){g(S)}};return p.status==="pending"?p.then(M,g):M(),_},render(h){if(!_h(c,{type:"use"}))return o;if(!o.getState().gl&&c.ready.status==="fulfilled"&&this.configure(),c.ready.status==="rejected")throw c.ready.reason;const p=()=>{var _;if(c.state.status!=="open"||c.ready.status==="rejected")return;if(c.ready.status==="pending"){c.ready.then(p,r);return}const v=(_=c.configuration.previous)==null?void 0:_.onCreated,g=Bo.jsx(KD,{store:o,children:h,onCreated:v,rootElement:s});if(d){au.updateContainer(g,l,null,qy);return}d=!0,au.updateContainerSync(g,l,null,qy),au.flushSyncWork()};return p(),o},unmount(){to.get(s)===c&&ZD(s)}}}function KD({store:s,children:e,onCreated:t,rootElement:n}){return p_(()=>{const r=s.getState();r.set(o=>({internal:{...o.internal,active:!0}})),t&&t(r),s.getState().events.connected||r.events.connect==null||r.events.connect(n)},[]),Bo.jsx(GM.Provider,{value:s,children:e})}function cc(s){try{return s()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}function ZD(s,e){const t=to.get(s),n=Symbol("unmount");if(!t||!_h(t,{type:"unmount",token:n}))return;const r=()=>{var o;if(t.ready.status==="pending"){t.ready.then(r,r);return}if(!_h(t,{type:"dispose",token:n}))return;to.delete(s);const l=t.store.getState();l.internal.active=!1,cc(()=>t.unwatchDpr==null?void 0:t.unwatchDpr()),cc(()=>l.events.disconnect==null?void 0:l.events.disconnect()),(o=l.gl)!=null&&o.xr&&cc(()=>l.xr.disconnect()),l.scene&&cc(()=>oD(l.scene));const c=cc(()=>bD(l.gl,t.ownsRenderer));__(c)&&c.then(()=>{})};au.updateContainer(null,t.fiber,null,()=>{t.state.status!=="closing"||t.state.token!==n||au.updateContainer(null,t.fiber,null,r)})}const JD=new Set,QD=new Set,jD=new Set;function fg(s,e){if(s.size)for(const{callback:t}of s.values())t(e)}function Cc(s,e){switch(s){case"before":return fg(JD,e);case"after":return fg(QD,e);case"tail":return fg(jD,e)}}let dg,hg;function b0(s,e,t){let n=e.clock.getDelta();e.frameloop==="never"&&typeof s=="number"&&(n=s-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=s),dg=e.internal.subscribers;for(let r=0;r<dg.length;r++)hg=dg[r],hg.ref.current(hg.store.getState(),n,t);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}let vh=!1,M0=!1,pg,rb,Jl;function KM(s){rb=requestAnimationFrame(KM),vh=!0,pg=0,Cc("before",s),M0=!0;for(const t of to.values()){var e;Jl=t.store.getState(),Jl.internal.active&&(Jl.frameloop==="always"||Jl.internal.frames>0)&&!((e=Jl.gl.xr)!=null&&e.isPresenting)&&(pg+=b0(s,Jl))}if(M0=!1,Cc("after",s),pg===0)return Cc("tail",s),vh=!1,cancelAnimationFrame(rb)}function y_(s,e=1){var t;if(!s)return to.forEach(n=>y_(n.store.getState(),e));(t=s.gl.xr)!=null&&t.isPresenting||!s.internal.active||s.frameloop==="never"||(e>1?s.internal.frames=Math.min(60,s.internal.frames+e):M0?s.internal.frames=2:s.internal.frames=1,vh||(vh=!0,requestAnimationFrame(KM)))}function ZM(s,e=!0,t,n){if(e&&Cc("before",s),t)b0(s,t,n);else for(const r of to.values())b0(s,r.store.getState());e&&Cc("after",s)}function E0(){return E0=Object.assign?Object.assign.bind():function(s){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var n in t)({}).hasOwnProperty.call(t,n)&&(s[n]=t[n])}return s},E0.apply(null,arguments)}function eI(s,e,t){const n=du(g=>g.size),r=du(g=>g.viewport),o=typeof s=="number"?s:n.width*r.dpr,l=n.height*r.dpr,c=(typeof s=="number"?t:s)||{},{samples:d=0,depth:h,...p}=c,_=h??c.depthBuffer,v=Tn.useMemo(()=>{const g=new Ss(o,l,{minFilter:zi,magFilter:zi,type:ys,...p});return _&&(g.depthTexture=new el(o,l,ts)),g.samples=d,g},[]);return Tn.useLayoutEffect(()=>{v.setSize(o,l),d&&(v.samples=d)},[d,v,o,l]),Tn.useEffect(()=>()=>v.dispose(),[]),v}const tI=s=>typeof s=="function",nI=Tn.forwardRef(({envMap:s,resolution:e=256,frames:t=1/0,children:n,makeDefault:r,...o},l)=>{const c=du(({set:y})=>y),d=du(({camera:y})=>y),h=du(({size:y})=>y),p=Tn.useRef(null);Tn.useImperativeHandle(l,()=>p.current,[]);const _=Tn.useRef(null),v=eI(e);Tn.useLayoutEffect(()=>{o.manual||p.current.updateProjectionMatrix()},[h,o]),Tn.useLayoutEffect(()=>{p.current.updateProjectionMatrix()}),Tn.useLayoutEffect(()=>{if(r){const y=d;return c(()=>({camera:p.current})),()=>c(()=>({camera:y}))}},[p,r,c]);let g=0,b=null;const M=tI(n);return WM(y=>{M&&(t===1/0||g<t)&&(_.current.visible=!1,y.gl.setRenderTarget(v),b=y.scene.background,s&&(y.scene.background=s),y.gl.render(y.scene,p.current),y.scene.background=b,y.gl.setRenderTarget(null),_.current.visible=!0,g++)}),Tn.createElement(Tn.Fragment,null,Tn.createElement("orthographicCamera",E0({left:h.width/-2,right:h.width/2,top:h.height/2,bottom:h.height/-2,ref:p},o),!M&&n),Tn.createElement("group",{ref:_},M&&n(v.texture)))});function ua(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function JM(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ir={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Kc={duration:.5,overwrite:!1,delay:0},b_,Ci,wn,ns=1e8,cn=1/ns,T0=Math.PI*2,iI=T0/4,rI=0,QM=Math.sqrt,sI=Math.cos,aI=Math.sin,vi=function(e){return typeof e=="string"},Vn=function(e){return typeof e=="function"},xa=function(e){return typeof e=="number"},M_=function(e){return typeof e>"u"},qs=function(e){return typeof e=="object"},lr=function(e){return e!==!1},E_=function(){return typeof window<"u"},Pd=function(e){return Vn(e)||vi(e)},jM=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ki=Array.isArray,oI=/random\([^)]+\)/g,lI=/,\s*/g,sb=/(?:-?\.?\d|\.)+/gi,e1=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ou=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,mg=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,t1=/[+-]=-?[.\d]+/,uI=/[^,'"\[\]\s]+/gi,cI=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Fn,Us,w0,T_,Or={},xh={},n1,i1=function(e){return(xh=Mu(e,Or))&&dr},w_=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Zc=function(e,t){return!t&&console.warn(e)},r1=function(e,t){return e&&(Or[e]=t)&&xh&&(xh[e]=t)||Or},Jc=function(){return 0},fI={suppressEvents:!0,isStart:!0,kill:!1},Qd={suppressEvents:!0,kill:!1},dI={suppressEvents:!0},A_={},no=[],A0={},s1,wr={},gg={},ab=30,jd=[],R_="",C_=function(e){var t=e[0],n,r;if(qs(t)||Vn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=jd.length;r--&&!jd[r].targetTest(t););n=jd[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new A1(e[r],n)))||e.splice(r,1);return e},Wo=function(e){return e._gsap||C_(is(e))[0]._gsap},a1=function(e,t,n){return(n=e[t])&&Vn(n)?e[t]():M_(n)&&e.getAttribute&&e.getAttribute(t)||n},ur=function(e,t){return(e=e.split(",")).forEach(t)||e},Yn=function(e){return Math.round(e*1e5)/1e5||0},On=function(e){return Math.round(e*1e7)/1e7||0},hu=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},hI=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Sh=function(){var e=no.length,t=no.slice(0),n,r;for(A0={},no.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},P_=function(e){return!!(e._initted||e._startAt||e.add)},o1=function(e,t,n,r){no.length&&!Ci&&Sh(),e.render(t,n,!!(Ci&&t<0&&P_(e))),no.length&&!Ci&&Sh()},l1=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(uI).length<2?t:vi(e)?e.trim():e},u1=function(e){return e},Fr=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},pI=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},Mu=function(e,t){for(var n in t)e[n]=t[n];return e},ob=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=qs(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},yh=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Pc=function(e){var t=e.parent||Fn,n=e.keyframes?pI(ki(e.keyframes)):Fr;if(lr(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},mI=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},c1=function(e,t,n,r,o){var l=e[r],c;if(o)for(c=t[o];l&&l[o]>c;)l=l._prev;return l?(t._next=l._next,l._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=l,t.parent=t._dp=e,t},zh=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var o=t._prev,l=t._next;o?o._next=l:e[n]===t&&(e[n]=l),l?l._prev=o:e[r]===t&&(e[r]=o),t._next=t._prev=t.parent=null},oo=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Xo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},gI=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},R0=function(e,t,n,r){return e._startAt&&(Ci?e._startAt.revert(Qd):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},_I=function s(e){return!e||e._ts&&s(e.parent)},lb=function(e){return e._repeat?Eu(e._tTime,e=e.duration()+e._rDelay)*e:0},Eu=function(e,t){var n=Math.floor(e=On(e/t));return e&&n===e?n-1:n},bh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},kh=function(e){return e._end=On(e._start+(e._tDur/Math.abs(e._ts||e._rts||cn)||0))},Bh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=On(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),kh(e),n._dirty||Xo(n,e)),e},f1=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=bh(e.rawTime(),t),(!t._dur||ff(0,t.totalDuration(),n)-t._tTime>cn)&&t.render(n,!0)),Xo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-cn}},Bs=function(e,t,n,r){return t.parent&&oo(t),t._start=On((xa(n)?n:!n&&Mh(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Fn?Jr(e,n,t):e._time)+t._delay),t._end=On(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),c1(e,t,"_first","_last",e._sort?"_start":0),Mh(t)||(e._recent=t),r||f1(e,t),e._ts<0&&Bh(e,e._tTime),e},d1=function(e,t){return(Or.ScrollTrigger||w_("scrollTrigger",t))&&Or.ScrollTrigger.create(t,e)},h1=function(e,t,n,r,o){if(N_(e,t,o),!e._initted)return 1;if(!n&&e._pt&&!Ci&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&s1!==Pr.frame)return no.push(e),e._lazy=[o,r],1},vI=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Mh=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},xI=function(e,t,n,r){var o=e.ratio,l=t<0||!t&&(!e._start&&vI(e)&&!(!e._initted&&Mh(e))||(e._ts<0||e._dp._ts<0)&&!Mh(e))?0:1,c=e._rDelay,d=0,h,p,_;if(c&&e._repeat&&(d=ff(0,e._tDur,t),p=Eu(d,c),e._yoyo&&p&1&&(l=1-l),p!==Eu(e._tTime,c)&&(o=1-l,e.vars.repeatRefresh&&e._initted&&e.invalidate())),l!==o||Ci||r||e._zTime===cn||!t&&e._zTime){if(!e._initted&&h1(e,t,r,n,d))return;for(_=e._zTime,e._zTime=t||(n?cn:0),n||(n=t&&!_),e.ratio=l,e._from&&(l=1-l),e._time=0,e._tTime=d,h=e._pt;h;)h.r(l,h.d),h=h._next;t<0&&R0(e,t,n,!0),e._onUpdate&&!n&&Lr(e,"onUpdate"),d&&e._repeat&&!n&&e.parent&&Lr(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===l&&(l&&oo(e,1),!n&&!Ci&&(Lr(e,l?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},SI=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Tu=function(e,t,n,r){var o=e._repeat,l=On(t)||0,c=e._tTime/e._tDur;return c&&!r&&(e._time*=l/e._dur),e._dur=l,e._tDur=o?o<0?1e10:On(l*(o+1)+e._rDelay*o):l,c>0&&!r&&Bh(e,e._tTime=e._tDur*c),e.parent&&kh(e),n||Xo(e.parent,e),e},ub=function(e){return e instanceof sr?Xo(e):Tu(e,e._dur)},yI={_start:0,endTime:Jc,totalDuration:Jc},Jr=function s(e,t,n){var r=e.labels,o=e._recent||yI,l=e.duration()>=ns?o.endTime(!1):e._dur,c,d,h;return vi(t)&&(isNaN(t)||t in r)?(d=t.charAt(0),h=t.substr(-1)==="%",c=t.indexOf("="),d==="<"||d===">"?(c>=0&&(t=t.replace(/=/,"")),(d==="<"?o._start:o.endTime(o._repeat>=0))+(parseFloat(t.substr(1))||0)*(h?(c<0?o:n).totalDuration()/100:1)):c<0?(t in r||(r[t]=l),r[t]):(d=parseFloat(t.charAt(c-1)+t.substr(c+1)),h&&n&&(d=d/100*(ki(n)?n[0]:n).totalDuration()),c>1?s(e,t.substr(0,c-1),n)+d:l+d)):t==null?l:+t},Lc=function(e,t,n){var r=xa(t[1]),o=(r?2:1)+(e<2?0:1),l=t[o],c,d;if(r&&(l.duration=t[1]),l.parent=n,e){for(c=l,d=n;d&&!("immediateRender"in c);)c=d.vars.defaults||{},d=lr(d.vars.inherit)&&d.parent;l.immediateRender=lr(c.immediateRender),e<2?l.runBackwards=1:l.startAt=t[o-1]}return new ni(t[0],l,t[o+1])},fo=function(e,t){return e||e===0?t(e):t},ff=function(e,t,n){return n<e?e:n>t?t:n},Oi=function(e,t){return!vi(e)||!(t=cI.exec(e))?"":t[1]},bI=function(e,t,n){return fo(n,function(r){return ff(e,t,r)})},C0=[].slice,p1=function(e,t){return e&&qs(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&qs(e[0]))&&!e.nodeType&&e!==Us},MI=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var o;return vi(r)&&!t||p1(r,1)?(o=n).push.apply(o,is(r)):n.push(r)})||n},is=function(e,t,n){return wn&&!t&&wn.selector?wn.selector(e):vi(e)&&!n&&(w0||!wu())?C0.call((t||T_).querySelectorAll(e),0):ki(e)?MI(e,n):p1(e)?C0.call(e,0):e?[e]:[]},P0=function(e){return e=is(e)[0]||Zc("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return is(t,n.querySelectorAll?n:n===e?Zc("Invalid scope")||T_.createElement("div"):e)}},m1=function(e){return e.sort(function(){return .5-Math.random()})},g1=function(e){if(Vn(e))return e;var t=qs(e)?e:{each:e},n=Yo(t.ease),r=t.from||0,o=parseFloat(t.base)||0,l={},c=r>0&&r<1,d=isNaN(r)||c,h=t.axis,p=r,_=r;return vi(r)?p=_={center:.5,edges:.5,end:1}[r]||0:!c&&d&&(p=r[0],_=r[1]),function(v,g,b){var M=(b||t).length,y=l[M],S,T,R,w,P,C,E,A,z;if(!y){if(z=t.grid==="auto"?0:(t.grid||[1,ns])[1],!z){for(E=-ns;E<(E=b[z++].getBoundingClientRect().left)&&z<M;);z<M&&z--}for(y=l[M]=[],S=d?Math.min(z,M)*p-.5:r%z,T=z===ns?0:d?M*_/z-.5:r/z|0,E=0,A=ns,C=0;C<M;C++)R=C%z-S,w=T-(C/z|0),y[C]=P=h?Math.abs(h==="y"?w:R):QM(R*R+w*w),P>E&&(E=P),P<A&&(A=P);r==="random"&&m1(y),y.max=E-A,y.min=A,y.v=M=(parseFloat(t.amount)||parseFloat(t.each)*(z>M?M-1:h?h==="y"?M/z:z:Math.max(z,M/z))||0)*(r==="edges"?-1:1),y.b=M<0?o-M:o,y.u=Oi(t.amount||t.each)||0,n=n&&M<0?OI(n):n}return M=(y[v]-y.min)/y.max||0,On(y.b+(n?n(M):M)*y.v)+y.u}},L0=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=On(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(xa(n)?0:Oi(n))}},_1=function(e,t){var n=ki(e),r,o;return!n&&qs(e)&&(r=n=e.radius||ns,e.values?(e=is(e.values),(o=!xa(e[0]))&&(r*=r)):e=L0(e.increment)),fo(t,n?Vn(e)?function(l){return o=e(l),Math.abs(o-l)<=r?o:l}:function(l){for(var c=parseFloat(o?l.x:l),d=parseFloat(o?l.y:0),h=ns,p=0,_=e.length,v,g;_--;)o?(v=e[_].x-c,g=e[_].y-d,v=v*v+g*g):v=Math.abs(e[_]-c),v<h&&(h=v,p=_);return p=!r||h<=r?e[p]:l,o||p===l||xa(l)?p:p+Oi(l)}:L0(e))},v1=function(e,t,n,r){return fo(ki(e)?!t:n===!0?!!(n=0):!r,function(){return ki(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},EI=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(o,l){return l(o)},r)}},TI=function(e,t){return function(n){return e(parseFloat(n))+(t||Oi(n))}},wI=function(e,t,n){return S1(e,t,0,1,n)},x1=function(e,t,n){return fo(n,function(r){return e[~~t(r)]})},AI=function s(e,t,n){var r=t-e;return ki(e)?x1(e,s(0,e.length),t):fo(n,function(o){return(r+(o-e)%r)%r+e})},RI=function s(e,t,n){var r=t-e,o=r*2;return ki(e)?x1(e,s(0,e.length-1),t):fo(n,function(l){return l=(o+(l-e)%o)%o||0,e+(l>r?o-l:l)})},Qc=function(e){return e.replace(oI,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(lI);return v1(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},S1=function(e,t,n,r,o){var l=t-e,c=r-n;return fo(o,function(d){return n+((d-e)/l*c||0)})},CI=function s(e,t,n,r){var o=isNaN(e+t)?0:function(g){return(1-g)*e+g*t};if(!o){var l=vi(e),c={},d,h,p,_,v;if(n===!0&&(r=1)&&(n=null),l)e={p:e},t={p:t};else if(ki(e)&&!ki(t)){for(p=[],_=e.length,v=_-2,h=1;h<_;h++)p.push(s(e[h-1],e[h]));_--,o=function(b){b*=_;var M=Math.min(v,~~b);return p[M](b-M)},n=t}else r||(e=Mu(ki(e)?[]:{},e));if(!p){for(d in t)L_.call(c,e,d,"get",t[d]);o=function(b){return U_(b,c)||(l?e.p:e)}}}return fo(n,o)},cb=function(e,t,n){var r=e.labels,o=ns,l,c,d;for(l in r)c=r[l]-t,c<0==!!n&&c&&o>(c=Math.abs(c))&&(d=l,o=c);return d},Lr=function(e,t,n){var r=e.vars,o=r[t],l=wn,c=e._ctx,d,h,p;if(o)return d=r[t+"Params"],h=r.callbackScope||e,n&&no.length&&Sh(),c&&(wn=c),p=d?o.apply(h,d):o.call(h),wn=l,p},_c=function(e){return oo(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Ci),e.progress()<1&&Lr(e,"onInterrupt"),e},lu,y1=[],b1=function(e){if(e)if(e=!e.name&&e.default||e,E_()||e.headless){var t=e.name,n=Vn(e),r=t&&!n&&e.init?function(){this._props=[]}:e,o={init:Jc,render:U_,add:L_,kill:YI,modifier:XI,rawVars:0},l={targetTest:0,get:0,getSetter:I_,aliases:{},register:0};if(wu(),e!==r){if(wr[t])return;Fr(r,Fr(yh(e,o),l)),Mu(r.prototype,Mu(o,yh(e,l))),wr[r.prop=t]=r,e.targetTest&&(jd.push(r),A_[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}r1(t,r),e.register&&e.register(dr,r,cr)}else y1.push(e)},pn=255,vc={aqua:[0,pn,pn],lime:[0,pn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,pn],navy:[0,0,128],white:[pn,pn,pn],olive:[128,128,0],yellow:[pn,pn,0],orange:[pn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[pn,0,0],pink:[pn,192,203],cyan:[0,pn,pn],transparent:[pn,pn,pn,0]},_g=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*pn+.5|0},M1=function(e,t,n){var r=e?xa(e)?[e>>16,e>>8&pn,e&pn]:0:vc.black,o,l,c,d,h,p,_,v,g,b;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),vc[e])r=vc[e];else if(e.charAt(0)==="#"){if(e.length<6&&(o=e.charAt(1),l=e.charAt(2),c=e.charAt(3),e="#"+o+o+l+l+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&pn,r&pn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&pn,e&pn]}else if(e.substr(0,3)==="hsl"){if(r=b=e.match(sb),!t)d=+r[0]%360/360,h=+r[1]/100,p=+r[2]/100,l=p<=.5?p*(h+1):p+h-p*h,o=p*2-l,r.length>3&&(r[3]*=1),r[0]=_g(d+1/3,o,l),r[1]=_g(d,o,l),r[2]=_g(d-1/3,o,l);else if(~e.indexOf("="))return r=e.match(e1),n&&r.length<4&&(r[3]=1),r}else r=e.match(sb)||vc.transparent;r=r.map(Number)}return t&&!b&&(o=r[0]/pn,l=r[1]/pn,c=r[2]/pn,_=Math.max(o,l,c),v=Math.min(o,l,c),p=(_+v)/2,_===v?d=h=0:(g=_-v,h=p>.5?g/(2-_-v):g/(_+v),d=_===o?(l-c)/g+(l<c?6:0):_===l?(c-o)/g+2:(o-l)/g+4,d*=60),r[0]=~~(d+.5),r[1]=~~(h*100+.5),r[2]=~~(p*100+.5)),n&&r.length<4&&(r[3]=1),r},E1=function(e){var t=[],n=[],r=-1;return e.split(io).forEach(function(o){var l=o.match(ou)||[];t.push.apply(t,l),n.push(r+=l.length+1)}),t.c=n,t},fb=function(e,t,n){var r="",o=(e+r).match(io),l=t?"hsla(":"rgba(",c=0,d,h,p,_;if(!o)return e;if(o=o.map(function(v){return(v=M1(v,t,1))&&l+(t?v[0]+","+v[1]+"%,"+v[2]+"%,"+v[3]:v.join(","))+")"}),n&&(p=E1(e),d=n.c,d.join(r)!==p.c.join(r)))for(h=e.replace(io,"1").split(ou),_=h.length-1;c<_;c++)r+=h[c]+(~d.indexOf(c)?o.shift()||l+"0,0,0,0)":(p.length?p:o.length?o:n).shift());if(!h)for(h=e.split(io),_=h.length-1;c<_;c++)r+=h[c]+o[c];return r+h[_]},io=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in vc)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),PI=/hsl[a]?\(/,T1=function(e){var t=e.join(" "),n;if(io.lastIndex=0,io.test(t))return n=PI.test(t),e[1]=fb(e[1],n),e[0]=fb(e[0],n,E1(e[1])),!0},jc,Pr=(function(){var s=Date.now,e=500,t=33,n=s(),r=n,o=1e3/240,l=o,c=[],d,h,p,_,v,g,b=function M(y){var S=s()-r,T=y===!0,R,w,P,C;if((S>e||S<0)&&(n+=S-t),r+=S,P=r-n,R=P-l,(R>0||T)&&(C=++_.frame,v=P-_.time*1e3,_.time=P=P/1e3,l+=R+(R>=o?0:o-R),w=1),T||(d=h(M)),w)for(g=0;g<c.length;g++)c[g](P,v,C,y)};return _={time:0,frame:0,tick:function(){b(!0)},deltaRatio:function(y){return v/(1e3/(y||60))},wake:function(){n1&&(!w0&&E_()&&(Us=w0=window,T_=Us.document||{},Or.gsap=dr,(Us.gsapVersions||(Us.gsapVersions=[])).push(dr.version),i1(xh||Us.GreenSockGlobals||!Us.gsap&&Us||{}),y1.forEach(b1)),p=typeof requestAnimationFrame<"u"&&requestAnimationFrame,d&&_.sleep(),h=p||function(y){return setTimeout(y,l-_.time*1e3+1|0)},jc=1,b(2))},sleep:function(){(p?cancelAnimationFrame:clearTimeout)(d),jc=0,h=Jc},lagSmoothing:function(y,S){e=y||1/0,t=Math.min(S||33,e)},fps:function(y){o=1e3/(y||240),l=_.time*1e3+o},add:function(y,S,T){var R=S?function(w,P,C,E){y(w,P,C,E),_.remove(R)}:y;return _.remove(y),c[T?"unshift":"push"](R),wu(),R},remove:function(y,S){~(S=c.indexOf(y))&&c.splice(S,1)&&g>=S&&g--},_listeners:c},_})(),wu=function(){return!jc&&Pr.wake()},Vt={},LI=/^[\d.\-M][\d.\-,\s]/,NI=/["']/g,DI=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],o=1,l=n.length,c,d,h;o<l;o++)d=n[o],c=o!==l-1?d.lastIndexOf(","):d.length,h=d.substr(0,c),t[r]=isNaN(h)?h.replace(NI,"").trim():+h,r=d.substr(c+1).trim();return t},II=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},UI=function(e){var t=(e+"").split("("),n=Vt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[DI(t[1])]:II(e).split(",").map(l1)):Vt._CE&&LI.test(e)?Vt._CE("",e):n},OI=function(e){return function(t){return 1-e(1-t)}},Yo=function(e,t){return e&&(Vn(e)?e:Vt[e]||UI(e))||t},ol=function(e,t,n,r){n===void 0&&(n=function(d){return 1-t(1-d)}),r===void 0&&(r=function(d){return d<.5?t(d*2)/2:1-t((1-d)*2)/2});var o={easeIn:t,easeOut:n,easeInOut:r},l;return ur(e,function(c){Vt[c]=Or[c]=o,Vt[l=c.toLowerCase()]=n;for(var d in o)Vt[l+(d==="easeIn"?".in":d==="easeOut"?".out":".inOut")]=Vt[c+"."+d]=o[d]}),o},w1=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},vg=function s(e,t,n){var r=t>=1?t:1,o=(n||(e?.3:.45))/(t<1?t:1),l=o/T0*(Math.asin(1/r)||0),c=function(p){return p===1?1:r*Math.pow(2,-10*p)*aI((p-l)*o)+1},d=e==="out"?c:e==="in"?function(h){return 1-c(1-h)}:w1(c);return o=T0/o,d.config=function(h,p){return s(e,h,p)},d},xg=function s(e,t){t===void 0&&(t=1.70158);var n=function(l){return l?--l*l*((t+1)*l+t)+1:0},r=e==="out"?n:e==="in"?function(o){return 1-n(1-o)}:w1(n);return r.config=function(o){return s(e,o)},r};ur("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;ol(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Vt.Linear.easeNone=Vt.none=Vt.Linear.easeIn;ol("Elastic",vg("in"),vg("out"),vg());(function(s,e){var t=1/e,n=2*t,r=2.5*t,o=function(c){return c<t?s*c*c:c<n?s*Math.pow(c-1.5/e,2)+.75:c<r?s*(c-=2.25/e)*c+.9375:s*Math.pow(c-2.625/e,2)+.984375};ol("Bounce",function(l){return 1-o(1-l)},o)})(7.5625,2.75);ol("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});ol("Circ",function(s){return-(QM(1-s*s)-1)});ol("Sine",function(s){return s===1?1:-sI(s*iI)+1});ol("Back",xg("in"),xg("out"),xg());Vt.SteppedEase=Vt.steps=Or.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),o=t?1:0,l=1-cn;return function(c){return((r*ff(0,l,c)|0)+o)*n}}};Kc.ease=Vt["quad.out"];ur("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return R_+=s+","+s+"Params,"});var A1=function(e,t){this.id=rI++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:a1,this.set=t?t.getSetter:I_},ef=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Tu(this,+t.duration,1,1),this.data=t.data,wn&&(this._ctx=wn,wn.data.push(this)),jc||Pr.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Tu(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(wu(),!arguments.length)return this._tTime;var o=this._dp;if(o&&o.smoothChildTiming&&this._ts){for(Bh(this,n),!o._dp||o.parent||f1(o,this);o&&o.parent;)o.parent._time!==o._start+(o._ts>=0?o._tTime/o._ts:(o.totalDuration()-o._tTime)/-o._ts)&&o.totalTime(o._tTime,!0),o=o.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Bs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===cn||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),o1(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+lb(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+lb(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var o=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*o,r):this._repeat?Eu(this._tTime,o)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-cn?0:this._rts;if(this._rts===n)return this;var o=this.parent&&this._ts?bh(this.parent._time,this):this._tTime,l=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-cn?0:this._rts;var c=this.totalDuration();return(l!==this._rts<0||o>0&&o<c)&&this.totalTime(ff(-Math.abs(this._delay),c,o),r!==!1),kh(this),gI(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{wu(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,o=this.progress()===1&&Math.abs(this._zTime)!==cn,l;if(o)for(this._tTime-=cn,l=this._first;l;){if(!l._dur&&l._zTime<0&&l._ts&&l._start<=r+cn){o=!1;break}l=l._next}this.totalTime(r,o)}return this},e.startTime=function(n){if(arguments.length){this._start=On(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Bs(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(lr(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?bh(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=dI);var r=Ci;return Ci=n,P_(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Ci=r,this},e.globalTime=function(n){for(var r=this,o=arguments.length?n:r.rawTime();r;)o=r._start+o/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):o},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,ub(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,ub(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(Jr(this,n),lr(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,lr(r)),this._dur||(this._zTime=-cn),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-cn:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-cn,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,o;return!!(!n||this._ts&&this._initted&&n.isActive()&&(o=n.rawTime(!0))>=r&&o<this.endTime(!0)-cn)},e.eventCallback=function(n,r,o){var l=this.vars;return arguments.length>1?(r?(l[n]=r,o&&(l[n+"Params"]=o),n==="onUpdate"&&(this._onUpdate=r)):delete l[n],this):l[n]},e.then=function(n){var r=this,o=r._prom;return new Promise(function(l){var c=Vn(n)?n:u1,d=function(){var p=r.then;r.then=null,o&&o(),Vn(c)&&(c=c(r))&&(c.then||c===r)&&(r.then=p),l(c),r.then=p};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?d():r._prom=d})},e.kill=function(){_c(this)},s})();Fr(ef.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-cn,_prom:0,_ps:!1,_rts:1});var sr=(function(s){JM(e,s);function e(n,r){var o;return n===void 0&&(n={}),o=s.call(this,n)||this,o.labels={},o.smoothChildTiming=!!n.smoothChildTiming,o.autoRemoveChildren=!!n.autoRemoveChildren,o._sort=lr(n.sortChildren),Fn&&Bs(n.parent||Fn,ua(o),r),n.reversed&&o.reverse(),n.paused&&o.paused(!0),n.scrollTrigger&&d1(ua(o),n.scrollTrigger),o}var t=e.prototype;return t.to=function(r,o,l){return Lc(0,arguments,this),this},t.from=function(r,o,l){return Lc(1,arguments,this),this},t.fromTo=function(r,o,l,c){return Lc(2,arguments,this),this},t.set=function(r,o,l){return o.duration=0,o.parent=this,Pc(o).repeatDelay||(o.repeat=0),o.immediateRender=!!o.immediateRender,new ni(r,o,Jr(this,l),1),this},t.call=function(r,o,l){return Bs(this,ni.delayedCall(0,r,o),l)},t.staggerTo=function(r,o,l,c,d,h,p){return l.duration=o,l.stagger=l.stagger||c,l.onComplete=h,l.onCompleteParams=p,l.parent=this,new ni(r,l,Jr(this,d)),this},t.staggerFrom=function(r,o,l,c,d,h,p){return l.runBackwards=1,Pc(l).immediateRender=lr(l.immediateRender),this.staggerTo(r,o,l,c,d,h,p)},t.staggerFromTo=function(r,o,l,c,d,h,p,_){return c.startAt=l,Pc(c).immediateRender=lr(c.immediateRender),this.staggerTo(r,o,c,d,h,p,_)},t.render=function(r,o,l){var c=this._time,d=this._dirty?this.totalDuration():this._tDur,h=this._dur,p=r<=0?0:On(r),_=this._zTime<0!=r<0&&(this._initted||!h),v,g,b,M,y,S,T,R,w,P,C,E;if(this!==Fn&&p>d&&r>=0&&(p=d),p!==this._tTime||l||_){if(c!==this._time&&h&&(p+=this._time-c,r+=this._time-c),v=p,w=this._start,R=this._ts,S=!R,_&&(h||(c=this._zTime),(r||!o)&&(this._zTime=r)),this._repeat){if(C=this._yoyo,y=h+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(y*100+r,o,l);if(v=On(p%y),p===d?(M=this._repeat,v=h):(P=On(p/y),M=~~P,M&&M===P&&(v=h,M--),v>h&&(v=h)),P=Eu(this._tTime,y),!c&&this._tTime&&P!==M&&this._tTime-P*y-this._dur<=0&&(P=M),C&&M&1&&(v=h-v,E=1),M!==P&&!this._lock){var A=C&&P&1,z=A===(C&&M&1);if(M<P&&(A=!A),c=A?0:p%h?h:p,this._lock=1,this.render(c||(E?0:On(M*y)),o,!h)._lock=0,this._tTime=p,!o&&this.parent&&Lr(this,"onRepeat"),this.vars.repeatRefresh&&!E&&(this.invalidate()._lock=1,P=M),c&&c!==this._time||S!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,d=this._tDur,z&&(this._lock=2,c=A?h:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!E&&this.invalidate()),this._lock=0,!this._ts&&!S)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(T=SI(this,On(c),On(v)),T&&(p-=v-(v=T._start))),this._tTime=p,this._time=v,this._act=!!R,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,c=0),!c&&p&&h&&!o&&!P&&(Lr(this,"onStart"),this._tTime!==p))return this;if(v>=c&&r>=0)for(g=this._first;g;){if(b=g._next,(g._act||v>=g._start)&&g._ts&&T!==g){if(g.parent!==this)return this.render(r,o,l);if(g.render(g._ts>0?(v-g._start)*g._ts:(g._dirty?g.totalDuration():g._tDur)+(v-g._start)*g._ts,o,l),v!==this._time||!this._ts&&!S){T=0,b&&(p+=this._zTime=-cn);break}}g=b}else{g=this._last;for(var U=r<0?r:v;g;){if(b=g._prev,(g._act||U<=g._end)&&g._ts&&T!==g){if(g.parent!==this)return this.render(r,o,l);if(g.render(g._ts>0?(U-g._start)*g._ts:(g._dirty?g.totalDuration():g._tDur)+(U-g._start)*g._ts,o,l||Ci&&P_(g)),v!==this._time||!this._ts&&!S){T=0,b&&(p+=this._zTime=U?-cn:cn);break}}g=b}}if(T&&!o&&(this.pause(),T.render(v>=c?0:-cn)._zTime=v>=c?1:-1,this._ts))return this._start=w,kh(this),this.render(r,o,l);this._onUpdate&&!o&&Lr(this,"onUpdate",!0),(p===d&&this._tTime>=this.totalDuration()||!p&&c)&&(w===this._start||Math.abs(R)!==Math.abs(this._ts))&&(this._lock||((r||!h)&&(p===d&&this._ts>0||!p&&this._ts<0)&&oo(this,1),!o&&!(r<0&&!c)&&(p||c||!d)&&(Lr(this,p===d&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(p<d&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,o){var l=this;if(xa(o)||(o=Jr(this,o,r)),!(r instanceof ef)){if(ki(r))return r.forEach(function(c){return l.add(c,o)}),this;if(vi(r))return this.addLabel(r,o);if(Vn(r))r=ni.delayedCall(0,r);else return this}return this!==r?Bs(this,r,o):this},t.getChildren=function(r,o,l,c){r===void 0&&(r=!0),o===void 0&&(o=!0),l===void 0&&(l=!0),c===void 0&&(c=-ns);for(var d=[],h=this._first;h;)h._start>=c&&(h instanceof ni?o&&d.push(h):(l&&d.push(h),r&&d.push.apply(d,h.getChildren(!0,o,l)))),h=h._next;return d},t.getById=function(r){for(var o=this.getChildren(1,1,1),l=o.length;l--;)if(o[l].vars.id===r)return o[l]},t.remove=function(r){return vi(r)?this.removeLabel(r):Vn(r)?this.killTweensOf(r):(r.parent===this&&zh(this,r),r===this._recent&&(this._recent=this._last),Xo(this))},t.totalTime=function(r,o){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=On(Pr.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),s.prototype.totalTime.call(this,r,o),this._forcing=0,this):this._tTime},t.addLabel=function(r,o){return this.labels[r]=Jr(this,o),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,o,l){var c=ni.delayedCall(0,o||Jc,l);return c.data="isPause",this._hasPause=1,Bs(this,c,Jr(this,r))},t.removePause=function(r){var o=this._first;for(r=Jr(this,r);o;)o._start===r&&o.data==="isPause"&&oo(o),o=o._next},t.killTweensOf=function(r,o,l){for(var c=this.getTweensOf(r,l),d=c.length;d--;)Ka!==c[d]&&c[d].kill(r,o);return this},t.getTweensOf=function(r,o){for(var l=[],c=is(r),d=this._first,h=xa(o),p;d;)d instanceof ni?hI(d._targets,c)&&(h?(!Ka||d._initted&&d._ts)&&d.globalTime(0)<=o&&d.globalTime(d.totalDuration())>o:!o||d.isActive())&&l.push(d):(p=d.getTweensOf(c,o)).length&&l.push.apply(l,p),d=d._next;return l},t.tweenTo=function(r,o){o=o||{};var l=this,c=Jr(l,r),d=o,h=d.startAt,p=d.onStart,_=d.onStartParams,v=d.immediateRender,g,b=ni.to(l,Fr({ease:o.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:o.duration||Math.abs((c-(h&&"time"in h?h.time:l._time))/l.timeScale())||cn,onStart:function(){if(l.pause(),!g){var y=o.duration||Math.abs((c-(h&&"time"in h?h.time:l._time))/l.timeScale());b._dur!==y&&Tu(b,y,0,1).render(b._time,!0,!0),g=1}p&&p.apply(b,_||[])}},o));return v?b.render(0):b},t.tweenFromTo=function(r,o,l){return this.tweenTo(o,Fr({startAt:{time:Jr(this,r)}},l))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),cb(this,Jr(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),cb(this,Jr(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+cn)},t.shiftChildren=function(r,o,l){l===void 0&&(l=0);var c=this._first,d=this.labels,h;for(r=On(r);c;)c._start>=l&&(c._start+=r,c._end+=r),c=c._next;if(o)for(h in d)d[h]>=l&&(d[h]+=r);return Xo(this)},t.invalidate=function(r){var o=this._first;for(this._lock=0;o;)o.invalidate(r),o=o._next;return s.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var o=this._first,l;o;)l=o._next,this.remove(o),o=l;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Xo(this)},t.totalDuration=function(r){var o=0,l=this,c=l._last,d=ns,h,p,_;if(arguments.length)return l.timeScale((l._repeat<0?l.duration():l.totalDuration())/(l.reversed()?-r:r));if(l._dirty){for(_=l.parent;c;)h=c._prev,c._dirty&&c.totalDuration(),p=c._start,p>d&&l._sort&&c._ts&&!l._lock?(l._lock=1,Bs(l,c,p-c._delay,1)._lock=0):d=p,p<0&&c._ts&&(o-=p,(!_&&!l._dp||_&&_.smoothChildTiming)&&(l._start+=On(p/l._ts),l._time-=p,l._tTime-=p),l.shiftChildren(-p,!1,-1/0),d=0),c._end>o&&c._ts&&(o=c._end),c=h;Tu(l,l===Fn&&l._time>o?l._time:o,1,1),l._dirty=0}return l._tDur},e.updateRoot=function(r){if(Fn._ts&&(o1(Fn,bh(r,Fn)),s1=Pr.frame),Pr.frame>=ab){ab+=Ir.autoSleep||120;var o=Fn._first;if((!o||!o._ts)&&Ir.autoSleep&&Pr._listeners.length<2){for(;o&&!o._ts;)o=o._next;o||Pr.sleep()}}},e})(ef);Fr(sr.prototype,{_lock:0,_hasPause:0,_forcing:0});var FI=function(e,t,n,r,o,l,c){var d=new cr(this._pt,e,t,0,1,N1,null,o),h=0,p=0,_,v,g,b,M,y,S,T;for(d.b=n,d.e=r,n+="",r+="",(S=~r.indexOf("random("))&&(r=Qc(r)),l&&(T=[n,r],l(T,e,t),n=T[0],r=T[1]),v=n.match(mg)||[];_=mg.exec(r);)b=_[0],M=r.substring(h,_.index),g?g=(g+1)%5:M.substr(-5)==="rgba("&&(g=1),b!==v[p++]&&(y=parseFloat(v[p-1])||0,d._pt={_next:d._pt,p:M||p===1?M:",",s:y,c:b.charAt(1)==="="?hu(y,b)-y:parseFloat(b)-y,m:g&&g<4?Math.round:0},h=mg.lastIndex);return d.c=h<r.length?r.substring(h,r.length):"",d.fp=c,(t1.test(r)||S)&&(d.e=0),this._pt=d,d},L_=function(e,t,n,r,o,l,c,d,h,p){Vn(r)&&(r=r(o||0,e,l));var _=e[t],v=n!=="get"?n:Vn(_)?h?e[t.indexOf("set")||!Vn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](h):e[t]():_,g=Vn(_)?h?GI:P1:D_,b;if(vi(r)&&(~r.indexOf("random(")&&(r=Qc(r)),r.charAt(1)==="="&&(b=hu(v,r)+(Oi(v)||0),(b||b===0)&&(r=b))),!p||v!==r||N0)return!isNaN(v*r)&&r!==""?(b=new cr(this._pt,e,t,+v||0,r-(v||0),typeof _=="boolean"?WI:L1,0,g),h&&(b.fp=h),c&&b.modifier(c,this,e),this._pt=b):(!_&&!(t in e)&&w_(t,r),FI.call(this,e,t,v,r,g,d||Ir.stringFilter,h))},zI=function(e,t,n,r,o){if(Vn(e)&&(e=Nc(e,o,t,n,r)),!qs(e)||e.style&&e.nodeType||ki(e)||jM(e))return vi(e)?Nc(e,o,t,n,r):e;var l={},c;for(c in e)l[c]=Nc(e[c],o,t,n,r);return l},R1=function(e,t,n,r,o,l){var c,d,h,p;if(wr[e]&&(c=new wr[e]).init(o,c.rawVars?t[e]:zI(t[e],r,o,l,n),n,r,l)!==!1&&(n._pt=d=new cr(n._pt,o,e,0,1,c.render,c,0,c.priority),n!==lu))for(h=n._ptLookup[n._targets.indexOf(o)],p=c._props.length;p--;)h[c._props[p]]=d;return c},Ka,N0,N_=function s(e,t,n){var r=e.vars,o=r.ease,l=r.startAt,c=r.immediateRender,d=r.lazy,h=r.onUpdate,p=r.runBackwards,_=r.yoyoEase,v=r.keyframes,g=r.autoRevert,b=e._dur,M=e._startAt,y=e._targets,S=e.parent,T=S&&S.data==="nested"?S.vars.targets:y,R=e._overwrite==="auto"&&!b_,w=e.timeline,P=r.easeReverse||_,C,E,A,z,U,H,B,$,k,K,W,G,ne;if(w&&(!v||!o)&&(o="none"),e._ease=Yo(o,Kc.ease),e._rEase=P&&(Yo(P)||e._ease),e._from=!w&&!!r.runBackwards,e._from&&(e.ratio=1),!w||v&&!r.stagger){if($=y[0]?Wo(y[0]).harness:0,G=$&&r[$.prop],C=yh(r,A_),M&&(M._zTime<0&&M.progress(1),t<0&&p&&c&&!g?M.render(-1,!0):M.revert(p&&b?Qd:fI),M._lazy=0),l){if(oo(e._startAt=ni.set(y,Fr({data:"isStart",overwrite:!1,parent:S,immediateRender:!0,lazy:!M&&lr(d),startAt:null,delay:0,onUpdate:h&&function(){return Lr(e,"onUpdate")},stagger:0},l))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Ci||!c&&!g)&&e._startAt.revert(Qd),c&&b&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(p&&b&&!M){if(t&&(c=!1),A=Fr({overwrite:!1,data:"isFromStart",lazy:c&&!M&&lr(d),immediateRender:c,stagger:0,parent:S},C),G&&(A[$.prop]=G),oo(e._startAt=ni.set(y,A)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Ci?e._startAt.revert(Qd):e._startAt.render(-1,!0)),e._zTime=t,!c)s(e._startAt,cn,cn);else if(!t)return}for(e._pt=e._ptCache=0,d=b&&lr(d)||d&&!b,E=0;E<y.length;E++){if(U=y[E],B=U._gsap||C_(y)[E]._gsap,e._ptLookup[E]=K={},A0[B.id]&&no.length&&Sh(),W=T===y?E:T.indexOf(U),$&&(k=new $).init(U,G||C,e,W,T)!==!1&&(e._pt=z=new cr(e._pt,U,k.name,0,1,k.render,k,0,k.priority),k._props.forEach(function(Z){K[Z]=z}),k.priority&&(H=1)),!$||G)for(A in C)wr[A]&&(k=R1(A,C,e,W,U,T))?k.priority&&(H=1):K[A]=z=L_.call(e,U,A,"get",C[A],W,T,0,r.stringFilter);e._op&&e._op[E]&&e.kill(U,e._op[E]),R&&e._pt&&(Ka=e,Fn.killTweensOf(U,K,e.globalTime(t)),ne=!e.parent,Ka=0),e._pt&&d&&(A0[B.id]=1)}H&&D1(e),e._onInit&&e._onInit(e)}e._onUpdate=h,e._initted=(!e._op||e._pt)&&!ne,v&&t<=0&&w.render(ns,!0,!0)},kI=function(e,t,n,r,o,l,c,d){var h=(e._pt&&e._ptCache||(e._ptCache={}))[t],p,_,v,g;if(!h)for(h=e._ptCache[t]=[],v=e._ptLookup,g=e._targets.length;g--;){if(p=v[g][t],p&&p.d&&p.d._pt)for(p=p.d._pt;p&&p.p!==t&&p.fp!==t;)p=p._next;if(!p)return N0=1,e.vars[t]="+=0",N_(e,c),N0=0,d?Zc(t+" not eligible for reset. Try splitting into individual properties"):1;h.push(p)}for(g=h.length;g--;)_=h[g],p=_._pt||_,p.s=(r||r===0)&&!o?r:p.s+(r||0)+l*p.c,p.c=n-p.s,_.e&&(_.e=Yn(n)+Oi(_.e)),_.b&&(_.b=p.s+Oi(_.b))},BI=function(e,t){var n=e[0]?Wo(e[0]).harness:0,r=n&&n.aliases,o,l,c,d;if(!r)return t;o=Mu({},t);for(l in r)if(l in o)for(d=r[l].split(","),c=d.length;c--;)o[d[c]]=o[l];return o},HI=function(e,t,n,r){var o=t.ease||r||"power1.inOut",l,c;if(ki(t))c=n[e]||(n[e]=[]),t.forEach(function(d,h){return c.push({t:h/(t.length-1)*100,v:d,e:o})});else for(l in t)c=n[l]||(n[l]=[]),l==="ease"||c.push({t:parseFloat(e),v:t[l],e:o})},Nc=function(e,t,n,r,o){return Vn(e)?e.call(t,n,r,o):vi(e)&&~e.indexOf("random(")?Qc(e):e},Eh=R_+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",C1={};ur(Eh+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return C1[s]=1});Eh=Eh.split(",");var ni=(function(s){JM(e,s);function e(n,r,o,l){var c;typeof r=="number"&&(o.duration=r,r=o,o=null),c=s.call(this,l?r:Pc(r))||this;var d=c.vars,h=d.duration,p=d.delay,_=d.immediateRender,v=d.stagger,g=d.overwrite,b=d.keyframes,M=d.defaults,y=d.scrollTrigger,S=r.parent||Fn,T=(ki(n)||jM(n)?xa(n[0]):"length"in r)?[n]:is(n),R,w,P,C,E,A,z,U;if(c._targets=T.length?C_(T):Zc("GSAP target "+n+" not found. https://gsap.com",!Ir.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=g,b||v||Pd(h)||Pd(p)){r=c.vars;var H=r.easeReverse||r.yoyoEase;if(R=c.timeline=new sr({data:"nested",defaults:M||{},targets:S&&S.data==="nested"?S.vars.targets:T}),R.kill(),R.parent=R._dp=ua(c),R._start=0,v||Pd(h)||Pd(p)){if(C=T.length,z=v&&g1(v),qs(v))for(E in v)~Eh.indexOf(E)&&(U||(U={}),U[E]=v[E]);for(w=0;w<C;w++)P=yh(r,C1),P.stagger=0,H&&(P.easeReverse=H),U&&Mu(P,U),A=T[w],P.duration=+Nc(h,ua(c),w,A,T),P.delay=(+Nc(p,ua(c),w,A,T)||0)-c._delay,!v&&C===1&&P.delay&&(c._delay=p=P.delay,c._start+=p,P.delay=0),R.to(A,P,z?z(w,A,T):0),R._ease=Vt.none;R.duration()?h=p=0:c.timeline=0}else if(b){Pc(Fr(R.vars.defaults,{ease:"none"})),R._ease=Yo(b.ease||r.ease||"none");var B=0,$,k,K;if(ki(b))b.forEach(function(W){return R.to(T,W,">")}),R.duration();else{P={};for(E in b)E==="ease"||E==="easeEach"||HI(E,b[E],P,b.easeEach);for(E in P)for($=P[E].sort(function(W,G){return W.t-G.t}),B=0,w=0;w<$.length;w++)k=$[w],K={ease:k.e,duration:(k.t-(w?$[w-1].t:0))/100*h},K[E]=k.v,R.to(T,K,B),B+=K.duration;R.duration()<h&&R.to({},{duration:h-R.duration()})}}h||c.duration(h=R.duration())}else c.timeline=0;return g===!0&&!b_&&(Ka=ua(c),Fn.killTweensOf(T),Ka=0),Bs(S,ua(c),o),r.reversed&&c.reverse(),r.paused&&c.paused(!0),(_||!h&&!b&&c._start===On(S._time)&&lr(_)&&_I(ua(c))&&S.data!=="nested")&&(c._tTime=-cn,c.render(Math.max(0,-p)||0)),y&&d1(ua(c),y),c}var t=e.prototype;return t.render=function(r,o,l){var c=this._time,d=this._tDur,h=this._dur,p=r<0,_=r>d-cn&&!p?d:r<cn?0:r,v,g,b,M,y,S,T,R;if(!h)xI(this,r,o,l);else if(_!==this._tTime||!r||l||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==p||this._lazy){if(v=_,R=this.timeline,this._repeat){if(M=h+this._rDelay,this._repeat<-1&&p)return this.totalTime(M*100+r,o,l);if(v=On(_%M),_===d?(b=this._repeat,v=h):(y=On(_/M),b=~~y,b&&b===y?(v=h,b--):v>h&&(v=h)),S=this._yoyo&&b&1,S&&(v=h-v),y=Eu(this._tTime,M),v===c&&!l&&this._initted&&b===y)return this._tTime=_,this;b!==y&&this.vars.repeatRefresh&&!S&&!this._lock&&v!==M&&this._initted&&(this._lock=l=1,this.render(On(M*b),!0).invalidate()._lock=0)}if(!this._initted){if(h1(this,p?r:v,l,o,_))return this._tTime=0,this;if(c!==this._time&&!(l&&this.vars.repeatRefresh&&b!==y))return this;if(h!==this._dur)return this.render(r,o,l)}if(this._rEase){var w=v<c;if(w!==this._inv){var P=w?c:h-c;this._inv=w,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=P?(w?-1:1)/P:0,this._invScale=w?-this.ratio:1-this.ratio,this._invEase=w?this._rEase:this._ease}this.ratio=T=this._invRatio+this._invScale*this._invEase((v-this._invTime)*this._invRecip)}else this.ratio=T=this._ease(v/h);if(this._from&&(this.ratio=T=1-T),this._tTime=_,this._time=v,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&_&&!o&&!y&&(Lr(this,"onStart"),this._tTime!==_))return this;for(g=this._pt;g;)g.r(T,g.d),g=g._next;R&&R.render(r<0?r:R._dur*R._ease(v/this._dur),o,l)||this._startAt&&(this._zTime=r),this._onUpdate&&!o&&(p&&R0(this,r,o,l),Lr(this,"onUpdate")),this._repeat&&b!==y&&this.vars.onRepeat&&!o&&this.parent&&Lr(this,"onRepeat"),(_===this._tDur||!_)&&this._tTime===_&&(p&&!this._onUpdate&&R0(this,r,!0,!0),(r||!h)&&(_===this._tDur&&this._ts>0||!_&&this._ts<0)&&oo(this,1),!o&&!(p&&!c)&&(_||c||S)&&(Lr(this,_===d?"onComplete":"onReverseComplete",!0),this._prom&&!(_<d&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),s.prototype.invalidate.call(this,r)},t.resetTo=function(r,o,l,c,d){jc||Pr.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),p;return this._initted||N_(this,h),p=this._ease(h/this._dur),kI(this,r,o,l,c,p,h,d)?this.resetTo(r,o,l,c,1):(Bh(this,0),this.parent||c1(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,o){if(o===void 0&&(o="all"),!r&&(!o||o==="all"))return this._lazy=this._pt=0,this.parent?_c(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ci),this;if(this.timeline){var l=this.timeline.totalDuration();return this.timeline.killTweensOf(r,o,Ka&&Ka.vars.overwrite!==!0)._first||_c(this),this.parent&&l!==this.timeline.totalDuration()&&Tu(this,this._dur*this.timeline._tDur/l,0,1),this}var c=this._targets,d=r?is(r):c,h=this._ptLookup,p=this._pt,_,v,g,b,M,y,S;if((!o||o==="all")&&mI(c,d))return o==="all"&&(this._pt=0),_c(this);for(_=this._op=this._op||[],o!=="all"&&(vi(o)&&(M={},ur(o,function(T){return M[T]=1}),o=M),o=BI(c,o)),S=c.length;S--;)if(~d.indexOf(c[S])){v=h[S],o==="all"?(_[S]=o,b=v,g={}):(g=_[S]=_[S]||{},b=o);for(M in b)y=v&&v[M],y&&((!("kill"in y.d)||y.d.kill(M)===!0)&&zh(this,y,"_pt"),delete v[M]),g!=="all"&&(g[M]=1)}return this._initted&&!this._pt&&p&&_c(this),this},e.to=function(r,o){return new e(r,o,arguments[2])},e.from=function(r,o){return Lc(1,arguments)},e.delayedCall=function(r,o,l,c){return new e(o,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:o,onReverseComplete:o,onCompleteParams:l,onReverseCompleteParams:l,callbackScope:c})},e.fromTo=function(r,o,l){return Lc(2,arguments)},e.set=function(r,o){return o.duration=0,o.repeatDelay||(o.repeat=0),new e(r,o)},e.killTweensOf=function(r,o,l){return Fn.killTweensOf(r,o,l)},e})(ef);Fr(ni.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ur("staggerTo,staggerFrom,staggerFromTo",function(s){ni[s]=function(){var e=new sr,t=C0.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var D_=function(e,t,n){return e[t]=n},P1=function(e,t,n){return e[t](n)},GI=function(e,t,n,r){return e[t](r.fp,n)},VI=function(e,t,n){return e.setAttribute(t,n)},I_=function(e,t){return Vn(e[t])?P1:M_(e[t])&&e.setAttribute?VI:D_},L1=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},WI=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},N1=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},U_=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},XI=function(e,t,n,r){for(var o=this._pt,l;o;)l=o._next,o.p===r&&o.modifier(e,t,n),o=l},YI=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?zh(this,t,"_pt"):t.dep||(n=1),t=r;return!n},qI=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},D1=function(e){for(var t=e._pt,n,r,o,l;t;){for(n=t._next,r=o;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:l)?t._prev._next=t:o=t,(t._next=r)?r._prev=t:l=t,t=n}e._pt=o},cr=(function(){function s(t,n,r,o,l,c,d,h,p){this.t=n,this.s=o,this.c=l,this.p=r,this.r=c||L1,this.d=d||this,this.set=h||D_,this.pr=p||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,r,o){this.mSet=this.mSet||this.set,this.set=qI,this.m=n,this.mt=o,this.tween=r},s})();ur(R_+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return A_[s]=1});Or.TweenMax=Or.TweenLite=ni;Or.TimelineLite=Or.TimelineMax=sr;Fn=new sr({sortChildren:!1,defaults:Kc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ir.stringFilter=T1;var qo=[],eh={},$I=[],db=0,KI=0,Sg=function(e){return(eh[e]||$I).map(function(t){return t()})},tf=function(){var e=Date.now(),t=[];e-db>2&&(Sg("matchMediaInit"),qo.forEach(function(n){var r=n.queries,o=n.conditions,l,c,d,h;for(c in r)l=Us.matchMedia(r[c]).matches,l&&(d=1),l!==o[c]&&(o[c]=l,h=1);h&&(n.revert(),d&&t.push(n))}),Sg("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),db=e,Sg("matchMedia"))},I1=(function(){function s(t,n){this.selector=n&&P0(n),this.data=[],this._r=[],this.isReverted=!1,this.id=KI++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,r,o){Vn(n)&&(o=r,r=n,n=Vn);var l=this,c=function(){var h=wn,p=l.selector,_;return h&&h!==l&&h.data.push(l),o&&(l.selector=P0(o)),wn=l,_=r.apply(l,arguments),Vn(_)&&l._r.push(_),wn=h,l.selector=p,l.isReverted=!1,_};return l.last=c,n===Vn?c(l,function(d){return l.add(null,d)}):n?l[n]=c:c},e.ignore=function(n){var r=wn;wn=null,n(this),wn=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof s?n.push.apply(n,r.getTweens()):r instanceof ni&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var o=this;if(n?(function(){for(var c=o.getTweens(),d=o.data.length,h;d--;)h=o.data[d],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(p){return c.splice(c.indexOf(p),1)}));for(c.map(function(p){return{g:p._dur||p._delay||p._sat&&!p._sat.vars.immediateRender?p.globalTime(0):-1/0,t:p}}).sort(function(p,_){return _.g-p.g||-1/0}).forEach(function(p){return p.t.revert(n)}),d=o.data.length;d--;)h=o.data[d],h instanceof sr?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof ni)&&h.revert&&h.revert(n);o._r.forEach(function(p){return p(n,o)}),o.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),r){for(var l=qo.length;l--;)qo[l].id===this.id&&qo.splice(l,1);this._mqs&&this._mqs.forEach(function(c){return c.removeListener?c.removeListener(tf):c.removeEventListener("change",tf)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),ZI=(function(){function s(t){this.contexts=[],this.scope=t,wn&&wn.data.push(this)}var e=s.prototype;return e.add=function(n,r,o){qs(n)||(n={matches:n});var l=new I1(0,o||this.scope),c=l.conditions={},d,h,p;wn&&!l.selector&&(l.selector=wn.selector),this.contexts.push(l),r=l.add("onMatch",r),l.queries=n;for(h in n)h==="all"?p=1:(d=Us.matchMedia(n[h]),d&&(qo.indexOf(l)<0&&qo.push(l),(c[h]=d.matches)&&(p=1),d.addListener?d.addListener(tf):d.addEventListener("change",tf),(l._mqs||(l._mqs=[])).push(d)));return p&&r(l,function(_){return l.add(null,_)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},s})(),Th={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return b1(r)})},timeline:function(e){return new sr(e)},getTweensOf:function(e,t){return Fn.getTweensOf(e,t)},getProperty:function(e,t,n,r){vi(e)&&(e=is(e)[0]);var o=Wo(e||{}).get,l=n?u1:l1;return n==="native"&&(n=""),e&&(t?l((wr[t]&&wr[t].get||o)(e,t,n,r)):function(c,d,h){return l((wr[c]&&wr[c].get||o)(e,c,d,h))})},quickSetter:function(e,t,n){if(e=is(e),e.length>1){var r=e.map(function(p){return dr.quickSetter(p,t,n)}),o=r.length;return function(p){for(var _=o;_--;)r[_](p)}}e=e[0]||{};var l=wr[t],c=Wo(e),d=c.harness&&(c.harness.aliases||{})[t]||t,h=l?function(p){var _=new l;lu._pt=0,_.init(e,n?p+n:p,lu,0,[e]),_.render(1,_),lu._pt&&U_(1,lu)}:c.set(e,d);return l?h:function(p){return h(e,d,n?p+n:p,c,1)}},quickTo:function(e,t,n){var r,o=dr.to(e,Fr((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),l=function(d,h,p){return o.resetTo(t,d,h,p)};return l.tween=o,l},isTweening:function(e){return Fn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Yo(e.ease,Kc.ease)),ob(Kc,e||{})},config:function(e){return ob(Ir,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,o=e.defaults,l=e.extendTimeline;(r||"").split(",").forEach(function(c){return c&&!wr[c]&&!Or[c]&&Zc(t+" effect requires "+c+" plugin.")}),gg[t]=function(c,d,h){return n(is(c),Fr(d||{},o),h)},l&&(sr.prototype[t]=function(c,d,h){return this.add(gg[t](c,qs(d)?d:(h=d)&&{},this),h)})},registerEase:function(e,t){Vt[e]=Yo(t)},parseEase:function(e,t){return arguments.length?Yo(e,t):Vt},getById:function(e){return Fn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new sr(e),r,o;for(n.smoothChildTiming=lr(e.smoothChildTiming),Fn.remove(n),n._dp=0,n._time=n._tTime=Fn._time,r=Fn._first;r;)o=r._next,(t||!(!r._dur&&r instanceof ni&&r.vars.onComplete===r._targets[0]))&&Bs(n,r,r._start-r._delay),r=o;return Bs(Fn,n,0),n},context:function(e,t){return e?new I1(e,t):wn},matchMedia:function(e){return new ZI(e)},matchMediaRefresh:function(){return qo.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||tf()},addEventListener:function(e,t){var n=eh[e]||(eh[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=eh[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:AI,wrapYoyo:RI,distribute:g1,random:v1,snap:_1,normalize:wI,getUnit:Oi,clamp:bI,splitColor:M1,toArray:is,selector:P0,mapRange:S1,pipe:EI,unitize:TI,interpolate:CI,shuffle:m1},install:i1,effects:gg,ticker:Pr,updateRoot:sr.updateRoot,plugins:wr,globalTimeline:Fn,core:{PropTween:cr,globals:r1,Tween:ni,Timeline:sr,Animation:ef,getCache:Wo,_removeLinkedListItem:zh,reverting:function(){return Ci},context:function(e){return e&&wn&&(wn.data.push(e),e._ctx=wn),wn},suppressOverwrites:function(e){return b_=e}}};ur("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Th[s]=ni[s]});Pr.add(sr.updateRoot);lu=Th.to({},{duration:0});var JI=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},QI=function(e,t){var n=e._targets,r,o,l;for(r in t)for(o=n.length;o--;)l=e._ptLookup[o][r],l&&(l=l.d)&&(l._pt&&(l=JI(l,r)),l&&l.modifier&&l.modifier(t[r],e,n[o],r))},yg=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,o,l){l._onInit=function(c){var d,h;if(vi(o)&&(d={},ur(o,function(p){return d[p]=1}),o=d),t){d={};for(h in o)d[h]=t(o[h]);o=d}QI(c,o)}}}},dr=Th.registerPlugin({name:"attr",init:function(e,t,n,r,o){var l,c,d;this.tween=n;for(l in t)d=e.getAttribute(l)||"",c=this.add(e,"setAttribute",(d||0)+"",t[l],r,o,0,0,l),c.op=l,c.b=d,this._props.push(l)},render:function(e,t){for(var n=t._pt;n;)Ci?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},yg("roundProps",L0),yg("modifiers"),yg("snap",_1))||Th;ni.version=sr.version=dr.version="3.15.1";n1=1;E_()&&wu();Vt.Power0;Vt.Power1;Vt.Power2;Vt.Power3;Vt.Power4;Vt.Linear;Vt.Quad;Vt.Cubic;Vt.Quart;Vt.Quint;Vt.Strong;Vt.Elastic;Vt.Back;Vt.SteppedEase;Vt.Bounce;Vt.Sine;Vt.Expo;Vt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var hb,Za,pu,O_,Go,pb,F_,jI=function(){return typeof window<"u"},Sa={},Oo=180/Math.PI,mu=Math.PI/180,Ql=Math.atan2,mb=1e8,z_=/([A-Z])/g,eU=/(left|right|width|margin|padding|x)/i,tU=/[\s,\(]\S/,Hs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},D0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},nU=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},iU=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},rU=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},sU=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},U1=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},O1=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},aU=function(e,t,n){return e.style[t]=n},oU=function(e,t,n){return e.style.setProperty(t,n)},lU=function(e,t,n){return e._gsap[t]=n},uU=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},cU=function(e,t,n,r,o){var l=e._gsap;l.scaleX=l.scaleY=n,l.renderTransform(o,l)},fU=function(e,t,n,r,o){var l=e._gsap;l[t]=n,l.renderTransform(o,l)},zn="transform",fr=zn+"Origin",dU=function s(e,t){var n=this,r=this.target,o=r.style,l=r._gsap;if(e in Sa&&o){if(this.tfm=this.tfm||{},e!=="transform")e=Hs[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return n.tfm[c]=fa(r,c)}):this.tfm[e]=l.x?l[e]:fa(r,e),e===fr&&(this.tfm.zOrigin=l.zOrigin);else return Hs.transform.split(",").forEach(function(c){return s.call(n,c,t)});if(this.props.indexOf(zn)>=0)return;l.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(fr,t,"")),e=zn}(o||t)&&this.props.push(e,t,o[e])},F1=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},hU=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,o,l;for(o=0;o<e.length;o+=3)e[o+1]?e[o+1]===2?t[e[o]](e[o+2]):t[e[o]]=e[o+2]:e[o+2]?n[e[o]]=e[o+2]:n.removeProperty(e[o].substr(0,2)==="--"?e[o]:e[o].replace(z_,"-$1").toLowerCase());if(this.tfm){for(l in this.tfm)r[l]=this.tfm[l];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),o=F_(),(!o||!o.isStart)&&!n[zn]&&(F1(n),r.zOrigin&&n[fr]&&(n[fr]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},z1=function(e,t){var n={target:e,props:[],revert:hU,save:dU};return e._gsap||dr.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},k1,I0=function(e,t){var n=Za.createElementNS?Za.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Za.createElement(e);return n&&n.style?n:Za.createElement(e)},Nr=function s(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(z_,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&s(e,Au(t)||t,1)||""},gb="O,Moz,ms,Ms,Webkit".split(","),Au=function(e,t,n){var r=t||Go,o=r.style,l=5;if(e in o&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);l--&&!(gb[l]+e in o););return l<0?null:(l===3?"ms":l>=0?gb[l]:"")+e},U0=function(){jI()&&window.document&&(hb=window,Za=hb.document,pu=Za.documentElement,Go=I0("div")||{style:{}},I0("div"),zn=Au(zn),fr=zn+"Origin",Go.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",k1=!!Au("perspective"),F_=dr.core.reverting,O_=1)},_b=function(e){var t=e.ownerSVGElement,n=I0("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),o;r.style.display="block",n.appendChild(r),pu.appendChild(n);try{o=r.getBBox()}catch{}return n.removeChild(r),pu.removeChild(n),o},vb=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},B1=function(e){var t,n;try{t=e.getBBox()}catch{t=_b(e),n=1}return t&&(t.width||t.height)||n||(t=_b(e)),t&&!t.width&&!t.x&&!t.y?{x:+vb(e,["x","cx","x1"])||0,y:+vb(e,["y","cy","y1"])||0,width:0,height:0}:t},H1=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&B1(e))},lo=function(e,t){if(t){var n=e.style,r;t in Sa&&t!==fr&&(t=zn),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(z_,"-$1").toLowerCase())):n.removeAttribute(t)}},Ja=function(e,t,n,r,o,l){var c=new cr(e._pt,t,n,0,1,l?O1:U1);return e._pt=c,c.b=r,c.e=o,e._props.push(n),c},xb={deg:1,rad:1,turn:1},pU={grid:1,flex:1},uo=function s(e,t,n,r){var o=parseFloat(n)||0,l=(n+"").trim().substr((o+"").length)||"px",c=Go.style,d=eU.test(t),h=e.tagName.toLowerCase()==="svg",p=(h?"client":"offset")+(d?"Width":"Height"),_=100,v=r==="px",g=r==="%",b,M,y,S;if(r===l||!o||xb[r]||xb[l])return o;if(l!=="px"&&!v&&(o=s(e,t,n,"px")),S=e.getCTM&&H1(e),(g||l==="%")&&(Sa[t]||~t.indexOf("adius")))return b=S?e.getBBox()[d?"width":"height"]:e[p],Yn(g?o/b*_:o/100*b);if(c[d?"width":"height"]=_+(v?l:r),M=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!h?e:e.parentNode,S&&(M=(e.ownerSVGElement||{}).parentNode),(!M||M===Za||!M.appendChild)&&(M=Za.body),y=M._gsap,y&&g&&y.width&&d&&y.time===Pr.time&&!y.uncache)return Yn(o/y.width*_);if(g&&(t==="height"||t==="width")){var T=e.style[t];e.style[t]=_+r,b=e[p],T?e.style[t]=T:lo(e,t)}else(g||l==="%")&&!pU[Nr(M,"display")]&&(c.position=Nr(e,"position")),M===e&&(c.position="static"),M.appendChild(Go),b=Go[p],M.removeChild(Go),c.position="absolute";return d&&g&&(y=Wo(M),y.time=Pr.time,y.width=M[p]),Yn(v?b*o/_:b&&o?_/b*o:0)},fa=function(e,t,n,r){var o;return O_||U0(),t in Hs&&t!=="transform"&&(t=Hs[t],~t.indexOf(",")&&(t=t.split(",")[0])),Sa[t]&&t!=="transform"?(o=rf(e,r),o=t!=="transformOrigin"?o[t]:o.svg?o.origin:Ah(Nr(e,fr))+" "+o.zOrigin+"px"):(o=e.style[t],(!o||o==="auto"||r||~(o+"").indexOf("calc("))&&(o=wh[t]&&wh[t](e,t,n)||Nr(e,t)||a1(e,t)||(t==="opacity"?1:0))),n&&!~(o+"").trim().indexOf(" ")?uo(e,t,o,n)+n:o},mU=function(e,t,n,r){if(!n||n==="none"){var o=Au(t,e,1),l=o&&Nr(e,o,1);l&&l!==n?(t=o,n=l):t==="borderColor"&&(n=Nr(e,"borderTopColor"))}var c=new cr(this._pt,e.style,t,0,1,N1),d=0,h=0,p,_,v,g,b,M,y,S,T,R,w,P;if(c.b=n,c.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Nr(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(M=e.style[t],e.style[t]=r,r=Nr(e,t)||r,M?e.style[t]=M:lo(e,t)),p=[n,r],T1(p),n=p[0],r=p[1],v=n.match(ou)||[],P=r.match(ou)||[],P.length){for(;_=ou.exec(r);)y=_[0],T=r.substring(d,_.index),b?b=(b+1)%5:(T.substr(-5)==="rgba("||T.substr(-5)==="hsla(")&&(b=1),y!==(M=v[h++]||"")&&(g=parseFloat(M)||0,w=M.substr((g+"").length),y.charAt(1)==="="&&(y=hu(g,y)+w),S=parseFloat(y),R=y.substr((S+"").length),d=ou.lastIndex-R.length,R||(R=R||Ir.units[t]||w,d===r.length&&(r+=R,c.e+=R)),w!==R&&(g=uo(e,t,M,R)||0),c._pt={_next:c._pt,p:T||h===1?T:",",s:g,c:S-g,m:b&&b<4||t==="zIndex"?Math.round:0});c.c=d<r.length?r.substring(d,r.length):""}else c.r=t==="display"&&r==="none"?O1:U1;return t1.test(r)&&(c.e=0),this._pt=c,c},Sb={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},gU=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=Sb[n]||n,t[1]=Sb[r]||r,t.join(" ")},_U=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,o=t.u,l=n._gsap,c,d,h;if(o==="all"||o===!0)r.cssText="",d=1;else for(o=o.split(","),h=o.length;--h>-1;)c=o[h],Sa[c]&&(d=1,c=c==="transformOrigin"?fr:zn),lo(n,c);d&&(lo(n,zn),l&&(l.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",rf(n,1),l.uncache=1,F1(r)))}},wh={clearProps:function(e,t,n,r,o){if(o.data!=="isFromStart"){var l=e._pt=new cr(e._pt,t,n,0,0,_U);return l.u=r,l.pr=-10,l.tween=o,e._props.push(n),1}}},nf=[1,0,0,1,0,0],G1={},V1=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},yb=function(e){var t=Nr(e,zn);return V1(t)?nf:t.substr(7).match(e1).map(Yn)},k_=function(e,t){var n=e._gsap||Wo(e),r=e.style,o=yb(e),l,c,d,h;return n.svg&&e.getAttribute("transform")?(d=e.transform.baseVal.consolidate().matrix,o=[d.a,d.b,d.c,d.d,d.e,d.f],o.join(",")==="1,0,0,1,0,0"?nf:o):(o===nf&&!e.offsetParent&&e!==pu&&!n.svg&&(d=r.display,r.display="block",l=e.parentNode,(!l||!e.offsetParent&&!e.getBoundingClientRect().width)&&(h=1,c=e.nextElementSibling,pu.appendChild(e)),o=yb(e),d?r.display=d:lo(e,"display"),h&&(c?l.insertBefore(e,c):l?l.appendChild(e):pu.removeChild(e))),t&&o.length>6?[o[0],o[1],o[4],o[5],o[12],o[13]]:o)},O0=function(e,t,n,r,o,l){var c=e._gsap,d=o||k_(e,!0),h=c.xOrigin||0,p=c.yOrigin||0,_=c.xOffset||0,v=c.yOffset||0,g=d[0],b=d[1],M=d[2],y=d[3],S=d[4],T=d[5],R=t.split(" "),w=parseFloat(R[0])||0,P=parseFloat(R[1])||0,C,E,A,z;n?d!==nf&&(E=g*y-b*M)&&(A=w*(y/E)+P*(-M/E)+(M*T-y*S)/E,z=w*(-b/E)+P*(g/E)-(g*T-b*S)/E,w=A,P=z):(C=B1(e),w=C.x+(~R[0].indexOf("%")?w/100*C.width:w),P=C.y+(~(R[1]||R[0]).indexOf("%")?P/100*C.height:P)),r||r!==!1&&c.smooth?(S=w-h,T=P-p,c.xOffset=_+(S*g+T*M)-S,c.yOffset=v+(S*b+T*y)-T):c.xOffset=c.yOffset=0,c.xOrigin=w,c.yOrigin=P,c.smooth=!!r,c.origin=t,c.originIsAbsolute=!!n,e.style[fr]="0px 0px",l&&(Ja(l,c,"xOrigin",h,w),Ja(l,c,"yOrigin",p,P),Ja(l,c,"xOffset",_,c.xOffset),Ja(l,c,"yOffset",v,c.yOffset)),e.setAttribute("data-svg-origin",w+" "+P)},rf=function(e,t){var n=e._gsap||new A1(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,o=n.scaleX<0,l="px",c="deg",d=getComputedStyle(e),h=Nr(e,fr)||"0",p,_,v,g,b,M,y,S,T,R,w,P,C,E,A,z,U,H,B,$,k,K,W,G,ne,Z,F,pe,ze,We,I,J;return p=_=v=M=y=S=T=R=w=0,g=b=1,n.svg=!!(e.getCTM&&H1(e)),d.translate&&((d.translate!=="none"||d.scale!=="none"||d.rotate!=="none")&&(r[zn]=(d.translate!=="none"?"translate3d("+(d.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(d.rotate!=="none"?"rotate("+d.rotate+") ":"")+(d.scale!=="none"?"scale("+d.scale.split(" ").join(",")+") ":"")+(d[zn]!=="none"?d[zn]:"")),r.scale=r.rotate=r.translate="none"),E=k_(e,n.svg),n.svg&&(n.uncache?(ne=e.getBBox(),h=n.xOrigin-ne.x+"px "+(n.yOrigin-ne.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),O0(e,G||h,!!G||n.originIsAbsolute,n.smooth!==!1,E)),P=n.xOrigin||0,C=n.yOrigin||0,E!==nf&&(H=E[0],B=E[1],$=E[2],k=E[3],p=K=E[4],_=W=E[5],E.length===6?(g=Math.sqrt(H*H+B*B),b=Math.sqrt(k*k+$*$),M=H||B?Ql(B,H)*Oo:0,T=$||k?Ql($,k)*Oo+M:0,T&&(b*=Math.abs(Math.cos(T*mu))),n.svg&&(p-=P-(P*H+C*$),_-=C-(P*B+C*k))):(J=E[6],We=E[7],F=E[8],pe=E[9],ze=E[10],I=E[11],p=E[12],_=E[13],v=E[14],A=Ql(J,ze),y=A*Oo,A&&(z=Math.cos(-A),U=Math.sin(-A),G=K*z+F*U,ne=W*z+pe*U,Z=J*z+ze*U,F=K*-U+F*z,pe=W*-U+pe*z,ze=J*-U+ze*z,I=We*-U+I*z,K=G,W=ne,J=Z),A=Ql(-$,ze),S=A*Oo,A&&(z=Math.cos(-A),U=Math.sin(-A),G=H*z-F*U,ne=B*z-pe*U,Z=$*z-ze*U,I=k*U+I*z,H=G,B=ne,$=Z),A=Ql(B,H),M=A*Oo,A&&(z=Math.cos(A),U=Math.sin(A),G=H*z+B*U,ne=K*z+W*U,B=B*z-H*U,W=W*z-K*U,H=G,K=ne),y&&Math.abs(y)+Math.abs(M)>359.9&&(y=M=0,S=180-S),g=Yn(Math.sqrt(H*H+B*B+$*$)),b=Yn(Math.sqrt(W*W+J*J)),A=Ql(K,W),T=Math.abs(A)>2e-4?A*Oo:0,w=I?1/(I<0?-I:I):0),n.svg&&(G=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!V1(Nr(e,zn)),G&&e.setAttribute("transform",G))),Math.abs(T)>90&&Math.abs(T)<270&&(o?(g*=-1,T+=M<=0?180:-180,M+=M<=0?180:-180):(b*=-1,T+=T<=0?180:-180)),t=t||n.uncache,n.x=p-((n.xPercent=p&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-p)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+l,n.y=_-((n.yPercent=_&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-_)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+l,n.z=v+l,n.scaleX=Yn(g),n.scaleY=Yn(b),n.rotation=Yn(M)+c,n.rotationX=Yn(y)+c,n.rotationY=Yn(S)+c,n.skewX=T+c,n.skewY=R+c,n.transformPerspective=w+l,(n.zOrigin=parseFloat(h.split(" ")[2])||!t&&n.zOrigin||0)&&(r[fr]=Ah(h)),n.xOffset=n.yOffset=0,n.force3D=Ir.force3D,n.renderTransform=n.svg?xU:k1?W1:vU,n.uncache=0,n},Ah=function(e){return(e=e.split(" "))[0]+" "+e[1]},bg=function(e,t,n){var r=Oi(t);return Yn(parseFloat(t)+parseFloat(uo(e,"x",n+"px",r)))+r},vU=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,W1(e,t)},No="0deg",fc="0px",Do=") ",W1=function(e,t){var n=t||this,r=n.xPercent,o=n.yPercent,l=n.x,c=n.y,d=n.z,h=n.rotation,p=n.rotationY,_=n.rotationX,v=n.skewX,g=n.skewY,b=n.scaleX,M=n.scaleY,y=n.transformPerspective,S=n.force3D,T=n.target,R=n.zOrigin,w="",P=S==="auto"&&e&&e!==1||S===!0;if(R&&(_!==No||p!==No)){var C=parseFloat(p)*mu,E=Math.sin(C),A=Math.cos(C),z;C=parseFloat(_)*mu,z=Math.cos(C),l=bg(T,l,E*z*-R),c=bg(T,c,-Math.sin(C)*-R),d=bg(T,d,A*z*-R+R)}y!==fc&&(w+="perspective("+y+Do),(r||o)&&(w+="translate("+r+"%, "+o+"%) "),(P||l!==fc||c!==fc||d!==fc)&&(w+=d!==fc||P?"translate3d("+l+", "+c+", "+d+") ":"translate("+l+", "+c+Do),h!==No&&(w+="rotate("+h+Do),p!==No&&(w+="rotateY("+p+Do),_!==No&&(w+="rotateX("+_+Do),(v!==No||g!==No)&&(w+="skew("+v+", "+g+Do),(b!==1||M!==1)&&(w+="scale("+b+", "+M+Do),T.style[zn]=w||"translate(0, 0)"},xU=function(e,t){var n=t||this,r=n.xPercent,o=n.yPercent,l=n.x,c=n.y,d=n.rotation,h=n.skewX,p=n.skewY,_=n.scaleX,v=n.scaleY,g=n.target,b=n.xOrigin,M=n.yOrigin,y=n.xOffset,S=n.yOffset,T=n.forceCSS,R=parseFloat(l),w=parseFloat(c),P,C,E,A,z;d=parseFloat(d),h=parseFloat(h),p=parseFloat(p),p&&(p=parseFloat(p),h+=p,d+=p),d||h?(d*=mu,h*=mu,P=Math.cos(d)*_,C=Math.sin(d)*_,E=Math.sin(d-h)*-v,A=Math.cos(d-h)*v,h&&(p*=mu,z=Math.tan(h-p),z=Math.sqrt(1+z*z),E*=z,A*=z,p&&(z=Math.tan(p),z=Math.sqrt(1+z*z),P*=z,C*=z)),P=Yn(P),C=Yn(C),E=Yn(E),A=Yn(A)):(P=_,A=v,C=E=0),(R&&!~(l+"").indexOf("px")||w&&!~(c+"").indexOf("px"))&&(R=uo(g,"x",l,"px"),w=uo(g,"y",c,"px")),(b||M||y||S)&&(R=Yn(R+b-(b*P+M*E)+y),w=Yn(w+M-(b*C+M*A)+S)),(r||o)&&(z=g.getBBox(),R=Yn(R+r/100*z.width),w=Yn(w+o/100*z.height)),z="matrix("+P+","+C+","+E+","+A+","+R+","+w+")",g.setAttribute("transform",z),T&&(g.style[zn]=z)},SU=function(e,t,n,r,o){var l=360,c=vi(o),d=parseFloat(o)*(c&&~o.indexOf("rad")?Oo:1),h=d-r,p=r+h+"deg",_,v;return c&&(_=o.split("_")[1],_==="short"&&(h%=l,h!==h%(l/2)&&(h+=h<0?l:-l)),_==="cw"&&h<0?h=(h+l*mb)%l-~~(h/l)*l:_==="ccw"&&h>0&&(h=(h-l*mb)%l-~~(h/l)*l)),e._pt=v=new cr(e._pt,t,n,r,h,nU),v.e=p,v.u="deg",e._props.push(n),v},bb=function(e,t){for(var n in t)e[n]=t[n];return e},yU=function(e,t,n){var r=bb({},n._gsap),o="perspective,force3D,transformOrigin,svgOrigin",l=n.style,c,d,h,p,_,v,g,b;r.svg?(h=n.getAttribute("transform"),n.setAttribute("transform",""),l[zn]=t,c=rf(n,1),lo(n,zn),n.setAttribute("transform",h)):(h=getComputedStyle(n)[zn],l[zn]=t,c=rf(n,1),l[zn]=h);for(d in Sa)h=r[d],p=c[d],h!==p&&o.indexOf(d)<0&&(g=Oi(h),b=Oi(p),_=g!==b?uo(n,d,h,b):parseFloat(h),v=parseFloat(p),e._pt=new cr(e._pt,c,d,_,v-_,D0),e._pt.u=b||0,e._props.push(d));bb(c,r)};ur("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",r="Bottom",o="Left",l=(e<3?[t,n,r,o]:[t+o,t+n,r+n,r+o]).map(function(c){return e<2?s+c:"border"+c+s});wh[e>1?"border"+s:s]=function(c,d,h,p,_){var v,g;if(arguments.length<4)return v=l.map(function(b){return fa(c,b,h)}),g=v.join(" "),g.split(v[0]).length===5?v[0]:g;v=(p+"").split(" "),g={},l.forEach(function(b,M){return g[b]=v[M]=v[M]||v[(M-1)/2|0]}),c.init(d,g,_)}});var X1={name:"css",register:U0,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,o){var l=this._props,c=e.style,d=n.vars.startAt,h,p,_,v,g,b,M,y,S,T,R,w,P,C,E,A,z;O_||U0(),this.styles=this.styles||z1(e),A=this.styles.props,this.tween=n;for(M in t)if(M!=="autoRound"&&(p=t[M],!(wr[M]&&R1(M,t,n,r,e,o)))){if(g=typeof p,b=wh[M],g==="function"&&(p=p.call(n,r,e,o),g=typeof p),g==="string"&&~p.indexOf("random(")&&(p=Qc(p)),b)b(this,e,M,p,n)&&(E=1);else if(M.substr(0,2)==="--")h=(getComputedStyle(e).getPropertyValue(M)+"").trim(),p+="",io.lastIndex=0,io.test(h)||(y=Oi(h),S=Oi(p),S?y!==S&&(h=uo(e,M,h,S)+S):y&&(p+=y)),this.add(c,"setProperty",h,p,r,o,0,0,M),l.push(M),A.push(M,0,c[M]);else if(g!=="undefined"){if(d&&M in d?(h=typeof d[M]=="function"?d[M].call(n,r,e,o):d[M],vi(h)&&~h.indexOf("random(")&&(h=Qc(h)),Oi(h+"")||h==="auto"||(h+=Ir.units[M]||Oi(fa(e,M))||""),(h+"").charAt(1)==="="&&(h=fa(e,M))):h=fa(e,M),v=parseFloat(h),T=g==="string"&&p.charAt(1)==="="&&p.substr(0,2),T&&(p=p.substr(2)),_=parseFloat(p),M in Hs&&(M==="autoAlpha"&&(v===1&&fa(e,"visibility")==="hidden"&&_&&(v=0),A.push("visibility",0,c.visibility),Ja(this,c,"visibility",v?"inherit":"hidden",_?"inherit":"hidden",!_)),M!=="scale"&&M!=="transform"&&(M=Hs[M],~M.indexOf(",")&&(M=M.split(",")[0]))),R=M in Sa,R){if(this.styles.save(M),z=p,g==="string"&&p.substring(0,6)==="var(--"){if(p=Nr(e,p.substring(4,p.indexOf(")"))),p.substring(0,5)==="calc("){var U=e.style.perspective;e.style.perspective=p,p=Nr(e,"perspective"),U?e.style.perspective=U:lo(e,"perspective")}_=parseFloat(p)}if(w||(P=e._gsap,P.renderTransform&&!t.parseTransform||rf(e,t.parseTransform),C=t.smoothOrigin!==!1&&P.smooth,w=this._pt=new cr(this._pt,c,zn,0,1,P.renderTransform,P,0,-1),w.dep=1),M==="scale")this._pt=new cr(this._pt,P,"scaleY",P.scaleY,(T?hu(P.scaleY,T+_):_)-P.scaleY||0,D0),this._pt.u=0,l.push("scaleY",M),M+="X";else if(M==="transformOrigin"){A.push(fr,0,c[fr]),p=gU(p),P.svg?O0(e,p,0,C,0,this):(S=parseFloat(p.split(" ")[2])||0,S!==P.zOrigin&&Ja(this,P,"zOrigin",P.zOrigin,S),Ja(this,c,M,Ah(h),Ah(p)));continue}else if(M==="svgOrigin"){O0(e,p,1,C,0,this);continue}else if(M in G1){SU(this,P,M,v,T?hu(v,T+p):p);continue}else if(M==="smoothOrigin"){Ja(this,P,"smooth",P.smooth,p);continue}else if(M==="force3D"){P[M]=p;continue}else if(M==="transform"){yU(this,p,e);continue}}else M in c||(M=Au(M)||M);if(R||(_||_===0)&&(v||v===0)&&!tU.test(p)&&M in c)y=(h+"").substr((v+"").length),_||(_=0),S=Oi(p)||(M in Ir.units?Ir.units[M]:y),y!==S&&(v=uo(e,M,h,S)),this._pt=new cr(this._pt,R?P:c,M,v,(T?hu(v,T+_):_)-v,!R&&(S==="px"||M==="zIndex")&&t.autoRound!==!1?sU:D0),this._pt.u=S||0,R&&z!==p?(this._pt.b=h,this._pt.e=z,this._pt.r=rU):y!==S&&S!=="%"&&(this._pt.b=h,this._pt.r=iU);else if(M in c)mU.call(this,e,M,h,T?T+p:p);else if(M in e)this.add(e,M,h||e[M],T?T+p:p,r,o);else if(M!=="parseTransform"){w_(M,p);continue}R||(M in c?A.push(M,0,c[M]):typeof e[M]=="function"?A.push(M,2,e[M]()):A.push(M,1,h||e[M])),l.push(M)}}E&&D1(this)},render:function(e,t){if(t.tween._time||!F_())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:fa,aliases:Hs,getSetter:function(e,t,n){var r=Hs[t];return r&&r.indexOf(",")<0&&(t=r),t in Sa&&t!==fr&&(e._gsap.x||fa(e,"x"))?n&&pb===n?t==="scale"?uU:lU:(pb=n||{})&&(t==="scale"?cU:fU):e.style&&!M_(e.style[t])?aU:~t.indexOf("-")?oU:I_(e,t)},core:{_removeProperty:lo,_getMatrix:k_}};dr.utils.checkPrefix=Au;dr.core.getStyleSaver=z1;(function(s,e,t,n){var r=ur(s+","+e+","+t,function(o){Sa[o]=1});ur(e,function(o){Ir.units[o]="deg",G1[o]=1}),Hs[r[13]]=s+","+e,ur(n,function(o){var l=o.split(":");Hs[l[1]]=r[l[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ur("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Ir.units[s]="px"});dr.registerPlugin(X1);var Rh=dr.registerPlugin(X1)||dr;Rh.core.Tween;function bU(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function MU(s,e,t){return e&&bU(s.prototype,e),s}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ai,th,ar,Qa,ja,gu,Y1,Fo,_u,q1,ma,hs,$1,K1=function(){return Ai||typeof window<"u"&&(Ai=window.gsap)&&Ai.registerPlugin&&Ai},Z1=1,uu=[],At=[],Ws=[],Dc=Date.now,F0=function(e,t){return t},EU=function(){var e=_u.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,At),r.push.apply(r,Ws),At=n,Ws=r,F0=function(l,c){return t[l](c)}},ro=function(e,t){return~Ws.indexOf(e)&&Ws[Ws.indexOf(e)+1][t]},Ic=function(e){return!!~q1.indexOf(e)},Wi=function(e,t,n,r,o){return e.addEventListener(t,n,{passive:r!==!1,capture:!!o})},Vi=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Ld="scrollLeft",Nd="scrollTop",z0=function(){return ma&&ma.isPressed||At.cache++},Ch=function(e,t){var n=function r(o){if(o||o===0){Z1&&ar.history.scrollRestoration!=="manual"&&(ar.history.scrollRestoration="manual");var l=ma&&ma.isPressed;o=r.v=Math.round(o)||(ma&&ma.iOS?1:0),e(o),r.cacheID=At.cache,l&&F0("ss",o)}else(t||At.cache!==r.cacheID||F0("ref"))&&(r.cacheID=At.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Zi={s:Ld,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ch(function(s){return arguments.length?ar.scrollTo(s,ai.sc()):ar.pageXOffset||Qa[Ld]||ja[Ld]||gu[Ld]||0})},ai={s:Nd,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Zi,sc:Ch(function(s){return arguments.length?ar.scrollTo(Zi.sc(),s):ar.pageYOffset||Qa[Nd]||ja[Nd]||gu[Nd]||0})},ir=function(e,t){return(t&&t._ctx&&t._ctx.selector||Ai.utils.toArray)(e)[0]||(typeof e=="string"&&Ai.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},TU=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},co=function(e,t){var n=t.s,r=t.sc;Ic(e)&&(e=Qa.scrollingElement||ja);var o=At.indexOf(e),l=r===ai.sc?1:2;!~o&&(o=At.push(e)-1),At[o+l]||Wi(e,"scroll",z0);var c=At[o+l],d=c||(At[o+l]=Ch(ro(e,n),!0)||(Ic(e)?r:Ch(function(h){return arguments.length?e[n]=h:e[n]})));return d.target=e,c||(d.smooth=Ai.getProperty(e,"scrollBehavior")==="smooth"),d},k0=function(e,t,n){var r=e,o=e,l=Dc(),c=l,d=t||50,h=Math.max(500,d*3),p=function(b,M){var y=Dc();M||y-l>d?(o=r,r=b,c=l,l=y):n?r+=b:r=o+(b-o)/(y-c)*(l-c)},_=function(){o=r=n?0:r,c=l=0},v=function(b){var M=c,y=o,S=Dc();return(b||b===0)&&b!==r&&p(b),l===c||S-c>h?0:(r+(n?y:-y))/((n?S:l)-M)*1e3};return{update:p,reset:_,getVelocity:v}},dc=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Mb=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},J1=function(){_u=Ai.core.globals().ScrollTrigger,_u&&_u.core&&EU()},Q1=function(e){return Ai=e||K1(),!th&&Ai&&typeof document<"u"&&document.body&&(ar=window,Qa=document,ja=Qa.documentElement,gu=Qa.body,q1=[ar,Qa,ja,gu],Ai.utils.clamp,$1=Ai.core.context||function(){},Fo="onpointerenter"in gu?"pointer":"mouse",Y1=qn.isTouch=ar.matchMedia&&ar.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ar||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,hs=qn.eventTypes=("ontouchstart"in ja?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ja?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Z1=0},500),th=1),_u||J1(),th};Zi.op=ai;At.cache=0;var qn=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){th||Q1(Ai)||console.warn("Please gsap.registerPlugin(Observer)"),_u||J1();var r=n.tolerance,o=n.dragMinimum,l=n.type,c=n.target,d=n.lineHeight,h=n.debounce,p=n.preventDefault,_=n.onStop,v=n.onStopDelay,g=n.ignore,b=n.wheelSpeed,M=n.event,y=n.onDragStart,S=n.onDragEnd,T=n.onDrag,R=n.onPress,w=n.onRelease,P=n.onRight,C=n.onLeft,E=n.onUp,A=n.onDown,z=n.onChangeX,U=n.onChangeY,H=n.onChange,B=n.onToggleX,$=n.onToggleY,k=n.onHover,K=n.onHoverEnd,W=n.onMove,G=n.ignoreCheck,ne=n.isNormalizer,Z=n.onGestureStart,F=n.onGestureEnd,pe=n.onWheel,ze=n.onEnable,We=n.onDisable,I=n.onClick,J=n.scrollSpeed,fe=n.capture,xe=n.allowClicks,Se=n.lockAxis,Ce=n.onLockAxis;this.target=c=ir(c)||ja,this.vars=n,g&&(g=Ai.utils.toArray(g)),r=r||1e-9,o=o||0,b=b||1,J=J||1,l=l||"wheel,touch,pointer",h=h!==!1,d||(d=parseFloat(ar.getComputedStyle(gu).lineHeight)||22);var it,ke,Qe,Ye,rt,Lt,xt,ae=this,_t=0,gn=0,Ot=n.passive||!p&&n.passive!==!1,pt=co(c,Zi),fn=co(c,ai),yn=pt(),q=fn(),Ft=~l.indexOf("touch")&&!~l.indexOf("pointer")&&hs[0]==="pointerdown",vt=Ic(c),nt=c.ownerDocument||Qa,Ae=[0,0,0],Bt=[0,0,0],je=0,st=function(){return je=Dc()},O=function(Ne,ve){return(ae.event=Ne)&&g&&TU(Ne.target,g)||ve&&Ft&&Ne.pointerType!=="touch"||G&&G(Ne,ve)},N=function(){ae._vx.reset(),ae._vy.reset(),ke.pause(),_&&_(ae)},j=function(){var Ne=ae.deltaX=Mb(Ae),ve=ae.deltaY=Mb(Bt),_e=Math.abs(Ne)>=r,Oe=Math.abs(ve)>=r;H&&(_e||Oe)&&H(ae,Ne,ve,Ae,Bt),_e&&(P&&ae.deltaX>0&&P(ae),C&&ae.deltaX<0&&C(ae),z&&z(ae),B&&ae.deltaX<0!=_t<0&&B(ae),_t=ae.deltaX,Ae[0]=Ae[1]=Ae[2]=0),Oe&&(A&&ae.deltaY>0&&A(ae),E&&ae.deltaY<0&&E(ae),U&&U(ae),$&&ae.deltaY<0!=gn<0&&$(ae),gn=ae.deltaY,Bt[0]=Bt[1]=Bt[2]=0),(Ye||Qe)&&(W&&W(ae),Qe&&(y&&Qe===1&&y(ae),T&&T(ae),Qe=0),Ye=!1),Lt&&!(Lt=!1)&&Ce&&Ce(ae),rt&&(pe(ae),rt=!1),it=0},ye=function(Ne,ve,_e){Ae[_e]+=Ne,Bt[_e]+=ve,ae._vx.update(Ne),ae._vy.update(ve),h?it||(it=requestAnimationFrame(j)):j()},ge=function(Ne,ve){Se&&!xt&&(ae.axis=xt=Math.abs(Ne)>Math.abs(ve)?"x":"y",Lt=!0),xt!=="y"&&(Ae[2]+=Ne,ae._vx.update(Ne,!0)),xt!=="x"&&(Bt[2]+=ve,ae._vy.update(ve,!0)),h?it||(it=requestAnimationFrame(j)):j()},we=function(Ne){if(!O(Ne,1)){Ne=dc(Ne,p);var ve=Ne.clientX,_e=Ne.clientY,Oe=ve-ae.x,he=_e-ae.y,Ve=ae.isDragging;ae.x=ve,ae.y=_e,(Ve||(Oe||he)&&(Math.abs(ae.startX-ve)>=o||Math.abs(ae.startY-_e)>=o))&&(Qe||(Qe=Ve?2:1),Ve||(ae.isDragging=!0),ge(Oe,he))}},De=ae.onPress=function(Me){O(Me,1)||Me&&Me.button||(ae.axis=xt=null,ke.pause(),ae.isPressed=!0,Me=dc(Me),_t=gn=0,ae.startX=ae.x=Me.clientX,ae.startY=ae.y=Me.clientY,ae._vx.reset(),ae._vy.reset(),Wi(ne?c:nt,hs[1],we,Ot,!0),ae.deltaX=ae.deltaY=0,R&&R(ae))},ie=ae.onRelease=function(Me){if(!O(Me,1)){Vi(ne?c:nt,hs[1],we,!0);var Ne=!isNaN(ae.y-ae.startY),ve=ae.isDragging,_e=ve&&(Math.abs(ae.x-ae.startX)>3||Math.abs(ae.y-ae.startY)>3),Oe=dc(Me);!_e&&Ne&&(ae._vx.reset(),ae._vy.reset(),p&&xe&&Ai.delayedCall(.08,function(){if(Dc()-je>300&&!Me.defaultPrevented){if(Me.target.click)Me.target.click();else if(nt.createEvent){var he=nt.createEvent("MouseEvents");he.initMouseEvent("click",!0,!0,ar,1,Oe.screenX,Oe.screenY,Oe.clientX,Oe.clientY,!1,!1,!1,!1,0,null),Me.target.dispatchEvent(he)}}})),ae.isDragging=ae.isGesturing=ae.isPressed=!1,_&&ve&&!ne&&ke.restart(!0),Qe&&j(),S&&ve&&S(ae),w&&w(ae,_e)}},me=function(Ne){return Ne.touches&&Ne.touches.length>1&&(ae.isGesturing=!0)&&Z(Ne,ae.isDragging)},Te=function(){return(ae.isGesturing=!1)||F(ae)},V=function(Ne){if(!O(Ne)){var ve=pt(),_e=fn();ye((ve-yn)*J,(_e-q)*J,1),yn=ve,q=_e,_&&ke.restart(!0)}},de=function(Ne){if(!O(Ne)){Ne=dc(Ne,p),pe&&(rt=!0);var ve=(Ne.deltaMode===1?d:Ne.deltaMode===2?ar.innerHeight:1)*b;ye(Ne.deltaX*ve,Ne.deltaY*ve,0),_&&!ne&&ke.restart(!0)}},ce=function(Ne){if(!O(Ne)){var ve=Ne.clientX,_e=Ne.clientY,Oe=ve-ae.x,he=_e-ae.y;ae.x=ve,ae.y=_e,Ye=!0,_&&ke.restart(!0),(Oe||he)&&ge(Oe,he)}},Le=function(Ne){ae.event=Ne,k(ae)},Ee=function(Ne){ae.event=Ne,K(ae)},Pe=function(Ne){return O(Ne)||dc(Ne,p)&&I(ae)};ke=ae._dc=Ai.delayedCall(v||.25,N).pause(),ae.deltaX=ae.deltaY=0,ae._vx=k0(0,50,!0),ae._vy=k0(0,50,!0),ae.scrollX=pt,ae.scrollY=fn,ae.isDragging=ae.isGesturing=ae.isPressed=!1,$1(this),ae.enable=function(Me){return ae.isEnabled||(Wi(vt?nt:c,"scroll",z0),l.indexOf("scroll")>=0&&Wi(vt?nt:c,"scroll",V,Ot,fe),l.indexOf("wheel")>=0&&Wi(c,"wheel",de,Ot,fe),(l.indexOf("touch")>=0&&Y1||l.indexOf("pointer")>=0)&&(Wi(c,hs[0],De,Ot,fe),Wi(nt,hs[2],ie),Wi(nt,hs[3],ie),xe&&Wi(c,"click",st,!0,!0),I&&Wi(c,"click",Pe),Z&&Wi(nt,"gesturestart",me),F&&Wi(nt,"gestureend",Te),k&&Wi(c,Fo+"enter",Le),K&&Wi(c,Fo+"leave",Ee),W&&Wi(c,Fo+"move",ce)),ae.isEnabled=!0,ae.isDragging=ae.isGesturing=ae.isPressed=Ye=Qe=!1,ae._vx.reset(),ae._vy.reset(),yn=pt(),q=fn(),Me&&Me.type&&De(Me),ze&&ze(ae)),ae},ae.disable=function(){ae.isEnabled&&(uu.filter(function(Me){return Me!==ae&&Ic(Me.target)}).length||Vi(vt?nt:c,"scroll",z0),ae.isPressed&&(ae._vx.reset(),ae._vy.reset(),Vi(ne?c:nt,hs[1],we,!0)),Vi(vt?nt:c,"scroll",V,fe),Vi(c,"wheel",de,fe),Vi(c,hs[0],De,fe),Vi(nt,hs[2],ie),Vi(nt,hs[3],ie),Vi(c,"click",st,!0),Vi(c,"click",Pe),Vi(nt,"gesturestart",me),Vi(nt,"gestureend",Te),Vi(c,Fo+"enter",Le),Vi(c,Fo+"leave",Ee),Vi(c,Fo+"move",ce),ae.isEnabled=ae.isPressed=ae.isDragging=!1,We&&We(ae))},ae.kill=ae.revert=function(){ae.disable();var Me=uu.indexOf(ae);Me>=0&&uu.splice(Me,1),ma===ae&&(ma=0)},uu.push(ae),ne&&Ic(c)&&(ma=ae),ae.enable(M)},MU(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();qn.version="3.15.1";qn.create=function(s){return new qn(s)};qn.register=Q1;qn.getAll=function(){return uu.slice()};qn.getById=function(s){return uu.filter(function(e){return e.vars.id===s})[0]};K1()&&Ai.registerPlugin(qn);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var tt,iu,wt,rn,Rr,tn,B_,Ph,sf,Uc,xc,Dd,Ii,Hh,B0,qi,Eb,Tb,ru,j1,Mg,eE,Yi,H0,tE,nE,Wa,G0,H_,vu,G_,so,V0,Eg,Id=1,Ui=Date.now,Tg=Ui(),rs=0,Sc=0,wb=function(e,t,n){var r=Tr(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},Ab=function(e,t){return t&&(!Tr(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},wU=function s(){return Sc&&requestAnimationFrame(s)},Rb=function(){return Hh=1},Cb=function(){return Hh=0},Os=function(e){return e},yc=function(e){return Math.round(e*1e5)/1e5||0},iE=function(){return typeof window<"u"},rE=function(){return tt||iE()&&(tt=window.gsap)&&tt.registerPlugin&&tt},nl=function(e){return!!~B_.indexOf(e)},sE=function(e){return(e==="Height"?G_:wt["inner"+e])||Rr["client"+e]||tn["client"+e]},aE=function(e){return ro(e,"getBoundingClientRect")||(nl(e)?function(){return ah.width=wt.innerWidth,ah.height=G_,ah}:function(){return ha(e)})},AU=function(e,t,n){var r=n.d,o=n.d2,l=n.a;return(l=ro(e,"getBoundingClientRect"))?function(){return l()[r]}:function(){return(t?sE(o):e["client"+o])||0}},RU=function(e,t){return!t||~Ws.indexOf(e)?aE(e):function(){return ah}},Gs=function(e,t){var n=t.s,r=t.d2,o=t.d,l=t.a;return Math.max(0,(n="scroll"+r)&&(l=ro(e,n))?l()-aE(e)()[o]:nl(e)?(Rr[n]||tn[n])-sE(r):e[n]-e["offset"+r])},Ud=function(e,t){for(var n=0;n<ru.length;n+=3)(!t||~t.indexOf(ru[n+1]))&&e(ru[n],ru[n+1],ru[n+2])},Tr=function(e){return typeof e=="string"},Fi=function(e){return typeof e=="function"},bc=function(e){return typeof e=="number"},zo=function(e){return typeof e=="object"},hc=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},jl=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},eu=Math.abs,oE="left",lE="top",V_="right",W_="bottom",$o="width",Ko="height",Oc="Right",Fc="Left",zc="Top",kc="Bottom",ei="padding",Qr="margin",Ru="Width",X_="Height",si="px",jr=function(e){return wt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},CU=function(e){var t=jr(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Pb=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},ha=function(e,t){var n=t&&jr(e)[B0]!=="matrix(1, 0, 0, 1, 0, 0)"&&tt.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Lh=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},uE=function(e){var t=[],n=e.labels,r=e.duration(),o;for(o in n)t.push(n[o]/r);return t},PU=function(e){return function(t){return tt.utils.snap(uE(e),t)}},Y_=function(e){var t=tt.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,o){return r-o});return n?function(r,o,l){l===void 0&&(l=.001);var c;if(!o)return t(r);if(o>0){for(r-=l,c=0;c<n.length;c++)if(n[c]>=r)return n[c];return n[c-1]}else for(c=n.length,r+=l;c--;)if(n[c]<=r)return n[c];return n[0]}:function(r,o,l){l===void 0&&(l=.001);var c=t(r);return!o||Math.abs(c-r)<l||c-r<0==o<0?c:t(o<0?r-e:r+e)}},LU=function(e){return function(t,n){return Y_(uE(e))(t,n.direction)}},Od=function(e,t,n,r){return n.split(",").forEach(function(o){return e(t,o,r)})},_i=function(e,t,n,r,o){return e.addEventListener(t,n,{passive:!r,capture:!!o})},gi=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Fd=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Lb={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},zd={toggleActions:"play",anticipatePin:0},Nh={top:0,left:0,center:.5,bottom:1,right:1},nh=function(e,t){if(Tr(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Nh?Nh[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},kd=function(e,t,n,r,o,l,c,d){var h=o.startColor,p=o.endColor,_=o.fontSize,v=o.indent,g=o.fontWeight,b=rn.createElement("div"),M=nl(n)||ro(n,"pinType")==="fixed",y=e.indexOf("scroller")!==-1,S=M?tn:n.tagName==="IFRAME"?n.contentDocument.body:n,T=e.indexOf("start")!==-1,R=T?h:p,w="border-color:"+R+";font-size:"+_+";color:"+R+";font-weight:"+g+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return w+="position:"+((y||d)&&M?"fixed;":"absolute;"),(y||d||!M)&&(w+=(r===ai?V_:W_)+":"+(l+parseFloat(v))+"px;"),c&&(w+="box-sizing:border-box;text-align:left;width:"+c.offsetWidth+"px;"),b._isStart=T,b.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),b.style.cssText=w,b.innerText=t||t===0?e+"-"+t:e,S.children[0]?S.insertBefore(b,S.children[0]):S.appendChild(b),b._offset=b["offset"+r.op.d2],ih(b,0,r,T),b},ih=function(e,t,n,r){var o={display:"block"},l=n[r?"os2":"p2"],c=n[r?"p2":"os2"];e._isFlipped=r,o[n.a+"Percent"]=r?-100:0,o[n.a]=r?"1px":0,o["border"+l+Ru]=1,o["border"+c+Ru]=0,o[n.p]=t+"px",tt.set(e,o)},Tt=[],W0={},af,Nb=function(){return Ui()-rs>34&&(af||(af=requestAnimationFrame(_a)))},tu=function(){(!Yi||!Yi.isPressed||Yi.startX>tn.clientWidth)&&(At.cache++,Yi?af||(af=requestAnimationFrame(_a)):_a(),rs||rl("scrollStart"),rs=Ui())},wg=function(){nE=wt.innerWidth,tE=wt.innerHeight},Mc=function(e){At.cache++,(e===!0||!Ii&&!eE&&!rn.fullscreenElement&&!rn.webkitFullscreenElement&&(!H0||nE!==wt.innerWidth||Math.abs(wt.innerHeight-tE)>wt.innerHeight*.25))&&Ph.restart(!0)},il={},NU=[],cE=function s(){return gi(Rt,"scrollEnd",s)||Vo(!0)},rl=function(e){return il[e]&&il[e].map(function(t){return t()})||NU},Er=[],fE=function(e){for(var t=0;t<Er.length;t+=5)(!e||Er[t+4]&&Er[t+4].query===e)&&(Er[t].style.cssText=Er[t+1],Er[t].getBBox&&Er[t].setAttribute("transform",Er[t+2]||""),Er[t+3].uncache=1)},dE=function(){At.cache++,At.forEach(function(e){return Fi(e)&&(e.rec=e())})},q_=function(e,t){var n;for(qi=0;qi<Tt.length;qi++)n=Tt[qi],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));so=!0,t&&fE(t),t||rl("revert")},hE=function(e,t){At.cache++,(t||!$i)&&At.forEach(function(n){return Fi(n)&&n.cacheID++&&(n.rec=0)}),Tr(e)&&(H_=e,wt.history.scrollRestoration!==e&&(wt.history.scrollRestoration=e))},$i,Zo=0,Db,DU=function(){if(Db!==Zo){var e=Db=Zo;requestAnimationFrame(function(){return e===Zo&&Vo(!0)})}},pE=function(){tn.appendChild(vu),G_=!Yi&&vu.offsetHeight||wt.innerHeight,tn.removeChild(vu)},Ib=function(e){return sf(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Vo=function(e,t){if(Rr=rn.documentElement,tn=rn.body,B_=[wt,rn,Rr,tn],rs&&!e&&!so){_i(Rt,"scrollEnd",cE);return}pE(),$i=Rt.isRefreshing=!0,so||dE();var n=rl("refreshInit");j1&&Rt.sort(),t||q_(),At.forEach(function(r){Fi(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),Tt.slice(0).forEach(function(r){return r.refresh()}),so=!1,Tt.forEach(function(r){if(r._subPinOffset&&r.pin){var o=r.vars.horizontal?"offsetWidth":"offsetHeight",l=r.pin[o];r.revert(!0,1),r.adjustPinSpacing(r.pin[o]-l),r.refresh()}}),V0=1,Ib(!0),Tt.forEach(function(r){var o=Gs(r.scroller,r._dir),l=r.vars.end==="max"||r._endClamp&&r.end>o,c=r._startClamp&&r.start>=o;(l||c)&&r.setPositions(c?o-1:r.start,l?Math.max(c?o:r.start+1,o):r.end,!0)}),Ib(!1),V0=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),At.forEach(function(r){Fi(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),hE(H_,1),Ph.pause(),Zo++,$i=2,_a(2),Tt.forEach(function(r){return Fi(r.vars.onRefresh)&&r.vars.onRefresh(r)}),$i=Rt.isRefreshing=!1,rl("refresh")},X0=0,rh=1,Bc,_a=function(e){if(e===2||!$i&&!so){Rt.isUpdating=!0,Bc&&Bc.update(0);var t=Tt.length,n=Ui(),r=n-Tg>=50,o=t&&Tt[0].scroll();if(rh=X0>o?-1:1,$i||(X0=o),r&&(rs&&!Hh&&n-rs>200&&(rs=0,rl("scrollEnd")),xc=Tg,Tg=n),rh<0){for(qi=t;qi-- >0;)Tt[qi]&&Tt[qi].update(0,r);rh=1}else for(qi=0;qi<t;qi++)Tt[qi]&&Tt[qi].update(0,r);Rt.isUpdating=!1}af=0},Y0=[oE,lE,W_,V_,Qr+kc,Qr+Oc,Qr+zc,Qr+Fc,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],sh=Y0.concat([$o,Ko,"boxSizing","max"+Ru,"max"+X_,"position",Qr,ei,ei+zc,ei+Oc,ei+kc,ei+Fc]),IU=function(e,t,n){xu(n);var r=e._gsap;if(r.spacerIsNative)xu(r.spacerState);else if(e._gsap.swappedIn){var o=t.parentNode;o&&(o.insertBefore(e,t),o.removeChild(t))}e._gsap.swappedIn=!1},Ag=function(e,t,n,r){if(!e._gsap.swappedIn){for(var o=Y0.length,l=t.style,c=e.style,d;o--;)d=Y0[o],l[d]=n[d];l.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(l.display="inline-block"),c[W_]=c[V_]="auto",l.flexBasis=n.flexBasis||"auto",l.overflow="visible",l.boxSizing="border-box",l[$o]=Lh(e,Zi)+si,l[Ko]=Lh(e,ai)+si,l[ei]=c[Qr]=c[lE]=c[oE]="0",xu(r),c[$o]=c["max"+Ru]=n[$o],c[Ko]=c["max"+X_]=n[Ko],c[ei]=n[ei],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},UU=/([A-Z])/g,xu=function(e){if(e){var t=e.t.style,n=e.length,r=0,o,l;for((e.t._gsap||tt.core.getCache(e.t)).uncache=1;r<n;r+=2)l=e[r+1],o=e[r],l?t[o]=l:t[o]&&t.removeProperty(o.replace(UU,"-$1").toLowerCase())}},Bd=function(e){for(var t=sh.length,n=e.style,r=[],o=0;o<t;o++)r.push(sh[o],n[sh[o]]);return r.t=e,r},OU=function(e,t,n){for(var r=[],o=e.length,l=n?8:0,c;l<o;l+=2)c=e[l],r.push(c,c in t?t[c]:e[l+1]);return r.t=e.t,r},ah={left:0,top:0},Ub=function(e,t,n,r,o,l,c,d,h,p,_,v,g,b){Fi(e)&&(e=e(d)),Tr(e)&&e.substr(0,3)==="max"&&(e=v+(e.charAt(4)==="="?nh("0"+e.substr(3),n):0));var M=g?g.time():0,y,S,T;if(g&&g.seek(0),isNaN(e)||(e=+e),bc(e))g&&(e=tt.utils.mapRange(g.scrollTrigger.start,g.scrollTrigger.end,0,v,e)),c&&ih(c,n,r,!0);else{Fi(t)&&(t=t(d));var R=(e||"0").split(" "),w,P,C,E;T=ir(t,d)||tn,w=ha(T)||{},(!w||!w.left&&!w.top)&&jr(T).display==="none"&&(E=T.style.display,T.style.display="block",w=ha(T),E?T.style.display=E:T.style.removeProperty("display")),P=nh(R[0],w[r.d]),C=nh(R[1]||"0",n),e=w[r.p]-h[r.p]-p+P+o-C,c&&ih(c,C,r,n-C<20||c._isStart&&C>20),n-=n-C}if(b&&(d[b]=e||-.001,e<0&&(e=0)),l){var A=e+n,z=l._isStart;y="scroll"+r.d2,ih(l,A,r,z&&A>20||!z&&(_?Math.max(tn[y],Rr[y]):l.parentNode[y])<=A+1),_&&(h=ha(c),_&&(l.style[r.op.p]=h[r.op.p]-r.op.m-l._offset+si))}return g&&T&&(y=ha(T),g.seek(v),S=ha(T),g._caScrollDist=y[r.p]-S[r.p],e=e/g._caScrollDist*v),g&&g.seek(M),g?e:Math.round(e)},FU=/(webkit|moz|length|cssText|inset)/i,Ob=function(e,t,n,r){if(e.parentNode!==t){var o=e.style,l,c;if(t===tn){e._stOrig=o.cssText,c=jr(e);for(l in c)!+l&&!FU.test(l)&&c[l]&&typeof o[l]=="string"&&l!=="0"&&(o[l]=c[l]);o.top=n,o.left=r}else o.cssText=e._stOrig;tt.core.getCache(e).uncache=1,t.appendChild(e)}},mE=function(e,t,n){var r=t,o=r;return function(l){var c=Math.round(e());return c!==r&&c!==o&&Math.abs(c-r)>3&&Math.abs(c-o)>3&&(l=c,n&&n()),o=r,r=Math.round(l),r}},Hd=function(e,t,n){var r={};r[t.p]="+="+n,tt.set(e,r)},Fb=function(e,t){var n=co(e,t),r="_scroll"+t.p2,o=function l(c,d,h,p,_){var v=l.tween,g=d.onComplete,b={};h=h||n();var M=mE(n,h,function(){v.kill(),l.tween=0});return _=p&&_||0,p=p||c-h,v&&v.kill(),d[r]=c,d.inherit=!1,d.modifiers=b,b[r]=function(){return M(h+p*v.ratio+_*v.ratio*v.ratio)},d.onUpdate=function(){At.cache++,l.tween&&_a()},d.onComplete=function(){l.tween=0,g&&g.call(v)},v=l.tween=tt.to(e,d),v};return e[r]=n,n.wheelHandler=function(){return o.tween&&o.tween.kill()&&(o.tween=0)},_i(e,"wheel",n.wheelHandler),Rt.isTouch&&_i(e,"touchmove",n.wheelHandler),o},Rt=(function(){function s(t,n){iu||s.register(tt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),G0(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Sc){this.update=this.refresh=this.kill=Os;return}n=Pb(Tr(n)||bc(n)||n.nodeType?{trigger:n}:n,zd);var o=n,l=o.onUpdate,c=o.toggleClass,d=o.id,h=o.onToggle,p=o.onRefresh,_=o.scrub,v=o.trigger,g=o.pin,b=o.pinSpacing,M=o.invalidateOnRefresh,y=o.anticipatePin,S=o.onScrubComplete,T=o.onSnapComplete,R=o.once,w=o.snap,P=o.pinReparent,C=o.pinSpacer,E=o.containerAnimation,A=o.fastScrollEnd,z=o.preventOverlaps,U=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Zi:ai,H=!_&&_!==0,B=ir(n.scroller||wt),$=tt.core.getCache(B),k=nl(B),K=("pinType"in n?n.pinType:ro(B,"pinType")||k&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],G=H&&n.toggleActions.split(" "),ne="markers"in n?n.markers:zd.markers,Z=k?0:parseFloat(jr(B)["border"+U.p2+Ru])||0,F=this,pe=n.onRefreshInit&&function(){return n.onRefreshInit(F)},ze=AU(B,k,U),We=RU(B,k),I=0,J=0,fe=0,xe=co(B,U),Se,Ce,it,ke,Qe,Ye,rt,Lt,xt,ae,_t,gn,Ot,pt,fn,yn,q,Ft,vt,nt,Ae,Bt,je,st,O,N,j,ye,ge,we,De,ie,me,Te,V,de,ce,Le,Ee;if(F._startClamp=F._endClamp=!1,F._dir=U,y*=45,F.scroller=B,F.scroll=E?E.time.bind(E):xe,ke=xe(),so&&xe.rec==null&&(xe.rec=ke),F.vars=n,r=r||n.animation,"refreshPriority"in n&&(j1=1,n.refreshPriority===-9999&&(Bc=F)),$.tweenScroll=$.tweenScroll||{top:Fb(B,ai),left:Fb(B,Zi)},F.tweenTo=Se=$.tweenScroll[U.p],F.scrubDuration=function(_e){me=bc(_e)&&_e,me?ie?ie.duration(_e):ie=tt.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:me,paused:!0,onComplete:function(){return S&&S(F)}}):(ie&&ie.progress(1).kill(),ie=0)},r&&(r.vars.lazy=!1,r._initted&&!F.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),F.animation=r.pause(),r.scrollTrigger=F,F.scrubDuration(_),we=0,d||(d=r.vars.id)),w&&((!zo(w)||w.push)&&(w={snapTo:w}),"scrollBehavior"in tn.style&&tt.set(k?[tn,Rr]:B,{scrollBehavior:"auto"}),At.forEach(function(_e){return Fi(_e)&&_e.target===(k?rn.scrollingElement||Rr:B)&&(_e.smooth=!1)}),it=Fi(w.snapTo)?w.snapTo:w.snapTo==="labels"?PU(r):w.snapTo==="labelsDirectional"?LU(r):w.directional!==!1?function(_e,Oe){return Y_(w.snapTo)(_e,Ui()-J<500?0:Oe.direction)}:tt.utils.snap(w.snapTo),Te=w.duration||{min:.1,max:2},Te=zo(Te)?Uc(Te.min,Te.max):Uc(Te,Te),V=tt.delayedCall(w.delay||me/2||.1,function(){var _e=xe(),Oe=Ui()-J<500,he=Se.tween;if((Oe||Math.abs(F.getVelocity())<10)&&!he&&!Hh&&I!==_e){var Ve=(_e-Ye)/pt,St=r&&!H?r.totalProgress():Ve,ct=Oe?0:(St-De)/(Ui()-xc)*1e3||0,Xt=tt.utils.clamp(-Ve,1-Ve,eu(ct/2)*ct/.185),bn=Ve+(w.inertia===!1?0:Xt),dn,$t,Ht=w,An=Ht.onStart,Gt=Ht.onInterrupt,ii=Ht.onComplete;if(dn=it(bn,F),bc(dn)||(dn=bn),$t=Math.max(0,Math.round(Ye+dn*pt)),_e<=rt&&_e>=Ye&&$t!==_e){if(he&&!he._initted&&he.data<=eu($t-_e))return;w.inertia===!1&&(Xt=dn-Ve),Se($t,{duration:Te(eu(Math.max(eu(bn-St),eu(dn-St))*.185/ct/.05||0)),ease:w.ease||"power3",data:eu($t-_e),onInterrupt:function(){return V.restart(!0)&&Gt&&jl(F,Gt)},onComplete:function(){F.update(),I=xe(),r&&!H&&(ie?ie.resetTo("totalProgress",dn,r._tTime/r._tDur):r.progress(dn)),we=De=r&&!H?r.totalProgress():F.progress,T&&T(F),ii&&jl(F,ii)}},_e,Xt*pt,$t-_e-Xt*pt),An&&jl(F,An,Se.tween)}}else F.isActive&&I!==_e&&V.restart(!0)}).pause()),d&&(W0[d]=F),v=F.trigger=ir(v||g!==!0&&g),Ee=v&&v._gsap&&v._gsap.stRevert,Ee&&(Ee=Ee(F)),g=g===!0?v:ir(g),Tr(c)&&(c={targets:v,className:c}),g&&(b===!1||b===Qr||(b=!b&&g.parentNode&&g.parentNode.style&&jr(g.parentNode).display==="flex"?!1:ei),F.pin=g,Ce=tt.core.getCache(g),Ce.spacer?fn=Ce.pinState:(C&&(C=ir(C),C&&!C.nodeType&&(C=C.current||C.nativeElement),Ce.spacerIsNative=!!C,C&&(Ce.spacerState=Bd(C))),Ce.spacer=Ft=C||rn.createElement("div"),Ft.classList.add("pin-spacer"),d&&Ft.classList.add("pin-spacer-"+d),Ce.pinState=fn=Bd(g)),n.force3D!==!1&&tt.set(g,{force3D:!0}),F.spacer=Ft=Ce.spacer,ge=jr(g),st=ge[b+U.os2],nt=tt.getProperty(g),Ae=tt.quickSetter(g,U.a,si),Ag(g,Ft,ge),q=Bd(g)),ne){gn=zo(ne)?Pb(ne,Lb):Lb,ae=kd("scroller-start",d,B,U,gn,0),_t=kd("scroller-end",d,B,U,gn,0,ae),vt=ae["offset"+U.op.d2];var Pe=ir(ro(B,"content")||B);Lt=this.markerStart=kd("start",d,Pe,U,gn,vt,0,E),xt=this.markerEnd=kd("end",d,Pe,U,gn,vt,0,E),E&&(Le=tt.quickSetter([Lt,xt],U.a,si)),!K&&!(Ws.length&&ro(B,"fixedMarkers")===!0)&&(CU(k?tn:B),tt.set([ae,_t],{force3D:!0}),N=tt.quickSetter(ae,U.a,si),ye=tt.quickSetter(_t,U.a,si))}if(E){var Me=E.vars.onUpdate,Ne=E.vars.onUpdateParams;E.eventCallback("onUpdate",function(){F.update(0,0,1),Me&&Me.apply(E,Ne||[])})}if(F.previous=function(){return Tt[Tt.indexOf(F)-1]},F.next=function(){return Tt[Tt.indexOf(F)+1]},F.revert=function(_e,Oe){if(!Oe)return F.kill(!0);var he=_e!==!1||!F.enabled,Ve=Ii;he!==F.isReverted&&(he&&(de=Math.max(xe(),F.scroll.rec||0),fe=F.progress,ce=r&&r.progress()),Lt&&[Lt,xt,ae,_t].forEach(function(St){return St.style.display=he?"none":"block"}),he&&(Ii=F,F.update(he)),g&&(!P||!F.isActive)&&(he?IU(g,Ft,fn):Ag(g,Ft,jr(g),O)),he||F.update(he),Ii=Ve,F.isReverted=he)},F.refresh=function(_e,Oe,he,Ve){if(!((Ii||!F.enabled)&&!Oe)){if(g&&_e&&rs){_i(s,"scrollEnd",cE);return}!$i&&pe&&pe(F),Ii=F,Se.tween&&!he&&(Se.tween.kill(),Se.tween=0),ie&&ie.pause(),M&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(ee){return ee.vars.immediateRender&&ee.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),F.isReverted||F.revert(!0,!0),F._subPinOffset=!1;var St=ze(),ct=We(),Xt=E?E.duration():Gs(B,U),bn=pt<=.01||!pt,dn=0,$t=Ve||0,Ht=zo(he)?he.end:n.end,An=n.endTrigger||v,Gt=zo(he)?he.start:n.start||(n.start===0||!v?0:g?"0 0":"0 100%"),ii=F.pinnedContainer=n.pinnedContainer&&ir(n.pinnedContainer,F),ui=v&&Math.max(0,Tt.indexOf(F))||0,_n=ui,Mn,an,kn,kr,Rn,on,ci,ba,ho,ss,D,Y,se;for(ne&&zo(he)&&(Y=tt.getProperty(ae,U.p),se=tt.getProperty(_t,U.p));_n-- >0;)on=Tt[_n],on.end||on.refresh(0,1)||(Ii=F),ci=on.pin,ci&&(ci===v||ci===g||ci===ii)&&!on.isReverted&&(ss||(ss=[]),ss.unshift(on),on.revert(!0,!0)),on!==Tt[_n]&&(ui--,_n--);for(Fi(Gt)&&(Gt=Gt(F)),Gt=wb(Gt,"start",F),Ye=Ub(Gt,v,St,U,xe(),Lt,ae,F,ct,Z,K,Xt,E,F._startClamp&&"_startClamp")||(g?-.001:0),Fi(Ht)&&(Ht=Ht(F)),Tr(Ht)&&!Ht.indexOf("+=")&&(~Ht.indexOf(" ")?Ht=(Tr(Gt)?Gt.split(" ")[0]:"")+Ht:(dn=nh(Ht.substr(2),St),Ht=Tr(Gt)?Gt:(E?tt.utils.mapRange(0,E.duration(),E.scrollTrigger.start,E.scrollTrigger.end,Ye):Ye)+dn,An=v)),Ht=wb(Ht,"end",F),rt=Math.max(Ye,Ub(Ht||(An?"100% 0":Xt),An,St,U,xe()+dn,xt,_t,F,ct,Z,K,Xt,E,F._endClamp&&"_endClamp"))||-.001,dn=0,_n=ui;_n--;)on=Tt[_n]||{},ci=on.pin,ci&&on.start-on._pinPush<=Ye&&!E&&on.end>0&&(Mn=on.end-(F._startClamp?Math.max(0,on.start):on.start),(ci===v&&on.start-on._pinPush<Ye||ci===ii)&&isNaN(Gt)&&(dn+=Mn*(1-on.progress)),ci===g&&($t+=Mn));if(Ye+=dn,rt+=dn,F._startClamp&&(F._startClamp+=dn),F._endClamp&&!$i&&(F._endClamp=rt||-.001,rt=Math.min(rt,Gs(B,U))),pt=rt-Ye||(Ye-=.01)&&.001,bn&&(fe=tt.utils.clamp(0,1,tt.utils.normalize(Ye,rt,de))),F._pinPush=$t,Lt&&dn&&(Mn={},Mn[U.a]="+="+dn,ii&&(Mn[U.p]="-="+xe()),tt.set([Lt,xt],Mn)),g&&!(V0&&F.end>=Gs(B,U)))Mn=jr(g),kr=U===ai,kn=xe(),Bt=parseFloat(nt(U.a))+$t,!Xt&&rt>1&&(D=(k?rn.scrollingElement||Rr:B).style,D={style:D,value:D["overflow"+U.a.toUpperCase()]},k&&jr(tn)["overflow"+U.a.toUpperCase()]!=="scroll"&&(D.style["overflow"+U.a.toUpperCase()]="scroll")),Ag(g,Ft,Mn),q=Bd(g),an=ha(g,!0),ba=K&&co(B,kr?Zi:ai)(),b?(O=[b+U.os2,pt+$t+si],O.t=Ft,_n=b===ei?Lh(g,U)+pt+$t:0,_n&&(O.push(U.d,_n+si),Ft.style.flexBasis!=="auto"&&(Ft.style.flexBasis=_n+si)),xu(O),ii&&Tt.forEach(function(ee){ee.pin===ii&&ee.vars.pinSpacing!==!1&&(ee._subPinOffset=!0)}),K&&xe(de)):(_n=Lh(g,U),_n&&Ft.style.flexBasis!=="auto"&&(Ft.style.flexBasis=_n+si)),K&&(Rn={top:an.top+(kr?kn-Ye:ba)+si,left:an.left+(kr?ba:kn-Ye)+si,boxSizing:"border-box",position:"fixed"},Rn[$o]=Rn["max"+Ru]=Math.ceil(an.width)+si,Rn[Ko]=Rn["max"+X_]=Math.ceil(an.height)+si,Rn[Qr]=Rn[Qr+zc]=Rn[Qr+Oc]=Rn[Qr+kc]=Rn[Qr+Fc]="0",Rn[ei]=Mn[ei],Rn[ei+zc]=Mn[ei+zc],Rn[ei+Oc]=Mn[ei+Oc],Rn[ei+kc]=Mn[ei+kc],Rn[ei+Fc]=Mn[ei+Fc],yn=OU(fn,Rn,P),$i&&xe(0)),r?(ho=r._initted,Mg(1),r.render(r.duration(),!0,!0),je=nt(U.a)-Bt+pt+$t,j=Math.abs(pt-je)>1,K&&j&&yn.splice(yn.length-2,2),r.render(0,!0,!0),ho||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),Mg(0)):je=pt,D&&(D.value?D.style["overflow"+U.a.toUpperCase()]=D.value:D.style.removeProperty("overflow-"+U.a));else if(v&&xe()&&!E)for(an=v.parentNode;an&&an!==tn;)an._pinOffset&&(Ye-=an._pinOffset,rt-=an._pinOffset),an=an.parentNode;ss&&ss.forEach(function(ee){return ee.revert(!1,!0)}),F.start=Ye,F.end=rt,ke=Qe=$i?de:xe(),!E&&!$i&&!so&&(ke<de&&xe(de),F.scroll.rec=0),F.revert(!1,!0),J=Ui(),V&&(I=-1,V.restart(!0)),Ii=0,r&&H&&(r._initted||ce)&&r.progress()!==ce&&r.progress(ce||0,!0).render(r.time(),!0,!0),(bn||fe!==F.progress||E||M||r&&!r._initted)&&(r&&!H&&(r._initted||fe||r.vars.immediateRender!==!1)&&r.totalProgress(E&&Ye<-.001&&!fe?tt.utils.normalize(Ye,rt,0):fe,!0),F.progress=bn||(ke-Ye)/pt===fe?0:fe),g&&b&&(Ft._pinOffset=Math.round(F.progress*je)),ie&&ie.invalidate(),isNaN(Y)||(Y-=tt.getProperty(ae,U.p),se-=tt.getProperty(_t,U.p),Hd(ae,U,Y),Hd(Lt,U,Y-(Ve||0)),Hd(_t,U,se),Hd(xt,U,se-(Ve||0))),bn&&!$i&&F.update(),p&&!$i&&!Ot&&(Ot=!0,p(F),Ot=!1)}},F.getVelocity=function(){return(xe()-Qe)/(Ui()-xc)*1e3||0},F.endAnimation=function(){hc(F.callbackAnimation),r&&(ie?ie.progress(1):r.paused()?H||hc(r,F.direction<0,1):hc(r,r.reversed()))},F.labelToScroll=function(_e){return r&&r.labels&&(Ye||F.refresh()||Ye)+r.labels[_e]/r.duration()*pt||0},F.getTrailing=function(_e){var Oe=Tt.indexOf(F),he=F.direction>0?Tt.slice(0,Oe).reverse():Tt.slice(Oe+1);return(Tr(_e)?he.filter(function(Ve){return Ve.vars.preventOverlaps===_e}):he).filter(function(Ve){return F.direction>0?Ve.end<=Ye:Ve.start>=rt})},F.update=function(_e,Oe,he){if(!(E&&!he&&!_e)){var Ve=$i===!0?de:F.scroll(),St=_e?0:(Ve-Ye)/pt,ct=St<0?0:St>1?1:St||0,Xt=F.progress,bn,dn,$t,Ht,An,Gt,ii,ui;if(Oe&&(Qe=ke,ke=E?xe():Ve,w&&(De=we,we=r&&!H?r.totalProgress():ct)),y&&g&&!Ii&&!Id&&rs&&(!ct&&Ye<Ve+(Ve-Qe)/(Ui()-xc)*y?ct=1e-4:ct===1&&rt>Ve+(Ve-Qe)/(Ui()-xc)*y&&(ct=.9999)),ct!==Xt&&F.enabled){if(bn=F.isActive=!!ct&&ct<1,dn=!!Xt&&Xt<1,Gt=bn!==dn,An=Gt||!!ct!=!!Xt,F.direction=ct>Xt?1:-1,F.progress=ct,An&&!Ii&&($t=ct&&!Xt?0:ct===1?1:Xt===1?2:3,H&&(Ht=!Gt&&G[$t+1]!=="none"&&G[$t+1]||G[$t],ui=r&&(Ht==="complete"||Ht==="reset"||Ht in r))),z&&(Gt||ui)&&(ui||_||!r)&&(Fi(z)?z(F):F.getTrailing(z).forEach(function(kn){return kn.endAnimation()})),H||(ie&&!Ii&&!Id?(ie._dp._time-ie._start!==ie._time&&ie.render(ie._dp._time-ie._start),ie.resetTo?ie.resetTo("totalProgress",ct,r._tTime/r._tDur):(ie.vars.totalProgress=ct,ie.invalidate().restart())):r&&r.totalProgress(ct,!!(Ii&&(J||_e)))),g){if(_e&&b&&(Ft.style[b+U.os2]=st),!K)Ae(yc(Bt+je*ct));else if(An){if(ii=!_e&&ct>Xt&&rt+1>Ve&&Ve+1>=Gs(B,U),P)if(!_e&&(bn||ii)){var _n=ha(g,!0),Mn=Ve-Ye;Ob(g,tn,_n.top+(U===ai?Mn:0)+si,_n.left+(U===ai?0:Mn)+si)}else Ob(g,Ft);xu(bn||ii?yn:q),j&&ct<1&&bn||Ae(Bt+(ct===1&&!ii?je:0))}}w&&!Se.tween&&!Ii&&!Id&&V.restart(!0),c&&(Gt||R&&ct&&(ct<1||!Eg))&&sf(c.targets).forEach(function(kn){return kn.classList[bn||R?"add":"remove"](c.className)}),l&&!H&&!_e&&l(F),An&&!Ii?(H&&(ui&&(Ht==="complete"?r.pause().totalProgress(1):Ht==="reset"?r.restart(!0).pause():Ht==="restart"?r.restart(!0):r[Ht]()),l&&l(F)),(Gt||!Eg)&&(h&&Gt&&jl(F,h),W[$t]&&jl(F,W[$t]),R&&(ct===1?F.kill(!1,1):W[$t]=0),Gt||($t=ct===1?1:3,W[$t]&&jl(F,W[$t]))),A&&!bn&&Math.abs(F.getVelocity())>(bc(A)?A:2500)&&(hc(F.callbackAnimation),ie?ie.progress(1):hc(r,Ht==="reverse"?1:!ct,1))):H&&l&&!Ii&&l(F)}if(ye){var an=E?Ve/E.duration()*(E._caScrollDist||0):Ve;N(an+(ae._isFlipped?1:0)),ye(an)}Le&&Le(-Ve/E.duration()*(E._caScrollDist||0))}},F.enable=function(_e,Oe){F.enabled||(F.enabled=!0,_i(B,"resize",Mc),k||_i(B,"scroll",tu),pe&&_i(s,"refreshInit",pe),_e!==!1&&(F.progress=fe=0,ke=Qe=I=xe()),Oe!==!1&&F.refresh())},F.getTween=function(_e){return _e&&Se?Se.tween:ie},F.setPositions=function(_e,Oe,he,Ve){if(E){var St=E.scrollTrigger,ct=E.duration(),Xt=St.end-St.start;_e=St.start+Xt*_e/ct,Oe=St.start+Xt*Oe/ct}F.refresh(!1,!1,{start:Ab(_e,he&&!!F._startClamp),end:Ab(Oe,he&&!!F._endClamp)},Ve),F.update()},F.adjustPinSpacing=function(_e){if(O&&_e){var Oe=O.indexOf(U.d)+1;O[Oe]=parseFloat(O[Oe])+_e+si,O[1]=parseFloat(O[1])+_e+si,xu(O)}},F.disable=function(_e,Oe){if(_e!==!1&&F.revert(!0,!0),F.enabled&&(F.enabled=F.isActive=!1,Oe||ie&&ie.pause(),de=0,Ce&&(Ce.uncache=1),pe&&gi(s,"refreshInit",pe),V&&(V.pause(),Se.tween&&Se.tween.kill()&&(Se.tween=0)),!k)){for(var he=Tt.length;he--;)if(Tt[he].scroller===B&&Tt[he]!==F)return;gi(B,"resize",Mc),k||gi(B,"scroll",tu)}},F.kill=function(_e,Oe){F.disable(_e,Oe),ie&&!Oe&&ie.kill(),d&&delete W0[d];var he=Tt.indexOf(F);he>=0&&Tt.splice(he,1),he===qi&&rh>0&&qi--,he=0,Tt.forEach(function(Ve){return Ve.scroller===F.scroller&&(he=1)}),he||$i||so||(F.scroll.rec=0),r&&(r.scrollTrigger=null,_e&&r.revert({kill:!1}),Oe||r.kill()),Lt&&[Lt,xt,ae,_t].forEach(function(Ve){return Ve.parentNode&&Ve.parentNode.removeChild(Ve)}),Bc===F&&(Bc=0),g&&(Ce&&(Ce.uncache=1),he=0,Tt.forEach(function(Ve){return Ve.pin===g&&he++}),he||(Ce.spacer=0)),n.onKill&&n.onKill(F)},Tt.push(F),F.enable(!1,!1),Ee&&Ee(F),r&&r.add&&!pt){var ve=F.update;F.update=function(){F.update=ve,At.cache++,Ye||rt||F.refresh()},tt.delayedCall(.01,F.update),pt=.01,Ye=rt=0}else F.refresh();g&&DU()},s.register=function(n){return iu||(tt=n||rE(),iE()&&window.document&&s.enable(),iu=Sc),iu},s.defaults=function(n){if(n)for(var r in n)zd[r]=n[r];return zd},s.disable=function(n,r){Sc=0,Tt.forEach(function(l){return l[r?"kill":"disable"](n)}),gi(wt,"wheel",tu),gi(rn,"scroll",tu),clearInterval(Dd),gi(rn,"touchcancel",Os),gi(tn,"touchstart",Os),Od(gi,rn,"pointerdown,touchstart,mousedown",Rb),Od(gi,rn,"pointerup,touchend,mouseup",Cb),Ph.kill(),Ud(gi);for(var o=0;o<At.length;o+=3)Fd(gi,At[o],At[o+1]),Fd(gi,At[o],At[o+2])},s.enable=function(){if(wt=window,rn=document,Rr=rn.documentElement,tn=rn.body,tt){if(sf=tt.utils.toArray,Uc=tt.utils.clamp,G0=tt.core.context||Os,Mg=tt.core.suppressOverwrites||Os,H_=wt.history.scrollRestoration||"auto",X0=wt.pageYOffset||0,tt.core.globals("ScrollTrigger",s),tn){Sc=1,vu=document.createElement("div"),vu.style.height="100vh",vu.style.position="absolute",pE(),wU(),qn.register(tt),s.isTouch=qn.isTouch,Wa=qn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),H0=qn.isTouch===1,_i(wt,"wheel",tu),B_=[wt,rn,Rr,tn],tt.matchMedia?(s.matchMedia=function(p){var _=tt.matchMedia(),v;for(v in p)_.add(v,p[v]);return _},tt.addEventListener("matchMediaInit",function(){dE(),q_()}),tt.addEventListener("matchMediaRevert",function(){return fE()}),tt.addEventListener("matchMedia",function(){Vo(0,1),rl("matchMedia")}),tt.matchMedia().add("(orientation: portrait)",function(){return wg(),wg})):console.warn("Requires GSAP 3.11.0 or later"),wg(),_i(rn,"scroll",tu);var n=tn.hasAttribute("style"),r=tn.style,o=r.borderTopStyle,l=tt.core.Animation.prototype,c,d;for(l.revert||Object.defineProperty(l,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",c=ha(tn),ai.m=Math.round(c.top+ai.sc())||0,Zi.m=Math.round(c.left+Zi.sc())||0,o?r.borderTopStyle=o:r.removeProperty("border-top-style"),n||(tn.setAttribute("style",""),tn.removeAttribute("style")),Dd=setInterval(Nb,250),tt.delayedCall(.5,function(){return Id=0}),_i(rn,"touchcancel",Os),_i(tn,"touchstart",Os),Od(_i,rn,"pointerdown,touchstart,mousedown",Rb),Od(_i,rn,"pointerup,touchend,mouseup",Cb),B0=tt.utils.checkPrefix("transform"),sh.push(B0),iu=Ui(),Ph=tt.delayedCall(.2,Vo).pause(),ru=[rn,"visibilitychange",function(){var p=wt.innerWidth,_=wt.innerHeight;rn.hidden?(Eb=p,Tb=_):(Eb!==p||Tb!==_)&&Mc()},rn,"DOMContentLoaded",Vo,wt,"load",Vo,wt,"resize",Mc],Ud(_i),Tt.forEach(function(p){return p.enable(0,1)}),d=0;d<At.length;d+=3)Fd(gi,At[d],At[d+1]),Fd(gi,At[d],At[d+2])}else if(rn){var h=function p(){s.enable(),rn.removeEventListener("DOMContentLoaded",p)};rn.addEventListener("DOMContentLoaded",h)}}},s.config=function(n){"limitCallbacks"in n&&(Eg=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(Dd)||(Dd=r)&&setInterval(Nb,r),"ignoreMobileResize"in n&&(H0=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Ud(gi)||Ud(_i,n.autoRefreshEvents||"none"),eE=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,r){var o=ir(n),l=At.indexOf(o),c=nl(o);~l&&At.splice(l,c?6:2),r&&(c?Ws.unshift(wt,r,tn,r,Rr,r):Ws.unshift(o,r))},s.clearMatchMedia=function(n){Tt.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},s.isInViewport=function(n,r,o){var l=(Tr(n)?ir(n):n).getBoundingClientRect(),c=l[o?$o:Ko]*r||0;return o?l.right-c>0&&l.left+c<wt.innerWidth:l.bottom-c>0&&l.top+c<wt.innerHeight},s.positionInViewport=function(n,r,o){Tr(n)&&(n=ir(n));var l=n.getBoundingClientRect(),c=l[o?$o:Ko],d=r==null?c/2:r in Nh?Nh[r]*c:~r.indexOf("%")?parseFloat(r)*c/100:parseFloat(r)||0;return o?(l.left+d)/wt.innerWidth:(l.top+d)/wt.innerHeight},s.killAll=function(n){if(Tt.slice(0).forEach(function(o){return o.vars.id!=="ScrollSmoother"&&o.kill()}),n!==!0){var r=il.killAll||[];il={},r.forEach(function(o){return o()})}},s})();Rt.version="3.15.1";Rt.saveStyles=function(s){return s?sf(s).forEach(function(e){if(e&&e.style){var t=Er.indexOf(e);t>=0&&Er.splice(t,5),Er.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),tt.core.getCache(e),G0())}}):Er};Rt.revert=function(s,e){return q_(!s,e)};Rt.create=function(s,e){return new Rt(s,e)};Rt.refresh=function(s){return s?Mc(!0):(iu||Rt.register())&&Vo(!0)};Rt.update=function(s){return++At.cache&&_a(s===!0?2:0)};Rt.clearScrollMemory=hE;Rt.maxScroll=function(s,e){return Gs(s,e?Zi:ai)};Rt.getScrollFunc=function(s,e){return co(ir(s),e?Zi:ai)};Rt.getById=function(s){return W0[s]};Rt.getAll=function(){return Tt.filter(function(s){return s.vars.id!=="ScrollSmoother"})};Rt.isScrolling=function(){return!!rs};Rt.snapDirectional=Y_;Rt.addEventListener=function(s,e){var t=il[s]||(il[s]=[]);~t.indexOf(e)||t.push(e)};Rt.removeEventListener=function(s,e){var t=il[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Rt.batch=function(s,e){var t=[],n={},r=e.interval||.016,o=e.batchMax||1e9,l=function(h,p){var _=[],v=[],g=tt.delayedCall(r,function(){p(_,v),_=[],v=[]}).pause();return function(b){_.length||g.restart(!0),_.push(b.trigger),v.push(b),o<=_.length&&g.progress(1)}},c;for(c in e)n[c]=c.substr(0,2)==="on"&&Fi(e[c])&&c!=="onRefreshInit"?l(c,e[c]):e[c];return Fi(o)&&(o=o(),_i(Rt,"refresh",function(){return o=e.batchMax()})),sf(s).forEach(function(d){var h={};for(c in n)h[c]=n[c];h.trigger=d,t.push(Rt.create(h))}),t};var zb=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Rg=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(qn.isTouch?" pinch-zoom":""):"none",e===Rr&&s(tn,t)},Gd={auto:1,scroll:1},zU=function(e){var t=e.event,n=e.target,r=e.axis,o=(t.changedTouches?t.changedTouches[0]:t).target,l=o._gsap||tt.core.getCache(o),c=Ui(),d;if(!l._isScrollT||c-l._isScrollT>2e3){for(;o&&o!==tn&&(o.scrollHeight<=o.clientHeight&&o.scrollWidth<=o.clientWidth||!(Gd[(d=jr(o)).overflowY]||Gd[d.overflowX]));)o=o.parentNode;l._isScroll=o&&o!==n&&!nl(o)&&(Gd[(d=jr(o)).overflowY]||Gd[d.overflowX]),l._isScrollT=c}(l._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},gE=function(e,t,n,r){return qn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&zU,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&_i(rn,qn.eventTypes[0],Bb,!1,!0)},onDisable:function(){return gi(rn,qn.eventTypes[0],Bb,!0)}})},kU=/(input|label|select|textarea)/i,kb,Bb=function(e){var t=kU.test(e.target.tagName);(t||kb)&&(e._gsapAllow=!0,kb=t)},BU=function(e){zo(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,o=t.allowNestedScroll,l=t.onRelease,c,d,h=ir(e.target)||Rr,p=tt.core.globals().ScrollSmoother,_=p&&p.get(),v=Wa&&(e.content&&ir(e.content)||_&&e.content!==!1&&!_.smooth()&&_.content()),g=co(h,ai),b=co(h,Zi),M=1,y=(qn.isTouch&&wt.visualViewport?wt.visualViewport.scale*wt.visualViewport.width:wt.outerWidth)/wt.innerWidth,S=0,T=Fi(r)?function(){return r(c)}:function(){return r||2.8},R,w,P=gE(h,e.type,!0,o),C=function(){return w=!1},E=Os,A=Os,z=function(){d=Gs(h,ai),A=Uc(Wa?1:0,d),n&&(E=Uc(0,Gs(h,Zi))),R=Zo},U=function(){v._gsap.y=yc(parseFloat(v._gsap.y)+g.offset)+"px",v.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(v._gsap.y)+", 0, 1)",g.offset=g.cacheID=0},H=function(){if(w){requestAnimationFrame(C);var ne=yc(c.deltaY/2),Z=A(g.v-ne);if(v&&Z!==g.v+g.offset){g.offset=Z-g.v;var F=yc((parseFloat(v&&v._gsap.y)||0)-g.offset);v.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+F+", 0, 1)",v._gsap.y=F+"px",g.cacheID=At.cache,_a()}return!0}g.offset&&U(),w=!0},B,$,k,K,W=function(){z(),B.isActive()&&B.vars.scrollY>d&&(g()>d?B.progress(1)&&g(d):B.resetTo("scrollY",d))};return v&&tt.set(v,{y:"+=0"}),e.ignoreCheck=function(G){return Wa&&G.type==="touchmove"&&H()||M>1.05&&G.type!=="touchstart"||c.isGesturing||G.touches&&G.touches.length>1},e.onPress=function(){w=!1;var G=M;M=yc((wt.visualViewport&&wt.visualViewport.scale||1)/y),B.pause(),G!==M&&Rg(h,M>1.01?!0:n?!1:"x"),$=b(),k=g(),z(),R=Zo},e.onRelease=e.onGestureStart=function(G,ne){if(g.offset&&U(),!ne)K.restart(!0);else{At.cache++;var Z=T(),F,pe;n&&(F=b(),pe=F+Z*.05*-G.velocityX/.227,Z*=zb(b,F,pe,Gs(h,Zi)),B.vars.scrollX=E(pe)),F=g(),pe=F+Z*.05*-G.velocityY/.227,Z*=zb(g,F,pe,Gs(h,ai)),B.vars.scrollY=A(pe),B.invalidate().duration(Z).play(.01),(Wa&&B.vars.scrollY>=d||F>=d-1)&&tt.to({},{onUpdate:W,duration:Z})}l&&l(G)},e.onWheel=function(){B._ts&&B.pause(),Ui()-S>1e3&&(R=0,S=Ui())},e.onChange=function(G,ne,Z,F,pe){if(Zo!==R&&z(),ne&&n&&b(E(F[2]===ne?$+(G.startX-G.x):b()+ne-F[1])),Z){g.offset&&U();var ze=pe[2]===Z,We=ze?k+G.startY-G.y:g()+Z-pe[1],I=A(We);ze&&We!==I&&(k+=I-We),g(I)}(Z||ne)&&_a()},e.onEnable=function(){Rg(h,n?!1:"x"),Rt.addEventListener("refresh",W),_i(wt,"resize",W),g.smooth&&(g.target.style.scrollBehavior="auto",g.smooth=b.smooth=!1),P.enable()},e.onDisable=function(){Rg(h,!0),gi(wt,"resize",W),Rt.removeEventListener("refresh",W),P.kill()},e.lockAxis=e.lockAxis!==!1,c=new qn(e),c.iOS=Wa,Wa&&!g()&&g(1),Wa&&tt.ticker.add(Os),K=c._dc,B=tt.to(c,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:mE(g,g(),function(){return B.pause()})},onUpdate:_a,onComplete:K.vars.onComplete}),c};Rt.sort=function(s){if(Fi(s))return Tt.sort(s);var e=wt.pageYOffset||0;return Rt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+wt.innerHeight}),Tt.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Rt.observe=function(s){return new qn(s)};Rt.normalizeScroll=function(s){if(typeof s>"u")return Yi;if(s===!0&&Yi)return Yi.enable();if(s===!1){Yi&&Yi.kill(),Yi=s;return}var e=s instanceof qn?s:BU(s);return Yi&&Yi.target===e.target&&Yi.kill(),nl(e.target)&&(Yi=e),e};Rt.core={_getVelocityProp:k0,_inputObserver:gE,_scrollers:At,_proxies:Ws,bridge:{ss:function(){rs||rl("scrollStart"),rs=Ui()},ref:function(){return Ii}}};rE()&&tt.registerPlugin(Rt);var Hb="1.3.32";function _E(s,e,t){return Math.max(s,Math.min(e,t))}function HU(s,e,t){return(1-t)*s+t*e}function GU(s,e,t,n){return HU(s,e,1-Math.exp(-t*n))}function Gb(s,e){return(s%e+e)%e}const VU=.05;var WU=class{constructor(){qe(this,"isRunning",!1);qe(this,"value",0);qe(this,"from",0);qe(this,"to",0);qe(this,"currentTime",0);qe(this,"lerp");qe(this,"duration");qe(this,"easing");qe(this,"onUpdate")}advance(s){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=s;const n=_E(0,this.currentTime/this.duration,1);e=n>=1;const r=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=GU(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<VU&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(s,e,{lerp:t,duration:n,easing:r,onStart:o,onUpdate:l}){this.from=this.value=s,this.to=e,this.lerp=t,this.duration=n,this.easing=r,this.currentTime=0,this.isRunning=!0,o==null||o(),this.onUpdate=l}};function XU(s,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,s.apply(this,n)},e)}}var YU=class{constructor(s,e,{autoResize:t=!0,debounce:n=250}={}){qe(this,"wrapper");qe(this,"content");qe(this,"width",0);qe(this,"height",0);qe(this,"scrollHeight",0);qe(this,"scrollWidth",0);qe(this,"debouncedResize");qe(this,"wrapperResizeObserver");qe(this,"contentResizeObserver");qe(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});qe(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});qe(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=e,t&&(this.debouncedResize=XU(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var s,e;(s=this.wrapperResizeObserver)==null||s.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},vE=class{constructor(){qe(this,"events",{})}emit(s,...e){var n;const t=this.events[s]||[];for(let r=0,o=t.length;r<o;r++)(n=t[r])==null||n.call(t,...e)}on(s,e){return this.events[s]?this.events[s].push(e):this.events[s]=[e],()=>{var t;this.events[s]=(t=this.events[s])==null?void 0:t.filter(n=>e!==n)}}off(s,e){var t;this.events[s]=(t=this.events[s])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const Vb=40,qU=.875,$U=new Set(["button","checkbox","image","reset","submit"]);function KU(s,e){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&$U.has(s.type)?e===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function ZU({key:s,shiftKey:e},t,n,r){if(e&&s!==" ")return;const o=t*qU;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:Vb};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:Vb,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-o};if(s==="PageDown")return{deltaX:0,deltaY:o};if(s===" ")return{deltaX:0,deltaY:e?-o:o};if(s==="Home")return{deltaX:0,deltaY:-n};if(s==="End")return{deltaX:0,deltaY:r-n}}const JU=100/6,Va={passive:!1};function Wb(s,e){return s===1?JU:s===2?e:1}var QU=class{constructor(s,e={wheelMultiplier:1,touchMultiplier:1}){qe(this,"element");qe(this,"options");qe(this,"touchStart",{x:0,y:0});qe(this,"lastDelta",{x:0,y:0});qe(this,"window",{width:0,height:0});qe(this,"emitter",new vE);qe(this,"onTouchStart",s=>{const{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});qe(this,"onTouchMove",s=>{const{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s,n=-(e-this.touchStart.x)*this.options.touchMultiplier,r=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:r},this.emitter.emit("scroll",{deltaX:n,deltaY:r,event:s})});qe(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});qe(this,"onWheel",s=>{const{deltaMode:e}=s;let{deltaX:t,deltaY:n}=s;const r=Wb(e,this.window.width),o=Wb(e,this.window.height);t*=r,n*=o,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:s})});qe(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Va),this.element.addEventListener("touchstart",this.onTouchStart,Va),this.element.addEventListener("touchmove",this.onTouchMove,Va),this.element.addEventListener("touchend",this.onTouchEnd,Va)}on(s,e){return this.emitter.on(s,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Va),this.element.removeEventListener("touchstart",this.onTouchStart,Va),this.element.removeEventListener("touchmove",this.onTouchMove,Va),this.element.removeEventListener("touchend",this.onTouchEnd,Va)}};const Xb=s=>Math.min(1,1.001-2**(-10*s)),pc=new WeakMap;var jU=class xE{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:o=!1,syncTouchLerp:l=.075,touchInertiaExponent:c=1.7,duration:d,easing:h,lerp:p=.1,infinite:_=!1,orientation:v="vertical",gestureOrientation:g=v==="horizontal"?"both":"vertical",touchMultiplier:b=1,wheelMultiplier:M=1,autoResize:y=!0,prevent:S,virtualScroll:T,overscroll:R=!0,autoRaf:w=!1,anchors:P=!1,autoToggle:C=!1,allowNestedScroll:E=!1,__experimental__naiveDimensions:A=!1,naiveDimensions:z=A,stopInertiaOnNavigate:U=!1,respectReducedMotion:H=!0,smoothKeyboard:B=!1}={}){qe(this,"_isScrolling",!1);qe(this,"_isStopped",!1);qe(this,"_isLocked",!1);qe(this,"_isManuallyLocked",!1);qe(this,"_preventNextNativeScrollEvent",!1);qe(this,"_resetVelocityTimeout",null);qe(this,"_rafId",null);qe(this,"_isDraggingSelection",!1);qe(this,"_pressedNode",null);qe(this,"nestedInstances",new Set);qe(this,"_nestedSweepFrame",0);qe(this,"_adopter",null);qe(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));qe(this,"isTouching");qe(this,"isIos");qe(this,"time",0);qe(this,"userData",{});qe(this,"lastVelocity",0);qe(this,"velocity",0);qe(this,"direction",0);qe(this,"options");qe(this,"targetScroll");qe(this,"animatedScroll");qe(this,"animate",new WU);qe(this,"emitter",new vE);qe(this,"dimensions");qe(this,"virtualScroll");qe(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});qe(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});qe(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});qe(this,"onClick",e=>{const t=e.composedPath().flatMap(r=>{if(!(r instanceof HTMLAnchorElement&&r.href))return[];try{return[new URL(r.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){const r=t.find(o=>n.host===o.host&&n.pathname===o.pathname&&o.hash);if(r){const o=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:l}=r,c=document.getElementById(l.slice(1))?l:l.replace(/(?:%[\da-f]{2})+/gi,d=>{try{return decodeURIComponent(d)}catch{return d}});this.scrollTo(c,o);return}}if(this.options.stopInertiaOnNavigate&&t.some(r=>n.host===r.host&&n.pathname!==r.pathname)){this.internalReset();return}});qe(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});qe(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});qe(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});qe(this,"onKeyDown",e=>{var o;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(KU(t[0],e.key))return;const n=(o=this._pressedNode)==null?void 0:o.deref();if(t[0]===document.body&&(n!=null&&n.isConnected)){t=[];for(let l=n;l;l=l.parentNode??l.host??null)t.push(l)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;const r=ZU(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Gb(this.targetScroll,this.limit):this.targetScroll,this.limit);r&&this.onVirtualScroll({...r,event:e},t)});qe(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:n,deltaY:r,event:o}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:r,event:o}),o.ctrlKey||o.lenisStopPropagation)return;const l=o.type.includes("touch"),c=o.type.includes("wheel"),d=o.type==="keydown";if(l&&this.isIos&&(o.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(o)),this._isDraggingSelection)){o.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=o.type==="touchstart"||o.type==="touchmove";const h=n===0&&r===0;if(this.options.syncTouch&&l&&o.type==="touchstart"&&h&&!this.isStopped&&!this.isLocked){this.internalReset();return}const p=this.options.gestureOrientation==="vertical"&&r===0||this.options.gestureOrientation==="horizontal"&&n===0,_=this.options.allowNestedScroll==="smooth";if(h||p&&!_)return;const v=Math.abs(n)>=Math.abs(r)?"horizontal":"vertical";if(this._adopter&&v!==(this.isHorizontal?"horizontal":"vertical"))return;const g=t.slice(0,t.indexOf(this.rootElement)),b=this.options.prevent,M=C=>{var E,A,z,U,H,B;return typeof b=="function"&&(b==null?void 0:b(C))||((E=C.hasAttribute)==null?void 0:E.call(C,"data-lenis-prevent"))||v==="vertical"&&((A=C.hasAttribute)==null?void 0:A.call(C,"data-lenis-prevent-vertical"))||v==="horizontal"&&((z=C.hasAttribute)==null?void 0:z.call(C,"data-lenis-prevent-horizontal"))||l&&((U=C.hasAttribute)==null?void 0:U.call(C,"data-lenis-prevent-touch"))||c&&((H=C.hasAttribute)==null?void 0:H.call(C,"data-lenis-prevent-wheel"))||d&&((B=C.hasAttribute)==null?void 0:B.call(C,"data-lenis-prevent-keyboard"))},y=g.find(C=>C instanceof HTMLElement&&(M(C)||(this.options.allowNestedScroll||d)&&this.hasNestedScroll(C,{deltaX:n,deltaY:r})));if(y){_&&(c&&this.options.smoothWheel||l&&this.options.syncTouch)&&!g.slice(g.indexOf(y)).some(C=>C instanceof HTMLElement&&M(C))&&this.isNestedAdoptable(y)&&this.adoptNestedScroller(y,e);return}if(p)return;const S=this.options.syncTouch&&l||this.options.smoothWheel&&c||d,T=!S&&o.type==="touchmove"&&!o.cancelable;if(this.isStopped||this.isLocked&&!T){o.cancelable&&o.preventDefault();return}if(!S){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),o.lenisStopPropagation=!0;return}let R=r;this.options.gestureOrientation==="both"?R=Math.abs(r)>Math.abs(n)?r:n:this.options.gestureOrientation==="horizontal"&&(R=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?R:r)>0||this.animatedScroll===this.limit&&(this._adopter?R:r)<0))&&(o.lenisStopPropagation=!0),o.cancelable&&o.preventDefault();const w=l&&this.options.syncTouch,P=l&&o.type==="touchend";P&&(R=Math.sign(R)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+R,{programmatic:!1,...w?{lerp:P?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});qe(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});qe(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Hb,window.lenis||(window.lenis={}),window.lenis.version=Hb,v==="horizontal"&&(window.lenis.horizontal=!0),o===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof d=="number"&&typeof h!="function"?h=Xb:typeof h=="function"&&typeof d!="number"&&(d=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:o,syncTouchLerp:l,touchInertiaExponent:c,duration:d,easing:h,lerp:p,infinite:_,gestureOrientation:g,orientation:v,touchMultiplier:b,wheelMultiplier:M,autoResize:y,prevent:S,virtualScroll:T,overscroll:R,autoRaf:w,anchors:P,autoToggle:C,allowNestedScroll:E,naiveDimensions:z,stopInertiaOnNavigate:U,respectReducedMotion:H,smoothKeyboard:B},this.dimensions=new YU(e,t,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new QU(n,{touchMultiplier:b,wheelMultiplier:M}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),pc.set(this.rootElement,this)}static get(e){return pc.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),pc.get(this.rootElement)===this&&pc.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;const o=r[0],l=r[r.length-1],c=40,d=Math.hypot(n.clientX-o.left,n.clientY-o.top)<=c,h=Math.hypot(n.clientX-l.right,n.clientY-l.bottom)<=c;return d||h}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:o=!0,lerp:l=o?this.options.lerp:void 0,duration:c=o?this.options.duration:void 0,easing:d=o?this.options.easing:void 0,onStart:h,onComplete:p,force:_=!1,userData:v}={}){if(this.prefersReducedMotion&&(o?n=!0:(l=1,c=void 0,d=void 0)),(this.isStopped||this._isLocked)&&!_)return;let g=e,b=t;if(typeof g=="string"&&["top","left","start","#"].includes(g))g=0;else if(typeof g=="string"&&["bottom","right","end"].includes(g))g=this.limit;else{let M=null;if(typeof g=="string"?(M=g.startsWith("#")?document.getElementById(g.slice(1)):document.querySelector(g),M||(g==="#top"?g=0:console.warn("Lenis: Target not found",g))):g instanceof Element&&(M=g),M){if(this.options.wrapper!==window){const P=this.rootElement.getBoundingClientRect();b-=this.isHorizontal?P.left:P.top}const y=M.getBoundingClientRect(),S=getComputedStyle(M),T=this.isHorizontal?Number.parseFloat(S.scrollMarginLeft):Number.parseFloat(S.scrollMarginTop),R=getComputedStyle(this.rootElement),w=this.isHorizontal?Number.parseFloat(R.scrollPaddingLeft):Number.parseFloat(R.scrollPaddingTop);g=(this.isHorizontal?y.left:y.top)+this.animatedScroll-(Number.isNaN(T)?0:T)-(Number.isNaN(w)?0:w)}}if(typeof g=="number"){if(g+=b,this.options.infinite){if(o){this.targetScroll=this.animatedScroll=this.scroll;const M=g-this.animatedScroll;M>this.limit/2?g-=this.limit:M<-this.limit/2&&(g+=this.limit)}}else g=_E(0,g,this.limit);if(g===this.targetScroll){h==null||h(this),p==null||p(this);return}if(this.userData=v??{},n){this.animatedScroll=this.targetScroll=g,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),p==null||p(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}o||(this.targetScroll=g),typeof c=="number"&&typeof d!="function"?d=Xb:typeof d=="function"&&typeof c!="number"&&(c=1),this.animate.fromTo(this.animatedScroll,g,{duration:c,easing:d,lerp:l,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling="smooth",h==null||h(this)},onUpdate:(M,y)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=M-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=M,this.setScroll(this.scroll),o&&(this.targetScroll=M),y||this.emit(),y&&(this.internalReset(),this.emit(),p==null||p(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(pc.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var h;const n=getComputedStyle(e),r=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,o=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,l=r&&!o?"horizontal":"vertical",c=(h=window.lenis)==null?void 0:h.horizontal,d=new xE({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:l,gestureOrientation:l,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});d._adopter=this,window.lenis&&(window.lenis.horizontal=c),this.nestedInstances.add(d),t.event.type.includes("touch")&&(d.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,d.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,d.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,d.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),d.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const r=Date.now();e._lenis||(e._lenis={});const o=e._lenis;let l,c,d,h,p,_,v,g,b,M;if(r-(o.time??0)>2e3){o.time=Date.now();const E=window.getComputedStyle(e);if(o.computedStyle=E,l=["auto","overlay","scroll"].includes(E.overflowX),c=["auto","overlay","scroll"].includes(E.overflowY),p=["auto"].includes(E.overscrollBehaviorX),_=["auto"].includes(E.overscrollBehaviorY),o.hasOverflowX=l,o.hasOverflowY=c,!(l||c))return!1;v=e.scrollWidth,g=e.scrollHeight,b=e.clientWidth,M=e.clientHeight,d=v>b,h=g>M,o.isScrollableX=d,o.isScrollableY=h,o.scrollWidth=v,o.scrollHeight=g,o.clientWidth=b,o.clientHeight=M,o.hasOverscrollBehaviorX=p,o.hasOverscrollBehaviorY=_}else d=o.isScrollableX,h=o.isScrollableY,l=o.hasOverflowX,c=o.hasOverflowY,v=o.scrollWidth,g=o.scrollHeight,b=o.clientWidth,M=o.clientHeight,p=o.hasOverscrollBehaviorX,_=o.hasOverscrollBehaviorY;if(!(l&&d||c&&h))return!1;const y=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let S,T,R,w,P,C;if(y==="horizontal")S=Math.round(e.scrollLeft),T=v-b,R=t,w=l,P=d,C=p;else if(y==="vertical")S=Math.round(e.scrollTop),T=g-M,R=n,w=c,P=h,C=_;else return!1;return!C&&(S>=T||S<=0)?!0:(R>0?S<T:S>0)&&w&&P}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Gb(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function eO({kit:s,controls:e}){const{camera:t,gl:n,size:r,invalidate:o}=du(),l=Tn.useRef(0);return Tn.useLayoutEffect(()=>{const c=new jU({lerp:.115}),d=_=>c.raf(_*1e3);Rh.ticker.add(d),c.on("scroll",Rt.update);const h=_=>{l.current=_.progress,e.render(_.progress),o()},p=Rt.create({start:0,end:()=>document.getElementById("contact").offsetTop,onUpdate:h,onRefresh:h});return h(p),e.ready(_=>c.scrollTo(_,{duration:.9,lerp:0,easing:v=>1-(1-v)**4})),()=>{p.kill(),Rh.ticker.remove(d),c.destroy()}},[o,e]),WM(()=>{if(!("isOrthographicCamera"in t))return;const c=l.current*6,d=(...S)=>{const T=Math.min(5,Math.floor(c)),R=c-T;return S[T]+(S[T+1]-S[T])*R*R*(3-2*R)},h=d(.47,.69,-.31,.31,-.39,.15,.55),p=d(0,0,1,1,0,0,0),_=d(1,.64,0,0,1,.84,1);t.position.set(Math.sin(h)*22,d(8.6,7,2.2,2.8,6,4,9),Math.cos(h)*22),t.lookAt(0,0,0),t.zoom=r.width/d(9.7,8.6,7.98,7.98,10.1,9.3,12.7),s.frame.position.set(d(-.28,-1.05,0,0,0,0,.55),d(.83,.73,0,0,.83,.43,.83),d(-.76,-1.15,0,0,-.76,-.76,-.76)),s.frame.scale.set(d(1,.79,.46,.46,1,1,1),d(1,.79,1.4,1.4,1,1,1),1),s.frame.rotation.z=d(0,0,-.065,.048,0,0,0),s.desk.position.set(s.frame.position.x,d(0,0,-1.1,-1.1,0,-.4,0),d(0,-.63,-1,-1,0,0,0)),s.desk.scale.setScalar(_),s.desk.visible=_>.01,s.db.position.set(d(2.96,2.16,1.5,-1.4,3.36,3.36,3.58),d(-2.02,-1.51,-1.4,-1.4,-2.04,-2.12,-2.02),d(1.12,1.47,0,0,1.1,1.1,1.1)),s.db.rotation.y=d(0,.46,.5,.3,-.3,-.15,0),s.db.scale.setScalar(d(1,1.55,0,0,.9,.68,1)),s.db.visible=p<.99;const v=d(0,0,0,0,0,0,.85);s.phone.visible=v>.005,s.phone.scale.setScalar(v),s.phone.position.set(-3.73,-.05,.7),s.phone.rotation.y=.42;const g=s.floor.material.uniforms;g.stand.value.set(s.desk.position.x,s.desk.position.z-.64*_,_),g.drive.value.set(s.db.position.x,s.db.position.z,s.db.scale.x),g.handset.value.set(p?s.frame.position.x:s.phone.position.x,p?s.frame.position.z:s.phone.position.z,p+v),s.floor.position.y=d(-2.35,-1.99,-3.105,-3.105,-2.35,-2.39,-2.36);const b=Math.min(5,Math.floor(c));s.display.material.map=s.screens[b],s.transition.next.value=s.screens[(b+1)%6];const M=S=>S===2||S===3?.5:5/3;s.transition.fromAspect.value=M(b),s.transition.toAspect.value=M(b+1),s.transition.panelAspect.value=5/3*s.frame.scale.x/s.frame.scale.y;const y=Math.max(0,Math.min(1,(c-b-.24)/.52));s.transition.progress.value=y*y*(3-2*y),t.updateProjectionMatrix(),n.domElement.dataset.calls||requestAnimationFrame(()=>{const S=n.info.render;S.calls&&(n.domElement.dataset.calls=String(S.calls),n.domElement.dataset.triangles=String(S.triangles),document.documentElement.classList.add("live"))})}),Bo.jsxs(Bo.Fragment,{children:[Bo.jsx(nI,{makeDefault:!0,near:.1,far:80}),Bo.jsx("primitive",{object:s.world})]})}const mc=new Q;function Zr(s,e,t,n,r,o){const l=2*Math.PI*r/4,c=Math.max(o-2*r,0),d=Math.PI/4;mc.copy(e),mc[n]=0,mc.normalize();const h=.5*l/(l+c),p=1-mc.angleTo(s)/d;return Math.sign(mc[t])===1?p*h:c/(l+c)+h+h*(1-p)}class Gh extends Ar{constructor(e=1,t=1,n=1,r=2,o=.1){const l=r*2+1;if(o=Math.min(e/2,t/2,n/2,o),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:o},l===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const d=new Q,h=new Q,p=new Q(e,t,n).divideScalar(2).subScalar(o),_=this.attributes.position.array,v=this.attributes.normal.array,g=this.attributes.uv.array,b=_.length/6,M=new Q,y=.5/l;for(let S=0,T=0;S<_.length;S+=3,T+=2)switch(d.fromArray(_,S),h.copy(d),h.x-=Math.sign(h.x)*y,h.y-=Math.sign(h.y)*y,h.z-=Math.sign(h.z)*y,h.normalize(),_[S+0]=p.x*Math.sign(d.x)+h.x*o,_[S+1]=p.y*Math.sign(d.y)+h.y*o,_[S+2]=p.z*Math.sign(d.z)+h.z*o,v[S+0]=h.x,v[S+1]=h.y,v[S+2]=h.z,Math.floor(S/b)){case 0:M.set(1,0,0),g[T+0]=Zr(M,h,"z","y",o,n),g[T+1]=1-Zr(M,h,"y","z",o,t);break;case 1:M.set(-1,0,0),g[T+0]=1-Zr(M,h,"z","y",o,n),g[T+1]=1-Zr(M,h,"y","z",o,t);break;case 2:M.set(0,1,0),g[T+0]=1-Zr(M,h,"x","z",o,e),g[T+1]=Zr(M,h,"z","x",o,n);break;case 3:M.set(0,-1,0),g[T+0]=1-Zr(M,h,"x","z",o,e),g[T+1]=1-Zr(M,h,"z","x",o,n);break;case 4:M.set(0,0,1),g[T+0]=1-Zr(M,h,"x","y",o,e),g[T+1]=1-Zr(M,h,"y","x",o,t);break;case 5:M.set(0,0,-1),g[T+0]=Zr(M,h,"x","y",o,e),g[T+1]=1-Zr(M,h,"y","x",o,t);break}}static fromJSON(e){return new Gh(e.width,e.height,e.depth,e.segments,e.radius)}}function tO(){const s=document.createElement("canvas");s.width=1024,s.height=512;const e=s.getContext("2d"),t=["ESC 1 2 3 4 5 6 7 8 9 0 − ←","TAB Q W E R T Y U I O P [ ]","◆ A S D F G H J K L : ; ↵","⇧ Z X C V B N M , . / ↑ ⇧","FN ⌥ ⌘ _ ⌘ ← →"].join(" ").split(" ");e.textAlign="center",e.textBaseline="middle",t.forEach((r,o)=>{r!=="_"&&(e.font="600 "+(r.length>1?16:26)+"px sans-serif",e.fillText(r,32+o%16*64,32+Math.floor(o/16)*64))});const n=new SR(s);return n.anisotropy=8,n}function SE(s=!1){return new Ys({defines:s?{KEYS:1}:{},uniforms:s?{legends:{value:tO()}}:{},vertexShader:`
    attribute vec3 albedo;
    attribute float surface;
    varying vec3 tint, n, local, pos;
    varying float kind;
    #ifdef KEYS
      varying vec2 labelUV;
    #endif
    void main(){
      local=position;
      vec4 p=vec4(position,1.);
      vec3 norm=normal;
      tint=albedo;
      kind=surface;
      #ifdef KEYS
        tint*=instanceColor;
        p=instanceMatrix*p;
        norm.x/=instanceMatrix[0][0];
        float id=float(gl_InstanceID);
        vec2 cell=vec2(mod(id,16.),floor(id/16.));
        labelUV=(cell+vec2(.5)+position.xz/vec2(.27,.245))/vec2(16.,8.);
        labelUV.y=1.-labelUV.y;
      #endif
      pos=(modelMatrix*p).xyz;
      n=normalize(normalMatrix*norm);
      gl_Position=projectionMatrix*modelViewMatrix*p;
    }`,fragmentShader:`
    varying vec3 tint, n, local, pos;
    varying float kind;
    #ifdef KEYS
      varying vec2 labelUV;
      uniform sampler2D legends;
    #endif
    float randomValue(vec2 p){
      vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float strip(float x,float spread){return exp(-x*x/spread);}
    void main(){
      vec3 N=normalize(n);
      vec3 V=vec3(0.,0.,1.);
      vec3 R=reflect(-V,N);
      vec3 d=normalize(vec3(-.55,.84,.43));
      float fres=pow(1.-max(N.z,0.),4.);
      // Suppress subpixel shimmer on rotating metal and plastic.
      vec2 texel=vec2(local.x+local.z*.75,local.y+local.z)*135.;
      float footprint=length(fwidth(texel));
      float grain=(randomValue(floor(texel))-.5)/(1.+footprint);
      float lines=randomValue(floor(vec2((local.x+local.z)*12.,(local.y+local.z*.02)*550.)))-.5;
      float metal=step(.5,kind);
      vec3 paint=tint;
      float ao=1.;
      #ifdef KEYS
        float mask=texture2D(legends,labelUV).a*smoothstep(.069,.081,local.y);
        paint=mix(paint,paint.r>.4?vec3(.028,.037,.062):vec3(.99),mask);
        ao=(.17+.83*smoothstep(-.035,.095,local.y))*(.69+.31*smoothstep(-.12,.06,local.z));
      #else
        // Occlusion around the stand, keyboard wells and recessed platter rims.
        if(local.y < -2.04) ao*=1.-.68*exp(-3.*length(vec2(max(0.,abs(local.x)-.36),local.z+.81)));
        if(kind>1.5 && kind<2.5){
          float h=fract((local.y+.29)/.58);
          ao*=.48+.52*smoothstep(0.,.21,min(h,1.-h));
          if(local.y>1.43) lines=sin(length(local.xz)*530.)*.48;
        }
      #endif
      vec3 sky=mix(vec3(.22,.19,.27),vec3(.48,.61,.78),N.y*.5+.5);
      vec3 light=sky+vec3(.94,.8,.68)*max(dot(N,d),0.);
      vec3 diffuse=paint*light*ao;
      #ifdef KEYS
        diffuse*=.78;
      #else
        // Cast shade from the underside of the display onto its support.
        if(local.z<-.45 && abs(local.x)<.56 && local.y < -1.15){
          diffuse*=.4+.6*smoothstep(1.18,1.94,-local.y);
        }
      #endif
      float stripLight=strip(R.x+.68,.023)+.72*strip(R.x-.45,.004)+.56*strip(R.x-.77,.032);
      float softbox=pow(max(dot(R,normalize(vec3(-.4,.75,.6))),0.),16.);
      vec3 spec=vec3(1.,.91,.8)*softbox+vec3(.74,.86,1.)*stripLight*.6;
      spec+=vec3(.68,.8,.99)*fres*.86+vec3(1.,.7,.41)*strip(R.y+.81,.01)*.34;
      vec3 c=diffuse+spec*mix(.055,.51,metal)*ao;
      c=c/(1.+max(vec3(0.),c-.65)*.84);
      c*=1.+grain*.082+lines*.105*metal/(1.+footprint);
      if(kind>2.5)c=tint*1.45;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`})}function nO(){const s={stand:{value:new Q},drive:{value:new Q},handset:{value:new Q}},e=new Ys({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`
    varying vec2 point;
    void main(){
      point=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 point;
    uniform vec3 stand,drive,handset;
    float contact(vec2 p,vec2 size,float blur){
      vec2 d=max(abs(p)-size,vec2(0.));
      return exp(-dot(d,d)/blur);
    }
    void main(){
      vec2 p=vec2(point.x,-point.y);
      vec2 desk=(p-stand.xy)/max(.001,stand.z);
      vec2 db=(p-drive.xy)/max(.001,drive.z);
      float a=stand.z*(.34*contact(desk,vec2(1.1,.54),.09)
             +.38*contact(desk-vec2(-.13,2.09),vec2(2.19,.74),.067)
             +.27*contact(desk-vec2(.22,.54),vec2(1.86,.85),1.18));
      a+=min(1.,drive.z)*(.41*contact(db,vec2(0.),.74)+.33*contact(db,vec2(.38),.245));
      a+=handset.z*(.36*contact(p-handset.xy,vec2(.84,.09),.18)+.22*contact(p-handset.xy,vec2(.9,.05),.74));
      a*=1.-smoothstep(3.7,5.25,length(point));
      gl_FragColor=vec4(.105,.145,.24,min(.7,a));
    }`}),t=new Ur(new tl(12,12),e);return t.rotation.x=-Math.PI/2,t.position.y=-2.335,t.renderOrder=-1,t}const gs="#ffad68",va="#fff4df",ko="#a5b3c6",es=(s,e)=>Array.from({length:s},(t,n)=>e(n)).join(""),xs=(s,e,t,n=gs)=>`<circle cx="${s}" cy="${e}" r="${t}" fill="${n}"/>`,Bi=(s,e,t,n,r,o)=>`<rect x="${s}" y="${e}" width="${t}" height="${n}" rx="${r}" fill="${o}"/>`,zs=(s,e=gs,t=3)=>`<path d="${s}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,Un=(s,e,t,n=24,r=va,o=!1)=>`<text x="${s}" y="${e}" fill="${r}" font-size="${n}" font-family="${o?"monospace":"Arial,sans-serif"}">${t}</text>`;function Yb(s,e,t=!1){return`<linearGradient id="${s}" x2="${t?1:0}" y2="${t?0:1}">${e.map((n,r)=>`<stop offset="${r/(e.length-1)}" stop-color="${n}"/>`).join("")}</linearGradient>`}function yE(s){const e=`<path id="${s}fir" d="M0 0l-5 24 3-1-9 20 5-2-11 21 7-2-13 23 17-4v8H6v-8l17 4-13-23 7 2L6 41l5 2-9-20 3 1Z"/>`,t=n=>es(32,r=>{const o=n===1?r*11:1e3-r*10,l=369+r*3.4,c=(1.2+.7*Math.cos(r*7))*(1-r/34);return`<use href="#${s}fir" transform="translate(${o} ${l-c*78}) scale(${c})"/>`});return`<defs>${e}${Yb(s+"sky",["#35436d","#ce7270","#ffb468","#ffdf95"])}${Yb(s+"water",["#ffbe78","#9b5663","#20283e"])}</defs>
 ${Bi(0,0,1e3,600,0,"url(#"+s+"sky)")}
 ${xs(662,264,133,"#fff1ad")}
 <path fill="#ffcc95" opacity=".45" d="M0 116H202l61 6H0M380 169h207l80 7H302M743 93h257v9H693M478 196h97l35 3H422M760 236h240v9H702"/>
 <path fill="#bb6460" d="M0 235L165 278 250 257 382 315 476 300 560 324 633 312 710 329 836 263 890 278 1000 212V456H0Z"/>
 <path fill="#814b59" d="M0 330L170 278 255 312 415 226 492 284 535 299 622 358 717 343 761 350 927 282 1000 311V435H0Z"/>
 <path fill="#523958" d="M0 355L93 304 340 361 448 349 550 383 678 360 775 367 915 314 1000 300V434H0Z"/>
 <path fill="#2b2a46" d="M0 295L345 386 515 412 702 398 867 370 1000 325V450H0Z"/>
 ${Bi(0,414,1e3,186,0,"url(#"+s+"water)")}
 ${es(32,n=>Bi(660+Math.sin(n*2.47)*64-(141-n*3)/2,417+n*5,141-n*3,2,1,n<17?"#ffda87":"#d18262"))}
 <g fill="#151b30">${t(1)}${t(-1)}
 <path d="M0 339L333 471H0M1000 352L669 470H1000M0 469L400 477H0M1000 467L602 474H1000M0 494L218 516 344 561 527 600H0M1000 482L832 502 755 549 601 600H1000"/>
 <g transform="translate(754 321)">
 <path d="M-86-5Q0 9 86-5L77 8 61 11V18H-61V11L-77 8ZM-51 19H-42L-48 126H-61ZM42 19H51L61 126H48ZM-69 36H69V44H-69ZM-6 15H6V38H-6Z"/>
 <path d="M-46 47Q0 76 46 47" fill="none" stroke="#161c2f" stroke-width="3"/>
 </g></g>
 ${es(4,n=>zs("M"+(723+n*32)+" "+(150+Math.sin(n*2)*18)+"q6 -1 11 6q3 -7 10 -8","#452c40",3))}`}function iO(){return yE("desk")+`<g transform="translate(72 122)">
 ${Bi(4,12,440,308,18,"#151a2880")}${Bi(0,0,440,308,18,"#111622f5")}
 ${es(3,s=>xs(29+s*23,27,6,[gs,"#f8d89e","#8694a6"][s]))}
 ${Un(174,34,"api.ts",20,ko,!0)}
 ${zs("M0 54H440","#354055",2)}
 ${Un(26,103,"const app = server()",28,va,!0)}
 ${Un(26,149,"app.use(auth)",28,gs,!0)}
 ${Un(26,195,"app.listen(3000)",28,va,!0)}
 ${Un(26,263,"❯",29,gs,!0)}${Bi(60,238,14,29,1,va)}
 </g>`}function rO(){const s=["M-10-13Q-19-7-5 6T14 10L6 2 0 5-5-1-2-6Z","M-12-10H12V8H0L-8 14V8H-12Z","M-7-13L13 0-7 13Z","M-14-9H-5L-2-13H5L8-9H14V11H-14Z"];return`<g transform="translate(-594 0) scale(1.34)">${yE("wall")}</g>
 ${Un(105,157,"09:41",74)}${Un(119,195,"MONDAY, JUNE 8",20)}
 ${Bi(22,623,356,90,41,"#121b2adb")}
 ${es(4,e=>`<g transform="translate(${71+e*86} 668)">${xs(0,0,29,[va,"#a4bdd6",gs,va][e])}${zs(s[e],"#212538",3)}${e===3?xs(0,1,6,"#212538"):""}</g>`)}
 ${Bi(130,777,140,5,2,va)}`}function sO(){return`${Bi(0,0,400,800,0,"#faf5ec")}${Un(29,110,"Calmly",40,"#37271d")}
 ${Un(30,154,"Take a moment to breathe.",20,"#684f40")}
 ${es(16,s=>`<ellipse cx="200" cy="343" rx="77" ry="136" fill="#e79c5020" stroke="#ab5b2580" transform="rotate(${s*11.25} 200 343)"/>`)}
 ${xs(200,343,67,"#fff6e6")}${Un(166,351,"Inhale",23,"#7d4623")}
 ${Un(30,552,"Today’s reflection",25,"#45352a")}
 ${Un(30,602,"What’s on your mind?",19,"#896952")}
 ${zs("M30 628H370","#ddcdb8",2)}
 ${Bi(27,675,346,66,33,"#36291e")}${Un(135,716,"New entry  +",21)}
 ${Bi(130,777,140,5,2,"#342a1f")}`}function aO(s){let e=Bi(0,0,1e3,600,20,"#121b27")+es(3,t=>xs(43+t*26,42,7,t?ko:gs))+zs("M0 84H1000","#334152",2);if(s===1)e+=Un(387,51,"Database activity",25)+Un(70,170,"Queries",32)+Un(765,170,"Last 24 hours",24,ko),e+=es(5,t=>zs("M70 "+(225+70*t)+"H930","#354456",2)),e+=zs("M70 455Q130 450 178 394T300 406T420 327T536 320T655 283T770 317T925 222",gs,7)+xs(925,222,11),e+=es(5,t=>Un(68+t*206,554,["00:00","06:00","12:00","18:00","24:00"][t],20,ko,!0));else if(s===4){e+=Un(421,51,"Workspace",26);const t=["Access roles","Sign in","Activity feed","Sync tasks","App layout","Invitations"];e+=es(3,n=>Un(55+n*309,160,["Planned","In progress","Done"][n],29)+es(2,r=>{const o=50+n*309,l=194+r*179;return Bi(o,l,278,151,14,"#222f40")+Bi(o+20,l+20,57,6,3,r?ko:gs)+Un(o+20,l+73,t[2*n+r],25)+Un(o+20,l+123,r?"◇  Mobile":"⌘  Platform",20,ko)}))}else e+=Un(417,51,"Release flow",25)+zs("M105 338H890",ko,5)+zs("M230 338C335 338 280 221 410 221H570C698 221 648 338 764 338",gs,6),e+=es(4,t=>{const n=[106,317,646,891][t],r=[338,254,254,338][t];return xs(n,r,28,gs)+xs(n,r,22,"#121b27")+zs("M"+(n-9)+" "+r+"l6 6 13-14",va,3)+Un(n-43,435,["Spec","Build","Test","Ship"][t],32)});return e}function oO(s){const e=s===2||s===3,t=e?400:1e3,n=e?800:600,r=s===0?iO():s===2?rO():s===3?sO():aO(s);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${n}" width="${t}" height="${n}"><clipPath id="frame${s}">${Bi(0,0,t,n,e?36:27,va)}</clipPath><g clip-path="url(#frame${s})">${r}${e?Bi(148,13,104,24,12,"#10131c")+xs(231,25,6,"#30394b")+xs(233,23,2,"#87abcf"):""}</g></svg>`}const qb=4609911,nr=1318194,lO=14738923,Io=16737577;function bE(s,e,t=!1){const n=s.getAttribute("position").count,r=new Float32Array(n*3),o=new qt(e);for(let c=0;c<n;c++)o.toArray(r,3*c);const l=t?3:s.type==="CylinderGeometry"?2:e===nr||e===16777215?0:1;return s.setAttribute("surface",new Sn(new Float32Array(n).fill(l),1)),s.setAttribute("albedo",new Sn(r,3)),s}function Uo(s,e,t,n,r){const o=Math.min(.047,t*.42),l=new zr,c=[],d=[],h=[],p=36,_=[-Math.PI/2,-Math.PI/4,0,0,Math.PI/4,Math.PI/2];return _.forEach((v,g)=>{for(let b=0;b<p;b++){const M=Math.floor(b/9),y=(M+b%9/8)*Math.PI/2,S=Math.cos(y),T=Math.sin(y),R=o*(1-Math.cos(v));c.push((M===0||M===3?1:-1)*(s/2-n)+S*(n-R),(M<2?1:-1)*(e/2-r)+T*(r-R),(g<3?-1:1)*(t/2-o)+Math.sin(v)*o);const w=new Q(S/n,T/r,0).normalize().multiplyScalar(Math.cos(v));d.push(w.x,w.y,Math.sin(v));const P=g*p+b,C=g*p+(b+1)%p;g>0&&h.push(P-p,C-p,C,P-p,C,P),b>0&&b<p-1&&(g===0&&h.push(0,C,P),g===_.length-1&&h.push(p*g,P,C))}}),l.setAttribute("position",new Sn(c,3)),l.setAttribute("normal",new Sn(d,3)),l.setIndex(h),l}function Vd(){const s=[];function e(r,o,l,c,d,h=!1){bE(r,d,h),s.push(r.translate(o,l,c))}function t(r,o,l,c,d,h,p,_=.05){e(_?new Gh(c,d,h,2,_):new Ar(c,d,h),r,o,l,p)}function n(){var o,l;const r=new zr;for(const c of["position","normal","surface","albedo"]){const d=[];for(const h of s){const p=h.getAttribute(c);for(let _=0;_<(((o=h.index)==null?void 0:o.count)??p.count);_++){const v=((l=h.index)==null?void 0:l.getX(_))??_;c==="surface"?d.push(p.getX(v)):d.push(p.getX(v),p.getY(v),p.getZ(v))}}r.setAttribute(c,new Sn(d,c==="surface"?1:3))}return new Ur(r,SE())}return{part:e,box:t,assemble:n}}async function uO(){const s=await Promise.all([0,1,2,3,4,5].map(async S=>{const T=await new YR().loadAsync("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(oO(S).replace(/width="(\d+)" height="(\d+)"/,(R,w,P)=>'width="'+2*Number(w)+'" height="'+2*Number(P)+'"')));return T.colorSpace=Ki,T.anisotropy=8,T})),e=new ks,t=new ks,n=new ks,r=Vd(),o=Vd(),l=new ks;r.part(Uo(6.32,4.01,.39,.53,.21),0,.83,-.76,10400976),r.part(Uo(6.22,3.89,.12,.49,.19),0,.87,-.55,nr),r.part(Uo(6.04,3.69,.035,.39,.15),0,.87,-.495,3424338),r.part(Uo(5.97,3.61,.022,.34,.135),0,.87,-.478,nr),r.part(Uo(.23,.05,.02,.024,.024),0,2.733,-.48,461846),r.part(new la(.019,.019,.012,18).rotateX(Math.PI/2),0,2.733,-.467,4282240),r.box(-3.163,1.41,-.765,.044,.41,.118,8227230,.02),r.box(-3.163,.87,-.765,.044,.41,.118,8227230,.02),o.box(0,-1.45,-.81,.89,1.6,.34,6454687),o.box(0,-1.65,-.63,.27,.42,.026,nr,.012),o.box(0,-1.65,-.61,.21,.36,.022,2964313,.01),o.box(0,-2.08,-.8,1.03,.09,.47,8952756,.04),o.box(0,-2.19,-.64,2.48,.15,1.41,9939911,.073),o.box(0,-2.28,-.64,2.4,.06,1.32,nr,.02),o.box(-.13,-2.15,1.45,4.89,.23,1.75,3229033,.095),o.box(-.13,-2.04,1.45,4.68,.05,1.56,nr,.022),o.box(-.13,-2.193,2.324,4.54,.019,.015,nr,.003),o.box(1.82,-2.107,2.33,.24,.045,.017,Io,.007);for(let S=0;S<3;S++)o.box(-2.21+S*.1,-2.107,2.33,.047,.038,.015,S===0?Io:nr,.007);const c=new TM([[-1.97,-2.14,.62],[-2.58,-2.2,.28],[-2.91,-2.21,-.37],[-2.37,-2.22,-1.04],[-.25,-2.19,-1.13]].map(([S,T,R])=>new Q(S,T,R)));o.part(new c_(c,42,.046,12),0,0,0,3423828);for(let S=0;S<10;S++)r.part(new Ar(.012,.173,.042),3.16,-.74+S*.287,-.75,nr);r.part(new Ar(.19,.023,.016),0,-.992,-.479,Io,!0);const d=new Ur(new tl(5.91,3.55),new m0({map:s[0],transparent:!0})),h={next:{value:s[1]},progress:{value:0},panelAspect:{value:5/3},fromAspect:{value:5/3},toAspect:{value:5/3}};d.material.onBeforeCompile=S=>{Object.assign(S.uniforms,h),S.fragmentShader=`uniform sampler2D next; uniform float progress, panelAspect, fromAspect, toAspect; vec2 fitArt(vec2 coord,float ratio){vec2 scale=min(vec2(1.),vec2(panelAspect/ratio,ratio/panelAspect));return (coord-.5)*scale+.5;}
`+S.fragmentShader.replace("#include <map_fragment>",`
    float reveal = smoothstep(-.16,.16,progress*1.32-.16-(1.-vMapUv.y));
    vec2 uv = vMapUv;
    vec4 current=texture2D(map,fitArt(uv,fromAspect));
    vec4 incoming=texture2D(next,fitArt(uv,toAspect));
    diffuseColor*=mix(current,incoming,reveal);
    // Glancing light reflected in the cover glass.
    float sheen=1.-smoothstep(.0,.33,abs(uv.x+.46*uv.y-.49-progress*.13));
    diffuseColor.rgb=diffuseColor.rgb*1.12+vec3(.025,.036,.05)*sheen*uv.y;
  `)};const p=r.assemble();p.position.set(0,-.83,.76),d.position.set(0,.05,.3),l.add(p,d),t.add(o.assemble());const _=new vR(new Gh(.304,.194,.258,2,.033),SE(!0),65);let v=0;for(let S=0;S<5;S++)for(let T=0;T<13;T++){if(S===4&&T>3&&T<10)continue;const R=S===4&&T===3;_.setMatrixAt(v,new mn().makeScale(R?7.85:1,1,1).setPosition((R?0:T-6)*.347-.13,-1.941,1.45+(S-2)*.29)),_.setColorAt(v++,new qt(S===0&&T===0||S===2&&T===12?Io:T===0||T===12||S===4&&!R?3887990:S===0?9482959:16247512))}_.count=v;const g=_.geometry.getAttribute("position");for(let S=0;S<g.count;S++){const T=1-.08*(g.getY(S)+.097)/.194;g.setXYZ(S,g.getX(S)*T,g.getY(S),g.getZ(S)*T)}bE(_.geometry,16777215),t.add(_);const b=Vd();for(let S=0;S<3;S++){const T=S*.58;for(let R=0;R<8;R++){const w=.4+R*.057,P=new Ar(.018,.18,.018);P.rotateY(w),b.part(P,Math.sin(w)*.87,T,Math.cos(w)*.87,nr)}for(const R of[-.227,.225]){const w=new u_(.859,.023,6,56);w.rotateX(Math.PI/2),b.part(w,0,T+R,0,10399683)}b.part(new la(.87,.87,.49,64),0,T,0,S===2?6585248:3360105),b.part(new la(.84,.84,.06,64),0,T-.269,0,Io,!0),b.part(new la(.835,.835,.03,64),0,T+.253,0,nr),b.box(-.03,T,.865,.39,.122,.031,nr,.015),b.part(new Ar(.163,.04,.018),-.076,T,.887,Io,!0),b.part(new Ar(.038,.04,.018),.074,T,.887,16767891,!0);for(let R=0;R<3;R++)b.part(new Ar(.055,.016,.025),-.345,T-.047*R,.799,11914726)}b.part(new la(.775,.775,.027,64),0,1.44,0,qb);for(const S of[.29,.35,.64,.715]){const T=new l_(S,S+.012,80);T.rotateX(-Math.PI/2),b.part(T,0,1.46,0,S===.29?Io:10333113)}for(let S=0;S<8;S++){const T=S*Math.PI/4;b.part(new la(.035,.035,.014,6),.675*Math.sin(T),1.46,.675*Math.cos(T),nr)}b.part(new la(.225,.225,.025,32),0,1.464,0,10267324),n.add(b.assemble()),n.position.set(3.04,-1.92,1.1);const M=new ks;{const S=Vd();S.part(Uo(2.85,5.61,.35,.35,.35),0,0,0,lO),S.part(Uo(2.76,5.51,.12,.31,.31),0,0,.16,nr),S.box(1.43,.88,0,.06,.57,.1,qb,.03);const T=new Ur(new tl(2.62,5.24),new m0({map:s[3],transparent:!0}));T.position.z=.224,M.add(S.assemble(),T)}const y=nO();return e.add(l,t,n,M,y),{world:e,floor:y,frame:l,desk:t,db:n,phone:M,display:d,screens:s,transition:h}}zD({OrthographicCamera:d_,Group:ks});async function dO(s,e,t){const n=await uO();Rh.registerPlugin(Rt);const r=s.parentElement;s.addEventListener("webglcontextlost",e);const o=$D(s),l=()=>({width:r.clientWidth,height:r.clientHeight,top:0,left:0});await o.configure({frameloop:"demand",size:l(),dpr:[1.6,2.25],gl:{alpha:!0,antialias:!0}});const c=o.render(Bo.jsx(eO,{kit:n,controls:t}));new ResizeObserver(()=>c.getState().setSize(r.clientWidth,r.clientHeight)).observe(r)}export{dO as start};
