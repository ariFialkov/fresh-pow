(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jc="170",Qf=0,jl=1,Zf=2,Md=1,yd=2,Kn=3,si=0,Xe=1,je=2,yi=0,Hi=1,Yo=2,Xl=3,ql=4,tp=5,Fi=100,ep=101,np=102,ip=103,sp=104,rp=200,ap=201,op=202,cp=203,Ko=204,$o=205,lp=206,hp=207,up=208,dp=209,fp=210,pp=211,mp=212,gp=213,_p=214,Jo=0,Qo=1,Zo=2,gs=3,tc=4,ec=5,nc=6,ic=7,Qc=0,bp=1,xp=2,Si=0,vp=1,Mp=2,yp=3,Sp=4,Ep=5,Ap=6,Tp=7,Yl="attached",wp="detached",Sd=300,_s=301,bs=302,sc=303,rc=304,wa=306,Vi=1e3,bi=1001,xa=1002,qe=1003,Ed=1004,$s=1005,sn=1006,ha=1007,Zn=1008,ri=1009,Ad=1010,Td=1011,lr=1012,Zc=1013,Wi=1014,vn=1015,_r=1016,tl=1017,el=1018,xs=1020,wd=35902,Rd=1021,Cd=1022,hn=1023,Pd=1024,Ld=1025,ds=1026,vs=1027,nl=1028,il=1029,Id=1030,sl=1031,rl=1033,ua=33776,da=33777,fa=33778,pa=33779,ac=35840,oc=35841,cc=35842,lc=35843,hc=36196,uc=37492,dc=37496,fc=37808,pc=37809,mc=37810,gc=37811,_c=37812,bc=37813,xc=37814,vc=37815,Mc=37816,yc=37817,Sc=37818,Ec=37819,Ac=37820,Tc=37821,ma=36492,wc=36494,Rc=36495,Dd=36283,Cc=36284,Pc=36285,Lc=36286,hr=2300,ur=2301,za=2302,Kl=2400,$l=2401,Jl=2402,Rp=2500,Cp=0,Nd=1,Ic=2,Pp=3200,Lp=3201,al=0,Ip=1,_i="",Ae="srgb",Ye="srgb-linear",Ra="linear",ue="srgb",qi=7680,Ql=519,Dp=512,Np=513,kp=514,kd=515,Up=516,Op=517,Fp=518,Bp=519,Dc=35044,Zl="300 es",ti=2e3,va=2001;class ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let th=1234567;const nr=Math.PI/180,Ms=180/Math.PI;function yn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ce(s,t,e){return Math.max(t,Math.min(e,s))}function ol(s,t){return(s%t+t)%t}function zp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Gp(s,t,e){return s!==t?(e-s)/(t-s):0}function ir(s,t,e){return(1-e)*s+e*t}function Hp(s,t,e,n){return ir(s,t,1-Math.exp(-e*n))}function Vp(s,t=1){return t-Math.abs(ol(s,t*2)-t)}function Wp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function jp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Xp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function qp(s,t){return s+Math.random()*(t-s)}function Yp(s){return s*(.5-Math.random())}function Kp(s){s!==void 0&&(th=s);let t=th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $p(s){return s*nr}function Jp(s){return s*Ms}function Qp(s){return(s&s-1)===0&&s!==0}function Zp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function tm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function em(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const cl={DEG2RAD:nr,RAD2DEG:Ms,generateUUID:yn,clamp:Ce,euclideanModulo:ol,mapLinear:zp,inverseLerp:Gp,lerp:ir,damp:Hp,pingpong:Vp,smoothstep:Wp,smootherstep:jp,randInt:Xp,randFloat:qp,randFloatSpread:Yp,seededRandom:Kp,degToRad:$p,radToDeg:Jp,isPowerOfTwo:Qp,ceilPowerOfTwo:Zp,floorPowerOfTwo:tm,setQuaternionFromProperEuler:em,normalize:oe,denormalize:bn};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,i,r,a,o,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=i[0],g=i[3],p=i[6],x=i[1],v=i[4],b=i[7],P=i[2],A=i[5],E=i[8];return r[0]=a*_+o*x+c*P,r[3]=a*g+o*v+c*A,r[6]=a*p+o*b+c*E,r[1]=l*_+h*x+u*P,r[4]=l*g+h*v+u*A,r[7]=l*p+h*b+u*E,r[2]=f*_+d*x+m*P,r[5]=f*g+d*v+m*A,r[8]=f*p+d*b+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new Ht;function Ud(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nm(){const s=dr("canvas");return s.style.display="block",s}const eh={};function Js(s){s in eh||(eh[s]=!0,console.warn(s))}function im(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function sm(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rm(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Ye,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Ra:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const nh=[.64,.33,.3,.6,.15,.06],ih=[.2126,.7152,.0722],sh=[.3127,.329],rh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Ye]:{primaries:nh,whitePoint:sh,transfer:Ra,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:ih,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:nh,whitePoint:sh,transfer:ue,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:ih,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}});let Yi;class am{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=dr("canvas")),Yi.width=t.width,Yi.height=t.height;const n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=dr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let om=0;class Od{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ha(i[a].image)):r.push(Ha(i[a]))}else r=Ha(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ha(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?am.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cm=0;class Pe extends ws{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,n=bi,i=bi,r=sn,a=Zn,o=hn,c=ri,l=Pe.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=yn(),this.name="",this.source=new Od(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Sd;Pe.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,b=(d+1)/2,P=(p+1)/2,A=(h+f)/4,E=(u+_)/4,C=(m+g)/4;return v>b&&v>P?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=E/n):b>P?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=A/i,r=C/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=E/r,i=C/r),this.set(n,i,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lm extends ws{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Od(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends lm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fd extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hm extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qt{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==m){let g=1-o;const p=c*f+l*d+h*m+u*_,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const P=Math.sqrt(v),A=Math.atan2(P,p*x);g=Math.sin(g*A)/P,o=Math.sin(o*A)/P}const b=o*x;if(c=c*g+f*b,l=l*g+d*b,h=h*g+m*b,u=u*g+_*b,g===1-o){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-o*d,t[e+2]=l*m+h*d+o*f-c*u,t[e+3]=h*m-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Va=new I,oh=new Qt;class kn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Er.subVectors(this.max,ks),Ki.subVectors(t.a,ks),$i.subVectors(t.b,ks),Ji.subVectors(t.c,ks),ci.subVectors($i,Ki),li.subVectors(Ji,$i),Ai.subVectors(Ki,Ji);let e=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ai.z,Ai.y,ci.z,0,-ci.x,li.z,0,-li.x,Ai.z,0,-Ai.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ai.y,Ai.x,0];return!Wa(e,Ki,$i,Ji,Er)||(e=[1,0,0,0,1,0,0,0,1],!Wa(e,Ki,$i,Ji,Er))?!1:(Ar.crossVectors(ci,li),e=[Ar.x,Ar.y,Ar.z],Wa(e,Ki,$i,Ji,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Gn=[new I,new I,new I,new I,new I,new I,new I,new I],dn=new I,Sr=new kn,Ki=new I,$i=new I,Ji=new I,ci=new I,li=new I,Ai=new I,ks=new I,Er=new I,Ar=new I,Ti=new I;function Wa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ti.fromArray(s,r);const o=i.x*Math.abs(Ti.x)+i.y*Math.abs(Ti.y)+i.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const um=new kn,Us=new I,ja=new I;class Un{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):um.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(ja)),this.expandByPoint(Us.copy(t.center).sub(ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new I,Xa=new I,Tr=new I,hi=new I,qa=new I,wr=new I,Ya=new I;class Ca{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xa.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Xa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Tr),o=hi.dot(this.direction),c=-hi.dot(Tr),l=hi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xa).addScaledVector(Tr,f),d}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);const n=Hn.dot(this.direction),i=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,i,r){qa.subVectors(e,t),wr.subVectors(n,t),Ya.crossVectors(qa,wr);let a=this.direction.dot(Ya),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,t);const c=o*this.direction.dot(wr.crossVectors(hi,wr));if(c<0)return null;const l=o*this.direction.dot(qa.cross(hi));if(l<0||c+l>a)return null;const h=-o*hi.dot(Ya);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt{constructor(t,e,n,i,r,a,o,c,l,h,u,f,d,m,_,g){kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,f,d,m,_,g)}set(t,e,n,i,r,a,o,c,l,h,u,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f+_*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,d=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dm,t,fm)}lookAt(t,e,n){const i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ui.crossVectors(n,tn),ui.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ui.crossVectors(n,tn)),ui.normalize(),Rr.crossVectors(tn,ui),i[0]=ui.x,i[4]=Rr.x,i[8]=tn.x,i[1]=ui.y,i[5]=Rr.y,i[9]=tn.y,i[2]=ui.z,i[6]=Rr.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],v=n[7],b=n[11],P=n[15],A=i[0],E=i[4],C=i[8],M=i[12],y=i[1],S=i[5],w=i[9],L=i[13],k=i[2],U=i[6],H=i[10],W=i[14],B=i[3],et=i[7],nt=i[11],ft=i[15];return r[0]=a*A+o*y+c*k+l*B,r[4]=a*E+o*S+c*U+l*et,r[8]=a*C+o*w+c*H+l*nt,r[12]=a*M+o*L+c*W+l*ft,r[1]=h*A+u*y+f*k+d*B,r[5]=h*E+u*S+f*U+d*et,r[9]=h*C+u*w+f*H+d*nt,r[13]=h*M+u*L+f*W+d*ft,r[2]=m*A+_*y+g*k+p*B,r[6]=m*E+_*S+g*U+p*et,r[10]=m*C+_*w+g*H+p*nt,r[14]=m*M+_*L+g*W+p*ft,r[3]=x*A+v*y+b*k+P*B,r[7]=x*E+v*S+b*U+P*et,r[11]=x*C+v*w+b*H+P*nt,r[15]=x*M+v*L+b*W+P*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+_*(+e*c*d-e*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+g*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*f+i*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=u*g*l-_*f*l+_*c*d-o*g*d-u*c*p+o*f*p,v=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,b=h*_*l-m*u*l+m*o*d-a*_*d-h*o*p+a*u*p,P=m*u*c-h*_*c-m*o*f+a*_*f+h*o*g-a*u*g,A=e*x+n*v+i*b+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=x*E,t[1]=(_*f*r-u*g*r-_*i*d+n*g*d+u*i*p-n*f*p)*E,t[2]=(o*g*r-_*c*r+_*i*l-n*g*l-o*i*p+n*c*p)*E,t[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*E,t[4]=v*E,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*E,t[6]=(m*c*r-a*g*r-m*i*l+e*g*l+a*i*p-e*c*p)*E,t[7]=(a*f*r-h*c*r+h*i*l-e*f*l-a*i*d+e*c*d)*E,t[8]=b*E,t[9]=(m*u*r-h*_*r-m*n*d+e*_*d+h*n*p-e*u*p)*E,t[10]=(a*_*r-m*o*r+m*n*l-e*_*l-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*E,t[12]=P*E,t[13]=(h*_*i-m*u*i+m*n*f-e*_*f-h*n*g+e*u*g)*E,t[14]=(m*o*i-a*_*i-m*n*c+e*_*c+a*n*g-e*o*g)*E,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,_=a*h,g=a*u,p=o*u,x=c*l,v=c*h,b=c*u,P=n.x,A=n.y,E=n.z;return i[0]=(1-(_+p))*P,i[1]=(d+b)*P,i[2]=(m-v)*P,i[3]=0,i[4]=(d-b)*A,i[5]=(1-(f+p))*A,i[6]=(g+x)*A,i[7]=0,i[8]=(m+v)*E,i[9]=(g-x)*E,i[10]=(1-(f+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Qi.set(i[0],i[1],i[2]).length();const a=Qi.set(i[4],i[5],i[6]).length(),o=Qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],fn.copy(this);const l=1/r,h=1/a,u=1/o;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=ti){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(o===ti)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===va)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ti){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*l,d=(n+i)*h;let m,_;if(o===ti)m=(a+r)*u,_=-2*u;else if(o===va)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Qi=new I,fn=new kt,dm=new I(0,0,0),fm=new I(1,1,1),ui=new I,Rr=new I,tn=new I,ch=new kt,lh=new Qt;class En{constructor(t=0,e=0,n=0,i=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Bd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pm=0;const hh=new I,Zi=new Qt,Vn=new kt,Cr=new I,Os=new I,mm=new I,gm=new Qt,uh=new I(1,0,0),dh=new I(0,1,0),fh=new I(0,0,1),ph={type:"added"},_m={type:"removed"},ts={type:"childadded",child:null},Ka={type:"childremoved",child:null};class _e extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new I,e=new En,n=new Qt,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new Ht}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cr.copy(t):Cr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Os,Cr,this.up):Vn.lookAt(Cr,Os,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_m),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}_e.DEFAULT_UP=new I(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new I,Wn=new I,$a=new I,jn=new I,es=new I,ns=new I,mh=new I,Ja=new I,Qa=new I,Za=new I,to=new ie,eo=new ie,no=new ie;class xn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){pn.subVectors(i,e),Wn.subVectors(n,e),$a.subVectors(t,e);const a=pn.dot(pn),o=pn.dot(Wn),c=pn.dot($a),l=Wn.dot(Wn),h=Wn.dot($a),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(a,jn.y),c.addScaledVector(o,jn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return to.setScalar(0),eo.setScalar(0),no.setScalar(0),to.fromBufferAttribute(t,e),eo.fromBufferAttribute(t,n),no.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(to,r.x),a.addScaledVector(eo,r.y),a.addScaledVector(no,r.z),a}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),Wn.subVectors(t,e),pn.cross(Wn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),pn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;es.subVectors(i,n),ns.subVectors(r,n),Ja.subVectors(t,n);const c=es.dot(Ja),l=ns.dot(Ja);if(c<=0&&l<=0)return e.copy(n);Qa.subVectors(t,i);const h=es.dot(Qa),u=ns.dot(Qa);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(es,a);Za.subVectors(t,r);const d=es.dot(Za),m=ns.dot(Za);if(m>=0&&d<=m)return e.copy(r);const _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(ns,o);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return mh.subVectors(r,i),o=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(mh,o);const p=1/(g+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function io(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=ol(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=io(a,r,t+1/3),this.g=io(a,r,t),this.b=io(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return Jt.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ce(ze.r*255,0,255))*65536+Math.round(Ce(ze.g*255,0,255))*256+Math.round(Ce(ze.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,i=ze.g,r=ze.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ae){Jt.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,i=ze.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Pr);const n=ir(di.h,Pr.h,e),i=ir(di.s,Pr.s,e),r=ir(di.l,Pr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new dt;dt.NAMES=zd;let bm=0;class Sn extends ws{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=yn(),this.name="",this.blending=Hi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=$o,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ko&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ue extends Sn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new I,Lr=new gt;class fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dc&&(t.usage=this.usage),t}}class Gd extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hd extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let xm=0;const on=new kt,so=new _e,is=new I,en=new kn,Fs=new kn,De=new I;class ve extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?Hd:Gd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return so.lookAt(t),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(en.min,Fs.min),en.expandByPoint(De),De.addVectors(en.max,Fs.max),en.expandByPoint(De)):(en.expandByPoint(Fs.min),en.expandByPoint(Fs.max))}en.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)De.fromBufferAttribute(o,l),c&&(is.fromBufferAttribute(t,l),De.add(is)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new I,c[C]=new I;const l=new I,h=new I,u=new I,f=new gt,d=new gt,m=new gt,_=new I,g=new I;function p(C,M,y){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),m.sub(f);const S=1/(d.x*m.y-m.x*d.y);isFinite(S)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(S),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(S),o[C].add(_),o[M].add(_),o[y].add(_),c[C].add(g),c[M].add(g),c[y].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,M=x.length;C<M;++C){const y=x[C],S=y.start,w=y.count;for(let L=S,k=S+w;L<k;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const v=new I,b=new I,P=new I,A=new I;function E(C){P.fromBufferAttribute(i,C),A.copy(P);const M=o[C];v.copy(M),v.sub(P.multiplyScalar(P.dot(M))).normalize(),b.crossVectors(A,M);const S=b.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,S)}for(let C=0,M=x.length;C<M;++C){const y=x[C],S=y.start,w=y.count;for(let L=S,k=S+w;L<k;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new fe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gh=new kt,wi=new Ca,Ir=new Un,_h=new I,Dr=new I,Nr=new I,kr=new I,ro=new I,Ur=new I,bh=new I,Or=new I;class ae extends _e{constructor(t=new ve,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(ro.fromBufferAttribute(u,t),a?Ur.addScaledVector(ro,h):Ur.addScaledVector(ro.sub(e),h))}e.add(Ur)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(Ir.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Ir,_h)===null||wi.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(gh.copy(r).invert(),wi.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=x,P=v;b<P;b+=3){const A=o.getX(b),E=o.getX(b+1),C=o.getX(b+2);i=Fr(this,p,t,n,l,h,u,A,E,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=o.getX(g),v=o.getX(g+1),b=o.getX(g+2);i=Fr(this,a,t,n,l,h,u,x,v,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=x,P=v;b<P;b+=3){const A=b,E=b+1,C=b+2;i=Fr(this,p,t,n,l,h,u,A,E,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=g,v=g+1,b=g+2;i=Fr(this,a,t,n,l,h,u,x,v,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function vm(s,t,e,n,i,r,a,o){let c;if(t.side===Xe?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===si,o),c===null)return null;Or.copy(o),Or.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Or);return l<e.near||l>e.far?null:{distance:l,point:Or.clone(),object:s}}function Fr(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Dr),s.getVertexPosition(c,Nr),s.getVertexPosition(l,kr);const h=vm(s,t,e,n,Dr,Nr,kr,bh);if(h){const u=new I;xn.getBarycoord(bh,Dr,Nr,kr,u),i&&(h.uv=xn.getInterpolatedAttribute(i,o,c,l,u,new gt)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,c,l,u,new gt)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new I,materialIndex:0};xn.getNormal(Dr,Nr,kr,f.normal),h.face=f,h.barycoord=u}return h}class rn extends ve{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function m(_,g,p,x,v,b,P,A,E,C,M){const y=b/E,S=P/C,w=b/2,L=P/2,k=A/2,U=E+1,H=C+1;let W=0,B=0;const et=new I;for(let nt=0;nt<H;nt++){const ft=nt*S-L;for(let Rt=0;Rt<U;Rt++){const Ut=Rt*y-w;et[_]=Ut*x,et[g]=ft*v,et[p]=k,l.push(et.x,et.y,et.z),et[_]=0,et[g]=0,et[p]=A>0?1:-1,h.push(et.x,et.y,et.z),u.push(Rt/E),u.push(1-nt/C),W+=1}}for(let nt=0;nt<C;nt++)for(let ft=0;ft<E;ft++){const Rt=f+ft+U*nt,Ut=f+ft+U*(nt+1),q=f+(ft+1)+U*(nt+1),st=f+(ft+1)+U*nt;c.push(Rt,Ut,st),c.push(Ut,q,st),B+=6}o.addGroup(d,B,M),d+=B,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ys(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){const t={};for(let e=0;e<s.length;e++){const n=ys(s[e]);for(const i in n)t[i]=n[i]}return t}function Mm(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Vd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const ym={clone:ys,merge:We};var Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Sn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wd extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new I,xh=new gt,vh=new gt;class Oe extends Wd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,xh,vh),e.subVectors(vh,xh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(nr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ss=-90,rs=1;class Am extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Oe(ss,rs,t,e);i.layers=this.layers,this.add(i);const r=new Oe(ss,rs,t,e);r.layers=this.layers,this.add(r);const a=new Oe(ss,rs,t,e);a.layers=this.layers,this.add(a);const o=new Oe(ss,rs,t,e);o.layers=this.layers,this.add(o);const c=new Oe(ss,rs,t,e);c.layers=this.layers,this.add(c);const l=new Oe(ss,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class jd extends Pe{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tm extends ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new jd(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rn(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:yi});r.uniforms.tEquirect.value=e;const a=new ae(i,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=sn),new Am(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const ao=new I,wm=new I,Rm=new Ht;class Ui{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ao.subVectors(n,e).cross(wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ao),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rm.getNormalMatrix(t),i=this.coplanarPoint(ao).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Un,Br=new I;class ll{constructor(t=new Ui,e=new Ui,n=new Ui,i=new Ui,r=new Ui,a=new Ui){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],_=i[10],g=i[11],p=i[12],x=i[13],v=i[14],b=i[15];if(n[0].setComponents(c-r,f-l,g-d,b-p).normalize(),n[1].setComponents(c+r,f+l,g+d,b+p).normalize(),n[2].setComponents(c+a,f+h,g+m,b+x).normalize(),n[3].setComponents(c-a,f-h,g-m,b-x).normalize(),n[4].setComponents(c-o,f-u,g-_,b-v).normalize(),e===ti)n[5].setComponents(c+o,f+u,g+_,b+v).normalize();else if(e===va)n[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Br.x=i.normal.x>0?t.max.x:t.min.x,Br.y=i.normal.y>0?t.max.y:t.min.y,Br.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xd(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Cm(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const _=u[d];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class In extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,f=e/c,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const x=p*f-a;for(let v=0;v<l;v++){const b=v*u-r;m.push(b,-x,0),_.push(0,0,1),g.push(v/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const v=x+l*p,b=x+l*(p+1),P=x+1+l*(p+1),A=x+1+l*p;d.push(v,b,A),d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.width,t.height,t.widthSegments,t.heightSegments)}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,tg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,yg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Rg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,p0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,O0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,$0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,J0=`#define PHONG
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
}`,Q0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Z0=`#define STANDARD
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
}`,t_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,e_=`#define TOON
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
}`,n_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,i_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,o_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Im,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:km,aomap_fragment:Um,aomap_pars_fragment:Om,batching_pars_vertex:Fm,batching_vertex:Bm,begin_vertex:zm,beginnormal_vertex:Gm,bsdfs:Hm,iridescence_fragment:Vm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Km,color_pars_fragment:$m,color_pars_vertex:Jm,color_vertex:Qm,common:Zm,cube_uv_reflection_fragment:tg,defaultnormal_vertex:eg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:ag,colorspace_pars_fragment:og,envmap_fragment:cg,envmap_common_pars_fragment:lg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:yg,envmap_vertex:dg,fog_vertex:fg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:bg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:vg,lights_pars_begin:Mg,lights_toon_fragment:Sg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Tg,lights_physical_fragment:wg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Lg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:kg,map_fragment:Ug,map_pars_fragment:Og,map_particle_fragment:Fg,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Hg,morphcolor_vertex:Vg,morphnormal_vertex:Wg,morphtarget_pars_vertex:jg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:Kg,normal_pars_vertex:$g,normal_vertex:Jg,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:c0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:_0,skinnormal_vertex:b0,specularmap_fragment:x0,specularmap_pars_fragment:v0,tonemapping_fragment:M0,tonemapping_pars_fragment:y0,transmission_fragment:S0,transmission_pars_fragment:E0,uv_pars_fragment:A0,uv_pars_vertex:T0,uv_vertex:w0,worldpos_vertex:R0,background_vert:C0,background_frag:P0,backgroundCube_vert:L0,backgroundCube_frag:I0,cube_vert:D0,cube_frag:N0,depth_vert:k0,depth_frag:U0,distanceRGBA_vert:O0,distanceRGBA_frag:F0,equirect_vert:B0,equirect_frag:z0,linedashed_vert:G0,linedashed_frag:H0,meshbasic_vert:V0,meshbasic_frag:W0,meshlambert_vert:j0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:Y0,meshnormal_vert:K0,meshnormal_frag:$0,meshphong_vert:J0,meshphong_frag:Q0,meshphysical_vert:Z0,meshphysical_frag:t_,meshtoon_vert:e_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:a_,sprite_vert:o_,sprite_frag:c_},ht={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Pn={basic:{uniforms:We([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:We([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new dt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:We([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:We([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:We([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new dt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:We([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:We([ht.points,ht.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:We([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:We([ht.common,ht.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:We([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:We([ht.sprite,ht.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:We([ht.common,ht.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:We([ht.lights,ht.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Pn.physical={uniforms:We([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const zr={r:0,b:0,g:0},Ci=new En,l_=new kt;function h_(s,t,e,n,i,r,a){const o=new dt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const b=m(x);b===null?p(o,c):b&&b.isColor&&(p(b,1),v=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,v){const b=m(v);b&&(b.isCubeTexture||b.mapping===wa)?(h===void 0&&(h=new ae(new rn(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ys(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ci.copy(v.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(Ci)),h.material.toneMapped=Jt.getTransfer(b.colorSpace)!==ue,(u!==b||f!==b.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ae(new In(2,2),new Nn({name:"BackgroundMaterial",uniforms:ys(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(b.colorSpace)!==ue,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(zr,Vd(s)),n.buffers.color.setClear(zr.r,zr.g,zr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:_,addToRenderList:g}}function u_(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(y,S,w,L,k){let U=!1;const H=u(L,w,S);r!==H&&(r=H,l(r.object)),U=d(y,L,w,k),U&&m(y,L,w,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(y,S,w,L),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,S,w){const L=w.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let U=k[S.id];U===void 0&&(U={},k[S.id]=U);let H=U[L];return H===void 0&&(H=f(c()),U[L]=H),H}function f(y){const S=[],w=[],L=[];for(let k=0;k<e;k++)S[k]=0,w[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:w,attributeDivisors:L,object:y,attributes:{},index:null}}function d(y,S,w,L){const k=r.attributes,U=S.attributes;let H=0;const W=w.getAttributes();for(const B in W)if(W[B].location>=0){const nt=k[B];let ft=U[B];if(ft===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),nt===void 0||nt.attribute!==ft||ft&&nt.data!==ft.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function m(y,S,w,L){const k={},U=S.attributes;let H=0;const W=w.getAttributes();for(const B in W)if(W[B].location>=0){let nt=U[B];nt===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const ft={};ft.attribute=nt,nt&&nt.data&&(ft.data=nt.data),k[B]=ft,H++}r.attributes=k,r.attributesNum=H,r.index=L}function _(){const y=r.newAttributes;for(let S=0,w=y.length;S<w;S++)y[S]=0}function g(y){p(y,0)}function p(y,S){const w=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;w[y]=1,L[y]===0&&(s.enableVertexAttribArray(y),L[y]=1),k[y]!==S&&(s.vertexAttribDivisor(y,S),k[y]=S)}function x(){const y=r.newAttributes,S=r.enabledAttributes;for(let w=0,L=S.length;w<L;w++)S[w]!==y[w]&&(s.disableVertexAttribArray(w),S[w]=0)}function v(y,S,w,L,k,U,H){H===!0?s.vertexAttribIPointer(y,S,w,k,U):s.vertexAttribPointer(y,S,w,L,k,U)}function b(y,S,w,L){_();const k=L.attributes,U=w.getAttributes(),H=S.defaultAttributeValues;for(const W in U){const B=U[W];if(B.location>=0){let et=k[W];if(et===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){const nt=et.normalized,ft=et.itemSize,Rt=t.get(et);if(Rt===void 0)continue;const Ut=Rt.buffer,q=Rt.type,st=Rt.bytesPerElement,at=q===s.INT||q===s.UNSIGNED_INT||et.gpuType===Zc;if(et.isInterleavedBufferAttribute){const tt=et.data,xt=tt.stride,Mt=et.offset;if(tt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<B.locationSize;Nt++)p(B.location+Nt,tt.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Nt=0;Nt<B.locationSize;Nt++)g(B.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,Ut);for(let Nt=0;Nt<B.locationSize;Nt++)v(B.location+Nt,ft/B.locationSize,q,nt,xt*st,(Mt+ft/B.locationSize*Nt)*st,at)}else{if(et.isInstancedBufferAttribute){for(let tt=0;tt<B.locationSize;tt++)p(B.location+tt,et.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let tt=0;tt<B.locationSize;tt++)g(B.location+tt);s.bindBuffer(s.ARRAY_BUFFER,Ut);for(let tt=0;tt<B.locationSize;tt++)v(B.location+tt,ft/B.locationSize,q,nt,ft*st,ft/B.locationSize*tt*st,at)}}else if(H!==void 0){const nt=H[W];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(B.location,nt);break;case 3:s.vertexAttrib3fv(B.location,nt);break;case 4:s.vertexAttrib4fv(B.location,nt);break;default:s.vertexAttrib1fv(B.location,nt)}}}}x()}function P(){C();for(const y in n){const S=n[y];for(const w in S){const L=S[w];for(const k in L)h(L[k].object),delete L[k];delete S[w]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const S=n[y.id];for(const w in S){const L=S[w];for(const k in L)h(L[k].object),delete L[k];delete S[w]}delete n[y.id]}function E(y){for(const S in n){const w=n[S];if(w[y.id]===void 0)continue;const L=w[y.id];for(const k in L)h(L[k].object),delete L[k];delete w[y.id]}}function C(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function d_(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function f_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==hn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const C=E===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ri&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==vn&&!C)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:P,maxSamples:A}}function p_(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ui,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{const x=r?0:n,v=x*4;let b=p.clippingState||null;c.value=b,b=h(m,f,v,d);for(let P=0;P!==v;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=d+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,b=d;v!==_;++v,b+=4)a.copy(u[v]).applyMatrix4(x,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function m_(s){let t=new WeakMap;function e(a,o){return o===sc?a.mapping=_s:o===rc&&(a.mapping=bs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===sc||o===rc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Tm(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class hl extends Wd{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ls=4,Mh=[.125,.215,.35,.446,.526,.582],Bi=20,oo=new hl,yh=new dt;let co=null,lo=0,ho=0,uo=!1;const Oi=(1+Math.sqrt(5))/2,as=1/Oi,Sh=[new I(-Oi,as,0),new I(Oi,as,0),new I(-as,0,Oi),new I(as,0,Oi),new I(0,Oi,-as),new I(0,Oi,as),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Eh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){co=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(co,lo,ho),this._renderer.xr.enabled=uo,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),co=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:_r,format:hn,colorSpace:Ye,depthBuffer:!1},i=Ah(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g_(r)),this._blurMaterial=__(r,t,e)}return i}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,oo)}_sceneToCubeUV(t,e,n,i){const o=new Oe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(yh),h.toneMapping=Si,h.autoClear=!1;const d=new Ue({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new ae(new rn,d);let _=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(yh),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const v=this._cubeSize;Gr(i,x*v,p>2?v:0,v,v),h.setRenderTarget(i),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===_s||t.mapping===bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Gr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,oo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sh[(i-r-1)%Sh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ae(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Bi;g>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);const p=[];let x=0;for(let E=0;E<Bi;++E){const C=E/_,M=Math.exp(-C*C/2);p.push(M),E===0?x+=M:E<g&&(x+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;const b=this._sizeLods[i],P=3*b*(i>v-ls?i-v+ls:0),A=4*(this._cubeSize-b);Gr(e,P,A,3*b,2*b),c.setRenderTarget(e),c.render(u,oo)}}function g_(s){const t=[],e=[],n=[];let i=s;const r=s-ls+1+Mh.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-ls?c=Mh[a-s+ls-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*d),v=new Float32Array(g*m*d),b=new Float32Array(p*m*d);for(let A=0;A<d;A++){const E=A%3*2/3-1,C=A>2?0:-1,M=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];x.set(M,_*m*A),v.set(f,g*m*A);const y=[A,A,A,A,A,A];b.set(y,p*m*A)}const P=new ve;P.setAttribute("position",new fe(x,_)),P.setAttribute("uv",new fe(v,g)),P.setAttribute("faceIndex",new fe(b,p)),t.push(P),i>ls&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ah(s,t,e){const n=new ji(s,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function __(s,t,e){const n=new Float32Array(Bi),i=new I(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Th(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function wh(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ul(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function b_(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===sc||c===rc,h=c===_s||c===bs;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Eh(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Eh(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function x_(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function v_(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const _=f.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const m in f)t.update(f[m],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const _=d[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],s.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,m=u.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let v=0,b=x.length;v<b;v+=3){const P=x[v+0],A=x[v+1],E=x[v+2];f.push(P,A,A,E,E,P)}}else if(m!==void 0){const x=m.array;_=m.version;for(let v=0,b=x.length/3-1;v<b;v+=3){const P=v+0,A=v+1,E=v+2;f.push(P,A,A,E,E,P)}}else return;const g=new(Ud(f)?Hd:Gd)(f,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function M_(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*_[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function y_(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function S_(s,t,e){const n=new WeakMap,i=new ie;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let P=o.attributes.position.count*b,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const E=new Float32Array(P*A*4*u),C=new Fd(E,P,A,u);C.type=vn,C.needsUpdate=!0;const M=b*4;for(let S=0;S<u;S++){const w=p[S],L=x[S],k=v[S],U=P*A*4*S;for(let H=0;H<w.count;H++){const W=H*M;m===!0&&(i.fromBufferAttribute(w,H),E[U+W+0]=i.x,E[U+W+1]=i.y,E[U+W+2]=i.z,E[U+W+3]=0),_===!0&&(i.fromBufferAttribute(L,H),E[U+W+4]=i.x,E[U+W+5]=i.y,E[U+W+6]=i.z,E[U+W+7]=0),g===!0&&(i.fromBufferAttribute(k,H),E[U+W+8]=i.x,E[U+W+9]=i.y,E[U+W+10]=i.z,E[U+W+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new gt(P,A)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function E_(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class qd extends Pe{constructor(t,e,n,i,r,a,o,c,l,h=ds){if(h!==ds&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=Wi),n===void 0&&h===vs&&(n=xs),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=c!==void 0?c:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Yd=new Pe,Rh=new qd(1,1),Kd=new Fd,$d=new hm,Jd=new jd,Ch=[],Ph=[],Lh=new Float32Array(16),Ih=new Float32Array(9),Dh=new Float32Array(4);function Rs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ch[i];if(r===void 0&&(r=new Float32Array(i),Ch[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ie(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Pa(s,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function A_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function T_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Ie(e,t)}}function w_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Ie(e,t)}}function R_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Ie(e,t)}}function C_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Dh.set(n),s.uniformMatrix2fv(this.addr,!1,Dh),Ie(e,n)}}function P_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Ih.set(n),s.uniformMatrix3fv(this.addr,!1,Ih),Ie(e,n)}}function L_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Lh.set(n),s.uniformMatrix4fv(this.addr,!1,Lh),Ie(e,n)}}function I_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function D_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Ie(e,t)}}function N_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Ie(e,t)}}function k_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Ie(e,t)}}function U_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function O_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Ie(e,t)}}function F_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Ie(e,t)}}function B_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Ie(e,t)}}function z_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Rh.compareFunction=kd,r=Rh):r=Yd,e.setTexture2D(t||r,i)}function G_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||$d,i)}function H_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Jd,i)}function V_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Kd,i)}function W_(s){switch(s){case 5126:return A_;case 35664:return T_;case 35665:return w_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return I_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return k_;case 5125:return U_;case 36294:return O_;case 36295:return F_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return V_}}function j_(s,t){s.uniform1fv(this.addr,t)}function X_(s,t){const e=Rs(t,this.size,2);s.uniform2fv(this.addr,e)}function q_(s,t){const e=Rs(t,this.size,3);s.uniform3fv(this.addr,e)}function Y_(s,t){const e=Rs(t,this.size,4);s.uniform4fv(this.addr,e)}function K_(s,t){const e=Rs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $_(s,t){const e=Rs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function J_(s,t){const e=Rs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Q_(s,t){s.uniform1iv(this.addr,t)}function Z_(s,t){s.uniform2iv(this.addr,t)}function tb(s,t){s.uniform3iv(this.addr,t)}function eb(s,t){s.uniform4iv(this.addr,t)}function nb(s,t){s.uniform1uiv(this.addr,t)}function ib(s,t){s.uniform2uiv(this.addr,t)}function sb(s,t){s.uniform3uiv(this.addr,t)}function rb(s,t){s.uniform4uiv(this.addr,t)}function ab(s,t,e){const n=this.cache,i=t.length,r=Pa(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Yd,r[a])}function ob(s,t,e){const n=this.cache,i=t.length,r=Pa(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||$d,r[a])}function cb(s,t,e){const n=this.cache,i=t.length,r=Pa(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Jd,r[a])}function lb(s,t,e){const n=this.cache,i=t.length,r=Pa(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Kd,r[a])}function hb(s){switch(s){case 5126:return j_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return K_;case 35675:return $_;case 35676:return J_;case 5124:case 35670:return Q_;case 35667:case 35671:return Z_;case 35668:case 35672:return tb;case 35669:case 35673:return eb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return lb}}class ub{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W_(e.type)}}class db{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hb(e.type)}}class fb{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function Nh(s,t){s.seq.push(t),s.map[t.id]=t}function pb(s,t,e){const n=s.name,i=n.length;for(fo.lastIndex=0;;){const r=fo.exec(n),a=fo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Nh(e,l===void 0?new ub(o,s,t):new db(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new fb(o),Nh(e,u)),e=u}}}class ga{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);pb(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function kh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const mb=37297;let gb=0;function _b(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Uh=new Ht;function bb(s){Jt._getMatrix(Uh,Jt.workingColorSpace,s);const t=`mat3( ${Uh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Ra:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Oh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+_b(s.getShaderSource(t),a)}else return i}function xb(s,t){const e=bb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vb(s,t){let e;switch(t){case vp:e="Linear";break;case Mp:e="Reinhard";break;case yp:e="Cineon";break;case Sp:e="ACESFilmic";break;case Ap:e="AgX";break;case Tp:e="Neutral";break;case Ep:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Hr=new I;function Mb(){Jt.getLuminanceCoefficients(Hr);const s=Hr.x.toFixed(4),t=Hr.y.toFixed(4),e=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function Sb(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Eb(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Qs(s){return s!==""}function Fh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(s){return s.replace(Ab,wb)}const Tb=new Map;function wb(s,t){let e=Vt[t];if(e===void 0){const n=Tb.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nc(e)}const Rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(s){return s.replace(Rb,Cb)}function Cb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gh(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Pb(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===yd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Lb(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case _s:case bs:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ib(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function Db(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Qc:t="ENVMAP_BLENDING_MULTIPLY";break;case bp:t="ENVMAP_BLENDING_MIX";break;case xp:t="ENVMAP_BLENDING_ADD";break}return t}function Nb(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kb(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Pb(e),l=Lb(e),h=Ib(e),u=Db(e),f=Nb(e),d=yb(e),m=Sb(r),_=i.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(g=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Si?vb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,xb("linearToOutputTexel",e.outputColorSpace),Mb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),a=Nc(a),a=Fh(a,e),a=Bh(a,e),o=Nc(o),o=Fh(o,e),o=Bh(o,e),a=zh(a),o=zh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+g+a,b=x+p+o,P=kh(i,i.VERTEX_SHADER,v),A=kh(i,i.FRAGMENT_SHADER,b);i.attachShader(_,P),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(S){if(s.debug.checkShaderErrors){const w=i.getProgramInfoLog(_).trim(),L=i.getShaderInfoLog(P).trim(),k=i.getShaderInfoLog(A).trim();let U=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,P,A);else{const W=Oh(i,P,"vertex"),B=Oh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+w+`
`+W+`
`+B)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(L===""||k==="")&&(H=!1);H&&(S.diagnostics={runnable:U,programLog:w,vertexShader:{log:L,prefix:g},fragmentShader:{log:k,prefix:p}})}i.deleteShader(P),i.deleteShader(A),C=new ga(i,_),M=Eb(i,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,mb)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gb++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let Ub=0;class Ob{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Fb(t),e.set(t,n)),n}}class Fb{constructor(t){this.id=Ub++,this.code=t,this.usedTimes=0}}function Bb(s,t,e,n,i,r,a){const o=new Bd,c=new Ob,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,S,w,L){const k=w.fog,U=L.geometry,H=M.isMeshStandardMaterial?w.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),B=W&&W.mapping===wa?W.image.height:null,et=m[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const nt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ft=nt!==void 0?nt.length:0;let Rt=0;U.morphAttributes.position!==void 0&&(Rt=1),U.morphAttributes.normal!==void 0&&(Rt=2),U.morphAttributes.color!==void 0&&(Rt=3);let Ut,q,st,at;if(et){const Bt=Pn[et];Ut=Bt.vertexShader,q=Bt.fragmentShader}else Ut=M.vertexShader,q=M.fragmentShader,c.update(M),st=c.getVertexShaderID(M),at=c.getFragmentShaderID(M);const tt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Mt=L.isInstancedMesh===!0,Nt=L.isBatchedMesh===!0,Yt=!!M.map,Wt=!!M.matcap,$t=!!W,O=!!M.aoMap,Ke=!!M.lightMap,zt=!!M.bumpMap,Kt=!!M.normalMap,Lt=!!M.displacementMap,he=!!M.emissiveMap,Ct=!!M.metalnessMap,D=!!M.roughnessMap,T=M.anisotropy>0,V=M.clearcoat>0,Q=M.dispersion>0,Z=M.iridescence>0,J=M.sheen>0,St=M.transmission>0,lt=T&&!!M.anisotropyMap,_t=V&&!!M.clearcoatMap,yt=V&&!!M.clearcoatNormalMap,it=V&&!!M.clearcoatRoughnessMap,bt=Z&&!!M.iridescenceMap,Pt=Z&&!!M.iridescenceThicknessMap,Dt=J&&!!M.sheenColorMap,vt=J&&!!M.sheenRoughnessMap,jt=!!M.specularMap,Ft=!!M.specularColorMap,K=!!M.specularIntensityMap,N=St&&!!M.transmissionMap,Y=St&&!!M.thicknessMap,G=!!M.gradientMap,$=!!M.alphaMap,rt=M.alphaTest>0,ct=!!M.alphaHash,It=!!M.extensions;let ee=Si;M.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ee=s.toneMapping);const xe={shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:Ut,fragmentShader:q,defines:M.defines,customVertexShaderID:st,customFragmentShaderID:at,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&L._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&L.instanceColor!==null,instancingMorph:Mt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?s.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ye,alphaToCoverage:!!M.alphaToCoverage,map:Yt,matcap:Wt,envMap:$t,envMapMode:$t&&W.mapping,envMapCubeUVHeight:B,aoMap:O,lightMap:Ke,bumpMap:zt,normalMap:Kt,displacementMap:f&&Lt,emissiveMap:he,normalMapObjectSpace:Kt&&M.normalMapType===Ip,normalMapTangentSpace:Kt&&M.normalMapType===al,metalnessMap:Ct,roughnessMap:D,anisotropy:T,anisotropyMap:lt,clearcoat:V,clearcoatMap:_t,clearcoatNormalMap:yt,clearcoatRoughnessMap:it,dispersion:Q,iridescence:Z,iridescenceMap:bt,iridescenceThicknessMap:Pt,sheen:J,sheenColorMap:Dt,sheenRoughnessMap:vt,specularMap:jt,specularColorMap:Ft,specularIntensityMap:K,transmission:St,transmissionMap:N,thicknessMap:Y,gradientMap:G,opaque:M.transparent===!1&&M.blending===Hi&&M.alphaToCoverage===!1,alphaMap:$,alphaTest:rt,alphaHash:ct,combine:M.combine,mapUv:Yt&&_(M.map.channel),aoMapUv:O&&_(M.aoMap.channel),lightMapUv:Ke&&_(M.lightMap.channel),bumpMapUv:zt&&_(M.bumpMap.channel),normalMapUv:Kt&&_(M.normalMap.channel),displacementMapUv:Lt&&_(M.displacementMap.channel),emissiveMapUv:he&&_(M.emissiveMap.channel),metalnessMapUv:Ct&&_(M.metalnessMap.channel),roughnessMapUv:D&&_(M.roughnessMap.channel),anisotropyMapUv:lt&&_(M.anisotropyMap.channel),clearcoatMapUv:_t&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:yt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(M.sheenRoughnessMap.channel),specularMapUv:jt&&_(M.specularMap.channel),specularColorMapUv:Ft&&_(M.specularColorMap.channel),specularIntensityMapUv:K&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:Y&&_(M.thicknessMap.channel),alphaMapUv:$&&_(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Kt||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Yt||$),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:ee,decodeVideoTexture:Yt&&M.map.isVideoTexture===!0&&Jt.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:he&&M.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===je,flipSided:M.side===Xe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:It&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&M.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const S in M.defines)y.push(S),y.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(x(y,M),v(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function x(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){const y=m[M.type];let S;if(y){const w=Pn[y];S=ym.clone(w.uniforms)}else S=M.uniforms;return S}function P(M,y){let S;for(let w=0,L=h.length;w<L;w++){const k=h[w];if(k.cacheKey===y){S=k,++S.usedTimes;break}}return S===void 0&&(S=new kb(s,y,M,r),h.push(S)),S}function A(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:C}}function zb(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Gb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Hh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Vh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,m,_,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function o(u,f,d,m,_,g){const p=a(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,m,_,g){const p=a(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Gb),n.length>1&&n.sort(f||Hh),i.length>1&&i.sort(f||Hh)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Hb(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Vh,s.set(n,[a])):i>=r.length?(a=new Vh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Vb(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new dt};break;case"SpotLight":e={position:new I,direction:new I,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Wb(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let jb=0;function Xb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function qb(s){const t=new Vb,e=Wb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new kt,a=new kt;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,x=0,v=0,b=0,P=0,A=0,E=0;l.sort(Xb);for(let M=0,y=l.length;M<y;M++){const S=l[M],w=S.color,L=S.intensity,k=S.distance,U=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=w.r*L,u+=w.g*L,f+=w.b*L;else if(S.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(S.sh.coefficients[H],L);E++}else if(S.isDirectionalLight){const H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const W=S.shadow,B=e.get(S);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=S.shadow.matrix,x++}n.directional[d]=H,d++}else if(S.isSpotLight){const H=t.get(S);H.position.setFromMatrixPosition(S.matrixWorld),H.color.copy(w).multiplyScalar(L),H.distance=k,H.coneCos=Math.cos(S.angle),H.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),H.decay=S.decay,n.spot[_]=H;const W=S.shadow;if(S.map&&(n.spotLightMap[P]=S.map,P++,W.updateMatrices(S),S.castShadow&&A++),n.spotLightMatrix[_]=W.matrix,S.castShadow){const B=e.get(S);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=U,b++}_++}else if(S.isRectAreaLight){const H=t.get(S);H.color.copy(w).multiplyScalar(L),H.halfWidth.set(S.width*.5,0,0),H.halfHeight.set(0,S.height*.5,0),n.rectArea[g]=H,g++}else if(S.isPointLight){const H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),H.distance=S.distance,H.decay=S.decay,S.castShadow){const W=S.shadow,B=e.get(S);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=S.shadow.matrix,v++}n.point[m]=H,m++}else if(S.isHemisphereLight){const H=t.get(S);H.skyColor.copy(S.color).multiplyScalar(L),H.groundColor.copy(S.groundColor).multiplyScalar(L),n.hemi[p]=H,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==v||C.numSpotShadows!==b||C.numSpotMaps!==P||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,C.directionalLength=d,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=v,C.numSpotShadows=b,C.numSpotMaps=P,C.numLightProbes=E,n.version=jb++)}function c(l,h){let u=0,f=0,d=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const v=l[p];if(v.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),u++}else if(v.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),d++}else if(v.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function Wh(s){const t=new qb(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Yb(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Wh(s),t.set(i,[o])):r>=a.length?(o=new Wh(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Kb extends Sn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $b extends Sn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Zb(s,t,e){let n=new ll;const i=new gt,r=new gt,a=new ie,o=new Kb({depthPacking:Lp}),c=new $b,l={},h=e.maxTextureSize,u={[si]:Xe,[Xe]:si,[je]:je},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Jb,fragmentShader:Qb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new ve;m.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ae(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Md;let p=this.type;this.render=function(A,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const M=s.getRenderTarget(),y=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),w=s.state;w.setBlending(yi),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const L=p!==Kn&&this.type===Kn,k=p===Kn&&this.type!==Kn;for(let U=0,H=A.length;U<H;U++){const W=A[U],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const et=B.getFrameExtents();if(i.multiply(et),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/et.x),i.x=r.x*et.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/et.y),i.y=r.y*et.y,B.mapSize.y=r.y)),B.map===null||L===!0||k===!0){const ft=this.type!==Kn?{minFilter:qe,magFilter:qe}:{};B.map!==null&&B.map.dispose(),B.map=new ji(i.x,i.y,ft),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const nt=B.getViewportCount();for(let ft=0;ft<nt;ft++){const Rt=B.getViewport(ft);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),w.viewport(a),B.updateMatrices(W,ft),n=B.getFrustum(),b(E,C,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===Kn&&x(B,C),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(M,y,S)};function x(A,E){const C=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ji(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,C,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,C,d,_,null)}function v(A,E,C,M){let y=null;const S=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)y=S;else if(y=C.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const w=y.uuid,L=E.uuid;let k=l[w];k===void 0&&(k={},l[w]=k);let U=k[L];U===void 0&&(U=y.clone(),k[L]=U,E.addEventListener("dispose",P)),y=U}if(y.visible=E.visible,y.wireframe=E.wireframe,M===Kn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const w=s.properties.get(y);w.light=C}return y}function b(A,E,C,M,y){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Kn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const L=t.update(A),k=A.material;if(Array.isArray(k)){const U=L.groups;for(let H=0,W=U.length;H<W;H++){const B=U[H],et=k[B.materialIndex];if(et&&et.visible){const nt=v(A,et,M,y);A.onBeforeShadow(s,A,E,C,L,nt,B),s.renderBufferDirect(C,null,L,nt,A,B),A.onAfterShadow(s,A,E,C,L,nt,B)}}}else if(k.visible){const U=v(A,k,M,y);A.onBeforeShadow(s,A,E,C,L,U,null),s.renderBufferDirect(C,null,L,U,A,null),A.onAfterShadow(s,A,E,C,L,U,null)}}const w=A.children;for(let L=0,k=w.length;L<k;L++)b(w[L],E,C,M,y)}function P(A){A.target.removeEventListener("dispose",P);for(const C in l){const M=l[C],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const tx={[Jo]:Qo,[Zo]:nc,[tc]:ic,[gs]:ec,[Qo]:Jo,[nc]:Zo,[ic]:tc,[ec]:gs};function ex(s,t){function e(){let N=!1;const Y=new ie;let G=null;const $=new ie(0,0,0,0);return{setMask:function(rt){G!==rt&&!N&&(s.colorMask(rt,rt,rt,rt),G=rt)},setLocked:function(rt){N=rt},setClear:function(rt,ct,It,ee,xe){xe===!0&&(rt*=ee,ct*=ee,It*=ee),Y.set(rt,ct,It,ee),$.equals(Y)===!1&&(s.clearColor(rt,ct,It,ee),$.copy(Y))},reset:function(){N=!1,G=null,$.set(-1,0,0,0)}}}function n(){let N=!1,Y=!1,G=null,$=null,rt=null;return{setReversed:function(ct){if(Y!==ct){const It=t.get("EXT_clip_control");Y?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const ee=rt;rt=null,this.setClear(ee)}Y=ct},getReversed:function(){return Y},setTest:function(ct){ct?tt(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(ct){G!==ct&&!N&&(s.depthMask(ct),G=ct)},setFunc:function(ct){if(Y&&(ct=tx[ct]),$!==ct){switch(ct){case Jo:s.depthFunc(s.NEVER);break;case Qo:s.depthFunc(s.ALWAYS);break;case Zo:s.depthFunc(s.LESS);break;case gs:s.depthFunc(s.LEQUAL);break;case tc:s.depthFunc(s.EQUAL);break;case ec:s.depthFunc(s.GEQUAL);break;case nc:s.depthFunc(s.GREATER);break;case ic:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=ct}},setLocked:function(ct){N=ct},setClear:function(ct){rt!==ct&&(Y&&(ct=1-ct),s.clearDepth(ct),rt=ct)},reset:function(){N=!1,G=null,$=null,rt=null,Y=!1}}}function i(){let N=!1,Y=null,G=null,$=null,rt=null,ct=null,It=null,ee=null,xe=null;return{setTest:function(Bt){N||(Bt?tt(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(Bt){Y!==Bt&&!N&&(s.stencilMask(Bt),Y=Bt)},setFunc:function(Bt,be,we){(G!==Bt||$!==be||rt!==we)&&(s.stencilFunc(Bt,be,we),G=Bt,$=be,rt=we)},setOp:function(Bt,be,we){(ct!==Bt||It!==be||ee!==we)&&(s.stencilOp(Bt,be,we),ct=Bt,It=be,ee=we)},setLocked:function(Bt){N=Bt},setClear:function(Bt){xe!==Bt&&(s.clearStencil(Bt),xe=Bt)},reset:function(){N=!1,Y=null,G=null,$=null,rt=null,ct=null,It=null,ee=null,xe=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,v=null,b=null,P=null,A=null,E=new dt(0,0,0),C=0,M=!1,y=null,S=null,w=null,L=null,k=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,W=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=W>=2);let et=null,nt={};const ft=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),Ut=new ie().fromArray(ft),q=new ie().fromArray(Rt);function st(N,Y,G,$){const rt=new Uint8Array(4),ct=s.createTexture();s.bindTexture(N,ct),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<G;It++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(Y+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return ct}const at={};at[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(s.DEPTH_TEST),a.setFunc(gs),zt(!1),Kt(jl),tt(s.CULL_FACE),O(yi);function tt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function xt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Mt(N,Y){return u[N]!==Y?(s.bindFramebuffer(N,Y),u[N]=Y,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Y),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Y),!0):!1}function Nt(N,Y){let G=d,$=!1;if(N){G=f.get(Y),G===void 0&&(G=[],f.set(Y,G));const rt=N.textures;if(G.length!==rt.length||G[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,It=rt.length;ct<It;ct++)G[ct]=s.COLOR_ATTACHMENT0+ct;G.length=rt.length,$=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,$=!0);$&&s.drawBuffers(G)}function Yt(N){return m!==N?(s.useProgram(N),m=N,!0):!1}const Wt={[Fi]:s.FUNC_ADD,[ep]:s.FUNC_SUBTRACT,[np]:s.FUNC_REVERSE_SUBTRACT};Wt[ip]=s.MIN,Wt[sp]=s.MAX;const $t={[rp]:s.ZERO,[ap]:s.ONE,[op]:s.SRC_COLOR,[Ko]:s.SRC_ALPHA,[fp]:s.SRC_ALPHA_SATURATE,[up]:s.DST_COLOR,[lp]:s.DST_ALPHA,[cp]:s.ONE_MINUS_SRC_COLOR,[$o]:s.ONE_MINUS_SRC_ALPHA,[dp]:s.ONE_MINUS_DST_COLOR,[hp]:s.ONE_MINUS_DST_ALPHA,[pp]:s.CONSTANT_COLOR,[mp]:s.ONE_MINUS_CONSTANT_COLOR,[gp]:s.CONSTANT_ALPHA,[_p]:s.ONE_MINUS_CONSTANT_ALPHA};function O(N,Y,G,$,rt,ct,It,ee,xe,Bt){if(N===yi){_===!0&&(xt(s.BLEND),_=!1);return}if(_===!1&&(tt(s.BLEND),_=!0),N!==tp){if(N!==g||Bt!==M){if((p!==Fi||b!==Fi)&&(s.blendEquation(s.FUNC_ADD),p=Fi,b=Fi),Bt)switch(N){case Hi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yo:s.blendFunc(s.ONE,s.ONE);break;case Xl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ql:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ql:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,v=null,P=null,A=null,E.set(0,0,0),C=0,g=N,M=Bt}return}rt=rt||Y,ct=ct||G,It=It||$,(Y!==p||rt!==b)&&(s.blendEquationSeparate(Wt[Y],Wt[rt]),p=Y,b=rt),(G!==x||$!==v||ct!==P||It!==A)&&(s.blendFuncSeparate($t[G],$t[$],$t[ct],$t[It]),x=G,v=$,P=ct,A=It),(ee.equals(E)===!1||xe!==C)&&(s.blendColor(ee.r,ee.g,ee.b,xe),E.copy(ee),C=xe),g=N,M=!1}function Ke(N,Y){N.side===je?xt(s.CULL_FACE):tt(s.CULL_FACE);let G=N.side===Xe;Y&&(G=!G),zt(G),N.blending===Hi&&N.transparent===!1?O(yi):O(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const $=N.stencilWrite;o.setTest($),$&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),he(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(N){y!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),y=N)}function Kt(N){N!==Qf?(tt(s.CULL_FACE),N!==S&&(N===jl?s.cullFace(s.BACK):N===Zf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),S=N}function Lt(N){N!==w&&(H&&s.lineWidth(N),w=N)}function he(N,Y,G){N?(tt(s.POLYGON_OFFSET_FILL),(L!==Y||k!==G)&&(s.polygonOffset(Y,G),L=Y,k=G)):xt(s.POLYGON_OFFSET_FILL)}function Ct(N){N?tt(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function D(N){N===void 0&&(N=s.TEXTURE0+U-1),et!==N&&(s.activeTexture(N),et=N)}function T(N,Y,G){G===void 0&&(et===null?G=s.TEXTURE0+U-1:G=et);let $=nt[G];$===void 0&&($={type:void 0,texture:void 0},nt[G]=$),($.type!==N||$.texture!==Y)&&(et!==G&&(s.activeTexture(G),et=G),s.bindTexture(N,Y||at[N]),$.type=N,$.texture=Y)}function V(){const N=nt[et];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(N){Ut.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Ut.copy(N))}function vt(N){q.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function jt(N,Y){let G=l.get(Y);G===void 0&&(G=new WeakMap,l.set(Y,G));let $=G.get(N);$===void 0&&($=s.getUniformBlockIndex(Y,N.name),G.set(N,$))}function Ft(N,Y){const $=l.get(Y).get(N);c.get(Y)!==$&&(s.uniformBlockBinding(Y,$,N.__bindingPointIndex),c.set(Y,$))}function K(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},et=null,nt={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,v=null,b=null,P=null,A=null,E=new dt(0,0,0),C=0,M=!1,y=null,S=null,w=null,L=null,k=null,Ut.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:xt,bindFramebuffer:Mt,drawBuffers:Nt,useProgram:Yt,setBlending:O,setMaterial:Ke,setFlipSided:zt,setCullFace:Kt,setLineWidth:Lt,setPolygonOffset:he,setScissorTest:Ct,activeTexture:D,bindTexture:T,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:Z,texImage2D:bt,texImage3D:Pt,updateUBOMapping:jt,uniformBlockBinding:Ft,texStorage2D:yt,texStorage3D:it,texSubImage2D:J,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:_t,scissor:Dt,viewport:vt,reset:K}}function jh(s,t,e,n){const i=nx(n);switch(e){case Rd:return s*t;case Pd:return s*t;case Ld:return s*t*2;case nl:return s*t/i.components*i.byteLength;case il:return s*t/i.components*i.byteLength;case Id:return s*t*2/i.components*i.byteLength;case sl:return s*t*2/i.components*i.byteLength;case Cd:return s*t*3/i.components*i.byteLength;case hn:return s*t*4/i.components*i.byteLength;case rl:return s*t*4/i.components*i.byteLength;case ua:case da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(s,16)*Math.max(t,8)/4;case ac:case cc:return Math.max(s,8)*Math.max(t,8)/2;case hc:case uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ma:case wc:case Rc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Dd:case Cc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Pc:case Lc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nx(s){switch(s){case ri:case Ad:return{byteLength:1,components:1};case lr:case Td:case _r:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Wi:case Zc:case vn:return{byteLength:4,components:1};case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ix(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return d?new OffscreenCanvas(D,T):dr("canvas")}function _(D,T,V){let Q=1;const Z=Ct(D);if((Z.width>V||Z.height>V)&&(Q=V/Math.max(Z.width,Z.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(Q*Z.width),St=Math.floor(Q*Z.height);u===void 0&&(u=m(J,St));const lt=T?m(J,St):u;return lt.width=J,lt.height=St,lt.getContext("2d").drawImage(D,0,0,J,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+J+"x"+St+")."),lt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){s.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(D,T,V,Q,Z=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=T;if(T===s.RED&&(V===s.FLOAT&&(J=s.R32F),V===s.HALF_FLOAT&&(J=s.R16F),V===s.UNSIGNED_BYTE&&(J=s.R8)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.R8UI),V===s.UNSIGNED_SHORT&&(J=s.R16UI),V===s.UNSIGNED_INT&&(J=s.R32UI),V===s.BYTE&&(J=s.R8I),V===s.SHORT&&(J=s.R16I),V===s.INT&&(J=s.R32I)),T===s.RG&&(V===s.FLOAT&&(J=s.RG32F),V===s.HALF_FLOAT&&(J=s.RG16F),V===s.UNSIGNED_BYTE&&(J=s.RG8)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RG8UI),V===s.UNSIGNED_SHORT&&(J=s.RG16UI),V===s.UNSIGNED_INT&&(J=s.RG32UI),V===s.BYTE&&(J=s.RG8I),V===s.SHORT&&(J=s.RG16I),V===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGB8UI),V===s.UNSIGNED_SHORT&&(J=s.RGB16UI),V===s.UNSIGNED_INT&&(J=s.RGB32UI),V===s.BYTE&&(J=s.RGB8I),V===s.SHORT&&(J=s.RGB16I),V===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),V===s.UNSIGNED_INT&&(J=s.RGBA32UI),V===s.BYTE&&(J=s.RGBA8I),V===s.SHORT&&(J=s.RGBA16I),V===s.INT&&(J=s.RGBA32I)),T===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),T===s.RGBA){const St=Z?Ra:Jt.getTransfer(Q);V===s.FLOAT&&(J=s.RGBA32F),V===s.HALF_FLOAT&&(J=s.RGBA16F),V===s.UNSIGNED_BYTE&&(J=St===ue?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(D,T){let V;return D?T===null||T===Wi||T===xs?V=s.DEPTH24_STENCIL8:T===vn?V=s.DEPTH32F_STENCIL8:T===lr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wi||T===xs?V=s.DEPTH_COMPONENT24:T===vn?V=s.DEPTH_COMPONENT32F:T===lr&&(V=s.DEPTH_COMPONENT16),V}function P(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==qe&&D.minFilter!==sn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){const T=D.target;T.removeEventListener("dispose",A),C(T),T.isVideoTexture&&h.delete(T)}function E(D){const T=D.target;T.removeEventListener("dispose",E),y(T)}function C(D){const T=n.get(D);if(T.__webglInit===void 0)return;const V=D.source,Q=f.get(V);if(Q){const Z=Q[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(D),Object.keys(Q).length===0&&f.delete(V)}n.remove(D)}function M(D){const T=n.get(D);s.deleteTexture(T.__webglTexture);const V=D.source,Q=f.get(V);delete Q[T.__cacheKey],a.memory.textures--}function y(D){const T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let Z=0;Z<T.__webglFramebuffer[Q].length;Z++)s.deleteFramebuffer(T.__webglFramebuffer[Q][Z]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=D.textures;for(let Q=0,Z=V.length;Q<Z;Q++){const J=n.get(V[Q]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[Q])}n.remove(D)}let S=0;function w(){S=0}function L(){const D=S;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),S+=1,D}function k(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function U(D,T){const V=n.get(D);if(D.isVideoTexture&&Lt(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){const Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,D,T);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function H(D,T){const V=n.get(D);if(D.version>0&&V.__version!==D.version){q(V,D,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function W(D,T){const V=n.get(D);if(D.version>0&&V.__version!==D.version){q(V,D,T);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function B(D,T){const V=n.get(D);if(D.version>0&&V.__version!==D.version){st(V,D,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}const et={[Vi]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[xa]:s.MIRRORED_REPEAT},nt={[qe]:s.NEAREST,[Ed]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[ha]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},ft={[Dp]:s.NEVER,[Bp]:s.ALWAYS,[Np]:s.LESS,[kd]:s.LEQUAL,[kp]:s.EQUAL,[Fp]:s.GEQUAL,[Up]:s.GREATER,[Op]:s.NOTEQUAL};function Rt(D,T){if(T.type===vn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===sn||T.magFilter===ha||T.magFilter===$s||T.magFilter===Zn||T.minFilter===sn||T.minFilter===ha||T.minFilter===$s||T.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,et[T.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,et[T.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,et[T.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,nt[T.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,nt[T.minFilter]),T.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qe||T.minFilter!==$s&&T.minFilter!==Zn||T.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ut(D,T){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",A));const Q=T.source;let Z=f.get(Q);Z===void 0&&(Z={},f.set(Q,Z));const J=k(T);if(J!==D.__cacheKey){Z[J]===void 0&&(Z[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Z[J].usedTimes++;const St=Z[D.__cacheKey];St!==void 0&&(Z[D.__cacheKey].usedTimes--,St.usedTimes===0&&M(T)),D.__cacheKey=J,D.__webglTexture=Z[J].texture}return V}function q(D,T,V){let Q=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=s.TEXTURE_3D);const Z=Ut(D,T),J=T.source;e.bindTexture(Q,D.__webglTexture,s.TEXTURE0+V);const St=n.get(J);if(J.version!==St.__version||Z===!0){e.activeTexture(s.TEXTURE0+V);const lt=Jt.getPrimaries(Jt.workingColorSpace),_t=T.colorSpace===_i?null:Jt.getPrimaries(T.colorSpace),yt=T.colorSpace===_i||lt===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let it=_(T.image,!1,i.maxTextureSize);it=he(T,it);const bt=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type);let Dt=v(T.internalFormat,bt,Pt,T.colorSpace,T.isVideoTexture);Rt(Q,T);let vt;const jt=T.mipmaps,Ft=T.isVideoTexture!==!0,K=St.__version===void 0||Z===!0,N=J.dataReady,Y=P(T,it);if(T.isDepthTexture)Dt=b(T.format===vs,T.type),K&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Dt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Dt,it.width,it.height,0,bt,Pt,null));else if(T.isDataTexture)if(jt.length>0){Ft&&K&&e.texStorage2D(s.TEXTURE_2D,Y,Dt,jt[0].width,jt[0].height);for(let G=0,$=jt.length;G<$;G++)vt=jt[G],Ft?N&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,vt.width,vt.height,bt,Pt,vt.data):e.texImage2D(s.TEXTURE_2D,G,Dt,vt.width,vt.height,0,bt,Pt,vt.data);T.generateMipmaps=!1}else Ft?(K&&e.texStorage2D(s.TEXTURE_2D,Y,Dt,it.width,it.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,bt,Pt,it.data)):e.texImage2D(s.TEXTURE_2D,0,Dt,it.width,it.height,0,bt,Pt,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ft&&K&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Y,Dt,jt[0].width,jt[0].height,it.depth);for(let G=0,$=jt.length;G<$;G++)if(vt=jt[G],T.format!==hn)if(bt!==null)if(Ft){if(N)if(T.layerUpdates.size>0){const rt=jh(vt.width,vt.height,T.format,T.type);for(const ct of T.layerUpdates){const It=vt.data.subarray(ct*rt/vt.data.BYTES_PER_ELEMENT,(ct+1)*rt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,ct,vt.width,vt.height,1,bt,It)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,vt.width,vt.height,it.depth,bt,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,Dt,vt.width,vt.height,it.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,vt.width,vt.height,it.depth,bt,Pt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,G,Dt,vt.width,vt.height,it.depth,0,bt,Pt,vt.data)}else{Ft&&K&&e.texStorage2D(s.TEXTURE_2D,Y,Dt,jt[0].width,jt[0].height);for(let G=0,$=jt.length;G<$;G++)vt=jt[G],T.format!==hn?bt!==null?Ft?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,vt.width,vt.height,bt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,G,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?N&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,vt.width,vt.height,bt,Pt,vt.data):e.texImage2D(s.TEXTURE_2D,G,Dt,vt.width,vt.height,0,bt,Pt,vt.data)}else if(T.isDataArrayTexture)if(Ft){if(K&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Y,Dt,it.width,it.height,it.depth),N)if(T.layerUpdates.size>0){const G=jh(it.width,it.height,T.format,T.type);for(const $ of T.layerUpdates){const rt=it.data.subarray($*G/it.data.BYTES_PER_ELEMENT,($+1)*G/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,it.width,it.height,1,bt,Pt,rt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,bt,Pt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Dt,it.width,it.height,it.depth,0,bt,Pt,it.data);else if(T.isData3DTexture)Ft?(K&&e.texStorage3D(s.TEXTURE_3D,Y,Dt,it.width,it.height,it.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,bt,Pt,it.data)):e.texImage3D(s.TEXTURE_3D,0,Dt,it.width,it.height,it.depth,0,bt,Pt,it.data);else if(T.isFramebufferTexture){if(K)if(Ft)e.texStorage2D(s.TEXTURE_2D,Y,Dt,it.width,it.height);else{let G=it.width,$=it.height;for(let rt=0;rt<Y;rt++)e.texImage2D(s.TEXTURE_2D,rt,Dt,G,$,0,bt,Pt,null),G>>=1,$>>=1}}else if(jt.length>0){if(Ft&&K){const G=Ct(jt[0]);e.texStorage2D(s.TEXTURE_2D,Y,Dt,G.width,G.height)}for(let G=0,$=jt.length;G<$;G++)vt=jt[G],Ft?N&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,bt,Pt,vt):e.texImage2D(s.TEXTURE_2D,G,Dt,bt,Pt,vt);T.generateMipmaps=!1}else if(Ft){if(K){const G=Ct(it);e.texStorage2D(s.TEXTURE_2D,Y,Dt,G.width,G.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,Pt,it)}else e.texImage2D(s.TEXTURE_2D,0,Dt,bt,Pt,it);g(T)&&p(Q),St.__version=J.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function st(D,T,V){if(T.image.length!==6)return;const Q=Ut(D,T),Z=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+V);const J=n.get(Z);if(Z.version!==J.__version||Q===!0){e.activeTexture(s.TEXTURE0+V);const St=Jt.getPrimaries(Jt.workingColorSpace),lt=T.colorSpace===_i?null:Jt.getPrimaries(T.colorSpace),_t=T.colorSpace===_i||St===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const yt=T.isCompressedTexture||T.image[0].isCompressedTexture,it=T.image[0]&&T.image[0].isDataTexture,bt=[];for(let $=0;$<6;$++)!yt&&!it?bt[$]=_(T.image[$],!0,i.maxCubemapSize):bt[$]=it?T.image[$].image:T.image[$],bt[$]=he(T,bt[$]);const Pt=bt[0],Dt=r.convert(T.format,T.colorSpace),vt=r.convert(T.type),jt=v(T.internalFormat,Dt,vt,T.colorSpace),Ft=T.isVideoTexture!==!0,K=J.__version===void 0||Q===!0,N=Z.dataReady;let Y=P(T,Pt);Rt(s.TEXTURE_CUBE_MAP,T);let G;if(yt){Ft&&K&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Y,jt,Pt.width,Pt.height);for(let $=0;$<6;$++){G=bt[$].mipmaps;for(let rt=0;rt<G.length;rt++){const ct=G[rt];T.format!==hn?Dt!==null?Ft?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,0,0,ct.width,ct.height,Dt,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,jt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,0,0,ct.width,ct.height,Dt,vt,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,jt,ct.width,ct.height,0,Dt,vt,ct.data)}}}else{if(G=T.mipmaps,Ft&&K){G.length>0&&Y++;const $=Ct(bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Y,jt,$.width,$.height)}for(let $=0;$<6;$++)if(it){Ft?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,bt[$].width,bt[$].height,Dt,vt,bt[$].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,jt,bt[$].width,bt[$].height,0,Dt,vt,bt[$].data);for(let rt=0;rt<G.length;rt++){const It=G[rt].image[$].image;Ft?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,0,0,It.width,It.height,Dt,vt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,jt,It.width,It.height,0,Dt,vt,It.data)}}else{Ft?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Dt,vt,bt[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,jt,Dt,vt,bt[$]);for(let rt=0;rt<G.length;rt++){const ct=G[rt];Ft?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,0,0,Dt,vt,ct.image[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,jt,Dt,vt,ct.image[$])}}}g(T)&&p(s.TEXTURE_CUBE_MAP),J.__version=Z.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function at(D,T,V,Q,Z,J){const St=r.convert(V.format,V.colorSpace),lt=r.convert(V.type),_t=v(V.internalFormat,St,lt,V.colorSpace),yt=n.get(T),it=n.get(V);if(it.__renderTarget=T,!yt.__hasExternalTextures){const bt=Math.max(1,T.width>>J),Pt=Math.max(1,T.height>>J);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,J,_t,bt,Pt,T.depth,0,St,lt,null):e.texImage2D(Z,J,_t,bt,Pt,0,St,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),Kt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,Z,it.__webglTexture,0,zt(T)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,Z,it.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(D,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,D),T.depthBuffer){const Q=T.depthTexture,Z=Q&&Q.isDepthTexture?Q.type:null,J=b(T.stencilBuffer,Z),St=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=zt(T);Kt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,J,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,D)}else{const Q=T.textures;for(let Z=0;Z<Q.length;Z++){const J=Q[Z],St=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),_t=v(J.internalFormat,St,lt,J.colorSpace),yt=zt(T);V&&Kt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,_t,T.width,T.height):Kt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,_t,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,_t,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);const Z=Q.__webglTexture,J=zt(T);if(T.depthTexture.format===ds)Kt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(T.depthTexture.format===vs)Kt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Mt(D){const T=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const Q=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){const Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",Z)};Q.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=Q}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");xt(T.__webglFramebuffer,D)}else if(V){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=s.createRenderbuffer(),tt(T.__webglDepthbuffer[Q],D,!1);else{const Z=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),tt(T.__webglDepthbuffer,D,!1);else{const Q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(D,T,V){const Q=n.get(D);T!==void 0&&at(Q.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Mt(D)}function Yt(D){const T=D.texture,V=n.get(D),Q=n.get(T);D.addEventListener("dispose",E);const Z=D.textures,J=D.isWebGLCubeRenderTarget===!0,St=Z.length>1;if(St||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=T.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[lt]=[];for(let _t=0;_t<T.mipmaps.length;_t++)V.__webglFramebuffer[lt][_t]=s.createFramebuffer()}else V.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)V.__webglFramebuffer[lt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(St)for(let lt=0,_t=Z.length;lt<_t;lt++){const yt=n.get(Z[lt]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&Kt(D)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let lt=0;lt<Z.length;lt++){const _t=Z[lt];V.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);const yt=r.convert(_t.format,_t.colorSpace),it=r.convert(_t.type),bt=v(_t.internalFormat,yt,it,_t.colorSpace,D.isXRRenderTarget===!0),Pt=zt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,bt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,V.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),tt(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps&&T.mipmaps.length>0)for(let _t=0;_t<T.mipmaps.length;_t++)at(V.__webglFramebuffer[lt][_t],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t);else at(V.__webglFramebuffer[lt],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(T)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,_t=Z.length;lt<_t;lt++){const yt=Z[lt],it=n.get(yt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),Rt(s.TEXTURE_2D,yt),at(V.__webglFramebuffer,D,yt,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),g(yt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,Q.__webglTexture),Rt(lt,T),T.mipmaps&&T.mipmaps.length>0)for(let _t=0;_t<T.mipmaps.length;_t++)at(V.__webglFramebuffer[_t],D,T,s.COLOR_ATTACHMENT0,lt,_t);else at(V.__webglFramebuffer,D,T,s.COLOR_ATTACHMENT0,lt,0);g(T)&&p(lt),e.unbindTexture()}D.depthBuffer&&Mt(D)}function Wt(D){const T=D.textures;for(let V=0,Q=T.length;V<Q;V++){const Z=T[V];if(g(Z)){const J=x(D),St=n.get(Z).__webglTexture;e.bindTexture(J,St),p(J),e.unbindTexture()}}}const $t=[],O=[];function Ke(D){if(D.samples>0){if(Kt(D)===!1){const T=D.textures,V=D.width,Q=D.height;let Z=s.COLOR_BUFFER_BIT;const J=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(D),lt=T.length>1;if(lt)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);const yt=n.get(T[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,yt,0)}s.blitFramebuffer(0,0,V,Q,0,0,V,Q,Z,s.NEAREST),c===!0&&($t.length=0,O.length=0,$t.push(s.COLOR_ATTACHMENT0+_t),D.depthBuffer&&D.resolveDepthBuffer===!1&&($t.push(J),O.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);const yt=n.get(T[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const T=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function zt(D){return Math.min(i.maxSamples,D.samples)}function Kt(D){const T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Lt(D){const T=a.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function he(D,T){const V=D.colorSpace,Q=D.format,Z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==Ye&&V!==_i&&(Jt.getTransfer(V)===ue?(Q!==hn||Z!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Ct(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=w,this.setTexture2D=U,this.setTexture2DArray=H,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=Nt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Kt}function sx(s,t){function e(n,i=_i){let r;const a=Jt.getTransfer(i);if(n===ri)return s.UNSIGNED_BYTE;if(n===tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===el)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ad)return s.BYTE;if(n===Td)return s.SHORT;if(n===lr)return s.UNSIGNED_SHORT;if(n===Zc)return s.INT;if(n===Wi)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===_r)return s.HALF_FLOAT;if(n===Rd)return s.ALPHA;if(n===Cd)return s.RGB;if(n===hn)return s.RGBA;if(n===Pd)return s.LUMINANCE;if(n===Ld)return s.LUMINANCE_ALPHA;if(n===ds)return s.DEPTH_COMPONENT;if(n===vs)return s.DEPTH_STENCIL;if(n===nl)return s.RED;if(n===il)return s.RED_INTEGER;if(n===Id)return s.RG;if(n===sl)return s.RG_INTEGER;if(n===rl)return s.RGBA_INTEGER;if(n===ua||n===da||n===fa||n===pa)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===oc||n===cc||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fc||n===pc||n===mc||n===gc||n===_c||n===bc||n===xc||n===vc||n===Mc||n===yc||n===Sc||n===Ec||n===Ac||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===wc||n===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dd||n===Cc||n===Pc||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class rx extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Te extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ax={type:"move"};class po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`;class lx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Pe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Nn({vertexShader:ox,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends ws{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const _=new lx,g=e.getContextAttributes();let p=null,x=null;const v=[],b=[],P=new gt;let A=null;const E=new Oe;E.viewport=new ie;const C=new Oe;C.viewport=new ie;const M=[E,C],y=new rx;let S=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let st=v[q];return st===void 0&&(st=new po,v[q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(q){let st=v[q];return st===void 0&&(st=new po,v[q]=st),st.getGripSpace()},this.getHand=function(q){let st=v[q];return st===void 0&&(st=new po,v[q]=st),st.getHandSpace()};function L(q){const st=b.indexOf(q.inputSource);if(st===-1)return;const at=v[st];at!==void 0&&(at.update(q.inputSource,q.frame,l||a),at.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",U);for(let q=0;q<v.length;q++){const st=b[q];st!==null&&(b[q]=null,v[q].disconnect(st))}S=null,w=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,x=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",k),i.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ji(d.framebufferWidth,d.framebufferHeight,{format:hn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,at=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?vs:ds,at=g.stencil?xs:Wi);const xt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(xt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ji(f.textureWidth,f.textureHeight,{format:hn,type:ri,depthTexture:new qd(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function U(q){for(let st=0;st<q.removed.length;st++){const at=q.removed[st],tt=b.indexOf(at);tt>=0&&(b[tt]=null,v[tt].disconnect(at))}for(let st=0;st<q.added.length;st++){const at=q.added[st];let tt=b.indexOf(at);if(tt===-1){for(let Mt=0;Mt<v.length;Mt++)if(Mt>=b.length){b.push(at),tt=Mt;break}else if(b[Mt]===null){b[Mt]=at,tt=Mt;break}if(tt===-1)break}const xt=v[tt];xt&&xt.connect(at)}}const H=new I,W=new I;function B(q,st,at){H.setFromMatrixPosition(st.matrixWorld),W.setFromMatrixPosition(at.matrixWorld);const tt=H.distanceTo(W),xt=st.projectionMatrix.elements,Mt=at.projectionMatrix.elements,Nt=xt[14]/(xt[10]-1),Yt=xt[14]/(xt[10]+1),Wt=(xt[9]+1)/xt[5],$t=(xt[9]-1)/xt[5],O=(xt[8]-1)/xt[0],Ke=(Mt[8]+1)/Mt[0],zt=Nt*O,Kt=Nt*Ke,Lt=tt/(-O+Ke),he=Lt*-O;if(st.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(he),q.translateZ(Lt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),xt[10]===-1)q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Ct=Nt+Lt,D=Yt+Lt,T=zt-he,V=Kt+(tt-he),Q=Wt*Yt/D*Ct,Z=$t*Yt/D*Ct;q.projectionMatrix.makePerspective(T,V,Q,Z,Ct,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function et(q,st){st===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(st.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let st=q.near,at=q.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(at=_.depthFar)),y.near=C.near=E.near=st,y.far=C.far=E.far=at,(S!==y.near||w!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,w=y.far),E.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,y.layers.mask=E.layers.mask|C.layers.mask;const tt=q.parent,xt=y.cameras;et(y,tt);for(let Mt=0;Mt<xt.length;Mt++)et(xt[Mt],tt);xt.length===2?B(y,E,C):y.projectionMatrix.copy(E.projectionMatrix),nt(q,y,tt)};function nt(q,st,at){at===null?q.matrix.copy(st.matrixWorld):(q.matrix.copy(at.matrixWorld),q.matrix.invert(),q.matrix.multiply(st.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ms*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ft=null;function Rt(q,st){if(h=st.getViewerPose(l||a),m=st,h!==null){const at=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let tt=!1;at.length!==y.cameras.length&&(y.cameras.length=0,tt=!0);for(let Mt=0;Mt<at.length;Mt++){const Nt=at[Mt];let Yt=null;if(d!==null)Yt=d.getViewport(Nt);else{const $t=u.getViewSubImage(f,Nt);Yt=$t.viewport,Mt===0&&(t.setRenderTargetTextures(x,$t.colorTexture,f.ignoreDepthValues?void 0:$t.depthStencilTexture),t.setRenderTarget(x))}let Wt=M[Mt];Wt===void 0&&(Wt=new Oe,Wt.layers.enable(Mt),Wt.viewport=new ie,M[Mt]=Wt),Wt.matrix.fromArray(Nt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Nt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Mt===0&&(y.matrix.copy(Wt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),tt===!0&&y.cameras.push(Wt)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")){const Mt=u.getDepthInformation(at[0]);Mt&&Mt.isValid&&Mt.texture&&_.init(t,Mt,i.renderState)}}for(let at=0;at<v.length;at++){const tt=b[at],xt=v[at];tt!==null&&xt!==void 0&&xt.update(tt,st,l||a)}ft&&ft(q,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}const Ut=new Xd;Ut.setAnimationLoop(Rt),this.setAnimationLoop=function(q){ft=q},this.dispose=function(){}}}const Pi=new En,ux=new kt;function dx(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Vd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),v=x.envMap,b=x.envMapRotation;v&&(g.envMap.value=v,Pi.copy(b),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(Pi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fx(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){const b=v.program;n.uniformBlockBinding(x,b)}function l(x,v){let b=i[x.id];b===void 0&&(m(x),b=h(x),i[x.id]=b,x.addEventListener("dispose",g));const P=v.program;n.updateUBOMapping(x,P);const A=t.render.frame;r[x.id]!==A&&(f(x),r[x.id]=A)}function h(x){const v=u();x.__bindingPointIndex=v;const b=s.createBuffer(),P=x.__size,A=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,P,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const v=i[x.id],b=x.uniforms,P=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,E=b.length;A<E;A++){const C=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,y=C.length;M<y;M++){const S=C[M];if(d(S,A,M,P)===!0){const w=S.__offset,L=Array.isArray(S.value)?S.value:[S.value];let k=0;for(let U=0;U<L.length;U++){const H=L[U],W=_(H);typeof H=="number"||typeof H=="boolean"?(S.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,w+k,S.__data)):H.isMatrix3?(S.__data[0]=H.elements[0],S.__data[1]=H.elements[1],S.__data[2]=H.elements[2],S.__data[3]=0,S.__data[4]=H.elements[3],S.__data[5]=H.elements[4],S.__data[6]=H.elements[5],S.__data[7]=0,S.__data[8]=H.elements[6],S.__data[9]=H.elements[7],S.__data[10]=H.elements[8],S.__data[11]=0):(H.toArray(S.__data,k),k+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,w,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,v,b,P){const A=x.value,E=v+"_"+b;if(P[E]===void 0)return typeof A=="number"||typeof A=="boolean"?P[E]=A:P[E]=A.clone(),!0;{const C=P[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return P[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function m(x){const v=x.uniforms;let b=0;const P=16;for(let E=0,C=v.length;E<C;E++){const M=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,S=M.length;y<S;y++){const w=M[y],L=Array.isArray(w.value)?w.value:[w.value];for(let k=0,U=L.length;k<U;k++){const H=L[k],W=_(H),B=b%P,et=B%W.boundary,nt=B+et;b+=et,nt!==0&&P-nt<W.storage&&(b+=P-nt),w.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=b,b+=W.storage}}}const A=b%P;return A>0&&(b+=P-A),x.__size=b,x.__cache={},this}function _(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function g(x){const v=x.target;v.removeEventListener("dispose",g);const b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Qd{constructor(t={}){const{canvas:e=nm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this.toneMapping=Si,this.toneMappingExposure=1;const b=this;let P=!1,A=0,E=0,C=null,M=-1,y=null;const S=new ie,w=new ie;let L=null;const k=new dt(0);let U=0,H=e.width,W=e.height,B=1,et=null,nt=null;const ft=new ie(0,0,H,W),Rt=new ie(0,0,H,W);let Ut=!1;const q=new ll;let st=!1,at=!1;const tt=new kt,xt=new kt,Mt=new I,Nt=new ie,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function $t(){return C===null?B:1}let O=n;function Ke(R,F){return e.getContext(R,F)}try{const R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jc}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",rt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),O===null){const F="webgl2";if(O=Ke(F,R),O===null)throw Ke(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let zt,Kt,Lt,he,Ct,D,T,V,Q,Z,J,St,lt,_t,yt,it,bt,Pt,Dt,vt,jt,Ft,K,N;function Y(){zt=new x_(O),zt.init(),Ft=new sx(O,zt),Kt=new f_(O,zt,t,Ft),Lt=new ex(O,zt),Kt.reverseDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),he=new y_(O),Ct=new zb,D=new ix(O,zt,Lt,Ct,Kt,Ft,he),T=new m_(b),V=new b_(b),Q=new Cm(O),K=new u_(O,Q),Z=new v_(O,Q,he,K),J=new E_(O,Z,Q,he),Dt=new S_(O,Kt,D),it=new p_(Ct),St=new Bb(b,T,V,zt,Kt,K,it),lt=new dx(b,Ct),_t=new Hb,yt=new Yb(zt),Pt=new h_(b,T,V,Lt,J,d,c),bt=new Zb(b,J,Kt),N=new fx(O,he,Kt,Lt),vt=new d_(O,zt,he),jt=new M_(O,zt,he),he.programs=St.programs,b.capabilities=Kt,b.extensions=zt,b.properties=Ct,b.renderLists=_t,b.shadowMap=bt,b.state=Lt,b.info=he}Y();const G=new hx(b,O);this.xr=G,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(H,W,!1))},this.getSize=function(R){return R.set(H,W)},this.setSize=function(R,F,j=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,W=F,e.width=Math.floor(R*B),e.height=Math.floor(F*B),j===!0&&(e.style.width=R+"px",e.style.height=F+"px"),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(H*B,W*B).floor()},this.setDrawingBufferSize=function(R,F,j){H=R,W=F,B=j,e.width=Math.floor(R*j),e.height=Math.floor(F*j),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(ft)},this.setViewport=function(R,F,j,X){R.isVector4?ft.set(R.x,R.y,R.z,R.w):ft.set(R,F,j,X),Lt.viewport(S.copy(ft).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(Rt)},this.setScissor=function(R,F,j,X){R.isVector4?Rt.set(R.x,R.y,R.z,R.w):Rt.set(R,F,j,X),Lt.scissor(w.copy(Rt).multiplyScalar(B).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(R){Lt.setScissorTest(Ut=R)},this.setOpaqueSort=function(R){et=R},this.setTransparentSort=function(R){nt=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(R=!0,F=!0,j=!0){let X=0;if(R){let z=!1;if(C!==null){const ot=C.texture.format;z=ot===rl||ot===sl||ot===il}if(z){const ot=C.texture.type,mt=ot===ri||ot===Wi||ot===lr||ot===xs||ot===tl||ot===el,Et=Pt.getClearColor(),At=Pt.getClearAlpha(),Ot=Et.r,Gt=Et.g,Tt=Et.b;mt?(m[0]=Ot,m[1]=Gt,m[2]=Tt,m[3]=At,O.clearBufferuiv(O.COLOR,0,m)):(_[0]=Ot,_[1]=Gt,_[2]=Tt,_[3]=At,O.clearBufferiv(O.COLOR,0,_))}else X|=O.COLOR_BUFFER_BIT}F&&(X|=O.DEPTH_BUFFER_BIT),j&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",rt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),_t.dispose(),yt.dispose(),Ct.dispose(),T.dispose(),V.dispose(),J.dispose(),K.dispose(),N.dispose(),St.dispose(),G.dispose(),G.removeEventListener("sessionstart",Ol),G.removeEventListener("sessionend",Fl),Ei.stop()};function $(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const R=he.autoReset,F=bt.enabled,j=bt.autoUpdate,X=bt.needsUpdate,z=bt.type;Y(),he.autoReset=R,bt.enabled=F,bt.autoUpdate=j,bt.needsUpdate=X,bt.type=z}function ct(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function It(R){const F=R.target;F.removeEventListener("dispose",It),ee(F)}function ee(R){xe(R),Ct.remove(R)}function xe(R){const F=Ct.get(R).programs;F!==void 0&&(F.forEach(function(j){St.releaseProgram(j)}),R.isShaderMaterial&&St.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,j,X,z,ot){F===null&&(F=Yt);const mt=z.isMesh&&z.matrixWorld.determinant()<0,Et=Kf(R,F,j,X,z);Lt.setMaterial(X,mt);let At=j.index,Ot=1;if(X.wireframe===!0){if(At=Z.getWireframeAttribute(j),At===void 0)return;Ot=2}const Gt=j.drawRange,Tt=j.attributes.position;let ne=Gt.start*Ot,pe=(Gt.start+Gt.count)*Ot;ot!==null&&(ne=Math.max(ne,ot.start*Ot),pe=Math.min(pe,(ot.start+ot.count)*Ot)),At!==null?(ne=Math.max(ne,0),pe=Math.min(pe,At.count)):Tt!=null&&(ne=Math.max(ne,0),pe=Math.min(pe,Tt.count));const me=pe-ne;if(me<0||me===1/0)return;K.setup(z,X,Et,j,At);let $e,se=vt;if(At!==null&&($e=Q.get(At),se=jt,se.setIndex($e)),z.isMesh)X.wireframe===!0?(Lt.setLineWidth(X.wireframeLinewidth*$t()),se.setMode(O.LINES)):se.setMode(O.TRIANGLES);else if(z.isLine){let wt=X.linewidth;wt===void 0&&(wt=1),Lt.setLineWidth(wt*$t()),z.isLineSegments?se.setMode(O.LINES):z.isLineLoop?se.setMode(O.LINE_LOOP):se.setMode(O.LINE_STRIP)}else z.isPoints?se.setMode(O.POINTS):z.isSprite&&se.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)se.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))se.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const wt=z._multiDrawStarts,zn=z._multiDrawCounts,re=z._multiDrawCount,un=At?Q.get(At).bytesPerElement:1,Xi=Ct.get(X).currentProgram.getUniforms();for(let Ze=0;Ze<re;Ze++)Xi.setValue(O,"_gl_DrawID",Ze),se.render(wt[Ze]/un,zn[Ze])}else if(z.isInstancedMesh)se.renderInstances(ne,me,z.count);else if(j.isInstancedBufferGeometry){const wt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,zn=Math.min(j.instanceCount,wt);se.renderInstances(ne,me,zn)}else se.render(ne,me)};function Bt(R,F,j){R.transparent===!0&&R.side===je&&R.forceSinglePass===!1?(R.side=Xe,R.needsUpdate=!0,yr(R,F,j),R.side=si,R.needsUpdate=!0,yr(R,F,j),R.side=je):yr(R,F,j)}this.compile=function(R,F,j=null){j===null&&(j=R),p=yt.get(j),p.init(F),v.push(p),j.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),R!==j&&R.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ot=z.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){const Et=ot[mt];Bt(Et,j,z),X.add(Et)}else Bt(ot,j,z),X.add(ot)}),v.pop(),p=null,X},this.compileAsync=function(R,F,j=null){const X=this.compile(R,F,j);return new Promise(z=>{function ot(){if(X.forEach(function(mt){Ct.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){z(R);return}setTimeout(ot,10)}zt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let be=null;function we(R){be&&be(R)}function Ol(){Ei.stop()}function Fl(){Ei.start()}const Ei=new Xd;Ei.setAnimationLoop(we),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(R){be=R,G.setAnimationLoop(R),R===null?Ei.stop():Ei.start()},G.addEventListener("sessionstart",Ol),G.addEventListener("sessionend",Fl),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(F),F=G.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,F,C),p=yt.get(R,v.length),p.init(F),v.push(p),xt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(xt),at=this.localClippingEnabled,st=it.init(this.clippingPlanes,at),g=_t.get(R,x.length),g.init(),x.push(g),G.enabled===!0&&G.isPresenting===!0){const ot=b.xr.getDepthSensingMesh();ot!==null&&Ba(ot,F,-1/0,b.sortObjects)}Ba(R,F,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(et,nt),Wt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Wt&&Pt.addToRenderList(g,R),this.info.render.frame++,st===!0&&it.beginShadows();const j=p.state.shadowsArray;bt.render(j,R,F),st===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,z=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ot=F.cameras;if(z.length>0)for(let mt=0,Et=ot.length;mt<Et;mt++){const At=ot[mt];zl(X,z,R,At)}Wt&&Pt.render(R);for(let mt=0,Et=ot.length;mt<Et;mt++){const At=ot[mt];Bl(g,R,At,At.viewport)}}else z.length>0&&zl(X,z,R,F),Wt&&Pt.render(R),Bl(g,R,F);C!==null&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(b,R,F),K.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],st===!0&&it.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Ba(R,F,j,X){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){X&&Nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xt);const mt=J.update(R),Et=R.material;Et.visible&&g.push(R,mt,Et,j,Nt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){const mt=J.update(R),Et=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Nt.copy(R.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Nt.copy(mt.boundingSphere.center)),Nt.applyMatrix4(R.matrixWorld).applyMatrix4(xt)),Array.isArray(Et)){const At=mt.groups;for(let Ot=0,Gt=At.length;Ot<Gt;Ot++){const Tt=At[Ot],ne=Et[Tt.materialIndex];ne&&ne.visible&&g.push(R,mt,ne,j,Nt.z,Tt)}}else Et.visible&&g.push(R,mt,Et,j,Nt.z,null)}}const ot=R.children;for(let mt=0,Et=ot.length;mt<Et;mt++)Ba(ot[mt],F,j,X)}function Bl(R,F,j,X){const z=R.opaque,ot=R.transmissive,mt=R.transparent;p.setupLightsView(j),st===!0&&it.setGlobalState(b.clippingPlanes,j),X&&Lt.viewport(S.copy(X)),z.length>0&&Mr(z,F,j),ot.length>0&&Mr(ot,F,j),mt.length>0&&Mr(mt,F,j),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function zl(R,F,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ji(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?_r:ri,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ot=p.state.transmissionRenderTarget[X.id],mt=X.viewport||S;ot.setSize(mt.z,mt.w);const Et=b.getRenderTarget();b.setRenderTarget(ot),b.getClearColor(k),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),Wt&&Pt.render(j);const At=b.toneMapping;b.toneMapping=Si;const Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),st===!0&&it.setGlobalState(b.clippingPlanes,X),Mr(R,j,X),D.updateMultisampleRenderTarget(ot),D.updateRenderTargetMipmap(ot),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Tt=0,ne=F.length;Tt<ne;Tt++){const pe=F[Tt],me=pe.object,$e=pe.geometry,se=pe.material,wt=pe.group;if(se.side===je&&me.layers.test(X.layers)){const zn=se.side;se.side=Xe,se.needsUpdate=!0,Gl(me,j,X,$e,se,wt),se.side=zn,se.needsUpdate=!0,Gt=!0}}Gt===!0&&(D.updateMultisampleRenderTarget(ot),D.updateRenderTargetMipmap(ot))}b.setRenderTarget(Et),b.setClearColor(k,U),Ot!==void 0&&(X.viewport=Ot),b.toneMapping=At}function Mr(R,F,j){const X=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ot=R.length;z<ot;z++){const mt=R[z],Et=mt.object,At=mt.geometry,Ot=X===null?mt.material:X,Gt=mt.group;Et.layers.test(j.layers)&&Gl(Et,F,j,At,Ot,Gt)}}function Gl(R,F,j,X,z,ot){R.onBeforeRender(b,F,j,X,z,ot),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(b,F,j,X,R,ot),z.transparent===!0&&z.side===je&&z.forceSinglePass===!1?(z.side=Xe,z.needsUpdate=!0,b.renderBufferDirect(j,F,X,z,R,ot),z.side=si,z.needsUpdate=!0,b.renderBufferDirect(j,F,X,z,R,ot),z.side=je):b.renderBufferDirect(j,F,X,z,R,ot),R.onAfterRender(b,F,j,X,z,ot)}function yr(R,F,j){F.isScene!==!0&&(F=Yt);const X=Ct.get(R),z=p.state.lights,ot=p.state.shadowsArray,mt=z.state.version,Et=St.getParameters(R,z.state,ot,F,j),At=St.getProgramCacheKey(Et);let Ot=X.programs;X.environment=R.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(R.isMeshStandardMaterial?V:T).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Ot===void 0&&(R.addEventListener("dispose",It),Ot=new Map,X.programs=Ot);let Gt=Ot.get(At);if(Gt!==void 0){if(X.currentProgram===Gt&&X.lightsStateVersion===mt)return Vl(R,Et),Gt}else Et.uniforms=St.getUniforms(R),R.onBeforeCompile(Et,b),Gt=St.acquireProgram(Et,At),Ot.set(At,Gt),X.uniforms=Et.uniforms;const Tt=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Tt.clippingPlanes=it.uniform),Vl(R,Et),X.needsLights=Jf(R),X.lightsStateVersion=mt,X.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.lightProbe.value=z.state.probe,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.directionalShadowMap.value=z.state.directionalShadowMap,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotShadowMap.value=z.state.spotShadowMap,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMap.value=z.state.pointShadowMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Gt,X.uniformsList=null,Gt}function Hl(R){if(R.uniformsList===null){const F=R.currentProgram.getUniforms();R.uniformsList=ga.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function Vl(R,F){const j=Ct.get(R);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function Kf(R,F,j,X,z){F.isScene!==!0&&(F=Yt),D.resetTextureUnits();const ot=F.fog,mt=X.isMeshStandardMaterial?F.environment:null,Et=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ye,At=(X.isMeshStandardMaterial?V:T).get(X.envMap||mt),Ot=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Gt=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!j.morphAttributes.position,ne=!!j.morphAttributes.normal,pe=!!j.morphAttributes.color;let me=Si;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(me=b.toneMapping);const $e=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,se=$e!==void 0?$e.length:0,wt=Ct.get(X),zn=p.state.lights;if(st===!0&&(at===!0||R!==y)){const an=R===y&&X.id===M;it.setState(X,R,an)}let re=!1;X.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==zn.state.version||wt.outputColorSpace!==Et||z.isBatchedMesh&&wt.batching===!1||!z.isBatchedMesh&&wt.batching===!0||z.isBatchedMesh&&wt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&wt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&wt.instancing===!1||!z.isInstancedMesh&&wt.instancing===!0||z.isSkinnedMesh&&wt.skinning===!1||!z.isSkinnedMesh&&wt.skinning===!0||z.isInstancedMesh&&wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&wt.instancingMorph===!1&&z.morphTexture!==null||wt.envMap!==At||X.fog===!0&&wt.fog!==ot||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==it.numPlanes||wt.numIntersection!==it.numIntersection)||wt.vertexAlphas!==Ot||wt.vertexTangents!==Gt||wt.morphTargets!==Tt||wt.morphNormals!==ne||wt.morphColors!==pe||wt.toneMapping!==me||wt.morphTargetsCount!==se)&&(re=!0):(re=!0,wt.__version=X.version);let un=wt.currentProgram;re===!0&&(un=yr(X,F,z));let Xi=!1,Ze=!1,Ds=!1;const ge=un.getUniforms(),An=wt.uniforms;if(Lt.useProgram(un.program)&&(Xi=!0,Ze=!0,Ds=!0),X.id!==M&&(M=X.id,Ze=!0),Xi||y!==R){Lt.buffers.depth.getReversed()?(tt.copy(R.projectionMatrix),sm(tt),rm(tt),ge.setValue(O,"projectionMatrix",tt)):ge.setValue(O,"projectionMatrix",R.projectionMatrix),ge.setValue(O,"viewMatrix",R.matrixWorldInverse);const ai=ge.map.cameraPosition;ai!==void 0&&ai.setValue(O,Mt.setFromMatrixPosition(R.matrixWorld)),Kt.logarithmicDepthBuffer&&ge.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ge.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Ze=!0,Ds=!0)}if(z.isSkinnedMesh){ge.setOptional(O,z,"bindMatrix"),ge.setOptional(O,z,"bindMatrixInverse");const an=z.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ge.setValue(O,"boneTexture",an.boneTexture,D))}z.isBatchedMesh&&(ge.setOptional(O,z,"batchingTexture"),ge.setValue(O,"batchingTexture",z._matricesTexture,D),ge.setOptional(O,z,"batchingIdTexture"),ge.setValue(O,"batchingIdTexture",z._indirectTexture,D),ge.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&ge.setValue(O,"batchingColorTexture",z._colorsTexture,D));const Ns=j.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0)&&Dt.update(z,j,un),(Ze||wt.receiveShadow!==z.receiveShadow)&&(wt.receiveShadow=z.receiveShadow,ge.setValue(O,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(An.envMap.value=At,An.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(An.envMapIntensity.value=F.environmentIntensity),Ze&&(ge.setValue(O,"toneMappingExposure",b.toneMappingExposure),wt.needsLights&&$f(An,Ds),ot&&X.fog===!0&&lt.refreshFogUniforms(An,ot),lt.refreshMaterialUniforms(An,X,B,W,p.state.transmissionRenderTarget[R.id]),ga.upload(O,Hl(wt),An,D)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ga.upload(O,Hl(wt),An,D),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ge.setValue(O,"center",z.center),ge.setValue(O,"modelViewMatrix",z.modelViewMatrix),ge.setValue(O,"normalMatrix",z.normalMatrix),ge.setValue(O,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const an=X.uniformsGroups;for(let ai=0,oi=an.length;ai<oi;ai++){const Wl=an[ai];N.update(Wl,un),N.bind(Wl,un)}}return un}function $f(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function Jf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,F,j){Ct.get(R.texture).__webglTexture=F,Ct.get(R.depthTexture).__webglTexture=j;const X=Ct.get(R);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=j===void 0,X.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,F){const j=Ct.get(R);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,j=0){C=R,A=F,E=j;let X=!0,z=null,ot=!1,mt=!1;if(R){const At=Ct.get(R);if(At.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(At.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(At.__hasExternalTextures)D.rebindTextures(R,Ct.get(R.texture).__webglTexture,Ct.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Tt=R.depthTexture;if(At.__boundDepthTexture!==Tt){if(Tt!==null&&Ct.has(Tt)&&(R.width!==Tt.image.width||R.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);const Gt=Ct.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?z=Gt[F][j]:z=Gt[F],ot=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?z=Ct.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?z=Gt[j]:z=Gt,S.copy(R.viewport),w.copy(R.scissor),L=R.scissorTest}else S.copy(ft).multiplyScalar(B).floor(),w.copy(Rt).multiplyScalar(B).floor(),L=Ut;if(Lt.bindFramebuffer(O.FRAMEBUFFER,z)&&X&&Lt.drawBuffers(R,z),Lt.viewport(S),Lt.scissor(w),Lt.setScissorTest(L),ot){const At=Ct.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,At.__webglTexture,j)}else if(mt){const At=Ct.get(R.texture),Ot=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,At.__webglTexture,j||0,Ot)}M=-1},this.readRenderTargetPixels=function(R,F,j,X,z,ot,mt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){Lt.bindFramebuffer(O.FRAMEBUFFER,Et);try{const At=R.texture,Ot=At.format,Gt=At.type;if(!Kt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-X&&j>=0&&j<=R.height-z&&O.readPixels(F,j,X,z,Ft.convert(Ot),Ft.convert(Gt),ot)}finally{const At=C!==null?Ct.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(R,F,j,X,z,ot,mt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){const At=R.texture,Ot=At.format,Gt=At.type;if(!Kt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=R.width-X&&j>=0&&j<=R.height-z){Lt.bindFramebuffer(O.FRAMEBUFFER,Et);const Tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.bufferData(O.PIXEL_PACK_BUFFER,ot.byteLength,O.STREAM_READ),O.readPixels(F,j,X,z,Ft.convert(Ot),Ft.convert(Gt),0);const ne=C!==null?Ct.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,ne);const pe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await im(O,pe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ot),O.deleteBuffer(Tt),O.deleteSync(pe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,F=null,j=0){R.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,R=arguments[1]);const X=Math.pow(2,-j),z=Math.floor(R.image.width*X),ot=Math.floor(R.image.height*X),mt=F!==null?F.x:0,Et=F!==null?F.y:0;D.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,mt,Et,z,ot),Lt.unbindTexture()},this.copyTextureToTexture=function(R,F,j=null,X=null,z=0){R.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1],F=arguments[2],z=arguments[3]||0,j=null);let ot,mt,Et,At,Ot,Gt,Tt,ne,pe;const me=R.isCompressedTexture?R.mipmaps[z]:R.image;j!==null?(ot=j.max.x-j.min.x,mt=j.max.y-j.min.y,Et=j.isBox3?j.max.z-j.min.z:1,At=j.min.x,Ot=j.min.y,Gt=j.isBox3?j.min.z:0):(ot=me.width,mt=me.height,Et=me.depth||1,At=0,Ot=0,Gt=0),X!==null?(Tt=X.x,ne=X.y,pe=X.z):(Tt=0,ne=0,pe=0);const $e=Ft.convert(F.format),se=Ft.convert(F.type);let wt;F.isData3DTexture?(D.setTexture3D(F,0),wt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(D.setTexture2DArray(F,0),wt=O.TEXTURE_2D_ARRAY):(D.setTexture2D(F,0),wt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const zn=O.getParameter(O.UNPACK_ROW_LENGTH),re=O.getParameter(O.UNPACK_IMAGE_HEIGHT),un=O.getParameter(O.UNPACK_SKIP_PIXELS),Xi=O.getParameter(O.UNPACK_SKIP_ROWS),Ze=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,me.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,At),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ot),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Gt);const Ds=R.isDataArrayTexture||R.isData3DTexture,ge=F.isDataArrayTexture||F.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const An=Ct.get(R),Ns=Ct.get(F),an=Ct.get(An.__renderTarget),ai=Ct.get(Ns.__renderTarget);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,an.__webglFramebuffer),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let oi=0;oi<Et;oi++)Ds&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(R).__webglTexture,z,Gt+oi),R.isDepthTexture?(ge&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(F).__webglTexture,z,pe+oi),O.blitFramebuffer(At,Ot,ot,mt,Tt,ne,ot,mt,O.DEPTH_BUFFER_BIT,O.NEAREST)):ge?O.copyTexSubImage3D(wt,z,Tt,ne,pe+oi,At,Ot,ot,mt):O.copyTexSubImage2D(wt,z,Tt,ne,pe+oi,At,Ot,ot,mt);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ge?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(wt,z,Tt,ne,pe,ot,mt,Et,$e,se,me.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,z,Tt,ne,pe,ot,mt,Et,$e,me.data):O.texSubImage3D(wt,z,Tt,ne,pe,ot,mt,Et,$e,se,me):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,Tt,ne,ot,mt,$e,se,me.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,Tt,ne,me.width,me.height,$e,me.data):O.texSubImage2D(O.TEXTURE_2D,z,Tt,ne,ot,mt,$e,se,me);O.pixelStorei(O.UNPACK_ROW_LENGTH,zn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,re),O.pixelStorei(O.UNPACK_SKIP_PIXELS,un),O.pixelStorei(O.UNPACK_SKIP_ROWS,Xi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ze),z===0&&F.generateMipmaps&&O.generateMipmap(wt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(R,F,j=null,X=null,z=0){return R.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,X=arguments[1]||null,R=arguments[2],F=arguments[3],z=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,F,j,X,z)},this.initRenderTarget=function(R){Ct.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Lt.unbindTexture()},this.resetState=function(){A=0,E=0,C=null,Lt.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class La{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new dt(t),this.near=e,this.far=n}clone(){return new La(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class dl extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class px{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new I;class fl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Xh=new I,qh=new ie,Yh=new ie,mx=new I,Kh=new kt,Vr=new I,mo=new Un,$h=new kt,go=new Ca;class gx extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yl,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vr),this.boundingBox.expandByPoint(Vr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vr),this.boundingSphere.expandByPoint(Vr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),t.ray.intersectsSphere(mo)!==!1&&($h.copy(i).invert(),go.copy(t.ray).applyMatrix4($h),!(this.boundingBox!==null&&go.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,go)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;qh.fromBufferAttribute(i.attributes.skinIndex,t),Yh.fromBufferAttribute(i.attributes.skinWeight,t),Xh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=Yh.getComponent(r);if(a!==0){const o=qh.getComponent(r);Kh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(mx.copy(Xh).applyMatrix4(Kh),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Zd extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}}class tf extends Pe{constructor(t=null,e=1,n=1,i,r,a,o,c,l=qe,h=qe,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jh=new kt,_x=new kt;class pl{constructor(t=[],e=[]){this.uuid=yn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:_x;Jh.multiplyMatrices(o,e[r]),Jh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new pl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new tf(e,t,t,hn,vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Zd),this.bones.push(a),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class kc extends fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const os=new kt,Qh=new kt,Wr=[],Zh=new kn,bx=new kt,Bs=new ae,zs=new Un;class _n extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,bx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Zh.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(Zh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),zs.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,os),Qh.multiplyMatrices(n,os),Bs.matrixWorld=Qh,Bs.raycast(t,Wr);for(let a=0,o=Wr.length;a<o;a++){const c=Wr[a];c.instanceId=r,c.object=this,e.push(c)}Wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tf(new Float32Array(i*this.count),i,this.count,nl,vn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ef extends Sn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ma=new I,ya=new I,tu=new kt,Gs=new Ca,jr=new Un,_o=new I,eu=new I;class ml extends _e{constructor(t=new ve,e=new ef){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ma.fromBufferAttribute(e,i-1),ya.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ma.distanceTo(ya);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(i),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;tu.copy(i).invert(),Gs.copy(t.ray).applyMatrix4(tu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=l){const p=h.getX(_),x=h.getX(_+1),v=Xr(this,t,Gs,c,p,x);v&&e.push(v)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(d),p=Xr(this,t,Gs,c,_,g);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=l){const p=Xr(this,t,Gs,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Xr(this,t,Gs,c,m-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xr(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(Ma.fromBufferAttribute(a,i),ya.fromBufferAttribute(a,r),e.distanceSqToSegment(Ma,ya,_o,eu)>n)return;_o.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(_o);if(!(c<t.near||c>t.far))return{distance:c,point:eu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const nu=new I,iu=new I;class xx extends ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)nu.fromBufferAttribute(e,i),iu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nu.distanceTo(iu);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vx extends ml{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class gl extends Sn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const su=new kt,Uc=new Ca,qr=new Un,Yr=new I;class _l extends _e{constructor(t=new ve,e=new gl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;su.copy(i).invert(),Uc.copy(t.ray).applyMatrix4(su);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,_=d;m<_;m++){const g=l.getX(m);Yr.fromBufferAttribute(u,g),ru(Yr,g,c,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,_=d;m<_;m++)Yr.fromBufferAttribute(u,m),ru(Yr,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ru(s,t,e,n,i,r,a){const o=Uc.distanceSqToPoint(s);if(o<e){const c=new I;Uc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ia extends Pe{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new gt:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],r=[],a=[],o=new I,c=new kt;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ce(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class bl extends On{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new gt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mx extends bl{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function xl(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Kr=new I,bo=new xl,xo=new xl,vo=new xl;class yx extends On{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Kr.subVectors(i[0],i[1]).add(i[0]),l=Kr);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Kr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),bo.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,_,g),xo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,_,g),vo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),xo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),vo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(bo.calc(c),xo.calc(c),vo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function au(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function Sx(s,t){const e=1-s;return e*e*t}function Ex(s,t){return 2*(1-s)*s*t}function Ax(s,t){return s*s*t}function sr(s,t,e,n){return Sx(s,t)+Ex(s,e)+Ax(s,n)}function Tx(s,t){const e=1-s;return e*e*e*t}function wx(s,t){const e=1-s;return 3*e*e*s*t}function Rx(s,t){return 3*(1-s)*s*s*t}function Cx(s,t){return s*s*s*t}function rr(s,t,e,n,i){return Tx(s,t)+wx(s,e)+Rx(s,n)+Cx(s,i)}class nf extends On{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(t,i.x,r.x,a.x,o.x),rr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Px extends On{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(t,i.x,r.x,a.x,o.x),rr(t,i.y,r.y,a.y,o.y),rr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sf extends On{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lx extends On{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rf extends On{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(sr(t,i.x,r.x,a.x),sr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ix extends On{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(sr(t,i.x,r.x,a.x),sr(t,i.y,r.y,a.y),sr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class af extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(au(o,c.x,l.x,h.x,u.x),au(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new gt().fromArray(i))}return this}}var ou=Object.freeze({__proto__:null,ArcCurve:Mx,CatmullRomCurve3:yx,CubicBezierCurve:nf,CubicBezierCurve3:Px,EllipseCurve:bl,LineCurve:sf,LineCurve3:Lx,QuadraticBezierCurve:rf,QuadraticBezierCurve3:Ix,SplineCurve:af});class Dx extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ou[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ou[i.type]().fromJSON(i))}return this}}class Nx extends Dx{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sf(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new rf(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new nf(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new af(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new bl(t,e,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Da extends ve{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ce(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new I,f=new gt,d=new I,m=new I,_=new I;let g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=e;x++){const v=n+x*h*i,b=Math.sin(v),P=Math.cos(v);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*b,u.y=t[A].y,u.z=t[A].x*P,a.push(u.x,u.y,u.z),f.x=x/e,f.y=A/(t.length-1),o.push(f.x,f.y);const E=c[3*A+0]*b,C=c[3*A+1],M=c[3*A+0]*P;l.push(E,C,M)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){const b=v+x*t.length,P=b,A=b+t.length,E=b+t.length+1,C=b+1;r.push(P,A,C),r.push(E,C,A)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.points,t.segments,t.phiStart,t.phiLength)}}class vl extends Da{constructor(t=1,e=1,n=4,i=8){const r=new Nx;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new vl(t.radius,t.length,t.capSegments,t.radialSegments)}}class Na extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new I,h=new gt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Na(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ss extends ve{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;x(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function x(){const b=new I,P=new I;let A=0;const E=(e-t)/n;for(let C=0;C<=r;C++){const M=[],y=C/r,S=y*(e-t)+t;for(let w=0;w<=i;w++){const L=w/i,k=L*c+o,U=Math.sin(k),H=Math.cos(k);P.x=S*U,P.y=-y*n+g,P.z=S*H,u.push(P.x,P.y,P.z),b.set(U,E,H).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-y),M.push(m++)}_.push(M)}for(let C=0;C<i;C++)for(let M=0;M<r;M++){const y=_[M][C],S=_[M+1][C],w=_[M+1][C+1],L=_[M][C+1];(t>0||M!==0)&&(h.push(y,S,L),A+=3),(e>0||M!==r-1)&&(h.push(S,w,L),A+=3)}l.addGroup(p,A,0),p+=A}function v(b){const P=m,A=new gt,E=new I;let C=0;const M=b===!0?t:e,y=b===!0?1:-1;for(let w=1;w<=i;w++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const S=m;for(let w=0;w<=i;w++){const k=w/i*c+o,U=Math.cos(k),H=Math.sin(k);E.x=M*H,E.y=g*y,E.z=M*U,u.push(E.x,E.y,E.z),f.push(0,y,0),A.x=U*.5+.5,A.y=H*.5*y+.5,d.push(A.x,A.y),m++}for(let w=0;w<i;w++){const L=P+w,k=S+w;b===!0?h.push(k,k+1,L):h.push(k+1,k,L),C+=3}l.addGroup(p,C,b===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fr extends Ss{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new fr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ml extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const v=new I,b=new I,P=new I;for(let A=0;A<e.length;A+=3)d(e[A+0],v),d(e[A+1],b),d(e[A+2],P),c(v,b,P,x)}function c(x,v,b,P){const A=P+1,E=[];for(let C=0;C<=A;C++){E[C]=[];const M=x.clone().lerp(b,C/A),y=v.clone().lerp(b,C/A),S=A-C;for(let w=0;w<=S;w++)w===0&&C===A?E[C][w]=M:E[C][w]=M.clone().lerp(y,w/S)}for(let C=0;C<A;C++)for(let M=0;M<2*(A-C)-1;M++){const y=Math.floor(M/2);M%2===0?(f(E[C][y+1]),f(E[C+1][y]),f(E[C][y])):(f(E[C][y+1]),f(E[C+1][y+1]),f(E[C+1][y]))}}function l(x){const v=new I;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(x),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){const x=new I;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];const b=g(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;a.push(b,1-P)}m(),u()}function u(){for(let x=0;x<a.length;x+=6){const v=a[x+0],b=a[x+2],P=a[x+4],A=Math.max(v,b,P),E=Math.min(v,b,P);A>.9&&E<.1&&(v<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,v){const b=x*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function m(){const x=new I,v=new I,b=new I,P=new I,A=new gt,E=new gt,C=new gt;for(let M=0,y=0;M<r.length;M+=9,y+=6){x.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),A.set(a[y+0],a[y+1]),E.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),P.copy(x).add(v).add(b).divideScalar(3);const S=g(P);_(A,y+0,x,S),_(E,y+2,v,S),_(C,y+4,b,S)}}function _(x,v,b,P){P<0&&x.x===1&&(a[v]=x.x-1),b.x===0&&b.z===0&&(a[v]=P/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.vertices,t.indices,t.radius,t.details)}}class ka extends Ml{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ka(t.radius,t.detail)}}class br extends ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let b=0;p===0&&a===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){const A=P/e;u.x=-t*Math.cos(i+A*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+A*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(A+b,1-v),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const v=h[p][x+1],b=h[p][x],P=h[p+1][x],A=h[p+1][x+1];(p!==0||a>0)&&d.push(v,b,A),(p!==n-1||c<Math.PI)&&d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class yl extends ve{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const _=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const _=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,x=(i+1)*d+m;a.push(_,g,x),a.push(g,p,x)}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Sl extends Sn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fn extends Sl{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ee extends Sn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function $r(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function kx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ux(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function cu(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let c=0;c!==t;++c)i[a++]=s[o+c]}return i}function of(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}class xr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ox extends xr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=t,o=2*e-n;break;case Jl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $l:a=t,c=2*n-e;break;case Jl:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*_+.5*m,b=d*g-d*_;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+x*a[l+P]+v*a[c+P]+b*a[u+P];return r}}class Fx extends xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}}class Bx extends xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Bn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$r(e,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$r(t.times,Array),values:$r(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ox(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case ur:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&kx(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===za,r=t.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{const u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ur;class Cs extends Bn{constructor(t,e,n){super(t,e,n)}}Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=hr;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class cf extends Bn{}cf.prototype.ValueTypeName="color";class Es extends Bn{}Es.prototype.ValueTypeName="number";class zx extends xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e);let l=t*o;for(let h=l+o;l!==h;l+=4)Qt.slerpFlat(r,0,a,l-o,a,l,c);return r}}class As extends Bn{InterpolantFactoryMethodLinear(t){return new zx(this.times,this.values,this.getValueSize(),t)}}As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;class Ps extends Bn{constructor(t,e,n){super(t,e,n)}}Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=hr;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class Ts extends Bn{}Ts.prototype.ValueTypeName="vector";class Gx{constructor(t="",e=-1,n=[],i=Rp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=yn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Vx(n[a]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(Bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=Ux(c);c=cu(c,1,h),l=cu(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Es(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,_){if(d.length!==0){const g=[],p=[];of(d,g,p,m),g.length!==0&&_.push(new u(f,g,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(const _ in d){const g=[],p=[];for(let x=0;x!==f[m].morphTargets.length;++x){const v=f[m];g.push(v.time),p.push(v.morphTarget===_?1:0)}i.push(new Es(".morphTargetInfluence["+_+"]",g,p))}c=d.length*a}else{const d=".bones["+e[u].name+"]";n(Ts,d+".position",f,"pos",i),n(As,d+".quaternion",f,"rot",i),n(Ts,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Hx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Es;case"vector":case"vector2":case"vector3":case"vector4":return Ts;case"color":return cf;case"quaternion":return As;case"bool":case"boolean":return Cs;case"string":return Ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Vx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Hx(s.type);if(s.times===void 0){const e=[],n=[];of(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const xi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Wx{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const jx=new Wx;class Ls{constructor(t){this.manager=t!==void 0?t:jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xn={};class Xx extends Error{constructor(t,e){super(t),this.response=e}}class lf extends Ls{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=xi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Xn[t]!==void 0){Xn[t].push({onLoad:e,onProgress:n,onError:i});return}Xn[t]=[],Xn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Xn[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let _=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:v,value:b})=>{if(v)p.close();else{_+=b.byteLength;const P=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let A=0,E=h.length;A<E;A++){const C=h[A];C.onProgress&&C.onProgress(P)}p.enqueue(b),x()}},v=>{p.error(v)})}}});return new Response(g)}else throw new Xx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{xi.add(t,l);const h=Xn[t];delete Xn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Xn[t];if(h===void 0)throw this.manager.itemError(t),l;delete Xn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class qx extends Ls{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=xi.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=dr("img");function c(){h(),xi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Yx extends Ls{constructor(t){super(t)}load(t,e,n,i){const r=new Pe,a=new qx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Ua extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hf extends Ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Mo=new kt,lu=new I,hu=new I;class El{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(lu),hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hu),e.updateMatrixWorld(),Mo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Kx extends El{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ms*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class $x extends Ua{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const uu=new kt,Hs=new I,yo=new I;class Jx extends El{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hs),yo.copy(n.position),yo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yo),n.updateMatrixWorld(),i.makeTranslation(-Hs.x,-Hs.y,-Hs.z),uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu)}}class Qx extends Ua{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Zx extends El{constructor(){super(new hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sa extends Ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Zx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ar{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class tv extends Ls{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=xi.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return xi.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),xi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});xi.add(t,c),r.manager.itemStart(t)}}class ev{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=du(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=du();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function du(){return performance.now()}const Al="\\[\\]\\.:\\/",nv=new RegExp("["+Al+"]","g"),Tl="[^"+Al+"]",iv="[^"+Al.replace("\\.","")+"]",sv=/((?:WC+[\/:])*)/.source.replace("WC",Tl),rv=/(WCOD+)?/.source.replace("WCOD",iv),av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),cv=new RegExp("^"+sv+rv+av+ov+"$"),lv=["material","materials","bones","map"];class hv{constructor(t,e,n){const i=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ce{constructor(t,e,n){this.path=e,this.parsedPath=n||ce.parseTrackName(e),this.node=ce.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ce.Composite(t,e,n):new ce(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nv,"")}static parseTrackName(t){const e=cv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);lv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=ce.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[i];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ce.Composite=hv;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jc);const uv=46,fu=52,dv=75,fv=260,pv=18,mv=150;class gv{constructor(t){this.steer=0,this.brake=!1,this.tuck=!1,this.lastTuckRelease=-1e9,this.onSwipe=null,this._jumpAt=-1e9,this.rumbleFn=null,this._kbSteer=0,this._kbTuck=!1,this._kbBrake=!1,this._touchSteer=0,this._touchTuck=!1,this._touchBrake=!1,this._padSteer=0,this._padTuck=!1,this._padBrake=!1,this._keys=new Set,this._touch=null,this._onKeyDown=e=>this._keyDown(e),this._onKeyUp=e=>this._keyUp(e),this._onPointerDown=e=>this._pointerDown(e),this._onPointerMove=e=>this._pointerMove(e),this._onPointerUp=e=>this._pointerUp(e),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),t.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp),window.addEventListener("pointercancel",this._onPointerUp),this._onBlur=()=>{this._keys.clear(),this._applyKeys()},window.addEventListener("blur",this._onBlur)}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("pointercancel",this._onPointerUp)}_apply(){const t=this._touch!==null;this.steer=t?this._touchSteer:this._padSteer||this._kbSteer;const e=t&&this._touchTuck||this._kbTuck||this._padTuck,n=t&&this._touchBrake||this._kbBrake||this._padBrake;this.tuck&&!e&&(this.lastTuckRelease=performance.now()),this.tuck=e,this.brake=n}setPadState(t,e,n){this._padSteer=t,this._padTuck=e,this._padBrake=n,this._apply()}requestJump(){this._jumpAt=performance.now()}swipe(t){this.onSwipe&&this.onSwipe(t)}rumble(t){this.rumbleFn?.(t)}consumeJump(){return performance.now()-this._jumpAt>mv?!1:(this._jumpAt=-1e9,!0)}clearJump(){this._jumpAt=-1e9}_keyDown(t){const e=t.key.toLowerCase();if(e===" "||t.code==="Space"){t.preventDefault(),t.repeat||(this._jumpAt=performance.now());return}if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(e)){if(t.preventDefault(),!this._keys.has(e)){const n={w:"up",arrowup:"up",s:"down",arrowdown:"down",a:"left",arrowleft:"left",d:"right",arrowright:"right"}[e];n&&this.swipe(n)}this._keys.add(e),this._applyKeys()}}_keyUp(t){const e=t.key.toLowerCase();this._keys.delete(e)&&this._applyKeys()}_applyKeys(){const t=(...i)=>i.some(r=>this._keys.has(r)),e=t("a","arrowleft"),n=t("d","arrowright");this._kbSteer=(n?1:0)-(e?1:0),this._kbTuck=t("w","arrowup"),this._kbBrake=t("s","arrowdown"),this._apply()}_pointerDown(t){t.pointerType==="mouse"&&t.button!==0||this._touch||(this._touch={id:t.pointerId,kind:t.pointerType,ax:t.clientX,ay:t.clientY,sx:t.clientX,sy:t.clientY,st:performance.now(),down:performance.now(),far:0,swiped:!1})}_pointerMove(t){const e=this._touch;if(!e||t.pointerId!==e.id)return;const n=t.clientX-e.ax,i=t.clientY-e.ay;e.far=Math.max(e.far,Math.hypot(n,i)),this._touchSteer=Math.max(-1,Math.min(1,n/dv)),this._touchTuck=i<-fu,this._touchBrake=i>fu,this._apply();const r=t.clientX-e.sx,a=t.clientY-e.sy,o=performance.now();if(o-e.st<260&&Math.hypot(r,a)>uv){const c=r>0?"right":"left",l=a>0?"down":"up";e.swiped=!0,Math.min(Math.abs(r),Math.abs(a))>.55*Math.max(Math.abs(r),Math.abs(a))?(this.swipe(c),this.swipe(l)):this.swipe(Math.abs(r)>Math.abs(a)?c:l),e.sx=t.clientX,e.sy=t.clientY,e.st=o}else o-e.st>=260&&(e.sx=t.clientX,e.sy=t.clientY,e.st=o)}_pointerUp(t){const e=this._touch;if(!e||t.pointerId!==e.id)return;this._touch=null;const n=performance.now();e.kind!=="mouse"&&!e.swiped&&e.far<=pv&&n-e.down<=fv&&(this._jumpAt=n),this._touchSteer=0,this._touchTuck=!1,this._touchBrake=!1,this._apply()}}const So=.26,pu=.5,mu=.35,_v=.72,bv=.4,xv=.55,Ge={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,START:9,UP:12,DOWN:13,LEFT:14,RIGHT:15},vv={pop:[.35,.18,90],land:[.5,.3,120],stumble:[.75,.6,260],knocked:[1,.85,400],boost:[.25,.55,220],finish:[.4,.4,300],ui:[0,.22,35]};function Eo(s){const t=Math.abs(s??0);if(t<So)return 0;const e=(t-So)/(1-So);return Math.sign(s)*Math.min(1,e**1.25)}const Ao=s=>typeof s=="object"?!!s?.pressed:(s??0)>.5,gu=s=>typeof s=="object"?s?.value??(s?.pressed?1:0):s??0;class Mv{constructor(t){this.input=t,this.connected=!1,this.name="",this.onConnect=null,this._prev=[],this._tuck=!1,this._brake=!1,this._flicked=!1,this._uiRepeat=0,this._uiWasCentred=!0,this._uiRoot=null,this._uiMoved=!1,t.rumbleFn=e=>this.rumble(e)}dispose(){this.input.rumbleFn&&(this.input.rumbleFn=null),document.querySelector(".pad-focus")?.classList.remove("pad-focus")}_pad(){const t=navigator.getGamepads?.()??[];for(const e of t)if(e&&e.connected!==!1)return e;return null}rumble(t){const e=vv[t],i=this._pad()?.vibrationActuator;if(!e||!i?.playEffect)return;const[r,a,o]=e;try{i.playEffect("dual-rumble",{duration:o,strongMagnitude:r,weakMagnitude:a})?.catch?.(()=>{})}catch{}}poll(t){const e=this._pad();if(!e){this.connected&&(this.connected=!1,this._prev=[],this.input.setPadState(0,!1,!1));return}this.connected||(this.connected=!0,this.name=e.id||"gamepad",this.onConnect?.(this.name));const n=a=>Ao(e.buttons[a]),i=a=>n(a)&&!this._prev[a],r=this._overlay();r?(this.input.setPadState(0,!1,!1),this._menu(e,r,t,i)):(this._ride(e,n,i),this._uiRepeat=0),this._prev=e.buttons.map(a=>Ao(a))}_ride(t,e,n){let i=Eo(t.axes[0]);e(Ge.LEFT)&&(i=-1),e(Ge.RIGHT)&&(i=1);const r=gu(t.buttons[Ge.RT]),a=gu(t.buttons[Ge.LT]);this._tuck=r>(this._tuck?mu:pu),this._brake=a>(this._brake?mu:pu),this.input.setPadState(i,this._tuck,this._brake),n(Ge.A)&&this.input.requestJump(),n(Ge.LB)&&this.input.swipe("left"),n(Ge.RB)&&this.input.swipe("right"),n(Ge.Y)&&this.input.swipe("up"),n(Ge.X)&&this.input.swipe("down");const o=t.axes[2]??0,c=t.axes[3]??0,l=Math.hypot(o,c);if(l<bv)this._flicked=!1;else if(l>_v&&!this._flicked){const h=Math.abs(o),u=Math.abs(c),f=o>0?"right":"left",d=c>0?"down":"up";Math.min(h,u)>xv*Math.max(h,u)?(this.input.swipe(f),this.input.swipe(d)):this.input.swipe(h>u?f:d),this._flicked=!0}}_overlay(){for(const t of["notice","shop","results","menu-ui"]){const e=document.getElementById(t);if(e&&e.offsetParent!==null)return e}return null}_targets(t){return[...t.querySelectorAll("button, .chip")].filter(e=>!e.disabled&&e.offsetParent!==null&&e.getClientRects().length)}_primary(t){return t.querySelector("#start-btn:not([disabled])")??t.querySelector("button.primary:not([disabled])")??null}_menu(t,e,n,i){const r=this._targets(e);if(!r.length)return;e!==this._uiRoot&&(this._uiRoot=e,this._uiMoved=!1);let a=r.includes(document.activeElement)?document.activeElement:null;if(a||(a=e.querySelector(".pad-focus")),r.includes(a)||(a=null),!this._uiMoved){const f=this._primary(e)??r[0];f&&f!==a&&(this._setFocus(f),a=f)}a||(a=r[0],this._setFocus(a));const o=f=>Ao(t.buttons[f]),c=Math.round(Eo(t.axes[0]))||(o(Ge.RIGHT)?1:0)-(o(Ge.LEFT)?1:0),l=Math.round(Eo(t.axes[1]))||(o(Ge.DOWN)?1:0)-(o(Ge.UP)?1:0),h=c===0&&l===0,u=this._uiWasCentred;if(this._uiWasCentred=h,this._uiRepeat=h?0:Math.max(0,this._uiRepeat-n),!h&&(u||this._uiRepeat<=0)){this._uiRepeat=u?.38:.13;const f=this._nearest(a,r,c,l);f&&(this._setFocus(f),this.rumble("ui"),this._uiMoved=!0,a=f)}i(Ge.A)&&a&&(a.click(),this.rumble("ui")),i(Ge.START)&&this._primary(e)?.click(),i(Ge.B)&&(e.querySelector("#shop-close")??e.querySelector("#res-lodge"))?.click()}_nearest(t,e,n,i){const r=t.getBoundingClientRect(),a=r.left+r.width/2,o=r.top+r.height/2;let c=null,l=1/0;for(const h of e){if(h===t)continue;const u=h.getBoundingClientRect(),f=u.left+u.width/2,d=u.top+u.height/2,m=n?(f-a)*n:(d-o)*i,_=Math.abs(n?d-o:f-a);if(m<6)continue;const g=m+_*2;g<l&&(l=g,c=h)}return c}_setFocus(t){t&&(document.querySelector(".pad-focus")?.classList.remove("pad-focus"),t.classList.add("pad-focus"),t.focus?.({preventScroll:!0}))}}function _u(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new ve;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=bu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);const m=bu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function bu(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new fe(a,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const _=h.getComponent(f,m);o.setComponent(f+u,m,_)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function xu(s,t){if(t===Cp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Ic||t===Nd){let e=s.getIndex();if(e===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Ic)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}function ii(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function uf(){return Math.random()*4294967295>>>0}function Jr(s,t,e){let n=Math.imul(s|0,668265261)^Math.imul(t|0,374761393)^Math.imul(e|0,2654435769);return n=Math.imul(n^n>>>15,2246822507),n^=n>>>13,(n>>>0)/4294967296}const vu=s=>s*s*(3-2*s);function df(s,t,e){const n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=Jr(n,i,e),c=Jr(n+1,i,e),l=Jr(n,i+1,e),h=Jr(n+1,i+1,e),u=vu(r),f=vu(a);return(o+(c-o)*u+(l-o)*f+(o-c-l+h)*u*f)*2-1}function nn(s,t){return df(s,.5,t)}function Vs(s,t,e,n=3){let i=0,r=.5,a=1,o=0;for(let c=0;c<n;c++)i+=df(s*a,t*a,e+c*101)*r,o+=r,r*=.5,a*=2.1;return i/o}const pt=(s,t,e)=>Math.min(e,Math.max(t,s)),ye=(s,t,e)=>s+(t-s)*e;function te(s,t,e){const n=pt((e-s)/(t-s),0,1);return n*n*(3-2*n)}const vr={vermont:{eventA:12725045,eventB:16111470,skyTop:5214158,skyBottom:15332090,fog:15003386,fogNear:220,fogFar:1e3,snow:15988732,ice:11981544,rock:7239267,trunk:7031342,foliage:5206086,treeMul:1.35,rockMul:.6,roughMul:.75,mogulMul:.9,cliffMul:.55,hemiSky:14478591,hemiGround:10135707,hemiI:.9,sunCol:16773320,sunI:1.8},quebec:{eventA:2381480,eventB:7330280,skyTop:4029632,skyBottom:14478070,fog:14346484,fogNear:200,fogFar:900,snow:15791611,ice:10273504,rock:8877682,trunk:4273189,foliage:2180404,treeMul:1.5,rockMul:.7,roughMul:.85,mogulMul:1.1,cliffMul:.7,hemiSky:13624056,hemiGround:9279912,hemiI:.85,sunCol:16772800,sunI:1.7},colorado:{eventA:14248735,eventB:3522720,skyTop:4162505,skyBottom:15134968,fog:14871798,fogNear:240,fogFar:1100,snow:16054525,ice:11324390,rock:8688806,trunk:5916208,foliage:4944752,treeMul:1,rockMul:1.1,roughMul:1,mogulMul:1,cliffMul:1,hemiSky:13625087,hemiGround:10261636,hemiI:.85,sunCol:16773328,sunI:1.9},utah:{eventA:11019822,eventB:15771712,skyTop:3111624,skyBottom:15003898,fog:15134970,fogNear:230,fogFar:1050,snow:16186110,ice:12113646,rock:10639932,trunk:14077888,foliage:7831626,treeMul:.85,rockMul:1.2,roughMul:1.15,mogulMul:.8,cliffMul:1.1,hemiSky:13953535,hemiGround:9345451,hemiI:.85,sunCol:16774360,sunI:2},bc:{eventA:2064248,eventB:10479824,skyTop:5603496,skyBottom:13951208,fog:13688294,fogNear:150,fogFar:720,snow:15660024,ice:10798298,rock:5398118,trunk:4337951,foliage:1785904,treeMul:1.6,rockMul:.9,roughMul:1.05,mogulMul:1,cliffMul:1.3,hemiSky:12768482,hemiGround:8556182,hemiI:.95,sunCol:15919832,sunI:1.35},chile:{eventA:12595240,eventB:16098851,skyTop:2780866,skyBottom:15397624,fog:15266038,fogNear:280,fogFar:1300,snow:16120060,ice:12243686,rock:10121030,trunk:6509114,foliage:5333308,treeMul:.06,rockMul:2.2,roughMul:1.35,mogulMul:.7,cliffMul:1.5,hemiSky:14215418,hemiGround:11049600,hemiI:.9,sunCol:16774880,sunI:2.1},nz:{eventA:1019807,eventB:12905550,skyTop:3504568,skyBottom:14871794,fog:14740208,fogNear:260,fogFar:1200,snow:15922938,ice:11586784,rock:9341820,trunk:8679756,foliage:9997396,treeMul:.1,rockMul:1.9,roughMul:1.25,mogulMul:1.15,cliffMul:1.35,hemiSky:13821170,hemiGround:10524798,hemiI:.9,sunCol:16773844,sunI:1.95},swiss:{eventA:13639722,eventB:16054783,skyTop:2449576,skyBottom:14674678,fog:14543348,fogNear:240,fogFar:1150,snow:16185853,ice:12376304,rock:9673382,trunk:5193776,foliage:3038280,treeMul:.7,rockMul:1.3,roughMul:1.2,mogulMul:.95,cliffMul:1.7,hemiSky:13690106,hemiGround:9147813,hemiI:.85,sunCol:16773840,sunI:2},japan:{eventA:13976480,eventB:6809849,skyTop:1315384,skyBottom:5918350,fog:4866674,fogNear:140,fogFar:620,snow:14672626,ice:10134732,rock:4672355,trunk:14209216,foliage:3824725,treeMul:1.45,rockMul:.6,roughMul:.9,mogulMul:.75,cliffMul:.8,hemiSky:8025264,hemiGround:3947094,hemiI:.75,sunCol:12372223,sunI:1}};for(const[s,t]of Object.entries(vr))t.key=s;class wl extends Ls{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Tv(e)}),this.register(function(e){return new wv(e)}),this.register(function(e){return new Uv(e)}),this.register(function(e){return new Ov(e)}),this.register(function(e){return new Fv(e)}),this.register(function(e){return new Cv(e)}),this.register(function(e){return new Pv(e)}),this.register(function(e){return new Lv(e)}),this.register(function(e){return new Iv(e)}),this.register(function(e){return new Av(e)}),this.register(function(e){return new Dv(e)}),this.register(function(e){return new Rv(e)}),this.register(function(e){return new kv(e)}),this.register(function(e){return new Nv(e)}),this.register(function(e){return new Sv(e)}),this.register(function(e){return new Bv(e)}),this.register(function(e){return new zv(e)})}load(t,e,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=ar.extractUrlBase(t);a=ar.resolveURL(l,this.path)}else a=ar.extractUrlBase(t);this.manager.itemStart(t);const o=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new lf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===ff){try{a[qt.KHR_BINARY_GLTF]=new Gv(t)}catch(u){i&&i(u);return}r=JSON.parse(a[qt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new tM(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case qt.KHR_MATERIALS_UNLIT:a[u]=new Ev;break;case qt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Hv(r,this.dracoLoader);break;case qt.KHR_TEXTURE_TRANSFORM:a[u]=new Vv;break;case qt.KHR_MESH_QUANTIZATION:a[u]=new Wv;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function yv(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const qt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Sv{constructor(t){this.parser=t,this.name=qt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let l;const h=new dt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ye);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Sa(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Qx(h),l.distance=u;break;case"spot":l=new $x(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Jn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}}class Ev{constructor(){this.name=qt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ue}extendParams(t,e,n){const i=[];t.color=new dt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Ye),t.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ae))}return Promise.all(i)}}class Av{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class Tv{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new gt(o,o)}return Promise.all(r)}}class wv{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Rv{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Cv{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new dt(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],Ye)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,Ae)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Pv{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Lv{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new dt().setRGB(o[0],o[1],o[2],Ye),Promise.all(r)}}class Iv{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Dv{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new dt().setRGB(o[0],o[1],o[2],Ye),a.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,Ae)),Promise.all(r)}}class Nv{constructor(t){this.parser=t,this.name=qt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(r)}}class kv{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Uv{constructor(t){this.parser=t,this.name=qt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}}class Ov{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Fv{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Bv{constructor(t){this.name=qt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class zv{constructor(t){this.name=qt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==ln.TRIANGLES&&l.mode!==ln.TRIANGLE_STRIP&&l.mode!==ln.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const m of u){const _=new kt,g=new I,p=new Qt,x=new I(1,1,1),v=new _n(m.geometry,m.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&x.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,_.compose(g,p,x));for(const b in c)if(b==="_COLOR_0"){const P=c[b];v.instanceColor=new kc(P.array,P.itemSize,P.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,c[b]);_e.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const ff="glTF",Ws=12,Mu={JSON:1313821514,BIN:5130562};class Gv{constructor(t){this.name=qt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Ws),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ff)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ws,r=new DataView(t,Ws);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Mu.JSON){const l=new Uint8Array(t,Ws+a,o);this.content=n.decode(l)}else if(c===Mu.BIN){const l=Ws+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Hv{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=Oc[h]||h.toLowerCase();o[u]=a[h]}for(const h in t.attributes){const u=Oc[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[t.attributes[h]],d=ps[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const _=d.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}u(d)},o,l,Ye,f)})})}}class Vv{constructor(){this.name=qt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Wv{constructor(){this.name=qt.KHR_MESH_QUANTIZATION}}class pf extends xr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,m=t*l,_=m-l,g=-2*d+3*f,p=d-f,x=1-g,v=p-f+u;for(let b=0;b!==o;b++){const P=a[_+b+o],A=a[_+b+c]*h,E=a[m+b+o],C=a[m+b]*h;r[b]=x*P+v*A+g*E+p*C}return r}}const jv=new Qt;class Xv extends pf{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return jv.fromArray(r).normalize().toArray(r),r}}const ln={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yu={9728:qe,9729:sn,9984:Ed,9985:ha,9986:$s,9987:Zn},Su={33071:bi,33648:xa,10497:Vi},To={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Oc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qv={CUBICSPLINE:void 0,LINEAR:ur,STEP:hr},wo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Sl({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),s.DefaultMaterial}function Li(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Jn(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Kv(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,h=t.length;l<h;l++){const u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){const u=t[l];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function $v(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jv(s){let t;const e=s.extensions&&s.extensions[qt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ro(e.attributes):t=s.indices+":"+Ro(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Ro(s.targets[n]);return t}function Ro(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Fc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Zv=new kt;class tM{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new yv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Yx(this.options.manager):this.textureLoader=new tv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Li(r,o,i),Jn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const a=e[i].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[qt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(ar.resolveURL(e.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=To[i.type],o=ps[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new fe(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=To[i.type],l=ps[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(d&&d!==u){const p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=e.cache.get(x);v||(_=new l(o,p*d,i.count*d/h),v=new px(_,d/h),e.cache.add(x,v)),g=new fl(v,c,f%d/h,m)}else o===null?_=new l(i.count*c):_=new l(o,f,i.count*c),g=new fe(_,c,m);if(i.sparse!==void 0){const p=To.SCALAR,x=ps[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,P=new x(a[1],v,i.sparse.count*p),A=new l(a[2],b,i.sparse.count*c);o!==null&&(g=new fe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,C=P.length;E<C;E++){const M=P[E];if(g.setX(M,A[E*c]),c>=2&&g.setY(M,A[E*c+1]),c>=3&&g.setZ(M,A[E*c+2]),c>=4&&g.setW(M,A[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){const i=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=yu[f.magFilter]||sn,h.minFilter=yu[f.minFilter]||Zn,h.wrapS=Su[f.wrapS]||Vi,h.wrapT=Su[f.wrapT]||Vi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qe&&h.minFilter!==sn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const a=i.images[t],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(_){const g=new Pe(_);g.needsUpdate=!0,f(g)}),e.load(ar.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Jn(u,a),u.userData.mimeType=a.mimeType||Qv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[qt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[qt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[qt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new gl,Sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new ef,Sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Sl}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let a;const o={},c=r.extensions||{},l=[];if(c[qt.KHR_MATERIALS_UNLIT]){const u=i[qt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,e))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new dt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Ye),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",u.baseColorTexture,Ae)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=je);const h=r.alphaMode||wo.OPAQUE;if(h===wo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===wo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ue&&(l.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new gt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ue&&(l.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ue){const u=r.emissiveFactor;o.emissive=new dt().setRGB(u[0],u[1],u[2],Ye)}return r.emissiveTexture!==void 0&&a!==Ue&&l.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,Ae)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Jn(u,r),e.associations.set(u,{materials:t}),r.extensions&&Li(i,u,r),u})}createUniqueName(t){const e=ce.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[qt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return Eu(c,o,e)})}const a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o],h=Jv(l),u=i[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[qt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Eu(new ve,l,e),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?Yv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const _=h[d],g=a[d];let p;const x=l[d];if(g.mode===ln.TRIANGLES||g.mode===ln.TRIANGLE_STRIP||g.mode===ln.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new gx(_,x):new ae(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ln.TRIANGLE_STRIP?p.geometry=xu(p.geometry,Nd):g.mode===ln.TRIANGLE_FAN&&(p.geometry=xu(p.geometry,Ic));else if(g.mode===ln.LINES)p=new xx(_,x);else if(g.mode===ln.LINE_STRIP)p=new ml(_,x);else if(g.mode===ln.LINE_LOOP)p=new vx(_,x);else if(g.mode===ln.POINTS)p=new _l(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&$v(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Jn(p,r),g.extensions&&Li(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&Li(i,u[0],r),u[0];const f=new Te;r.extensions&&Li(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Oe(cl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new hl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Jn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const f=new kt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new pl(o,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],m=i.samplers[d.sampler],_=d.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let x=0,v=f.length;x<v;x++){const b=f[x],P=d[x],A=m[x],E=_[x],C=g[x];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const M=n._createAnimationTracks(b,P,A,E,C);if(M)for(let y=0;y<M.length;y++)p.push(M[y])}return new Gx(r,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Zv)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Zd:l.length>1?h=new Te:l.length===1?h=l[0]:h=new _e,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Jn(h,r),r.extensions&&Li(n,h,r),r.matrix!==void 0){const u=new kt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new Te;n.name&&(r.name=i.createUniqueName(n.name)),Jn(r,n),n.extensions&&Li(e,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Sn||f instanceof Pe)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){const a=[],o=t.name?t.name:t.uuid,c=[];pi[r.path]===pi.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(pi[r.path]){case pi.weights:l=Es;break;case pi.rotation:l=As;break;case pi.position:case pi.scale:l=Ts;break;default:switch(n.itemSize){case 1:l=Es;break;case 2:case 3:default:l=Ts;break}break}const h=i.interpolation!==void 0?qv[i.interpolation]:ur,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const m=new l(c[f]+"."+pi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Fc(e.constructor),i=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof As?Xv:pf;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function eM(s,t,e){const n=t.attributes,i=new kn;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){const h=Fc(ps[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const _=Fc(ps[f.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Un;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Eu(s,t,e){const n=t.attributes,i=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=Oc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(t.indices!==void 0&&!s.index){const a=e.getDependency("accessor",t.indices).then(function(o){s.setIndex(o)});i.push(a)}return Jt.workingColorSpace!==Ye&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Jt.workingColorSpace}" not supported.`),Jn(s,t),eM(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Kv(s,t.targets,e):s})}var Rl=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(e)?t:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),v=0;v<p.length;++v){var b=p.charCodeAt(v);x[v]=b>96?b-97:b>64?b-39:b+4}for(var P=0,v=0;v<p.length;++v)x[P++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,P)}function c(p,x,v,b,P,A){var E=r.exports.sbrk,C=v+3&-4,M=E(C*b),y=E(P.length),S=new Uint8Array(r.exports.memory.buffer);S.set(P,y);var w=p(M,v,b,y,P.length);if(w==0&&A&&A(M,C,b),x.set(S.subarray(M,M+v*b)),E(M-E(0)),w!=0)throw new Error("Malformed buffer data: "+w)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var b=v.data;x.pending-=b.count,x.requests[b.id][b.action](b.value),delete x.requests[b.id]},x}function m(p){for(var x="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+g.toString(),v=new Blob([x],{type:"text/javascript"}),b=URL.createObjectURL(v),P=0;P<p;++P)u[P]=d(b);URL.revokeObjectURL(b)}function _(p,x,v,b,P){for(var A=u[0],E=1;E<u.length;++E)u[E].pending<A.pending&&(A=u[E]);return new Promise(function(C,M){var y=new Uint8Array(v),S=f++;A.pending+=p,A.requests[S]={resolve:C,reject:M},A.object.postMessage({id:S,count:p,size:x,source:y,mode:b,filter:P},[y.buffer])})}function g(p){a.then(function(){var x=p.data;try{var v=new Uint8Array(x.count*x.size);c(r.exports[x.mode],v,x.count,x.size,x.source,r.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(b){self.postMessage({id:x.id,count:x.count,action:"reject",value:b})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,v,b,P){c(r.exports.meshopt_decodeVertexBuffer,p,x,v,b,r.exports[l[P]])},decodeIndexBuffer:function(p,x,v,b){c(r.exports.meshopt_decodeIndexBuffer,p,x,v,b)},decodeIndexSequence:function(p,x,v,b){c(r.exports.meshopt_decodeIndexSequence,p,x,v,b)},decodeGltfBuffer:function(p,x,v,b,P,A){c(r.exports[h[P]],p,x,v,b,r.exports[l[A]])},decodeGltfBufferAsync:function(p,x,v,b,P){return u.length>0?_(p,x,v,h[b],l[P]):a.then(function(){var A=new Uint8Array(p*x);return c(r.exports[h[b]],A,p,x,v,r.exports[l[P]]),A})}}})();const nM="bin",Cl=s=>`models/${s}.${nM}`;let Bc=null;async function iM(){if(Bc)return;const s=new wl;s.setMeshoptDecoder(Rl),Bc=(await s.loadAsync(Cl("props"))).scene}const mf=new Set(["log_small","log_hollow"]);function gf(s,t){if(t&&mf.has(t)){const n=new dt(s.trunk??5916208);return{structure:n.clone().multiplyScalar(.9),secondary:n.clone().lerp(new dt(13219733),.4),panel:new dt(13217923),trim:new dt(16054525)}}const e=new dt(11187391).lerp(new dt(s.snow),.25);return{structure:new dt(3028290).lerp(new dt(s.fog),.12),secondary:e,panel:new dt(s.eventA??14042415),trim:new dt(s.eventB??16111470)}}const Au=new Map;function Tu(s,t,e){const n=`${e}:${s}`;let i=Au.get(n);if(!i){const r=t[s]??new dt(8947848);i=s==="trim"?new Ee({color:r,emissive:r.clone().multiplyScalar(.35)}):new Ee({color:r}),Au.set(n,i)}return i}function Qn(s,t,e=1){const n=Bc.getObjectByName(s),i=gf(t,s),r=`${mf.has(s)?"wood":"evt"}:${t.snow}:${t.eventA}`,a=n.clone();a.traverse(c=>{c.isMesh&&(Array.isArray(c.material)?c.material=c.material.map(l=>Tu(l.name,i,r)):c.material=Tu(c.material.name,i,r),c.castShadow=!0)});const o=new Te;return o.add(a),o.scale.setScalar(e),o}const Zs=6.5/17,wn=.15,Rn=.185,zc=28.7,_a=s=>8.58-.36*(cl.clamp(s,8,28)-8),Gc=1.45,js={lipDz:Gc,lipDrop:(_a(zc-Gc/Rn)-1.4)*wn,halfW:50*Zs,blend:2.4},Xs=.052,Qr=.036,Zr=.032,Co=(s,t,e)=>{const n=document.createElement("canvas");n.width=s,n.height=t;const i=n.getContext("2d");e(i,s,t);const r=new Ia(n);return r.colorSpace=Ae,r};class _f{constructor(t){this.terrain=t,this.group=new Te,this.openT=-1,this.phase="idle";const e=new Ee({color:2304051}),n=t.gateLanes,i=(n[0].x+n[n.length-1].x)/2,r=n[0].z,a=t.theme,o=gf(a);this.cx=i,this.z=r;const c=100*Zs,l=r-Gc,h=l+zc*Rn,u=t.heightAt(i,r)-_a((h-r)/Rn)*wn,f=Qn("pavilion",a);f.scale.set(Zs,wn,Rn),f.position.set(i,u,h),f.rotation.y=Math.PI,this.group.add(f),this.pav=f,this.hideZ=l-1.5;const d=c/2;t.surface=(P,A)=>{if(Math.abs(P-i)>d)return-1/0;const E=(h-A)/Rn;return E<8||E>zc?-1/0:u+_a(E)*wn},this.screens=new Te,this.accA="#"+new dt(a.eventA??14042415).getHexString(),this.accB="#"+new dt(a.eventB??16111470).getHexString(),this.tickerTex=null,this.tickerMat=new Ue({color:16777215});const m=new ae(new In(15,1.84),this.tickerMat),_=Math.atan(5.8*Rn/(10.4*wn));m.rotation.order="YXZ",m.rotation.set(_,Math.PI,0),m.position.set(i-.3*Zs,u+33.6*wn-Math.sin(_)*.09,h-20.3*Rn-Math.cos(_)*.09),this.screens.add(m),this.sideSignMats=[];const g=Math.atan(4.8*Rn/(11.1*wn));for(const P of[-1,1]){const A=new Ue({map:Co(512,172,(C,M,y)=>{C.fillStyle="#0a0e16",C.fillRect(0,0,M,y),C.strokeStyle=this.accA,C.lineWidth=10,C.strokeRect(8,8,M-16,y-16),C.font="bold 108px sans-serif",C.textAlign="center",C.textBaseline="middle",C.fillStyle=this.accB,C.fillText("START",M/2,y/2+6)})}),E=new ae(new In(4.6,1.55),A);E.rotation.order="YXZ",E.rotation.set(g,Math.PI,0),E.position.set(i+P*36.5*Zs,u+33.45*wn-Math.sin(g)*.09,h-20.8*Rn-Math.cos(g)*.09),this.screens.add(E),this.sideSignMats.push(A)}this.group.add(this.screens),this.smokers=[],this.pyroPorts=[];const p=u+60.6*wn-.8;this.trussY=p+1.6;for(const P of[-.36,-.12,.12,.36])this.pyroPorts.push(new I(i+P*c,p,l+.4));for(const P of[-1,1]){const A=i+P*(c/2+.9),E=new ae(new rn(.9,.65,.9),e);E.position.set(A,t.heightAt(A,r-1)+.35,r-1),this.smokers.push(E.position.clone()),this.group.add(E)}this.wands=[],this.laneLightMats=[];const x=r-.45-3.1*Zr,v=u+_a((h-x)/Rn)*wn,b=new Ee({color:o.trim,emissive:o.trim.clone().multiplyScalar(.35)});this.laneScreens=[];for(const P of n){const A=P.x+3.1*Xs,E=Qn("start_gate",a);E.scale.set(Xs,Qr,Zr),E.position.set(A,v-.12,x);const C=this.laneScreens.length+1,M=new Ue({color:16777215});for(const L of[-35.95,29.65]){const k=new ae(new In(11*Xs,25*Qr),M);k.position.set(A+L*Xs,v-.12+38.7*Qr,x+4.2*Zr+.035),this.group.add(k)}this.laneScreens.push({mat:M,no:C,name:null});const y=new Te;y.position.set(11.2,43.4,3.6);const S=new ae(new rn(28,2,2),b);S.position.x=-14,y.add(S),E.add(y),this.wands.push(y),this.group.add(E);const w=new Ue({color:14042415});this.laneLightMats.push(w);for(const L of[-33.4,29.1]){const k=new ae(new br(.085,8,6),w);k.position.set(A+L*Xs,v-.12+69*Qr,x+9*Zr),this.group.add(k)}}this.ledMat=new Ue({color:3718648});for(const P of[-2,-3.2]){const A=new ae(new rn(c-3,.16,.14),this.ledMat);A.position.set(i,t.heightAt(i,r+P)+.15,r+P),this.group.add(A)}this.screenMat=new Ue({color:860723}),this.setRoster([]),this.group.traverse(P=>{P.isMesh&&(P.castShadow=!0)})}setRoster(t){const e=t.filter(Boolean),n="RACE STARTING  •  "+(e.length?e.join("  •  ")+"  •  ":"");this.tickerTex?.dispose(),this.tickerTex=Co(2048,256,(i,r,a)=>{i.fillStyle="#0a0e16",i.fillRect(0,0,r,a);for(let u=0;u<r;u+=32)for(const f of[0,a-26])i.fillStyle=u/32%2?"#e8edf4":"#12161e",i.fillRect(u,f,32,26);i.textBaseline="middle",i.fillStyle=this.accB;let o=130,c=0,l=1,h=1;for(;o>=56&&(i.font=`bold ${o}px sans-serif`,c=i.measureText(n).width,l=Math.max(1,Math.round(r/c)),h=r/(l*c),!(h>=.85&&h<=1.25));o-=8);i.setTransform(h,0,0,1,0,0);for(let u=0;u<l;u++)i.fillText(n,u*c,a/2+8)}),this.tickerTex.wrapS=Vi,this.tickerMat.map=this.tickerTex,this.tickerMat.needsUpdate=!0;for(const[i,r]of this.laneScreens.entries()){const a=t[i]??null;r.mat.map&&r.name===a||(r.name=a,r.mat.map?.dispose(),r.mat.map=Co(128,256,(o,c,l)=>{if(o.fillStyle="#0a0e16",o.fillRect(0,0,c,l),o.strokeStyle=this.accA,o.lineWidth=6,o.strokeRect(5,5,c-10,l-10),o.textAlign="center",o.fillStyle=this.accB,o.font="bold 110px sans-serif",o.fillText(String(r.no),c/2,a?128:150),a){o.fillStyle="#e8edf4";let h=30;for(o.font=`bold ${h}px sans-serif`;h>14&&o.measureText(a).width>c-18;)h-=2,o.font=`bold ${h}px sans-serif`;o.fillText(a,c/2,200)}}),r.mat.needsUpdate=!0)}}setPhase(t){this.phase=t;const e=t==="go"?4120683:t==="set"?16098851:14042415;for(const n of this.laneLightMats)n.color.setHex(e);t==="go"&&this.openT<0&&(this.openT=0)}update(t,e,n,i,r){if(r!==void 0){const c=r<this.hideZ;this.pav.visible=c,this.screens.visible=c}this.tickerTex&&(this.tickerTex.offset.x+=t*.045);const a=.66+.34*Math.sin(e*(this.phase==="go"?11:2.6));for(const c of this.sideSignMats)c.color.setScalar(a);const o=.5+.5*Math.sin(e*(this.phase==="go"?9:2.1));if(this.ledMat.color.setHSL(.55,.9,.3+o*.35),this.screenMat.color.setHSL(.58,.75,.1+.09*(.5+.5*Math.sin(e*1.3))),n&&this.openT<0&&Math.random()<t*1.2){const c=this.smokers[Math.floor(Math.random()*this.smokers.length)];n.spawn(c.x,c.y+.3,c.z,(Math.random()-.5)*.8,.7+Math.random()*.5,.7,2.6,2.4)}if(this.openT>=0){const c=this.openT;this.openT+=t;const l=Math.min(1,this.openT/.55),h=1-Math.pow(1-l,3);for(const u of this.wands)u.rotation.z=h*1.45;if(i&&this.openT<1.7){for(const u of this.pyroPorts)i.burst(u,{x:0,z:0},{count:5,speed:1.5,up:12+Math.random()*6,spread:Math.PI,size:1.5,life:1.1});if(Math.floor(c*5)!==Math.floor(this.openT*5)){const u=this.cx+(Math.random()-.5)*16;i.burst({x:u,y:this.trussY+2.5,z:this.z},{x:0,z:0},{count:22,speed:7,up:9,spread:Math.PI,size:1.2,life:.9})}}if(n&&this.openT<2.6){for(const[u,f]of this.smokers.entries())if(Math.random()<t*14){const d=u===0?1:-1;n.spawn(f.x,f.y+.3,f.z,d*(2.2+Math.random()*1.6),.8,1.4,2.6+Math.random()*1.4,2)}}}}}const pr=[{id:"race",name:"Downhill Race",short:"RACE",p:.2,scored:"time",length:1800,tag:"First to the line. The full mountain."},{id:"combined",name:"Combined",short:"COMBINED",p:.2,scored:"both",length:1800,tag:"Race time plus style points — both count."},{id:"glade",name:"Glade Sprint",short:"GLADE",p:.2,scored:"time",length:950,solo:!0,tag:"Short and fast through the trees. Solo runs, times posted at the end."},{id:"bigair",name:"Big Air",short:"BIG AIR",p:.2,scored:"style",length:420,solo:!0,tag:"One kicker. Judged on style alone, scores posted at the end."},{id:"halfpipe",name:"Halfpipe",short:"PIPE",p:.2,scored:"style",length:575,solo:!0,tag:"Five or six hits, all style. Scores posted at the end."}];function bf(s){return pr.find(t=>t.id===s)??null}function sM(s=Math.random()){let t=0;for(const e of pr)if(t+=e.p,s<t)return e;return pr[0]}function rM(s){const t=s.map((n,i)=>({t:n,i})).sort((n,i)=>n.t-i.t),e=new Array(s.length).fill(0);return t.forEach((n,i)=>{const r=Math.max(1,6-(i+1))*1e3,a=t[i+1],o=a&&i<4?Math.max(0,a.t-n.t):0;e[n.i]=r+Math.min(999,Math.round(o*500))}),e}const aM={bigair:260,halfpipe:420};function Hc(s){const t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(2).padStart(5,"0")}`}function oM(s,t,e){if(s<=0)return 0;const n=.35+.65*Math.min(1,Math.max(0,e));return Math.max(0,Math.round(s*n*(1+.12*t)-(t<0?10:0)))}function cM(s,{playerPos:t,playerStyle:e,playerTime:n,bots:i,rng:r}){const a=s.scored,o=i.map(m=>{const _=t-m.rank;if(m.time!=null)return m.time;const g=1.4+r()*1.2;return Math.max(5,n-_*g+(r()-.5)*.6*g)});if(a!=="both"){const m=i.map((p,x)=>({rank:p.rank,i:x})).sort((p,x)=>p.rank-x.rank);let _=n;for(const p of m.filter(x=>x.rank>t))o[p.i]=Math.max(o[p.i],_+.12),_=o[p.i];let g=n;for(const p of m.filter(x=>x.rank<t).reverse())o[p.i]=Math.max(5,Math.min(o[p.i],g-.12)),g=o[p.i]}const c=a==="both"?rM([n,...o]):[n,...o].map(()=>0),l=c[0],h=a==="style"?e:a==="both"?l+e:l,u=Math.max(35,.1*h),f=aM[s.id]??0,d=i.map((m,_)=>{const g=t-m.rank,p=o[_],x=c[_+1];let v=0;if(e>0&&a==="both")v=Math.max(0,Math.round(e*(1+.1*g)+(r()-.5)*.16*e));else if(e>0&&a==="style"){const P=(r()-.5)*.5*u;v=Math.max(0,Math.round(h+g*u+P))}else a==="style"&&g>0&&f&&(v=Math.round(g*f+(r()-.5)*.5*f));const b=a==="style"?v:a==="both"?x+v:x;return{rank:m.rank,time:p,timePts:x,style:v,total:b}});if(a==="both"){const m=Math.max(20,Math.round(.03*h)),_=[...d].sort((v,b)=>v.rank-b.rank),g=_.filter(v=>v.rank>t);for(let v=g.length-2;v>=0;v--){const b=g[v+1].total+m;g[v].total<b&&(g[v].style=b-g[v].timePts,g[v].total=b)}let p=h;for(const v of g)v.total>p-m&&(v.style=Math.max(0,p-m-v.timePts),v.total=v.timePts+v.style),p=v.total;let x=h;for(const v of _.filter(b=>b.rank<t).reverse())v.total<x+m&&(v.style=x+m-v.timePts,v.total=v.timePts+v.style),x=v.total}return{player:{time:n,timePts:l,style:e,total:h},bots:d}}const ke={halfWidth:55,meshHalfWidth:110},Cn={axisY:19.8,rIn0:9.8,rInK:.05,rOut0:12.9,rOutK:.035,flare:1.8,flareA:26,lift:1};function xf(s,t){const e=pt(t,-s.halfL,s.halfL)/s.sc,n=Math.max(0,(Math.abs(e)-Cn.flareA)/(50-Cn.flareA));return{rIn:(Cn.rIn0+Cn.rInK*e)*s.sc,rOut:(Cn.rOut0+Cn.rOutK*e+Cn.flare*n*n)*s.sc}}function Po(s,t,e){const n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)-.5}let Lo=null;function vf(){if(Lo)return Lo;const s=new ka(1.1,1),t=s.attributes.position;for(let e=0;e<t.count;e++){const n=Po(t.getX(e),t.getY(e),t.getZ(e));t.setXYZ(e,t.getX(e)*(1+n*.22),t.getY(e)*(1+Po(t.getY(e),t.getZ(e),t.getX(e))*.18),t.getZ(e)*(1+Po(t.getZ(e),t.getX(e),t.getY(e))*.22))}return s.computeVertexNormals(),s.translate(0,.55,0),Lo=s,s}const ms=64,lM=.42;let Io=null;function hM(){if(Io)return Io;const s=vf().attributes.position,t=new Float32Array(ms).fill(0);for(let e=0;e<s.count;e++){const n=s.getY(e);if(n<-.05||n>1.45)continue;const i=s.getX(e),r=s.getZ(e),a=Math.hypot(i,r),o=Math.atan2(r,i);for(let c=0;c<ms;c++){let l=c/ms*Math.PI*2-o;l=Math.atan2(Math.sin(l),Math.cos(l)),!(Math.abs(l)>lM)&&(t[c]=Math.max(t[c],a*Math.cos(l)))}}return Io=t,t}function Mf(s,t,e){const n=hM(),i=Math.cos(s.rot),r=Math.sin(s.rot),a=t*i-e*r,o=t*r+e*i,c=Math.hypot(a,o);let l=Math.atan2(o,a)/(Math.PI*2);l=(l-Math.floor(l))*ms;const h=Math.floor(l)%ms,u=l-Math.floor(l),f=(n[h]*(1-u)+n[(h+1)%ms]*u)*s.sc,d=c>1e-6?1/c:0;return{depth:f-c,nx:t*d,nz:e*d}}class yf{constructor(t,e=vr.utah,n="race"){this.seed=t>>>0,this.theme=e,this.format=n,this.length=bf(n).length;const i=n==="bigair"||n==="halfpipe",r=ii(this.seed);this.ph=Array.from({length:8},()=>r()*Math.PI*2),this.jumps=[];let a=170+r()*80;if(n==="bigair")this.jumps.push({s:230,x:this.centerAt(230),w:30,big:!0});else if(!i)for(;a<this.length-220;)this.jumps.push({s:a,x:this.centerAt(a)+(r()-.5)*36,w:15+r()*6}),a+=190+r()*150;for(this.drops=[],a=320+r()*160;!i&&a<this.length-300;)this.jumps.some(S=>Math.abs(S.s-a)<60)||this.drops.push({s:a,h:(4+r()*6)*e.cliffMul}),a+=380+r()*260;const o=700+r()*600;!i&&o<this.length-300&&!this.jumps.some(S=>Math.abs(S.s-o)<80)&&this.drops.push({s:o,h:(12+r()*5)*Math.max(.7,e.cliffMul)}),this.crevices=[];for(let S=0;S<(i?0:4);S++){const w=250+r()*(this.length-500);this.jumps.some(L=>Math.abs(L.s-w)<50)||this.crevices.push({s:w,x:this.centerAt(w)+(r()-.5)*70,w:14+r()*12,d:2.5+r()*2})}this.bridges=[];let c=340+r()*160;for(;!i&&c<this.length-320;)!this.jumps.some(w=>Math.abs(w.s-c)<80)&&!this.drops.some(w=>Math.abs(w.s-c)<90)?(this.bridges.push({s:c,h:6+r()*2.5,gapX:this.centerAt(c)+(r()-.5)*42,gapW:12+r()*4,len:21,lipH:2.2}),c+=420+r()*260):c+=70+r()*40;this.spines=[];for(let S=0;S<(i?0:2);S++){const w=420+r()*700;w>this.length-340||this.spines.push({s0:w,s1:w+220+r()*200,xOff:(r()<.5?-1:1)*(10+r()*18),h:3.2+r()*2.4,w:7+r()*4})}this.pipes=[],n==="halfpipe"&&this.pipes.push({s0:140,s1:this.length-200,off:0,w:14,d:7.4});for(let S=0;S<24&&this.pipes.length===0&&!i;S++){const w=380+r()*(this.length-800),L=w+80+r()*35;!this.jumps.some(U=>U.s>w-35&&U.s<L+45)&&!this.drops.some(U=>U.s>w-35&&U.s<L+45)&&!this.bridges.some(U=>U.s>w-55&&U.s<L+60)&&!this.spines.some(U=>w<U.s1+30&&L>U.s0-30)&&this.pipes.push({s0:w,s1:L,off:(r()-.5)*12,w:13+r()*2,d:6.8+r()*1.2})}this.ledges=[];for(let S=0;S<14&&this.ledges.length<2&&!i;S++){const w=300+r()*(this.length-700),L=w+100+r()*60;!this.jumps.some(U=>U.s>w-30&&U.s<L+30)&&!this.bridges.some(U=>U.s>w-55&&U.s<L+55)&&!this.pipes.some(U=>w<U.s1+50&&L>U.s0-50)&&!this.ledges.some(U=>w<U.s1+80&&L>U.s0-80)&&this.ledges.push({s0:w,s1:L,side:r()<.5?-1:1,h:(3.5+r()*2.5)*Math.max(.6,e.cliffMul),uFace:.34+r()*.2})}this.obstacles=[];const l=[],h=[],u=(S,w,L)=>{const k=.8+r()*.9,U=-w;l.push({x:S,z:U,sc:k,rot:r()*Math.PI*2}),L&&this.obstacles.push({x:S,z:U,r:1.1*k,kind:"tree"})},f=(S,w,L)=>{const k=1.1+r()*1.6,U=-w,H=r()*Math.PI*2;h.push({x:S,z:U,sc:k,rot:H}),L&&this.obstacles.push({x:S,z:U,r:1.35*k,kind:"rock",sc:k,rot:H})},d=S=>this.bridges.some(w=>Math.abs(w.s-S)<w.len+12),m=S=>this.jumps.some(w=>Math.abs(w.s-S)<(w.big?150:50)),_=e.treeMul,g=pt(11/Math.max(.05,_),6,200);for(const S of[-1,1]){let w=70+r()*8;for(;w<this.length+60;){const k=.94+nn(w*.01+S*3.3,this.seed+5)*.08+r()*.08;u(this.centerAt(w)+S*ke.halfWidth*k,w,k<1),r()<.65&&u(this.centerAt(w)+S*ke.halfWidth*(k+.1+r()*.1),w+3+r()*4,!1),w+=g*(.7+r()*.6)}}const p=S=>this.pipes.some(w=>S>w.s0-30&&S<w.s1+30),x=(S,w)=>this.pipes.some(L=>w>L.s0-30&&w<L.s1+30&&Math.abs(S-(this.centerAt(w)+L.off))<L.w*2.1),v=(S,w)=>this.ledges.some(L=>{if(w<L.s0-20||w>L.s1+20)return!1;const k=(S-this.centerAt(w))/ke.halfWidth*L.side;return Math.abs(k-L.uFace)<.09});if(this.glades=[],n==="glade")for(const S of[-1,1])this.glades.push({s0:150,s1:this.length-170,side:S,depth:.9,pathPh:r()*Math.PI*2,pathFreq:.018+r()*.01});let b=_<.3||i||n==="glade"?this.length:220+r()*200;for(;b<this.length-260;)!d(b)&&!m(b)&&!p(b)?(this.glades.push({s0:b,s1:b+120+r()*140,side:r()<.5?-1:1,depth:.46+r()*.22,pathPh:r()*Math.PI*2,pathFreq:.03+r()*.02}),b+=340+r()*300):b+=80;for(const S of this.glades){const w=L=>{const k=(L-S.s0)*S.pathFreq+S.pathPh;return 1-S.depth*(.5+.3*Math.sin(k)+.17*Math.sin(k*2.7+1.3))};for(let L=S.s0;L<S.s1;L+=4.2){const k=w(L),U=.065+.02*Math.sin(L*.05+S.pathPh);for(let H=0;H<5;H++){const W=1.02-S.depth*r()*1.04;if(Math.abs(W-k)<U)continue;const B=this.centerAt(L)+S.side*ke.halfWidth*W+(r()-.5)*3,et=L+(r()-.5)*4.2;v(B,et)||u(B,et,W<1)}}}const P=i?0:Math.round(34*pt(_,.1,1.2));for(let S=0;S<P;S++){const w=150+r()*(this.length-280),L=this.centerAt(w)+(r()-.5)*ke.halfWidth*1.1;m(w)||d(w)||x(L,w)||v(L,w)||u(L,w,!0)}const A=pt(Math.round(4*e.rockMul),2,8);for(let S=0;S<A;S++){const w=200+r()*(this.length-420);if(d(w)||m(w))continue;const L=r()<.5?-1:1,k=this.centerAt(w)+L*ke.halfWidth*(.7+r()*.22),U=4+Math.floor(r()*5);for(let H=0;H<U;H++){const W=k+(r()-.5)*11,B=w+(r()-.5)*15;x(W,B)||v(W,B)||f(W,B,!0)}}const E=i?0:pt(Math.round(26*e.rockMul),8,55);for(let S=0;S<E;S++){const w=160+r()*(this.length-320),L=this.centerAt(w)+(r()-.5)*ke.halfWidth*1.4;m(w)||d(w)||x(L,w)||v(L,w)||f(L,w,Math.abs(L-this.centerAt(w))<ke.halfWidth)}this.logs=[];const C=i?0:7+Math.floor(r()*5);for(let S=0;S<C;S++){const w=180+r()*(this.length-360),L=this.centerAt(w)+(r()-.5)*ke.halfWidth*1.15;if(m(w)||d(w)||x(L,w)||v(L,w))continue;const k=r()*Math.PI*2,U=.038+r()*.018;this.logs.push({x:L,z:-w,rot:k,sc:U,kind:"log_small"});for(const H of[-30,30])this.obstacles.push({x:L+Math.cos(k)*H*U,z:-w-Math.sin(k)*H*U,r:22*U,kind:"log"})}this.grindLogs=[];for(const S of this.drops){if(this.grindLogs.length>=2)break;if(S.h<3.5||S.h>10||S.s<320||S.s>this.length-320||d(S.s)||p(S.s))continue;const w=this.centerAt(S.s)+(r()<.5?-1:1)*(7+r()*13);if(v(w,S.s))continue;const L=(r()-.5)*.14,k=.05+r()*.012,U=100*k,H=S.s-2.5,W=this.heightAt(w,-H)+1.15;this.grindLogs.push({x:w,s0:H,ax:Math.sin(L),az:Math.cos(L),sc:k,len:U,topY:W,bumpH:.9})}if(this.boostGates=[],n==="bigair"){const S=this.jumps[0];for(const w of[150,110,70])this.boostGates.push({s:S.s-w,x:this.centerAt(S.s-w),w:2.2})}else if(n==="halfpipe"){const S=this.pipes[0];for(const w of[190,260,330])this.boostGates.push({s:w,x:this.centerAt(w)+S.off,w:2.2})}else if(n!=="glade"){let S=260+r()*120;for(;S<this.length-200;){const w=!m(S)&&!d(S)&&!p(S)&&!this.drops.some(k=>Math.abs(k.s-S)<50),L=this.centerAt(S)+(r()-.5)*16;w&&!v(L,S)?(this.boostGates.push({s:S,x:L,w:2.2}),S+=200+r()*140):S+=45}}const M=(S,w)=>this.boostGates.some(L=>Math.abs(w-L.s)<5&&Math.abs(S-L.x)<L.w+2);this.obstacles=this.obstacles.filter(S=>!M(S.x,-S.z));for(const S of[l,h])for(let w=S.length-1;w>=0;w--)M(S[w].x,-S[w].z)&&S.splice(w,1);for(let S=0,w=i?0:1+(r()<.55?1:0),L=0;S<w&&L<40;L++){const k=280+r()*(this.length-620),U=this.centerAt(k)+(r()-.5)*ke.halfWidth*.8;if(m(k)||d(k)||x(U,k)||v(U,k))continue;const H=(r()-.5)*.4,W=.48+r()*.07,B=Math.sin(H),et=Math.cos(H),nt=50*W,ft=at=>this.heightAt(U+B*at,-k+et*at),Rt=ft(nt),Ut=ft(-nt);let q=!0;for(let at=-4;at<=4&&q;at++){const tt=at/5*nt,xt=(Rt+Ut)/2+(Rt-Ut)/2*(tt/nt),Mt=ft(tt)-xt;(Mt<-2.4||Mt>1.6)&&(q=!1)}if(!q)continue;S++,this.logs.push({x:U,z:-k,rot:H,sc:W,kind:"log_hollow"});const st=(at,tt)=>{const xt=tt-k,Mt=at-U,Nt=Mt*B-xt*et,Yt=Mt*et+xt*B;return Math.abs(Nt)<nt+3&&Math.abs(Yt)<16*W+2};this.obstacles=this.obstacles.filter(at=>at.kind==="log"||!st(at.x,-at.z));for(const at of[l,h])for(let tt=at.length-1;tt>=0;tt--)st(at[tt].x,-at[tt].z)&&at.splice(tt,1)}this.hollowTubes=this.logs.filter(S=>S.kind==="log_hollow").map(S=>{const w=Math.sin(S.rot),L=Math.cos(S.rot),k=50*S.sc,U=this.heightAt(S.x+w*k,S.z+L*k),H=this.heightAt(S.x-w*k,S.z-L*k);return S.pitch=Math.atan2(U-H,2*k),S.axY0=(U+H)/2+Cn.lift,S.posY=S.axY0-Cn.axisY*S.sc*Math.cos(S.pitch),{x:S.x,s0:-S.z,ax:w,az:L,sc:S.sc,halfL:k,axY0:S.axY0,axSlope:(U-H)/(2*k)}});const y=this.centerAt(4);this.apron={cx:y,lipS:4+js.lipDz,lipY:this.heightAt(y,-4)-js.lipDrop},this.obstacles.sort((S,w)=>-S.z- -w.z),this._treeXf=l,this._rockXf=h}centerAt(t){const e=pt(t,0,this.length);return 24*Math.sin(e*.0081+this.ph[0])+16*Math.sin(e*.0031+this.ph[1])}heightAt(t,e){const n=-e,i=pt(n,0,this.length);let r;n<0||n<=this.length?r=n:r=this.length+(n-this.length)*.12;let a=-.5*r+16*Math.sin(i*.011+this.ph[2])+9*Math.sin(i*.0047+this.ph[3]);const o=this.centerAt(n),c=(t-o)/ke.halfWidth;a+=5*c*c;const l=Math.abs(c);if(l>.85){const d=l-.85;a+=130*(1-Math.exp(-d*d*.5)),a+=Vs(t*.006,i*.006,this.seed+91,3)*42*te(.95,1.9,l)}const h=te(25,90,n);a+=5.5*this.theme.roughMul*Vs(t*.017,n*.017,this.seed,3)*h;const u=te(.25,.75,nn(n*.004+7.7,this.seed)*.5+.5);a+=1.3*this.theme.mogulMul*Vs(t*.085,n*.085,this.seed+31,2)*u*h;for(const d of this.jumps){const m=1-((t-d.x)/d.w)**2;if(m<=0)continue;if(d.big){const g=(n-(d.s-80))/60;g>0&&g<=1&&(a-=9*g*m);const p=(n-(d.s-20))/20;if(p>0&&p<=1)a+=(-9+16*p*p)*m;else if(n>d.s&&n<d.s+120){const x=(n-d.s)/120;a+=m*(2*(1-x)-7*Math.sin(Math.PI*x))}continue}const _=(n-(d.s-16))/16;_>0&&_<=1?a+=5.2*_*_*m:n>d.s&&n<d.s+34&&(a-=2.8*(1-(n-d.s)/34)*m)}const f=te(.3,.7,nn(i*.0031+3.3,this.seed+12)*.5+.5);a+=.85*Math.sin(t*.34+i*.004+this.ph[5])*f*h;for(const d of this.drops)a-=d.h*te(0,2.5,n-d.s);for(const d of this.bridges){const m=(n-d.s)/d.len;if(Math.abs(m)<1){const _=.5+.5*Math.cos(m*Math.PI),g=(t-d.gapX)/(d.gapW/2),p=Math.abs(g),x=p<1?Math.cos(g*Math.PI/2)**2:0,v=p>.92?d.lipH*te(.92,1.12,p)*(p>1.12?Math.exp(-(((p-1.12)/1.3)**2)):1):0;a+=(d.h*(1-x)+v)*_}}for(const d of this.spines)if(n>d.s0-50&&n<d.s1+50){const m=te(d.s0-40,d.s0,n)*(1-te(d.s1,d.s1+40,n)),_=(t-(o+d.xOff))/d.w;a+=d.h*m*Math.exp(-_*_)}for(const d of this.pipes)if(n>d.s0-40&&n<d.s1+40){const m=te(d.s0-35,d.s0+14,n)*(1-te(d.s1-14,d.s1+35,n)),_=Math.abs((t-(o+d.off))/d.w);let g;if(_<=.4)g=-.6;else if(_<1){const p=(_-.4)/.6;g=-.6+p*p}else _<=1.35?g=.4:g=.4*(1-te(1.35,2,_));a+=d.d*m*g}for(const d of this.ledges)if(n>d.s0-40&&n<d.s1+40){const m=te(d.s0-30,d.s0+15,n)*(1-te(d.s1-15,d.s1+30,n)),_=d.uFace+nn(n*.02,this.seed+7)*.05;a+=d.h*m*te(_,_+.045,c*d.side)}for(const d of this.grindLogs){const m=n-(d.s0+1),_=t-d.x,g=(_*_+m*m)/10.6;g<4&&(a+=d.bumpH*Math.exp(-g))}for(const d of this.glades)if(n>d.s0-10&&n<d.s1+10){const m=c*d.side,_=te(1-d.depth-.06,1-d.depth+.04,m)*(1-te(1,1.1,m));if(_>0){const g=te(d.s0-8,d.s0+14,n)*(1-te(d.s1-14,d.s1+8,n));a+=1.15*_*g*Vs(t*.1,i*.1,this.seed+53,2)}}for(const d of this.crevices){const m=(n-d.s)/3.2,_=(t-d.x)/d.w;Math.abs(m)<3&&Math.abs(_)<1&&(a-=d.d*Math.exp(-m*m)*(1-_*_))}if(this.hollowTubes)for(const d of this.hollowTubes){const m=n-d.s0,_=t-d.x,g=_*d.ax-m*d.az,p=Math.abs(g);if(p>d.halfL+5)continue;const x=Math.abs(_*d.az+m*d.ax),{rOut:v}=xf(d,g);if(x>v+1)continue;const b=d.axY0-Cn.lift+pt(g,-d.halfL,d.halfL)*d.axSlope;if(b<=a)continue;const P=(1-te(d.halfL,d.halfL+5,p))*(1-te(v-1.5,v+1,x));a+=(b-a)*P}if(this.apron){const d=this.apron,m=n-d.lipS;m>0&&m<js.blend&&Math.abs(t-d.cx)<js.halfW&&(a=Math.max(a,ye(d.lipY,a,te(0,1,m/js.blend))))}return a}pipeAt(t,e){for(const n of this.pipes){if(e<n.s0-35||e>n.s1+35)continue;const i=te(n.s0-35,n.s0+14,e)*(1-te(n.s1-14,n.s1+35,e));if(!(i<.55))return{q:(t-(this.centerAt(e)+n.off))/n.w,env:i,p:n,lipQ:.97}}for(const n of this.bridges){const i=(e-n.s)/n.len;if(Math.abs(i)>=1)continue;const r=.5+.5*Math.cos(i*Math.PI);if(!(r<.3))return{q:(t-n.gapX)/(n.gapW/2),env:r,p:n,lipQ:.8}}return null}groundAt(t,e){const n=this.heightAt(t,e);return this.surface?Math.max(n,this.surface(t,e)):n}boostGateAt(t,e,n){for(const i of this.boostGates)if(i.s>e&&i.s<=n&&Math.abs(t-i.x)<i.w)return i;return null}launchCapAt(t){for(const e of this.jumps)if(e.big&&Math.abs(t-e.s)<25)return 15;return 9}groundNormalAt(t,e,n=new I){const r=this.groundAt(t+.6,e)-this.groundAt(t-.6,e),a=this.groundAt(t,e+.6)-this.groundAt(t,e-.6);return n.set(-r,2*.6,-a).normalize()}grindAt(t,e){for(const n of this.grindLogs){const i=e-n.s0,r=t-n.x,a=i*n.az+r*n.ax,o=r*n.az-i*n.ax;if(!(a<0||a>n.len||Math.abs(o)>.8))return{along:a,lat:o,len:n.len,topY:n.topY,gx:n.x,gs0:n.s0,ax:n.ax,az:n.az,px:n.x+n.ax*a,pz:-(n.s0+n.az*a),yaw:Math.atan2(n.ax,n.az)}}return null}nearGrindEntry(t,e){for(const n of this.grindLogs){const i=e-n.s0,r=t-n.x,a=i*n.az+r*n.ax;if(!(a<-9||a>1.5)&&Math.abs(r*n.az-i*n.ax)<2.5)return!0}return!1}ledgeWallsAt(t){const e=[];for(const n of this.ledges){if(t<n.s0-30||t>n.s1+30||te(n.s0-30,n.s0+15,t)*(1-te(n.s1-15,n.s1+30,t))*n.h<1.2)continue;const r=n.uFace+nn(t*.02,this.seed+7)*.05;e.push({x:this.centerAt(t)+n.side*r*ke.halfWidth,side:n.side})}return e}normalAt(t,e,n=new I){const r=this.heightAt(t+.8,e)-this.heightAt(t-.8,e),a=this.heightAt(t,e+.8)-this.heightAt(t,e-.8);return n.set(-r/(2*.8),1,-a/(2*.8)).normalize()}obstaclesNear(t,e){return this.obstacles.filter(n=>-n.z>=t&&-n.z<=e)}build(t){this._buildGround(t),this._buildInstances(t),this._buildGatesAndFinish(t)}_buildGround(t){const e=new Ee({vertexColors:!0});e.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`varying vec3 vWPos;
#include <common>`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`varying vec3 vWPos;
#include <common>`).replace("#include <dithering_fragment>",`{
            vec3 gi = floor(vWPos * 5.0);
            float gh = fract(sin(dot(gi, vec3(127.1, 311.7, 74.7))) * 43758.5453);
            float dist = length(cameraPosition - vWPos);
            vec3 vdir = (cameraPosition - vWPos) / dist;
            vec3 gn = normalize(vec3(fract(gh * 13.7) - 0.5, 1.2, fract(gh * 7.3) - 0.5));
            float glint = step(0.982, gh) * pow(max(dot(vdir, gn), 0.0), 14.0);
            gl_FragColor.rgb += glint * 0.7 * exp(-dist * 0.012);
          }
          #include <dithering_fragment>`)};const n=1.7,i=6,r=74,a=235,o=13,c=[];for(let _=-a;_<-110;_+=o)c.push(_);for(let _=-110;_<-r;_+=i)c.push(_);for(let _=-r;_<=r;_+=n)c.push(_);for(let _=r+i;_<=ke.meshHalfWidth;_+=i)c.push(_);for(let _=ke.meshHalfWidth+o;_<=a;_+=o)c.push(_);const l=102,h=Math.round(l/n),u=new dt(this.theme.snow),f=new dt(this.theme.ice),d=new dt(this.theme.rock),m=new dt;for(let _=-60;_<this.length+180;_+=l){const g=this.centerAt(_+l/2),p=c.length,x=h+1,v=new Float32Array((p+2)*(x+2)),b=[c[0]-n,...c,c[p-1]+n],P=[];for(let L=-1;L<=x;L++)P.push(-(_+L*n*(l/(h*n))));for(let L=0;L<x+2;L++)for(let k=0;k<p+2;k++)v[L*(p+2)+k]=this.heightAt(b[k]+g,P[L]);const A=new Float32Array(p*x*3),E=new Float32Array(p*x*3),C=new Float32Array(p*x*3);let M=0;for(let L=0;L<x;L++)for(let k=0;k<p;k++){const U=c[k]+g,H=P[L+1],W=v[(L+1)*(p+2)+(k+1)];A[M*3]=U,A[M*3+1]=W,A[M*3+2]=H;const B=v[(L+1)*(p+2)+k],et=v[(L+1)*(p+2)+(k+2)],nt=v[L*(p+2)+(k+1)],ft=v[(L+2)*(p+2)+(k+1)],Rt=(et-B)/(b[k+2]-b[k]),Ut=(ft-nt)/(P[L+2]-P[L]),q=1/Math.hypot(Rt,1,Ut);E[M*3]=-Rt*q,E[M*3+1]=q,E[M*3+2]=-Ut*q;const st=Math.hypot(Rt,Ut);m.copy(u),st>.85?m.lerp(d,pt((st-.85)/.9,0,1)):m.lerp(f,pt((st-.45)/1.2,0,.35));const at=Vs(U*.21,-H*.21,this.seed+77,2)*.03;C[M*3]=pt(m.r+at,0,1),C[M*3+1]=pt(m.g+at,0,1),C[M*3+2]=pt(m.b+at*1.5,0,1),M++}const y=[];for(let L=0;L<x-1;L++)for(let k=0;k<p-1;k++){const U=L*p+k;y.push(U,U+1,U+p,U+1,U+p+1,U+p)}const S=new ve;S.setAttribute("position",new fe(A,3)),S.setAttribute("normal",new fe(E,3)),S.setAttribute("color",new fe(C,3)),S.setIndex(y),S.computeBoundingSphere();const w=new ae(S,e);w.frustumCulled=!0,w.receiveShadow=!0,t.add(w)}}_buildInstances(t){this._treeXf.length;const e=new kt;new kt;const n=new Qt,i=new I(0,1,0),r=new I,a=new Ss(.16,.26,1.5,7);a.translate(0,.75,0);const c=_u([[1.75,2.6,1.9],[1.3,2.3,3.3],[.85,2.1,4.6]].map(([p,x,v])=>{const b=new fr(p,x,9);return b.translate(0,v,0),b})),l=_u([[1.15,.55,3],[.78,.5,4.35],[.42,.9,5.35]].map(([p,x,v])=>{const b=new fr(p,x,9);return b.translate(0,v,0),b})),h=new Ee({color:this.theme.trunk}),u=new Ee({color:this.theme.foliage}),f=new Ee({color:16054525}),d=this._treeXf.length,m=new _n(a,h,d),_=new _n(c,u,d),g=new _n(l,f,d);this._treeXf.forEach((p,x)=>{const v=this.heightAt(p.x,p.z)-.15;n.setFromAxisAngle(i,p.rot),r.set(p.sc,p.sc,p.sc),e.compose(new I(p.x,v,p.z),n,r),m.setMatrixAt(x,e),_.setMatrixAt(x,e),g.setMatrixAt(x,e)}),m.castShadow=_.castShadow=!0,t.add(m,_,g),this._buildRocksAndFlags(t,e,n,i,r)}_buildRocksAndFlags(t,e,n,i,r){const a=new Ee({color:16054525}),o=vf(),c=new ka(.92,1);c.scale(1,.32,1),c.translate(0,1.18,0);const l=new Ee({color:this.theme.rock,flatShading:!0}),h=new _n(o,l,this._rockXf.length),u=new _n(c,a,this._rockXf.length);this._rockXf.forEach((E,C)=>{const M=this.heightAt(E.x,E.z)-.35;n.setFromAxisAngle(i,E.rot),r.set(E.sc,E.sc*(.7+C%3*.2),E.sc),e.compose(new I(E.x,M,E.z),n,r),h.setMatrixAt(C,e),u.setMatrixAt(C,e)}),h.castShadow=!0,t.add(h,u);const f=new Qt,d=new Qt;for(const E of this.logs){const C=Qn(E.kind,this.theme,E.sc);if(E.kind==="log_hollow")C.rotation.order="YXZ",C.rotation.set(-E.pitch,E.rot,0),C.position.set(E.x,E.posY,E.z),C.name="hollow_log";else{C.position.set(E.x,this.heightAt(E.x,E.z)-.28,E.z);const M=this.normalAt(E.x,E.z);f.setFromUnitVectors(i,M),d.setFromAxisAngle(i,E.rot),C.quaternion.copy(f).multiply(d)}C.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),t.add(C)}for(const E of this.grindLogs){const C=Qn("log_small",this.theme,E.sc),M=E.x+E.ax*(E.len/2-.5),y=-(E.s0+E.az*(E.len/2-.5));C.position.set(M,E.topY-20.6*E.sc,y),C.rotation.y=Math.atan2(E.az,E.ax),C.traverse(S=>{S.isMesh&&(S.castShadow=!0)}),t.add(C)}const m=new Ss(.05,.05,2.2,4);m.translate(0,1.1,0);const _=new In(.7,.45);_.translate(.4,1.8,0);const g=[];for(let E=90;E<this.length;E+=90)g.push(E);const p=new Ee({color:2896960}),x=new Ee({color:14042415,side:je}),v=new Ee({color:3108822,side:je}),b=new _n(m,p,g.length*2),P=new _n(_,x,g.length),A=new _n(_,v,g.length);if(g.forEach((E,C)=>{const M=this.centerAt(E);for(const[y,S]of[[0,-1],[1,1]]){const w=M+S*17,L=-E;e.compose(new I(w,this.heightAt(w,L),L),n.identity(),r.set(1,1,1)),b.setMatrixAt(C*2+y,e),(S<0?P:A).setMatrixAt(C,e)}}),t.add(b,P,A),this.gateFx=[],this._gateT=0,this.boostGates.length){const E=this.boostGates,C=new I(0,1,0),M=new dt(this.theme.eventB??16111470),y=new Ee({color:16777215,emissive:M.clone().multiplyScalar(.35),side:je}),S=new _n(m,p,E.length*2),w=new _n(_,y,E.length*2);this._gateFlags=w,this._gateAccent=M;const L=1.4,k=.42,U=6,H=(W,B,et,nt)=>{const ft=[],Rt=[];for(const q of[-1,1]){const st=ft.length/3;for(let at=0;at<=U;at++){const tt=at/U,xt=W+q*et*(1-tt),Mt=B+nt+L*tt;for(const Nt of[0,k]){const Yt=Mt-Nt;ft.push(xt,this.heightAt(xt,-Yt)+.07,-Yt)}}for(let at=0;at<U;at++){const tt=st+at*2;q<0?Rt.push(tt,tt+2,tt+1,tt+1,tt+2,tt+3):Rt.push(tt,tt+1,tt+2,tt+1,tt+3,tt+2)}}const Ut=new ve;return Ut.setAttribute("position",new de(ft,3)),Ut.setIndex(Rt),Ut};E.forEach((W,B)=>{const et=[];for(const nt of[0,-1]){const ft=new Ue({color:3718648,transparent:!0,opacity:.95,depthWrite:!1,side:je,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});et.push(ft),t.add(new ae(H(W.x,W.s-.3,W.w-.35,nt),ft))}this.gateFx.push({mats:et,flash:-1});for(const[nt,ft]of[[0,-1],[1,1]]){const Rt=W.x+ft*W.w,Ut=-W.s,q=new I(Rt,this.heightAt(Rt,Ut),Ut);e.compose(q,n.identity(),r.set(1,1,1)),S.setMatrixAt(B*2+nt,e),e.compose(q,n.setFromAxisAngle(C,ft<0?Math.PI:0),r.set(1,1,1)),w.setMatrixAt(B*2+nt,e),w.setColorAt(B*2+nt,M)}}),t.add(S,w)}}pulseGates(t){if(!this.gateFx)return;this._gateT=t;let e=!1,n=0;const i=new dt(16777215);for(const[r,a]of this.gateFx.entries()){const o=a.flash>=0?Math.max(0,1-(t-a.flash)/.9):0;n=Math.max(n,o);for(const[c,l]of a.mats.entries()){const h=.5+.5*Math.sin(t*7+c*Math.PI);l.color.setHSL(.55,.95,.45+h*.45).lerp(i,o)}if(o>0||a.wasFlaring){for(const c of[r*2,r*2+1])this._gateFlags.setColorAt(c,this._gateAccent.clone().lerp(i,o));e=!0,a.wasFlaring=o>0}}e&&this._gateFlags.instanceColor&&(this._gateFlags.instanceColor.needsUpdate=!0),e&&this._gateFlags.material.emissive.copy(this._gateAccent).multiplyScalar(.35).lerp(i,n)}flashGate(t){const e=this.boostGates.indexOf(t);e>=0&&this.gateFx[e]&&(this.gateFx[e].flash=this._gateT)}_buildGatesAndFinish(t){this.gateLanes=[];const e=this.centerAt(4);for(let g=0;g<5;g++)this.gateLanes.push({x:e+(g-2)*6.5,z:-4});const n=this.length,i=this.centerAt(n),r=Qn("finish_line",this.theme);r.scale.set(.34,.22,.22);const a=Math.min(this.heightAt(i-17,-n),this.heightAt(i+17,-n));r.position.set(i,a-.25,-n),t.add(r),this.finishSigns=[];const o=(g,p,x)=>{const v=document.createElement("canvas");v.width=g,v.height=p;const b=v.getContext("2d");x(b,g,p);const P=new Ia(v);return P.colorSpace=Ae,P},c="#"+new dt(this.theme.eventA??14042415).getHexString(),l="#"+new dt(this.theme.eventB??16111470).getHexString(),h=new Ue({map:o(1024,160,(g,p,x)=>{g.fillStyle="#0a0e16",g.fillRect(0,0,p,x);for(let v=0;v<p;v+=32)for(const b of[0,x-20])g.fillStyle=v/32%2?"#e8edf4":"#12161e",g.fillRect(v,b,32,20);g.font="bold 96px sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillStyle=l,g.fillText("FINISH",p/2,x/2+4)})}),u=new ae(new In(17.5,2.9),h);u.position.set(i,a+7.35,-n+2),t.add(u),this.finishSigns.push(h);for(const g of[-1,1]){const p=new Ue({map:o(128,640,(v,b,P)=>{v.fillStyle="#0a0e16",v.fillRect(0,0,b,P),v.strokeStyle=c,v.lineWidth=10,v.strokeRect(8,8,b-16,P-16),v.font="bold 78px sans-serif",v.textAlign="center",v.textBaseline="middle",v.fillStyle=l;const A="FINISH";for(let E=0;E<A.length;E++)v.fillText(A[E],b/2,70+E*((P-130)/(A.length-1)))})}),x=new ae(new In(1.7,8.2),p);x.position.set(i+g*13.9,a+5.4,-n+1.6),t.add(x),this.finishSigns.push(p)}const f=new Ee({color:2304051}),d=(g,p,x,v,b)=>{let P=-1/0,A=1/0;for(const[E,C]of[[-v,-b],[v,-b],[-v,b],[v,b]]){const M=this.heightAt(p+E,x+C);M>P&&(P=M),M<A&&(A=M)}if(g.position.set(p,P-.15,x),P-A>.8){const E=P-A+1.2,C=new ae(new rn(v*1.9,E,b*1.9),f);C.position.set(p,P-.15-E/2+.1,x),t.add(C)}t.add(g)},m=Qn("podium",this.theme);m.scale.setScalar(.06),m.rotation.y=.6,d(m,i-20,-n-14,3.2,2.2);for(const g of[-1,1]){const p=Qn("bleachers",this.theme);p.scale.set(.24,.2,.13),p.rotation.y=-g*(Math.PI/2),d(p,i+g*27,-n+20,6.4,12.2)}for(const[g,p,x]of[[i-32,-n-4,.13],[i+30,-n-10,.15]]){const v=Qn("barrier",this.theme);v.scale.setScalar(x),d(v,g,p,50*x*.9,50*x*.9)}const _=Qn("ski_lift",this.theme);_.scale.setScalar(.16),_.rotation.y=.35,d(_,i+16,-n-40,8,8)}}function uM(s){const t=new Map,e=new Map,n=s.clone();return Sf(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=t.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Sf(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Sf(s.children[n],t.children[n],e)}const or=.0105,ta={boarder:{clusters:[["#121214","pants",!0],["#403f2f","jacket",!0],["#6e5036","hair",!0],["#2f2a29","hair",!1],["#593e26","hair",!1],["#8d684e","hair",!1],["#d49274","skin",!0],["#421c95","accessory",!0],["#dacfc5","jacket2",!0],["#2a66db","accessory",!1]]},skier:{clusters:[["#1b191b","accessory",!0],["#222023","pants",!0],["#b42f2b","jacket",!0],["#151214","pants",!1],["#8b211f","jacket",!1],["#342e2f","hat",!0],["#391b1c","hair",!0],["#602423","jacket",!1],["#85685c","skin",!1],["#c6a495","skin",!0]]},tuber:{clusters:[["#1f2736","jacket2",!0],["#1a1a1f","pants",!1],["#131317","pants",!1],["#232125","pants",!0],["#29303e","jacket2",!1],["#ed6025","jacket",!0],["#efae94","skin",!0],["#983a11","jacket",!1],["#583b31","hair",!0],["#a0786a","skin",!1]]}},dM={ski:"skier",board:"boarder",sled:"tuber"},cs={jacket2:[16053492,1777188,16767306,8052952,15764526,8959976,2830138,14696574],pants:[1447964,2830136,2372679,3945512,4858928,3357230,1976868],hat:[14042415,16098851,4114027,3718648,14696574,16053492,1777188],accessory:[16098851,3718648,14696574,4114027,12595240,16053492,8015824],skin:[15911339,15382672,14394747,13209443,11104325,9065779,7029286,5518109],hair:[2760728,4534296,7031332,10516014,13214812,14272928,9079440,1842210]},Vc=s=>[s>>16&255,s>>8&255,s&255],wu=s=>parseInt(s.slice(1),16),Pl={},Ru=new Map;async function fM(){const s=new wl;s.setMeshoptDecoder(Rl),await Promise.all(Object.keys(ta).map(async t=>{const[e,n]=await Promise.all([s.loadAsync(Cl(t)),new Promise((m,_)=>{const g=new Image;g.onload=()=>m(g),g.onerror=_,g.src=`models/${t}-base.jpg`})]),i=1024,r=document.createElement("canvas");r.width=r.height=i;const a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0,i,i);const o=a.getImageData(0,0,i,i).data,c=ta[t].clusters.map(([m])=>Vc(wu(m))),l=i*i,h=new Uint8Array(l),u=new Uint8Array(l);for(let m=0;m<l;m++){const _=o[m*4],g=o[m*4+1],p=o[m*4+2];let x=0,v=1e9;for(let b=0;b<c.length;b++){const P=c[b],A=(_-P[0])**2+(g-P[1])**2+(p-P[2])**2;A<v&&(v=A,x=b)}h[m]=x,u[m]=(_+g+p)/3}const f={};for(const[m,_,g]of ta[t].clusters)if(g){const[p,x,v]=Vc(wu(m));f[_]=(p+x+v)/3}const d=ta[t].clusters.map(([,m])=>({role:m,mainLum:f[m]??128}));Pl[t]={gltf:e,classIdx:h,pixLum:u,size:i,roles:d}}))}function pM(s,t,e=null){const n=ii(t>>>0),i=r=>r[Math.floor(n()*r.length)];return{jacket:e?.jacket??s,jacket2:e?.jacket2??i(cs.jacket2),pants:e?.pants??i(cs.pants),hat:e?.hat??i(cs.hat),accessory:e?.accessory??i(cs.accessory),skin:i(cs.skin),hair:i(cs.hair)}}function mM(s,t){const e=s+"|"+Object.values(t).join(",");let n=Ru.get(e);if(n)return n;const{classIdx:i,pixLum:r,size:a,roles:o}=Pl[s],c=o.map(({role:m,mainLum:_})=>({rgb:m==="keep"?null:Vc(t[m]??8947848),inv:1/Math.max(8,_)})),l=document.createElement("canvas");l.width=l.height=a;const h=l.getContext("2d"),u=h.createImageData(a,a),f=u.data,d=a*a;for(let m=0;m<d;m++){const _=c[i[m]],g=Math.min(1.85,(r[m]+3)*_.inv);f[m*4]=Math.min(255,_.rgb[0]*g),f[m*4+1]=Math.min(255,_.rgb[1]*g),f[m*4+2]=Math.min(255,_.rgb[2]*g),f[m*4+3]=255}return h.putImageData(u,0,0),n=new Ia(l),n.flipY=!0,n.colorSpace=Ae,Ru.set(e,n),n}function gM(s,t,e,n=null){const i=dM[s]??"boarder",r=Pl[i],a=uM(r.gltf.scene),o=pM(t,e,n);let c=null;a.traverse(A=>{A.isSkinnedMesh&&(c=A)}),c.material=new Ee({map:mM(i,o)}),c.castShadow=!0,c.frustumCulled=!1,a.updateMatrixWorld(!0);const l={};a.traverse(A=>{A.isBone&&(l[A.name]=A)});const h=new Qt;a.getWorldQuaternion(h);const u=h.clone().invert(),f={x:new I(-1,0,0),y:new I(0,1,0),z:new I(0,0,-1)},d={},m=new Qt;for(const[A,E]of Object.entries(l)){E.getWorldQuaternion(m);const M=u.clone().multiply(m).clone().invert();d[A]={localQ:E.quaternion.clone(),localPos:E.position.clone(),axes:{x:f.x.clone().applyQuaternion(M).normalize(),y:f.y.clone().applyQuaternion(M).normalize(),z:f.z.clone().applyQuaternion(M).normalize()},worldRelInv:M}}const _=A=>{const E=l[`Left${A}`],C=l[`Right${A}`],M=new I;return E.getWorldPosition(M),-M.x>=0?{1:E,[-1]:C}:{1:C,[-1]:E}},g=_("Arm"),p=_("ForeArm"),x=_("Hand"),v=_("UpLeg"),b=_("Leg"),P=_("Foot");return{root:a,bones:l,rest:d,mesh:c,palette:o,sided:{arms:g,forearms:p,hands:x,feet:P,legs:b,upLegs:v}}}const _M=.41,bM=.39,Ll=.11,ea=.13,Cu=.2,Pu=new Map,Lu=new Map;function hs(s){let t=Lu.get(s);return t||(t=new Ee({color:s}),Lu.set(s,t)),t}function Ln(s,t){let e=Pu.get(s);return e||(e=t(),Pu.set(s,e)),e}function $n(s,t,e,n=4,i=12){return Ln(`cap:${s}`,()=>new vl(t,e,n,i))}function xM(s,t,e=16){return Ln(`lathe:${s}`,()=>{const n=new Da(t.map(([i,r])=>new gt(i,r)),e);return n.computeVertexNormals(),n})}function vM(s,t,e=12,n=10){return Ln(`sph:${s}`,()=>new br(t,e,n))}const Ne=(s,t)=>new ae(s,t);function Ef(s){const t=new Te,e=hs(s.deck),n=hs(s.accent),i=hs(2895928),r=hs(1316637);if(s.type==="ski")for(const a of[-.175,.175]){const o=Ne($n("skibase",.075,1.74),r);o.rotation.x=Math.PI/2,o.scale.set(1,1,.16),o.position.set(a,.008,.05);const c=Ne($n("ski",.068,1.72),e);c.rotation.x=Math.PI/2,c.scale.set(1,1,.22),c.position.set(a,.024,.05);const l=Ne($n("skiband",.05,.22),n);l.rotation.x=Math.PI/2,l.scale.set(1,1,.2),l.position.set(a,.036,-.6);const h=Ne(Ln("bind",()=>new rn(.13,.08,.36)),i);h.position.set(a,.05,.05),t.add(o,c,l,h)}else if(s.type==="board"){const a=Ne($n("boardbase",.205,1.32),r);a.rotation.x=Math.PI/2,a.scale.set(1,1,.085),a.position.y=.02;const o=Ne($n("board",.19,1.3),e);o.rotation.x=Math.PI/2,o.scale.set(1,1,.115),o.position.y=.035;const c=Ne($n("bstripe",.125,1.14),n);c.rotation.x=Math.PI/2,c.scale.set(1,1,.12),c.position.y=.048,t.add(a,o,c);for(const[l,h]of[[-.35,-Math.PI/2+.32],[.35,-Math.PI/2-.12]]){const u=Ne(Ln("bbind",()=>new rn(.17,.05,.33)),i);u.position.set(0,.065,l),u.rotation.y=h,t.add(u)}}else if(s.id==="sled-saucer"){const a=Ne(xM("saucer",[[0,.04],[.3,.05],[.55,.09],[.7,.17],[.74,.24]],18),new Ee({color:s.deck,side:je})),o=Ne(Ln("srim",()=>new yl(.72,.045,8,18)),n);o.rotation.x=Math.PI/2,o.position.y=.24;const c=Ne(vM("shandle",.05),n);c.position.set(-.5,.16,0);const l=c.clone();l.position.x=.5,t.add(a,o,c,l)}else{const a=Ne(Ln("hull",()=>new rn(.5,.1,1.3)),e);a.position.set(0,.17,.1);const o=Ne($n("snose",.24,.42),e);o.rotation.x=Math.PI/2,o.scale.set(1,1,.28),o.position.set(0,.2,-.62);const c=Ne($n("slip",.06,.4),n);c.rotation.z=Math.PI/2,c.scale.set(1,.8,.8),c.position.set(0,.33,-.8),t.add(a,o,c);for(const l of[-.21,.21]){const h=Ne(Ln("runner",()=>new rn(.05,.1,1.5)),n);h.position.set(l,.06,0),t.add(h)}}return t}function MM(s){return Ef(s)}function mr(s,t,e=null){const n=new Te,i=new Te;n.add(i);const r=s.type==="sled",a=s.type==="board",o=Ef(s);a&&(o.position.y=.07),o.rotation.order="YXZ",i.add(o);let c=t>>>0;for(const M of s.id)c=c*31+M.charCodeAt(0)>>>0;const l=gM(s.type,t,c,e),h=new Te;h.rotation.y=Math.PI,h.scale.setScalar(or),h.add(l.root),i.add(h);const u={x:new I(-1,0,0),y:new I(0,1,0),z:new I(0,0,-1)},f=M=>{const y=M.clone().invert();return{x:u.x.clone().applyQuaternion(y).normalize(),y:u.y.clone().applyQuaternion(y).normalize(),z:u.z.clone().applyQuaternion(y).normalize()}},d={joints:{},char:l},m=(M,y,S,w=null)=>{y&&(d.joints[M]={bone:y,restLocal:y.quaternion.clone(),axes:f(S),offsetQ:w})},_=M=>l.rest[M.name].worldRelInv.clone().invert(),g=l.bones;m("hips",g.Hips,_(g.Hips)),g.Spine&&m("spine",g.Spine,_(g.Spine)),g.Spine01&&m("spine1",g.Spine01,_(g.Spine01)),g.Spine02&&m("chest",g.Spine02,_(g.Spine02)),g.neck&&m("neck",g.neck,_(g.neck)),g.Head&&m("head",g.Head,_(g.Head));for(const M of[-1,1]){const y=l.sided.arms[M],S=l.sided.forearms[M],w=l.sided.hands[M],L=new Qt().setFromAxisAngle(l.rest[y.name].axes.z,-M*(Math.PI/2-.18)),k=_(y).multiply(L);m("arm"+M,y,k,L);const U=k.clone().multiply(S.quaternion);m("fore"+M,S,U);const H=U.clone().multiply(w.quaternion);m("hand"+M,w,H),m("upleg"+M,l.sided.upLegs[M],_(l.sided.upLegs[M])),m("leg"+M,l.sided.legs[M],_(l.sided.legs[M])),m("foot"+M,l.sided.feet[M],_(l.sided.feet[M]))}l.root.updateWorldMatrix(!0,!0),d.ik={};for(const M of[-1,1]){const y=l.sided.upLegs[M],S=l.sided.legs[M],w=l.sided.feet[M],L=y.getWorldPosition(new I),k=S.getWorldPosition(new I),U=w.getWorldPosition(new I);d.ik[M]={upleg:y,leg:S,foot:w,L1:L.distanceTo(k),L2:k.distanceTo(U),uplegRestQ:y.getWorldQuaternion(new Qt),legRestQ:S.getWorldQuaternion(new Qt),footRestQ:w.getWorldQuaternion(new Qt),dirThighRest:k.clone().sub(L).normalize(),dirCalfRest:U.clone().sub(k).normalize()}}const p=g.Hips.parent,x=new Qt;p.getWorldQuaternion(x);const v=new Qt;l.root.getWorldQuaternion(v),d.hipsParentInv=v.invert().multiply(x).invert(),d.hipsRestPos=g.Hips.position.clone();const b=()=>({rotation:{x:0,y:0,z:0},position:{x:0,y:0,z:0},userData:{}}),P={pelvis:b(),spine:b(),chest:b(),neck:b(),head:b(),legs:[{hip:b(),knee:b(),ankle:b(),index:0,side:-1},{hip:b(),knee:b(),ankle:b(),index:1,side:1}],arms:[{shoulder:b(),elbow:b(),wrist:b(),side:-1},{shoulder:b(),elbow:b(),wrist:b(),side:1}],poles:[]};if(s.type==="ski"){const M=hs(3817548);d.poleStab=[];for(const y of[-1,1]){const S=l.sided.hands[y],w=new Te,L=_(S);w.quaternion.copy(L.invert()).multiply(new Qt().setFromAxisAngle(new I(0,1,0),-Math.PI)),w.scale.setScalar(1/or),S.add(w),d.poleStab.push({hand:S,holder:w});const k=new Te,U=Ne(Ln("pole",()=>new Ss(.011,.011,1.05,5)),M);U.position.y=-.38;const H=Ne(Ln("basket",()=>new fr(.045,.03,8)),M);H.position.y=-.85;const W=Ne($n("grip",.02,.06),hs(s.accent));W.position.y=.05,k.add(U,H,W),w.add(k),P.poles.push(k)}}const A=new ae(new Na(.8,16),new Ue({color:728108,transparent:!0,opacity:.13,depthWrite:!1}));A.rotation.x=-Math.PI/2,n.add(A);const E=r?null:a?{[-1]:{pos:new I(0,.175,-.35),yaw:-Math.PI/2+.32},1:{pos:new I(0,.175,.35),yaw:-Math.PI/2-.12}}:{1:{pos:new I(.175,.2,.03),yaw:0},[-1]:{pos:new I(-.175,.2,.03),yaw:0}},C={root:n,rig:i,gearGroup:o,parts:P,shadow:A,char:l,ctl:d,footAnchors:E,isSled:r,isBoard:a,type:s.type,isSaucer:s.id==="sled-saucer",baseBodyYaw:a?-Math.PI/2:0,gearYawBase:0,_brakeSmooth:0,_brakeSide:1,_wasBraking:!1,_s:{tuck:0,brakeIn:0,steer:0,stumble:0,knocked:0,crouch:0,air:0,shift:0,twist:0,curl:0,sp:0,drift:0,ollie:0}};return Dn(C,{idle:!0,t:0,dt:1}),C}const yM=1,Do=new Qt,Iu=new I,na=new I,No=new I,qs=new I,ia=new I,Ii=new I,us=new I,sa=new I,ko=new I,Du=new kt;new kt;const Ve=new Qt,qn=new Qt,Nu=new Qt,mn=new Qt,ku=new I,Uu=new I,SM=new Qt,Ou=new I(-1,0,0),EM=new I(0,1,0),AM=new Qt().setFromAxisAngle(new I(0,1,0),-Math.PI);function ra(s,t,e){return ko.crossVectors(t,e).normalize(),us.crossVectors(e,ko).normalize(),Du.makeBasis(us,e,ko),s.setFromRotationMatrix(Du)}function cn(s,t,e,n,i){const r=s.joints[t];if(!r)return;const a=r.bone.quaternion.copy(r.restLocal);r.offsetQ&&a.multiply(r.offsetQ),n&&a.multiply(Do.setFromAxisAngle(r.axes.y,n)),e&&a.multiply(Do.setFromAxisAngle(r.axes.x,e)),i&&a.multiply(Do.setFromAxisAngle(r.axes.z,i))}function Uo(s){const{ctl:t,parts:e}=s;if(!t)return;const n=e.pelvis;cn(t,"hips",n.rotation.x,n.rotation.y,n.rotation.z);const i=-n.position.x/or,r=(n.position.y-yM)/or,a=-n.position.z/or;Iu.set(i,r,a).applyQuaternion(t.hipsParentInv),t.joints.hips.bone.position.copy(t.hipsRestPos).add(Iu);const o=e.spine.rotation,c=e.chest.rotation;cn(t,"spine",o.x*.6,o.y*.6,o.z*.6),cn(t,"spine1",o.x*.4+c.x*.3,o.y*.4+c.y*.3,o.z*.4+c.z*.3),cn(t,"chest",c.x*.7,c.y*.7,c.z*.7);const l=e.neck.rotation;cn(t,"neck",l.x*.55,l.y*.55,l.z*.55),cn(t,"head",l.x*.45,l.y*.45,l.z*.45);for(const h of e.arms){const u=h.side;cn(t,"arm"+u,h.shoulder.rotation.x,h.shoulder.rotation.y,h.shoulder.rotation.z),cn(t,"fore"+u,h.elbow.rotation.x,0,0),cn(t,"hand"+u,h.wrist.rotation.x,0,0)}if(s.footAnchors){const h=s.gearGroup;s.rig.updateWorldMatrix(!0,!1),s.rig.getWorldQuaternion(mn);const u=s.rigFold??0;if(u>.002){ia.set(-1,0,0).applyQuaternion(mn);const d=s.char.bones;for(const[m,_]of[[t.joints.hips.bone,.42],[d.Spine,.16],[d.Spine01,.16],[d.Spine02,.16],[d.neck,-.42],[d.Head,-.3]])m&&(m.parent.getWorldQuaternion(Ve),qn.setFromAxisAngle(ia,u*_),m.quaternion.premultiply(Nu.copy(Ve).invert().multiply(qn).multiply(Ve)))}const f=(e.pelvis.rotation.y||0)*.55+h.rotation.y*.45;for(const d of[-1,1]){const m=t.ik[d],_=s.footAnchors[d],g=f+(s.kneeKick?s.kneeKick[d]:0);na.copy(_.pos).applyQuaternion(h.quaternion).add(h.position),s.rig.localToWorld(na),m.upleg.getWorldPosition(No),qs.subVectors(na,No);const p=m.L1+m.L2,x=Math.min(Math.max(qs.length(),p*.3),p*.995);qs.normalize(),ia.set(-Math.sin(g),0,-Math.cos(g)).applyQuaternion(mn),Ii.crossVectors(ia,qs),Ii.lengthSq()<1e-6&&Ii.set(-1,0,0).applyQuaternion(mn),Ii.normalize();const v=Math.acos(Math.min(1,Math.max(-1,(m.L1*m.L1+x*x-m.L2*m.L2)/(2*m.L1*x)))),b=qs.applyAxisAngle(Ii,-v);ra(Ve,Ii,b),sa.copy(m.dirThighRest).applyQuaternion(mn),us.copy(Ou).applyQuaternion(mn),ra(qn,us,sa);const P=Nu.copy(Ve).multiply(qn.invert()).multiply(mn).multiply(m.uplegRestQ);m.upleg.parent.getWorldQuaternion(Ve),m.upleg.quaternion.copy(Ve.invert()).multiply(P),ku.copy(No).addScaledVector(b,m.L1),Uu.subVectors(na,ku).normalize(),ra(Ve,Ii,Uu),sa.copy(m.dirCalfRest).applyQuaternion(mn),us.copy(Ou).applyQuaternion(mn),ra(qn,us,sa);const A=SM.copy(Ve).multiply(qn.invert()).multiply(mn).multiply(m.legRestQ);m.leg.quaternion.copy(Ve.copy(P).invert()).multiply(A),Ve.setFromAxisAngle(EM,_.yaw);const E=qn.copy(mn).multiply(h.quaternion).multiply(Ve).multiply(m.footRestQ);m.foot.quaternion.copy(Ve.copy(A).invert()).multiply(E)}}else for(const h of e.legs){const u=h.side;cn(t,"upleg"+u,h.hip.rotation.x,h.hip.rotation.y,h.hip.rotation.z),cn(t,"leg"+u,h.knee.rotation.x,0,0),cn(t,"foot"+u,h.ankle.rotation.x,h.ankle.rotation.y,h.ankle.rotation.z)}if(t.poleStab){s.rig.getWorldQuaternion(qn).multiply(AM);for(const h of t.poleStab)h.hand.getWorldQuaternion(Ve),h.holder.quaternion.copy(Ve.invert()).multiply(qn)}if((s.mittDrag??0)>.05){const h=t.joints["hand-1"]?.bone;h&&(s.mittWorld||(s.mittWorld=new I),h.getWorldPosition(s.mittWorld))}}function Af(s,t){if(s<0||s>1.1)return 0;const e=(1-Math.exp(-s/.045))*Math.exp(-s/.3),n=s>.38&&s<.72?Math.sin(Math.PI*(s-.38)/.34)*.18:0;return t*(e-n)}function TM(s,t=Ll){if(s<0)return 0;if(s<t){const i=Math.min(1,s/(t*.72));return i*i*(3-2*i)}const e=s-t;if(e>ea+Cu)return 0;if(e<ea){const i=e/ea;return 1-2.4*(i*i*(3-2*i))}const n=(e-ea)/Cu;return-1.4*(1-n*n*(3-2*n))}function Dn(s,t={}){const{parts:e,isSled:n,isBoard:i}=s,r=t.t??0,a=t.dt??1/60,o=s._s,c=(K,N,Y)=>K+(N-K)*(1-Math.exp(-a*Y));o.tuck=c(o.tuck,t.tuck??0,5),o.brakeIn=c(o.brakeIn,t.brake??0,7),o.steer=c(o.steer,t.steer??0,6),o.stumble=c(o.stumble,t.stumble??0,6),o.knocked=c(o.knocked,t.knocked??0,9),o.crouch=c(o.crouch,t.crouch??0,10),o.air=c(o.air,t.airborne?1:0,6),o.shift=c(o.shift,t.shift??0,4.5),o.twist=c(o.twist,t.twist??0,8),o.curl=c(o.curl,t.curl??0,8),o.sp=c(o.sp,t.special?t.special.amt:0,12),o.drift=c(o.drift,t.drift??0,6),o.ollie=c(o.ollie,t.ollie??0,30),t.special&&(s._spKind=t.special.kind);const l=o.tuck,h=o.steer,u=o.stumble,f=o.knocked,d=o.crouch,m=o.air,_=o.shift,g=o.twist,p=o.curl,x=o.brakeIn,v=!!t.airborne,b=!!t.idle,P=t.speedNorm??0,A=!!t.switchRide,E=t.lookSide??1,C=A&&!i?1:0,M=i&&A?-1:1,y=o.sp,S=s._spKind,w=o.drift,L=Math.max(0,o.ollie),k=Math.max(0,-o.ollie),U=Math.max(L,k),H=K=>K+U*34,W=(K,N,Y,G,$)=>{let rt=K.userData._sv;rt||(rt=K.userData._sv={x:0,y:0,z:0,px:0,py:0,pz:0});const ct=N[0]==="p",It=N[1],ee=ct?K.position[It]:K.rotation[N];if(a>.2){rt[N]=0,ct?K.position[It]=Y:K.rotation[N]=Y;return}G=Math.min(G,1.6/Math.max(a,1e-4));const xe=G*G*(Y-ee)-2*$*G*rt[N];rt[N]+=xe*a;const Bt=ee+rt[N]*a;ct?K.position[It]=Bt:K.rotation[N]=Bt},B=(K,N,Y=13,G=.85)=>W(K,"x",N,Y,G),et=(K,N,Y=13,G=.85)=>W(K,"y",N,Y,G),nt=(K,N,Y=13,G=.85)=>W(K,"z",N,Y,G),ft=(K,N,Y=14,G=.9)=>W(K,"px",N,Y,G),Rt=(K,N,Y=14,G=.9)=>W(K,"py",N,Y,G),Ut=(K,N,Y=9,G=.7)=>W(K,"pz",N,Y,G),q=Math.max(-1,Math.min(1,t.longG??0)),st=t.jolt??0;s._nph===void 0&&(s._nph=Math.random()*20);const at=s._nph,tt=b?.25:.5+P*.8+m*1.2,xt=(Math.sin(r*1.13+at)+.6*Math.sin(r*2.71+at*2))*.035*tt,Mt=(Math.sin(r*.97+at*3)+.5*Math.sin(r*2.23+at))*.03*tt,Nt=u*Math.sin(r*11)*.32,Yt=u*Math.sin(r*9+1.3)*.45,Wt=b?Math.sin(r*1.7)*.5+.5:0;if((t.brake??0)>0&&!s._wasBraking){const K=Math.random()<.5?-1:1;s._brakeSide=Math.abs(h)>.05?h<0?1:-1:K,s._edgeLean=Math.abs(h)>.05?h<0?1:-1:K}s._wasBraking=(t.brake??0)>0;const $t=s._brakeSmooth+=((b||v?0:x)-s._brakeSmooth)*Math.min(1,a*6),O=s._brakeSide*$t,Ke=n?0:$t*(s._edgeLean??1)*.42;if(nt(s.rig,-h*(n?.28:i?.58:.24)*(1-l*.25)*(1-$t*.6)+Ke+Nt*.4+Mt*.4+f*s._brakeSide*1.35,6.5,.6),n)et(s.gearGroup,O*.25);else{const K=i?-h*.3*(1-$t):0;et(s.gearGroup,s.gearYawBase+O*(i?1.57:1.45)+(i?K:h*-.12),12,.8),i&&(ft(s.gearGroup,-Math.sin(K)*.42,12,.8),Ut(s.gearGroup,.42*(1-Math.cos(K)),12,.8));const N=s.gearGroup.rotation.y,Y=s.rig.rotation.z,G=(1-f)*(i?1:$t),$=-$t*(s._edgeLean??1)*(i?.22:.15),rt=i?-h*.14*(1-l*.25)*(1-$t*.6):0;nt(s.gearGroup,(rt+$-Y*Math.cos(N))*G,7,.6),B(s.gearGroup,Y*Math.sin(N)*G,9,.7)}if(n&&s.isSaucer){Rt(e.pelvis,.58-f*.18),et(e.pelvis,O*.25);const K=.28+x*-.22+l*.18+Nt*.6+q*-.2+Mt*.3+f*.4;B(e.spine,K,8,.6),nt(e.spine,-h*.2+xt*.6,8,.6),B(e.chest,.1+l*.12+q*-.14+P*.08,8,.6),B(e.neck,-(K+.1)*.7+q*.2+P*.14,7,.5),nt(e.neck,h*.16+xt*.5,7,.5);for(const Y of e.legs)B(Y.hip,.3+Wt*.02+st*.14+Mt*.06,9,.6),nt(Y.hip,Y.side*.14),B(Y.knee,-2.25),B(Y.ankle,.85),et(Y.ankle,0),nt(Y.ankle,0);const N=Math.abs(h)*.3+x*.3;for(const Y of e.arms)B(Y.shoulder,-.6+x*.25+m*-.35+Yt*.6+q*-.3+xt*Y.side*.6+f*.8,8,.5),nt(Y.shoulder,Y.side*(-.22+st*.35+f*.9),8,.5),B(Y.elbow,.4+N,9,.55),B(Y.wrist,-.3,7,.45);Uo(s);return}if(n){Rt(e.pelvis,.5-f*.1),et(e.pelvis,O*.25);const K=.14+x*-.25+l*.2+Nt*.6+q*-.2+Mt*.3+f*.4;B(e.spine,K,8,.6),nt(e.spine,-h*.2+xt*.6,8,.6),B(e.chest,.1+l*.15+q*-.14+P*.07,8,.6),B(e.neck,-(K+.1)*.7+q*.2+P*.12,7,.5),nt(e.neck,h*.16+xt*.5,7,.5);for(const Y of e.legs)B(Y.hip,1.5+Wt*.02+st*.12+Mt*.05,9,.6),B(Y.knee,-.95),B(Y.ankle,-.6),et(Y.ankle,0);const N=Math.abs(h)*.3+x*.25;for(const Y of e.arms)B(Y.shoulder,-.85+x*.3+m*-.3+Yt*.6+q*-.3+xt*Y.side*.6+f*.8,8,.5),nt(Y.shoulder,Y.side*(-.18+st*.35+f*.9),8,.5),B(Y.elbow,.5+N,9,.55),B(Y.wrist,-.3,7,.45);Uo(s);return}const zt=i&&!b&&!A?Math.max(0,(h-.45)/.55)*(1-m)*(1-l)*(1-f):0;s.mittDrag=zt;const Kt=b?(i?.2:.14)+Wt*.03:(i?.26:.32)+Math.abs(h)*.28+zt*.4+l*(i?.42:.5)+d*(i?.45:.6)+x*.25+f*.9,Lt=y*(S==="jackknife"?.9:S==="grab"?.45:S==="superman"?-.5:0),he=Math.max(0,Kt*(1-m)+((i?.55:.75)+d*.2+p*.5+Math.abs(g)*.25+Lt+w*.35)*m+L*.8-k*.9),Ct=he*.8,D=he*1.65,T=2*(_M*Math.cos(Ct)+bM*Math.cos(D-Ct));Rt(e.pelvis,T/2+.16+.05+(i?.03:0)-m*.12*(1-k)-f*.35,H(14),.9),Ut(e.pelvis,-_*.11);const V=s.type==="ski"&&!b?h*(1-l)*(1-m)*(1-$t):0;ft(e.pelvis,V*.09,11,.8);const Q=s.baseBodyYaw+O*(i?.5:.8)+(i?Math.min(0,h)*.5:h*.42)*(1-l)+(i?-.45*l:0);et(e.pelvis,Q,7,.7),s.rigFold=l*(i?1.25:1.1)*(1-f);const Z=Math.max(0,d)*(1-m)*(1-f),J=b?.05+Wt*.015:(i?.14:.06)+l*(i?-.14:.1)-x*.22+f*.5+_*.22+(i?Math.min(0,h)*.25*(1-l):0),St=y*(S==="jackknife"?1:S==="grab"?.3:S==="superman"?-.4:0),lt=J*(1-m)+(-.08+l*.2+p*.6+St+w*.3)*m,_t=1-l*.8;B(e.spine,lt*.45+Z*.26+L*.26-k*.16+Nt*.5+q*-.28*_t+Mt*.4,H(9),.65),nt(e.spine,h*(i?-.12:.08)+Nt*.3+xt*.6,9,.65),et(e.spine,-Q*M*(i?.08:.25)+h*(i?.26:.18)+g*.35*m+C*E*.2,9,.65),B(e.chest,lt*.55+l*(i?0:.35)+Z*.12+Nt*.5+q*-.22*_t,8.5,.6),nt(e.chest,h*(i?-.12:.04)+xt*.5,8.5,.6),et(e.chest,-Q*M*(i?.14:.3)+h*(i?.22:.14)+(i?l*.35*M:0)+g*.5*m+C*E*.4,8.5,.6),B(e.neck,-(lt+l*.35)*.75-Z*.22+q*.3,6.5,.48),nt(e.neck,h*.38+xt*.9,6.5,.48),et(e.neck,-Q*M*(i?.72:.45)-h*.2+g*.7*m+C*E*1.2*(1-m),6.5,.48),s.kneeKick||(s.kneeKick={[-1]:0,1:0});for(const K of[-1,1]){const N=K*V>0,Y=-V*(N?.5:.22);s.kneeKick[K]+=(Y-s.kneeKick[K])*Math.min(1,a*9)}const yt=(K,N,Y)=>K+(N-K)*Y;s._plant||(s._plant={t:[0,0],prevSteer:0});const it=s._plant,bt=.85;if(it.t[0]=Math.max(0,it.t[0]-a),it.t[1]=Math.max(0,it.t[1]-a),s.type==="ski"&&!b&&!v&&l<.4&&x<.3&&f<.2){const K=Math.abs(h)>.2&&Math.abs(it.prevSteer)<=.2,N=Math.sign(h)!==Math.sign(it.prevSteer)&&Math.abs(h)>.14;if(K||N){const Y=h>0?1:0;it.t[Y]<=0&&(it.t[Y]=bt)}}it.prevSteer=h;const Pt=(K,N,Y)=>{const G=Math.min(1,Math.max(0,(Y-K)/(N-K)));return G*G*(3-2*G)},Dt=it.t.map(K=>K>0?1-K/bt:-1),vt=Dt.map(K=>K<0||K>=.5?0:Math.sin(Math.PI*K*2)),jt=Dt.map(K=>K<0?0:Pt(.28,.52,K)*(1-Pt(.82,1,K))),Ft=Dt.map(K=>K<0?0:Pt(0,.16,K)*(1-Pt(.82,1,K)));s.rigFold=(s.rigFold??0)+Math.max(jt[0],jt[1])*.14;for(const K of e.arms){const N=K.side>0?1:0,Y=K.side*h>0?Math.abs(h):0;let G,$,rt,ct;if(f>.3)G=-1.2+Yt,$=K.side*1.2,rt=.4,ct=0;else if(b)G=.12,$=K.side*.16,rt=.35+Mt*.3,ct=-.15;else if(i)G=yt(.2+Yt+$t*-.3+h*K.side*.25,-1.05+Yt*.5,l),$=yt(K.side*(.55+h*K.side*.3)+$t*K.side*.45,K.side*.32,l),rt=yt(.5+Y*.55+Mt*.35,.1,l),ct=K.side*h*.2*(1-l),$+=K.side*Z*.35,rt=yt(rt,.3,Z*.5),K.side<0&&zt>0&&(G=yt(G,.5,zt),$=yt($,-1.45,zt),rt=yt(rt,.08,zt));else{const It=vt[N],ee=jt[N],xe=Ft[N];G=yt(.42+$t*-.35+Yt+h*K.side*.18,-.82,l)+It*.95-ee*.85,$=yt(K.side*(.3+$t*.5),K.side*.1,l)+xe*K.side*.6,rt=yt(.72+Y*.5+Mt*.3,.15,l)-It*.55+ee*.15,ct=yt(.35-$t*.5,.05,l)-It*.85+ee*.3,G+=Z*.35,$+=K.side*Z*.2}if(!b&&f<=.3){const It=1.15-Math.abs(g)*.85+u*.4,ee=K.side<0?p*.9:p*.25,xe=g*.55;let Bt=-.5+Yt+ee+Math.abs(g)*.3+g*K.side*.4,be=K.side*It+xe,we=.55+ee*.5+Math.abs(g)*.5;y>.01&&(S==="jackknife"?(Bt=yt(Bt,1.35,y),be=yt(be,K.side*.35,y),we=yt(we,.15,y)):S==="grab"?K.side<0?(Bt=yt(Bt,1,y),be=yt(be,-.55,y),we=yt(we,.1,y)):be=yt(be,1.35,y):S==="superman"&&(Bt=yt(Bt,2.3,y),be=yt(be,K.side*.2,y),we=yt(we,.05,y))),Bt=yt(Bt,-1,w*.8),be=yt(be,K.side*.3,w*.8),we=yt(we,.1,w*.8),G=G*(1-m)+Bt*m,$=$*(1-m)+be*m,rt=rt*(1-m)+we*m,ct=ct*(1-m)+-.2*m}G+=L*.6-k*1.05,$-=K.side*(L*.3-k*.12),rt+=L*.8-k*.5,ct+=L*.3-k*.25,B(K.shoulder,G+q*-.5+xt*K.side*.7,H(8),.5),nt(K.shoulder,$+st*K.side*.4+Mt*K.side*.5,H(8),.5),B(K.elbow,rt,H(9),.55),B(K.wrist,ct+Mt*.4,H(7),.45)}for(const[K,N]of e.poles.entries()){let Y=0;if(it.t[K]>0){const rt=1-it.t[K]/bt;rt<.26?Y=-1.5*(rt/.26):rt<.72?Y=-1.5+2.6*((rt-.26)/.46):Y=1.1*(1-(rt-.72)/.28)}B(N,yt(b?.55:1.15,2.1,l)-q*.3+Y,4.5,.38),nt(N,-(K===0?-1:1)*Ft[K]*.42,4.5,.38)}Uo(s)}const ei=[{id:"ski-powder",type:"ski",name:"Powder Rockets",deck:14826299,accent:1777190,suit:14042415},{id:"ski-glacier",type:"ski",name:"Glacier GS",deck:2385104,accent:16098851,suit:2381480},{id:"ski-birch",type:"ski",name:"Birch Classics",deck:7030055,accent:14042415,suit:4153416},{id:"ski-neon",type:"ski",name:"Neon Slalom",deck:3130460,accent:1316637,suit:2237482},{id:"board-midnight",type:"board",name:"Midnight Deck",deck:1842988,accent:3718648,suit:3159624},{id:"board-sunset",type:"board",name:"Sunset Camber",deck:15236898,accent:12595240,suit:9057368},{id:"board-split",type:"board",name:"Splitboard 9000",deck:9062600,accent:2873800,suit:5257856},{id:"board-mallow",type:"board",name:"Marshmallow",deck:14696574,accent:1777190,suit:3689108},{id:"sled-steel",type:"sled",name:"Steel Toboggan",deck:4608607,accent:15236898,suit:5267578},{id:"sled-luge",type:"sled",name:"Rocket Luge",deck:12595240,accent:16098851,suit:9183272},{id:"sled-wood",type:"sled",name:"Classic Wood Sled",deck:9067568,accent:3942420,suit:8004664},{id:"sled-saucer",type:"sled",name:"Ice Saucer",deck:2064288,accent:16098851,suit:2647418}];function Wc(s){return ei.find(t=>t.id===s)||ei[0]}const Fu={ski:"Skis",board:"Snowboard",sled:"Sled"},Tf="freshpow_save_v1";function wM(){try{const s=localStorage.getItem(Tf);if(s){const t=JSON.parse(s);if(t&&typeof t=="object")return delete t.balance,Number.isInteger(t.points)&&t.points>=0||(t.points=0),Array.isArray(t.owned)||(t.owned=[]),t}}catch{}return{gearId:"board-midnight",outfitId:"fit-classic",owned:[],points:0,bet:null,name:"You"}}const le=wM();function Gi(){try{localStorage.setItem(Tf,JSON.stringify(le))}catch{}}var Di={},Ni={},Bu;function RM(){if(Bu)return Ni;Bu=1,Object.defineProperty(Ni,"__esModule",{value:!0}),Ni.BRIDGE_SOURCE=Ni.MessageType=void 0;var s;return(function(t){t.GAME_LOADED="GAME_LOADED",t.GAME_LOADED_ACK="GAME_LOADED_ACK",t.SHOW_AD="SHOW_AD",t.AD_FINISHED="AD_FINISHED",t.BRIDGE_READY="BRIDGE_READY",t.ERROR="ERROR",t.API_CALL="API_CALL",t.API_RESULT="API_RESULT",t.LOG_EVENT="LOG_EVENT"})(s||(Ni.MessageType=s={})),Ni.BRIDGE_SOURCE="rollerz-bridge",Ni}var ki={},zu;function CM(){return zu||(zu=1,Object.defineProperty(ki,"__esModule",{value:!0}),ki.PLATFORM_EVENT_GAME_CLOSE_REQUESTED=ki.DEFAULT_PLATFORM_ORIGINS=void 0,ki.DEFAULT_PLATFORM_ORIGINS=["https://staging.rollerz.gg","http://localhost"],ki.PLATFORM_EVENT_GAME_CLOSE_REQUESTED="GAME_CLOSE_REQUESTED"),ki}var Tn={},Gu;function wf(){if(Gu)return Tn;Gu=1,Object.defineProperty(Tn,"__esModule",{value:!0}),Tn.ERROR_CATEGORIES=Tn.BUSINESS_EVENTS=Tn.LOG_LEVELS=void 0,Tn.createLogEntry=s,Tn.LOG_LEVELS={ERROR:"error",WARN:"warn",INFO:"info",DEBUG:"debug"};function s(t,e,n,i){return{timestamp:new Date().toISOString(),level:t,message:e,service:n,...i}}return Tn.BUSINESS_EVENTS={USER_SIGNUP:"user_signup",USER_LOGIN:"user_login",FEATURE_USED:"feature_used",API_CALL:"api_call",CONVERSION:"conversion",ERROR_OCCURRED:"error_occurred",PERFORMANCE_ISSUE:"performance_issue",SESSION_OPENED:"session_opened",SESSION_CLOSED:"session_closed"},Tn.ERROR_CATEGORIES={VALIDATION:"validation",AUTHENTICATION:"authentication",AUTHORIZATION:"authorization",NOT_FOUND:"not_found",RATE_LIMIT:"rate_limit",EXTERNAL_SERVICE:"external_service",DATABASE:"database",NETWORK:"network",INTERNAL:"internal"},Tn}var Oo={},Hu;function PM(){return Hu||(Hu=1,Object.defineProperty(Oo,"__esModule",{value:!0})),Oo}var Fo={},Vu;function LM(){return Vu||(Vu=1,(function(s){Object.defineProperty(s,"__esModule",{value:!0}),s.SESSION_END_CODES=s.API_ERROR_CODE_PATTERN=s.ERROR_CODES=s.ATTRIBUTION_HEADERS=s.API_ROUTES=s.LOG_ROUTE=s.SESSION_CLOSE_ROUTE=s.USER_ROUTE=s.GAME_ROUTES=void 0,s.GAME_ROUTES={OPEN:"/api/game/open",PLAY:"/api/game/play",NEXT_ACTION:"/api/game/next-action",COLLECT:"/api/game/collect",SET_PRESET:"/api/game/set-preset",CHEATS:"/api/game/cheats"},s.USER_ROUTE="/api/user",s.SESSION_CLOSE_ROUTE="/api/session/close",s.LOG_ROUTE="/api/log",s.API_ROUTES={GAME_OPEN:s.GAME_ROUTES.OPEN,GAME_PLAY:s.GAME_ROUTES.PLAY,GAME_NEXT_ACTION:s.GAME_ROUTES.NEXT_ACTION,GAME_COLLECT:s.GAME_ROUTES.COLLECT,GAME_SET_PRESET:s.GAME_ROUTES.SET_PRESET,GAME_CHEATS:s.GAME_ROUTES.CHEATS,USER:s.USER_ROUTE,SESSION_CLOSE:s.SESSION_CLOSE_ROUTE,LOG:s.LOG_ROUTE},s.ATTRIBUTION_HEADERS={CLIENT_ID:"X-Client-Id",SESSION_ID:"X-Session-Id",GAME_ORIGIN:"X-Game-Origin",GAME_ID:"X-Game-Id"},s.ERROR_CODES={RECOVER_REQUIRED:"RECOVER_REQUIRED",LAUNCH_CREDENTIAL_MISSING:"LAUNCH_CREDENTIAL_MISSING",LAUNCH_KEY_IN_USE:"LAUNCH_KEY_IN_USE",PLAY_IN_PROGRESS:"PLAY_IN_PROGRESS",ROUND_OPEN:"ROUND_OPEN",OPEN_TIMEOUT:"OPEN_TIMEOUT",CLIENT_TIMEOUT:"CLIENT_TIMEOUT",BRIDGE_NOT_READY:"BRIDGE_NOT_READY",BRIDGE_READY_TIMEOUT:"BRIDGE_READY_TIMEOUT",SESSION_EXPIRED:"SESSION_EXPIRED",PLAYER_UNAUTHORIZED:"PLAYER_UNAUTHORIZED",SERVER_UNAUTHORIZED:"SERVER_UNAUTHORIZED",ENGINE_NOT_AVAILABLE:"ENGINE_NOT_AVAILABLE"},s.API_ERROR_CODE_PATTERN=/^[A-Z][A-Z0-9_]{0,63}$/,s.SESSION_END_CODES=[s.ERROR_CODES.SESSION_EXPIRED,s.ERROR_CODES.PLAYER_UNAUTHORIZED,s.ERROR_CODES.SERVER_UNAUTHORIZED,s.ERROR_CODES.LAUNCH_CREDENTIAL_MISSING]})(Fo)),Fo}var Re={},Wu;function IM(){return Wu||(Wu=1,Object.defineProperty(Re,"__esModule",{value:!0}),Re.GAME_STEP_ACTION=Re.GAME_CASHOUT_ACTION=Re.GAME_COLLECT_ACTION=Re.GAME_PARAMS_MAX_DEPTH=Re.GAME_PARAMS_MAX_BYTES=Re.GAME_CHEAT_NAME_PATTERN=Re.EngineId=Re.GAME_ENGINE_ID_PATTERN=void 0,Re.GAME_ENGINE_ID_PATTERN=/^[A-Za-z0-9_.-]{1,64}$/,Re.EngineId={CUTSCENE_FIGHT:"cutscene-fight",DISTRIBUTIONS:"distributions",GO3:"go3",LIVE_FIGHT:"live-fight",LOCKER_WARS:"locker-wars",PICK_ONE:"pick-one",RIPPIN_RUMBLE:"rippin-rumble",SINGLE_SHOT:"single-shot",STEPPER:"stepper",TOP_1:"top-1",TOP_3:"top-3"},Re.GAME_CHEAT_NAME_PATTERN=/^[A-Za-z0-9_][A-Za-z0-9_:,.-]{0,63}$/,Re.GAME_PARAMS_MAX_BYTES=2048,Re.GAME_PARAMS_MAX_DEPTH=8,Re.GAME_COLLECT_ACTION="collect",Re.GAME_CASHOUT_ACTION="cashout",Re.GAME_STEP_ACTION="continue"),Re}var Bo={},ju;function DM(){return ju||(ju=1,Object.defineProperty(Bo,"__esModule",{value:!0})),Bo}var zo={},Xu;function NM(){return Xu||(Xu=1,Object.defineProperty(zo,"__esModule",{value:!0})),zo}var Go={},qu;function kM(){return qu||(qu=1,Object.defineProperty(Go,"__esModule",{value:!0})),Go}var Zt={},Yu;function UM(){return Yu||(Yu=1,Object.defineProperty(Zt,"__esModule",{value:!0}),Zt.SessionSource=Zt.LAUNCH_SIGNATURE_PATTERN=Zt.URL_PARAM_LAUNCH_SIGNATURE=Zt.URL_PARAM_GAME_ID=Zt.OPERATOR_PLAYER_ID_PATTERN=Zt.URL_PARAM_OPERATOR_PLAYER_ID=Zt.URL_PARAM_EXIT_TARGET=Zt.URL_PARAM_LOBBY_URL=Zt.URL_PARAM_GAME=Zt.URL_PARAM_WALLET=Zt.URL_PARAM_OPERATOR=Zt.URL_PARAM_KEY=Zt.URL_PARAM_SESSION=Zt.URL_PARAM_SERVER=Zt.SDK_ENVIRONMENTS=void 0,Zt.SDK_ENVIRONMENTS={PRODUCTION:"production",TESTING:"testing",DEVELOPMENT:"development"},Zt.URL_PARAM_SERVER="server",Zt.URL_PARAM_SESSION="session",Zt.URL_PARAM_KEY="key",Zt.URL_PARAM_OPERATOR="operator",Zt.URL_PARAM_WALLET="wallet",Zt.URL_PARAM_GAME="game",Zt.URL_PARAM_LOBBY_URL="lobbyUrl",Zt.URL_PARAM_EXIT_TARGET="exitTarget",Zt.URL_PARAM_OPERATOR_PLAYER_ID="operatorPlayerId",Zt.OPERATOR_PLAYER_ID_PATTERN=/^[0-9]{1,12}$/,Zt.URL_PARAM_GAME_ID="gameId",Zt.URL_PARAM_LAUNCH_SIGNATURE="signature",Zt.LAUNCH_SIGNATURE_PATTERN=/^[A-Za-z0-9_-]{86}$/,Zt.SessionSource={URL:"url",STORAGE:"storage",FRESH:"fresh"}),Zt}var Yn={},Ku;function OM(){if(Ku)return Yn;Ku=1,Object.defineProperty(Yn,"__esModule",{value:!0}),Yn.LOG_BODY_LIMIT_BYTES=Yn.EVENT_NAME_RE=Yn.SHIPPED_LOG_LEVELS=void 0;const s=wf();return Yn.SHIPPED_LOG_LEVELS=[s.LOG_LEVELS.ERROR,s.LOG_LEVELS.WARN,s.LOG_LEVELS.INFO],Yn.EVENT_NAME_RE=/^[a-z][a-z0-9_]{0,63}$/,Yn.LOG_BODY_LIMIT_BYTES=16384,Yn}var Me={},$u;function FM(){return $u||($u=1,Object.defineProperty(Me,"__esModule",{value:!0}),Me.RAGENCY_ENFORCE_MODES=Me.RAGENCY_ROUND_RESULTS=Me.RAGENCY_SEGMENT_CHECKS=Me.RAGENCY_SUMMARY_FIELDS=Me.RAGENCY_LINE_BUDGET_BYTES=Me.RAGENCY_LOG_EVENT=Me.RAGENCY_EXTENSION_NAME=Me.ROUND_CALLS=Me.ENGINE_KINDS=void 0,Me.ENGINE_KINDS={SINGLE:"single",MULTI:"multi"},Me.ROUND_CALLS={PLAY:"play",STEP:"step",COLLECT:"collect",COLLECT_FAILED:"collect_failed"},Me.RAGENCY_EXTENSION_NAME="ragency",Me.RAGENCY_LOG_EVENT="ragency_round",Me.RAGENCY_LINE_BUDGET_BYTES=15e3,Me.RAGENCY_SUMMARY_FIELDS=["result","engine_id","round_id","engine_kind","ragency_version","ragency_env","segment_count","mismatch_count","unreported_count","duplicate_report_count","invalid_call_count","stray_update_count","stray_report_count","overlapping","play_amount","win_paid","final_score","duration_ms","curve_points","curve_truncated"],Me.RAGENCY_SEGMENT_CHECKS={MATCH:"match",MISMATCH:"mismatch",UNREPORTED:"unreported"},Me.RAGENCY_ROUND_RESULTS={MISMATCH:"mismatch",UNREPORTED:"unreported",MATCH:"match"},Me.RAGENCY_ENFORCE_MODES={OFF:"off",LOG:"log",ON:"on"}),Me}var Ju;function BM(){return Ju||(Ju=1,(function(s){var t=Di&&Di.__createBinding||(Object.create?(function(n,i,r,a){a===void 0&&(a=r);var o=Object.getOwnPropertyDescriptor(i,r);(!o||("get"in o?!i.__esModule:o.writable||o.configurable))&&(o={enumerable:!0,get:function(){return i[r]}}),Object.defineProperty(n,a,o)}):(function(n,i,r,a){a===void 0&&(a=r),n[a]=i[r]})),e=Di&&Di.__exportStar||function(n,i){for(var r in n)r!=="default"&&!Object.prototype.hasOwnProperty.call(i,r)&&t(i,n,r)};Object.defineProperty(s,"__esModule",{value:!0}),e(RM(),s),e(CM(),s),e(wf(),s),e(PM(),s),e(LM(),s),e(IM(),s),e(DM(),s),e(NM(),s),e(kM(),s),e(UM(),s),e(OM(),s),e(FM(),s)})(Di)),Di}BM();function zM(s,t){let{precision:e}=t;if(!Number.isInteger(e)||e<0||e>8)throw new RangeError("currency.precision must be an integer from 0 to 8");let n=(s/10**e).toFixed(e).split(".");t.grouping&&(n[0]=n[0].replace(/\B(?=(\d{3})+(?!\d))/g,t.grouping));let i=n.join(t.decimal||".");return(t.prefix||"")+i+(t.suffix||"")}const Ys="ragency",Ho="shot",GM=["SESSION_EXPIRED","PLAYER_UNAUTHORIZED","SERVER_UNAUTHORIZED","LAUNCH_CREDENTIAL_MISSING"],Vo=!1,Qu=s=>Math.round(s*100)/100;class HM{constructor(){this.sdk=null,this.ragency=null,this.session=null,this.currency=null,this.balance=null,this.amounts=[],this.defaultAmount=null,this.preset=null,this.ladder=null,this.round=null,this._inited=!1,this._busy=!1,this._listeners=new Map,this._devPanel=null,this._forced=null}on(t,e){return this._listeners.has(t)||this._listeners.set(t,new Set),this._listeners.get(t).add(e),()=>this._listeners.get(t).delete(e)}_emit(t,e){for(const n of this._listeners.get(t)??[])try{n(e)}catch(i){console.error(i)}}_setBalance(t){typeof t!="number"||!Number.isFinite(t)||(this.balance=t,this._emit("balance",t))}async connect(){const t=window.RollerzSDK;if(!t)throw Object.assign(new Error("Could not reach the game server."),{code:"SDK_UNREACHABLE"});this.sdk=t,this.ragency=window.ragency??null,this._inited||(await t.init({engineId:t.Engines.SINGLE_SHOT,enableLogging:Vo,platformEvents:{GAME_CLOSE_REQUESTED:()=>this._emit("closed")}}),this._inited=!0,this.ragency?.setLogging?.(Vo));const e=await t.openGame();e.presets&&Ys in e.presets?e.preset!==Ys&&await t.setPreset(Ys):(console.warn(`[FreshPow] the session offers no '${Ys}' preset — playing '${e.preset??"default"}'`),t.log("warn","preset_missing",{wanted:Ys,preset:e.preset??""})),this.session=t.getSession()??e,this.currency=this.session.currency,this.preset=this.session.preset??null;const n=this.session.presets?.[this.preset]?.payouts;this.ladder=Array.isArray(n)?n.filter(Number.isFinite).sort((r,a)=>r-a):null,this.amounts=t.getPlayAmounts({choice:Ho});const i=this.session.choices?.find(r=>r.choice===Ho);return this.defaultAmount=i?.defaultPlayAmount??this.amounts[0]??null,this._setBalance(this.session.balance),this.session}async _devTools(){}forceNext(t){return!1}get mode(){return this.session?.mode??null}format(t){return this.currency?zM(t,this.currency):String(t)}formatShort(t){const e=this.format(t),n=this.currency?.decimal??".";if(!(this.currency?.precision>0))return e;const i=`${n}${"0".repeat(this.currency.precision)}`,r=e.lastIndexOf(i);return r>=0?e.slice(0,r)+e.slice(r+i.length):e}canAfford(t){return typeof this.balance=="number"&&t<=this.balance}async play(t){if(!this.session)throw new Error("The game is not connected yet.");if(this._busy)throw Object.assign(new Error("A play is already on its way."),{code:"PLAY_IN_PROGRESS"});if(this.round)throw Object.assign(new Error("Finish the current round first."),{code:"ROUND_OPEN"});if(!this.amounts.includes(t))throw new Error("That stake is not on offer.");this._busy=!0;try{this.ragency?.updateWin?.({winAmount:0});let e={choice:Ho};const n=await this.sdk.play(t,e);return this.round=this._toRound(n),this._setBalance(n.balance),this.round}finally{this._busy=!1}}_toRound(t){const e=t.data??{},n=t.playAmount,i=t.totalWinAmount;return(!Number.isInteger(n)||n<=0||!Number.isInteger(i)||i<0)&&this.sdk.log("error","round_shape",{round_id:String(t.roundId),stake:Number(n),win:Number(i)}),{roundId:t.roundId,stake:n,win:i,multiplier:n>0?Qu(i/n):0,band:Number.isInteger(e.band)?e.band:null,payout:typeof e.payout=="number"?e.payout:null,multiple:typeof e.multiple=="number"?e.multiple:null,ladder:Array.isArray(e.params?.payouts)?e.params.payouts:this.ladder,collected:!1}}show(t,e,n){!this.ragency||!t||this.ragency.updateWin({roundId:t.roundId,...this._shown(t,e,n)})}report(t,e,n){if(!this.ragency||!t)return null;const i=this.ragency.reportResult({roundId:t.roundId,...this._shown(t,e,n)});return i&&i.ok===!1&&(console.error("[FreshPow] Ragency mismatch",i),this.sdk.log("error","ragency_mismatch",{round_id:t.roundId,expected_win:Number(i.expected?.winAmount??-1),reported_win:Number(i.reported?.winAmount??-1)})),i}_shown(t,e,n){const i={winAmount:e,multiplier:t.stake>0?Qu(e/t.stake):0};return typeof n=="number"&&Number.isFinite(n)&&(i.score=n),i}async collect(t){if(!t||t.collected)return null;const e=await this.sdk.collect(t.roundId);return t.collected=!0,this.round===t&&(this.round=null),this._setBalance(e.balance),e}log(t,e,n){try{this.sdk?.log(t,e,n)}catch{}}classify(t){const e=t?.code,n=t?.message||"Something went wrong.",i={code:e,message:n,lobbyUrl:t?.lobbyUrl,exitTarget:t?.exitTarget};return GM.includes(e)?{...i,kind:"session-end",message:"Your session has ended."}:e==="BLOCKED_TERRITORY"?{...i,kind:"blocked"}:e==="LAUNCH_KEY_IN_USE"?{...i,kind:"elsewhere",message:"Fresh Pow is open in another window — keep playing there."}:e==="RECOVER_REQUIRED"||e==="CLIENT_TIMEOUT"?{...i,kind:"reload",message:"We couldn't confirm the last move with the server. Reload the game to carry on."}:e==="ROUND_OPEN"?{...i,kind:"reload",message:"A round is still settling. Reload the game to carry on."}:e==="BRIDGE_READY_TIMEOUT"||e==="OPEN_TIMEOUT"||e==="SDK_UNREACHABLE"?{...i,kind:"connect"}:e==="PLAY_IN_PROGRESS"||e==="BRIDGE_NOT_READY"?{...i,kind:"busy",message:"One moment — try that again."}:e==="ENGINE_NOT_AVAILABLE"?{...i,kind:"fatal",message:"This game is not available right now."}:{...i,kind:"other"}}exitToLobby(t){let e;try{e=new URL(t?.lobbyUrl)}catch{return!1}return e.protocol!=="https:"?!1:(window.open(e.href,t.exitTarget==="parent"?"_parent":"_self"),!0)}}const Xt=new HM;function Rf(s){return s>=0?s>=1.5?1:Math.abs(s-1)<1e-9?3:s>1?2:s>=.5?4:5:5}function VM(s,t){const e=Rf(s.payout??s.multiplier),n=[1,2,3,4,5].filter(i=>i!==e);for(let i=n.length-1;i>0;i--){const r=Math.floor(t()*(i+1));[n[i],n[r]]=[n[r],n[i]]}return{playerPos:e,botPositions:n,bet:s.stake,payout:s.win,round:s}}function WM(s){if(!Array.isArray(s)||!s.length)return[];const t=new Map;for(const e of s){const n=Rf(e),i=t.get(n)??{pos:n,min:e,max:e};i.min=Math.min(i.min,e),i.max=Math.max(i.max,e),t.set(n,i)}return[...t.values()].sort((e,n)=>e.pos-n.pos)}const vi=[{id:"fit-classic",name:"Lodge Classic",jacket:16498468,jacket2:1777188,pants:1447964,hat:1777188,accessory:16098851,price:0,tag:"The house colours"},{id:"fit-glacier",name:"Glacier Shell",jacket:3718648,jacket2:16053492,pants:2372679,hat:16053492,accessory:3718648,price:220,tag:"Ice-blue technical shell"},{id:"fit-ember",name:"Ember Kit",jacket:14042415,jacket2:16767306,pants:2830136,hat:14042415,accessory:16098851,price:260,tag:"Warm as a lodge fire"},{id:"fit-midnight",name:"Midnight Stealth",jacket:1777188,jacket2:2830138,pants:1447964,hat:1777188,accessory:8015824,price:340,tag:"All black, purple hits"},{id:"fit-retro",name:"Retro Neon",jacket:14696574,jacket2:8052952,pants:4858928,hat:4114027,accessory:16767306,price:420,tag:"Straight out of 1989"},{id:"fit-forest",name:"Backcountry Forest",jacket:4153416,jacket2:15764526,pants:3945512,hat:15764526,accessory:16053492,price:300,tag:"Earth tones, orange trim"},{id:"fit-arctic",name:"Arctic Whiteout",jacket:16053492,jacket2:8959976,pants:15265524,hat:16053492,accessory:3718648,price:520,tag:"Vanishes into the powder"},{id:"fit-gold",name:"Champion Gold",jacket:16098851,jacket2:1777188,pants:1777188,hat:16767306,accessory:16767306,price:900,tag:"For the podium regular"}],jM={"ski-powder":0,"ski-glacier":180,"ski-birch":240,"ski-neon":360,"board-midnight":0,"board-sunset":200,"board-split":380,"board-mallow":300,"sled-steel":0,"sled-luge":220,"sled-wood":160,"sled-saucer":280},XM=new Set(["ski-powder","board-midnight","sled-steel","fit-classic"]);function Il(s){return jM[s]??vi.find(t=>t.id===s)?.price??0}function jc(s){return vi.find(t=>t.id===s)??vi[0]}function zi(s){return XM.has(s)||(le.owned??[]).includes(s)}const qM=40;function YM(s){const t=qM+Math.max(0,Math.floor((Number(s)||0)/10));return le.points=(le.points??0)+t,Gi(),t}function Cf(s){if(zi(s))return!1;const t=Il(s);return(le.points??0)<t?!1:(le.points-=t,le.owned=[...le.owned??[],s],Gi(),!0)}const KM=[{id:"featured",label:"Featured"},{id:"ski",label:"Skis"},{id:"board",label:"Snowboards"},{id:"sled",label:"Sleds"},{id:"outfit",label:"Outfits"}];function $M(s){const t=ei.map(n=>({kind:"ride",id:n.id,type:n.type,name:n.name,price:Il(n.id),colors:[n.deck,n.accent],tag:n.type==="ski"?"Skis":n.type==="board"?"Snowboard":"Sled"})),e=vi.map(n=>({kind:"outfit",id:n.id,type:"outfit",name:n.name,price:n.price,colors:[n.jacket,n.jacket2,n.pants],tag:n.tag,outfit:n}));if(s==="outfit")return e;if(s==="featured"){const n=i=>[...i].sort((r,a)=>a.price-r.price).slice(0,2);return[...n(e),...n(t.filter(i=>i.type==="board")),...n(t.filter(i=>i.type==="ski")),...n(t.filter(i=>i.type==="sled"))]}return t.filter(n=>n.type===s)}const Qe=(s,t="0 0 24 24")=>`<svg viewBox="${t}" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,Pf={ski:Qe('<path d="M3.5 10.5 H16.5 q2.2 0 3.8 -2.6"/><path d="M8.5 10.5 v-1.8 h2.4 v1.8"/><path d="M3.5 16.5 H16.5 q2.2 0 3.8 -2.6"/><path d="M8.5 16.5 v-1.8 h2.4 v1.8"/>'),board:Qe('<g transform="rotate(22 12 12)"><rect x="8.2" y="2.5" width="7.6" height="19" rx="3.8"/><path d="M10.2 8.5 h3.6"/><path d="M10.2 15.5 h3.6"/></g>'),sled:Qe('<path d="M4 15 h13 a3 3 0 0 0 0 -6"/><path d="M6 15 v-5 h9"/><path d="M4 19 h15"/>')},Lf={race:Qe('<path d="M3 18 L10 8 L14 13 L17 10 L21 15"/><path d="M3 21 h18"/>'),combined:Qe('<path d="M3 18 L9 9 L13 13 L19 7"/><path d="M15 3 l1.5 3 3 .5 -2.2 2.1 .5 3 -2.8 -1.5 -2.8 1.5 .5 -3 -2.2 -2.1 3 -.5z" fill="currentColor" stroke="none" transform="translate(4 -1) scale(0.5)"/><path d="M3 21 h18"/>'),glade:Qe('<path d="M6 21 v-4"/><path d="M3 17 L6 9 L9 17z"/><path d="M18 21 v-5"/><path d="M14 16 L18 6 L22 16z"/><path d="M9 21 C11 17 13 17 15 21"/>'),bigair:Qe('<path d="M3 20 C7 20 9 12 12 12"/><path d="M12 12 C15 12 17 4 21 4"/><path d="M12 12 l3 -8"/><circle cx="17" cy="7" r="1.6"/>'),halfpipe:Qe('<path d="M3 5 v6 a9 9 0 0 0 18 0 V5"/><path d="M3 5 h3"/><path d="M18 5 h3"/>')},If=Qe('<path d="M12 2 L21 6 V12 C21 17 17 20.5 12 22 C7 20.5 3 17 3 12 V6 Z"/><path d="M6.5 15 L10 9.5 L12.5 12.5 L14.5 10 L17.5 15 Z" fill="currentColor" stroke="none"/><path d="M9 11 l1 -1.5 1 1.5" stroke-width="1.2"/>'),JM=Qe('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>'),Ea=Qe('<path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10"/><path d="M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>'),QM=Qe('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11 V7 a4 4 0 0 1 8 0 v4"/>'),ZM=Qe('<path d="M5 12 l5 5 L20 7"/>'),Df=Qe('<path d="M4 8 h16 l-1.5 12 h-13z"/><path d="M9 8 V6 a3 3 0 0 1 6 0 v2"/>'),Zu=256;let Mi=null;const Wo=new Map;function Nf(){if(Mi)return Mi;const s=new Qd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});s.setPixelRatio(1),s.setSize(Zu,Zu),s.setClearColor(0,0);const t=new dl;t.add(new hf(14479359,5596538,1.15));const e=new Sa(16773852,1.7);e.position.set(2.5,4,-3),t.add(e);const n=new Sa(12575743,.5);n.position.set(-3,1.5,2),t.add(n);const i=new Oe(30,1,.05,60);return Mi={renderer:s,scene:t,camera:i},Mi}function td(s,t,e,n,i){const{renderer:r,scene:a,camera:o}=Nf();a.add(s),o.position.set(t.x+Math.sin(n)*Math.cos(i)*e,t.y+Math.sin(i)*e,t.z-Math.cos(n)*Math.cos(i)*e),o.lookAt(t),r.render(a,o);const c=r.domElement.toDataURL("image/png");return a.remove(s),c}function ty(s){const t=s.kind==="ride"?s.id:`${s.id}:${le.gearId}`;if(Wo.has(t))return Wo.get(t);let e;if(s.kind==="ride"){const n=Wc(s.id),i=MM(n),r=new kn().setFromObject(i),a=r.getSize(new I),o=r.getCenter(new I),c=(Math.hypot(a.x,a.z)*.5+.12)/Math.sin(ey())*.96;e=td(i,o,c,-.72,.62)}else{const n=Wc(le.gearId),i=mr(n,16498468,s.outfit);for(let r=0;r<4;r++)Dn(i,{idle:!0,t:.8,dt:1});e=td(i.root,new I(0,.92,0),3.95,-.55,.14)}return Wo.set(t,e),e}function ey(){return cl.degToRad(Nf().camera.fov/2)}function ny(){Mi&&(Mi.renderer.dispose(),Mi.renderer.forceContextLoss(),Mi=null)}const Is=()=>document.getElementById("ui"),Je=s=>(Math.round(s*100)/100).toLocaleString(),ba=s=>String(s).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),ed=s=>`&times;${(Math.round(s*100)/100).toFixed(2)}`,Aa=()=>Xt.ladder?.length?Xt.ladder[Xt.ladder.length-1]:null,Oa=s=>`#${s.toString(16).padStart(6,"0")}`,Ta=["st","nd","rd","th","th"],Xc=s=>s===1?"p1":s===2?"p2":s===3?"p3":"pn",iy=["POWDR","ALPINEX","FROSTBITE","YETI OIL","GLACIÈRE"];class sy{constructor(t){this.cb=t,this.gear=ei.find(i=>i.id===le.gearId)??ei[0],this.outfit=jc(le.outfitId),this.type=this.gear.type,this.bet=Xt.amounts.includes(le.bet)?le.bet:Xt.defaultAmount,this.riders=[];const e=document.createElement("div");e.id="menu-ui",e.innerHTML=`
      <div class="menu-top">
        <div class="title-block">
          <h1><span class="crest">${If}</span>FRESH <span>POW</span></h1>
          <p>pick your stake &middot; drop in</p>
        </div>
        <div class="top-right">
          <div class="panel balance-pill" title="Your balance">${JM}<span class="amt" id="balance-amt"></span>${Xt.mode==="demo"?"<small>demo</small>":""}</div>
          <div class="panel balance-pill points-pill" title="Lodge points: earned by riding, spent in the pro shop">${Ea}<span class="amt" id="points-amt"></span><small>pts</small></div>
          <button id="shop-btn" class="pill-btn">${Df} Pro Shop</button>
        </div>
      </div>
      <div class="panel lobby">
        <h3 id="lobby-status">Finding riders&hellip;</h3>
        <ul id="lobby-list"></ul>
      </div>
      <div class="menu-bottom">
        <div class="panel customize">
          <div class="cust-row">
            <div class="type-tabs" id="type-tabs">
              ${["ski","board","sled"].map(i=>`<button class="ttab" data-type="${i}" title="${Fu[i]}">${Pf[i]}</button>`).join("")}
            </div>
            <button class="arrow" id="gear-prev" aria-label="previous ride">&#8249;</button>
            <div class="cust-value">
              <div class="cname" id="gear-name"></div>
              <div class="csub" id="gear-sub"></div>
            </div>
            <button class="arrow" id="gear-next" aria-label="next ride">&#8250;</button>
          </div>
          <div class="cust-row">
            <div class="cust-label">Outfit</div>
            <button class="arrow" id="fit-prev" aria-label="previous outfit">&#8249;</button>
            <div class="cust-value">
              <div class="cname" id="fit-name"></div>
              <div class="csub" id="fit-sub"></div>
            </div>
            <button class="arrow" id="fit-next" aria-label="next outfit">&#8250;</button>
          </div>
        </div>
        <div class="panel bet-row" id="bet-row"><span class="lbl">Stake</span></div>
        <button id="start-btn" disabled>Waiting&hellip;</button>
        <div class="paytable-hint">
          Five formats, nine venues${Aa()?` &mdash; 1st place pays up to <b>&times;${Aa()}</b>`:""}
        </div>
        <div class="lodge-toast" id="lodge-toast" role="status"></div>
      </div>`,Is().appendChild(e),this.el=e,e.querySelector("#gear-prev").addEventListener("click",()=>this._cycleGear(-1)),e.querySelector("#gear-next").addEventListener("click",()=>this._cycleGear(1)),e.querySelector("#fit-prev").addEventListener("click",()=>this._cycleFit(-1)),e.querySelector("#fit-next").addEventListener("click",()=>this._cycleFit(1));for(const i of e.querySelectorAll(".ttab"))i.addEventListener("click",()=>this._pickType(i.dataset.type));e.querySelector("#shop-btn").addEventListener("click",()=>{ry({onEquip:()=>{this.gear=ei.find(i=>i.id===le.gearId)??this.gear,this.outfit=jc(le.outfitId),this.type=this.gear.type,this._refreshGear(!0),this._refreshFit(!0),this.refreshBalance()},onClose:()=>this.refreshBalance()})});const n=e.querySelector("#bet-row");for(const i of Xt.amounts){const r=document.createElement("button");r.className="chip",r.innerHTML=`<i>${ba(Xt.formatShort(i))}</i>`,r.dataset.v=i,r.title=Xt.format(i),r.addEventListener("click",()=>{this.bet=i,le.bet=i,this._refreshBets(),this.cb.onBetChange?.(i)}),n.appendChild(r)}this._offBalance=Xt.on("balance",()=>this.refreshBalance()),this._placing=!1,this.startBtn=e.querySelector("#start-btn"),this.startBtn.addEventListener("click",()=>this.cb.onStart?.()),this._lobbyFull=!1,this._refreshGear(!1),this._refreshFit(!1),this._refreshBets(),this.refreshBalance(),this.addRider({name:"You",color:16498468,me:!0})}_ridesOfType(){return ei.filter(t=>t.type===this.type)}_pickType(t){if(t===this.type)return;this.type=t;const e=this._ridesOfType();this.gear=e.find(n=>zi(n.id))??e[0],this._refreshGear(!0)}_cycleGear(t){const e=this._ridesOfType(),n=Math.max(0,e.indexOf(this.gear));this.gear=e[(n+t+e.length)%e.length],this._refreshGear(!0)}_cycleFit(t){const e=Math.max(0,vi.indexOf(this.outfit));this.outfit=vi[(e+t+vi.length)%vi.length],this._refreshFit(!0)}_lockLine(t){const e=Il(t);return`<span class="lock">${QM} ${Je(e)} pts</span><button class="buy-inline" data-buy="${t}">Unlock</button>`}_refreshGear(t){const e=this.gear;for(const r of this.el.querySelectorAll(".ttab"))r.classList.toggle("sel",r.dataset.type===this.type);this.el.querySelector("#gear-name").textContent=e.name;const n=this.el.querySelector("#gear-sub");n.innerHTML=zi(e.id)?`${Fu[e.type]}`:this._lockLine(e.id),n.querySelector("[data-buy]")?.addEventListener("click",()=>this._buy(e.id));const i=this.riders.find(r=>r.me);i&&(i.el.querySelector(".ride").textContent=e.name),t&&this.cb.onGearChange?.(e),this._refreshStart()}_refreshFit(t){const e=this.outfit;this.el.querySelector("#fit-name").textContent=e.name;const n=this.el.querySelector("#fit-sub");n.innerHTML=zi(e.id)?e.tag:this._lockLine(e.id),n.querySelector("[data-buy]")?.addEventListener("click",()=>this._buy(e.id)),t&&this.cb.onOutfitChange?.(e),this._refreshStart()}_buy(t){if(!Cf(t)){this.el.querySelector("#points-amt").classList.add("shake"),setTimeout(()=>this.el.querySelector("#points-amt")?.classList.remove("shake"),500);return}this.refreshBalance(),this._refreshGear(!0),this._refreshFit(!0)}_refreshBets(){for(const t of this.el.querySelectorAll(".chip")){const e=Number(t.dataset.v);t.classList.toggle("sel",e===this.bet),t.disabled=!Xt.canAfford(e)}if(!Xt.canAfford(this.bet)){const t=Xt.amounts.filter(e=>Xt.canAfford(e));if(t.length){this.bet=t[t.length-1],le.bet=this.bet,this._refreshBets();return}}this._refreshStart()}refreshBalance(){const t=this.el.querySelector("#balance-amt");t&&(t.textContent=Xt.balance==null?"—":Xt.format(Xt.balance),this.el.querySelector("#points-amt").textContent=Je(le.points??0),this._refreshBets())}setPlacing(t){this._placing=!!t,this._refreshStart()}toast(t){const e=this.el.querySelector("#lodge-toast");e&&(e.textContent=t,e.classList.add("show"),clearTimeout(this._toastT),this._toastT=setTimeout(()=>e.classList.remove("show"),4200))}addRider({name:t,color:e,me:n=!1,gearName:i=null}){const r=document.createElement("li");r.innerHTML=`<span class="dot" style="background:${Oa(e)}"></span>
      <span class="who">${t}${n?" (you)":""}</span>
      <span class="ride">${i??""}</span>`,this.el.querySelector("#lobby-list").appendChild(r),this.riders.push({name:t,me:n,el:r}),n&&this._refreshGear(!1);const a=this.riders.length;this.el.querySelector("#lobby-status").textContent=a<5?`Riders ${a}/5 — waiting…`:"Field set — race ready",a>=5&&(this._lobbyFull=!0,this._refreshStart())}_refreshStart(){if(!this.startBtn)return;const t=Xt.amounts.some(i=>Xt.canAfford(i)),e=!zi(this.gear.id)||!zi(this.outfit.id),n=this._lobbyFull&&t&&Xt.canAfford(this.bet)&&!e&&!this._placing;this.startBtn.disabled=!n,this.startBtn.textContent=this._placing?"Placing…":this._lobbyFull?t?e?"Unlock to ride":"Drop In":"Balance too low":"Waiting…"}destroy(){this._offBalance?.(),clearTimeout(this._toastT),this.el.remove(),document.getElementById("shop")?.remove()}}function ry({onEquip:s,onClose:t}){document.getElementById("shop")?.remove();const e=document.createElement("div");e.id="shop",e.innerHTML=`
    <div class="panel shop-card">
      <div class="shop-head">
        <div class="shop-title">${Df} <b>Pro Shop</b></div>
        <div class="shop-bal" title="Lodge points: earned by riding">${Ea}<span id="shop-bal"></span><small>pts</small></div>
        <button class="shop-close" id="shop-close" aria-label="close">&times;</button>
      </div>
      <div class="shop-tabs" id="shop-tabs">
        ${KM.map(a=>`<button class="stab" data-tab="${a.id}">${Pf[a.id]??""}${a.label}</button>`).join("")}
      </div>
      <div class="shop-grid" id="shop-grid"></div>
    </div>`,Is().appendChild(e);let n="featured";const i=()=>e.querySelector("#shop-bal").textContent=Je(le.points??0),r=()=>{for(const o of e.querySelectorAll(".stab"))o.classList.toggle("sel",o.dataset.tab===n);const a=e.querySelector("#shop-grid");a.innerHTML=$M(n).map(o=>{const c=zi(o.id),l=o.kind==="ride"?le.gearId===o.id:le.outfitId===o.id,h=o.colors.map(f=>`<i style="background:${Oa(f)}"></i>`).join(""),u=l?`<button class="item-btn equipped" disabled>${ZM} Equipped</button>`:c?`<button class="item-btn" data-equip="${o.id}">Equip</button>`:`<button class="item-btn buy" data-buy="${o.id}"${(le.points??0)<o.price?" disabled":""}>${Ea} ${Je(o.price)}</button>`;return`<div class="item-card${l?" on":""}">
          <div class="item-art ${o.kind}"><img src="${ty(o)}" alt=""><span class="swatch">${h}</span></div>
          <div class="item-name">${o.name}</div>
          <div class="item-tag">${o.tag}</div>
          ${u}
        </div>`}).join("");for(const o of a.querySelectorAll("[data-buy]"))o.addEventListener("click",()=>{Cf(o.dataset.buy)&&(i(),r())});for(const o of a.querySelectorAll("[data-equip]"))o.addEventListener("click",()=>{const c=o.dataset.equip;c.startsWith("fit-")?le.outfitId=c:le.gearId=c,Gi(),s?.(),r()})};for(const a of e.querySelectorAll(".stab"))a.addEventListener("click",()=>{n=a.dataset.tab,r()});return e.querySelector("#shop-close").addEventListener("click",()=>{e.remove(),ny(),t?.()}),i(),r(),e}class ay{constructor(t){this.format=t;const e=t&&t.scored!=="time",n=!!(t&&t.solo),i=document.createElement("div");i.id="race-ui",i.innerHTML=`
      <div id="countdown" class="hidden"></div>
      <div class="race-top">
        <div class="hud-l">
          <div class="panel" id="rank-box">${n?'<div class="pos solo">SOLO</div><div class="of">run</div>':'<div class="pos">–</div><div class="of">of 5</div>'}</div>
          <div class="panel" id="format-box">${t?Lf[t.id]??"":""}${t?t.short:"RACE"}</div>
          <div class="panel" id="clock-box"${t&&t.scored==="style"?' style="display:none"':""}><div class="clk">0:00.00</div><div class="unit">time</div></div>
          <div class="panel" id="mini-board"${n?' style="display:none"':""}></div>
        </div>
        <div class="hud-r">
          <div class="panel" id="speed-box"><div class="spd">0</div><div class="unit">km/h</div></div>
          <div class="panel" id="style-box"${e?"":' style="display:none"'}><div class="sty">0</div><div class="unit">style</div></div>
        </div>
      </div>
      <div class="panel" id="progress-wrap">
        <div id="progress-bar"><div id="progress-fill"></div></div>
        <div class="plabel">to finish</div>
      </div>
      <div id="trick-toast"></div>
      <div id="stumble-flash"></div>
      <div class="controls-hint" id="controls-hint"></div>`,Is().appendChild(i),this.el=i,this._hintFade=null,this._showHint(),this._toastTimer=null}_showHint(){const t=this.el?.querySelector("#controls-hint");if(!t)return;const e=[...navigator.getGamepads?.()??[]].some(i=>i&&i.connected!==!1),n=matchMedia("(pointer: coarse)").matches;t.textContent=e?"left stick carve · RT tuck · LT brake · A jump · LB/RB spin · Y/X flip · two together for specials · or flick the right stick · LT into a lip to knuckle":n?"pull ⬅➡ carve · pull ⬆ + hold tuck · pull ⬇ + hold brake · TAP to jump · swipe in air for tricks · diagonal swipe for specials · brake into a lip to knuckle":"A/D carve · hold W tuck · hold S brake · SPACE to jump · tap WASD in air for tricks · two keys together for specials · brake into a lip to knuckle",t.style.opacity="",clearTimeout(this._hintFade),this._hintFade=setTimeout(()=>{t.style.opacity="0"},9e3)}padConnected(){this._showHint()}countdown(t){const e=this.el.querySelector("#countdown");e.classList.remove("hidden"),e.textContent=t,e.style.animation="none",e.offsetWidth,e.style.animation="",t===""&&e.classList.add("hidden")}update({rank:t,speed:e,progress:n,board:i,style:r=0,solo:a=!1,clock:o=0}){this.el.querySelector("#clock-box .clk").textContent=Hc(Math.max(0,o));const c=Ta[t-1]||"th";if(a||(this.el.querySelector("#rank-box .pos").innerHTML=`${t}<small>${c}</small>`),this.el.querySelector("#speed-box .spd").textContent=Math.round(e*3.6),this.el.querySelector("#style-box .sty").textContent=Math.round(r),this.el.querySelector("#progress-fill").style.width=`${Math.min(100,n*100).toFixed(1)}%`,i){const l=this.format&&this.format.scored!=="time";this.el.querySelector("#mini-board").innerHTML=i.map(h=>`<div class="row${h.me?" me":""}">
            <span class="dot" style="background:${Oa(h.color)}"></span>
            <span class="nm">${h.name}</span>${l&&h.pts!=null?`<span class="pts">${Math.round(h.pts)}</span>`:""}${h.done?"🏁":""}</div>`).join("")}}trickToast(t,e=""){const n=this.el.querySelector("#trick-toast");n.innerHTML=`${t}${e?`<small>${e}</small>`:""}`,n.classList.add("show"),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>n.classList.remove("show"),1400)}stumbleFlash(t){const e=this.el.querySelector("#stumble-flash");e.classList.add("show"),this.trickToast("OOF!",t),setTimeout(()=>e.classList.remove("show"),500)}destroy(){clearTimeout(this._toastTimer),this.el.remove()}}const Dl=s=>`
  <div class="cup-head">
    <span class="cup-crest">${If}</span>
    <span class="cup-name">Fresh Pow <b>Cup</b></span>
    <span class="cup-kicker">${s}</span>
  </div>`,kf=()=>`<div class="sponsors">${iy.map(s=>`<span>${s}</span>`).join("")}</div>`,qc=s=>`
  <div class="ev-shot" style="background-image:url('events/${s.id}.jpg')">
    <div class="ev-shot-fade"></div>
    <div class="ev-flag">${s.nation??s.flag} <span>${s.place}</span></div>
    ${s.major?'<div class="ev-ribbon">Major</div>':""}
    <div class="ev-shot-foot">
      <div class="ev-name">${s.name}</div>
      ${Aa()?`<div class="ev-top">Top prize <b>&times;${Aa()}</b></div>`:""}
    </div>
  </div>`,oy=()=>{const s=WM(Xt.ladder);if(!s.length)return"";const t=e=>e.min===e.max?`&times;${e.min}`:`&times;${e.min}&ndash;${e.max}`;return`
  <div class="ev-table">
    ${s.map(e=>`<span class="ev-cell ${Xc(e.pos)}"><i>${e.pos}${Ta[e.pos-1]}</i><b>${t(e)}</b></span>`).join("")}
  </div>`},cy=s=>`
  <div class="stat-chips">
    <span><i>Course</i><b>${s.length.toLocaleString()} m</b></span>
    <span><i>Vert</i><b>${Math.round(s.length*.5).toLocaleString()} m</b></span>
    <span><i>Field</i><b>5</b></span>
    <span><i>Scored on</i><b>${s.scored==="time"?"Time":s.scored==="both"?"Time + Style":"Style"}</b></span>
  </div>`,Yc=(s,t="")=>`
  <div class="ev-format ${t}">
    <span class="fmt-ico">${Lf[s.id]??""}</span>
    <span class="fmt-name">${s.name}</span>
    <span class="fmt-tag">${s.tag}</span>
  </div>`;function ly(s,t,e,n,i){const r=document.createElement("div");r.id="event-roller",r.innerHTML=`
    <div class="ev-card${t.major?" ev-hype":""}">
      ${Dl("Tonight's event")}
      <div class="ev-window" id="ev-window"></div>
      <div class="ev-detail" id="ev-detail"></div>
      ${kf()}
    </div>`,Is().appendChild(r);const a=r.querySelector("#ev-window"),o=r.querySelector("#ev-detail"),c=r.querySelector(".ev-card");for(const d of s){const m=new Image;m.src=`events/${d.id}.jpg`}const l=[...s].sort(()=>Math.random()-.5);let h=0,u=70;const f=()=>{if(a.innerHTML=qc(l[h%l.length]),h++,u*=1.16,u<330)setTimeout(f,u);else{a.innerHTML=qc(t),c.classList.add("ev-locked"),o.innerHTML=`<div class="ev-tag">${t.tag}</div>${oy()}`;const d=document.createElement("div");d.className="ev-format-slot",o.appendChild(d);const m=[...e].sort(()=>Math.random()-.5);let _=0,g=60;const p=()=>{d.innerHTML=Yc(m[_%m.length]),_++,g*=1.22,g<300?setTimeout(p,g):(d.innerHTML=Yc(n,"fmt-locked")+cy(n),setTimeout(()=>{r.classList.add("ev-out"),setTimeout(()=>{r.remove(),i()},450)},2600))};p()}};return f(),r}function hy({event:s,format:t,standings:e,playerPos:n,style:i,prize:r,onShown:a,reveal:o=!1,onAgain:c,onLodge:l}){const h=document.createElement("div");h.id="results";const u=Ta[n-1],f=r.win-r.stake,d=t?.scored??"time",m=!!t?.solo,_=e.find(S=>S.me)?.score;let g=`<div class="score-line">Style points <b>${Je(i)}</b></div>`;_&&d==="both"?g=`<div class="score-line">Time ${Je(_.timePts)} + Style ${Je(_.style)} = <b>${Je(_.total)}</b></div>`:_&&d==="style"?g=`<div class="score-line">Judges' score <b>${Je(_.total)}</b>${_.total<=0?" — no tricks landed":""}</div>`:_&&m&&(g=`<div class="score-line">Your time <b>${Hc(_.time)}</b></div>`);const p=S=>S.score?d==="both"?`<span class="sc"><small>${Je(S.score.timePts)} + ${Je(S.score.style)}</small>${Je(S.score.total)}</span>`:d==="style"?`<span class="sc">${Je(S.score.total)}</span>`:m||S.score.time!=null?`<span class="sc">${Hc(S.score.time)}</span>`:"":"",x=o?" rv":"";h.innerHTML=`
    <div class="panel results-card${s?.major?" ev-hype":""}">
      ${Dl("Official results")}
      ${s?qc(s):""}
      ${t?Yc(t):""}
      <div class="big-pos ${Xc(n)}${x?" rv-late":""}">${n}<small>${u}</small></div>
      <div class="payout-line${f<0?" loss":""}${x?" rv-late":""}">
        Stake ${ba(r.format(r.stake))} &rarr; prize <b id="prize-amt">${ba(r.format(0))}</b>
      </div>
      ${g}
      <ul class="standings">
        ${e.map(S=>`<li class="${S.me?"me ":""}${Xc(S.pos)}${x}" data-pos="${S.pos}">
              <span class="p">${S.pos}<small>${Ta[S.pos-1]}</small></span>
              <span class="dot" style="background:${Oa(S.color)}"></span>
              <span class="nm">${S.name}</span>
              ${p(S)}
              ${S.me?`<span class="mult" id="prize-mult">${ed(0)}</span>`:""}
            </li>`).join("")}
      </ul>
      <div class="settle-line" id="settle-line" role="status">Settling&hellip;</div>
      <div class="results-btns">
        <button id="res-lodge" disabled>Back to Lodge</button>
        <button id="res-again" class="primary" disabled>Race Again</button>
      </div>
      ${kf()}
    </div>`,Is().appendChild(h);let v=450;if(o){const S=[...h.querySelectorAll(".standings li")].sort((w,L)=>Number(L.dataset.pos)-Number(w.dataset.pos));S.forEach((w,L)=>setTimeout(()=>w.classList.add("in"),500+L*750)),v=500+S.length*750+200,setTimeout(()=>h.querySelectorAll(".rv-late").forEach(w=>w.classList.add("in")),v)}const b=h.querySelector("#prize-amt"),P=h.querySelector("#prize-mult"),A=S=>{b.textContent=r.format(S),P&&(P.innerHTML=ed(r.stake>0?S/r.stake:0)),a?.(S)},E=new Promise(S=>{setTimeout(()=>{if(r.win<=0){A(0),S(0);return}const w=Math.min(1800,500+Math.log10(1+r.win/Math.max(1,r.stake))*900),L=performance.now(),k=()=>{const U=Math.min(1,(performance.now()-L)/w),H=1-(1-U)**3,W=U>=1?r.win:Math.min(r.win,Math.round(r.win*H));A(W),U>=1?S(r.win):requestAnimationFrame(k)};requestAnimationFrame(k)},v)}),C=h.querySelector("#settle-line"),M=h.querySelector("#res-again"),y=h.querySelector("#res-lodge");return M.addEventListener("click",()=>{h.remove(),c()}),y.addEventListener("click",()=>{h.remove(),l()}),{el:h,playedOut:E,collectFailed(S){return new Promise(w=>{C.classList.add("err"),C.textContent=`${S} `;const L=document.createElement("button");L.className="retry primary",L.id="res-retry",L.textContent="Try again",C.appendChild(L),L.addEventListener("click",()=>{C.classList.remove("err"),C.innerHTML="Settling&hellip;",w()},{once:!0})})},settled({balance:S,earned:w}){C.classList.remove("err"),C.innerHTML=`Balance <b>${ba(S)}</b>${w?` &nbsp;&middot;&nbsp; ${Ea} +${Je(w)} lodge points`:""}`,M.disabled=!1,y.disabled=!1}}}function Uf({title:s,message:t,actions:e=[]}){document.getElementById("notice")?.remove();const n=document.createElement("div");return n.id="notice",n.setAttribute("role","alertdialog"),n.innerHTML=`
    <div class="panel notice-card">
      ${Dl(s)}
      <p class="notice-msg"></p>
      <div class="results-btns">${e.map((i,r)=>`<button data-i="${r}"${i.primary?' class="primary"':""}></button>`).join("")}</div>
    </div>`,n.querySelector(".notice-msg").textContent=t,n.querySelectorAll("[data-i]").forEach(i=>{const r=e[Number(i.dataset.i)];i.textContent=r.label,i.addEventListener("click",()=>{n.remove(),r.onClick?.()})}),Is().appendChild(n),n}let aa=null;function Of(){if(aa)return aa;const s=document.createElement("canvas");s.width=s.height=96;const t=s.getContext("2d"),e=[[48,48,34,.85],[36,40,20,.6],[60,42,18,.62],[44,60,22,.58],[58,58,15,.55],[38,55,12,.5]];for(const[n,i,r,a]of e){const o=t.createRadialGradient(n,i,1,n,i,r);o.addColorStop(0,`rgba(255,255,255,${a})`),o.addColorStop(.55,`rgba(255,255,255,${a*.45})`),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,96,96)}return aa=new Ia(s),aa}class Kc{constructor(t,e=900,n={}){this.max=e,this.cursor=0,this.gravity=n.gravity??7.5,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.age=new Float32Array(e).fill(1e9),this.life=new Float32Array(e).fill(1),this.size0=new Float32Array(e),this.aSize=new fe(new Float32Array(e),1),this.aAlpha=new fe(new Float32Array(e),1),this.aShade=new fe(new Float32Array(e).fill(1),1);const i=new ve;this.aPos=new fe(this.pos,3),i.setAttribute("position",this.aPos),i.setAttribute("aSize",this.aSize),i.setAttribute("aAlpha",this.aAlpha),i.setAttribute("aShade",this.aShade);const r=new Nn({transparent:!0,depthWrite:!1,blending:n.blending??Hi,uniforms:{uTex:{value:Of()},uColor:{value:new I(...n.color??[.97,.99,1])}},vertexShader:`
        attribute float aSize; attribute float aAlpha; attribute float aShade;
        varying float vA; varying float vS;
        void main() {
          vA = aAlpha;
          vS = aShade;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = max(1.5, aSize * (240.0 / max(1.0, -mv.z)));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex; uniform vec3 uColor; varying float vA; varying float vS;
        void main() {
          vec4 c = texture2D(uTex, gl_PointCoord);
          gl_FragColor = vec4(uColor * vS, c.a * vA);
        }`});this.points=new _l(i,r),this.points.frustumCulled=!1,t.add(this.points)}spawn(t,e,n,i,r,a,o,c){const l=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[l*3]=t,this.pos[l*3+1]=e,this.pos[l*3+2]=n,this.vel[l*3]=i,this.vel[l*3+1]=r,this.vel[l*3+2]=a,this.age[l]=0,this.life[l]=c,this.size0[l]=o,this.aShade.array[l]=.85+Math.random()*.22}burst(t,e,{count:n=60,speed:i=6,up:r=3.5,spread:a=.8,size:o=.32,life:c=.8}={}){for(let l=0;l<n;l++){const h=(Math.random()-.5)*a*2,u=Math.cos(h),f=Math.sin(h),d=e.x*u-e.z*f,m=e.x*f+e.z*u,_=i*(.4+Math.random()*.9);this.spawn(t.x+(Math.random()-.5)*.5,t.y+.1+Math.random()*.25,t.z+(Math.random()-.5)*.5,d*_,r*(.5+Math.random()),m*_,o*(.6+Math.random()*.8),c*(.6+Math.random()*.8))}}update(t){const{pos:e,vel:n,age:i,life:r,size0:a,max:o}=this,c=this.aSize.array,l=this.aAlpha.array;for(let h=0;h<o;h++){if(i[h]>=r[h]){l[h]=0,c[h]=0;continue}i[h]+=t;const u=i[h]/r[h];n[h*3+1]-=this.gravity*t;const f=1-1.6*t;n[h*3]*=f,n[h*3+1]*=1-.4*t,n[h*3+2]*=f,e[h*3]+=n[h*3]*t,e[h*3+1]+=n[h*3+1]*t,e[h*3+2]+=n[h*3+2]*t;const d=Math.min(1,i[h]/.07);l[h]=Math.pow(1-u,1.2)*d,c[h]=a[h]*(.5+u*1.9)}this.aPos.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aAlpha.needsUpdate=!0,this.aShade.needsUpdate=!0}}class nd{constructor(t,e,n){const i=n.type==="ski"?[{off:-.175,w:.065,wMax:.5,tail:.45},{off:.175,w:.065,wMax:.5,tail:.45}]:n.type==="board"?[{off:0,w:.16,wMax:.62,tail:.32}]:n.id==="sled-saucer"?[{off:0,w:.36,wMax:.4,tail:.25}]:[{off:-.21,w:.045,wMax:.1,tail:.42},{off:.21,w:.045,wMax:.1,tail:.42}];this.tracks=i.map(r=>({...r,trail:new Ff(t,e,r.w)}))}push(t,e,n,i,r=0){const a=Math.cos(n),o=Math.sin(n),c=-Math.sin(n),l=Math.cos(n);for(const h of this.tracks){const u=h.w+(h.wMax-h.w)*r,f=h.tail*(1-r*.8);h.trail.push(t+a*h.off+c*f,e+o*h.off+l*f,i,u)}}update(t){for(const e of this.tracks)e.trail.update(t)}}class Ff{constructor(t,e,n=.34,i=230){this.terrain=e,this.width=n,this.max=i,this.points=[],this.minDist=1.1;const r=new ve;this.aPos=new fe(new Float32Array(i*2*3),3),this.aCol=new fe(new Float32Array(i*2*3),3),this.aNorm=new fe(new Float32Array(i*2*3),3),r.setAttribute("position",this.aPos),r.setAttribute("color",this.aCol),r.setAttribute("normal",this.aNorm);const a=[];for(let c=0;c<i-1;c++){const l=c*2;a.push(l,l+2,l+1,l+1,l+2,l+3)}r.setIndex(a),r.setDrawRange(0,0),this.geo=r,this.mesh=new ae(r,new Ee({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.mesh.frustumCulled=!1,t.add(this.mesh);const o=new dt(e.theme?.snow??15923197);this.trackCol=o.clone().multiplyScalar(.75),this.snowCol=o,this.fadeTime=15,this.minDist=.55,this.head=null}push(t,e,n,i=this.width){if(!n){this.points.length&&this.points[this.points.length-1]!==null&&this.points.push(null),this.head=null;return}this.head={x:t,z:e,age:0,w:i};const r=[...this.points].reverse().find(a=>a);if(!(r&&Math.hypot(t-r.x,e-r.z)<this.minDist))for(this.points.push({x:t,z:e,age:0,w:i});this.points.length>this.max-1;)this.points.shift()}update(t){const e=this.points;for(const m of e)m&&(m.age+=t);for(;e.length&&e[0]&&e[0].age>this.fadeTime;)e.shift();for(;e.length&&e[0]===null;)e.shift();const n=e.slice(),i=[...e].reverse().find(m=>m);this.head&&i&&Math.hypot(this.head.x-i.x,this.head.z-i.z)>.03&&n.push(this.head);const r=this.aPos.array,a=this.aCol.array,o=this.aNorm.array,c=new I;let l=0;const h=new dt,u=.05,f=(m,_,g)=>{for(const p of[0,1])r[l*6+p*3]=m,r[l*6+p*3+1]=_,r[l*6+p*3+2]=g,a[l*6+p*3]=h.r,a[l*6+p*3+1]=h.g,a[l*6+p*3+2]=h.b,o[l*6+p*3]=0,o[l*6+p*3+1]=1,o[l*6+p*3+2]=0;l++};let d=!1;for(let m=0;m<n.length&&l<this.max;m++){const _=n[m];if(!_){d=l>0;continue}d&&l<this.max-2&&(f(r[(l-1)*6],r[(l-1)*6+1],r[(l-1)*6+2]),f(_.x,this.terrain.heightAt(_.x,_.z)+u,_.z),d=!1);const g=n[m+1]||null,p=n[m-1]||null;let x=0,v=-1;g?(x=g.x-_.x,v=g.z-_.z):p&&(x=_.x-p.x,v=_.z-p.z);const b=Math.hypot(x,v)||1,P=-v/b,A=x/b,E=this.terrain.heightAt(_.x,_.z)+u,C=_.w??this.width;r[l*6]=_.x+P*C,r[l*6+1]=E,r[l*6+2]=_.z+A*C,r[l*6+3]=_.x-P*C,r[l*6+4]=this.terrain.heightAt(_.x-P*C,_.z-A*C)+u,r[l*6+5]=_.z-A*C,this.terrain.normalAt(_.x,_.z,c),h.copy(this.trackCol).lerp(this.snowCol,Math.min(1,_.age/this.fadeTime));for(const M of[0,1])a[l*6+M*3]=h.r,a[l*6+M*3+1]=h.g,a[l*6+M*3+2]=h.b,o[l*6+M*3]=c.x,o[l*6+M*3+1]=c.y,o[l*6+M*3+2]=c.z;l++}this.geo.setDrawRange(0,Math.max(0,(l-1)*6)),this.aPos.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aNorm.needsUpdate=!0}}function Bf(s=vr.utah){const t=new br(2600,16,10),e=new Nn({side:Xe,depthWrite:!1,fog:!1,uniforms:{top:{value:new dt(s.skyTop)},bottom:{value:new dt(s.skyBottom)}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 top; uniform vec3 bottom; varying vec3 vDir;
      void main() {
        float t = clamp(vDir.y * 1.3 + 0.28, 0.0, 1.0);
        gl_FragColor = vec4(mix(bottom, top, t), 1.0);
      }`}),n=new ae(t,e);return n.frustumCulled=!1,n}const $c={shadows:!0};function zf(s,t=vr.utah){const e=new hf(t.hemiSky,t.hemiGround,t.hemiI);s.add(e);const n=new Sa(t.sunCol,t.sunI);if(n.position.set(75,85,35),s.add(n),s.add(n.target),$c.shadows){n.castShadow=!0,n.shadow.mapSize.set(1024,1024);const i=n.shadow.camera;i.left=-26,i.right=26,i.top=26,i.bottom=-26,i.near=1,i.far=320,n.shadow.bias=-4e-4,n.shadow.normalBias=.5}return{hemi:e,sun:n}}function Gf(s,t){s.position.set(t.x+75,t.y+85,t.z+35),s.target.position.copy(t)}class Hf{constructor(t,e=450,n=70){this.range=n;const i=new Float32Array(e*3);this.vel=new Float32Array(e);for(let o=0;o<e;o++)i[o*3]=(Math.random()-.5)*n*2,i[o*3+1]=(Math.random()-.5)*n,i[o*3+2]=(Math.random()-.5)*n*2,this.vel[o]=1.5+Math.random()*2.5;const r=new ve;r.setAttribute("position",new fe(i,3));const a=new gl({color:16777215,map:Of(),size:.3,transparent:!0,opacity:.85,alphaTest:.02,sizeAttenuation:!0,depthWrite:!1});this.points=new _l(r,a),this.points.frustumCulled=!1,t.add(this.points),this.center=new I}update(t,e){this.center.copy(e),this.points.position.copy(e);const n=this.points.geometry.attributes.position,i=this.range;for(let r=0;r<n.count;r++){let a=n.getY(r)-this.vel[r]*t;a<-i/2&&(a+=i),n.setY(r,a),n.setX(r,n.getX(r)+Math.sin((a+r)*.5)*t*.6)}n.needsUpdate=!0}}const uy=["PowderPete","alpine_ana","YetiLars","carve_queen","BigAirBen","SluffDog","glacier_gal","MogulMax","heli_hank","IceViper","SnowcatSam","backcountry_bea","AvyDodger","CorduroyKid","FirstChair","wax_wizard"],dy=[15231548,5488880,12154856,8248162,15777866,15760048,9347327,6478784];function fy(s){const t=[...uy],e=[...dy],n=[];for(let i=0;i<4;i++){const r=Math.floor(s()*t.length),a=Math.floor(s()*e.length);n.push({name:t.splice(r,1)[0],color:e.splice(a,1)[0]})}return n}function Vf(s){const t=ii(s^24301),e=fy(t),n=e.map(()=>ei[Math.floor(t()*ei.length)]),i=[0,1,3,4].sort(()=>t()-.5);return e.map((r,a)=>({identity:r,gear:n[a],lane:i[a]}))}const py=.2;class Wf{constructor(t,e){this.seed=t,this.onStart=e,this.scene=new dl,this.scene.fog=new La(14479359,220,1100),this.camera=new Oe(64,innerWidth/innerHeight,.1,4e3),this.terrain=new yf(t);const n=new Te;this.terrain.build(n),this.scene.add(n),this.scene.add(Bf()),this.sun=zf(this.scene).sun;const i=this.terrain.gateLanes[2];Gf(this.sun,new I(i.x,this.terrain.heightAt(i.x,i.z),i.z)),this.snow=new Hf(this.scene,350),this.gate=new _f(this.terrain),this.scene.add(this.gate.group),this._laneNames=[null,null,"You",null,null],this.gate.setRoster(this._laneNames),this.fx=new Kc(this.scene,220);const r=Vf(t);this.botIdentities=r.map(o=>o.identity),this.botGear=r.map(o=>o.gear),this.botLanes=r.map(o=>o.lane);const a=ii(t^68529);this.hero=new I(i.x,0,i.z-12),this.hero.y=this.terrain.groundAt(this.hero.x,this.hero.z),this.playerRider=null,this._dress(),this.joinQueue=this.botIdentities.map((o,c)=>({at:.25+a()*1.65,identity:o,gear:this.botGear[c],lane:this.botLanes[c],joined:!1})),this.botRiders=[],this.hud=new sy({onGearChange:o=>{le.gearId=o.id,Gi(),this._dress()},onOutfitChange:o=>{le.outfitId=o.id,Gi(),this._dress()},onBetChange:()=>Gi(),onStart:()=>this._start()}),this.t=0,window.__fp={...window.__fp,menu:this,race:null,setPose:Dn}}_dress(){this.playerRider&&this.scene.remove(this.playerRider.root);const t=Wc(le.gearId),e=jc(le.outfitId);this.playerRider=mr(t,16498468,e),this.playerRider.root.position.copy(this.hero),this._standOnSnow(this.playerRider),this.scene.add(this.playerRider.root)}_standOnSnow(t){const e=t.root.position,n=this.terrain.groundNormalAt(e.x,e.z);t.root.quaternion.setFromUnitVectors(new I(0,1,0),n),e.y+=.09}_start(){Gi(),this.onStart({seed:this.seed,bet:this.hud.bet,gear:this.hud.gear,outfit:this.hud.outfit,bots:this.botIdentities.map((t,e)=>({identity:t,gear:this.botGear[e],lane:this.botLanes[e]}))})}update(t){this.t+=t;for(const c of this.joinQueue)if(!c.joined&&this.t>=c.at){c.joined=!0;const l=mr(c.gear,c.identity.color),h=this.terrain.gateLanes[c.lane];l.root.position.set(h.x,this.terrain.groundAt(h.x,h.z),h.z),this._standOnSnow(l),this.scene.add(l.root),this.botRiders.push(l),this.hud.addRider({name:c.identity.name,color:c.identity.color,gearName:c.gear.name}),this._laneNames[c.lane]=c.identity.name,this.gate.setRoster(this._laneNames)}for(const[c,l]of this.botRiders.entries())Dn(l,{idle:!0,t:this.t+c*1.7,dt:t}),l.rig.rotation.z=Math.sin(this.t*1.3+c*2.1)*.03;this.playerRider&&Dn(this.playerRider,{idle:!0,t:this.t,dt:t});const e=this.hero,n=Math.sin(this.t*.22)*.75,i=4,r=e.x+Math.sin(n)*i,a=e.z-Math.cos(n)*i,o=Math.max(e.y+.9+Math.sin(this.t*.31)*.12,this.terrain.groundAt(r,a)+.7);this.camera.position.set(r,o,a),this.camera.lookAt(e.x,e.y+1.4,e.z),this.gate.update(t,this.t,this.fx,null,this.camera.position.z),this.fx.update(t),this.snow.update(t,this.camera.position)}resize(t,e){this.camera.aspect=t/e,this.camera.setViewOffset(t,e,0,Math.round(e*py),t,e),this.camera.updateProjectionMatrix()}destroy(){this.hud.destroy()}}const ut=1,id=8,jf=15,sd=.0095/(ut*ut),my=.55,gy=14*ut,Ks=1.15,rd=320,_y=.86,by=Math.sqrt(2*jf*_y),xy=Ll+.34,ad=.35,vy={left:"Backside 360",right:"Frontside 360",up:"Front Flip",down:"Backflip"},My={left:"Backside 180",right:"Frontside 180"},yy={"left+up":{name:"Backside Rodeo",spin:-1,flip:-1,roll:.6,pose:"grab"},"right+up":{name:"Misty Flip",spin:1,flip:-1,roll:-.6,pose:"grab"},"left+down":{name:"Backside Jackknife",spin:-1,flip:0,roll:.45,pose:"jackknife"},"right+down":{name:"Frontside Superman",spin:1,flip:0,roll:-.45,pose:"superman"}},od=250,cd=120,Sy=150,Ey=150,Ay=15*Math.PI/180,ld=new I(0,1,0),Ty=new I(0,0,-1),hd=new Qt,gn=Math.PI*2,jo=s=>s==="up"||s==="down";class wy{constructor(t,e,n,i,r=null){this.terrain=t,this.input=n,this.hud=i,this.rider=mr(e,16498468,r),this.obj=this.rider.root,this._mats=[],this.obj.traverse(a=>{a.isMesh&&a!==this.rider.shadow&&(a.material=a.material.clone(),this._mats.push(a.material))}),this._ghost=1,this.immuneT=0,this._tilt=new Qt,this._yawQ=new Qt,this._n=new I,this.isSled=e.type==="sled",this.isBoard=e.type==="board",this.pos=new I,this.yaw=0,this.travelYaw=0,this.edge=0,this.latA=0,this.slip=0,this.speed=0,this.vy=0,this.airborne=!1,this.stumbleT=0,this.frozen=!0,this.finished=!1,this.groundVy=0,this.landComp=0,this._landT=-1,this._landAmp=0,this.fx=null,this.t=0,this.knockT=0,this._wasBraking=!1,this.bump=0,this.trickSpin=0,this.trickFlip=0,this.spinDone=0,this.flipDone=0,this.combo=[],this.style=0,this.pending=0,this._pipeReturn=0,this._boostT=0,this._pendDir=null,this._special=null,this._roll=new Qt,this._knuckle=!1,this.switchRide=!1,this._ollieT=-1,this._olliePopped=!1,this._halfDone=!1,this._lookSide=1,this._onSwipe=a=>this._trick(a),n.onSwipe=this._onSwipe}placeAt(t,e){this.pos.set(t,this.terrain.groundAt(t,e),e),this._sync(0)}get progress(){return-this.pos.z}_trick(t){if(!this.airborne||this.finished)return;const e=performance.now(),n=this._pendDir;if(n&&e-n.at<cd&&jo(t)!==jo(n.dir)){this._pendDir=null,this._specialTrick(n.dir,t);return}n&&(this._pendDir=null,this._basicTrick(n.dir)),this._pendDir={dir:t,at:e}}_flushTrick(t=!1){const e=this._pendDir;e&&(t||performance.now()-e.at>=cd)&&(this._pendDir=null,this.airborne&&!this.finished&&this._basicTrick(e.dir))}_basicTrick(t){let e=vy[t];if(t==="left"||t==="right"){const n=this.switchRide&&!this._halfDone,i=n?Math.PI:gn;this.trickSpin+=t==="left"?-i:i,n&&(this._halfDone=!0,e=My[t])}else t==="up"?this.trickFlip-=gn:this.trickFlip+=gn;this._score(e,this._knuckle?Sy:100)}_specialTrick(t,e){const n=jo(t)?`${e}+${t}`:`${t}+${e}`,i=yy[n];i&&(i.spin&&(this.trickSpin+=i.spin*(this.switchRide&&!this._halfDone?Math.PI:gn)),this.switchRide&&!this._halfDone&&i.spin&&(this._halfDone=!0),i.flip&&(this.trickFlip+=i.flip*gn),this._special={kind:i.pose,roll:i.roll,t:0},this._score(i.name,this._knuckle?od*1.5:od))}_score(t,e){this.combo.push(t),this.pending+=Math.round(e*this.combo.length),this.hud&&this.hud.trickToast(this.combo.join(" + "),`${this.pending} riding on the landing${this._knuckle?" · knuckle":""}`)}update(t){const e=this.terrain,n=this.input;if(this.t+=t,this.frozen){this._sync(t),Dn(this.rider,{tuck:n.tuck?1:0,idle:!n.tuck,t:this.t});return}this.knockT>0&&(this.knockT-=t);const i=Math.max(0,Math.min(1,Math.min(this.knockT*3,(1.7-this.knockT)*4)));if(this.finished){this.speed=Math.max(0,this.speed-11*ut*t);const m=new I(Math.sin(this.yaw),0,-Math.cos(this.yaw)),_=this.pos.x+m.x*this.speed*t,g=this.pos.z+m.z*this.speed*t;this.pos.set(_,this.terrain.groundAt(_,g),g),this.airborne=!1,this._sync(t),Dn(this.rider,{brake:this.speed>1.5*ut?1:0,idle:this.speed<=1.5*ut,t:this.t,dt:t});return}const r=n.consumeJump(),a=this.stumbleT>0||this.knockT>0;this.stumbleT>0&&(this.stumbleT-=t),this.immuneT>0&&(this.immuneT-=t),this._boostT>0&&(this._boostT-=t);const o=this.progress;this._landT>=0&&(this._landT+=t,this.landComp=Af(this._landT,this._landAmp),this._landT>1.1&&(this._landT=-1));const c=a?n.steer*.25:n.steer;if(this.isSled){const m=pt(c,-1,1)*Ks;this.yaw=ye(this.yaw,m,pt(t*(this.airborne?1:2.8),0,1))}else if(this.airborne){const m=pt(c,-1,1)*Ks;this.yaw=ye(this.yaw,m,pt(t*1,0,1)),this.edge=ye(this.edge,pt(c,-1,1),pt(t*2,0,1))}else{this.edge=ye(this.edge,pt(c,-1,1),pt(t*2.4,0,1));const m=this.edge*ut*(.55+.75*pt(this.speed/(24*ut),0,1.2));this.yaw+=m*t;const _=Math.abs(c)<.12?.9:.2;this.yaw=ye(this.yaw,0,pt(t*_,0,1)),this.yaw=pt(this.yaw,-Ks,Ks)}if(!this.airborne){const m=this.input.brake&&!a;let _;this.isSled?_=(4.2-2.6*pt(this.speed/(40*ut),0,1))*.7*(m?.55:1):m?_=2:_=8.5-2.2*pt(this.speed/(40*ut),0,1),a&&(_*=.7);const g=this.travelYaw;this.travelYaw=ye(this.travelYaw,this.yaw,pt(t*_,0,1));const p=t>0?(this.travelYaw-g)/t:0;this.latA=ye(this.latA,this.speed*p,pt(t*5,0,1))}this.slip=this.yaw-this.travelYaw;const l=new I(Math.sin(this.travelYaw),0,-Math.cos(this.travelYaw));if(r&&!this.airborne&&!a&&!(this._grindT>0)&&(this._ollieT=0,this._olliePopped=!1,this.input.rumble("pop")),this._ollieT>=0&&(this._ollieT+=t,!this._olliePopped&&this._ollieT>=Ll&&(this._olliePopped=!0,!this.airborne&&!a&&(this.airborne=!0,this.vy=by,this.speed=Math.max(0,this.speed-.35*ut),this.fx&&this.fx.burst(this.pos,l,{count:26,speed:3,up:3.2,spread:1.3,size:.22}))),(this._ollieT>xy||a||!this._olliePopped&&this.airborne)&&(this._ollieT=-1)),this.airborne){this._prevPipeQ=null,this._flushTrick(),this.vy-=jf*(this._knuckle?.55:1)*t,this.speed=Math.max(0,this.speed-sd*(this._knuckle?.2:.4)*this.speed*this.speed*t),this._special&&(this._special.t+=t);let m=this.pos.x+l.x*this.speed*t,_=this.pos.z+l.z*this.speed*t;({nx:m,nz:_}=this._tubeClamp(m,_,l));const g=this.pos.y+this.vy*t;if(!(this._grindT>0)){const A=e.grindAt(m,-_);if(A&&g<A.topY+.15&&g>A.topY-1.05){const E=Math.sign(A.lat||1)*1.15;m=A.gx+A.ax*A.along+A.az*E,_=-(A.gs0+A.az*A.along-A.ax*E),this.speed*=.4}}const p=e.groundAt(m,_),x=6.2,v=5.4,b=this.spinDone,P=this.flipDone;if(this.spinDone=ud(this.spinDone,this.trickSpin,x*t),this.flipDone=ud(this.flipDone,this.trickFlip,v*t),t>0&&(this.twist=ye(this.twist??0,pt((this.spinDone-b)/t/7,-1,1),pt(t*9,0,1)),this.curl=ye(this.curl??0,pt(Math.abs(this.flipDone-P)/t/6,0,1),pt(t*9,0,1))),g<=p){this._flushTrick(!0),this.pos.set(m,p,_),this.airborne=!1;const A=Math.abs(this.trickSpin-this.spinDone),E=Math.abs(this.trickFlip-this.flipDone),C=this.switchRide?Math.PI:0,M=((C+this.spinDone)%gn+gn)%gn,y=E<=.9&&A>.9&&Math.abs(M-Math.PI)<=Ay,S=!y&&(A>.9||E>.9),w=Math.min(1,-this.vy/14);if(this._landT=0,this._landAmp=.45+w*.55,w>.35&&this.input.rumble("land"),this.fx&&this.fx.burst(this.pos,l,{count:32+Math.round(w*80),speed:3+w*6,up:2.5+w*3,spread:1.4,size:.28}),S)this.stumble(this.pending>0?`crashed the landing — lost ${this.pending}`:"crashed the landing"),this.pending=0;else if(this.combo.length){this.speed+=1.5*ut;const L=this.switchRide;if(y){const k=this.combo.length-1;this.combo[k]=this.combo[k].replace("360","180"),this.switchRide=!L,this._lookSide=this.spinDone<0?-1:1}else this.switchRide=Math.abs(((C+this.trickSpin)%gn+gn)%gn-Math.PI)<.01;this.switchRide&&!L&&(this.pending+=Ey,this.combo.push("Switch landing")),this.style+=this.pending,this.hud&&this.hud.trickToast(`STOMPED IT  +${this.pending}`,this.combo.join(" + ")),this.pending=0}this.pending=0,this.trickSpin=this.spinDone=0,this.trickFlip=this.flipDone=0,this.combo=[],this._special=null,this._knuckle=!1,this._halfDone=!1,this.vy=0,this._pipeReturn&&(this.yaw=this.travelYaw=this._pipeReturn*1.1,this._pipeReturn=0)}else this.pos.set(m,g,_)}else{const _=e.groundAt(this.pos.x,this.pos.z),g=e.groundAt(this.pos.x+l.x*1.6,this.pos.z+l.z*1.6),p=(_-g)/1.6;let x=id*p;const v=n.tuck&&!a,b=n.brake&&!a,P=b&&e.nearGrindEntry(this.pos.x,-this.pos.z),A=sd*(v?my:1)*(b?P?1.4:4:1)*(this._boostT>0?.35:1);if(x-=A*this.speed*this.speed,b&&(x-=gy*(P?.18:1)),a&&(x-=6*ut),this.knockT>0&&(x-=10*ut),v&&this.speed<5&&!b&&(x+=3.4+Math.max(0,-p)*id*.95),b&&!this._wasBraking&&this.fx&&this.speed>8*ut){const y=Math.sign(n.steer)||1;this.fx.burst(this.pos,{x:y*-l.z,z:y*l.x},{count:130,speed:5,up:3,spread:1.1,size:.24})}this._wasBraking=b,x-=Math.abs(this.slip)*this.speed*.055,this.isSled||(x-=Math.abs(this.edge)*this.speed*(this.isBoard?.058:.046)),this._grindT>0&&(x=-.5),this.speed=Math.max(0,this.speed+x*t);let E=this.pos.x+l.x*this.speed*t,C=this.pos.z+l.z*this.speed*t;for(const y of e.ledgeWallsAt(-C)){const S=(this.pos.x-y.x)*y.side,w=(E-y.x)*y.side;S<.05&&w>-.35&&(E=y.x-y.side*.4,this.speed*=Math.abs(l.z)*.85)}let M=!1;if(n.brake&&!a&&this.speed>5*ut){const y=e.grindAt(E,-C);y&&(this._grindT>0||this.pos.y>y.topY-1.4)&&(M=!0,this._grindT=(this._grindT||0)+t,this.travelYaw=y.yaw,this.pos.set(y.px,y.topY,y.pz),this.vy=0,this.groundVy=0,this.style+=45*t)}if(!M&&this._grindT>0){const y=this._grindT;this._grindT=0,this.airborne=!0,this.vy=2.4,this.pos.set(E,this.pos.y+this.vy*t,C),this.hud&&y>.35&&(this.hud.trickToast("LOG GRIND",`${y.toFixed(1)}s on the rail`),this.style+=60+Math.round(y*45)),M=!0}if(!M){({nx:E,nz:C}=this._tubeClamp(E,C,l));const y=e.groundAt(E,C),S=this.groundVy,w=t>0?(y-this.pos.y)/t:0;this.groundVy=ye(this.groundVy,pt(w,-30*ut,30*ut),pt(t*10,0,1));const L=e.pipeAt(E,-C);let k=!1;if(L&&Math.abs(L.q)>=L.lipQ&&this._prevPipeQ!=null&&Math.abs(this._prevPipeQ)<L.lipQ&&this.groundVy>3*ut&&this.speed>7*ut){k=!0,this.airborne=!0,this.vy=pt(this.groundVy*.9,5,13),performance.now()-n.lastTuckRelease<rd&&(this.vy+=4.2,this.hud&&this.hud.trickToast("POP!","off the lip"));const U=0,H=l.z*this.speed;this._pipeReturn=-Math.sign(L.q),this.speed=Math.hypot(U,H),this.travelYaw=Math.atan2(U,-H),this.pos.set(E,this.pos.y+this.vy*t,C)}if(this._prevPipeQ=L?L.q:null,k||(y<this.pos.y-Math.max(.55,.9*this.speed*t)&&this.speed>6*ut?(this.airborne=!0,this.vy=pt(S,0,e.launchCapAt(-C)),b&&this.speed>8*ut?(this._knuckle=!0,this.vy=Math.max(.8,this.vy*.35),this.speed*=1.12,this.hud&&this.hud.trickToast("KNUCKLE HUCK","drifted the lip")):performance.now()-n.lastTuckRelease<rd&&(this.vy+=4.2,this.hud&&this.hud.trickToast("POP!","perfect release")),this.pos.set(E,this.pos.y+this.vy*t,C)):(this.pos.set(E,y,C),this.vy=0)),this.airborne||this._collide(),!this.airborne&&!a){const U=e.boostGateAt(this.pos.x,o,this.progress);U&&(this.speed=Math.min(this.speed+7*ut,46*ut),this._boostT=1.6,this.input.rumble("boost"),e.flashGate(U),this.hud&&this.hud.trickToast("BOOST!","gate threaded"),this.fx&&this.fx.burst(this.pos,l,{count:60,speed:5,up:2,spread:1.2,size:.24}))}}}if(this.fx&&!this.airborne&&!(this._grindT>0)&&this.speed>7*ut){const m=Math.abs(this.slip)*2.2+Math.abs(this.latA)/(11*ut*ut)+Math.abs(this.yaw)/Ks*.25,_=n.brake&&!a?1:0,p=(.15+m*1.6+_*3+(a?2:0))*this.speed*(.9/ut);this._sprayAcc=(this._sprayAcc||0)+p*t*60;const x=Math.sign(this.yaw)||(Math.random()<.5?-1:1);for(;this._sprayAcc>=1;){this._sprayAcc-=1;const v=.6+Math.random()*.5;this.fx.spawn(this.pos.x-l.x*v+x*-l.z*.35,this.pos.y+.16,this.pos.z-l.z*v+x*l.x*.35,-l.x*2+x*-l.z*(1.5+m*4+_*5)+(Math.random()-.5)*2,1.2+m*2+_*2.5+Math.random()*1.5,-l.z*2+x*l.x*(1.5+m*4+_*5)+(Math.random()-.5)*2,.15+m*.1+_*.15,.5+Math.random()*.4)}}const h=this.rider.mittDrag??0;if(this.fx&&!this.airborne&&h>.4&&this.rider.mittWorld&&this.speed>8*ut){this._mittAcc=(this._mittAcc||0)+h*this.speed*(.26/ut)*t*60;const m=this.rider.mittWorld;for(;this._mittAcc>=1;)this._mittAcc-=1,this.fx.spawn(m.x+(Math.random()-.5)*.12,m.y-.05,m.z+(Math.random()-.5)*.12,-l.x*1.5+(Math.random()-.5)*.8,.6+Math.random()*.7,-l.z*1.5+(Math.random()-.5)*.8,.1+Math.random()*.05,.3+Math.random()*.25)}this._sync(t);const u=this.airborne?0:pt(Math.abs(this.groundVy)*.045,0,.4);this.bump=ye(this.bump,u,pt(t*5,0,1)),this.airborne||(this.twist=ye(this.twist??0,0,pt(t*10,0,1)),this.curl=ye(this.curl??0,0,pt(t*10,0,1)));const f=t>0?(this.speed-(this._prevSpeed??this.speed))/t:0;this._prevSpeed=this.speed,this.longA=ye(this.longA??0,pt(f,-18,12),pt(t*7,0,1));const d=this._special?Math.sin(Math.PI*pt(this._special.t/.9,0,1)):0;Dn(this.rider,{tuck:n.tuck&&!a?1:0,brake:n.brake&&!a?1:0,steer:pt(this.latA/(11*ut*ut),-1,1)*(this.switchRide?-1:1),switchRide:this.switchRide,lookSide:this._lookSide,special:this._special?{kind:this._special.kind,amt:d}:null,drift:this._knuckle&&this.airborne?1:0,shift:pt((n.tuck?.45:0)-Math.abs(this.slip)*1.3-(n.brake?.5:0),-1,.5),stumble:this.stumbleT>0?1:0,knocked:i,airborne:this.airborne,crouch:pt(this.landComp+this.bump,-.2,1),ollie:this._ollieT>=0?TM(this._ollieT):0,speedNorm:pt(this.speed/(26*ut),0,1),longG:pt(this.longA/(11*ut),-1,1),jolt:this.bump*1.3,twist:this.twist??0,curl:this.curl??0,t:this.t,dt:t})}_tubeClamp(t,e,n){for(const r of this.terrain.hollowTubes){const a=-e-r.s0,o=t-r.x,c=o*r.ax-a*r.az;if(Math.abs(c)>r.halfL)continue;const l=o*r.az+a*r.ax,h=-this.pos.z-r.s0,u=this.pos.x-r.x,f=u*r.ax-h*r.az,d=u*r.az+h*r.ax,{rIn:m,rOut:_}=xf(r,c),g=r.axY0+c*r.axSlope;let p=1/0,x=0;for(const C of[.12,1.5]){const M=this.pos.y+C-g;Math.abs(M)>=_||(x=Math.max(x,Math.sqrt(_*_-M*M)),p=Math.min(p,Math.abs(M)<m?Math.sqrt(m*m-M*M):0))}if(x===0)continue;p===1/0&&(p=0);const v=Math.abs(l);if(v+.55<=p||v-.55>=x)continue;if(Math.abs(f)>r.halfL){const C=Math.sign(f)*(r.halfL+.35);t=r.x+r.ax*C+r.az*l,e=-(r.s0-r.az*C+r.ax*l),this.speed*=.25,!this.airborne&&this.stumbleT<=0&&this.immuneT<=0&&this.stumble("slammed a log");continue}const b=Math.max(0,p-.55),P=x+.55,A=Math.sign(l||d||1)*(v-b<=P-v?b:P);t=r.x+r.ax*c+r.az*A,e=-(r.s0-r.az*c+r.ax*A);const E=n.x*r.ax+n.z*r.az;this.travelYaw=E>=0?Math.atan2(r.ax,-r.az):Math.atan2(-r.ax,r.az),this.speed*=Math.min(1,Math.abs(E))*.9}return{nx:t,nz:e}}knockDown(t){if(!(this.knockT>0)&&(this.knockT=1.7,this.input.rumble("knocked"),this.speed*=.25,this.switchRide=!1,this.hud&&this.hud.stumbleFlash(`taken out by ${t}!`),this.fx)){const e=new I(Math.sin(this.yaw),0,-Math.cos(this.yaw));this.fx.burst(this.pos,e,{count:130,speed:6,up:4.5,spread:2.6,size:.28})}}_collide(){if(this.stumbleT>0||this.immuneT>0)return;const t=this.progress;for(const e of this.terrain.obstaclesNear(t-6,t+6)){const n=this.pos.x-e.x,i=this.pos.z-e.z;if(e.kind==="rock"){const a=e.r+ad;if(n*n+i*i>a*a)continue;const o=Mf(e,n,i);if(o.depth>-ad){this.stumble("hit a boulder"),this.pos.x+=o.nx*1.2,this.pos.z+=o.nz*1.2;break}continue}const r=e.r+.7;if(n*n+i*i<r*r){this.stumble(e.kind==="tree"?"clipped a tree":"slammed a log");const a=Math.max(.1,Math.hypot(n,i));this.pos.x+=n/a*1.2,this.pos.z+=i/a*1.2;break}}}stumble(t){if(this.stumbleT=1.3,this.input.rumble("stumble"),this.immuneT=2.5,this.speed*=.35,this.switchRide=!1,this.hud&&this.hud.stumbleFlash(t),this.fx){const e=new I(Math.sin(this.yaw),0,-Math.cos(this.yaw));this.fx.burst(this.pos,e,{count:100,speed:5,up:4,spread:2.2,size:.28})}}_sync(t){const e=this.terrain;this.obj.position.copy(this.pos),this.airborne||(this.obj.position.y+=.09);const n=pt(t*8,0,1),i=this.switchRide?Math.PI:0;if(this.airborne){this._tilt.slerp(hd,pt(t*2,0,1)),this.rider.rig.rotation.y=i+this.spinDone,this.rider.rig.rotation.x=this.flipDone;const c=this._special?this._special.roll*Math.sin(Math.PI*pt(this._special.t/.9,0,1)):0;this._roll.setFromAxisAngle(Ty,c)}else{const c=e.groundNormalAt(this.pos.x,this.pos.z,this._n);this._tilt.slerp(new Qt().setFromUnitVectors(ld,c),n),this.rider.rig.rotation.x=ye(this.rider.rig.rotation.x%(Math.PI*2),0,n),this.rider.rig.rotation.y=i,this._roll.slerp(hd,n)}this._yawQ.setFromAxisAngle(ld,-this.yaw),this.obj.quaternion.copy(this._tilt).multiply(this._yawQ).multiply(this._roll);const r=this.immuneT>0?.45+.2*Math.sin(this.t*22):1;if(r!==this._ghost){this._ghost=r;for(const c of this._mats)c.transparent=r<1,c.opacity=r,c.depthWrite=r>=1}const a=e.groundAt(this.pos.x,this.pos.z);this.rider.shadow.position.y=a-this.pos.y+.06;const o=pt(this.pos.y-a,0,10);this.rider.shadow.scale.setScalar(pt(1-o*.07,.3,1))}}function ud(s,t,e){return s<t?Math.min(t,s+e):Math.max(t,s-e)}const dd=27*ut,fd=46*ut,pd=new I(0,1,0),Ry=new Qt,Cy=new I,md=new Qt,Py=22*ut,Ly=2.6,gd=[55,175],Iy=16;function _d(s,t){return 60*(1-te(s-320,s-150,t))}class Dy{constructor(t){Object.assign(this,t),this.rider=mr(this.gear,this.identity.color),this.obj=this.rider.root,this._tilt=new Qt,this.d=4,this.speed=0,this.y=0,this.vFall=0,this._landT=-1,this._landAmp=0,this.frozen=!0,this.finished=!1,this.finishTime=null,this.style=0,this.stumbleT=0,this.autopilot=!1,this.personality=nn(this.seed*.13,991)*18,this.weavePhase=this.seed*2.39,this.overall=t.overall??t.rank,this.vNat=dd+this.personality*.3*ut,this.seedU=(nn(this.seed*.71,443)+1)/2;const e=this.terrain.length,n=this.script==="lateCharge"?-28:this.script==="earlyLead"?28:0;this.waypoints=[.3,.55,.78].map((i,r)=>{let a=48*nn(this.seed*.37+r*3.1,523)+n*(r<2?1:.4);return a=this.rank<this.playerRank?pt(a,-70,75):pt(a,-75,_d(e,i*e)*.75),{s:i*e,off:a}}),this.plan=null,this._planCd=0,this._washCd=0,this._surplusT=0,this._holdT=0,this._t=0,this.knockT=0,this.aggro=0,this.aggroCooldown=8,this._aggroBlend=0,this._pushX=0,this.placeAt(this.lane.x,this.lane.z)}placeAt(t,e){this.d=-e,this.y=this.terrain.groundAt(t,e),this.obj.position.set(t,this.y,e)}get ahead(){return this.rank<this.playerRank}lineAt(t){const e=Math.sin(t*.03+this.weavePhase)*7+Math.sin(t*.009+this.weavePhase*2)*6,n=this.personality*.35;return this.terrain.centerAt(t)+pt(e+n,-55*.8,ke.halfWidth*.8)}pathAt(t){const e=this.plan;if(!e)return this.lineAt(t);const n=e.x-this.lineAt(e.s),i=t<=e.s?te(e.s0,e.s-6,t):1-te(e.s,e.s+70,t);return this.lineAt(t)+n*i}_planFall(t){const e=this.terrain.length;if(this.plan||this._planCd>0||this.d<250||this.d>e-260)return!1;if(t.time-t._lastPlanT<2.5)return"wait";const n=this.d;let i=null,r=1/0;for(const a of this.terrain.obstaclesNear(n+gd[0],n+gd[1])){const o=-a.z;if(Math.abs(a.x-this.terrain.centerAt(o))>ke.halfWidth*.85||t._plans.some(h=>Math.abs(h-o)<30))continue;const c=Math.abs(a.x-this.lineAt(o));if(c>Iy)continue;const l=c+.06*(o-n);l<r&&(r=l,i=a)}return i?(this.plan={s0:n,s:-i.z,x:i.x,hit:!1,kind:i.kind},this._planCd=16+this.seedU*10,t._plans.push(this.plan.s),t._lastPlanT=t.time,!0):!1}_fall(t,e){this.stumbleT=e?1.5:1.2,this.speed*=e?.35:.5,t.fx&&t.fx.burst(this.obj.position,{x:0,z:-1},{count:e?80:40,speed:5,up:4,spread:2.2,size:.3})}allowance(t,e){const n=_d(t,e);return n*(.55+.45*this.seedU)+8*nn(this._t*.07+this.seed*2.3,811)*(n/60)}knockDown(){this.knockT>0||(this.knockT=1.6,this.aggro=0)}update(t,e){if(this.frozen)return;this._t+=t,this.stumbleT>0&&(this.stumbleT-=t),this.knockT>0&&(this.knockT-=t);const n=Math.max(0,Math.min(1,Math.min(this.knockT*3,(1.6-this.knockT)*4))),i=this.terrain.length,r=e.player.progress,a=e.player.finished;!this.finished&&this.d>=i&&(this.finished=!0,this.finishTime=e.time,e.onBotFinish(this));let o;if(this._planCd-=t,this._washCd-=t,this.finished)o=Math.max(0,this.speed-13*ut*t);else if(this.autopilot||a||!this.ahead&&this.d>i-45)o=Math.min(this.speed+6*ut*t,this.vNat);else{const P=Math.max(1,e.time-(e.goTime??e.time)),A=pt(r/P,4*ut,44*ut);let E=pt(.55*A+.45*e.player.speed,4*ut,44*ut);r<150&&(E=Math.max(E,dd*.8));const C=this.waypoints.find(W=>W.s>r+60);let M;if(C){const W=(C.s-r)/E;M=(C.s+C.off-this.d)/Math.max(.4,W)}else{const W=(i-r)/E,B=2.2*nn(this._t*.05+this.seed*1.7,619)*(1-te(i-420,i-160,r)),et=(this.ahead?-1:1)*this.finalGap/Py;M=(i-this.d)/Math.max(.4,W+et+B)}M=Math.max(0,M);let y=1;this.script==="lateCharge"?y=.86+.14*te(.45*i,.75*i,r):this.script==="earlyLead"&&(y=1.12-.12*te(.4*i,.7*i,r)),y*=1+.05*nn(this._t*.2+this.seed*3.1,313);const S=this.vNat*y;let w=this.ahead?Math.max(fd,e.player.speed+8*ut):fd;if(this.d<220&&(w=Math.min(w,e.player.speed+9*ut)),M>S*1.06?o=Math.min(M*1.04+1.5*ut,w):M<S*.94?o=Math.max(M*.97,S*.5):o=S,this.ahead){const W=this.d-r,B=te(i-450,i-80,r),nt=ye(-70,2.5+(this.playerRank-this.rank-1)*3+6,B)-W;B>0&&nt>0&&(w=Math.max(w,e.player.speed+16*ut),o=Math.max(o,e.player.speed+pt(nt*.8,2*ut,16*ut)))}else{const W=r-this.finalGap+this.allowance(i,r)-this.d;W<12&&(o=Math.min(o,Math.max(0,e.player.speed+W*1.2-3*ut)))}o=Math.min(o,w);const L=C?C.s+C.off:i,k=Math.max(0,L-this.d)/Math.max(1,M)-Math.max(0,L-this.d)/S,U=Ly+this.seedU*1.8;this._surplusT=k>U?this._surplusT+t:0,this._surplusT>2.5+this.seedU*2&&!this.plan&&this.stumbleT<=0&&P>8&&this._planFall(e)===!1&&k>U+2.5&&this._washCd<=0&&this.d>250&&this.d<i-200&&e.time-e._lastPlanT>=2.5&&(this._fall(e,!1),this._washCd=12+this.seedU*8,this._surplusT=0,e._lastPlanT=e.time),this.plan&&!this.plan.hit&&(o=Math.max(o,S*.95)),this.stumbleT<=0&&nn(this._t*.11+this.seed*3.7,577)>.9&&(this.stumbleT=.9,this.speed*=.85),this.stumbleT>0&&(o=Math.min(o,this.speed)),this.ahead&&e.playerStallTime>5&&(this.autopilot=!0),this.aggroCooldown-=t;const H=r-this.d;this.aggro<=0&&this.aggroCooldown<=0&&this.ahead&&H>3&&H<24&&e.playerKnocks<2&&e.player.knockT<=0&&nn(this._t*.23+this.seed*5.3,727)>.45&&(this.aggro=6)}this.aggro>0&&(this.aggro-=t),this.knockT>0&&(o=Math.min(o,3*ut));const c=this.speed;if(this.speed=ye(this.speed,o,pt(t*2.5,0,1)),this._longA=ye(this._longA??0,t>0?pt((this.speed-c)/t,-18*ut,12*ut):0,pt(t*7,0,1)),this.d+=this.speed*t,this.plan&&(!this.plan.hit&&this.d>=this.plan.s-1.2&&(this.plan.hit=!0,this.finished||this._fall(e,!0)),this.d>this.plan.s+80&&(this.plan=null)),!this.ahead&&!a&&!this.finished){const P=this.d;this.d=Math.min(this.d,Math.max(r-this.finalGap+this.allowance(i,r),2),i-55);const A=P-this.d>.15&&this.d<i-70;this._holdT=A?this._holdT+t:0;const E=e.player.speed<3*ut?1.2:3.5+this.seedU*3;this._holdT>E&&this._washCd<=0&&this.stumbleT<=0&&(this._fall(e,!1),this._washCd=10+this.seedU*6,this._holdT=0)}this.ahead&&!a&&!this.finished&&r>i-60&&(this.d=Math.max(this.d,r+2.5+(this.playerRank-this.rank-1)*3)),!this.finished&&this.d>=i&&(this.finished=!0,this.finishTime=e.time,e.onBotFinish(this));const l=this.aggro>0&&!this.finished?1:0;this._aggroBlend+=(l-this._aggroBlend)*pt(t*1.6,0,1),this._pushX*=Math.max(0,1-t*2.2);let h=this.pathAt(this.d)+this._pushX;this._aggroBlend>.01&&(h=ye(h,e.player.pos.x,this._aggroBlend*.9)),h=ye(this.lane.x,h,te(6,85,this.d));const u=-this.d,f=this.terrain.groundAt(h,u),d=this.vFall;f<=this.y?(this.vFall+=16*t,this.y=Math.max(f,this.y-this.vFall*t)):(this.y=f,this.vFall=0);const m=this.y>f+.2;this._wasAirborne&&!m&&(e.fx&&e.fx.burst(this.obj.position,{x:0,z:-1},{count:14,speed:4,up:3,spread:1.6,size:1.2}),this._landT=0,this._landAmp=.4+Math.min(1,d/12)*.5),this._wasAirborne=m;let _=0;this._landT>=0&&(this._landT+=t,_=Af(this._landT,this._landAmp),this._landT>1.1&&(this._landT=-1)),this.obj.position.set(h,this.y,u),m||(this.obj.position.y+=.09);const g=Math.atan2(this.pathAt(this.d+7)-this.pathAt(this.d),7);this.visYaw=g;const p=(this.pathAt(this.d+5)-2*this.pathAt(this.d)+this.pathAt(this.d-5))/25,x=pt(this.speed*this.speed*p*.09/(ut*ut),-1,1);if(m)this._tilt.slerp(Ry,pt(t*2,0,1));else{const P=this.terrain.groundNormalAt(h,u,Cy);this._tilt.slerp(md.setFromUnitVectors(pd,P),pt(t*8,0,1))}if(this.obj.quaternion.copy(this._tilt).multiply(md.setFromAxisAngle(pd,-g)),this.rider.rig.rotation.x=0,this.finished?Dn(this.rider,{brake:this.speed>2*ut?1:0,idle:this.speed<=2*ut,t:this._t+this.weavePhase,dt:t}):Dn(this.rider,{steer:x,tuck:this.speed>21*ut&&this.knockT<=0?1:0,stumble:this.stumbleT>0?1:0,knocked:n,airborne:m,crouch:_,speedNorm:pt(this.speed/(26*ut),0,1),longG:pt((this._longA??0)/(11*ut),-1,1),t:this._t+this.weavePhase,dt:t}),e.fx&&!m&&this.speed>10*ut){const P=Math.abs(x);this._sprayAcc=(this._sprayAcc||0)+(.25+P*1.1+(this.stumbleT>0?2:0))*this.speed*(.32/ut)*t*60;const A=Math.sign(x)||1;for(;this._sprayAcc>=1;)this._sprayAcc-=1,e.fx.spawn(h+A*.4,this.y+.05,u+.7,A*(1+P*3.5)+(Math.random()-.5)*2,1+P*2+Math.random()*1.2,2+(Math.random()-.5)*2,.12+P*.09,.45+Math.random()*.35)}const v=this.rider.mittDrag??0;if(e.fx&&!m&&v>.4&&this.rider.mittWorld&&this.speed>8*ut){this._mittAcc=(this._mittAcc||0)+v*this.speed*(.15/ut)*t*60;const P=this.rider.mittWorld;for(;this._mittAcc>=1;)this._mittAcc-=1,e.fx.spawn(P.x+(Math.random()-.5)*.12,P.y-.05,P.z+(Math.random()-.5)*.12,(Math.random()-.5)*.8,.6+Math.random()*.7,1.2+(Math.random()-.5)*.8,.1+Math.random()*.05,.3+Math.random()*.25)}this.rider.shadow.position.y=f-this.y+.06;const b=pt(this.y-f,0,10);this.rider.shadow.scale.setScalar(pt(1-b*.07,.3,1))}}const tr=[{id:"vermont",theme:"vermont",nation:"🇺🇸",flag:"🍁",name:"Maple Ridge Classic",place:"Stowe Valley, Vermont",tag:"Hometown corduroy under the hardwoods"},{id:"quebec",theme:"quebec",nation:"🇨🇦",flag:"⚜️",name:"Coupe Cap Boréal",place:"Laurentides, Québec",tag:"Boreal spruce and boilerplate ice"},{id:"colorado",theme:"colorado",nation:"🇺🇸",flag:"🏔️",name:"Ironpeak Open",place:"Roaring Fork, Colorado",tag:"High-altitude bluebird racing"},{id:"utah",theme:"utah",nation:"🇺🇸",flag:"🎿",name:"Powder Crown Invitational",place:"Little Cloud Canyon, Utah",tag:"The greatest snow on earth, allegedly"},{id:"bc",theme:"bc",nation:"🇨🇦",flag:"🌲",name:"Ravenspire Backcountry Cup",place:"Coast Range, British Columbia",tag:"Cedar giants and coastal mist"},{id:"chile",major:!0,theme:"chile",nation:"🇨🇱",flag:"🌋",name:"Volcán Blanco Grand Prix",place:"Andes Centrales, Chile",tag:"Treeless, ruthless, above the clouds"},{id:"nz",major:!0,theme:"nz",nation:"🇳🇿",flag:"🥝",name:"Black Range Masters",place:"Southern Alps, New Zealand",tag:"Tussock, schist and southern speed"},{id:"swiss",major:!0,theme:"swiss",nation:"🇨🇭",flag:"🇨🇭",name:"Silberhorn Super‑G",place:"Wallis, Switzerland",tag:"Glacier ice and world-tour prestige"},{id:"japan",major:!0,theme:"japan",nation:"🇯🇵",flag:"🏮",name:"Yukiakari Night Session",place:"Hokkaidō, Japan",tag:"Midnight powder under the lanterns — the big one"}],mi=new I,oa=new I;let er=null;async function Ny(){if(!er)try{const s=new wl;s.setMeshoptDecoder(Rl),er=(await s.loadAsync(Cl("animals"))).scene,er.traverse(e=>{e.isMesh&&(e.material=new Ee({map:e.material.map}),e.castShadow=!0)})}catch{er=null}}const ky={vermont:{label:"a deer",herd:[3,5],speed:10.5,across:5.5,r:.85,gallop:7.5,bob:.3},quebec:{label:"a moose",herd:[1,1],speed:8.5,across:3.5,r:1.4,gallop:5.5,bob:.34},colorado:{label:"an elk",herd:[4,6],speed:10,across:4.5,r:1.1,gallop:6.5,bob:.32},utah:{label:"a bighorn",herd:[2,4],speed:9.5,across:4.5,r:.9,gallop:7,bob:.28},bc:{label:"a mountain goat",herd:[1,2],speed:8.5,across:4,r:.9,gallop:6.5,bob:.28},chile:{label:"a guanaco",herd:[3,6],speed:11,across:5,r:.95,gallop:7,bob:.3},nz:{label:"a sheep",herd:[5,8],speed:7.5,across:3.5,r:.8,gallop:6,bob:.22},swiss:{label:"an ibex",herd:[1,2],speed:9,across:4.5,r:.9,gallop:6.8,bob:.28},japan:{label:"a fox",herd:[2,3],speed:11,across:5,r:.55,gallop:8.5,bob:.2,evGap:.55}};class cr{constructor(t,e,n,i){if(this.scene=t,this.terrain=e,this.spec=ky[n]??null,this.src=this.spec&&er?.getObjectByName(`animal_${n}`)||null,this.events=[],this.active=[],this.trails=[],!this.src)return;const r=ii((i^41233)>>>0);let a=360+r()*300;for(;a<this.terrain.length-380;)this.events.push({s:a,side:r()<.5?-1:1,n:Math.round(this.spec.herd[0]+r()*(this.spec.herd[1]-this.spec.herd[0])),seed:(i^Math.floor(a))>>>0,fired:!1}),a+=(430+r()*380)*(this.spec.evGap??1)}_spawn(t){const e=ii(t.seed);for(let n=0;n<t.n;n++){const i=t.s+e()*14,r=this.terrain.centerAt(i)+t.side*ke.halfWidth*(.72+e()*.16)+(e()-.5)*5,a=new Te,o=this.src.clone(),c=[];o.traverse(d=>{d.isMesh&&(d.material=d.material.clone(),c.push(d.material))}),a.add(o),cr._shadowGeo||(cr._shadowGeo=new Na(1,14));const l=new Ue({color:660512,transparent:!0,opacity:.26,depthWrite:!1}),h=new ae(cr._shadowGeo,l);h.rotation.x=-Math.PI/2,h.position.y=.07,h.scale.setScalar(this.spec.r*1.5),a.add(h),this.scene.add(a);const u=this.spec.r*.18+.05,f=[-1,1].map(d=>{const m=new Ff(this.scene,this.terrain,u);return m.minDist=.5,m.trackCol.multiplyScalar(.8),{off:d*this.spec.r*.35,w:u,trail:m}});this.trails.push(...f.map(d=>d.trail)),this.active.push({obj:a,body:o,shadow:h,shMat:l,mats:c,tracks:f,x:r,s:i,y:this.terrain.heightAt(r,-i)+.06,vy:0,air:!1,fade:1,fading:!1,vs:this.spec.speed*(.85+e()*.3),vx:-t.side*this.spec.across*(.75+e()*.5),t:e()*6.3,gallop:this.spec.gallop*(.9+e()*.2)})}}update(t,e,n){if(this.src){for(const i of this.events)!i.fired&&e>i.s-95&&(i.fired=!0,this._spawn(i));for(const i of this.active){i.t+=t,i.s+=i.vs*t,i.x+=i.vx*t;const r=-i.s,a=Math.hypot(i.vx,i.vs)||1,o=i.vx/a,c=-i.vs/a,l=this.spec.r*1.1,h=this.terrain.heightAt(i.x,r),u=this.terrain.heightAt(i.x+o*l,r+c*l),f=this.terrain.heightAt(i.x-o*l,r-c*l),d=Math.max(h,(u+f)/2)+.06;i.air||(d<i.y-.75?(i.air=!0,i.vy=2):i.y=d),i.air&&(i.vy-=13*t,i.y+=i.vy*t,i.y<=d&&(i.y=d,i.air=!1,i.vy=0));const m=Math.abs(Math.sin(i.t*i.gallop));i.obj.position.set(i.x,i.y,r),i.air?mi.set(0,1,0):this.terrain.normalAt(i.x,r,mi),i.obj.up.copy(mi);const _=o*mi.x+c*mi.z;oa.set(o-mi.x*_,-mi.y*_,c-mi.z*_),i.obj.lookAt(i.x+oa.x,i.y+oa.y,r+oa.z),i.body.position.y=i.air?0:m*this.spec.bob,i.body.rotation.x=i.air?.12:Math.sin(i.t*i.gallop*2)*.1;const g=i.y-(h+.06);i.shadow.position.y=-g+.07,i.shadow.scale.setScalar(this.spec.r*1.5*Math.max(.35,1-g*.12));const p=!i.air&&m<.45,x=Math.min(1,m/.45),v=p?Math.max(.04,i.tracks[0].w*Math.sqrt(1-x*x)):void 0;for(const b of i.tracks)b.trail.push(i.x-c*b.off-o*l*.7,r+o*b.off-c*l*.7,p,v);if(n&&!i.fading&&!n.finished&&n.knockT<=0&&n.stumbleT<=0&&!n.airborne){const b=n.pos.x-i.x,P=n.pos.z-r,A=this.spec.r+.8;b*b+P*P<A*A&&n.knockDown(this.spec.label)}if(!i.fading&&(i.s<e-80||i.s>this.terrain.length-40||Math.abs(i.x-this.terrain.centerAt(i.s))>ke.halfWidth*1.5)){i.fading=!0;for(const b of i.mats)b.transparent=!0,b.depthWrite=!1}if(i.fading){i.fade-=t/1.1;for(const b of i.mats)b.opacity=Math.max(0,i.fade);if(i.shMat.opacity=.26*Math.max(0,i.fade),i.fade<=0){i.dead=!0,this.scene.remove(i.obj);for(const b of i.mats)b.dispose();i.shMat.dispose()}}}this.active=this.active.filter(i=>!i.dead);for(const i of this.trails)i.update(t)}}}const bd=150;function Uy(s,t,e){const n=[...s.botPositions];if(e.scored!=="both")return{player:s.playerPos,bots:n};const i=u=>u.sort(()=>t()-.5),r=[],a=[];n.forEach((u,f)=>(u<s.playerPos?r:a).push(f));const o=r.filter(()=>t()>.35),c=[...r.filter(u=>!o.includes(u)),...a];i(o),i(c);const l=new Array(n.length);o.forEach((u,f)=>l[u]=f+1);const h=o.length+1;return c.forEach((u,f)=>l[u]=h+1+f),{player:h,bots:l}}class Oy{constructor(t,e,n){this.cb=n,this.input=e,this.event=t.event??tr[2],this.format=t.format??pr[0],this.solo=!!this.format.solo;const i=vr[this.event.theme];this.scene=new dl,this.scene.fog=new La(i.fog,i.fogNear*.8,i.fogFar*.85),this.camera=new Oe(68,innerWidth/innerHeight,.1,4e3),this.terrain=new yf(t.seed,i,this.format.id);const r=new Te;if(this.terrain.build(r),this.scene.add(r),this.scene.add(Bf(i)),this.sun=zf(this.scene,i).sun,this.snow=new Hf(this.scene),!t.round)throw new Error("A race needs a round from the platform.");const a=ii(t.seed^12482535);this.outcome=VM(t.round,a),this.hud=new ay(this.format);const o=new dt(this.terrain.theme.snow).lerp(new dt(1,1,1),.75);this.fx=new Kc(this.scene,5e3,{color:[o.r,o.g,o.b]}),this.pyro=new Kc(this.scene,320,{color:[1,.7,.3],blending:Yo,gravity:5}),this.gate=new _f(this.terrain),this.scene.add(this.gate.group),this.animals=this.format.scored==="style"?{events:[],active:[],update(){}}:new cr(this.scene,this.terrain,this.event.theme,t.seed);const c=[null,null,"You",null,null];for(const f of t.bots)c[f.lane]=f.identity.name;this.gate.setRoster(c),this.player=new wy(this.terrain,t.gear,e,this.hud,t.outfit??null),this.player.fx=this.fx;const l=this.terrain.gateLanes[2];this.player.placeAt(l.x,l.z),this.scene.add(this.player.obj),this.playerTrail=new nd(this.scene,this.terrain,t.gear);const h=Uy(this.outcome,a,this.format);this.playerCross=h.player,this._reviewRng=ii(t.seed^32282),this._reviewed=!1,this._plans=[],this._lastPlanT=-10,this.bots=t.bots.map((f,d)=>{const m=this.outcome.botPositions[d],_=h.bots[d],g=a(),p=g<.32?"lateCharge":g<.64?"earlyLead":"steady",x=new Dy({terrain:this.terrain,gear:f.gear,identity:f.identity,seed:t.seed%1e3+d*97+a()*50,rank:_,overall:m,playerRank:this.playerCross,finalGap:Math.abs(_-this.playerCross)*4.5+2+a()*2.5,script:p,lane:this.terrain.gateLanes[f.lane]});return this.solo||this.scene.add(x.obj),x.trail=new nd(this.scene,this.terrain,f.gear),x}),this.time=0,this.goTime=null,this.playerClock=null,this.playerStallTime=0,this.playerKnocks=0,this.stateName="countdown",this.countdownT=3.9,this._lastCount=null,this.finishOrder=[],this._camPos=new I().copy(this.camera.position),this._resultsShown=!1;const u=this.terrain.centerAt(this.terrain.length);this._finishPorts=[-15,15].map(f=>new I(u+f,this.terrain.heightAt(u+f,-this.terrain.length)+9.8,-this.terrain.length)),this._finishPyroT=-1,this._updateCamera(1,!0),window.__fp={...window.__fp,race:this,menu:null,rockPenetration:Mf,SPEED_SCALE:ut}}onBotFinish(t){this.finishOrder.push({name:t.identity.name,color:t.identity.color,me:!1}),this._firstCross()}_firstCross(){this._finishPyroT<0&&(this._finishPyroT=0)}update(t){if(this.time+=t,this.stateName==="countdown"){this.countdownT-=t;const o=Math.ceil(this.countdownT);if(this.countdownT<=0){if(this.hud.countdown("GO!"),setTimeout(()=>this.hud.countdown(""),800),this.stateName="racing",this.goTime=this.time,this.player.frozen=!1,!this.solo)for(const c of this.bots)c.frozen=!1;this.gate.setPhase("go")}else o!==this._lastCount&&o<=3&&(this._lastCount=o,this.hud.countdown(String(o)),o===1&&this.gate.setPhase("set"))}if(this.stateName==="racing"||this.stateName==="done"){this.player.speed<2*ut&&!this.player.finished?this.playerStallTime+=t:this.playerStallTime=0,this.player.update(t),this.playerTrail.push(this.player.pos.x,this.player.pos.z,this.player.yaw,!this.player.airborne&&!(this.player._grindT>0),Math.abs(Math.sin(this.player.rider.gearGroup.rotation.y)));for(const o of this.solo?[]:this.bots)o.update(t,this),o.trail.push(o.obj.position.x,o.obj.position.z,o.visYaw||0,o.y<=this.terrain.heightAt(o.obj.position.x,o.obj.position.z)+.25,Math.abs(Math.sin(o.rider.gearGroup.rotation.y)));this.solo||(this._resolveRiderCollisions(t),!this._reviewed&&this.format.scored==="both"&&this.player.progress>this.terrain.length-340&&this._reviewCrossing(),this._enforceDrawnOrder(t)),!this.player.finished&&this.player.progress>=this.terrain.length&&(this.player.finished=!0,this.input.rumble("finish"),this.playerClock=this.time-this.goTime,this.finishOrder.push({name:"You",color:16498468,me:!0}),this._firstCross(),this.stateName="done",this._finish())}const n=this.terrain.length;for(const o of this.bots)o.style=oM(this.player.style,this.outcome.playerPos-o.overall,o.d/n);const i=this.format.scored==="style",r=[{name:"You",color:16498468,me:!0,d:this.player.progress,done:this.player.finished,pts:this.player.style,pos:this.outcome.playerPos},...(this.solo?[]:this.bots).map(o=>({name:o.identity.name,color:o.identity.color,me:!1,d:o.d,done:o.finished,pts:o.style,pos:o.rank}))].sort((o,c)=>i?c.pts-o.pts||o.pos-c.pos:c.d-o.d),a=r.findIndex(o=>o.me)+1;if(this.hud.update({rank:a,speed:this.player.speed,progress:Math.min(1,this.player.progress/n),board:r,style:this.player.style,solo:this.solo,clock:this.goTime==null?0:this.playerClock??this.time-this.goTime}),this.terrain.finishSigns){const o=this._finishPyroT>=0?11:3.2;for(const[c,l]of this.terrain.finishSigns.entries())l.color.setScalar(.62+.38*Math.sin(this.time*o+c*2.1))}if(this.terrain.pulseGates(this.time),this.animals.update(t,this.player.progress,this.player),this.fx.update(t),this.pyro.update(t),this.gate.update(t,this.time,this.fx,null,this.camera.position.z),this._finishPyroT>=0&&this._finishPyroT<2){if(this._finishPyroT===0)for(const o of this._finishPorts)this.pyro.burst(o,{x:0,z:0},{count:30,speed:6,up:13,spread:Math.PI,size:1.5,life:1.2});for(const o of this._finishPorts)Math.random()<t*11&&this.pyro.burst(o,{x:0,z:0},{count:9,speed:4,up:10+Math.random()*7,spread:Math.PI,size:1.3,life:1});this._finishPyroT+=t}this.playerTrail.update(t);for(const o of this.bots)o.trail.update(t);this._updateCamera(t,!1),Gf(this.sun,this.player.pos),this.snow.update(t,this.camera.position)}_resolveRiderCollisions(t){const e=this.player;if(!e.finished)for(const n of this.bots){if(n._collideCd=Math.max(0,(n._collideCd||0)-t),n.finished||n.frozen||n._collideCd>0)continue;const i=n.obj.position.x-e.pos.x,r=n.obj.position.z-e.pos.z,a=Math.abs(n.obj.position.y-e.pos.y);if(i*i+r*r>1.6*1.6||a>1.6)continue;n._collideCd=3,n.aggroCooldown=16+Math.random()*12;const o=Math.sign(i)||1;n._pushX+=o*1.5,n.speed>e.speed+1.5*ut?(this.playerKnocks++,e.knockDown(n.identity.name)):e.speed>n.speed+1.5*ut?(n.knockDown(),this.format.scored==="both"?(e.style+=bd,this.hud.trickToast(`BOOM! +${bd}`,`you took out ${n.identity.name}`)):this.hud.trickToast("BOOM!",`you took out ${n.identity.name}`),this.fx.burst(n.obj.position,{x:0,z:-1},{count:100,speed:5,up:4,spread:2.4,size:.28}),e.speed*=.9):(e.stumbleT=Math.max(e.stumbleT,.7),n.stumbleT=Math.max(n.stumbleT,.7),e.pos.x-=o*.8)}}_enforceDrawnOrder(t){const e=this.player.progress,n=this.bots.filter(a=>!a.finished);if(!n.length||!(Math.max(e,...n.map(a=>a.d))>.86*this.terrain.length))return;n.sort((a,o)=>a.rank-o.rank);const r=this.terrain.length;for(let a=n.length-2;a>=0;a--){const o=n[a],c=n[a+1],l=o.d-c.d;l<8&&(c.speed=Math.min(c.speed,Math.max(0,o.speed-(l<2.2?1.5:.5)*ut)));const h=c.d+2.2-o.d;h>0&&(o.d+=Math.min(h,12*ut*t),c.d>r-20&&(c.d=Math.min(c.d,o.d-2.2)))}if(!this.player.finished){const a=this.terrain.length;for(const o of n)o.ahead||(o.d=Math.min(o.d,Math.max(e-o.finalGap+o.allowance(a,e),2),a-55))}}_reviewCrossing(){this._reviewed=!0;const t=this._reviewRng,e=this.player.style,n=this.player.progress;let i=this.bots.filter(o=>o.ahead);if(e<=0)i=this.bots.filter(o=>o.overall<this.outcome.playerPos&&(o.ahead||o.d>n-45));else{const o=this.bots.filter(l=>!l.ahead&&l.overall>this.outcome.playerPos&&l.d>n-45).sort(()=>t()-.5);let c=0;for(const l of o){if(c>=2||e<1500*(c+1)+800)break;t()<.45&&(i.push(l),c++)}}i.sort((o,c)=>o.rank-c.rank);const r=this.bots.filter(o=>!i.includes(o)).sort((o,c)=>o.rank-c.rank),a=i.length+1;i.forEach((o,c)=>o.rank=c+1),r.forEach((o,c)=>o.rank=a+1+c);for(const o of this.bots)o.playerRank=a,o.finalGap=Math.abs(o.rank-a)*4.5+2+t()*2.5;this.playerCross=a}_finish(){const{playerPos:t,round:e}=this.outcome,n=this.terrain.length,i=cM(this.format,{playerPos:t,playerStyle:this.player.style,playerTime:this.playerClock??this.time-this.goTime,bots:this.bots.map(c=>({rank:c.overall,time:this.solo?null:(c.finishTime??this.time+(n-c.d)/Math.max(8*ut,c.speed))-this.goTime})),rng:ii(this.terrain.seed^23566)});for(const c of this.bots)c.style=i.bots.find(l=>l.rank===c.overall).style;const r=[{pos:t,name:"You",color:16498468,me:!0,mult:e.multiplier,score:i.player},...this.bots.map(c=>({pos:c.overall,name:c.identity.name,color:c.identity.color,me:!1,score:i.bots.find(l=>l.rank===c.overall)}))].sort((c,l)=>c.pos-l.pos);if(this._resultsShown)return;this._resultsShown=!0;const a=this.format.scored==="time"?void 0:i.player?.total,o=hy({event:this.event,format:this.format,reveal:this.solo,standings:r,playerPos:t,style:this.player.style,prize:{stake:e.stake,win:e.win,format:c=>Xt.format(c)},onShown:c=>Xt.show(e,c,a),onAgain:()=>this.cb.onExit("again"),onLodge:()=>this.cb.onExit("lodge")});o.playedOut.then(c=>this._settle(o,e,c,a,t))}async _settle(t,e,n,i,r){for(Xt.report(e,n,i);;)try{await Xt.collect(e);break}catch(o){const c=Xt.classify(o);if(Xt.log("warn","collect_failed",{round_id:e.roundId,code:String(c.code??"")}),["session-end","blocked","elsewhere","reload","fatal"].includes(c.kind)){this.cb.onFatal?.(c);return}await t.collectFailed(c.message)}const a=YM(this.player.style);Xt.log("info","round_settled",{round_id:e.roundId,format:this.format.id,venue:this.event.id,placing:r,band:e.band??-1,stake:e.stake,win:e.win}),t.settled({balance:Xt.format(Xt.balance),earned:a})}_updateCamera(t,e){const n=this.player.pos,i=this.player.travelYaw*.4,r=7,a=new I(n.x-Math.sin(i)*r,0,n.z+Math.cos(i)*r),o=this.terrain.heightAt(a.x,a.z);if(a.y=Math.max(n.y+3,o+2),e)this._camPos.copy(a),this._lookAt=new I(n.x,n.y+1.3,n.z-4);else{const h=1-Math.exp(-t*3.6);this._camPos.lerp(a,h),this._lookAt.lerp(new I(n.x,n.y+1.3,n.z-4),1-Math.exp(-t*6))}this.camera.position.copy(this._camPos),this.camera.lookAt(this._lookAt);const c=58+this.player.speed*(.22/ut)+(this.player.airborne?2:0),l=this.camera.fov+(c-this.camera.fov)*Math.min(1,t*2.2);Math.abs(l-this.camera.fov)>.02&&(this.camera.fov=l,this.camera.updateProjectionMatrix())}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}destroy(){this.hud.destroy(),this.input.onSwipe===this.player._onSwipe&&(this.input.onSwipe=null)}}const Fy=document.getElementById("app"),Mn=new Qd({antialias:!0,powerPreference:"high-performance"});Mn.setPixelRatio(Math.min(devicePixelRatio,2));Mn.setSize(innerWidth,innerHeight);Mn.shadowMap.enabled=!0;Mn.shadowMap.type=yd;Fy.appendChild(Mn.domElement);const Nl=new gv(Mn.domElement),kl=new Mv(Nl);kl.onConnect=s=>{console.info("gamepad:",s),Fe?.hud?.padConnected?.()};window.__fp={...window.__fp,input:Nl,pad:kl,platform:Xt};let Fe=null;function Xf(s){Fe&&Fe.destroy(),Fe=s,Fe.resize(innerWidth,innerHeight)}let gr=!1;const qf=["session-end","blocked","elsewhere","reload","fatal"];function Fa(s){if(gr)return;gr=!0;const t=[];let e=s.message;s.kind==="reload"?t.push({label:"Reload",primary:!0,onClick:()=>location.reload()}):s.kind==="session-end"&&(s.lobbyUrl?t.push({label:"Back to the lobby",primary:!0,onClick:()=>Xt.exitToLobby(s)}):e+=" Relaunch the game from the platform to keep playing."),Uf({title:s.kind==="closed"?"Game closed":"Session over",message:e,actions:t})}Xt.on("closed",()=>Fa({kind:"closed",message:"The game was closed by the platform."}));async function By(){for(;;)try{return await Xt.connect(),!0}catch(s){const t=Xt.classify(s);if(qf.includes(t.kind))return Fa(t),!1;const e=t.code==="SDK_UNREACHABLE";await new Promise(n=>Uf({title:"Can't reach the mountain",message:e?"Couldn't reach the game server. Check your connection and try again.":t.message,actions:[{label:e?"Reload":"Try again",primary:!0,onClick:e?()=>location.reload():n}]}))}}function Ul(){const s=uf();Xf(new Wf(s,t=>Yf(t)))}async function Yf(s){if(gr)return;const t=Fe instanceof Wf?Fe:null;t?.hud.setPlacing(!0);let e;try{e=await Xt.play(s.bet)}catch(n){const i=Xt.classify(n);if(qf.includes(i.kind))return Fa(i);t||Ul(),Fe.hud?.setPlacing?.(!1),Fe.hud?.toast?.(i.message);return}zy({...s,round:e})}const xd=new URLSearchParams(location.search);function zy(s){const t=tr.find(r=>r.id===xd.get("event")),e=t??tr[Math.floor(Math.random()*tr.length)],n=bf(xd.get("format")),i=n??sM();t||n?vd({...s,event:e,format:i}):ly(tr,e,pr,i,()=>vd({...s,event:e,format:i}))}function vd(s){Xf(new Oy(s,Nl,{onExit:t=>{if(t==="again"&&!gr&&Xt.canAfford(s.bet)){const e=uf();Yf({seed:e,bet:s.bet,gear:s.gear,outfit:s.outfit,bots:Vf(e)})}else Ul()},onFatal:Fa}))}addEventListener("resize",()=>{Mn.setSize(innerWidth,innerHeight),Fe&&Fe.resize(innerWidth,innerHeight)});const Gy=Math.min(devicePixelRatio,2);let gi=1,Xo=0,ca=0,qo=0;const Hy=new ev;let la=1e9;Mn.setAnimationLoop(()=>{const s=Hy.getDelta(),t=Math.min(s,.05);if(Xo+=s,ca++,qo+=s,la+=s,qo>3&&ca>10){const e=ca/Xo;let n=gi;e<42&&$c.shadows?($c.shadows=!1,Fe?.sun&&(Fe.sun.castShadow=!1)):e<40&&gi>.55&&la>6?n=Math.max(.55,gi-.15):e>58&&gi<1&&la>20&&(n=Math.min(1,gi+.1)),n!==gi&&(gi=n,la=0,Mn.setPixelRatio(Gy*gi),Mn.setSize(innerWidth,innerHeight)),Xo=0,ca=0,qo=0}kl.poll(t),Fe&&(Fe.update(t),Mn.render(Fe.scene,Fe.camera))});(async()=>{const s=document.createElement("div");s.id="boot-loading",s.textContent="WAXING THE GEAR…",document.getElementById("ui").appendChild(s);let t=!1;try{[t]=await Promise.all([By(),fM(),iM(),Ny()])}finally{s.remove()}t&&!gr&&Ul()})();"serviceWorker"in navigator&&!location.hostname.includes("localhost")&&addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
