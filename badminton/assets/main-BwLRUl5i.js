(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rl="170",Gf=0,ph=1,Wf=2,Nd=1,Xf=2,di=3,Mi=0,Jt=1,Kt=2,Xi=0,qs=1,Cc=2,mh=3,gh=4,qf=5,cs=100,Yf=101,jf=102,Kf=103,$f=104,Zf=200,Jf=201,Qf=202,ep=203,Lc=204,Pc=205,tp=206,np=207,ip=208,sp=209,rp=210,op=211,ap=212,cp=213,lp=214,Ic=0,Dc=1,Uc=2,Js=3,Nc=4,Fc=5,Oc=6,kc=7,Fd=0,hp=1,up=2,qi=0,dp=1,fp=2,pp=3,mp=4,gp=5,vp=6,_p=7,vh="attached",xp="detached",Od=300,Qs=301,er=302,Bc=303,zc=304,va=306,us=1e3,Gi=1001,oa=1002,dn=1003,kd=1004,Ur=1005,wn=1006,jo=1007,vi=1008,bi=1009,Bd=1010,zd=1011,$r=1012,Cl=1013,ds=1014,Gn=1015,io=1016,Ll=1017,Pl=1018,tr=1020,Hd=35902,Vd=1021,Gd=1022,Dn=1023,Wd=1024,Xd=1025,Ys=1026,nr=1027,hr=1028,Il=1029,qd=1030,Dl=1031,Ul=1033,Ko=33776,$o=33777,Zo=33778,Jo=33779,Hc=35840,Vc=35841,Gc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,jc=37808,Kc=37809,$c=37810,Zc=37811,Jc=37812,Qc=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,Qo=36492,cl=36494,ll=36495,Yd=36283,hl=36284,ul=36285,dl=36286,Zr=2300,Jr=2301,Ca=2302,_h=2400,xh=2401,yh=2402,yp=2500,Mp=0,jd=1,fl=2,bp=3200,Sp=3201,_a=0,wp=1,ki="",Bt="srgb",fn="srgb-linear",xa="linear",wt="srgb",xs=7680,Mh=519,Ep=512,Tp=513,Ap=514,Kd=515,Rp=516,Cp=517,Lp=518,Pp=519,pl=35044,bh="300 es",_i=2e3,aa=2001;class ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sh=1234567;const Br=Math.PI/180,ir=180/Math.PI;function Wn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function Nl(i,e){return(i%e+e)%e}function Ip(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Dp(i,e,t){return i!==e?(t-i)/(e-i):0}function zr(i,e,t){return(1-t)*i+t*e}function Up(i,e,t,n){return zr(i,e,1-Math.exp(-t*n))}function Np(i,e=1){return e-Math.abs(Nl(i,e*2)-e)}function Fp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bp(i,e){return i+Math.random()*(e-i)}function zp(i){return i*(.5-Math.random())}function Hp(i){i!==void 0&&(Sh=i);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vp(i){return i*Br}function Gp(i){return i*ir}function Wp(i){return(i&i-1)===0&&i!==0}function Xp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Fl={DEG2RAD:Br,RAD2DEG:ir,generateUUID:Wn,clamp:Gt,euclideanModulo:Nl,mapLinear:Ip,inverseLerp:Dp,lerp:zr,damp:Up,pingpong:Np,smoothstep:Fp,smootherstep:Op,randInt:kp,randFloat:Bp,randFloatSpread:zp,seededRandom:Hp,degToRad:Vp,radToDeg:Gp,isPowerOfTwo:Wp,ceilPowerOfTwo:Xp,floorPowerOfTwo:qp,setQuaternionFromProperEuler:Yp,normalize:xt,denormalize:Vn};class Ue{constructor(e=0,t=0){Ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,n,s,r,o,a,c,l){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],w=s[1],b=s[4],M=s[7],N=s[2],A=s[5],I=s[8];return r[0]=o*v+a*w+c*N,r[3]=o*m+a*b+c*A,r[6]=o*g+a*M+c*I,r[1]=l*v+h*w+u*N,r[4]=l*m+h*b+u*A,r[7]=l*g+h*M+u*I,r[2]=f*v+d*w+p*N,r[5]=f*m+d*b+p*A,r[8]=f*g+d*M+p*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(La.makeScale(e,t)),this}rotate(e){return this.premultiply(La.makeRotation(-e)),this}translate(e,t){return this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const La=new tt;function $d(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jp(){const i=Qr("canvas");return i.style.display="block",i}const wh={};function Nr(i){i in wh||(wh[i]=!0,console.warn(i))}function Kp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function $p(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zp(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const lt={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?xa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Eh=[.64,.33,.3,.6,.15,.06],Th=[.2126,.7152,.0722],Ah=[.3127,.329],Rh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[fn]:{primaries:Eh,whitePoint:Ah,transfer:xa,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:Th,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:Eh,whitePoint:Ah,transfer:wt,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:Th,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});let ys;class Jp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ys===void 0&&(ys=Qr("canvas")),ys.width=e.width,ys.height=e.height;const n=ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qp=0;class Zd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pa(s[o].image)):r.push(Pa(s[o]))}else r=Pa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let em=0;class Wt extends ur{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=Gi,s=Gi,r=wn,o=vi,a=Dn,c=bi,l=Wt.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Wn(),this.name="",this.source=new Zd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Od;Wt.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,n=0,s=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,M=(d+1)/2,N=(g+1)/2,A=(h+f)/4,I=(u+v)/4,D=(p+m)/4;return b>M&&b>N?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=I/n):M>N?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=D/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=I/r,s=D/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tm extends ur{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Zd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends tm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Jd extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nm extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let m=1-a;const g=c*f+l*d+h*p+u*v,w=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){const N=Math.sqrt(b),A=Math.atan2(N,g*w);m=Math.sin(m*A)/N,a=Math.sin(a*A)/N}const M=a*w;if(c=c*m+f*M,l=l*m+d*M,h=h*m+p*M,u=u*m+v*M,m===1-a){const N=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=N,l*=N,h*=N,u*=N}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,n=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ia.copy(this).projectOnVector(e),this.sub(Ia)}reflect(e){return this.sub(Ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new W,Lh=new vt;class wi{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),lo.subVectors(this.max,yr),Ms.subVectors(e.a,yr),bs.subVectors(e.b,yr),Ss.subVectors(e.c,yr),Ai.subVectors(bs,Ms),Ri.subVectors(Ss,bs),Zi.subVectors(Ms,Ss);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Zi.z,Zi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Zi.z,0,-Zi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Zi.y,Zi.x,0];return!Da(t,Ms,bs,Ss,lo)||(t=[1,0,0,0,1,0,0,0,1],!Da(t,Ms,bs,Ss,lo))?!1:(ho.crossVectors(Ai,Ri),t=[ho.x,ho.y,ho.z],Da(t,Ms,bs,Ss,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const oi=[new W,new W,new W,new W,new W,new W,new W,new W],kn=new W,co=new wi,Ms=new W,bs=new W,Ss=new W,Ai=new W,Ri=new W,Zi=new W,yr=new W,lo=new W,ho=new W,Ji=new W;function Da(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ji.fromArray(i,r);const a=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),c=e.dot(Ji),l=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const im=new wi,Mr=new W,Ua=new W;class ei{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):im.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);const t=Mr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Ua)),this.expandByPoint(Mr.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new W,Na=new W,uo=new W,Ci=new W,Fa=new W,fo=new W,Oa=new W;class ya{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Na.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Na);const r=e.distanceTo(t)*.5,o=-this.direction.dot(uo),a=Ci.dot(this.direction),c=-Ci.dot(uo),l=Ci.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Na).addScaledVector(uo,f),d}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){Fa.subVectors(t,e),fo.subVectors(n,e),Oa.crossVectors(Fa,fo);let o=this.direction.dot(Oa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);const c=a*this.direction.dot(fo.crossVectors(Ci,fo));if(c<0)return null;const l=a*this.direction.dot(Fa.cross(Ci));if(l<0||c+l>o)return null;const h=-a*Ci.dot(Oa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,p,v,m){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,v,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,p=l*h,v=l*u;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,p=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,n){const s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Li.crossVectors(n,xn),Li.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Li.crossVectors(n,xn)),Li.normalize(),po.crossVectors(xn,Li),s[0]=Li.x,s[4]=po.x,s[8]=xn.x,s[1]=Li.y,s[5]=po.y,s[9]=xn.y,s[2]=Li.z,s[6]=po.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],w=n[3],b=n[7],M=n[11],N=n[15],A=s[0],I=s[4],D=s[8],x=s[12],y=s[1],S=s[5],_=s[9],T=s[13],C=s[2],E=s[6],O=s[10],B=s[14],H=s[3],Z=s[7],le=s[11],ie=s[15];return r[0]=o*A+a*y+c*C+l*H,r[4]=o*I+a*S+c*E+l*Z,r[8]=o*D+a*_+c*O+l*le,r[12]=o*x+a*T+c*B+l*ie,r[1]=h*A+u*y+f*C+d*H,r[5]=h*I+u*S+f*E+d*Z,r[9]=h*D+u*_+f*O+d*le,r[13]=h*x+u*T+f*B+d*ie,r[2]=p*A+v*y+m*C+g*H,r[6]=p*I+v*S+m*E+g*Z,r[10]=p*D+v*_+m*O+g*le,r[14]=p*x+v*T+m*B+g*ie,r[3]=w*A+b*y+M*C+N*H,r[7]=w*I+b*S+M*E+N*Z,r[11]=w*D+b*_+M*O+N*le,r[15]=w*x+b*T+M*B+N*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15];return p*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+g*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],w=u*m*l-v*f*l+v*c*d-a*m*d-u*c*g+a*f*g,b=p*f*l-h*m*l-p*c*d+o*m*d+h*c*g-o*f*g,M=h*v*l-p*u*l+p*a*d-o*v*d-h*a*g+o*u*g,N=p*u*c-h*v*c-p*a*f+o*v*f+h*a*m-o*u*m,A=t*w+n*b+s*M+r*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/A;return e[0]=w*I,e[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*g-n*f*g)*I,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*g+n*c*g)*I,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*I,e[4]=b*I,e[5]=(h*m*r-p*f*r+p*s*d-t*m*d-h*s*g+t*f*g)*I,e[6]=(p*c*r-o*m*r-p*s*l+t*m*l+o*s*g-t*c*g)*I,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*I,e[8]=M*I,e[9]=(p*u*r-h*v*r-p*n*d+t*v*d+h*n*g-t*u*g)*I,e[10]=(o*v*r-p*a*r+p*n*l-t*v*l-o*n*g+t*a*g)*I,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*I,e[12]=N*I,e[13]=(h*v*s-p*u*s+p*n*f-t*v*f-h*n*m+t*u*m)*I,e[14]=(p*a*s-o*v*s-p*n*c+t*v*c+o*n*m-t*a*m)*I,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*I,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,v=o*h,m=o*u,g=a*u,w=c*l,b=c*h,M=c*u,N=n.x,A=n.y,I=n.z;return s[0]=(1-(v+g))*N,s[1]=(d+M)*N,s[2]=(p-b)*N,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(f+g))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(p+b)*I,s[9]=(m-w)*I,s[10]=(1-(f+v))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ws.set(s[0],s[1],s[2]).length();const o=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);const l=1/r,h=1/o,u=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=_i){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,p;if(a===_i)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===aa)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=_i){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h;let p,v;if(a===_i)p=(o+r)*u,v=-2*u;else if(a===aa)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ws=new W,Bn=new $e,sm=new W(0,0,0),rm=new W(1,1,1),Li=new W,po=new W,xn=new W,Ph=new $e,Ih=new vt;class Nn{constructor(e=0,t=0,n=0,s=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class Qd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let om=0;const Dh=new W,Es=new vt,ci=new $e,mo=new W,br=new W,am=new W,cm=new vt,Uh=new W(1,0,0),Nh=new W(0,1,0),Fh=new W(0,0,1),Oh={type:"added"},lm={type:"removed"},Ts={type:"childadded",child:null},ka={type:"childremoved",child:null};class Rt extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new W,t=new Nn,n=new vt,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new tt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Dh.copy(e).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(br,mo,this.up):ci.lookAt(mo,br,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ci),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lm),ka.child=e,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Rt.DEFAULT_UP=new W(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new W,li=new W,Ba=new W,hi=new W,As=new W,Rs=new W,kh=new W,za=new W,Ha=new W,Va=new W,Ga=new gt,Wa=new gt,Xa=new gt;class In{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),li.subVectors(n,t),Ba.subVectors(e,t);const o=zn.dot(zn),a=zn.dot(li),c=zn.dot(Ba),l=li.dot(li),h=li.dot(Ba),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ga.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ga.fromBufferAttribute(e,t),Wa.fromBufferAttribute(e,n),Xa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ga,r.x),o.addScaledVector(Wa,r.y),o.addScaledVector(Xa,r.z),o}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),li.subVectors(e,t),zn.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return In.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;As.subVectors(s,n),Rs.subVectors(r,n),za.subVectors(e,n);const c=As.dot(za),l=Rs.dot(za);if(c<=0&&l<=0)return t.copy(n);Ha.subVectors(e,s);const h=As.dot(Ha),u=Rs.dot(Ha);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(As,o);Va.subVectors(e,r);const d=As.dot(Va),p=Rs.dot(Va);if(p>=0&&d<=p)return t.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Rs,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return kh.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(kh,a);const g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},go={h:0,s:0,l:0};function qa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Nl(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qa(o,r,e+1/3),this.g=qa(o,r,e),this.b=qa(o,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const n=ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return lt.fromWorkingColorSpace(en.copy(this),e),Math.round(Gt(en.r*255,0,255))*65536+Math.round(Gt(en.g*255,0,255))*256+Math.round(Gt(en.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(en.copy(this),t);const n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Bt){lt.fromWorkingColorSpace(en.copy(this),e);const t=en.r,n=en.g,s=en.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(go);const n=zr(Pi.h,go.h,t),s=zr(Pi.s,go.s,t),r=zr(Pi.l,go.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new We;We.NAMES=ef;let hm=0;class En extends ur{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Wn(),this.name="",this.blending=qs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Pc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lc&&(n.blendSrc=this.blendSrc),this.blendDst!==Pc&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ct extends En{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new W,vo=new Ue;class Dt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}}class tf extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class nf extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let um=0;const Rn=new $e,Ya=new Rt,Cs=new W,yn=new wi,Sr=new wi,Yt=new W;class Pt extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($d(e)?nf:tf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Ya.lookAt(e),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(yn.min,Sr.min),yn.expandByPoint(Yt),Yt.addVectors(yn.max,Sr.max),yn.expandByPoint(Yt)):(yn.expandByPoint(Sr.min),yn.expandByPoint(Sr.max))}yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Yt.fromBufferAttribute(a,l),c&&(Cs.fromBufferAttribute(e,l),Yt.add(Cs)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new W,c[D]=new W;const l=new W,h=new W,u=new W,f=new Ue,d=new Ue,p=new Ue,v=new W,m=new W;function g(D,x,y){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,x),p.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const S=1/(d.x*p.y-p.x*d.y);isFinite(S)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(S),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(S),a[D].add(v),a[x].add(v),a[y].add(v),c[D].add(m),c[x].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,x=w.length;D<x;++D){const y=w[D],S=y.start,_=y.count;for(let T=S,C=S+_;T<C;T+=3)g(e.getX(T+0),e.getX(T+1),e.getX(T+2))}const b=new W,M=new W,N=new W,A=new W;function I(D){N.fromBufferAttribute(s,D),A.copy(N);const x=a[D];b.copy(x),b.sub(N.multiplyScalar(N.dot(x))).normalize(),M.crossVectors(A,x);const S=M.dot(c[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,S)}for(let D=0,x=w.length;D<x;++D){const y=w[D],S=y.start,_=y.count;for(let T=S,C=S+_;T<C;T+=3)I(e.getX(T+0)),I(e.getX(T+1)),I(e.getX(T+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,u=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Dt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bh=new $e,Qi=new ya,_o=new ei,zh=new W,xo=new W,yo=new W,Mo=new W,ja=new W,bo=new W,Hh=new W,So=new W;class pt extends Rt{constructor(e=new Pt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ja.fromBufferAttribute(u,e),o?bo.addScaledVector(ja,h):bo.addScaledVector(ja.sub(t),h))}t.add(bo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(_o.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(_o,zh)===null||Qi.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Bh.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=w,N=b;M<N;M+=3){const A=a.getX(M),I=a.getX(M+1),D=a.getX(M+2);s=wo(this,g,e,n,l,h,u,A,I,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const w=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=wo(this,o,e,n,l,h,u,w,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=w,N=b;M<N;M+=3){const A=M,I=M+1,D=M+2;s=wo(this,g,e,n,l,h,u,A,I,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const w=m,b=m+1,M=m+2;s=wo(this,o,e,n,l,h,u,w,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function dm(i,e,t,n,s,r,o,a){let c;if(e.side===Jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Mi,a),c===null)return null;So.copy(a),So.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(So);return l<t.near||l>t.far?null:{distance:l,point:So.clone(),object:i}}function wo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,xo),i.getVertexPosition(c,yo),i.getVertexPosition(l,Mo);const h=dm(i,e,t,n,xo,yo,Mo,Hh);if(h){const u=new W;In.getBarycoord(Hh,xo,yo,Mo,u),s&&(h.uv=In.getInterpolatedAttribute(s,a,c,l,u,new Ue)),r&&(h.uv1=In.getInterpolatedAttribute(r,a,c,l,u,new Ue)),o&&(h.normal=In.getInterpolatedAttribute(o,a,c,l,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new W,materialIndex:0};In.getNormal(xo,yo,Mo,f.normal),h.face=f,h.barycoord=u}return h}class gs extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function p(v,m,g,w,b,M,N,A,I,D,x){const y=M/I,S=N/D,_=M/2,T=N/2,C=A/2,E=I+1,O=D+1;let B=0,H=0;const Z=new W;for(let le=0;le<O;le++){const ie=le*S-T;for(let ce=0;ce<E;ce++){const De=ce*y-_;Z[v]=De*w,Z[m]=ie*b,Z[g]=C,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[g]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ce/I),u.push(1-le/D),B+=1}}for(let le=0;le<D;le++)for(let ie=0;ie<I;ie++){const ce=f+ie+E*le,De=f+ie+E*(le+1),j=f+(ie+1)+E*(le+1),re=f+(ie+1)+E*le;c.push(ce,De,re),c.push(De,j,re),H+=6}a.addGroup(d,H,x),d+=H,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function sr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function un(i){const e={};for(let t=0;t<i.length;t++){const n=sr(i[t]);for(const s in n)e[s]=n[s]}return e}function fm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const pm={clone:sr,merge:un};var mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends En{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class rf extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new W,Vh=new Ue,Gh=new Ue;class rn extends rf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Gh),t.subVectors(Gh,Vh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Br*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ls=-90,Ps=1;class vm extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(Ls,Ps,e,t);s.layers=this.layers,this.add(s);const r=new rn(Ls,Ps,e,t);r.layers=this.layers,this.add(r);const o=new rn(Ls,Ps,e,t);o.layers=this.layers,this.add(o);const a=new rn(Ls,Ps,e,t);a.layers=this.layers,this.add(a);const c=new rn(Ls,Ps,e,t);c.layers=this.layers,this.add(c);const l=new rn(Ls,Ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class of extends Wt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _m extends fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new of(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Xi});r.uniforms.tEquirect.value=t;const o=new pt(s,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=wn),new vm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ka=new W,xm=new W,ym=new tt;class rs{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ka.subVectors(n,t).cross(xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ym.getNormalMatrix(e),s=this.coplanarPoint(Ka).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new ei,Eo=new W;class Ol{constructor(e=new rs,t=new rs,n=new rs,s=new rs,r=new rs,o=new rs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],v=s[10],m=s[11],g=s[12],w=s[13],b=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,m-d,M-g).normalize(),n[1].setComponents(c+r,f+l,m+d,M+g).normalize(),n[2].setComponents(c+o,f+h,m+p,M+w).normalize(),n[3].setComponents(c-o,f-h,m-p,M-w).normalize(),n[4].setComponents(c-a,f-u,m-v,M-b).normalize(),t===_i)n[5].setComponents(c+a,f+u,m+v,M+b).normalize();else if(t===aa)n[5].setComponents(a,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function af(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mm(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Tn extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const w=g*f-o;for(let b=0;b<l;b++){const M=b*u-r;p.push(M,-w,0),v.push(0,0,1),m.push(b/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let w=0;w<a;w++){const b=w+l*g,M=w+l*(g+1),N=w+1+l*(g+1),A=w+1+l*g;d.push(b,M,A),d.push(M,N,A)}this.setIndex(d),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.widthSegments,e.heightSegments)}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x0=`PhysicalMaterial material;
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
#endif`,y0=`struct PhysicalMaterial {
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
}`,M0=`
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,k0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,kg=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Hg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,jg=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,e1=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:Em,alphatest_fragment:Tm,alphatest_pars_fragment:Am,aomap_fragment:Rm,aomap_pars_fragment:Cm,batching_pars_vertex:Lm,batching_vertex:Pm,begin_vertex:Im,beginnormal_vertex:Dm,bsdfs:Um,iridescence_fragment:Nm,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:zm,color_fragment:Hm,color_pars_fragment:Vm,color_pars_vertex:Gm,color_vertex:Wm,common:Xm,cube_uv_reflection_fragment:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:jm,displacementmap_vertex:Km,emissivemap_fragment:$m,emissivemap_pars_fragment:Zm,colorspace_fragment:Jm,colorspace_pars_fragment:Qm,envmap_fragment:e0,envmap_common_pars_fragment:t0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:o0,fog_fragment:a0,fog_pars_fragment:c0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:d0,lights_pars_begin:f0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:v0,lights_phong_pars_fragment:_0,lights_physical_fragment:x0,lights_physical_pars_fragment:y0,lights_fragment_begin:M0,lights_fragment_maps:b0,lights_fragment_end:S0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:A0,map_fragment:R0,map_pars_fragment:C0,map_particle_fragment:L0,map_particle_pars_fragment:P0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:D0,morphinstance_vertex:U0,morphcolor_vertex:N0,morphnormal_vertex:F0,morphtarget_pars_vertex:O0,morphtarget_vertex:k0,normal_fragment_begin:B0,normal_fragment_maps:z0,normal_pars_fragment:H0,normal_pars_vertex:V0,normal_vertex:G0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:j0,opaque_fragment:K0,packing:$0,premultiplied_alpha_fragment:Z0,project_vertex:J0,dithering_fragment:Q0,dithering_pars_fragment:eg,roughnessmap_fragment:tg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:og,skinbase_vertex:ag,skinning_pars_vertex:cg,skinning_vertex:lg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:dg,tonemapping_fragment:fg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:vg,uv_pars_vertex:_g,uv_vertex:xg,worldpos_vertex:yg,background_vert:Mg,background_frag:bg,backgroundCube_vert:Sg,backgroundCube_frag:wg,cube_vert:Eg,cube_frag:Tg,depth_vert:Ag,depth_frag:Rg,distanceRGBA_vert:Cg,distanceRGBA_frag:Lg,equirect_vert:Pg,equirect_frag:Ig,linedashed_vert:Dg,linedashed_frag:Ug,meshbasic_vert:Ng,meshbasic_frag:Fg,meshlambert_vert:Og,meshlambert_frag:kg,meshmatcap_vert:Bg,meshmatcap_frag:zg,meshnormal_vert:Hg,meshnormal_frag:Vg,meshphong_vert:Gg,meshphong_frag:Wg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:jg,points_vert:Kg,points_frag:$g,shadow_vert:Zg,shadow_frag:Jg,sprite_vert:Qg,sprite_frag:e1},Fe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},$n={basic:{uniforms:un([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:un([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:un([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:un([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:un([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:un([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:un([Fe.points,Fe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:un([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:un([Fe.common,Fe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:un([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:un([Fe.sprite,Fe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:un([Fe.common,Fe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:un([Fe.lights,Fe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};$n.physical={uniforms:un([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const To={r:0,b:0,g:0},ts=new Nn,t1=new $e;function n1(i,e,t,n,s,r,o){const a=new We(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?t:e).get(b)),b}function v(w){let b=!1;const M=p(w);M===null?g(a,c):M&&M.isColor&&(g(M,1),b=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,b){const M=p(b);M&&(M.isCubeTexture||M.mapping===va)?(h===void 0&&(h=new pt(new gs(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:sr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(b.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(ts)),h.material.toneMapped=lt.getTransfer(M.colorSpace)!==wt,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pt(new Tn(2,2),new Si({name:"BackgroundMaterial",uniforms:sr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=lt.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function g(w,b){w.getRGB(To,sf(i)),n.buffers.color.setClear(To.r,To.g,To.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),c=b,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,g(a,c)},render:v,addToRenderList:m}}function i1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,S,_,T,C){let E=!1;const O=u(T,_,S);r!==O&&(r=O,l(r.object)),E=d(y,T,_,C),E&&p(y,T,_,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(E||o)&&(o=!1,M(y,S,_,T),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,S,_){const T=_.wireframe===!0;let C=n[y.id];C===void 0&&(C={},n[y.id]=C);let E=C[S.id];E===void 0&&(E={},C[S.id]=E);let O=E[T];return O===void 0&&(O=f(c()),E[T]=O),O}function f(y){const S=[],_=[],T=[];for(let C=0;C<t;C++)S[C]=0,_[C]=0,T[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:_,attributeDivisors:T,object:y,attributes:{},index:null}}function d(y,S,_,T){const C=r.attributes,E=S.attributes;let O=0;const B=_.getAttributes();for(const H in B)if(B[H].location>=0){const le=C[H];let ie=E[H];if(ie===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),le===void 0||le.attribute!==ie||ie&&le.data!==ie.data)return!0;O++}return r.attributesNum!==O||r.index!==T}function p(y,S,_,T){const C={},E=S.attributes;let O=0;const B=_.getAttributes();for(const H in B)if(B[H].location>=0){let le=E[H];le===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(le=y.instanceColor));const ie={};ie.attribute=le,le&&le.data&&(ie.data=le.data),C[H]=ie,O++}r.attributes=C,r.attributesNum=O,r.index=T}function v(){const y=r.newAttributes;for(let S=0,_=y.length;S<_;S++)y[S]=0}function m(y){g(y,0)}function g(y,S){const _=r.newAttributes,T=r.enabledAttributes,C=r.attributeDivisors;_[y]=1,T[y]===0&&(i.enableVertexAttribArray(y),T[y]=1),C[y]!==S&&(i.vertexAttribDivisor(y,S),C[y]=S)}function w(){const y=r.newAttributes,S=r.enabledAttributes;for(let _=0,T=S.length;_<T;_++)S[_]!==y[_]&&(i.disableVertexAttribArray(_),S[_]=0)}function b(y,S,_,T,C,E,O){O===!0?i.vertexAttribIPointer(y,S,_,C,E):i.vertexAttribPointer(y,S,_,T,C,E)}function M(y,S,_,T){v();const C=T.attributes,E=_.getAttributes(),O=S.defaultAttributeValues;for(const B in E){const H=E[B];if(H.location>=0){let Z=C[B];if(Z===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),Z!==void 0){const le=Z.normalized,ie=Z.itemSize,ce=e.get(Z);if(ce===void 0)continue;const De=ce.buffer,j=ce.type,re=ce.bytesPerElement,se=j===i.INT||j===i.UNSIGNED_INT||Z.gpuType===Cl;if(Z.isInterleavedBufferAttribute){const J=Z.data,ge=J.stride,Te=Z.offset;if(J.isInstancedInterleavedBuffer){for(let Q=0;Q<H.locationSize;Q++)g(H.location+Q,J.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<H.locationSize;Q++)m(H.location+Q);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Q=0;Q<H.locationSize;Q++)b(H.location+Q,ie/H.locationSize,j,le,ge*re,(Te+ie/H.locationSize*Q)*re,se)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)g(H.location+J,Z.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,De);for(let J=0;J<H.locationSize;J++)b(H.location+J,ie/H.locationSize,j,le,ie*re,ie/H.locationSize*J*re,se)}}else if(O!==void 0){const le=O[B];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(H.location,le);break;case 3:i.vertexAttrib3fv(H.location,le);break;case 4:i.vertexAttrib4fv(H.location,le);break;default:i.vertexAttrib1fv(H.location,le)}}}}w()}function N(){D();for(const y in n){const S=n[y];for(const _ in S){const T=S[_];for(const C in T)h(T[C].object),delete T[C];delete S[_]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const S=n[y.id];for(const _ in S){const T=S[_];for(const C in T)h(T[C].object),delete T[C];delete S[_]}delete n[y.id]}function I(y){for(const S in n){const _=n[S];if(_[y.id]===void 0)continue;const T=_[y.id];for(const C in T)h(T[C].object),delete T[C];delete _[y.id]}}function D(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:x,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function s1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function r1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Dn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const D=I===io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==bi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Gn&&!D)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=p>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:N,maxSamples:A}}function o1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new rs,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const w=r?0:n,b=w*4;let M=g.clippingState||null;c.value=M,M=h(p,f,b,d);for(let N=0;N!==b;++N)M[N]=t[N];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,p!==!0||m===null){const g=d+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==v;++b,M+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function a1(i){let e=new WeakMap;function t(o,a){return a===Bc?o.mapping=Qs:a===zc&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Bc||a===zc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new _m(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class kl extends rf{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Vs=4,Wh=[.125,.215,.35,.446,.526,.582],ls=20,$a=new kl,Xh=new We;let Za=null,Ja=0,Qa=0,ec=!1;const os=(1+Math.sqrt(5))/2,Is=1/os,qh=[new W(-os,Is,0),new W(os,Is,0),new W(-Is,0,os),new W(Is,0,os),new W(0,os,-Is),new W(0,os,Is),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class Yh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,Ja,Qa),this._renderer.xr.enabled=ec,e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:io,format:Dn,colorSpace:fn,depthBuffer:!1},s=jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c1(r)),this._blurMaterial=l1(r,e,t)}return s}_compileMaterial(e){const t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,$a)}_sceneToCubeUV(e,t,n,s){const a=new rn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Xh),h.toneMapping=qi,h.autoClear=!1;const d=new Ct({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),p=new pt(new gs,d);let v=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(Xh),v=!0);for(let g=0;g<6;g++){const w=g%3;w===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):w===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));const b=this._cubeSize;Ao(s,w*b,g>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Qs||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ao(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,$a)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qh[(s-r-1)%qh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new pt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ls-1),v=r/p,m=isFinite(r)?1+Math.floor(h*v):ls;m>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);const g=[];let w=0;for(let I=0;I<ls;++I){const D=I/v,x=Math.exp(-D*D/2);g.push(x),I===0?w+=x:I<m&&(w+=2*x)}for(let I=0;I<g.length;I++)g[I]=g[I]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;const M=this._sizeLods[s],N=3*M*(s>b-Vs?s-b+Vs:0),A=4*(this._cubeSize-M);Ao(t,N,A,3*M,2*M),c.setRenderTarget(t),c.render(u,$a)}}function c1(i){const e=[],t=[],n=[];let s=i;const r=i-Vs+1+Wh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Vs?c=Wh[o-i+Vs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,m=2,g=1,w=new Float32Array(v*p*d),b=new Float32Array(m*p*d),M=new Float32Array(g*p*d);for(let A=0;A<d;A++){const I=A%3*2/3-1,D=A>2?0:-1,x=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];w.set(x,v*p*A),b.set(f,m*p*A);const y=[A,A,A,A,A,A];M.set(y,g*p*A)}const N=new Pt;N.setAttribute("position",new Dt(w,v)),N.setAttribute("uv",new Dt(b,m)),N.setAttribute("faceIndex",new Dt(M,g)),e.push(N),s>Vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jh(i,e,t){const n=new fs(i,e,t);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function l1(i,e,t){const n=new Float32Array(ls),s=new W(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Kh(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function $h(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function h1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Bc||c===zc,h=c===Qs||c===er;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Yh(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Yh(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function u1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Nr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function d1(i,e,t,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let m=0,g=v.length;m<g;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const v=d[p];for(let m=0,g=v.length;m<g;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const w=d.array;v=d.version;for(let b=0,M=w.length;b<M;b+=3){const N=w[b+0],A=w[b+1],I=w[b+2];f.push(N,A,A,I,I,N)}}else if(p!==void 0){const w=p.array;v=p.version;for(let b=0,M=w.length/3-1;b<M;b+=3){const N=b+0,A=b+1,I=b+2;f.push(N,A,A,I,I,N)}}else return;const m=new($d(f)?nf:tf)(f,1);m.version=v;const g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function f1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,n,1)}function u(f,d,p,v){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let g=0;for(let w=0;w<p;w++)g+=d[w]*v[w];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function p1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function m1(i,e,t){const n=new WeakMap,s=new gt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let x=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let M=a.attributes.position.count*b,N=1;M>e.maxTextureSize&&(N=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*N*4*u),I=new Jd(A,M,N,u);I.type=Gn,I.needsUpdate=!0;const D=b*4;for(let y=0;y<u;y++){const S=m[y],_=g[y],T=w[y],C=M*N*4*y;for(let E=0;E<S.count;E++){const O=E*D;d===!0&&(s.fromBufferAttribute(S,E),A[C+O+0]=s.x,A[C+O+1]=s.y,A[C+O+2]=s.z,A[C+O+3]=0),p===!0&&(s.fromBufferAttribute(_,E),A[C+O+4]=s.x,A[C+O+5]=s.y,A[C+O+6]=s.z,A[C+O+7]=0),v===!0&&(s.fromBufferAttribute(T,E),A[C+O+8]=s.x,A[C+O+9]=s.y,A[C+O+10]=s.z,A[C+O+11]=T.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new Ue(M,N)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function g1(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class cf extends Wt{constructor(e,t,n,s,r,o,a,c,l,h=Ys){if(h!==Ys&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ys&&(n=ds),n===void 0&&h===nr&&(n=tr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const lf=new Wt,Zh=new cf(1,1),hf=new Jd,uf=new nm,df=new of,Jh=[],Qh=[],eu=new Float32Array(16),tu=new Float32Array(9),nu=new Float32Array(4);function dr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Jh[s];if(r===void 0&&(r=new Float32Array(s),Jh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ma(i,e){let t=Qh[e];t===void 0&&(t=new Int32Array(e),Qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function v1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function x1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function y1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function M1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;nu.set(n),i.uniformMatrix2fv(this.addr,!1,nu),qt(t,n)}}function b1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;tu.set(n),i.uniformMatrix3fv(this.addr,!1,tu),qt(t,n)}}function S1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;eu.set(n),i.uniformMatrix4fv(this.addr,!1,eu),qt(t,n)}}function w1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function E1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function T1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function A1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function R1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function C1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function L1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function P1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function I1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zh.compareFunction=Kd,r=Zh):r=lf,t.setTexture2D(e||r,s)}function D1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||uf,s)}function U1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||df,s)}function N1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hf,s)}function F1(i){switch(i){case 5126:return v1;case 35664:return _1;case 35665:return x1;case 35666:return y1;case 35674:return M1;case 35675:return b1;case 35676:return S1;case 5124:case 35670:return w1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return L1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return N1}}function O1(i,e){i.uniform1fv(this.addr,e)}function k1(i,e){const t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function B1(i,e){const t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function z1(i,e){const t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function H1(i,e){const t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V1(i,e){const t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function G1(i,e){const t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function W1(i,e){i.uniform1iv(this.addr,e)}function X1(i,e){i.uniform2iv(this.addr,e)}function q1(i,e){i.uniform3iv(this.addr,e)}function Y1(i,e){i.uniform4iv(this.addr,e)}function j1(i,e){i.uniform1uiv(this.addr,e)}function K1(i,e){i.uniform2uiv(this.addr,e)}function $1(i,e){i.uniform3uiv(this.addr,e)}function Z1(i,e){i.uniform4uiv(this.addr,e)}function J1(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||lf,r[o])}function Q1(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||uf,r[o])}function ev(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||df,r[o])}function tv(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hf,r[o])}function nv(i){switch(i){case 5126:return O1;case 35664:return k1;case 35665:return B1;case 35666:return z1;case 35674:return H1;case 35675:return V1;case 35676:return G1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return j1;case 36294:return K1;case 36295:return $1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}class iv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F1(t.type)}}class sv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nv(t.type)}}class rv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const tc=/(\w+)(\])?(\[|\.)?/g;function iu(i,e){i.seq.push(e),i.map[e.id]=e}function ov(i,e,t){const n=i.name,s=n.length;for(tc.lastIndex=0;;){const r=tc.exec(n),o=tc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){iu(t,l===void 0?new iv(a,i,e):new sv(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new rv(a),iu(t,u)),t=u}}}class ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ov(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function su(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const av=37297;let cv=0;function lv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ru=new tt;function hv(i){lt._getMatrix(ru,lt.workingColorSpace,i);const e=`mat3( ${ru.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ou(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+lv(i.getShaderSource(e),o)}else return s}function uv(i,e){const t=hv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dv(i,e){let t;switch(e){case dp:t="Linear";break;case fp:t="Reinhard";break;case pp:t="Cineon";break;case mp:t="ACESFilmic";break;case vp:t="AgX";break;case _p:t="Neutral";break;case gp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ro=new W;function fv(){lt.getLuminanceCoefficients(Ro);const i=Ro.x.toFixed(4),e=Ro.y.toFixed(4),t=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function mv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Fr(i){return i!==""}function au(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(vv,xv)}const _v=new Map;function xv(i,e){let t=it[e];if(t===void 0){const n=_v.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ml(t)}const yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(i){return i.replace(yv,Mv)}function Mv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function Sv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function Ev(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fd:e="ENVMAP_BLENDING_MULTIPLY";break;case hp:e="ENVMAP_BLENDING_MIX";break;case up:e="ENVMAP_BLENDING_ADD";break}return e}function Tv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Av(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=bv(t),l=Sv(t),h=wv(t),u=Ev(t),f=Tv(t),d=pv(t),p=mv(r),v=s.createProgram();let m,g,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fr).join(`
`),g.length>0&&(g+=`
`)):(m=[hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),g=[hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?it.tonemapping_pars_fragment:"",t.toneMapping!==qi?dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,uv("linearToOutputTexel",t.outputColorSpace),fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),o=ml(o),o=au(o,t),o=cu(o,t),a=ml(a),a=au(a,t),a=cu(a,t),o=lu(o),a=lu(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=w+m+o,M=w+g+a,N=su(s,s.VERTEX_SHADER,b),A=su(s,s.FRAGMENT_SHADER,M);s.attachShader(v,N),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(S){if(i.debug.checkShaderErrors){const _=s.getProgramInfoLog(v).trim(),T=s.getShaderInfoLog(N).trim(),C=s.getShaderInfoLog(A).trim();let E=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(E=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,N,A);else{const B=ou(s,N,"vertex"),H=ou(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+_+`
`+B+`
`+H)}else _!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_):(T===""||C==="")&&(O=!1);O&&(S.diagnostics={runnable:E,programLog:_,vertexShader:{log:T,prefix:m},fragmentShader:{log:C,prefix:g}})}s.deleteShader(N),s.deleteShader(A),D=new ea(s,v),x=gv(s,v)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let x;this.getAttributes=function(){return x===void 0&&I(this),x};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,av)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=A,this}let Rv=0;class Cv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lv(e),t.set(e,n)),n}}class Lv{constructor(e){this.id=Rv++,this.code=e,this.usedTimes=0}}function Pv(i,e,t,n,s,r,o){const a=new Qd,c=new Cv,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,S,_,T){const C=_.fog,E=T.geometry,O=x.isMeshStandardMaterial?_.environment:null,B=(x.isMeshStandardMaterial?t:e).get(x.envMap||O),H=B&&B.mapping===va?B.image.height:null,Z=p[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const le=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ie=le!==void 0?le.length:0;let ce=0;E.morphAttributes.position!==void 0&&(ce=1),E.morphAttributes.normal!==void 0&&(ce=2),E.morphAttributes.color!==void 0&&(ce=3);let De,j,re,se;if(Z){const Je=$n[Z];De=Je.vertexShader,j=Je.fragmentShader}else De=x.vertexShader,j=x.fragmentShader,c.update(x),re=c.getVertexShaderID(x),se=c.getFragmentShaderID(x);const J=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Te=T.isInstancedMesh===!0,Q=T.isBatchedMesh===!0,ae=!!x.map,ve=!!x.matcap,ye=!!B,V=!!x.aoMap,Ne=!!x.lightMap,pe=!!x.bumpMap,Ce=!!x.normalMap,we=!!x.displacementMap,Be=!!x.emissiveMap,Le=!!x.metalnessMap,F=!!x.roughnessMap,L=x.anisotropy>0,te=x.clearcoat>0,me=x.dispersion>0,he=x.iridescence>0,fe=x.sheen>0,Oe=x.transmission>0,Ae=L&&!!x.anisotropyMap,Ie=te&&!!x.clearcoatMap,Ve=te&&!!x.clearcoatNormalMap,P=te&&!!x.clearcoatRoughnessMap,X=he&&!!x.iridescenceMap,Y=he&&!!x.iridescenceThicknessMap,K=fe&&!!x.sheenColorMap,ee=fe&&!!x.sheenRoughnessMap,Me=!!x.specularMap,oe=!!x.specularColorMap,de=!!x.specularIntensityMap,z=Oe&&!!x.transmissionMap,_e=Oe&&!!x.thicknessMap,ne=!!x.gradientMap,ue=!!x.alphaMap,xe=x.alphaTest>0,Ee=!!x.alphaHash,Ge=!!x.extensions;let Xe=qi;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const at={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:j,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Q,batchingColor:Q&&T._colorsTexture!==null,instancing:Te,instancingColor:Te&&T.instanceColor!==null,instancingMorph:Te&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:fn,alphaToCoverage:!!x.alphaToCoverage,map:ae,matcap:ve,envMap:ye,envMapMode:ye&&B.mapping,envMapCubeUVHeight:H,aoMap:V,lightMap:Ne,bumpMap:pe,normalMap:Ce,displacementMap:f&&we,emissiveMap:Be,normalMapObjectSpace:Ce&&x.normalMapType===wp,normalMapTangentSpace:Ce&&x.normalMapType===_a,metalnessMap:Le,roughnessMap:F,anisotropy:L,anisotropyMap:Ae,clearcoat:te,clearcoatMap:Ie,clearcoatNormalMap:Ve,clearcoatRoughnessMap:P,dispersion:me,iridescence:he,iridescenceMap:X,iridescenceThicknessMap:Y,sheen:fe,sheenColorMap:K,sheenRoughnessMap:ee,specularMap:Me,specularColorMap:oe,specularIntensityMap:de,transmission:Oe,transmissionMap:z,thicknessMap:_e,gradientMap:ne,opaque:x.transparent===!1&&x.blending===qs&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:xe,alphaHash:Ee,combine:x.combine,mapUv:ae&&v(x.map.channel),aoMapUv:V&&v(x.aoMap.channel),lightMapUv:Ne&&v(x.lightMap.channel),bumpMapUv:pe&&v(x.bumpMap.channel),normalMapUv:Ce&&v(x.normalMap.channel),displacementMapUv:we&&v(x.displacementMap.channel),emissiveMapUv:Be&&v(x.emissiveMap.channel),metalnessMapUv:Le&&v(x.metalnessMap.channel),roughnessMapUv:F&&v(x.roughnessMap.channel),anisotropyMapUv:Ae&&v(x.anisotropyMap.channel),clearcoatMapUv:Ie&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:K&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&v(x.sheenRoughnessMap.channel),specularMapUv:Me&&v(x.specularMap.channel),specularColorMapUv:oe&&v(x.specularColorMap.channel),specularIntensityMapUv:de&&v(x.specularIntensityMap.channel),transmissionMapUv:z&&v(x.transmissionMap.channel),thicknessMapUv:_e&&v(x.thicknessMap.channel),alphaMapUv:ue&&v(x.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Ce||L),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!E.attributes.uv&&(ae||ue),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:T.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ce,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ae&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Kt,flipSided:x.side===Jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ge&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&x.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function g(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const S in x.defines)y.push(S),y.push(x.defines[S]);return x.isRawShaderMaterial===!1&&(w(y,x),b(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function w(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function b(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){const y=p[x.type];let S;if(y){const _=$n[y];S=pm.clone(_.uniforms)}else S=x.uniforms;return S}function N(x,y){let S;for(let _=0,T=h.length;_<T;_++){const C=h[_];if(C.cacheKey===y){S=C,++S.usedTimes;break}}return S===void 0&&(S=new Av(i,y,x,r),h.push(S)),S}function A(x){if(--x.usedTimes===0){const y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function I(x){c.remove(x)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:M,acquireProgram:N,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:D}}function Iv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Dv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function uu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function du(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,p,v,m){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:m},i[e]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=v,g.group=m),e++,g}function a(u,f,d,p,v,m){const g=o(u,f,d,p,v,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(u,f,d,p,v,m){const g=o(u,f,d,p,v,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function l(u,f){t.length>1&&t.sort(u||Dv),n.length>1&&n.sort(f||uu),s.length>1&&s.sort(f||uu)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Uv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new du,i.set(n,[o])):s>=r.length?(o=new du,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new We};break;case"SpotLight":t={position:new W,direction:new W,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Fv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ov=0;function kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bv(i){const e=new Nv,t=Fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const s=new W,r=new $e,o=new $e;function a(l){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,w=0,b=0,M=0,N=0,A=0,I=0;l.sort(kv);for(let x=0,y=l.length;x<y;x++){const S=l[x],_=S.color,T=S.intensity,C=S.distance,E=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=_.r*T,u+=_.g*T,f+=_.b*T;else if(S.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(S.sh.coefficients[O],T);I++}else if(S.isDirectionalLight){const O=e.get(S);if(O.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const B=S.shadow,H=t.get(S);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=E,n.directionalShadowMatrix[d]=S.shadow.matrix,w++}n.directional[d]=O,d++}else if(S.isSpotLight){const O=e.get(S);O.position.setFromMatrixPosition(S.matrixWorld),O.color.copy(_).multiplyScalar(T),O.distance=C,O.coneCos=Math.cos(S.angle),O.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),O.decay=S.decay,n.spot[v]=O;const B=S.shadow;if(S.map&&(n.spotLightMap[N]=S.map,N++,B.updateMatrices(S),S.castShadow&&A++),n.spotLightMatrix[v]=B.matrix,S.castShadow){const H=t.get(S);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=E,M++}v++}else if(S.isRectAreaLight){const O=e.get(S);O.color.copy(_).multiplyScalar(T),O.halfWidth.set(S.width*.5,0,0),O.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=O,m++}else if(S.isPointLight){const O=e.get(S);if(O.color.copy(S.color).multiplyScalar(S.intensity),O.distance=S.distance,O.decay=S.decay,S.castShadow){const B=S.shadow,H=t.get(S);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=E,n.pointShadowMatrix[p]=S.shadow.matrix,b++}n.point[p]=O,p++}else if(S.isHemisphereLight){const O=e.get(S);O.skyColor.copy(S.color).multiplyScalar(T),O.groundColor.copy(S.groundColor).multiplyScalar(T),n.hemi[g]=O,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==d||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==g||D.numDirectionalShadows!==w||D.numPointShadows!==b||D.numSpotShadows!==M||D.numSpotMaps!==N||D.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+N-A,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,D.directionalLength=d,D.pointLength=p,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=g,D.numDirectionalShadows=w,D.numPointShadows=b,D.numSpotShadows=M,D.numSpotMaps=N,D.numLightProbes=I,n.version=Ov++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0;const m=h.matrixWorldInverse;for(let g=0,w=l.length;g<w;g++){const b=l[g];if(b.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const M=n.rectArea[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function fu(i){const e=new Bv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function zv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new fu(i),e.set(s,[a])):r>=o.length?(a=new fu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Hv extends En{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vv extends En{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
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
}`;function Xv(i,e,t){let n=new Ol;const s=new Ue,r=new Ue,o=new gt,a=new Hv({depthPacking:Sp}),c=new Vv,l={},h=t.maxTextureSize,u={[Mi]:Jt,[Jt]:Mi,[Kt]:Kt},f=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Gv,fragmentShader:Wv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Pt;p.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nd;let g=this.type;this.render=function(A,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const x=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),_=i.state;_.setBlending(Xi),_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);const T=g!==di&&this.type===di,C=g===di&&this.type!==di;for(let E=0,O=A.length;E<O;E++){const B=A[E],H=B.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const Z=H.getFrameExtents();if(s.multiply(Z),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y)),H.map===null||T===!0||C===!0){const ie=this.type!==di?{minFilter:dn,magFilter:dn}:{};H.map!==null&&H.map.dispose(),H.map=new fs(s.x,s.y,ie),H.map.texture.name=B.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const le=H.getViewportCount();for(let ie=0;ie<le;ie++){const ce=H.getViewport(ie);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),_.viewport(o),H.updateMatrices(B,ie),n=H.getFrustum(),M(I,D,H.camera,B,this.type)}H.isPointLightShadow!==!0&&this.type===di&&w(H,D),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(x,y,S)};function w(A,I){const D=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fs(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,D,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,D,d,v,null)}function b(A,I,D,x){let y=null;const S=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)y=S;else if(y=D.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const _=y.uuid,T=I.uuid;let C=l[_];C===void 0&&(C={},l[_]=C);let E=C[T];E===void 0&&(E=y.clone(),C[T]=E,I.addEventListener("dispose",N)),y=E}if(y.visible=I.visible,y.wireframe=I.wireframe,x===di?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const _=i.properties.get(y);_.light=D}return y}function M(A,I,D,x,y){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===di)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const T=e.update(A),C=A.material;if(Array.isArray(C)){const E=T.groups;for(let O=0,B=E.length;O<B;O++){const H=E[O],Z=C[H.materialIndex];if(Z&&Z.visible){const le=b(A,Z,x,y);A.onBeforeShadow(i,A,I,D,T,le,H),i.renderBufferDirect(D,null,T,le,A,H),A.onAfterShadow(i,A,I,D,T,le,H)}}}else if(C.visible){const E=b(A,C,x,y);A.onBeforeShadow(i,A,I,D,T,E,null),i.renderBufferDirect(D,null,T,E,A,null),A.onAfterShadow(i,A,I,D,T,E,null)}}const _=A.children;for(let T=0,C=_.length;T<C;T++)M(_[T],I,D,x,y)}function N(A){A.target.removeEventListener("dispose",N);for(const D in l){const x=l[D],y=A.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const qv={[Ic]:Dc,[Uc]:Oc,[Nc]:kc,[Js]:Fc,[Dc]:Ic,[Oc]:Uc,[kc]:Nc,[Fc]:Js};function Yv(i,e){function t(){let z=!1;const _e=new gt;let ne=null;const ue=new gt(0,0,0,0);return{setMask:function(xe){ne!==xe&&!z&&(i.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){z=xe},setClear:function(xe,Ee,Ge,Xe,at){at===!0&&(xe*=Xe,Ee*=Xe,Ge*=Xe),_e.set(xe,Ee,Ge,Xe),ue.equals(_e)===!1&&(i.clearColor(xe,Ee,Ge,Xe),ue.copy(_e))},reset:function(){z=!1,ne=null,ue.set(-1,0,0,0)}}}function n(){let z=!1,_e=!1,ne=null,ue=null,xe=null;return{setReversed:function(Ee){if(_e!==Ee){const Ge=e.get("EXT_clip_control");_e?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const Xe=xe;xe=null,this.setClear(Xe)}_e=Ee},getReversed:function(){return _e},setTest:function(Ee){Ee?J(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Ee){ne!==Ee&&!z&&(i.depthMask(Ee),ne=Ee)},setFunc:function(Ee){if(_e&&(Ee=qv[Ee]),ue!==Ee){switch(Ee){case Ic:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Oc:i.depthFunc(i.GREATER);break;case kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Ee}},setLocked:function(Ee){z=Ee},setClear:function(Ee){xe!==Ee&&(_e&&(Ee=1-Ee),i.clearDepth(Ee),xe=Ee)},reset:function(){z=!1,ne=null,ue=null,xe=null,_e=!1}}}function s(){let z=!1,_e=null,ne=null,ue=null,xe=null,Ee=null,Ge=null,Xe=null,at=null;return{setTest:function(Je){z||(Je?J(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(Je){_e!==Je&&!z&&(i.stencilMask(Je),_e=Je)},setFunc:function(Je,ct,Lt){(ne!==Je||ue!==ct||xe!==Lt)&&(i.stencilFunc(Je,ct,Lt),ne=Je,ue=ct,xe=Lt)},setOp:function(Je,ct,Lt){(Ee!==Je||Ge!==ct||Xe!==Lt)&&(i.stencilOp(Je,ct,Lt),Ee=Je,Ge=ct,Xe=Lt)},setLocked:function(Je){z=Je},setClear:function(Je){at!==Je&&(i.clearStencil(Je),at=Je)},reset:function(){z=!1,_e=null,ne=null,ue=null,xe=null,Ee=null,Ge=null,Xe=null,at=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,m=null,g=null,w=null,b=null,M=null,N=null,A=null,I=new We(0,0,0),D=0,x=!1,y=null,S=null,_=null,T=null,C=null;const E=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,B=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=B>=1):H.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=B>=2);let Z=null,le={};const ie=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),De=new gt().fromArray(ie),j=new gt().fromArray(ce);function re(z,_e,ne,ue){const xe=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(z,Ee),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ne;Ge++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(_e+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Ee}const se={};se[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Js),pe(!1),Ce(ph),J(i.CULL_FACE),V(Xi);function J(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ge(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Te(z,_e){return u[z]!==_e?(i.bindFramebuffer(z,_e),u[z]=_e,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function Q(z,_e){let ne=d,ue=!1;if(z){ne=f.get(_e),ne===void 0&&(ne=[],f.set(_e,ne));const xe=z.textures;if(ne.length!==xe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ge=xe.length;Ee<Ge;Ee++)ne[Ee]=i.COLOR_ATTACHMENT0+Ee;ne.length=xe.length,ue=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ue=!0);ue&&i.drawBuffers(ne)}function ae(z){return p!==z?(i.useProgram(z),p=z,!0):!1}const ve={[cs]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[jf]:i.FUNC_REVERSE_SUBTRACT};ve[Kf]=i.MIN,ve[$f]=i.MAX;const ye={[Zf]:i.ZERO,[Jf]:i.ONE,[Qf]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[rp]:i.SRC_ALPHA_SATURATE,[ip]:i.DST_COLOR,[tp]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[ap]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[lp]:i.ONE_MINUS_CONSTANT_ALPHA};function V(z,_e,ne,ue,xe,Ee,Ge,Xe,at,Je){if(z===Xi){v===!0&&(ge(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),z!==qf){if(z!==m||Je!==x){if((g!==cs||M!==cs)&&(i.blendEquation(i.FUNC_ADD),g=cs,M=cs),Je)switch(z){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,b=null,N=null,A=null,I.set(0,0,0),D=0,m=z,x=Je}return}xe=xe||_e,Ee=Ee||ne,Ge=Ge||ue,(_e!==g||xe!==M)&&(i.blendEquationSeparate(ve[_e],ve[xe]),g=_e,M=xe),(ne!==w||ue!==b||Ee!==N||Ge!==A)&&(i.blendFuncSeparate(ye[ne],ye[ue],ye[Ee],ye[Ge]),w=ne,b=ue,N=Ee,A=Ge),(Xe.equals(I)===!1||at!==D)&&(i.blendColor(Xe.r,Xe.g,Xe.b,at),I.copy(Xe),D=at),m=z,x=!1}function Ne(z,_e){z.side===Kt?ge(i.CULL_FACE):J(i.CULL_FACE);let ne=z.side===Jt;_e&&(ne=!ne),pe(ne),z.blending===qs&&z.transparent===!1?V(Xi):V(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const ue=z.stencilWrite;a.setTest(ue),ue&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Be(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function Ce(z){z!==Gf?(J(i.CULL_FACE),z!==S&&(z===ph?i.cullFace(i.BACK):z===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),S=z}function we(z){z!==_&&(O&&i.lineWidth(z),_=z)}function Be(z,_e,ne){z?(J(i.POLYGON_OFFSET_FILL),(T!==_e||C!==ne)&&(i.polygonOffset(_e,ne),T=_e,C=ne)):ge(i.POLYGON_OFFSET_FILL)}function Le(z){z?J(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function F(z){z===void 0&&(z=i.TEXTURE0+E-1),Z!==z&&(i.activeTexture(z),Z=z)}function L(z,_e,ne){ne===void 0&&(Z===null?ne=i.TEXTURE0+E-1:ne=Z);let ue=le[ne];ue===void 0&&(ue={type:void 0,texture:void 0},le[ne]=ue),(ue.type!==z||ue.texture!==_e)&&(Z!==ne&&(i.activeTexture(ne),Z=ne),i.bindTexture(z,_e||se[z]),ue.type=z,ue.texture=_e)}function te(){const z=le[Z];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function me(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function P(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(z){De.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),De.copy(z))}function ee(z){j.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function Me(z,_e){let ne=l.get(_e);ne===void 0&&(ne=new WeakMap,l.set(_e,ne));let ue=ne.get(z);ue===void 0&&(ue=i.getUniformBlockIndex(_e,z.name),ne.set(z,ue))}function oe(z,_e){const ue=l.get(_e).get(z);c.get(_e)!==ue&&(i.uniformBlockBinding(_e,ue,z.__bindingPointIndex),c.set(_e,ue))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,le={},u={},f=new WeakMap,d=[],p=null,v=!1,m=null,g=null,w=null,b=null,M=null,N=null,A=null,I=new We(0,0,0),D=0,x=!1,y=null,S=null,_=null,T=null,C=null,De.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ge,bindFramebuffer:Te,drawBuffers:Q,useProgram:ae,setBlending:V,setMaterial:Ne,setFlipSided:pe,setCullFace:Ce,setLineWidth:we,setPolygonOffset:Be,setScissorTest:Le,activeTexture:F,bindTexture:L,unbindTexture:te,compressedTexImage2D:me,compressedTexImage3D:he,texImage2D:X,texImage3D:Y,updateUBOMapping:Me,uniformBlockBinding:oe,texStorage2D:Ve,texStorage3D:P,texSubImage2D:fe,texSubImage3D:Oe,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Ie,scissor:K,viewport:ee,reset:de}}function pu(i,e,t,n){const s=jv(n);switch(t){case Vd:return i*e;case Wd:return i*e;case Xd:return i*e*2;case hr:return i*e/s.components*s.byteLength;case Il:return i*e/s.components*s.byteLength;case qd:return i*e*2/s.components*s.byteLength;case Dl:return i*e*2/s.components*s.byteLength;case Gd:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case Ul:return i*e*4/s.components*s.byteLength;case Ko:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:case Wc:return Math.max(i,16)*Math.max(e,8)/4;case Hc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qo:case cl:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yd:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jv(i){switch(i){case bi:case Bd:return{byteLength:1,components:1};case $r:case zd:case io:return{byteLength:2,components:1};case Ll:case Pl:return{byteLength:2,components:4};case ds:case Cl:case Gn:return{byteLength:4,components:1};case Hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Kv(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ue,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,L){return d?new OffscreenCanvas(F,L):Qr("canvas")}function v(F,L,te){let me=1;const he=Le(F);if((he.width>te||he.height>te)&&(me=te/Math.max(he.width,he.height)),me<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const fe=Math.floor(me*he.width),Oe=Math.floor(me*he.height);u===void 0&&(u=p(fe,Oe));const Ae=L?p(fe,Oe):u;return Ae.width=fe,Ae.height=Oe,Ae.getContext("2d").drawImage(F,0,0,fe,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+fe+"x"+Oe+")."),Ae}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),F;return F}function m(F){return F.generateMipmaps}function g(F){i.generateMipmap(F)}function w(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(F,L,te,me,he=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let fe=L;if(L===i.RED&&(te===i.FLOAT&&(fe=i.R32F),te===i.HALF_FLOAT&&(fe=i.R16F),te===i.UNSIGNED_BYTE&&(fe=i.R8)),L===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(fe=i.R8UI),te===i.UNSIGNED_SHORT&&(fe=i.R16UI),te===i.UNSIGNED_INT&&(fe=i.R32UI),te===i.BYTE&&(fe=i.R8I),te===i.SHORT&&(fe=i.R16I),te===i.INT&&(fe=i.R32I)),L===i.RG&&(te===i.FLOAT&&(fe=i.RG32F),te===i.HALF_FLOAT&&(fe=i.RG16F),te===i.UNSIGNED_BYTE&&(fe=i.RG8)),L===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(fe=i.RG8UI),te===i.UNSIGNED_SHORT&&(fe=i.RG16UI),te===i.UNSIGNED_INT&&(fe=i.RG32UI),te===i.BYTE&&(fe=i.RG8I),te===i.SHORT&&(fe=i.RG16I),te===i.INT&&(fe=i.RG32I)),L===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),te===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),te===i.UNSIGNED_INT&&(fe=i.RGB32UI),te===i.BYTE&&(fe=i.RGB8I),te===i.SHORT&&(fe=i.RGB16I),te===i.INT&&(fe=i.RGB32I)),L===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),te===i.UNSIGNED_INT&&(fe=i.RGBA32UI),te===i.BYTE&&(fe=i.RGBA8I),te===i.SHORT&&(fe=i.RGBA16I),te===i.INT&&(fe=i.RGBA32I)),L===i.RGB&&te===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),L===i.RGBA){const Oe=he?xa:lt.getTransfer(me);te===i.FLOAT&&(fe=i.RGBA32F),te===i.HALF_FLOAT&&(fe=i.RGBA16F),te===i.UNSIGNED_BYTE&&(fe=Oe===wt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function M(F,L){let te;return F?L===null||L===ds||L===tr?te=i.DEPTH24_STENCIL8:L===Gn?te=i.DEPTH32F_STENCIL8:L===$r&&(te=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ds||L===tr?te=i.DEPTH_COMPONENT24:L===Gn?te=i.DEPTH_COMPONENT32F:L===$r&&(te=i.DEPTH_COMPONENT16),te}function N(F,L){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==dn&&F.minFilter!==wn?Math.log2(Math.max(L.width,L.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?L.mipmaps.length:1}function A(F){const L=F.target;L.removeEventListener("dispose",A),D(L),L.isVideoTexture&&h.delete(L)}function I(F){const L=F.target;L.removeEventListener("dispose",I),y(L)}function D(F){const L=n.get(F);if(L.__webglInit===void 0)return;const te=F.source,me=f.get(te);if(me){const he=me[L.__cacheKey];he.usedTimes--,he.usedTimes===0&&x(F),Object.keys(me).length===0&&f.delete(te)}n.remove(F)}function x(F){const L=n.get(F);i.deleteTexture(L.__webglTexture);const te=F.source,me=f.get(te);delete me[L.__cacheKey],o.memory.textures--}function y(F){const L=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(L.__webglFramebuffer[me]))for(let he=0;he<L.__webglFramebuffer[me].length;he++)i.deleteFramebuffer(L.__webglFramebuffer[me][he]);else i.deleteFramebuffer(L.__webglFramebuffer[me]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[me])}else{if(Array.isArray(L.__webglFramebuffer))for(let me=0;me<L.__webglFramebuffer.length;me++)i.deleteFramebuffer(L.__webglFramebuffer[me]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let me=0;me<L.__webglColorRenderbuffer.length;me++)L.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[me]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const te=F.textures;for(let me=0,he=te.length;me<he;me++){const fe=n.get(te[me]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(te[me])}n.remove(F)}let S=0;function _(){S=0}function T(){const F=S;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),S+=1,F}function C(F){const L=[];return L.push(F.wrapS),L.push(F.wrapT),L.push(F.wrapR||0),L.push(F.magFilter),L.push(F.minFilter),L.push(F.anisotropy),L.push(F.internalFormat),L.push(F.format),L.push(F.type),L.push(F.generateMipmaps),L.push(F.premultiplyAlpha),L.push(F.flipY),L.push(F.unpackAlignment),L.push(F.colorSpace),L.join()}function E(F,L){const te=n.get(F);if(F.isVideoTexture&&we(F),F.isRenderTargetTexture===!1&&F.version>0&&te.__version!==F.version){const me=F.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(te,F,L);return}}t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+L)}function O(F,L){const te=n.get(F);if(F.version>0&&te.__version!==F.version){j(te,F,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+L)}function B(F,L){const te=n.get(F);if(F.version>0&&te.__version!==F.version){j(te,F,L);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+L)}function H(F,L){const te=n.get(F);if(F.version>0&&te.__version!==F.version){re(te,F,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+L)}const Z={[us]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},le={[dn]:i.NEAREST,[kd]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},ie={[Ep]:i.NEVER,[Pp]:i.ALWAYS,[Tp]:i.LESS,[Kd]:i.LEQUAL,[Ap]:i.EQUAL,[Lp]:i.GEQUAL,[Rp]:i.GREATER,[Cp]:i.NOTEQUAL};function ce(F,L){if(L.type===Gn&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===wn||L.magFilter===jo||L.magFilter===Ur||L.magFilter===vi||L.minFilter===wn||L.minFilter===jo||L.minFilter===Ur||L.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Z[L.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Z[L.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Z[L.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,le[L.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,le[L.minFilter]),L.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ie[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===dn||L.minFilter!==Ur&&L.minFilter!==vi||L.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function De(F,L){let te=!1;F.__webglInit===void 0&&(F.__webglInit=!0,L.addEventListener("dispose",A));const me=L.source;let he=f.get(me);he===void 0&&(he={},f.set(me,he));const fe=C(L);if(fe!==F.__cacheKey){he[fe]===void 0&&(he[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),he[fe].usedTimes++;const Oe=he[F.__cacheKey];Oe!==void 0&&(he[F.__cacheKey].usedTimes--,Oe.usedTimes===0&&x(L)),F.__cacheKey=fe,F.__webglTexture=he[fe].texture}return te}function j(F,L,te){let me=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(me=i.TEXTURE_3D);const he=De(F,L),fe=L.source;t.bindTexture(me,F.__webglTexture,i.TEXTURE0+te);const Oe=n.get(fe);if(fe.version!==Oe.__version||he===!0){t.activeTexture(i.TEXTURE0+te);const Ae=lt.getPrimaries(lt.workingColorSpace),Ie=L.colorSpace===ki?null:lt.getPrimaries(L.colorSpace),Ve=L.colorSpace===ki||Ae===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let P=v(L.image,!1,s.maxTextureSize);P=Be(L,P);const X=r.convert(L.format,L.colorSpace),Y=r.convert(L.type);let K=b(L.internalFormat,X,Y,L.colorSpace,L.isVideoTexture);ce(me,L);let ee;const Me=L.mipmaps,oe=L.isVideoTexture!==!0,de=Oe.__version===void 0||he===!0,z=fe.dataReady,_e=N(L,P);if(L.isDepthTexture)K=M(L.format===nr,L.type),de&&(oe?t.texStorage2D(i.TEXTURE_2D,1,K,P.width,P.height):t.texImage2D(i.TEXTURE_2D,0,K,P.width,P.height,0,X,Y,null));else if(L.isDataTexture)if(Me.length>0){oe&&de&&t.texStorage2D(i.TEXTURE_2D,_e,K,Me[0].width,Me[0].height);for(let ne=0,ue=Me.length;ne<ue;ne++)ee=Me[ne],oe?z&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ee.width,ee.height,X,Y,ee.data):t.texImage2D(i.TEXTURE_2D,ne,K,ee.width,ee.height,0,X,Y,ee.data);L.generateMipmaps=!1}else oe?(de&&t.texStorage2D(i.TEXTURE_2D,_e,K,P.width,P.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,X,Y,P.data)):t.texImage2D(i.TEXTURE_2D,0,K,P.width,P.height,0,X,Y,P.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){oe&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,K,Me[0].width,Me[0].height,P.depth);for(let ne=0,ue=Me.length;ne<ue;ne++)if(ee=Me[ne],L.format!==Dn)if(X!==null)if(oe){if(z)if(L.layerUpdates.size>0){const xe=pu(ee.width,ee.height,L.format,L.type);for(const Ee of L.layerUpdates){const Ge=ee.data.subarray(Ee*xe/ee.data.BYTES_PER_ELEMENT,(Ee+1)*xe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ee,ee.width,ee.height,1,X,Ge)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ee.width,ee.height,P.depth,X,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,K,ee.width,ee.height,P.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ee.width,ee.height,P.depth,X,Y,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,K,ee.width,ee.height,P.depth,0,X,Y,ee.data)}else{oe&&de&&t.texStorage2D(i.TEXTURE_2D,_e,K,Me[0].width,Me[0].height);for(let ne=0,ue=Me.length;ne<ue;ne++)ee=Me[ne],L.format!==Dn?X!==null?oe?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,ee.width,ee.height,X,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,K,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?z&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ee.width,ee.height,X,Y,ee.data):t.texImage2D(i.TEXTURE_2D,ne,K,ee.width,ee.height,0,X,Y,ee.data)}else if(L.isDataArrayTexture)if(oe){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,K,P.width,P.height,P.depth),z)if(L.layerUpdates.size>0){const ne=pu(P.width,P.height,L.format,L.type);for(const ue of L.layerUpdates){const xe=P.data.subarray(ue*ne/P.data.BYTES_PER_ELEMENT,(ue+1)*ne/P.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,P.width,P.height,1,X,Y,xe)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,X,Y,P.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,P.width,P.height,P.depth,0,X,Y,P.data);else if(L.isData3DTexture)oe?(de&&t.texStorage3D(i.TEXTURE_3D,_e,K,P.width,P.height,P.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,X,Y,P.data)):t.texImage3D(i.TEXTURE_3D,0,K,P.width,P.height,P.depth,0,X,Y,P.data);else if(L.isFramebufferTexture){if(de)if(oe)t.texStorage2D(i.TEXTURE_2D,_e,K,P.width,P.height);else{let ne=P.width,ue=P.height;for(let xe=0;xe<_e;xe++)t.texImage2D(i.TEXTURE_2D,xe,K,ne,ue,0,X,Y,null),ne>>=1,ue>>=1}}else if(Me.length>0){if(oe&&de){const ne=Le(Me[0]);t.texStorage2D(i.TEXTURE_2D,_e,K,ne.width,ne.height)}for(let ne=0,ue=Me.length;ne<ue;ne++)ee=Me[ne],oe?z&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,X,Y,ee):t.texImage2D(i.TEXTURE_2D,ne,K,X,Y,ee);L.generateMipmaps=!1}else if(oe){if(de){const ne=Le(P);t.texStorage2D(i.TEXTURE_2D,_e,K,ne.width,ne.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,X,Y,P)}else t.texImage2D(i.TEXTURE_2D,0,K,X,Y,P);m(L)&&g(me),Oe.__version=fe.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}function re(F,L,te){if(L.image.length!==6)return;const me=De(F,L),he=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+te);const fe=n.get(he);if(he.version!==fe.__version||me===!0){t.activeTexture(i.TEXTURE0+te);const Oe=lt.getPrimaries(lt.workingColorSpace),Ae=L.colorSpace===ki?null:lt.getPrimaries(L.colorSpace),Ie=L.colorSpace===ki||Oe===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Ve=L.isCompressedTexture||L.image[0].isCompressedTexture,P=L.image[0]&&L.image[0].isDataTexture,X=[];for(let ue=0;ue<6;ue++)!Ve&&!P?X[ue]=v(L.image[ue],!0,s.maxCubemapSize):X[ue]=P?L.image[ue].image:L.image[ue],X[ue]=Be(L,X[ue]);const Y=X[0],K=r.convert(L.format,L.colorSpace),ee=r.convert(L.type),Me=b(L.internalFormat,K,ee,L.colorSpace),oe=L.isVideoTexture!==!0,de=fe.__version===void 0||me===!0,z=he.dataReady;let _e=N(L,Y);ce(i.TEXTURE_CUBE_MAP,L);let ne;if(Ve){oe&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Me,Y.width,Y.height);for(let ue=0;ue<6;ue++){ne=X[ue].mipmaps;for(let xe=0;xe<ne.length;xe++){const Ee=ne[xe];L.format!==Dn?K!==null?oe?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe,0,0,Ee.width,Ee.height,K,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe,Me,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe,0,0,Ee.width,Ee.height,K,ee,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe,Me,Ee.width,Ee.height,0,K,ee,Ee.data)}}}else{if(ne=L.mipmaps,oe&&de){ne.length>0&&_e++;const ue=Le(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Me,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(P){oe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,X[ue].width,X[ue].height,K,ee,X[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Me,X[ue].width,X[ue].height,0,K,ee,X[ue].data);for(let xe=0;xe<ne.length;xe++){const Ge=ne[xe].image[ue].image;oe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe+1,0,0,Ge.width,Ge.height,K,ee,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe+1,Me,Ge.width,Ge.height,0,K,ee,Ge.data)}}else{oe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,K,ee,X[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Me,K,ee,X[ue]);for(let xe=0;xe<ne.length;xe++){const Ee=ne[xe];oe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe+1,0,0,K,ee,Ee.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe+1,Me,K,ee,Ee.image[ue])}}}m(L)&&g(i.TEXTURE_CUBE_MAP),fe.__version=he.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}function se(F,L,te,me,he,fe){const Oe=r.convert(te.format,te.colorSpace),Ae=r.convert(te.type),Ie=b(te.internalFormat,Oe,Ae,te.colorSpace),Ve=n.get(L),P=n.get(te);if(P.__renderTarget=L,!Ve.__hasExternalTextures){const X=Math.max(1,L.width>>fe),Y=Math.max(1,L.height>>fe);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,fe,Ie,X,Y,L.depth,0,Oe,Ae,null):t.texImage2D(he,fe,Ie,X,Y,0,Oe,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ce(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,he,P.__webglTexture,0,pe(L)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,he,P.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(F,L,te){if(i.bindRenderbuffer(i.RENDERBUFFER,F),L.depthBuffer){const me=L.depthTexture,he=me&&me.isDepthTexture?me.type:null,fe=M(L.stencilBuffer,he),Oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=pe(L);Ce(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,fe,L.width,L.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,fe,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,fe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,F)}else{const me=L.textures;for(let he=0;he<me.length;he++){const fe=me[he],Oe=r.convert(fe.format,fe.colorSpace),Ae=r.convert(fe.type),Ie=b(fe.internalFormat,Oe,Ae,fe.colorSpace),Ve=pe(L);te&&Ce(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Ie,L.width,L.height):Ce(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,Ie,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(F,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=n.get(L.depthTexture);me.__renderTarget=L,(!me.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),E(L.depthTexture,0);const he=me.__webglTexture,fe=pe(L);if(L.depthTexture.format===Ys)Ce(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(L.depthTexture.format===nr)Ce(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Te(F){const L=n.get(F),te=F.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==F.depthTexture){const me=F.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),me){const he=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,me.removeEventListener("dispose",he)};me.addEventListener("dispose",he),L.__depthDisposeCallback=he}L.__boundDepthTexture=me}if(F.depthTexture&&!L.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");ge(L.__webglFramebuffer,F)}else if(te){L.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[me]),L.__webglDepthbuffer[me]===void 0)L.__webglDepthbuffer[me]=i.createRenderbuffer(),J(L.__webglDepthbuffer[me],F,!1);else{const he=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=L.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),J(L.__webglDepthbuffer,F,!1);else{const me=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(F,L,te){const me=n.get(F);L!==void 0&&se(me.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Te(F)}function ae(F){const L=F.texture,te=n.get(F),me=n.get(L);F.addEventListener("dispose",I);const he=F.textures,fe=F.isWebGLCubeRenderTarget===!0,Oe=he.length>1;if(Oe||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=L.version,o.memory.textures++),fe){te.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(L.mipmaps&&L.mipmaps.length>0){te.__webglFramebuffer[Ae]=[];for(let Ie=0;Ie<L.mipmaps.length;Ie++)te.__webglFramebuffer[Ae][Ie]=i.createFramebuffer()}else te.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ae=0;Ae<L.mipmaps.length;Ae++)te.__webglFramebuffer[Ae]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let Ae=0,Ie=he.length;Ae<Ie;Ae++){const Ve=n.get(he[Ae]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Ce(F)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ae=0;Ae<he.length;Ae++){const Ie=he[Ae];te.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[Ae]);const Ve=r.convert(Ie.format,Ie.colorSpace),P=r.convert(Ie.type),X=b(Ie.internalFormat,Ve,P,Ie.colorSpace,F.isXRRenderTarget===!0),Y=pe(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,X,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,te.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),J(te.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),ce(i.TEXTURE_CUBE_MAP,L);for(let Ae=0;Ae<6;Ae++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ie=0;Ie<L.mipmaps.length;Ie++)se(te.__webglFramebuffer[Ae][Ie],F,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ie);else se(te.__webglFramebuffer[Ae],F,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);m(L)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Ae=0,Ie=he.length;Ae<Ie;Ae++){const Ve=he[Ae],P=n.get(Ve);t.bindTexture(i.TEXTURE_2D,P.__webglTexture),ce(i.TEXTURE_2D,Ve),se(te.__webglFramebuffer,F,Ve,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,0),m(Ve)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ae=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,me.__webglTexture),ce(Ae,L),L.mipmaps&&L.mipmaps.length>0)for(let Ie=0;Ie<L.mipmaps.length;Ie++)se(te.__webglFramebuffer[Ie],F,L,i.COLOR_ATTACHMENT0,Ae,Ie);else se(te.__webglFramebuffer,F,L,i.COLOR_ATTACHMENT0,Ae,0);m(L)&&g(Ae),t.unbindTexture()}F.depthBuffer&&Te(F)}function ve(F){const L=F.textures;for(let te=0,me=L.length;te<me;te++){const he=L[te];if(m(he)){const fe=w(F),Oe=n.get(he).__webglTexture;t.bindTexture(fe,Oe),g(fe),t.unbindTexture()}}}const ye=[],V=[];function Ne(F){if(F.samples>0){if(Ce(F)===!1){const L=F.textures,te=F.width,me=F.height;let he=i.COLOR_BUFFER_BIT;const fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(F),Ae=L.length>1;if(Ae)for(let Ie=0;Ie<L.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ie=0;Ie<L.length;Ie++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),Ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ie]);const Ve=n.get(L[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,te,me,0,0,te,me,he,i.NEAREST),c===!0&&(ye.length=0,V.length=0,ye.push(i.COLOR_ATTACHMENT0+Ie),F.depthBuffer&&F.resolveDepthBuffer===!1&&(ye.push(fe),V.push(fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let Ie=0;Ie<L.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ie]);const Ve=n.get(L[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){const L=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function pe(F){return Math.min(s.maxSamples,F.samples)}function Ce(F){const L=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function we(F){const L=o.render.frame;h.get(F)!==L&&(h.set(F,L),F.update())}function Be(F,L){const te=F.colorSpace,me=F.format,he=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||te!==fn&&te!==ki&&(lt.getTransfer(te)===wt?(me!==Dn||he!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),L}function Le(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=_,this.setTexture2D=E,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=H,this.rebindTextures=Q,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ce}function $v(i,e){function t(n,s=ki){let r;const o=lt.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bd)return i.BYTE;if(n===zd)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===io)return i.HALF_FLOAT;if(n===Vd)return i.ALPHA;if(n===Gd)return i.RGB;if(n===Dn)return i.RGBA;if(n===Wd)return i.LUMINANCE;if(n===Xd)return i.LUMINANCE_ALPHA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===hr)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===qd)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Ko||n===$o||n===Zo||n===Jo)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jc||n===Kc||n===$c||n===Zc||n===Jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===cl||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yd||n===hl||n===ul||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Zv extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Un extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jv={type:"move"};class nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`;class t_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Si({vertexShader:Qv,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n_ extends ur{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const v=new t_,m=t.getContextAttributes();let g=null,w=null;const b=[],M=[],N=new Ue;let A=null;const I=new rn;I.viewport=new gt;const D=new rn;D.viewport=new gt;const x=[I,D],y=new Zv;let S=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=b[j];return re===void 0&&(re=new nc,b[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=b[j];return re===void 0&&(re=new nc,b[j]=re),re.getGripSpace()},this.getHand=function(j){let re=b[j];return re===void 0&&(re=new nc,b[j]=re),re.getHandSpace()};function T(j){const re=M.indexOf(j.inputSource);if(re===-1)return;const se=b[re];se!==void 0&&(se.update(j.inputSource,j.frame,l||o),se.dispatchEvent({type:j.type,data:j.inputSource}))}function C(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",E);for(let j=0;j<b.length;j++){const re=M[j];re!==null&&(M[j]=null,b[j].disconnect(re))}S=null,_=null,v.reset(),e.setRenderTarget(g),d=null,f=null,u=null,s=null,w=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",C),s.addEventListener("inputsourceschange",E),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){const re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new fs(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,se=null,J=null;m.depth&&(J=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?nr:Ys,se=m.stencil?tr:ds);const ge={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new fs(f.textureWidth,f.textureHeight,{format:Dn,type:bi,depthTexture:new cf(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function E(j){for(let re=0;re<j.removed.length;re++){const se=j.removed[re],J=M.indexOf(se);J>=0&&(M[J]=null,b[J].disconnect(se))}for(let re=0;re<j.added.length;re++){const se=j.added[re];let J=M.indexOf(se);if(J===-1){for(let Te=0;Te<b.length;Te++)if(Te>=M.length){M.push(se),J=Te;break}else if(M[Te]===null){M[Te]=se,J=Te;break}if(J===-1)break}const ge=b[J];ge&&ge.connect(se)}}const O=new W,B=new W;function H(j,re,se){O.setFromMatrixPosition(re.matrixWorld),B.setFromMatrixPosition(se.matrixWorld);const J=O.distanceTo(B),ge=re.projectionMatrix.elements,Te=se.projectionMatrix.elements,Q=ge[14]/(ge[10]-1),ae=ge[14]/(ge[10]+1),ve=(ge[9]+1)/ge[5],ye=(ge[9]-1)/ge[5],V=(ge[8]-1)/ge[0],Ne=(Te[8]+1)/Te[0],pe=Q*V,Ce=Q*Ne,we=J/(-V+Ne),Be=we*-V;if(re.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Be),j.translateZ(we),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ge[10]===-1)j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Le=Q+we,F=ae+we,L=pe-Be,te=Ce+(J-Be),me=ve*ae/F*Le,he=ye*ae/F*Le;j.projectionMatrix.makePerspective(L,te,me,he,Le,F),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Z(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let re=j.near,se=j.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(se=v.depthFar)),y.near=D.near=I.near=re,y.far=D.far=I.far=se,(S!==y.near||_!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,_=y.far),I.layers.mask=j.layers.mask|2,D.layers.mask=j.layers.mask|4,y.layers.mask=I.layers.mask|D.layers.mask;const J=j.parent,ge=y.cameras;Z(y,J);for(let Te=0;Te<ge.length;Te++)Z(ge[Te],J);ge.length===2?H(y,I,D):y.projectionMatrix.copy(I.projectionMatrix),le(j,y,J)};function le(j,re,se){se===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(se.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ir*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ie=null;function ce(j,re){if(h=re.getViewerPose(l||o),p=re,h!==null){const se=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let J=!1;se.length!==y.cameras.length&&(y.cameras.length=0,J=!0);for(let Te=0;Te<se.length;Te++){const Q=se[Te];let ae=null;if(d!==null)ae=d.getViewport(Q);else{const ye=u.getViewSubImage(f,Q);ae=ye.viewport,Te===0&&(e.setRenderTargetTextures(w,ye.colorTexture,f.ignoreDepthValues?void 0:ye.depthStencilTexture),e.setRenderTarget(w))}let ve=x[Te];ve===void 0&&(ve=new rn,ve.layers.enable(Te),ve.viewport=new gt,x[Te]=ve),ve.matrix.fromArray(Q.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Q.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ae.x,ae.y,ae.width,ae.height),Te===0&&(y.matrix.copy(ve.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),J===!0&&y.cameras.push(ve)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")){const Te=u.getDepthInformation(se[0]);Te&&Te.isValid&&Te.texture&&v.init(e,Te,s.renderState)}}for(let se=0;se<b.length;se++){const J=M[se],ge=b[se];J!==null&&ge!==void 0&&ge.update(J,re,l||o)}ie&&ie(j,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}const De=new af;De.setAnimationLoop(ce),this.setAnimationLoop=function(j){ie=j},this.dispose=function(){}}}const ns=new Nn,i_=new $e;function s_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,sf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,b,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,w,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Jt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Jt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const w=e.get(g),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,ns.copy(M),ns.x*=-1,ns.y*=-1,ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(ns)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,w,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,w){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const w=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){const M=b.program;n.uniformBlockBinding(w,M)}function l(w,b){let M=s[w.id];M===void 0&&(p(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));const N=b.program;n.updateUBOMapping(w,N);const A=e.render.frame;r[w.id]!==A&&(f(w),r[w.id]=A)}function h(w){const b=u();w.__bindingPointIndex=b;const M=i.createBuffer(),N=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,N,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const b=s[w.id],M=w.uniforms,N=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,I=M.length;A<I;A++){const D=Array.isArray(M[A])?M[A]:[M[A]];for(let x=0,y=D.length;x<y;x++){const S=D[x];if(d(S,A,x,N)===!0){const _=S.__offset,T=Array.isArray(S.value)?S.value:[S.value];let C=0;for(let E=0;E<T.length;E++){const O=T[E],B=v(O);typeof O=="number"||typeof O=="boolean"?(S.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,_+C,S.__data)):O.isMatrix3?(S.__data[0]=O.elements[0],S.__data[1]=O.elements[1],S.__data[2]=O.elements[2],S.__data[3]=0,S.__data[4]=O.elements[3],S.__data[5]=O.elements[4],S.__data[6]=O.elements[5],S.__data[7]=0,S.__data[8]=O.elements[6],S.__data[9]=O.elements[7],S.__data[10]=O.elements[8],S.__data[11]=0):(O.toArray(S.__data,C),C+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,_,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,b,M,N){const A=w.value,I=b+"_"+M;if(N[I]===void 0)return typeof A=="number"||typeof A=="boolean"?N[I]=A:N[I]=A.clone(),!0;{const D=N[I];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return N[I]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function p(w){const b=w.uniforms;let M=0;const N=16;for(let I=0,D=b.length;I<D;I++){const x=Array.isArray(b[I])?b[I]:[b[I]];for(let y=0,S=x.length;y<S;y++){const _=x[y],T=Array.isArray(_.value)?_.value:[_.value];for(let C=0,E=T.length;C<E;C++){const O=T[C],B=v(O),H=M%N,Z=H%B.boundary,le=H+Z;M+=Z,le!==0&&N-le<B.storage&&(M+=N-le),_.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=M,M+=B.storage}}}const A=M%N;return A>0&&(M+=N-A),w.__size=M,w.__cache={},this}function v(w){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){const b=w.target;b.removeEventListener("dispose",m);const M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}class ff{constructor(e={}){const{canvas:t=jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=qi,this.toneMappingExposure=1;const M=this;let N=!1,A=0,I=0,D=null,x=-1,y=null;const S=new gt,_=new gt;let T=null;const C=new We(0);let E=0,O=t.width,B=t.height,H=1,Z=null,le=null;const ie=new gt(0,0,O,B),ce=new gt(0,0,O,B);let De=!1;const j=new Ol;let re=!1,se=!1;const J=new $e,ge=new $e,Te=new W,Q=new gt,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ve=!1;function ye(){return D===null?H:1}let V=n;function Ne(U,R){return t.getContext(U,R)}try{const U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rl}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),V===null){const R="webgl2";if(V=Ne(R,U),V===null)throw Ne(R)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let pe,Ce,we,Be,Le,F,L,te,me,he,fe,Oe,Ae,Ie,Ve,P,X,Y,K,ee,Me,oe,de,z;function _e(){pe=new u1(V),pe.init(),oe=new $v(V,pe),Ce=new r1(V,pe,e,oe),we=new Yv(V,pe),Ce.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),Be=new p1(V),Le=new Iv,F=new Kv(V,pe,we,Le,Ce,oe,Be),L=new a1(M),te=new h1(M),me=new Mm(V),de=new i1(V,me),he=new d1(V,me,Be,de),fe=new g1(V,he,me,Be),K=new m1(V,Ce,F),P=new o1(Le),Oe=new Pv(M,L,te,pe,Ce,de,P),Ae=new s_(M,Le),Ie=new Uv,Ve=new zv(pe),Y=new n1(M,L,te,we,fe,d,c),X=new Xv(M,fe,Ce),z=new r_(V,Be,Ce,we),ee=new s1(V,pe,Be),Me=new f1(V,pe,Be),Be.programs=Oe.programs,M.capabilities=Ce,M.extensions=pe,M.properties=Le,M.renderLists=Ie,M.shadowMap=X,M.state=we,M.info=Be}_e();const ne=new n_(M,V);this.xr=ne,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const U=pe.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=pe.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(U){U!==void 0&&(H=U,this.setSize(O,B,!1))},this.getSize=function(U){return U.set(O,B)},this.setSize=function(U,R,G=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=U,B=R,t.width=Math.floor(U*H),t.height=Math.floor(R*H),G===!0&&(t.style.width=U+"px",t.style.height=R+"px"),this.setViewport(0,0,U,R)},this.getDrawingBufferSize=function(U){return U.set(O*H,B*H).floor()},this.setDrawingBufferSize=function(U,R,G){O=U,B=R,H=G,t.width=Math.floor(U*G),t.height=Math.floor(R*G),this.setViewport(0,0,U,R)},this.getCurrentViewport=function(U){return U.copy(S)},this.getViewport=function(U){return U.copy(ie)},this.setViewport=function(U,R,G,q){U.isVector4?ie.set(U.x,U.y,U.z,U.w):ie.set(U,R,G,q),we.viewport(S.copy(ie).multiplyScalar(H).round())},this.getScissor=function(U){return U.copy(ce)},this.setScissor=function(U,R,G,q){U.isVector4?ce.set(U.x,U.y,U.z,U.w):ce.set(U,R,G,q),we.scissor(_.copy(ce).multiplyScalar(H).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(U){we.setScissorTest(De=U)},this.setOpaqueSort=function(U){Z=U},this.setTransparentSort=function(U){le=U},this.getClearColor=function(U){return U.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor.apply(Y,arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha.apply(Y,arguments)},this.clear=function(U=!0,R=!0,G=!0){let q=0;if(U){let k=!1;if(D!==null){const Se=D.texture.format;k=Se===Ul||Se===Dl||Se===Il}if(k){const Se=D.texture.type,Re=Se===bi||Se===ds||Se===$r||Se===tr||Se===Ll||Se===Pl,Pe=Y.getClearColor(),be=Y.getClearAlpha(),Ye=Pe.r,Ze=Pe.g,He=Pe.b;Re?(p[0]=Ye,p[1]=Ze,p[2]=He,p[3]=be,V.clearBufferuiv(V.COLOR,0,p)):(v[0]=Ye,v[1]=Ze,v[2]=He,v[3]=be,V.clearBufferiv(V.COLOR,0,v))}else q|=V.COLOR_BUFFER_BIT}R&&(q|=V.DEPTH_BUFFER_BIT),G&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ie.dispose(),Ve.dispose(),Le.dispose(),L.dispose(),te.dispose(),fe.dispose(),de.dispose(),z.dispose(),Oe.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",kt),ne.removeEventListener("sessionend",mn),Ut.stop()};function ue(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const U=Be.autoReset,R=X.enabled,G=X.autoUpdate,q=X.needsUpdate,k=X.type;_e(),Be.autoReset=U,X.enabled=R,X.autoUpdate=G,X.needsUpdate=q,X.type=k}function Ee(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Ge(U){const R=U.target;R.removeEventListener("dispose",Ge),Xe(R)}function Xe(U){at(U),Le.remove(U)}function at(U){const R=Le.get(U).programs;R!==void 0&&(R.forEach(function(G){Oe.releaseProgram(G)}),U.isShaderMaterial&&Oe.releaseShaderCache(U))}this.renderBufferDirect=function(U,R,G,q,k,Se){R===null&&(R=ae);const Re=k.isMesh&&k.matrixWorld.determinant()<0,Pe=Ei(U,R,G,q,k);we.setMaterial(q,Re);let be=G.index,Ye=1;if(q.wireframe===!0){if(be=he.getWireframeAttribute(G),be===void 0)return;Ye=2}const Ze=G.drawRange,He=G.attributes.position;let et=Ze.start*Ye,_t=(Ze.start+Ze.count)*Ye;Se!==null&&(et=Math.max(et,Se.start*Ye),_t=Math.min(_t,(Se.start+Se.count)*Ye)),be!==null?(et=Math.max(et,0),_t=Math.min(_t,be.count)):He!=null&&(et=Math.max(et,0),_t=Math.min(_t,He.count));const ft=_t-et;if(ft<0||ft===1/0)return;de.setup(k,q,Pe,G,be);let zt,dt=ee;if(be!==null&&(zt=me.get(be),dt=Me,dt.setIndex(zt)),k.isMesh)q.wireframe===!0?(we.setLineWidth(q.wireframeLinewidth*ye()),dt.setMode(V.LINES)):dt.setMode(V.TRIANGLES);else if(k.isLine){let qe=q.linewidth;qe===void 0&&(qe=1),we.setLineWidth(qe*ye()),k.isLineSegments?dt.setMode(V.LINES):k.isLineLoop?dt.setMode(V.LINE_LOOP):dt.setMode(V.LINE_STRIP)}else k.isPoints?dt.setMode(V.POINTS):k.isSprite&&dt.setMode(V.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)dt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))dt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const qe=k._multiDrawStarts,$t=k._multiDrawCounts,ht=k._multiDrawCount,_n=be?me.get(be).bytesPerElement:1,si=Le.get(q).currentProgram.getUniforms();for(let Zt=0;Zt<ht;Zt++)si.setValue(V,"_gl_DrawID",Zt),dt.render(qe[Zt]/_n,$t[Zt])}else if(k.isInstancedMesh)dt.renderInstances(et,ft,k.count);else if(G.isInstancedBufferGeometry){const qe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,$t=Math.min(G.instanceCount,qe);dt.renderInstances(et,ft,$t)}else dt.render(et,ft)};function Je(U,R,G){U.transparent===!0&&U.side===Kt&&U.forceSinglePass===!1?(U.side=Jt,U.needsUpdate=!0,Ft(U,R,G),U.side=Mi,U.needsUpdate=!0,Ft(U,R,G),U.side=Kt):Ft(U,R,G)}this.compile=function(U,R,G=null){G===null&&(G=U),g=Ve.get(G),g.init(R),b.push(g),G.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),U!==G&&U.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),g.setupLights();const q=new Set;return U.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const Se=k.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){const Pe=Se[Re];Je(Pe,G,k),q.add(Pe)}else Je(Se,G,k),q.add(Se)}),b.pop(),g=null,q},this.compileAsync=function(U,R,G=null){const q=this.compile(U,R,G);return new Promise(k=>{function Se(){if(q.forEach(function(Re){Le.get(Re).currentProgram.isReady()&&q.delete(Re)}),q.size===0){k(U);return}setTimeout(Se,10)}pe.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ct=null;function Lt(U){ct&&ct(U)}function kt(){Ut.stop()}function mn(){Ut.start()}const Ut=new af;Ut.setAnimationLoop(Lt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(U){ct=U,ne.setAnimationLoop(U),U===null?Ut.stop():Ut.start()},ne.addEventListener("sessionstart",kt),ne.addEventListener("sessionend",mn),this.render=function(U,R){if(R!==void 0&&R.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(R),R=ne.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,R,D),g=Ve.get(U,b.length),g.init(R),b.push(g),ge.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),j.setFromProjectionMatrix(ge),se=this.localClippingEnabled,re=P.init(this.clippingPlanes,se),m=Ie.get(U,w.length),m.init(),w.push(m),ne.enabled===!0&&ne.isPresenting===!0){const Se=M.xr.getDepthSensingMesh();Se!==null&&An(Se,R,-1/0,M.sortObjects)}An(U,R,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Z,le),ve=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ve&&Y.addToRenderList(m,U),this.info.render.frame++,re===!0&&P.beginShadows();const G=g.state.shadowsArray;X.render(G,U,R),re===!0&&P.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,k=m.transmissive;if(g.setupLights(),R.isArrayCamera){const Se=R.cameras;if(k.length>0)for(let Re=0,Pe=Se.length;Re<Pe;Re++){const be=Se[Re];Tt(q,k,U,be)}ve&&Y.render(U);for(let Re=0,Pe=Se.length;Re<Pe;Re++){const be=Se[Re];Nt(m,U,be,be.viewport)}}else k.length>0&&Tt(q,k,U,R),ve&&Y.render(U),Nt(m,U,R);D!==null&&(F.updateMultisampleRenderTarget(D),F.updateRenderTargetMipmap(D)),U.isScene===!0&&U.onAfterRender(M,U,R),de.resetDefaultState(),x=-1,y=null,b.pop(),b.length>0?(g=b[b.length-1],re===!0&&P.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function An(U,R,G,q){if(U.visible===!1)return;if(U.layers.test(R.layers)){if(U.isGroup)G=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(R);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||j.intersectsSprite(U)){q&&Q.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ge);const Re=fe.update(U),Pe=U.material;Pe.visible&&m.push(U,Re,Pe,G,Q.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||j.intersectsObject(U))){const Re=fe.update(U),Pe=U.material;if(q&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Q.copy(U.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Q.copy(Re.boundingSphere.center)),Q.applyMatrix4(U.matrixWorld).applyMatrix4(ge)),Array.isArray(Pe)){const be=Re.groups;for(let Ye=0,Ze=be.length;Ye<Ze;Ye++){const He=be[Ye],et=Pe[He.materialIndex];et&&et.visible&&m.push(U,Re,et,G,Q.z,He)}}else Pe.visible&&m.push(U,Re,Pe,G,Q.z,null)}}const Se=U.children;for(let Re=0,Pe=Se.length;Re<Pe;Re++)An(Se[Re],R,G,q)}function Nt(U,R,G,q){const k=U.opaque,Se=U.transmissive,Re=U.transparent;g.setupLightsView(G),re===!0&&P.setGlobalState(M.clippingPlanes,G),q&&we.viewport(S.copy(q)),k.length>0&&gn(k,R,G),Se.length>0&&gn(Se,R,G),Re.length>0&&gn(Re,R,G),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Tt(U,R,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[q.id]===void 0&&(g.state.transmissionRenderTarget[q.id]=new fs(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?io:bi,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const Se=g.state.transmissionRenderTarget[q.id],Re=q.viewport||S;Se.setSize(Re.z,Re.w);const Pe=M.getRenderTarget();M.setRenderTarget(Se),M.getClearColor(C),E=M.getClearAlpha(),E<1&&M.setClearColor(16777215,.5),M.clear(),ve&&Y.render(G);const be=M.toneMapping;M.toneMapping=qi;const Ye=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),g.setupLightsView(q),re===!0&&P.setGlobalState(M.clippingPlanes,q),gn(U,G,q),F.updateMultisampleRenderTarget(Se),F.updateRenderTargetMipmap(Se),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let He=0,et=R.length;He<et;He++){const _t=R[He],ft=_t.object,zt=_t.geometry,dt=_t.material,qe=_t.group;if(dt.side===Kt&&ft.layers.test(q.layers)){const $t=dt.side;dt.side=Jt,dt.needsUpdate=!0,Fn(ft,G,q,zt,dt,qe),dt.side=$t,dt.needsUpdate=!0,Ze=!0}}Ze===!0&&(F.updateMultisampleRenderTarget(Se),F.updateRenderTargetMipmap(Se))}M.setRenderTarget(Pe),M.setClearColor(C,E),Ye!==void 0&&(q.viewport=Ye),M.toneMapping=be}function gn(U,R,G){const q=R.isScene===!0?R.overrideMaterial:null;for(let k=0,Se=U.length;k<Se;k++){const Re=U[k],Pe=Re.object,be=Re.geometry,Ye=q===null?Re.material:q,Ze=Re.group;Pe.layers.test(G.layers)&&Fn(Pe,R,G,be,Ye,Ze)}}function Fn(U,R,G,q,k,Se){U.onBeforeRender(M,R,G,q,k,Se),U.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),k.onBeforeRender(M,R,G,q,U,Se),k.transparent===!0&&k.side===Kt&&k.forceSinglePass===!1?(k.side=Jt,k.needsUpdate=!0,M.renderBufferDirect(G,R,q,k,U,Se),k.side=Mi,k.needsUpdate=!0,M.renderBufferDirect(G,R,q,k,U,Se),k.side=Kt):M.renderBufferDirect(G,R,q,k,U,Se),U.onAfterRender(M,R,G,q,k,Se)}function Ft(U,R,G){R.isScene!==!0&&(R=ae);const q=Le.get(U),k=g.state.lights,Se=g.state.shadowsArray,Re=k.state.version,Pe=Oe.getParameters(U,k.state,Se,R,G),be=Oe.getProgramCacheKey(Pe);let Ye=q.programs;q.environment=U.isMeshStandardMaterial?R.environment:null,q.fog=R.fog,q.envMap=(U.isMeshStandardMaterial?te:L).get(U.envMap||q.environment),q.envMapRotation=q.environment!==null&&U.envMap===null?R.environmentRotation:U.envMapRotation,Ye===void 0&&(U.addEventListener("dispose",Ge),Ye=new Map,q.programs=Ye);let Ze=Ye.get(be);if(Ze!==void 0){if(q.currentProgram===Ze&&q.lightsStateVersion===Re)return ji(U,Pe),Ze}else Pe.uniforms=Oe.getUniforms(U),U.onBeforeCompile(Pe,M),Ze=Oe.acquireProgram(Pe,be),Ye.set(be,Ze),q.uniforms=Pe.uniforms;const He=q.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(He.clippingPlanes=P.uniform),ji(U,Pe),q.needsLights=ao(U),q.lightsStateVersion=Re,q.needsLights&&(He.ambientLightColor.value=k.state.ambient,He.lightProbe.value=k.state.probe,He.directionalLights.value=k.state.directional,He.directionalLightShadows.value=k.state.directionalShadow,He.spotLights.value=k.state.spot,He.spotLightShadows.value=k.state.spotShadow,He.rectAreaLights.value=k.state.rectArea,He.ltc_1.value=k.state.rectAreaLTC1,He.ltc_2.value=k.state.rectAreaLTC2,He.pointLights.value=k.state.point,He.pointLightShadows.value=k.state.pointShadow,He.hemisphereLights.value=k.state.hemi,He.directionalShadowMap.value=k.state.directionalShadowMap,He.directionalShadowMatrix.value=k.state.directionalShadowMatrix,He.spotShadowMap.value=k.state.spotShadowMap,He.spotLightMatrix.value=k.state.spotLightMatrix,He.spotLightMap.value=k.state.spotLightMap,He.pointShadowMap.value=k.state.pointShadowMap,He.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Ze,q.uniformsList=null,Ze}function vn(U){if(U.uniformsList===null){const R=U.currentProgram.getUniforms();U.uniformsList=ea.seqWithValue(R.seq,U.uniforms)}return U.uniformsList}function ji(U,R){const G=Le.get(U);G.outputColorSpace=R.outputColorSpace,G.batching=R.batching,G.batchingColor=R.batchingColor,G.instancing=R.instancing,G.instancingColor=R.instancingColor,G.instancingMorph=R.instancingMorph,G.skinning=R.skinning,G.morphTargets=R.morphTargets,G.morphNormals=R.morphNormals,G.morphColors=R.morphColors,G.morphTargetsCount=R.morphTargetsCount,G.numClippingPlanes=R.numClippingPlanes,G.numIntersection=R.numClipIntersection,G.vertexAlphas=R.vertexAlphas,G.vertexTangents=R.vertexTangents,G.toneMapping=R.toneMapping}function Ei(U,R,G,q,k){R.isScene!==!0&&(R=ae),F.resetTextureUnits();const Se=R.fog,Re=q.isMeshStandardMaterial?R.environment:null,Pe=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fn,be=(q.isMeshStandardMaterial?te:L).get(q.envMap||Re),Ye=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ze=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),He=!!G.morphAttributes.position,et=!!G.morphAttributes.normal,_t=!!G.morphAttributes.color;let ft=qi;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ft=M.toneMapping);const zt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,dt=zt!==void 0?zt.length:0,qe=Le.get(q),$t=g.state.lights;if(re===!0&&(se===!0||U!==y)){const on=U===y&&q.id===x;P.setState(q,U,on)}let ht=!1;q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==$t.state.version||qe.outputColorSpace!==Pe||k.isBatchedMesh&&qe.batching===!1||!k.isBatchedMesh&&qe.batching===!0||k.isBatchedMesh&&qe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&qe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&qe.instancing===!1||!k.isInstancedMesh&&qe.instancing===!0||k.isSkinnedMesh&&qe.skinning===!1||!k.isSkinnedMesh&&qe.skinning===!0||k.isInstancedMesh&&qe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&qe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&qe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&qe.instancingMorph===!1&&k.morphTexture!==null||qe.envMap!==be||q.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==P.numPlanes||qe.numIntersection!==P.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==Ze||qe.morphTargets!==He||qe.morphNormals!==et||qe.morphColors!==_t||qe.toneMapping!==ft||qe.morphTargetsCount!==dt)&&(ht=!0):(ht=!0,qe.__version=q.version);let _n=qe.currentProgram;ht===!0&&(_n=Ft(q,R,k));let si=!1,Zt=!1,Ki=!1;const bt=_n.getUniforms(),pn=qe.uniforms;if(we.useProgram(_n.program)&&(si=!0,Zt=!0,Ki=!0),q.id!==x&&(x=q.id,Zt=!0),si||y!==U){we.buffers.depth.getReversed()?(J.copy(U.projectionMatrix),$p(J),Zp(J),bt.setValue(V,"projectionMatrix",J)):bt.setValue(V,"projectionMatrix",U.projectionMatrix),bt.setValue(V,"viewMatrix",U.matrixWorldInverse);const On=bt.map.cameraPosition;On!==void 0&&On.setValue(V,Te.setFromMatrixPosition(U.matrixWorld)),Ce.logarithmicDepthBuffer&&bt.setValue(V,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&bt.setValue(V,"isOrthographic",U.isOrthographicCamera===!0),y!==U&&(y=U,Zt=!0,Ki=!0)}if(k.isSkinnedMesh){bt.setOptional(V,k,"bindMatrix"),bt.setOptional(V,k,"bindMatrixInverse");const on=k.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),bt.setValue(V,"boneTexture",on.boneTexture,F))}k.isBatchedMesh&&(bt.setOptional(V,k,"batchingTexture"),bt.setValue(V,"batchingTexture",k._matricesTexture,F),bt.setOptional(V,k,"batchingIdTexture"),bt.setValue(V,"batchingIdTexture",k._indirectTexture,F),bt.setOptional(V,k,"batchingColorTexture"),k._colorsTexture!==null&&bt.setValue(V,"batchingColorTexture",k._colorsTexture,F));const Ti=G.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&K.update(k,G,_n),(Zt||qe.receiveShadow!==k.receiveShadow)&&(qe.receiveShadow=k.receiveShadow,bt.setValue(V,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(pn.envMap.value=be,pn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&R.environment!==null&&(pn.envMapIntensity.value=R.environmentIntensity),Zt&&(bt.setValue(V,"toneMappingExposure",M.toneMappingExposure),qe.needsLights&&oo(pn,Ki),Se&&q.fog===!0&&Ae.refreshFogUniforms(pn,Se),Ae.refreshMaterialUniforms(pn,q,H,B,g.state.transmissionRenderTarget[U.id]),ea.upload(V,vn(qe),pn,F)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ea.upload(V,vn(qe),pn,F),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&bt.setValue(V,"center",k.center),bt.setValue(V,"modelViewMatrix",k.modelViewMatrix),bt.setValue(V,"normalMatrix",k.normalMatrix),bt.setValue(V,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const on=q.uniformsGroups;for(let On=0,an=on.length;On<an;On++){const ri=on[On];z.update(ri,_n),z.bind(ri,_n)}}return _n}function oo(U,R){U.ambientLightColor.needsUpdate=R,U.lightProbe.needsUpdate=R,U.directionalLights.needsUpdate=R,U.directionalLightShadows.needsUpdate=R,U.pointLights.needsUpdate=R,U.pointLightShadows.needsUpdate=R,U.spotLights.needsUpdate=R,U.spotLightShadows.needsUpdate=R,U.rectAreaLights.needsUpdate=R,U.hemisphereLights.needsUpdate=R}function ao(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(U,R,G){Le.get(U.texture).__webglTexture=R,Le.get(U.depthTexture).__webglTexture=G;const q=Le.get(U);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,R){const G=Le.get(U);G.__webglFramebuffer=R,G.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(U,R=0,G=0){D=U,A=R,I=G;let q=!0,k=null,Se=!1,Re=!1;if(U){const be=Le.get(U);if(be.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(V.FRAMEBUFFER,null),q=!1;else if(be.__webglFramebuffer===void 0)F.setupRenderTarget(U);else if(be.__hasExternalTextures)F.rebindTextures(U,Le.get(U.texture).__webglTexture,Le.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const He=U.depthTexture;if(be.__boundDepthTexture!==He){if(He!==null&&Le.has(He)&&(U.width!==He.image.width||U.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(U)}}const Ye=U.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Re=!0);const Ze=Le.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Ze[R])?k=Ze[R][G]:k=Ze[R],Se=!0):U.samples>0&&F.useMultisampledRTT(U)===!1?k=Le.get(U).__webglMultisampledFramebuffer:Array.isArray(Ze)?k=Ze[G]:k=Ze,S.copy(U.viewport),_.copy(U.scissor),T=U.scissorTest}else S.copy(ie).multiplyScalar(H).floor(),_.copy(ce).multiplyScalar(H).floor(),T=De;if(we.bindFramebuffer(V.FRAMEBUFFER,k)&&q&&we.drawBuffers(U,k),we.viewport(S),we.scissor(_),we.setScissorTest(T),Se){const be=Le.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+R,be.__webglTexture,G)}else if(Re){const be=Le.get(U.texture),Ye=R||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,be.__webglTexture,G||0,Ye)}x=-1},this.readRenderTargetPixels=function(U,R,G,q,k,Se,Re){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe){we.bindFramebuffer(V.FRAMEBUFFER,Pe);try{const be=U.texture,Ye=be.format,Ze=be.type;if(!Ce.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=U.width-q&&G>=0&&G<=U.height-k&&V.readPixels(R,G,q,k,oe.convert(Ye),oe.convert(Ze),Se)}finally{const be=D!==null?Le.get(D).__webglFramebuffer:null;we.bindFramebuffer(V.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(U,R,G,q,k,Se,Re){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe){const be=U.texture,Ye=be.format,Ze=be.type;if(!Ce.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(R>=0&&R<=U.width-q&&G>=0&&G<=U.height-k){we.bindFramebuffer(V.FRAMEBUFFER,Pe);const He=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,He),V.bufferData(V.PIXEL_PACK_BUFFER,Se.byteLength,V.STREAM_READ),V.readPixels(R,G,q,k,oe.convert(Ye),oe.convert(Ze),0);const et=D!==null?Le.get(D).__webglFramebuffer:null;we.bindFramebuffer(V.FRAMEBUFFER,et);const _t=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Kp(V,_t,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,He),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Se),V.deleteBuffer(He),V.deleteSync(_t),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,R=null,G=0){U.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),R=arguments[0]||null,U=arguments[1]);const q=Math.pow(2,-G),k=Math.floor(U.image.width*q),Se=Math.floor(U.image.height*q),Re=R!==null?R.x:0,Pe=R!==null?R.y:0;F.setTexture2D(U,0),V.copyTexSubImage2D(V.TEXTURE_2D,G,0,0,Re,Pe,k,Se),we.unbindTexture()},this.copyTextureToTexture=function(U,R,G=null,q=null,k=0){U.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,U=arguments[1],R=arguments[2],k=arguments[3]||0,G=null);let Se,Re,Pe,be,Ye,Ze,He,et,_t;const ft=U.isCompressedTexture?U.mipmaps[k]:U.image;G!==null?(Se=G.max.x-G.min.x,Re=G.max.y-G.min.y,Pe=G.isBox3?G.max.z-G.min.z:1,be=G.min.x,Ye=G.min.y,Ze=G.isBox3?G.min.z:0):(Se=ft.width,Re=ft.height,Pe=ft.depth||1,be=0,Ye=0,Ze=0),q!==null?(He=q.x,et=q.y,_t=q.z):(He=0,et=0,_t=0);const zt=oe.convert(R.format),dt=oe.convert(R.type);let qe;R.isData3DTexture?(F.setTexture3D(R,0),qe=V.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(F.setTexture2DArray(R,0),qe=V.TEXTURE_2D_ARRAY):(F.setTexture2D(R,0),qe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,R.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,R.unpackAlignment);const $t=V.getParameter(V.UNPACK_ROW_LENGTH),ht=V.getParameter(V.UNPACK_IMAGE_HEIGHT),_n=V.getParameter(V.UNPACK_SKIP_PIXELS),si=V.getParameter(V.UNPACK_SKIP_ROWS),Zt=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,ft.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ft.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,be),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ye),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ze);const Ki=U.isDataArrayTexture||U.isData3DTexture,bt=R.isDataArrayTexture||R.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){const pn=Le.get(U),Ti=Le.get(R),on=Le.get(pn.__renderTarget),On=Le.get(Ti.__renderTarget);we.bindFramebuffer(V.READ_FRAMEBUFFER,on.__webglFramebuffer),we.bindFramebuffer(V.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let an=0;an<Pe;an++)Ki&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(U).__webglTexture,k,Ze+an),U.isDepthTexture?(bt&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(R).__webglTexture,k,_t+an),V.blitFramebuffer(be,Ye,Se,Re,He,et,Se,Re,V.DEPTH_BUFFER_BIT,V.NEAREST)):bt?V.copyTexSubImage3D(qe,k,He,et,_t+an,be,Ye,Se,Re):V.copyTexSubImage2D(qe,k,He,et,_t+an,be,Ye,Se,Re);we.bindFramebuffer(V.READ_FRAMEBUFFER,null),we.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else bt?U.isDataTexture||U.isData3DTexture?V.texSubImage3D(qe,k,He,et,_t,Se,Re,Pe,zt,dt,ft.data):R.isCompressedArrayTexture?V.compressedTexSubImage3D(qe,k,He,et,_t,Se,Re,Pe,zt,ft.data):V.texSubImage3D(qe,k,He,et,_t,Se,Re,Pe,zt,dt,ft):U.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,k,He,et,Se,Re,zt,dt,ft.data):U.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,k,He,et,ft.width,ft.height,zt,ft.data):V.texSubImage2D(V.TEXTURE_2D,k,He,et,Se,Re,zt,dt,ft);V.pixelStorei(V.UNPACK_ROW_LENGTH,$t),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ht),V.pixelStorei(V.UNPACK_SKIP_PIXELS,_n),V.pixelStorei(V.UNPACK_SKIP_ROWS,si),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Zt),k===0&&R.generateMipmaps&&V.generateMipmap(qe),we.unbindTexture()},this.copyTextureToTexture3D=function(U,R,G=null,q=null,k=0){return U.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,q=arguments[1]||null,U=arguments[2],R=arguments[3],k=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,R,G,q,k)},this.initRenderTarget=function(U){Le.get(U).__webglFramebuffer===void 0&&F.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?F.setTextureCube(U,0):U.isData3DTexture?F.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?F.setTexture2DArray(U,0):F.setTexture2D(U,0),we.unbindTexture()},this.resetState=function(){A=0,I=0,D=null,we.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}class zl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new zl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pf extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new W;class eo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new eo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hl extends En{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ds;const wr=new W,Us=new W,Ns=new W,Fs=new Ue,Er=new Ue,gf=new $e,Co=new W,Tr=new W,Lo=new W,mu=new Ue,ic=new Ue,gu=new Ue;class vf extends Rt{constructor(e=new Hl){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new Pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mf(t,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new eo(n,3,0,!1)),Ds.setAttribute("uv",new eo(n,2,3,!1))}this.geometry=Ds,this.material=e,this.center=new Ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Po(Co.set(-.5,-.5,0),Ns,o,Us,s,r),Po(Tr.set(.5,-.5,0),Ns,o,Us,s,r),Po(Lo.set(.5,.5,0),Ns,o,Us,s,r),mu.set(0,0),ic.set(1,0),gu.set(1,1);let a=e.ray.intersectTriangle(Co,Tr,Lo,!1,wr);if(a===null&&(Po(Tr.set(-.5,.5,0),Ns,o,Us,s,r),ic.set(0,1),a=e.ray.intersectTriangle(Co,Lo,Tr,!1,wr),a===null))return;const c=e.ray.origin.distanceTo(wr);c<e.near||c>e.far||t.push({distance:c,point:wr.clone(),uv:In.getInterpolation(wr,Co,Tr,Lo,mu,ic,gu,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Po(i,e,t,n,s,r){Fs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Er.x=r*Fs.x-s*Fs.y,Er.y=s*Fs.x+r*Fs.y):Er.copy(Fs),i.copy(e),i.x+=Er.x,i.y+=Er.y,i.applyMatrix4(gf)}const vu=new W,_u=new gt,xu=new gt,o_=new W,yu=new $e,Io=new W,sc=new ei,Mu=new $e,rc=new ya;class Vl extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingBox.expandByPoint(Io)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingSphere.expandByPoint(Io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(s),e.ray.intersectsSphere(sc)!==!1&&(Mu.copy(s).invert(),rc.copy(e.ray).applyMatrix4(Mu),!(this.boundingBox!==null&&rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;_u.fromBufferAttribute(s.attributes.skinIndex,e),xu.fromBufferAttribute(s.attributes.skinWeight,e),vu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=xu.getComponent(r);if(o!==0){const a=_u.getComponent(r);yu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(o_.copy(vu).applyMatrix4(yu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class _f extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class so extends Wt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=dn,h=dn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bu=new $e,a_=new $e;class Gl{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:a_;bu.multiplyMatrices(a,t[r]),bu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Gl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new so(t,e,e,Dn,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _f),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class gl extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Os=new $e,Su=new $e,Do=[],wu=new wi,c_=new $e,Ar=new pt,Rr=new ei;class xf extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),wu.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(wu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Rr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Su.multiplyMatrices(n,Os),Ar.matrixWorld=Su,Ar.raycast(e,Do);for(let o=0,a=Do.length;o<a;o++){const c=Do[o];c.instanceId=r,c.object=this,t.push(c)}Do.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(s*this.count),s,this.count,hr,Gn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ba extends En{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ca=new W,la=new W,Eu=new $e,Cr=new ya,Uo=new ei,oc=new W,Tu=new W;class Sa extends Rt{constructor(e=new Pt,t=new ba){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ca.fromBufferAttribute(t,s-1),la.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ca.distanceTo(la);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;Eu.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Eu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=l){const g=h.getX(v),w=h.getX(v+1),b=No(this,e,Cr,c,g,w);b&&t.push(b)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(d),g=No(this,e,Cr,c,v,m);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=l){const g=No(this,e,Cr,c,v,v+1);g&&t.push(g)}if(this.isLineLoop){const v=No(this,e,Cr,c,p-1,d);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function No(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(ca.fromBufferAttribute(o,s),la.fromBufferAttribute(o,r),t.distanceSqToSegment(ca,la,oc,Tu)>n)return;oc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(oc);if(!(c<e.near||c>e.far))return{distance:c,point:Tu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Au=new W,Ru=new W;class yf extends Sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Au.fromBufferAttribute(t,s),Ru.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Au.distanceTo(Ru);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class l_ extends Sa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Mf extends En{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cu=new $e,vl=new ya,Fo=new ei,Oo=new W;class h_ extends Rt{constructor(e=new Pt,t=new Mf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;Cu.copy(s).invert(),vl.copy(e.ray).applyMatrix4(Cu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const m=l.getX(p);Oo.fromBufferAttribute(u,m),Lu(Oo,m,c,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)Oo.fromBufferAttribute(u,p),Lu(Oo,p,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lu(i,e,t,n,s,r,o){const a=vl.distanceSqToPoint(i);if(a<t){const c=new W;vl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class vs extends Wt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ue:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new W,s=[],r=[],o=[],a=new W,c=new $e;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Gt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Wl extends ti{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ue){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class u_ extends Wl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const ko=new W,ac=new Xl,cc=new Xl,lc=new Xl;class d_ extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),l=ko);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),ac.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,m),cc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,m),lc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),cc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),lc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ac.calc(c),cc.calc(c),lc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Pu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function f_(i,e){const t=1-i;return t*t*e}function p_(i,e){return 2*(1-i)*i*e}function m_(i,e){return i*i*e}function Hr(i,e,t,n){return f_(i,e)+p_(i,t)+m_(i,n)}function g_(i,e){const t=1-i;return t*t*t*e}function v_(i,e){const t=1-i;return 3*t*t*i*e}function __(i,e){return 3*(1-i)*i*i*e}function x_(i,e){return i*i*i*e}function Vr(i,e,t,n,s){return g_(i,e)+v_(i,t)+__(i,n)+x_(i,s)}class bf extends ti{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(e,s.x,r.x,o.x,a.x),Vr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class y_ extends ti{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(e,s.x,r.x,o.x,a.x),Vr(e,s.y,r.y,o.y,a.y),Vr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sf extends ti{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class M_ extends ti{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wf extends ti{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(e,s.x,r.x,o.x),Hr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class b_ extends ti{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(e,s.x,r.x,o.x),Hr(e,s.y,r.y,o.y),Hr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ef extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Pu(a,c.x,l.x,h.x,u.x),Pu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}}var Iu=Object.freeze({__proto__:null,ArcCurve:u_,CatmullRomCurve3:d_,CubicBezierCurve:bf,CubicBezierCurve3:y_,EllipseCurve:Wl,LineCurve:Sf,LineCurve3:M_,QuadraticBezierCurve:wf,QuadraticBezierCurve3:b_,SplineCurve:Ef});class S_ extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Iu[s.type]().fromJSON(s))}return this}}class w_ extends S_{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Sf(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new wf(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new bf(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s),new Ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ef(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new Wl(e,t,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class wa extends Pt{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Gt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new W,f=new Ue,d=new W,p=new W,v=new W;let m=0,g=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,g=e[w+1].y-e[w].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[w+1].x-e[w].x,g=e[w+1].y-e[w].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let w=0;w<=t;w++){const b=n+w*h*s,M=Math.sin(b),N=Math.cos(b);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*M,u.y=e[A].y,u.z=e[A].x*N,o.push(u.x,u.y,u.z),f.x=w/t,f.y=A/(e.length-1),a.push(f.x,f.y);const I=c[3*A+0]*M,D=c[3*A+1],x=c[3*A+0]*N;l.push(I,D,x)}}for(let w=0;w<t;w++)for(let b=0;b<e.length-1;b++){const M=b+w*e.length,N=M,A=M+e.length,I=M+e.length+1,D=M+1;r.push(N,A,D),r.push(I,D,A)}this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.points,e.segments,e.phiStart,e.phiLength)}}class ql extends wa{constructor(e=1,t=1,n=4,s=8){const r=new w_;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new ql(e.radius,e.length,e.capSegments,e.radialSegments)}}class Yl extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new W,h=new Ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zn extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],m=n/2;let g=0;w(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function w(){const M=new W,N=new W;let A=0;const I=(t-e)/n;for(let D=0;D<=r;D++){const x=[],y=D/r,S=y*(t-e)+e;for(let _=0;_<=s;_++){const T=_/s,C=T*c+a,E=Math.sin(C),O=Math.cos(C);N.x=S*E,N.y=-y*n+m,N.z=S*O,u.push(N.x,N.y,N.z),M.set(E,I,O).normalize(),f.push(M.x,M.y,M.z),d.push(T,1-y),x.push(p++)}v.push(x)}for(let D=0;D<s;D++)for(let x=0;x<r;x++){const y=v[x][D],S=v[x+1][D],_=v[x+1][D+1],T=v[x][D+1];(e>0||x!==0)&&(h.push(y,S,T),A+=3),(t>0||x!==r-1)&&(h.push(S,_,T),A+=3)}l.addGroup(g,A,0),g+=A}function b(M){const N=p,A=new Ue,I=new W;let D=0;const x=M===!0?e:t,y=M===!0?1:-1;for(let _=1;_<=s;_++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),p++;const S=p;for(let _=0;_<=s;_++){const C=_/s*c+a,E=Math.cos(C),O=Math.sin(C);I.x=x*O,I.y=m*y,I.z=x*E,u.push(I.x,I.y,I.z),f.push(0,y,0),A.x=E*.5+.5,A.y=O*.5*y+.5,d.push(A.x,A.y),p++}for(let _=0;_<s;_++){const T=N+_,C=S+_;M===!0?h.push(C,C+1,T):h.push(C+1,C,T),D+=3}l.addGroup(g,D,M===!0?1:2),g+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jl extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const b=new W,M=new W,N=new W;for(let A=0;A<t.length;A+=3)d(t[A+0],b),d(t[A+1],M),d(t[A+2],N),c(b,M,N,w)}function c(w,b,M,N){const A=N+1,I=[];for(let D=0;D<=A;D++){I[D]=[];const x=w.clone().lerp(M,D/A),y=b.clone().lerp(M,D/A),S=A-D;for(let _=0;_<=S;_++)_===0&&D===A?I[D][_]=x:I[D][_]=x.clone().lerp(y,_/S)}for(let D=0;D<A;D++)for(let x=0;x<2*(A-D)-1;x++){const y=Math.floor(x/2);x%2===0?(f(I[D][y+1]),f(I[D+1][y]),f(I[D][y])):(f(I[D][y+1]),f(I[D+1][y+1]),f(I[D+1][y]))}}function l(w){const b=new W;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(w),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){const w=new W;for(let b=0;b<r.length;b+=3){w.x=r[b+0],w.y=r[b+1],w.z=r[b+2];const M=m(w)/2/Math.PI+.5,N=g(w)/Math.PI+.5;o.push(M,1-N)}p(),u()}function u(){for(let w=0;w<o.length;w+=6){const b=o[w+0],M=o[w+2],N=o[w+4],A=Math.max(b,M,N),I=Math.min(b,M,N);A>.9&&I<.1&&(b<.2&&(o[w+0]+=1),M<.2&&(o[w+2]+=1),N<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,b){const M=w*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){const w=new W,b=new W,M=new W,N=new W,A=new Ue,I=new Ue,D=new Ue;for(let x=0,y=0;x<r.length;x+=9,y+=6){w.set(r[x+0],r[x+1],r[x+2]),b.set(r[x+3],r[x+4],r[x+5]),M.set(r[x+6],r[x+7],r[x+8]),A.set(o[y+0],o[y+1]),I.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),N.copy(w).add(b).add(M).divideScalar(3);const S=m(N);v(A,y+0,w,S),v(I,y+2,b,S),v(D,y+4,M,S)}}function v(w,b,M,N){N<0&&w.x===1&&(o[b]=w.x-1),M.x===0&&M.z===0&&(o[b]=N/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jl(e.vertices,e.indices,e.radius,e.details)}}class fr extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/s,d=new W,p=new Ue;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const w=g+m,b=w,M=w+n+1,N=w+n+2,A=w+1;a.push(b,M,A),a.push(M,N,A)}}this.setIndex(a),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class rr extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new W,f=new W,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const w=[],b=g/n;let M=0;g===0&&o===0?M=.5/t:g===n&&c===Math.PI&&(M=-.5/t);for(let N=0;N<=t;N++){const A=N/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+M,1-b),w.push(l++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<t;w++){const b=h[g][w+1],M=h[g][w],N=h[g+1][w],A=h[g+1][w+1];(g!==0||o>0)&&d.push(b,M,A),(g!==n-1||c<Math.PI)&&d.push(M,N,A)}this.setIndex(d),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Kl extends jl{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Kl(e.radius,e.detail)}}class pr extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new W,u=new W,f=new W;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,w=(s+1)*d+p;o.push(v,m,w),o.push(m,g,w)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class $l extends En{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ni extends $l{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ea extends En{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new We(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class E_ extends En{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new We(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Bo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function T_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function A_(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Du(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Tf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class ro{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class R_ extends ro{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xh:r=e,a=2*t-n;break;case yh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xh:o=e,c=2*n-t;break;case yh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let N=0;N!==a;++N)r[N]=g*o[h+N]+w*o[l+N]+b*o[c+N]+M*o[u+N];return r}}class C_ extends ro{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class L_ extends ro{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ii{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bo(t,this.TimeBufferType),this.values=Bo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bo(e.times,Array),values:Bo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new L_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new C_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new R_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&T_(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Jr;class mr extends ii{constructor(e,t,n){super(e,t,n)}}mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Zr;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;class Af extends ii{}Af.prototype.ValueTypeName="color";class or extends ii{}or.prototype.ValueTypeName="number";class P_ extends ro{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let h=l+a;l!==h;l+=4)vt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class ar extends ii{InterpolantFactoryMethodLinear(e){return new P_(this.times,this.values,this.getValueSize(),e)}}ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;class gr extends ii{constructor(e,t,n){super(e,t,n)}}gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Zr;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;class cr extends ii{}cr.prototype.ValueTypeName="vector";class I_{constructor(e="",t=-1,n=[],s=yp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Wn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(U_(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ii.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=A_(c);c=Du(c,1,h),l=Du(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new or(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,v){if(d.length!==0){const m=[],g=[];Tf(d,m,g,p),m.length!==0&&v.push(new u(f,m,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(const v in d){const m=[],g=[];for(let w=0;w!==f[p].morphTargets.length;++w){const b=f[p];m.push(b.time),g.push(b.morphTarget===v?1:0)}s.push(new or(".morphTargetInfluence["+v+"]",m,g))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(cr,d+".position",f,"pos",s),n(ar,d+".quaternion",f,"rot",s),n(cr,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function D_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return or;case"vector":case"vector2":case"vector3":case"vector4":return cr;case"color":return Af;case"quaternion":return ar;case"bool":case"boolean":return mr;case"string":return gr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function U_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=D_(i.type);if(i.times===void 0){const t=[],n=[];Tf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class N_{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}}const F_=new N_;class vr{constructor(e){this.manager=e!==void 0?e:F_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}vr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ui={};class O_ extends Error{constructor(e,t){super(e),this.response=t}}class Rf extends vr{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Wi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:s});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=ui[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const m=new ReadableStream({start(g){w();function w(){u.read().then(({done:b,value:M})=>{if(b)g.close();else{v+=M.byteLength;const N=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let A=0,I=h.length;A<I;A++){const D=h[A];D.onProgress&&D.onProgress(N)}g.enqueue(M),w()}},b=>{g.error(b)})}}});return new Response(m)}else throw new O_(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Wi.add(e,l);const h=ui[e];delete ui[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class k_ extends vr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Wi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Qr("img");function c(){h(),Wi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class B_ extends vr{constructor(e){super(e)}load(e,t,n,s){const r=new Wt,o=new k_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ta extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class _l extends Ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const hc=new $e,Uu=new W,Nu=new W;class Zl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class z_ extends Zl{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class H_ extends Ta{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new z_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Fu=new $e,Lr=new W,uc=new W;class V_ extends Zl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),uc.copy(n.position),uc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uc),n.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu)}}class G_ extends Ta{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new V_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class W_ extends Zl{constructor(){super(new kl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jl extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new W_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Gr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class X_ extends vr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Wi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Wi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Wi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Wi.add(e,c),r.manager.itemStart(e)}}const Ql="\\[\\]\\.:\\/",q_=new RegExp("["+Ql+"]","g"),eh="[^"+Ql+"]",Y_="[^"+Ql.replace("\\.","")+"]",j_=/((?:WC+[\/:])*)/.source.replace("WC",eh),K_=/(WCOD+)?/.source.replace("WCOD",Y_),$_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),Z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),J_=new RegExp("^"+j_+K_+$_+Z_+"$"),Q_=["material","materials","bones","map"];class ex{constructor(e,t,n){const s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q_,"")}static parseTrackName(e){const t=J_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Q_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=ex;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);const $={gravity:9.81,terminal:6.8,hz:480,clear:41,drop:15.4,smash:90,lift:30,net:5.96,drive:27,block:12.4,scissorRise:.115,jumpRise:.68,hang:1,apex:2.55,referenceLeg:.797,launchHeight:.905,load:.175,absorb:.093,gatherDip:.132,bow:18,heelKick:.14,whip:12,recoil:11,landingDip:.162,gatherLean:15,reachUp:17,drawBack:14,chopAcross:21,chopDown:17,landingFold:27,armLag:16,armSweep:42,bowTurn:12,bowTilt:13,lungeDip:.112,lungeLean:12,heelRock:2,stepLean:13,stepDrive:1,impactScale:1,landingPunch:.062,lungePunch:.03,shadowSquash:.58,swishTime:.034,swishWidth:.082,swishOpacity:.78,swishSpeed:8,burstTime:.15,burstSize:.62,dustTime:.5,dustSize:.24,ringSize:.82,trailScale:1,zoomPunch:.05,attackClearance:.18,racketWeight:1.6,turnover:.068,tumble:.28,cordLoss:.56,cork:.013,maxFrame:.045,halfSpeed:.5,speed:1,stop:.085,jumpStop:.04,perfectExtra:.022,jumpSlow:.66,slowSpan:.085,assist:.75,breath:.17,streak:.085,nudge:.095,ring:.19,cameraY:5.85,cameraZ:12.62,pitch:21,fov:56,shuttleScale:2.15,gather:8,callTime:.56,shakeFrequency:46,shakeDecay:13,volume:.44,follow:.25,damping:4,highLine:2.45,base:3.45,rearApproach:1.06,recovery:.91,approach:.67,clearance:.044,stride:1.28,step:.22,run:5.7,split:.116,stepHeight:.125,faceLimit:31,reach:.996,pin:.17,shaft:.475,liftShoulder:.5,burst:.12,settleHome:.06,flatOut:2.8,counter:.05,gather:.03,overshoot:.06,snapHold:.05,snapThrough:.042,kneeRelax:.78,standing:.955,deepAt:.58,kneeBlend:.14,kneeEase:.05,looseness:1,armSpring:4.2,armDamping:.42,armDrag:23,racketDrag:34,elbowDrag:.12,shoulderSwing:.36},Et={half:6.7,wide:2.59,service:1.98,post:3.05,top:1.55,centre:1.524,line:.04},Cf=i=>Et.centre+(Et.top-Et.centre)*(i/Et.post)**2;function tx(i){if(!new URLSearchParams(location.search).has("tune"))return;const e=document.createElement("details");e.id="tune",e.innerHTML="<summary>Tune</summary>";for(const[t,n]of Object.entries($)){const s=document.createElement("label");s.textContent=t;const r=document.createElement("input");r.type="number",r.step=n>=10?1:n>=1?.05:.001,r.min=t==="hz"?240:t==="reach"?.98:n*.5,r.max=t==="reach"?.999:t==="volume"?1:n*1.6,r.value=n,r.onchange=()=>{const o=$[t];r.value=$[t]=Math.min(+r.max,Math.max(+r.min,+r.value)),i(t)===!1&&(r.value=$[t]=o)},s.append(r),e.append(s)}document.body.append(e)}const nx={"short-serve-bh":{lead:.64,drop:.09,back:!0,backFoot:1,turnBack:12,feet:[[-.17,.21,-4],[.17,-.19,32]],keys:[{t:-.8,phase:"Address",ease:0,body:[14,.83,20,13,0,0,19],arm:[-22.657,-30.384,.42,68.55,0],free:[-2.709,-33.378,.825,44.681,-65],bat:[137.374,-33.497,198.801,.25],roll:16.448,shift:0,forward:.02,heel:0},{t:-.64,phase:"Address",ease:0,body:[14,.83,20,13,0,0,19],arm:[-22.657,-30.384,.42,68.55,0],free:[-2.709,-33.378,.825,44.681,-65],bat:[137.374,-33.497,198.801,.25],roll:16.448,shift:0,forward:.02,heel:0},{t:-.3,phase:"Set",ease:.2,body:[14,.815,20,15,0,0,23],arm:[-25.817,-32.066,.42,70.175,0],free:[-1.306,-34.782,.792,44.681,-65],bat:[137.298,-36.053,198.877,.25],roll:16.964,shift:0,forward:.035,heel:0},{t:-.12,phase:"Draw",ease:.5,body:[10,.775,14,17,0,0,27],arm:[-32.854,-28.254,.42,91.502,0],free:[.985,-31.098,.84,48.32,-65],bat:[145.543,-31.93,192.199,.25],roll:14.805,shift:-.01,forward:-.045,heel:0},{t:0,phase:"Contact",ease:1.2,body:[19,.875,28,11,0,0,16],arm:[-9.587,-23.703,.42,69.029,0],free:[2.241,-43.236,.791,49.142,-65],bat:[134.771,-27.855,194.877,.25],roll:6.457,shift:0,forward:.105,heel:.7},{t:.14,phase:"Push",ease:.6,body:[18,.875,25,12,0,0,5],arm:[9.8,-10.027,.5,58.1,0],free:[28.112,-51.949,.744,49.142,-65],bat:[120,-14.802,190.907,.25],roll:-17.292,shift:0,forward:.11,heel:.8},{t:.4,phase:"Racket up",ease:.2,body:[9,.83,11,13,0,0,-4],arm:[-18.981,-23.869,.43,38.169,0],free:[42.666,-41.753,.648,48.263,-65],bat:[25.877,-15,175.298,.25],roll:-12.881,shift:0,forward:.05,heel:.2},{t:.86,phase:"Ready",ease:0,body:[0,.714,-9,30,0,0,-7],arm:[1,-6,.81,30,74],free:[47,-23,.77,29,-65],bat:[26,16,72,.25],roll:145,shift:0,forward:0,heel:0}]},"high-serve-bh":{lead:.64,drop:.09,back:!0,backFoot:1,turnBack:12,feet:[[-.17,.21,-4],[.17,-.19,32]],keys:[{t:-.8,phase:"Address",ease:0,body:[14,.83,20,13,0,0,19],arm:[-22.657,-30.384,.42,68.55,0],free:[-2.709,-33.378,.825,44.681,-65],bat:[137.374,-33.497,198.801,.25],roll:16.448,shift:0,forward:.02,heel:0},{t:-.64,phase:"Address",ease:0,body:[14,.83,20,13,0,0,19],arm:[-22.657,-30.384,.42,68.55,0],free:[-2.709,-33.378,.825,44.681,-65],bat:[137.374,-33.497,198.801,.25],roll:16.448,shift:0,forward:.02,heel:0},{t:-.3,phase:"Set",ease:.2,body:[14,.815,20,15,0,0,23],arm:[-25.817,-32.06,.42,70.175,0],free:[-1.306,-34.782,.792,44.681,-65],bat:[137.298,-36.053,198.877,.25],roll:16.964,shift:0,forward:.035,heel:0},{t:-.12,phase:"Draw",ease:.5,body:[10,.775,14,17,0,0,27],arm:[-36.091,-29.362,.42,91.275,0],free:[.985,-31.098,.84,46.927,-65],bat:[152.04,-21.205,188.153,.25],roll:16.426,shift:-.01,forward:-.045,heel:0},{t:0,phase:"Contact",ease:1.3,body:[18,.86,26,11,0,0,13],arm:[-5.389,-21.159,.42,69,0],free:[5.592,-42.581,.788,46.058,-65],bat:[130.696,-23.732,180.229,.25],roll:-2.852,shift:0,forward:.085,heel:.6},{t:.1,phase:"Snap",ease:.9,body:[21,.9,31,6,0,0,-4],arm:[11.659,4.439,.446,51.947,0],free:[34.333,-51.337,.793,46.937,-65],bat:[85.696,-8.885,182.756,.25],roll:-32.566,shift:0,forward:.12,heel:1},{t:.26,phase:"Follow-through",ease:.5,body:[19,.9,29,4,0,0,-12],arm:[7.066,17.554,.477,18.765,0],free:[46.149,-47.669,.737,46.937,-65],bat:[7.212,-10.386,168.316,.25],roll:36.688,shift:0,forward:.11,heel:.8},{t:.5,phase:"Settle",ease:.2,body:[9,.84,12,11,0,0,-8],arm:[-11.402,-8.685,.432,31.94,0],free:[43.897,-41.452,.635,46.058,-65],bat:[11.335,-10.386,176.456,.25],roll:44.443,shift:0,forward:.05,heel:.2},{t:.9,phase:"Ready",ease:0,body:[0,.714,-9,30,0,0,-7],arm:[1,-6,.81,30,74],free:[47,-23,.77,29,-65],bat:[26,16,72,.25],roll:145,shift:0,forward:0,heel:0}]},"short-serve-fh":{lead:.82,drop:.36,back:!1,backFoot:0,turnBack:40,feet:[[-.21,-.29,-68],[.19,.29,-18]],keys:[{t:-.98,phase:"Address",ease:0,body:[-42,.86,-54,3,0,-4,6],arm:[-108.965,-44.349,.746,-36.768,0],free:[-1.614,-6.746,.755,42.461,-65],bat:[-55.877,54.847,143.369,.25],roll:45.008,shift:-.06,forward:-.12,heel:0},{t:-.82,phase:"Address",ease:0,body:[-42,.86,-54,3,0,-4,6],arm:[-108.965,-44.349,.746,-36.768,0],free:[-1.614,-6.746,.755,42.461,-65],bat:[-55.877,54.847,143.369,.25],roll:45.008,shift:-.06,forward:-.12,heel:0},{t:-.52,phase:"Coil",ease:.4,body:[-47,.85,-61,4,0,-4,10],arm:[-109.632,-39.809,.771,-31.527,0],free:[1.807,-4.625,.776,43.341,-65],bat:[-46.825,57.298,154.075,.25],roll:27.416,shift:-.07,forward:-.13,heel:0},{t:-.34,phase:"Drop",ease:.8,body:[-40,.845,-52,7,0,-3,20],arm:[-105.783,-50.19,.888,-27.947,0],free:[-4.119,-6.899,.71,43.341,-65],bat:[-81.251,67.702,118.147,.25],roll:15.326,shift:-.05,forward:-.07,heel:0},{t:-.19,phase:"Swing",ease:1,body:[-24,.835,-35,10,-3,-2,25],arm:[-104.2,-50.19,.915,-43.205,0],free:[12.516,-14.484,.576,42.435,-65],bat:[-61.256,99.725,135.586,.25],roll:34.465,shift:-.02,forward:.01,heel:.2},{t:-.085,phase:"Lag",ease:1,body:[-10,.845,-20,11,-3,0,27],arm:[-84.127,-52.883,.904,-41.427,0],free:[29.866,-26.418,.537,43.341,-65],bat:[96.053,54.742,126.053,.25],roll:66.088,shift:0,forward:.06,heel:.45},{t:0,phase:"Contact",ease:1.2,body:[2,.865,-6,12,-2,0,25],arm:[-57.161,-49.072,.822,-13.335,0],free:[57.994,-34.161,.511,42.435,-65],bat:[88.281,-15.772,196.737,.25],roll:64.538,shift:.01,forward:.11,heel:.7},{t:.14,phase:"Push",ease:.6,body:[10,.89,8,9,0,0,9],arm:[-33.094,-36.629,.687,-23.359,0],free:[77.534,-38.382,.576,43.341,-65],bat:[81.375,-21.679,216.526,.25],roll:55.828,shift:.02,forward:.15,heel:.9},{t:.42,phase:"Racket up",ease:.2,body:[6,.85,6,11,0,0,-3],arm:[-12.13,-22.078,.514,2.108,0],free:[68.51,-41.205,.568,43.341,-65],bat:[16.672,-2.473,182.831,.25],roll:131.606,shift:0,forward:.08,heel:.4},{t:.9,phase:"Ready",ease:0,body:[0,.714,-9,30,0,0,-7],arm:[1,-6,.81,30,74],free:[47,-23,.77,29,-65],bat:[26,16,72,.25],roll:145,shift:0,forward:0,heel:0}]},"high-serve-fh":{lead:.94,drop:.4,back:!1,backFoot:0,turnBack:40,feet:[[-.21,-.29,-68],[.19,.29,-18]],keys:[{t:-1.1,phase:"Address",ease:0,body:[-42,.86,-54,3,0,-4,6],arm:[-108.365,-44.348,.751,-45.792,0],free:[-.008,-6.722,.755,43.639,-65],bat:[-53.321,54.847,145.925,.25],roll:40.486,shift:-.06,forward:-.12,heel:0},{t:-.94,phase:"Address",ease:0,body:[-42,.86,-54,3,0,-4,6],arm:[-108.365,-44.348,.751,-45.792,0],free:[-.008,-6.722,.755,43.639,-65],bat:[-53.321,54.847,145.925,.25],roll:40.486,shift:-.06,forward:-.12,heel:0},{t:-.64,phase:"Coil",ease:.4,body:[-50,.845,-67,1,2,-6,8],arm:[-103.355,-27.664,.723,-47.771,0],free:[3.127,-2.2,.854,43.639,-65],bat:[-36.053,50.772,163.175,.25],roll:45.574,shift:-.08,forward:-.16,heel:0},{t:-.4,phase:"Drop",ease:.8,body:[-44,.835,-58,6,1,-4,18],arm:[-104.076,-46.313,.925,-26.485,0],free:[-3.349,-7.288,.768,43.639,-65],bat:[-81.298,74.275,115.573,.25],roll:14.796,shift:-.06,forward:-.09,heel:0},{t:-.22,phase:"Swing",ease:1,body:[-24,.82,-38,9,-5,-2,26],arm:[-93.522,-60.433,.996,-35.184,0],free:[12.974,-7.87,.578,44.518,-65],bat:[-131.333,54.895,61.539,.25],roll:56.038,shift:-.02,forward:0,heel:.2},{t:-.095,phase:"Lag",ease:1,body:[-7,.83,-21,10,-7,0,30],arm:[-62.056,-63.1,.996,-68.777,0],free:[37.745,-17.263,.473,43.639,-65],bat:[-150,40,34.123,.25],roll:50.872,shift:0,forward:.07,heel:.5},{t:0,phase:"Contact",ease:1.3,body:[7,.88,-2,8,-6,0,27],arm:[-32.574,-52.622,.914,-58.419,0],free:[64.34,-27.688,.479,44.518,-65],bat:[-236.047,2.848,.685,.25],roll:21.658,shift:.02,forward:.13,heel:.75},{t:.12,phase:"Drive up",ease:1,body:[17,.93,22,3,-2,2,4],arm:[-4.829,-10.565,.573,-64.163,0],free:[69.395,-34.164,.592,44.518,-65],bat:[-285,-5.444,4.111,.25],roll:12.553,shift:.03,forward:.17,heel:.95},{t:.34,phase:"Finish",ease:.25,body:[25,.945,48,-3,3,4,-14],arm:[91.566,51.843,.536,85.238,0],free:[70.815,-34.164,.723,44.518,-65],bat:[-416.03,-19.639,-21.01,.25],roll:121.475,shift:.04,forward:.19,heel:1},{t:.7,phase:"Hold",ease:.1,body:[23,.93,45,-1,3,3,-12],arm:[98.748,38.658,.495,130.238,0],free:[69.412,-37.832,.707,44.518,-65],bat:[-409.381,-23.761,-20.981,.25],roll:217.3,shift:.04,forward:.18,heel:.9},{t:1.15,phase:"Ready",ease:0,body:[0,.714,-9,30,0,0,-7],arm:[1,-6,.81,30,74],free:[47,-23,.77,29,-65],bat:[-334,16,72,.25],roll:145,shift:0,forward:0,heel:0}]}},Bi=[0,.714,-9,30,0,0,-7],zi=[1,-6,.81,30,74],Hi=[47,-23,.77,29,-65],Vi=[26,16,72,.25];function nt(i,e,t=Bi,n=zi,s=Hi,r=Vi,o=1){return{t:i,phase:e,v:[...t,...n,...s,...r],ease:o}}const ps=i=>nt(i,"Prepare",Bi,zi,Hi,Vi,0),ms=i=>nt(i,"Recover",Bi,zi,Hi,Vi,0),Wr=[[-.45,.045,-21],[.45,-.045,21]],to=(i,e,t,n)=>[[-i,e,t],[i,-e,n]],Aa={};function _r(i,e,t,n={}){const s=n.feet||Wr;Aa[i]={name:i,group:e,keys:t,feet:s,plant:-.115,release:.12,travel:[0,0],before:Math.max(-t[0].t+.12,.83),after:Math.max(t.at(-1).t+.08,.79),...n}}function Ra(i,e,t=!1){const n=e==="drop",s=e==="smash",r=e==="round",o=e==="jump"||r,a=e==="scissor"||o,c=s||o,l=e==="clear"||e==="scissor",h=!t&&(c||l||n),u=c?1:n?.3:l?.6:1,f=a,d=t?[[.19,.4,99],[-.19,-.4,79]]:to(.29,-.29,-60,-22),p={hit:!0,high:!0,hard:c,hammer:h,force:u,kind:e,back:t,air:f,jump:o,feet:d,landing:to(.29,.34,9,38),plant:o?-.56:a?-.34:-.28,release:o?.49:a?.28:.19,travel:[t?.82:-.72,-1.55],before:o?1.49:1.26,after:o?1.22:1.14},v=[ps(-.86),nt(-.59,"Turn",[66,.84,91,13,-4,30,-21],[34,-16,.69,22,55],[52,-18,.76,33,-75],[28,-20,108,.25]),nt(-.34,"Load",[111,.78,144,14,-6,69,-32],[66,12,.55,66,34],[118,-10,.86,30,-70],[-5,-38,121,.32],.55),nt(-.16,"Drive",[103,.854,130,6,-6,56,-37],[71,42,.61,110,24],[124,-24,.8,28,-62],[-31,-50,125,.42]),nt(-.078,"Swing",[88,.91,107,0,-5,40,-37],[55,59,.81,115,31],[128,-36,.76,28,-64],[-26,-34,141,.65]),nt(0,"Contact",[68,.925,79,4,-3,25,-31],[29,68,.991,106,65],[150,-30,.82,28,-67],[c?17:n?4:-11,-19,174,.99]),nt(.1,n?"Hold":"Follow-through",[62,.89,62,12,0,16,-16],[n?29:18,n?54:24,.9,74,96],[146,-20,.9,26,-66],[n?23:69,-24,196,.64]),nt(.27,"Brake",[50,.813,39,19,3,7,-4],[12,n?30:-6,.76,42,99],[104,-34,.76,24,-66],[n?44:86,-15,153,.46]),ms(.74)],m=[ps(-.77),nt(-.56,"Prepare",[-38,.85,-59,6,-2,-8,-21],[-50,6,.68,47,83],[3,12,.77,24,-70],[9,27,79,.24]),nt(-.355,"Load",[-57,f?.71:.8,-81,-7,-3,-12,-36],[-114,32,.65,79,66],[-8,51,.93,27,-71],[-16,22,93,.25],.55),nt(-.213,"Drive",[-41,.939,-72,-13,-5,-9,-41],[-125,42,.74,112,47],[-11,53,.9,25,-71],[-48,15,88,.31]),nt(-.115,"Swing",[-12,.955,-47,-13,-9,-5,-42],[-97,57,.76,137,28],[-9,20,.75,22,-76],[-72,3,66,.4]),nt(-.059,"Whip",[5,.957,-22,-9,r?-22:-11,0,-40],[-50,71,.884,136,36],[4,-9,.63,29,-67],[-46,6,36,.57]),nt(0,"Contact",[18,.95,9,c?4:-2,r?-29:-9,r?9:-4,-29],[r?25:-12,r?71:74,.992,120,67],[9,-32,.6,36,-66],[c?17:n?4:-10,r?-17:11,0,1]),nt(.068,n?"Hold":"Follow-through",[26,.92,32,c?20:9,r?-19:-6,0,-10],[11,n?57:c?21:40,.94,76,108],[34,-42,.68,37,-72],[n?28:c?81:53,-7,-35,.75]),nt(.19,"Brake",[30,f?.93:.83,48,c?28:17,1,1,1],[33,n?19:c?-39:-12,.81,39,131],[74,-40,.75,41,-72],[n?63:c?119:88,-40,-48,.52],.6),nt(.36,"Land",[18,.754,22,21,5,0,-3],[31,-33,.7,24,112],[42,-41,.62,34,-65],[79,-33,1,.33]),ms(.74)];_r(i,"Rear court",t?v:h?Lf(r,{a:1,b:1},!o,e==="scissor"?"clear":e):m,p)}function Lf(i,{a:e,b:t},n,s="smash"){const r=Math.atan2(t,e)*180/Math.PI,o=Math.hypot(e,t)/(e+t),a=(h,u,f)=>[h,r+u,o,0,f],c=(h,u,f,d,p,v,m,g=1)=>{const w=nt(h,u,f,d,p,v,g);return w.v.push(m),w},l=[c(-1.22,"Prepare",Bi,zi,Hi,Vi,145,0),c(-.97,"Drop step",[-34,.824,-49,7,-2,-12,-25],[-69,21,.73,24,76],[18,30,.82,19,-70],[14,14,-4,.22],167),c(-.783,"Approach",[-54,.85,-67,1,-2,-13,-34],[-116,r-7,.74,8,65],[23,43,.9,18,-72],[6,10,-67,.23],194,.72),c(-.622,"Track",[-59,.813,-74,-4,-1,-15,-38],[-126,r-4,.735,5,57],[24,54,.96,17,-73],[5,7,-82,.25],206),c(-.501,"Gather",[-65,.65,-79,4,-3,-14,-38],a(-129,-7,51),[24,46,.94,16,-75],[11,8,-87,.23],215,.56),c(-.406,"Drive",[-66,.69,-81,-4,-3,-14,-41],a(-132,-3,47),[25,53,.969,14,-76],[12,6,-91,.24],218),c(-.338,"Take-off",[-64,.905,-82,-16,-4,-14,-42],a(-135,0,43),[18,67,.977,13,-77],[10,7,-94,.26],222),c(-.236,"Loaded",[-56,.905,-80,-19,-6,-12,-45],a(-137,0,38),[19,62,.982,14,-78],[7,7,-95,.31],223,.52),c(-.183,"Bow",[-43,.905,-74,-22,-9,-9,-46],a(-138,3,33),[36,51,.964,15,-78],[-3,8,-93,.34],221,.53),c(-.148,"Elbow drive",[-32,.905,-63,-23,-10,-6,-46],[-131,r+7,.748,-38,27],[36,38,.917,18,-80],[-46,5,-86,.38],198),c(-.109,"Elbow lead",[-17,.905,-50,-21,-12,-3,-44],[-125,49,.668,-92,24],[30,17,.813,26,-79],[-124,1,-80,.44],152),c(-.081,"Racket drop",[-7,.905,-41,-18,i?-19:-14,-2,-43],[-110,57,.641,-104,26],[16,0,.724,31,-77],[-151,2,-77,.48],137,.54),c(-.044,"Drive up",[4,.905,-27,-12,i?-24:-16,0,-41],[-122,69,.81,-111,34],[-9,-17,.649,34,-74],[-125,5,-67,.56],132),c(-.021,"Extend",[12,.905,-13,-5,i?-28:-18,i?5:-2,-36],[i?-160:-147,69,.885,i?-158:-148,46],[-15,-28,.592,29,-71],[-70,i?-7:8,-44,.78],143),c(0,"Contact",[21,.905,6,9,i?-30:-16,i?10:-3,-30],[i?28:-12,i?69:71,.995,i?46:7,68],[-17,-36,.546,24,-68],[19,i?-16:9,0,1],207,1.26),c(.021,"Snap over",[27,.905,19,15,i?-25:-13,3,-22],[i?22:-3,70,.993,i?56:33,88],[0,-43,.586,31,-69],[86,i?-21:-5,32,.97],258),c(.048,"Hammer",[33,.905,33,26,i?-19:-9,2,-12],[i?20:1,62,.989,i?65:53,103],[28,-48,.625,37,-72],[121,-16,44,.89],292),c(.084,"Chop",[40,.905,48,41,i?-21:-15,2,-4],[i?22:10,45,.963,71,118],[66,-46,.712,42,-72],[143,-28,49,.74],313),c(.128,"Fold",[45,.905,62,54,i?-26:-19,1,3],[18,18,.909,65,131],[95,-33,.803,42,-74],[161,-49,46,.65],320),c(.194,"Fold through",[46,.905,71,58,i?-28:-23,0,7],[70,-28,.855,46,138],[113,-18,.92,35,-76],[189,-71,14,.53],302,.8),c(.253,"Across hip",[42,.905,63,51,i?-23:-18,0,6],[132,-51,.833,31,129],[112,-23,.913,33,-75],[211,-69,-27,.46],276),c(.338,"Land",[31,.905,42,41,-10,0,1],[72,-39,.754,32,111],[92,-36,.822,31,-69],[106,-44,7,.37],226),c(.42,"Step through",[21,.711,23,34,-5,0,-3],[22,-21,.75,27,93],[62,-39,.737,26,-68],[55,-13,46,.33],177),c(.548,"Run out",[5,.764,-8,29,-2,0,-7],[-8,-14,.771,24,81],[41,-36,.731,28,-66],[36,9,61,.28],151),c(.725,"Recover",[-7,.824,-16,19,-2,0,-6],[4,-18,.716,25,78],[13,-20,.703,27,-66],[22,14,70,.26],146),c(.946,"Base",Bi,zi,Hi,Vi,145,0)];if(n){const h=l.filter(u=>u.t>=-.236&&u.t<=.253);for(const u of h)u.v[1]=.94-.12*Math.min(1,Math.abs(u.t)/.25)**2;l.splice(0,l.length,c(-.77,"Prepare",Bi,zi,Hi,Vi,145,0),c(-.55,"Turn",[-39,.852,-57,9,-2,-8,-21],[-104,12,.7,18,70],[22,44,.91,19,-70],[16,6,-34,.22],167),c(-.35,"Plant",[-58,.8,-74,1,-4,-12,-37],a(-125,-6,51),[11,48,.94,16,-75],[11,8,-81,.23],205),...h,c(.384,"Recover",[21,.795,29,30,4,0,-2],[30,-30,.76,27,96],[94,-24,.85,26,-68],[70,-24,30,.34],192),c(.74,"Base",Bi,zi,Hi,Vi,145,0))}if(s==="clear"||s==="drop"){const h=l.find(u=>u.t===0).v;h[0]=18,h[2]=9,h[3]=-2,h[4]=-9,h[5]=-4,h[7]=-20,h[8]=67}if(s==="clear")for(const h of l)h.t===0&&(h.v[17]=-10),h.t>0&&h.t<.7&&(h.v[3]*=.6,h.t<.2?(h.v[8]+=14,h.v[9]=Math.min(.985,h.v[9]+.012),h.v[17]-=30):h.t<.36&&(h.v[8]+=22,h.v[9]=Math.min(.96,h.v[9]+.04)));if(s==="drop"){const h=l.find(u=>u.t===0);h.v[17]=4,l.splice(l.indexOf(h)+1,l.length,c(.03,"Snap over",[24,.92,20,8,-12,3,-18],[8,64,.975,38,84],[2,-40,.62,31,-69],[50,-15,10,.9],258),c(.08,"Hammer",[28,.91,26,12,-9,2,-12],[12,46,.94,48,96],[20,-42,.7,33,-72],[66,-17,16,.8],294),c(.2,"Check",[28,.85,28,15,-5,1,-8],[8,20,.85,46,92],[48,-34,.78,34,-70],[76,-10,34,.5],300,.6),c(.4,"Recover",[10,.79,6,22,0,0,-6],[8,0,.78,36,78],[40,-22,.74,30,-66],[38,14,60,.3],205),c(.74,"Base",Bi,zi,Hi,Vi,145,0))}for(const{v:h,t:u}of l)u>=0&&(h[7]-=180,h[8]=180-h[8],h[10]-=180);return l}const zo=[[0,[-.24,0,-.27,-56,0],[.22,0,.423,-24,0]],[.085,[-.24,.17,-.407,-44,28],[.23,.15,.17,6,20]],[.18,[-.23,.39,-.539,-36,52],[.22,.34,-.25,14,45]],[.295,[-.22,.47,-.54,-10,60],[.21,.44,-.446,9,56]],[.395,[-.235,.506,-.508,-8,63],[.232,.482,-.447,8,59]],[.425,[-.24,.475,-.423,-9,58],[.239,.466,-.448,12,56]],[.493,[-.244,.284,-.173,-7,44],[.257,.278,-.263,10,44]],[.606,[-.252,.09,.246,-8,24],[.275,.076,.031,13,28]],[.733,[-.28,.071,.392,-12,9],[.303,.027,.093,17,14]],[.87,[-.345,.052,.39,-15,0],[.363,-.019,-.051,21,5]],[1,[-.439,.088,.28,-17,0],[.439,0,-.132,26,0]]];function Ho(i,e,t,n=!1,s=!1){const r=e==="lob",o=e==="block",a=e==="net",c=(t?1:-1)*(n?69:s?43:24),l=c+31,h=c+(t?53:28),u=s?.53:.583,f=c+(t?5:-9),d=s?-39:o?-21:r?-32:-19,p=t?159:21,v=t?-1:1,m=a?84:o?73:109,g=[f,d,s?.991:a?.877:.93,t?17:36,t?37:105],w={dir:c,lead:s?.598:.535,trail:Math.sqrt(.988**2-u*u)};_r(i,n||s||e==="reach"?"Lunges":"Strokes",[ps(-.59),nt(-.38,"Prepare",[l*.47,.849,h*.65,16,c*-.09,c*.4,1],[f*.6,-9,.78,26,73],[46,-27,.74,33,-68],[19,v*32,t?111:52,.18]),nt(-.219,"Load",[l*.84,.763,h*.88,23,-c*.18,c*.7,6],[f+(t?19:-20),d+11,.85,t?22:40,t?48:85],[69,-21,.82,39,-78],[r?-26:-9,v*(m-14),p+v*21,.21]),nt(-.09,"Swing",[l,.636,h,s?34:27,-c*.25,c*.75,12],[f+(t?8:-8),d+4,.91,g[3],g[4]],[99,-16,.912,48,-79],[r?-43:-17,v*(m+3),p+v*9,.29]),nt(0,"Contact",[l,u,h,s?37:30,-c*.28,c*.78,15],g,[143,-9,.967,43,-81],[r?-33:a?-18:-9,v*m,p,r?.93:.61]),nt(.115,"Follow-through",[l,u+.037,h-7,s?34:27,-c*.27,c*.7,6],[f+(t?3:7),d+(r?39:a?5:12),.916,29,g[4]+v*8],[129,-17,.895,41,-76],[r?9:-12,v*(m-(r?47:a?7:17)),p-v*9,.49],.45),nt(.33,"Push",[l*.6,.752,h*.6,22,-c*.13,c*.32,-7],[f*.53,r?12:-16,.74,27,79],[55,-26,.72,34,-70],[27,v*36,t?115:43,.32]),ms(.63)],{hit:!0,back:t,lunge:!0,stretch:s,feet:w,plant:-.072,release:.105,travel:[Math.sin(c*Math.PI/180)*1.58,Math.cos(c*Math.PI/180)*1.58],before:1,after:1})}function ix(i,e,t=!1,n=!1){const s=e?1:-1,r=t?16:41,o=e?151:26,a=e?41:-38,c=e?-1:1,l=t?-32:1,h=e&&!t?62:0;_r(i,t?"Service":"Strokes",[ps(t?-.8:-.49),nt(t?-.54:-.32,"Prepare",[a*.58,.86,a*.84,12,0,0,t?13:-4],[s*19,-15,.71,29,72],t?[-21,-17,.92,35,-67]:[30+h,-19,.74,34,-74],[17,c*43,e?120:46,.26]),nt(t?-.26:-.173,"Load",[a*.71,.81,a*1.1,13,3,0,t?19:0],[s*(r+(n?74:25)),l+5,.67,45,e?48:77],t?[-19,-24,.97,37,-88]:[44+h,-17,.81,35,-67],[-21,c*(t?106:53),o+c*22,.25]),nt(-.071,"Swing",[a*.25,.844,a*.66,11,2,0,t?12:0],[s*(r+13),l,.767,38,e?44:91],[35+h,-26,.76,33,-74],[-13,c*(t?108:72),o+c*15,.45]),nt(0,"Contact",[0,.875,e?18:4,13,3,s*13,t?6:1],[s*r,l,t?.83:.916,31,e?38:103],[56+h,-29,.8,29,-66],[t?n?-34:-17:2,c*(t?101:75),o,t&&!n?.55:1]),nt(.133,"Follow-through",[-a*.39,.89,-a*.58,16,-3,0,-7],[s*(t&&!n?14:3),t&&!n?-23:n?26:9,.83,26,e?58:112],[58+h*.8,-32,.74,28,-60],[32,c*(t&&!n?89:33),o-c*25,.54]),ms(.53)],{hit:!0,back:e,serve:t,feet:to(.32,e?.157:-.157,-21,23),travel:t?[0,0]:[s*.94,.22],plant:t?-.61:-.15,before:t?1.18:.87})}for(const i of[!1,!0]){const e=i?"-bh":"-fh";for(const t of["clear","drop","smash"])Ra(t+e,t,i);for(const t of["net","lob","block"])Ho(t+e,t,i);Ho("front-lunge"+e,"reach",i),Ho("side-lunge"+e,"reach",i,!0),Ho("full-stretch"+e,"reach",i,!1,!0),ix("drive"+e,i)}Ra("jump-smash","jump");Ra("scissor-jump","scissor");Ra("round-the-head","round");for(const[i,e,t,n]of[["ready",0,0,0],["split-step",0,0,0],["side-steps",-2.1,0,-19],["running-back",-.7,-2.62,-41],["forward-steps",.48,2.38,11],["recovery",1.22,-1.68,16],["turn-and-step-back",-1,-1.86,-71]]){const s=i==="ready",r=i.startsWith("turn"),o=i==="split-step",a=t<0,c=!t,l=i==="forward-steps",h=a?-32:-3,u=[ps(-1.06),nt(-.84,"Read",[n*.26,.687,n*.12,28,2,n*.59,a?-21:-7]),nt(-.53,"Push",[n*.72,.737,n*.48,l?34:22,-5,n*.47,a?-25:-7],[h,-4,.71,27,73],[41,-18,.77,31,-73],[23,21,76,.28]),nt(-.245,"Stride",[n,.784,n*.94,a?15:24,1,n*.35,a?-27:-10],[a?-55:-7,a?17:-6,.735,33,68],[24,a?19:-12,.807,24,-70],[13,27,78,.28]),nt(-.015,"Brake",[n*.77,.666,n,a?19:31,5,n*.2,a?-18:-5],[h,a?13:0,.797,26,73],[35,-14,.743,33,-75],[19,12,74,.32]),nt(.24,"Reverse",[n*.24,.723,n*.63,32,1,-n*.3,-9],[2,-6,.8,34,81],[58,-17,.687,32,-66],[29,-2,68,.29]),nt(.56,"Recover",[-n*.33,.756,-n*.26,25,-4,-n*.2,-10],[14,-12,.74,31,76],[19,-13,.726,26,-67],[28,14,72,.24]),ms(1.03)];_r(i,"Footwork",s||o?[ps(-1.06),nt(0,o?"Hop":"Track"),ms(1.03)]:u,{quiet:s,travel:[e,t],feet:r?to(.25,-.32,-65,-29):c?Wr:to(.32,l?.23:-.23,-26,13),plant:0,release:.065,before:1.06,after:1.03})}for(const i of[!0,!1])_r(i?"point-won":"point-lost","Reactions",[ps(-.7),nt(-.32,"Exhale",[-13,.828,-23,18,6,-14,8],[-46,-48,.74,32,78],[26,-36,.68,30,-70],[25,44,55,.38]),nt(0,i?"Fist pump":"Slump",i?[-6,.955,15,-5,-6,16,-23]:[6,.847,4,29,8,-9,36],i?[-36,56,.9,40,87]:[-46,-66,.88,40,87],i?[10,48,.65,79,-77]:[32,-68,.88,27,-59],[36,i?26:110,47,.44],.2),nt(.24,"Settle",[2,.912,9,i?4:26,3,13,i?-9:33],[-31,-42,.78,34,81],i?[2,12,.49,29,-86]:[29,-62,.86,23,-62],[34,68,46,.37]),ms(.86)],{quiet:!0,won:i,after:1});function sx(i,e){const t=e.keys.map(n=>{const s=nt(n.t,n.phase,n.body,n.arm,n.free,n.bat,n.ease);return s.v.push(n.roll,n.shift,n.forward,n.heel),s});_r(i,"Service",t,{hit:!0,serve:!0,back:e.back,backFoot:e.backFoot,turnBack:e.turnBack,feet:e.feet,lead:e.lead,drop:e.drop,travel:[0,0],plant:-.6,release:.1,before:-t[0].t,after:t.at(-1).t})}for(const[i,e]of Object.entries(nx))sx(i,e);for(const i of Object.values(Aa)){if(i.hammer||i.serve)continue;const e=i.group==="Footwork"?i.keys.map((t,n)=>[145,145,145,161,149,141,143,145][n]):i.high?i.back?[145,151,192,204,192,166,193,201,145]:[145,179,202,229,244,231,211,228,224,193,145]:i.lunge?i.back?[145,82,24,7,9,38,86,145]:[145,172,196,211,212,190,166,145]:i.hit?i.back?[145,96,44,21,17,51,145]:[145,171,210,212,204,181,145]:[145,157,166,159,145];i.keys.forEach((t,n)=>t.v.push(e[n]))}function th(i,e){const t=i.keys;let n=0;for(;n<t.length-2&&t[n+1].t<e;)n++;const s=t[n-1],r=t[n],o=t[n+1],a=t[n+2],c=o.t-r.t,l=Math.max(0,Math.min(1,(e-r.t)/c));return r.v.map((h,u)=>{const f=i.hammer&&u===9,d=o.v[u],p=s&&!(f&&r.t===0)?r.ease*(d-s.v[u])/(o.t-s.t):0,v=a&&!(f&&o.t===0)?o.ease*(a.v[u]-h)/(a.t-r.t):0;return h+(d-h)*l*l*(3-2*l)+c*l*(1-l)*((1-l)*p-l*v)})}const je=(...i)=>new W(...i),It=Math.PI/180,ke=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Ke=i=>ke(i)**2*(3-2*ke(i)),dc=i=>{const e=ke(i);return e*e*e*(10+e*(6*e-15))},Ou=i=>i>0&&i<1?Math.sin(Math.PI*i)**2:0,xl=i=>je(Math.sin(i*It),0,Math.cos(i*It)),Pr=i=>i===0?-1:1,Or=(i,e)=>je(i,0,e);function Di(i,e,t){return e.map(([n,s,r])=>({p:i.clone().addScaledVector(Or(n,s),t),yaw:r}))}function rx({clip:i,back:e,d:t,side:n,lead:s,urgent:r,fast:o,late:a,need:c,reach:l}){const h=(d,p,v=.55,m=.44)=>({name:d,beats:[[p,0,v],[1-p,m,1]]}),u=(d,p,v=.51)=>({name:d,beats:[[p,0,.37,v],[1-p,.234,.766],[p,.63,1]]}),f=d=>({name:"chasse",beats:[[d,0,.354,.505],[1-d,.156,.752,1,"close"],[d,.505,1]]});if(!c[0]&&!c[1])return{name:"hold",beats:[]};if(!c[0]||!c[1])return{name:e?"push back":i.lunge?"lunge":"reach",beats:[[c[0]?0:1,0,1]]};if(e){const d=i.air?1:i.lunge?0:i.high&&i.back?1:s;return t>2.55&&i.lunge?{name:"push and cross",beats:[[0,0,.435,.597],[1,.265,.781],[0,.562,1]]}:t>2.55&&i.hit?u("push and cross",d):i.high&&i.back?h("unwind",1,.6,.411):i.lunge?a&&t<1.02?h("push through",1,.55,.31):h(a?"drive out":"push back",0,.709,.442):i.jump?h("run out",1,.628,.326):n&&t>1.51?f(d):o&&a?h("push back",d,.62,.34):n||o?h("shuffle in",d,.67,.33):t>1.92?h("push and glide",i.name==="forward-steps"?0:d,.695,.329):h(a?"drive out":"push back",d,.57,.423)}return i.lunge?t>2.48?u("cross and lunge",0,.39):h("step and lunge",1,.526,n&&!i.back?.258:t>2.05?.276:.369):i.high&&i.back?l[1]<1.22?h("backhand pivot",1):u("backhand turn",1,.58):t>3.01?{name:"rear chase and plant",beats:[[0,0,.342,.308],[1,.161,.554,.59],[0,.405,.819],[1,.627,1]]}:i.jump&&t>1.3?u("drop and cross",0):n?t>1.48?f(s):h("side push",s,.61,.33):i.high||s===1?r&&t>1.63&&!i.high?f(0):t>1.86?u("drop and cross",0):h("turn and drop",1,.55,.42):t>1.9?u("forward cross",0):h("forward drive",1)}function ox(i,e,t,n,s,r,o,a=!0,c={}){const l=i.leg,h=[[],[]],u=e.stretch&&e.back?[Wr[0],[.45,-.185,25]]:Wr,f=c.startFeet||Di(t,e.serve?e.feet:u,l),d=Q=>{var ae;return((ae=h[Q].at(-1))==null?void 0:ae.to)||f[Q]};function p(Q,ae,ve,ye,V,Ne,pe){h[Q].push({i:Q,t:ae,end:ve,from:d(Q),to:ye,height:V*l,type:Ne,...pe})}const v=e.lunge?[0,1].map(Q=>{const ae=e.feet,ve=e.keys.find(V=>V.t===0).v[0];return{p:n.clone().addScaledVector(xl(ve+90),Pr(Q)*i.hip).addScaledVector(xl(ae.dir),(Q?-ae.trail:ae.lead)*l),yaw:ae.dir+(Q?56:0)}}):Di(n,e.name.startsWith("drive")?e.feet.map(([Q,ae,ve])=>[Q*1.35,ae,ve]):e.feet,l),m=e.air?(e.jump?$.jumpRise:$.scissorRise)*l/$.referenceLeg:0,g=Math.sqrt(2*m/$.gravity)*$.hang,w=-g,b=e.jump?w-$.load:e.plant,M=e.jump?g+$.absorb:e.release,N=Q=>m?m*Math.max(0,1-Math.abs(Q/g)**$.apex):0,A=e.name==="split-step",I=!e.quiet&&!e.serve&&!A,D=Or(ke((n.x-t.x)/l*.072,-.1,.1),.115).multiplyScalar(e.jump?l:0),x=n.clone().sub(D),y=n.clone().add(D),S=(Q,ae)=>Di(Q,ae.slice(1).map(([ve,,ye,V])=>[ve,ye,V]),l),_=e.jump?S(x,zo[0]):v,T=e.jump?S(y,zo.at(-1)):e.air?Di(n,e.landing,l):_,C=e.jump?Math.min(.072,(o-g)*.16):0,E=e.jump?{p:T[0].p.clone().addScaledVector(Or(-.022,-.043),l),yaw:-17}:null,O=e.serve?Di(n,e.feet,l):Di(s,u,l),B=(Q,ae)=>Q.p.distanceTo(ae.p)<.58*l;if(I)for(const Q of[0,1]){const ae=Q===0&&E?E:T[Q];B(O[Q],ae)&&Math.abs(O[Q].yaw-ae.yaw)<65&&(O[Q]=ae,!c.startFeet&&t.equals(s)&&(f[Q]=ae))}const H=r+b,Z=A?.158:Math.min($.split*1.24,H*.203),le=A?-.079:ke((c.splitAt??-r+.12)-Z*.56,-r+.014,b-Z-.13),ie=le+Z,ce=!e.quiet&&!e.serve&&!c.received;if(ce){const Q=A?f:Di(t,[[-.499,.056,-24],[.499,u===Wr?-.056:-.188,24]],l);for(const ae of[0,1]){const ye=!A&&B(Q[ae],_[ae])&&f[ae].p.distanceTo(_[ae].p)<.58*l&&Math.abs(_[ae].yaw-f[ae].yaw)<78?_[ae]:Q[ae];p(ae,le,ie,ye,.087,"split")}}const De=[];function j(Q,ae,ve,ye,V,Ne){const pe=ae.clone().sub(Q),Ce=pe.length()/l,we=V-ye,Be=Math.abs(pe.x)>Math.abs(pe.z)*1.25,Le=Be?pe.x<0?0:1:pe.z<0?1:0,F=Ce*l>we*$.run*.58,L=ve.map((Y,K)=>Y.p.distanceTo(d(K).p)/l),te=ve.map((Y,K)=>L[K]>.001||Math.abs(d(K).yaw-Y.yaw)>1),me=c.fast??(e.hard||e.name.startsWith("drive")),he=c.late??(e.stretch||F),{name:fe,beats:Oe}=rx({clip:e,back:Ne,d:Ce,side:Be,lead:Le,urgent:F,fast:me,late:he,need:te,reach:L}),Ae=fe==="push and glide"||fe==="shuffle in",Ie=Ne?Ae?.455+.098*Math.max(0,Ce-1.5):(e.jump?.532:.561)+.152*Math.max(0,Ce-1.6):.61+.103*Ce,Ve=Math.min(we,Oe.length===1?.37:Ie),P=Ne?ye:e.lunge?V-Ve:Math.min(V-Ve,ye+.068),X={name:fe,start:P,end:P+Ve,source:Q,target:ae,back:Ne,d:Ce,dir:pe.normalize(),fast:me,late:he,glide:Ae,beats:[]};De.push(X);for(const[Y,K,ee,Me=1,oe]of Oe){const de=ve[Y],z=d(Y),_e=e.high&&e.back&&!Ne?67:Ne?Pr(Y)*16:Be?Pr(Y)*18:pe.z<0?-42:6,ne=Me===1?de:{p:z.p.clone().lerp(de.p,Me),yaw:_e},ue=B(z,ne)&&Math.abs(z.yaw-ne.yaw)>45,Ee=e.lunge&&!Ne&&Y===0&&Me===1?"heel":Ne?"push":"stride",Ge=ue?.035:$.stepHeight*ke(z.p.distanceTo(ne.p)/l*.72,.55,Be?.81:Ae?.9:1.19);p(Y,P+Ve*K,P+Ve*ee,ne,Ge,Ee,{glide:Ae,phase:Ne?"return":"out",pattern:fe,role:ue?"pivot":oe||(ee===1?"brake":Me<1?"open":"drive")}),X.beats.push(h[Y].at(-1))}return X}if(e.serve&&c.startFeet){const Q=Di(t,e.feet,l);let ve=(c.stepAt??-r)+.02;for(const ye of e.backFoot?[0,1]:[1,0])f[ye].p.distanceTo(Q[ye].p)<.07*l&&Math.abs(f[ye].yaw-Q[ye].yaw)<14||(p(ye,ve,ve+.19,Q[ye],.085,"stride"),ve+=.13)}let re=null;if(I){const Q=j(t,x,_,ce?ie+.036:-r,b,!1);if(e.air)for(let ve=0;ve<2;ve++)p(ve,w,g,T[ve],0,"scissor");E&&p(0,g,g+C,E,0,"lower");const ae=j(y,s,O,e.jump?g+.106:M,o,!0);if(e.jump){const ve=[0,1].map(V=>({keys:zo.map(Ne=>({t:Ne[0],v:Ne[V+1],ease:.84}))})),ye=V=>n.clone().addScaledVector(D,V/g);re={down:C,span:ae.end-g,start:Q.start,touch:y,centreAt:ye,kicks:ve}}}const se=Q=>Q<.12?Q*Q/.2112:Q>.88?1-(1-Q)*(1-Q)/.2112:(Q-.06)/.88;function J(Q,ae){let ve=f[Q],ye=0,V=-1;for(const[Ne,pe]of h[Q].entries()){if(ae<pe.t)break;if(ae>=pe.end){ve=pe.to,V=Ne,ye=pe.type==="heel"?-15*(1-Ke((ae-pe.end)/.068)):0;continue}const Ce=(ae-pe.t)/(pe.end-pe.t),we=pe.glide?se(Ce)+(pe.role==="brake"?1:-1)*.045*Math.sin(Math.PI*Ce)**2:pe.pattern==="chasse"&&pe.role!=="open"?Ke(Ce)+(pe.role==="close"?-.092:.092)*Math.sin(Math.PI*Ce)**2:Ke(Ce),Be=pe.from.p.clone().lerp(pe.to.p,we);pe.arc&&Be.addScaledVector(pe.arc,Math.sin(Math.PI*Ce)**2);const Le=pe.type==="scissor",F=Math.sin(Math.PI*Ce);if(Le&&e.jump){const[te,me,he,fe,Oe]=th(re.kicks[Q],Ce),Ae=Ke((Ce-.17)/.17)*Ke((.523-Ce)/.106),Ie=i.rest.R.thigh/l,Ve=((a?$.impactScale*$.heelKick:0)-Math.max(0,Ie-.51)*1.12)*Ae;return Be.copy(re.centreAt(ae)).addScaledVector(je(te,me+Ve,he),l),Be.y+=N(ae),{p:Be,yaw:fe,pitch:Oe,plant:Ce===0?Ne:null,type:pe.type,u:Ce}}if(pe.type==="lower")return Be.y=zo.at(-1)[1][1]*l*(1-Ce),{p:Be,yaw:pe.from.yaw+(pe.to.yaw-pe.from.yaw)*we,pitch:0,plant:null,type:pe.type,u:Ce};Be.y=Le?N(ae)+l*F*(Q?.085:.165):pe.height*F**1.25,Le&&(Be.x+=Pr(Q)*l*.125*F);const L=Le?F*(Q?24:35):pe.type==="heel"?12*F-15*we:F*12;return{p:Be,yaw:pe.from.yaw+(pe.to.yaw-pe.from.yaw)*we,pitch:L,plant:null,type:pe.type,u:Ce}}return{p:ve.p.clone(),yaw:ve.yaw,pitch:ye,plant:V}}for(const Q of h.flat()){if(!["stride","push","heel"].includes(Q.type))continue;const ae=Q.to.p.clone().sub(Q.from.p),ve=Or(-ae.z,ae.x).normalize();let ye=0;for(let V=1;V<12;V++){const Ne=V/12,pe=Q.t+(Q.end-Q.t)*Ne,Ce=J(Q.i,pe).p.sub(J(1-Q.i,pe).p);if(Ce.y=0,Ce.length()>.405*l)continue;const we=Ce.dot(ve),Be=Math.sqrt(Math.max(0,(.463*l)**2-Ce.lengthSq()+we*we)),Le=(Math.sign(we||1)*Be-we)/Math.sin(Math.PI*Ne)**2;Math.abs(Le)>Math.abs(ye)&&(ye=ke(Le,-.33*l,.33*l))}ye&&(Q.arc=ve.multiplyScalar(ye))}const ge=De.map(Q=>{const ae=Math.max(-r,Q.start-.06),ve=Q.back?Math.min(o,Q.end+.06):Math.min(b,Q.end+.05),ye=ke(($.flatOut-Q.d*l/(Q.end-Q.start))/1.6),V=Q.back?re?0:-$.settleHome:$.burst;return{lo:ae,hi:ve,shift:V*ye*(ve-ae)}}).filter(Q=>Q.shift&&Q.hi-Q.lo>.12),Te=Q=>{for(const{lo:ae,hi:ve,shift:ye}of ge)if(Q>ae&&Q<ve)return Q+ye*Math.sin(Math.PI*(Q-ae)/(ve-ae))**2;return Q};return{tracks:h,passages:De,finish:O,before:r,after:o,launch:w,land:g,settle:b,release:M,rise:m,attack:re,sample(Q){const ae=Te(Q),ve=[J(0,ae),J(1,ae)],ye=t.clone(),V=Or(0,0);let Ne=0,pe=0,Ce=0,we=0,Be=0,Le=0;for(const me of De){const{start:he,end:fe,source:Oe,target:Ae,back:Ie,dir:Ve,d:P}=me,X=Ie&&re?g:Math.max(-r,he-(Ie?me.glide?.052:.081:.063)),Y=Math.min(fe+(Ie?re?0:.026:e.jump?.04:.066),Ie?o:0),K=ke((ae-X)/(Y-X)),ee=Ke(K)+(e.lunge&&Ie?.057*Math.sin(K*Math.PI)**2:0);if(ae>=X&&ye.copy(Oe).lerp(Ae,ee),!me.beats.length)continue;const Me=ke(P,.33,1);if(!Ie){const _e=Me*(me.late?.35:1),ne=Ou((ae-X+.1)/.2)*Ke((ae+r)/.09),ue=Ou((ae-Y+.13)/.34);ye.addScaledVector(Ve,l*(ue*$.overshoot*(re?.4:1)*Me-ne*$.counter*_e)),Le+=ne*_e,V.addScaledVector(Ve,ue*Me*.55-ne*_e*.5)}if(K===0||K===1)continue;const oe=Math.sin(Math.PI*K)**2,de=Math.sin(Math.PI*ke((K-.68)/.32))**2;Ne+=Me*(oe-.67*de),pe+=Me*de;for(const _e of me.beats){if(_e.end===fe||_e.role==="close")continue;const ne=Ke(1-Math.abs(ae-_e.end-.028)/.153)*oe;Ne-=.78*ne,Ce+=Pr(_e.i)*ne}Ie&&me.fast&&(we=oe*(me.late?1:.68)),!Ie&&e.high&&(Be=oe*(e.back?1:-1));const z=ke((dc(K+.02)-2*dc(K)+dc(K-.02))/4e-4/6,-1.1,1.1);V.addScaledVector(Ve,Me*(z+.35*oe))}const F=N(ae);if(re){if(ae>=w&&ae<=g)ye.copy(re.centreAt(ae));else if(ae>b&&ae<w){const me=(ae-b)/(w-b);ye.lerp(re.centreAt(ae),Ke(me))}}const L=ve[0].type==="split"?Math.sin(ve[0].u*Math.PI)**1.5:0,te=ce?Ke((ae-ie+.024)/.085)*Ke((ie+.208-ae)/.147):0;return{centre:ye,shoes:ve,jump:F,split:L,sink:te,drive:V,glide:Ne,brake:pe,loadSide:Ce,guard:we,open:Be,gather:Le}}}}const ax=i=>i==="jump-smash"||i==="round-the-head"?1:i.startsWith("smash")||i==="scissor-jump"?.72:i.startsWith("drive")?.42:0;function cx(){const e=[];for(let s=0;s<11;s++){const r=s/11*Math.PI*2,o=s%2?.66:1,a=.11;e.push(Math.cos(r-a)*.3,Math.sin(r-a)*.3,0,Math.cos(r)*o,Math.sin(r)*o,0,Math.cos(r+a)*.3,Math.sin(r+a)*.3,0)}const t=new Pt;t.setAttribute("position",new mt(e,3));const n=new pt(t,new Ct({color:16774840,transparent:!0,depthWrite:!1,depthTest:!1,side:Kt}));return n.renderOrder=10,n.frustumCulled=!1,n.visible=!1,n}let fc;function lx(){if(!fc){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,"#fff"),n.addColorStop(.62,"#ffffffd0"),n.addColorStop(1,"#ffffff00"),t.fillStyle=n,t.fillRect(0,0,64,64),fc=new vs(e)}const i=new vf(new Hl({map:fc,color:16511967,transparent:!0,depthWrite:!1}));return i.visible=!1,i}const ku=new WeakMap;function hx(i){let e=ku.get(i);if(e)return e;const t=[],n=(o,a,c)=>{const{legs:l}=i.sample(o);for(const h of c)t.push({t:o,power:a,p:l[h].spot.clone().setY(0)})};i.clip.jump&&(n(i.steps.launch,.6,[0,1]),n(i.steps.land,1,[0,1]));const s=i.steps.tracks.flat().find(o=>o.type==="split");if(s&&!i.clip.quiet&&!i.bounce&&n(s.end,.34,[0,1]),i.clip.lunge){const o=i.steps.tracks.flat().find(a=>a.type==="heel");o&&n(o.end,.75,[0])}const r=ax(i.name);return e={floor:t,hit:r,bed:r?i.sample(0).bat.bed.clone():null},ku.set(i,e),e}function ux(i){const e=cx(),t=Array.from({length:32},lx);return i.add(e,...t),(n,s)=>{e.visible=!1;for(const h of t)h.visible=!1;if(!s)return;const{floor:r,hit:o,bed:a}=hx(s),c=n.t/$.burstTime;o&&n.t>=0&&c<1&&(e.visible=!0,e.position.copy(a),e.scale.setScalar($.burstSize*o*(.45+.55*Math.sqrt(c))),e.rotation.z=.35*c,e.material.opacity=1-c*c);let l=0;for(const h of r){const u=(n.t-h.t)/$.dustTime;if(u<0||u>=1)continue;const f=1-(1-u)**3;for(let d=0;d<8&&l<t.length;d++,l++){const p=t[l],v=d/8*Math.PI*2+.4,m=(.1+.46*f)*h.power;p.visible=!0,p.position.set(h.p.x+Math.cos(v)*m,.05+.13*f*(d%2?1:.55),h.p.z+Math.sin(v)*m),p.scale.setScalar($.dustSize*h.power*(.55+.8*f)*(d%3?1:1.25)),p.material.opacity=ke(.85*(1-u)*h.power)}}}}function ta(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Pt;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Bu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=Bu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Bu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Dt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function zu(i,e){if(e===Mp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===fl||e===jd){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===fl)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class nh extends vr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gx(t)}),this.register(function(t){return new vx(t)}),this.register(function(t){return new Tx(t)}),this.register(function(t){return new Ax(t)}),this.register(function(t){return new Rx(t)}),this.register(function(t){return new xx(t)}),this.register(function(t){return new yx(t)}),this.register(function(t){return new Mx(t)}),this.register(function(t){return new bx(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new Sx(t)}),this.register(function(t){return new _x(t)}),this.register(function(t){return new Ex(t)}),this.register(function(t){return new wx(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new Cx(t)}),this.register(function(t){return new Lx(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Gr.extractUrlBase(e);o=Gr.resolveURL(l,this.path)}else o=Gr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Rf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Pf){try{o[ot.KHR_BINARY_GLTF]=new Px(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Wx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:o[u]=new px;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ix(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[u]=new Dx;break;case ot.KHR_MESH_QUANTIZATION:o[u]=new Ux;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function dx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class fx{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new We(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],fn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Jl(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new G_(h),l.distance=u;break;case"spot":l=new H_(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class px{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,n){const s=[];e.color=new We(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],fn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}}class mx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class gx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(a,a)}return Promise.all(r)}}class vx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class _x{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class xx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],fn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Bt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class yx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Mx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],fn),Promise.all(r)}}class bx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Sx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],fn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Bt)),Promise.all(r)}}class wx{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Ex{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Tx{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Ax{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Rx{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Cx{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class Lx{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Ln.TRIANGLES&&l.mode!==Ln.TRIANGLE_STRIP&&l.mode!==Ln.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const p of u){const v=new $e,m=new W,g=new vt,w=new W(1,1,1),b=new xf(p.geometry,p.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,M),c.SCALE&&w.fromBufferAttribute(c.SCALE,M),b.setMatrixAt(M,v.compose(m,g,w));for(const M in c)if(M==="_COLOR_0"){const N=c[M];b.instanceColor=new gl(N.array,N.itemSize,N.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&p.geometry.setAttribute(M,c[M]);Rt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Pf="glTF",Ir=12,Hu={JSON:1313821514,BIN:5130562};class Px{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ir),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ir,r=new DataView(e,Ir);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Hu.JSON){const l=new Uint8Array(e,Ir+o,a);this.content=n.decode(l)}else if(c===Hu.BIN){const l=Ir+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ix{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=yl[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=yl[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Ks[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],m=c[p];m!==void 0&&(v.normalized=m)}u(d)},a,l,fn,f)})})}}class Dx{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Ux{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class If extends ro{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,v=p-l,m=-2*d+3*f,g=d-f,w=1-m,b=g-f+u;for(let M=0;M!==a;M++){const N=o[v+M+a],A=o[v+M+c]*h,I=o[p+M+a],D=o[p+M]*h;r[M]=w*N+b*A+m*I+g*D}return r}}const Nx=new vt;class Fx extends If{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Nx.fromArray(r).normalize().toArray(r),r}}const Ln={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ks={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vu={9728:dn,9729:wn,9984:kd,9985:jo,9986:Ur,9987:vi},Gu={33071:Gi,33648:oa,10497:us},pc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ox={CUBICSPLINE:void 0,LINEAR:Jr,STEP:Zr},mc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $l({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function is(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Bx(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function zx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hx(i){let e;const t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gc(t.attributes):e=i.indices+":"+gc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gc(i.targets[n]);return e}function gc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ml(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Gx=new $e;class Wx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new B_(this.options.manager):this.textureLoader=new X_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return is(r,a,s),mi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Gr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=pc[s.type],a=Ks[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Dt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=pc[s.type],l=Ks[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let v,m;if(d&&d!==u){const g=Math.floor(f/d),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let b=t.cache.get(w);b||(v=new l(a,g*d,s.count*d/h),b=new mf(v,d/h),t.cache.add(w,b)),m=new eo(b,c,f%d/h,p)}else a===null?v=new l(s.count*c):v=new l(a,f,s.count*c),m=new Dt(v,c,p);if(s.sparse!==void 0){const g=pc.SCALAR,w=Ks[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,N=new w(o[1],b,s.sparse.count*g),A=new l(o[2],M,s.sparse.count*c);a!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,D=N.length;I<D;I++){const x=N[I];if(m.setX(x,A[I*c]),c>=2&&m.setY(x,A[I*c+1]),c>=3&&m.setZ(x,A[I*c+2]),c>=4&&m.setW(x,A[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Vu[f.magFilter]||wn,h.minFilter=Vu[f.minFilter]||vi,h.wrapS=Gu[f.wrapS]||us,h.wrapT=Gu[f.wrapT]||us,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==dn&&h.minFilter!==wn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(v){const m=new Wt(v);m.needsUpdate=!0,f(m)}),t.load(Gr.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),mi(u,o),u.userData.mimeType=o.mimeType||Vx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Mf,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new ba,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $l}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){const u=s[ot.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],fn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Bt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kt);const h=r.alphaMode||mc.OPAQUE;if(h===mc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===mc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ct&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ct&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ct){const u=r.emissiveFactor;a.emissive=new We().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&o!==Ct&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&is(s,u,r),u})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Wu(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=Hx(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Wu(new Pt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?kx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],m=o[d];let g;const w=l[d];if(m.mode===Ln.TRIANGLES||m.mode===Ln.TRIANGLE_STRIP||m.mode===Ln.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Vl(v,w):new pt(v,w),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Ln.TRIANGLE_STRIP?g.geometry=zu(g.geometry,jd):m.mode===Ln.TRIANGLE_FAN&&(g.geometry=zu(g.geometry,fl));else if(m.mode===Ln.LINES)g=new yf(v,w);else if(m.mode===Ln.LINE_STRIP)g=new Sa(v,w);else if(m.mode===Ln.LINE_LOOP)g=new l_(v,w);else if(m.mode===Ln.POINTS)g=new h_(v,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&zx(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),mi(g,r),m.extensions&&is(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&is(s,u[0],r),u[0];const f=new Un;r.extensions&&is(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(Fl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new kl(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new $e;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Gl(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],v=d.target,m=v.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,w=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",w)),l.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let w=0,b=f.length;w<b;w++){const M=f[w],N=d[w],A=p[w],I=v[w],D=m[w];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const x=n._createAnimationTracks(M,N,A,I,D);if(x)for(let y=0;y<x.length;y++)g.push(x[y])}return new I_(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Gx)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new _f:l.length>1?h=new Un:l.length===1?h=l[0]:h=new Rt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),mi(h,r),r.extensions&&is(n,h,r),r.matrix!==void 0){const u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Un;n.name&&(r.name=s.createUniqueName(n.name)),mi(r,n),n.extensions&&is(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof En||f instanceof Wt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Ui[r.path]===Ui.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Ui[r.path]){case Ui.weights:l=or;break;case Ui.rotation:l=ar;break;case Ui.position:case Ui.scale:l=cr;break;default:switch(n.itemSize){case 1:l=or;break;case 2:case 3:default:l=cr;break}break}const h=s.interpolation!==void 0?Ox[s.interpolation]:Jr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+Ui[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ml(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof ar?Fx:If;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Xx(i,e,t){const n=e.attributes,s=new wi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new W(c[0],c[1],c[2]),new W(l[0],l[1],l[2])),a.normalized){const h=Ml(Ks[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new W,c=new W;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=Ml(Ks[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new ei;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Wu(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=yl[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return lt.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),mi(i,e),Xx(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Bx(i,e.targets,t):i})}const bn=(i,e,t)=>i+(e-i)*t,qx=i=>{const e=ke(i);return e*e*e*(10+e*(6*e-15))},lr=(i,e,t)=>qx((i-e)/(t-e)),rt=(i,e,t,n,s)=>lr(i,e,t)*lr(i,s,n),$s=je(1,0,0),Df=je(0,1,0),Yx=je(0,0,1),xi=(i,e)=>new vt().setFromAxisAngle(i,e*It);function jx(i){const e=i.length,t=i.map(o=>o.t),n=t.slice(1).map((o,a)=>o-t[a]),s=i.map(o=>o.v.map(()=>0)),r=(o,a)=>(i[o+1].v[a]-i[o].v[a])/n[o];for(let o=0;o<s[0].length;o++){const a=[0];for(let c=1;c<e-1;c++){const l=n[c],h=n[c-1],u=2*(l+h)-l*a[c-1];a[c]=h/u,s[c][o]=(3*(l*r(c-1,o)+h*r(c,o))-l*s[c-1][o])/u}for(let c=e-2;c>0;c--)s[c][o]-=a[c]*s[c+1][o]}return o=>{let a=0;for(;a<e-2&&o>t[a+1];)a++;const c=ke((o-t[a])/n[a]);return i[a].v.map((l,h)=>bn(l,i[a+1].v[h],Ke(c))+n[a]*c*(1-c)*((1-c)*s[a][h]-c*s[a+1][h]))}}function Kx({a:i,b:e}){const t=o=>Math.acos(ke((o*o*(i+e)**2-i*i-e*e)/(2*i*e),-1,1))/It,n=o=>Math.atan2(e*Math.sin(o*It),i+e*Math.cos(o*It))/It;return{flex:t,shoulder:n,reach:o=>Math.sqrt(i*i+e*e+2*i*e*Math.cos(o*It))/(i+e),upper:o=>xi(Df,o[7]).multiply(xi($s,-o[8])).multiply(xi(Yx,-o[10])).multiply(xi($s,n(t(o[9]))))}}const ha=(i,e,t)=>lr(i,e-t,e+t),jt=(i,e,t)=>ha(i,e,t)-ha(0,e,t);function $x(i,e){const{keys:t,high:n,back:s,lunge:r,serve:o,name:a}=i,c=t.findIndex(x=>x.t===0),l=t[c].v,h=t[c-(n&&!s?3:2)].v,u=t[c+1].v,f=a.startsWith("lob"),d=a.startsWith("net"),p=a.startsWith("drop"),v=s?-1:1,m=!r&&!n&&!o,g=e.upper(h),w=e.upper(l),b=e.upper(u),M=n?s?48:82:r?23:o?29:39,N=n?s?74:102:r?33:o?42:55,A=n?1:o?1.06:m?.85:.96,I=n?1:m?.88:o?1.06:1,D=n?p?47:85:f?54:d?17:r?25:m?48:a.startsWith("high")?68:31;return(x,y)=>{if(y<-.48||y>.34)return;const S=y/A,_=rt(y,-.48,-.265,.08,.34);x[0]=bn(x[0],l[0]+v*M*jt(S,r?-.165:-.142,r?.147:.19),_),x[2]=bn(x[2],l[2]+v*N*jt(S,-.098,.159),_);const T=rt(y,-.342,-.181,.097,.238);if(!T)return;const C=y/I,E=-jt(C,-.057,n&&s?.063:m?.095:.115),O=jt(C,.105,.17),B=w.clone().slerp(g,E);B.multiply(w.clone().invert().multiply(b).slerp(new vt,1-O));const H=e.upper(x).slerp(B,T),Z=e.flex(l[9])+(e.flex(h[9])-e.flex(l[9]))*-jt(C,-.026,.061)+(e.flex(u[9])-e.flex(l[9]))*jt(C,.107,.116);x[9]=bn(x[9],e.reach(Math.max(11,Z)),T),x[11]=bn(x[11],l[11]+(l[11]-h[11])*jt(C,-.057,.106),T),x[21]=bn(x[21],l[21]+v*(n?59:m?49:o?72:29)*jt(C,-.021,o?.045:.067),T);const le=jt(C,0,p?.078:n?.104:o?.081:.094),ie=jt(C,.098,.144),ce=n?s?22:-16:v*(f?-36:-15);for(const[De,j,re]of[[17,D,u[17]-l[17]-D*.44],[18,ce*.46,ce*.6],[19,v*(n?-57:-28),0]]){const se=jt(C,-.123,.133),J=l[De]-h[De]-.5*j;x[De]=bn(x[De],l[De]+j*le+re*ie+J*se,T)}return H.multiply(xi($s,-e.shoulder(e.flex(x[9]))))}}function Zx(i,e){const t=h=>i.keys.find(u=>u.phase===h).v,n=e.upper(t("Racket drop")),s=e.upper(t("Contact")),r=e.upper(t("Loaded")),o=e.upper(t("Hammer")),a=e.flex(t("Racket drop")[9]),c=e.flex(t("Contact")[9]),l=i.force??1;return(h,u,f)=>{const d=rt(u,-.32,-.185,.044,.18);h[0]=bn(h[0],21+92*jt(u,-.101,.175)+16*jt(u,.086,.144),d);const p=i.jump?f:0;if(h[2]=bn(h[2],6+(109+$.bowTurn*p)*jt(u,-.066,.116)+42*jt(u,.071,.134),d),h[3]=bn(h[3],9-11*(1-l)+(34*l+$.bow*p)*jt(u,-.061,.11),rt(u,-.22,-.138,-.035,.068)),u<-.218||u>=.077)return;const v=r.clone().premultiply(xi(Df,-$.drawBack*p)).slerp(n,ha(u,-.122,.101));v.premultiply(xi($s,-5*rt(u,-.16,-.098,-.084,-.044)));const m=v.slerp(s,ha(u,-.039,.025)),g=rt(u,-.063,-.029,-.028,0);m.premultiply(xi($s,-8*g));const w=jt(u,.019,.082)/jt(.048,.019,.082);m.multiply(s.clone().invert().multiply(o).slerp(new vt,1-w));const b=e.upper(h).slerp(m,rt(u,-.218,-.17,.023,.077)),M=ke(1+u/.087),N=e.reach(bn(a,c,1-(1-M**3.25)**2));return h[9]=bn(h[9],N,rt(u,-.154,-.085,0,.043)),b.multiply(xi($s,-e.shoulder(e.flex(h[9]))))}}function Jx(i,e,t){const{before:n,after:s,tracks:r}=e,{clock:o=0,period:a=n+s}=t,c=2*Math.PI*Math.max(1,Math.round(a/1.28))/a,l=r.flat().filter(u=>!["split","lower","scissor"].includes(u.type)),h=(u,f)=>{let d=0;for(const p of l){const v=p.end-p.t,m=Math.max(.157,v*.8),g=(u+f-(p.t+p.end)*.5)/m;Math.abs(g)<1&&(d+=(p.i?-1:1)*Math.min(1,v/.266)*(.5+.5*Math.cos(Math.PI*g)))}return d};return(u,f,d)=>{const p=c*(o+f),{jump:v,hit:m,quiet:g,serve:w}=i,b=i.group==="Reactions",M=g&&!b,N=i.name==="split-step",A=!m&&!g&&!N,I=Math.min(f+n,s-f),D=lr(I,0,.17),x=M?1:b?1-rt(f,-.69,-.32,.43,.86):m?1-rt(f,v?-.98:-.61,v?-.62:-.24,v?.4:.17,v?.83:.63):1,y=Math.sin(p),S=Math.cos(p),_=bn(1,x,D),T=i.travel[0],C=i.travel[1],E=Math.sign(T||1),O=m?rt(f,-n,-n+.18,-.46,-.2):A?rt(f,-n,-n+.21,-.18,.24):0,B=h(f,.048)*D,H=h(f,0)*D,Z=h(f,-.055)*D,le=t.impact===!1?0:$.impactScale,ie=(m?x:1)*$.stepDrive*(.67+.33*le),ce=(.68+.32*le)*D*(m?x:1),De=d.drive.x*ce,j=d.drive.z*ce,re=d.brake*ce,se=d.loadSide*ce,J=d.split,ge=d.sink*(m?x:1),Te=m?v?11:w?0:8:A?19:0,Q=m&&!v?rt(f,-.48,-.242,-.188,-.02):0,ae=m&&!v?rt(f,.015,.152,.21,.53):0,ve=E*(Q-ae);if(u[0]+=_*5.7*y+ie*10*B+O*E*6,u[1]+=_*(.022*Math.sin(2*p-.7)+.014*S)-.071*ge+.072*J,u[2]+=_*6.8*Math.sin(p-.45)-ie*8*H,u[3]+=_*3.1*Math.cos(2*p)-5*J+6*ge,u[4]+=_*3.1*S+ie*4*H-3*ve,u[0]+=d.open*ce*18,u[2]+=d.open*ce*12,u[4]-=$.stepLean*De+5*se,u[3]+=$.stepLean*j+4*re,u[1]+=.071*d.glide*ce-.016*re-$.gather*d.gather*ce,u[3]+=5*d.gather*ce,u[12]+=9*De,u[13]+=8*re-6*j,u[5]+=_*8.4*Math.sin(p+.85)+E*Te*O+ie*4.2*B,u[6]+=_*3.2*Math.sin(2*p+.3)+ie*2.7*H+(C<0?-8:5)*O,u[7]+=_*6.7*Math.sin(p-.48)+ie*10*Z,u[8]+=(i.hammer&&f>=0?-1:1)*(_*4*Math.cos(2*p-.42)-ie*11*Z+5*J),u[8]+=d.guard*ce*16,u[9]+=_*.029*Math.sin(p+.6)-ie*.053*Z,u[12]+=_*10*Math.sin(p+.29)-ie*16*Z+ve*8,u[13]+=_*6*Math.cos(2*p-.9)+ie*19*Z+9*J,u[14]+=_*.05*S+ie*.069*Z,u[15]+=ie*13*Z,u[17]+=_*5*Math.cos(p-.5)-ie*6*Z,u[18]+=_*6*Math.sin(p-.8)+ie*6*H,d.rock=_*$.heelRock*(1-J)*(1-ge),d.beat=p,d.shift=_*.077*y+ie*.049*B+.061*ve,d.forward=_*.027*Math.sin(2*p+.7)+.044*ae-.041*Q,d.curve=_*3.6*S+ie*5*H+4*Q-3*ae,d.shoulder=ie*.11*Z+.07*_*S,d.hipTilt=_*2.7*S+ie*4*H+3.5*ve,d.hipPitch=_*(2.5*y+2*Math.cos(2*p))+ie*4*Z+4*ge+3*Q,d.shift+=.037*De+.04*se,d.hipTilt+=3*se,d.forward+=.032*j,d.hipPitch+=5*re,b){const ye=i.won,V=rt(f,-.57,-.23,-.17,.085),Ne=rt(f,-.16,.06,.22,.67);d.shift+=.14*(Ne-V),d.hipTilt+=6*(Ne-V),d.hipPitch+=8*V+(ye?-5:7)*Ne,u[0]+=(ye?13:-11)*Ne,d.curve+=V*6+Ne*(ye?-5:10),u[1]-=.078*V+(ye?0:.095*Ne),u[5]+=(ye?12:-16)*rt(f,-.46,-.17,.06,.64),u[6]+=(ye?-8:9)*rt(f,-.32,-.06,.14,.53),u[12]+=ye?16*V+21*Ne:23*Ne,u[13]+=ye?19*Ne:-8*V,u[14]+=ye?.237*rt(f,-.258,-.08,.017,.23):0}}}function Qx(i,e){const t=e.period??3;return(n,s,r)=>{const o=th(i,n),a=2*Math.PI*((e.clock??0)+s)/Math.max(1,t/400),c=Math.sin(a*.9)*(1-lr(s,-.5,-.3)*lr(s,.9,.5));return o[1]+=.007*c,o[2]+=1.1*c,o[12]+=1.6*c,r.rock=0,r.beat=0,r.curve=c*.8,r.shoulder=0,r.shift=o[22],r.forward=o[23],r.pivot=o[24],r.hipTilt=0,r.hipPitch=0,r.compression=0,r.target=null,o}}function Xu(i,e,t,n){if(e.serve)return Qx(e,n);const s=jx(e.keys),r=Kx(i.rest.R),o=e.hammer?Zx(e,r):e.hit?$x(e,r):null,a=Jx(e,t,n);return(c,l,h)=>{const u=s(c);if(e.hammer){const d=th(e,c);for(const p of[7,8,9,10,11,17,18,19,20,21])u[p]=d[p]}a(u,l,h);const f=n.impact===!1?0:$.impactScale;if(h.compression=0,e.jump){const d=rt(l,t.launch-.09,-.216,-.116,-.005),p=rt(l,t.launch-.259,t.launch-.13,t.launch-.105,t.launch),v=rt(l,t.land,t.land+.078,t.land+.089,t.land+.217);u[3]+=f*($.gatherLean*p-$.bow*d+$.landingFold*v),u[4]-=f*$.bowTilt*d,u[5]-=4*f*d,u[6]-=6*rt(l,t.launch-.42,t.launch-.127,t.launch-.079,t.launch+.09)+f*11*d,u[7]-=f*(.6*$.armSweep*rt(l,t.launch-.372,t.launch-.135,t.launch-.115,t.launch+.035)+$.drawBack*d),u[8]-=f*13*p,u[12]+=f*$.armSweep*p,u[13]+=f*($.reachUp*d-23*p),u[14]+=f*.011*d,u[17]-=f*7*d,u[2]-=f*10*d,u[1]-=f*.04*v;const m=f*rt(l,t.land-.016,t.land+.093,t.land+.114,t.land+.25);u[8]+=m*$.armLag,u[13]-=m*$.armLag,h.squash=f*v,h.compression=f*($.gatherDip*p+$.landingDip*v),h.curve+=f*(9*d+6*v),h.hipPitch+=f*(8*p-13*rt(l,t.launch-.064,-.238,-.21,0)+9*v),h.hipPitch+=12*rt(l,-.204,.012,.107,.336),h.shift*=1-rt(l,t.launch-.1,t.launch,t.land,t.land+.13),h.forward*=1-rt(l,t.launch-.1,t.launch,t.land,t.land+.13)}if(e.lunge){const d=rt(l,-.46,-.299,-.257,-.117),p=rt(l,-.179,-.055,-.05,0),v=rt(l,.015,.166,.202,.4),m=rt(l,-.46,-.25,-.16,.045),g=rt(l,-.223,-.044,.03,.225),w=e.back?-1:1;u[1]+=f*(-$.gatherDip*d-$.lungeDip*p+.064*v),u[3]+=f*(9*d-8*v)+$.lungeLean*g,u[4]+=w*(f*8*d+8*g),u[7]-=w*f*16*d,u[12]+=f*($.armSweep*m-20*v+(e.back?48:13)*g),u[13]+=f*(24*g-28*d),h.squash=f*.55*g}if(e.hit){const d=f*(e.hammer?e.force??1:e.high?.72:e.serve?.29:.48),p=rt(l,.001,.076,.084,.19),v=rt(l,.068,.168,.184,.302);if(u[3]+=d*($.whip*p-$.recoil*v),u[6]+=d*$.recoil*(2*rt(l,.007,.098,.107,.194)-v),u[13]-=d*11*p,u[14]-=d*.087*p,e.hammer){const m=rt(l,.064,.148,.176,.269);u[7]+=d*$.chopAcross*m,u[8]+=d*$.chopDown*m,u[4]-=d*(e.jump?9:4)*p}u[17]+=d*6*v}return h.target=o==null?void 0:o(u,c,f),u}}const Pn=i=>{const e=ke(i);return e*e*(3-2*e)},vc=new vt;function qu(i,e){const t=i.clone().multiply(e.clone().invert());t.w<0&&t.set(-t.x,-t.y,-t.z,-t.w);const n=Math.hypot(t.x,t.y,t.z);return n<1e-8?new W:new W(t.x,t.y,t.z).multiplyScalar(2*Math.atan2(n,t.w)/n)}const Yu=i=>{const e=i.length();return e<1e-8?new vt:new vt().setFromAxisAngle(i.clone().divideScalar(e),e)},ju=(i,e)=>{const t=i.length();return t<1e-8?i:i.multiplyScalar(e*Math.tanh(t/e)/t)};function ey(i,e,t,n){const r=.004166666666666667,o=Math.ceil((e+t)*240)+1,a=n(-e),c=[[$.armSpring,$.armDamping,$.armDrag*Math.PI/180],[$.armSpring*.95,$.armDamping,$.armDrag*.55*Math.PI/180],[$.armSpring*1.2,$.armDamping*.85,$.racketDrag*Math.PI/180]],l=a.q.map(f=>({q:f.clone(),w:new W})),h=a.e.map(f=>({x:f,v:0})),u=[];for(let f=0;f<o;f++){const d=Math.min(t,-e+f*r),p=f?n(d):a,v=i.hit?d<0?Pn((-d-.06)/.16):Pn((d-.012)/.09):1,m=Pn(Math.min(d+e,t-d)/.2)*$.looseness,g=v*m,w=i.hit?m*(d<0?Pn((-d-.17)/.17):Pn((d-.012)/.1)):m,b=i.hammer?m*(d<0?Pn((-d-.36)/.16):Pn((d-.12)/.12)):g,M=i.hammer?m*(d<0?Pn((-d-.27)/.14):Pn((d-.02)/.09)):w*(i.lunge?.5:1),N=l.map((D,x)=>{const[y,S]=c[x],_=2*Math.PI*y,T=qu(p.q[x],D.q).multiplyScalar(_*_).addScaledVector(D.w,-2*S*_);return D.w.addScaledVector(T,r),D.q.premultiply(Yu(D.w.clone().multiplyScalar(r))).normalize(),Yu(ju(qu(D.q,p.q[x]),c[x][2]).multiplyScalar(x===1?g:x===2?i.hammer?b:w:M))}),A=h.map((D,x)=>{const y=2*Math.PI*$.armSpring*.9;return D.v+=((p.e[x]-D.x)*y*y-2*$.armDamping*y*D.v)*r,D.x+=D.v*r,$.elbowDrag*Math.tanh((D.x-p.e[x])/$.elbowDrag)*(x===1?g:M)}),I=[0,1].map(D=>{const x=S=>new W(0,0,1).applyQuaternion(S),y=x(p.q[D]).sub(x(l[D].q));return ju(y.multiplyScalar($.shoulderSwing),$.shoulderSwing*.62).multiplyScalar(D===1?g*.65:M)});u.push({q:N,e:A,clav:I})}return f=>{const d=ke((f+e)*240,0,o-1),p=Math.floor(d),v=Math.min(o-1,p+1),m=d-p,g=u[p],w=u[v];return{q:g.q.map((b,M)=>m?b.clone().slerp(w.q[M],m):b.clone()),e:g.e.map((b,M)=>b+(w.e[M]-b)*m),clav:g.clav.map((b,M)=>b.clone().lerp(w.clav[M],m))}}}function ty(i,e,t,n){const r=.008333333333333333,o=Math.ceil((i+e)*120)+1,a=h=>$.kneeRelax*Pn((h-$.deepAt)/$.kneeBlend)*Math.max(0,$.standing-h);let c=Array.from({length:o},(h,u)=>a(t(Math.min(e,-i+u*r))));const l=Math.round($.kneeEase*120);for(let h=0;h<2;h++)c=c.map((u,f)=>{let d=0;for(let p=f-l;p<=f+l;p++)d+=c[ke(p,0,o-1)];return d/(l*2+1)});return h=>{const u=ke((h+i)*120,0,o-1),f=Math.floor(u),d=Math.min(o-1,f+1),p=c[f]+(c[d]-c[f])*(u-f),v=Pn(Math.min(h+i,e-h)/.07)*(n?Pn(Math.abs(h)/.12):1);if(v>=1)return p;const m=a(t(ke(h,-i,e)));return m+(p-m)*v}}const ny=()=>({q:[vc.clone(),vc.clone(),vc.clone()],e:[0,0],clav:[new W,new W]}),Yi=je(1,0,0),na=je(0,1,0),Gs=je(0,0,1),Zs=(i,e)=>new vt().setFromAxisAngle(i,e*It),tn=i=>Zs(na,i),Cn=i=>Zs(Yi,i),gi=i=>Zs(Gs,i),Sn=(i,e)=>i.clone().sub(e),Xr=(i,e)=>Sn(e,i).normalize(),Vt=(i,e)=>i.clone().applyQuaternion(e),iy=(i,e,t=0)=>tn(i).multiply(Cn(-e)).multiply(gi(t));function qr(i,e){const t=i.clone().cross(e).normalize();return new vt().setFromRotationMatrix(new $e().makeBasis(t.clone().cross(i),t,i))}const Ku=(i,e,t=Yi)=>qr(e,t).multiply(qr(i,Yi).invert()),bl=["R","L"];function sy(i){const e={},t={};for(const[s,r]of Object.entries(i))e[s]=je().setFromMatrixPosition(r);const n=(s,r)=>e[s].distanceTo(e[r]);for(const s of bl){const r=h=>e[h+s],o=(h,u)=>Xr(r(h),r(u)),a=o("hand","fingers"),l=Sn(r("thumb"),r("hand")).addScaledVector(je().setFromMatrixColumn(i["thumb"+s],1),.064).cross(a).normalize().multiplyScalar(s==="R"?1:-1);t[s]={a:n("upperarm"+s,"forearm"+s),b:n("forearm"+s,"hand"+s),thigh:n("thigh"+s,"shin"+s),shin:n("shin"+s,"foot"+s),upper:qr(o("upperarm","forearm"),Yi).invert(),fore:qr(o("forearm","hand"),Yi).invert(),hand:qr(a,l).invert(),curl:a.clone().cross(l).normalize(),size:n("hand"+s,"fingers"+s),quad:o("thigh","shin"),calf:o("shin","foot")}}return{p:e,rest:t,leg:t.R.thigh+t.R.shin,hip:Math.abs(e.thighR.x),width:e.upperarmL.x-e.upperarmR.x}}function $u(i,e){const[t,n,s,r]=i.slice(17);return{q:Cn(t).multiply(gi(n)).multiply(tn(s)),grip:r,thumb:e?Ke((s-80)/55):0}}function _c(i,e){const[t,n,,s]=i.slice(7+5*e);return iy(t,n,(e?1:-1)*s)}function Ws(i,e,t){const n=(i*i+t*t-e*e)/(2*t);return[n,Math.sqrt(Math.max(0,i*i-n*n))]}function ry(i,e){if(!i.hit||i.hammer||i.serve)return e;const t=1;return e>-.46&&e<-.18?e-t*$.snapHold*Math.sin(Math.PI*(e+.46)/.28)**2:e>.06&&e<.36?e+t*$.snapThrough*Math.sin(Math.PI*(e-.06)/.3)**2:e}const xc=(i,e,t)=>ry(i,t<0?t*Math.max(1,-i.keys[0].t/e.before):t*Math.max(1,i.keys.at(-1).t/e.after));function ks(i,e,t,n,s){var j,re;const{p:r,leg:o,rest:a,width:c}=i,l={};function h(se,J,ge){return l[se]={q:J,p:ge},ge}function u(se,J){return Vt(Sn(r[J],r[se]),l[se].q).add(l[se].p)}const f=xc(e,t,n),d=t.sample(n),p=t.perform(f,n,d),v=e.hit&&Math.abs(n)<1e-6;if(!v&&!e.serve&&((j=t.loose)==null?void 0:j.for)!==t.perform){const se=J=>{const ge=xc(e,t,J),Te=t.sample(J),Q=t.perform(ge,J,Te);return{q:[(Te.target||_c(Q,0)).clone(),_c(Q,1),$u(Q,e.back).q],e:[Q[9],Q[14]]}};t.loose={for:t.perform,at:ey(e,t.before,t.after,se)}}const m=v||e.serve?ny():t.loose.at(n),[g,,w,b,M,N,A]=p;let I=p[1];if(e.jump){const se=Math.abs(n)-t.land,J=n<0?$.load*.59:$.absorb,ge=t.rise*$.apex/t.land*J/(2*o),Te=ke(se/J),Q=$.launchHeight-ge*(2*Te-Te*Te);I+=(Q-I)*(1-Ke((se-J)/.145))}const{centre:D,shoes:x,jump:y}=d,S=e.jump?Ke((n-t.settle+.45)/.42)*Ke((t.release+.5-n)/.42)*Ke(Math.min(n+t.before,t.after-n)/.3):0;if(((re=t.relax)==null?void 0:re.for)!==t.perform){const se=J=>t.perform(xc(e,t,J),J,t.sample(J))[1];t.relax={for:t.perform,at:ty(t.before,t.after,se,e.hit)}}I+=(1-S)*t.relax.at(n),I-=d.compression;const _=Ke(1-Math.abs(n)/$.pin),T=(se,J)=>Cn(b*J).multiply(gi(M*J)).multiply(tn(se)),C=tn(g).multiply(Cn(d.hipPitch)).multiply(gi(d.hipTilt)),E=D.clone().addScaledVector(je(d.shift,0,d.forward),o),O=x.map(({p:se,pitch:J,yaw:ge,plant:Te,type:Q,u:ae},ve)=>{var Ae;const ye=bl[ve],V=a[ye],Ne=r["foot"+ye],pe=e.serve&&ve===e.backFoot?d.pivot:0,Ce=J+34*pe,we=ge+(ve?-1:1)*(e.turnBack??0)*pe,Be=d.rock*(.5+.5*Math.sin(2*d.beat-.7+(ve?-.72:.72)))*Ke(1-se.y/(.064*o))*Ke(1+Ce/3),Le=Ce+Be,F=Le*It,L=(((Ae=r["toe"+ye])==null?void 0:Ae.z)??Ne.z+o*.13)-Ne.z,te=Le<0?-.115*o:L,me=ve?-41:41,he=tn(we).multiply(Cn(Le)).multiply(tn(me)),fe=je(0,Ne.y,-te).applyAxisAngle(Yi,F).add(je(0,0,te));Q==="scissor"&&e.jump&&(fe.z=0);const Oe=Vt(fe,tn(we)).add(se);return pe&&Oe.add(Vt(je(0,0,L),tn(ge))).sub(Vt(je(0,0,L),tn(we))),{ankle:Oe,q:he,dir:we,S:ye,leg:V,angle:Le,shoeTurn:me,plant:Te,type:Q,u:ae,spot:se,offset:Vt(Sn(r["thigh"+ye],r.hips),C)}});for(let se=0;se<3;se++)for(const J of O){const ge=Sn(E,J.ankle).add(J.offset);ge.y=0;const Te=.89*(J.leg.thigh+J.leg.shin);ge.length()>Te&&E.addScaledVector(ge,Te/ge.length()-1)}E.y=r.footR.y+I*o+y-(r.thighR.y-r.hips.y);for(const se of O){const J=Sn(E,se.ankle).add(se.offset),ge=(se.leg.thigh+se.leg.shin)*.995,Te=se.ankle.y-se.offset.y+Math.sqrt(Math.max(0,ge*ge-J.x*J.x-J.z*J.z)),Q=o*.115*Ke((Math.abs(n)-(e.jump?t.land:.08))/.126),ae=Math.max(0,Q-Math.abs(Te-E.y));E.y=Math.min(E.y,Te)-(Q?ae*ae/(4*Q):0)}h("hips",C,E);for(const se of O){const{S:J,leg:ge,ankle:Te,dir:Q,q:ae,angle:ve}=se,ye=u("hips","thigh"+J),V=Sn(Te,ye),Ne=V.length();V.normalize();const[pe,Ce]=Ws(ge.thigh,ge.shin,Ne),Be=xl(Q).clone().cross(V).normalize(),Le=V.clone().cross(Be).normalize(),F=ye.clone().addScaledVector(V,pe).addScaledVector(Le,Ce);if(h("thigh"+J,Ku(ge.quad,Xr(ye,F),Be),ye),h("shin"+J,Ku(ge.calf,Xr(F,Te),Be),F),h("foot"+J,ae,Te),r["toe"+J]){const L=ve>0&&se.type!=="scissor"?.68*Ke(1-se.spot.y/(.1*o)):0,te=tn(Q).multiply(Cn(ve*(1-L))).multiply(tn(se.shoeTurn));h("toe"+J,te,u("foot"+J,"toe"+J))}Object.assign(se,{hip:ye,knee:F,bend:Le})}const B=Cn(b*.86+d.curve).multiply(gi(M*.74)).multiply(tn(.52*g+.48*w));h("spine",B,u("hips","spine"));const H=T(w,1);h("chest",H,u("spine","chest"));const Z=u("chest","neck"),le=tn(N).multiply(Cn(A)).multiply(gi(M*.38));if(t.watch){const se=t.watch(n).sub(Z),J=Math.atan2(se.x,Math.max(se.z,.26))/It,ge=-Math.atan2(se.y-.12,Math.hypot(se.x,se.z))/It,Te=tn(N+ke(J-N,-31,31)).multiply(Cn(A+ke(ge-A,-22,22))).multiply(gi(M*.38)),Q=Ke(Math.min(n+t.before,t.after-n)/.185)*Ke((Math.abs(n)-.05)/.116);le.slerp(Te,.77*Q)}h("neck",H.clone().slerp(le,.47),Z);const ie=h("head",le,u("neck","head")),ce=$u(p,e.back);ce.q.premultiply(m.q[2]),s&&ce.q.premultiply(new vt().slerp(s.turn,_));const De=bl.map((se,J)=>{const{a:ge,b:Te,upper:Q,fore:ae,hand:ve,curl:ye,size:V}=a[se],Ne=J?1:-1,[,pe,Ce,,we]=p.slice(7+J*5),Be=J?we:p[21];let Le=m.q[J].multiply(!J&&d.target?d.target:_c(p,J));const F="clavicle"+se,L=Vt(Gs,Le).applyQuaternion(H.clone().invert()),te=pe>90?180-pe:pe,me=$.liftShoulder*Ke((te+22)/95),he=.34*Ke((.5-Ne*L.x)/.9)*Ke((L.z+.1)/.7),fe=Sn(r["upperarm"+se],r[F]).normalize(),Oe=m.clav[J].clone().applyQuaternion(H.clone().invert()),Ae=fe.clone().add(je(0,me+Ne*d.shoulder+Oe.y,he+Oe.z)).normalize(),Ie=H.clone().multiply(new vt().setFromUnitVectors(fe,Ae));h(F,Ie,u("chest",F));const Ve=u(F,"upperarm"+se);let P=ke(Ce+m.e[J],.414,$.reach)*(ge+Te);!J&&s&&(Le.premultiply(new vt().slerp(s.arm,_)),P+=(s.length-(ge+Te)*e.keys.find(Je=>Je.t===0).v[9])*_,P=ke(P,(ge+Te)*.414,(ge+Te)*$.reach));const[X,Y]=Ws(ge,Te,P),K=Vt(Gs,Le),ee=Vt(na,Le).negate(),Me=Ve.clone().addScaledVector(K,X).addScaledVector(ee,Y),oe=Ve.clone().addScaledVector(K,P),de=Le.clone().multiply(Cn(Math.atan2(Y,X)/It)).multiply(Q),z=Le.clone().multiply(Cn(-Math.atan2(Y,P-X)/It)),_e=de.clone().multiply(Zs(Xr(r["upperarm"+se],r["forearm"+se]),Ne*we*.34));h("upperarm"+se,_e,Ve),r["bicep"+se]&&h("bicep"+se,de,u("upperarm"+se,"bicep"+se));const ne=Je=>z.clone().multiply(gi(Be*Je)).multiply(ae),ue=e.hammer?Ke((f+.44)/.18)*Ke((.39-f)/.15):0;h("forearm"+se,ne(J?.16:.3+.11*ue),Me),h("twist"+se,ne(J?.73:.65+.07*ue),u("forearm"+se,"twist"+se));const xe=z.clone().multiply(gi(Be-90));if(!J){const Je=(53+ce.thumb*6+ce.grip*3)*It,ct=Vt(je(0,Math.sin(Je),Math.cos(Je)),xe),Lt=Vt(na,ce.q),kt=new vt().setFromUnitVectors(ct,Lt),mn=62*It,Ut=Math.min(1,mn/Math.max(1e-4,ct.angleTo(Lt)));if(xe.premultiply(new vt().slerp(kt,Ut)),e.hammer){const An=ce.q.clone().multiply(tn(90)).multiply(Cn(-48));xe.slerp(An,Ke((f+.44)/.18)*Ke((.33-f)/.18))}else if(e.hit){t.bevel||(t.bevel=ce.q.clone().invert().multiply(xe));const An=Ke((f+.224)/.161)*Ke((.219-f)/.174);if(e.high&&!e.back)xe.slerp(ce.q.clone().multiply(t.bevel),Ke((f+.693)/.203)*Ke((.3-f)/.194));else if(e.high){if(!t.wind&&f<0&&(t.wind=ce.q.clone().invert().multiply(xe)),t.wind){const Nt=t.wind.clone().slerp(t.bevel,Ke((f+.43)/.396));xe.slerp(ce.q.clone().multiply(Nt),Ke((f+.57)/.192)*Ke((.219-f)/.174))}}else e.serve||xe.slerp(ce.q.clone().multiply(t.bevel),An)}}const Ee=Vt(Gs,xe),Ge=Vt(Yi,xe),Xe=xe.multiply(ve);h("hand"+se,Xe,oe);const at=J?e.won?1.52*_:0:.26*ce.grip;return h("fingers"+se,Xe.clone().multiply(Zs(ye,((J?.3:1.75)+at)/It)),u("hand"+se,"fingers"+se)),h("thumb"+se,Xe.clone().multiply(Zs(ye,J?12:51-32*ce.thumb+10*ce.grip)),u("hand"+se,"thumb"+se)),J||(ce.p=oe.clone().addScaledVector(Ee,V*.71).addScaledVector(Ge,V*.12),ce.bed=ce.p.clone().addScaledVector(Vt(na,ce.q),$.shaft),ce.face=Vt(Gs,ce.q)),{shoulder:Ve,elbow:Me,wrist:oe,axis:K,bend:ee}});return{bones:l,legs:O,arms:De,root:E,head:ie,bat:ce,width:c,t:n,airHeight:y,squash:d.squash??0}}function Zu(i,e,t){const n=e.arms[0],s=n.shoulder,{a:r,b:o}=i.rest.R,a=Sn(e.bat.bed,e.bat.p),c=Sn(e.bat.p,n.wrist),l=Sn(t,s),h=l.clone().normalize(),u=Xr(s,e.bat.bed),f=new vt().setFromUnitVectors(u,h),d=n.wrist.distanceTo(s);let p=d,v=f.clone();const m=Vt(a,f);m.addScaledVector(h,-m.dot(h)),m.length()<.001&&m.copy(Yi),m.normalize();const g=Vt(a,f).normalize(),w=c.clone();for(let b=0;b<6;b++){const M=l.clone().sub(Vt(w,v)),N=(r+o)*$.reach,A=M.clone().addScaledVector(g,-$.shaft);if(p=ke(A.length(),(r+o)*.414,N),Math.abs(p-A.length())>1e-5||Math.abs(p-d)>.003&&e.arms[0].axis.y>.82){p=ke(d,Math.abs(M.length()-$.shaft),Math.min(M.length()+$.shaft,N));const[S,_]=Ws($.shaft,p,M.length()),T=M.normalize(),C=m.clone().addScaledVector(T,-m.dot(T)).normalize();g.copy(T).multiplyScalar(S).addScaledVector(C,_).normalize()}const I=l.clone().sub(Vt(w,v)).addScaledVector(g,-$.shaft).normalize();v.setFromUnitVectors(n.axis,I);const D=Math.atan2(Ws(r,o,p)[1],p-Ws(r,o,p)[0]),[x,y]=Ws(r,o,d);w.copy(c).applyAxisAngle(n.axis.clone().cross(n.bend).normalize(),Math.atan2(y,d-x)-D)}return{arm:v,turn:new vt().setFromUnitVectors(a.normalize(),g),length:p}}function Yr(i,e,t={}){let n=Aa[e];const{before:s=n.before,after:r=n.after,from:o=je(),home:a=o,contact:c,outgoing:l}=t;let h=t.to||o.clone().addScaledVector(je(n.travel[0],0,n.travel[1]),i.leg);n.hammer&&(n={...n,keys:Lf(e==="round-the-head",i.rest.R,!n.jump,n.kind==="scissor"?"clear":n.kind)});const u=()=>{const M=ox(i,n,o,h,a,s,r,t.impact,t);return M.watch=t.watch,M.perform=Xu(i,n,M,t),M};let f=u(),d=ks(i,n,f,0);if(c&&!t.to){const M=Sn(c,d.bat.bed);M.y=0,h=h.clone().add(M),f=u(),d=ks(i,n,f,0)}if(n.jump){const{land:M,attack:N}=f,A=Math.min(1,M/.3);for(const I of n.keys){const D=Math.abs(I.t)-.338;Math.abs(I.t)<=.253?I.t*=A:D<=0?I.t=Math.sign(I.t)*M:I.t<0?I.t=-M-D*(-N.start-M)/.882:I.t=M+D*N.span/.608}}n.jump&&(f.perform=Xu(i,n,f,t)),n.high&&n.back&&ks(i,n,f,-.338);const p=c||d.bat.bed;let v=c?Zu(i,d,c):null;if(v){const M=c.clone();for(let N=0;N<8;N++){const A=Sn(c,ks(i,n,f,0,v).bat.bed);if(A.lengthSq()<1e-10)break;v=Zu(i,d,M.add(A))}}let m=0;if(l){const M=ks(i,n,f,0,v).bat.q,N=l.clone().applyQuaternion(M.clone().invert()),A=N.z<0?-1:1;m=ke(Math.atan2(A*N.x,A*N.z)/It,-$.faceLimit,$.faceLimit)}const g=M=>{const N=ks(i,n,f,M,v);return m&&(N.bat.q.multiply(tn(m*Ke(1-Math.abs(M)/$.pin))),N.bat.face=Vt(Gs,N.bat.q)),N},w=g(0).bat.bed.distanceTo(p),b=o.distanceTo(h);return{name:e,clip:n,steps:f,from:o,to:h,home:a,before:s,after:r,target:p,sample:g,error:w,reachable:w<.04&&b<=$.run*(s+n.plant)+i.leg*.35}}const hs=1777737,Uf=new so(new Uint8Array([145,203,255]),3,1,hr);Uf.needsUpdate=!0;function oy(i,e=!1){const t=(n,s,r,o,a)=>{const c=new Jl(n,s);c.position.set(r,o,a),i.add(c)};e?(i.add(new _l(16773340,6054568,1.3)),t(16770756,1.75,-5,9,4),t(16747069,1.9,8,3,-5),t(7310591,.8,-8,3,-2)):(i.add(new _l(16776436,13885695,1.8)),t(16774621,1.62,-5,9,4))}function Nf(i){const e=i.map(([t,n])=>{const s=t.index?t.toNonIndexed():t,r=s.attributes.position.count,o=new We(n),a=new Float32Array(3*r);for(let c=0;c<r;c++)o.toArray(a,c*3);return s.setAttribute("color",new Dt(a,3)),s});return new pt(ta(e),new Ct({vertexColors:!0,side:Kt}))}function Ju(i){const e=$.shaft,t=$.racketWeight,n=i?16737595:2348799,s=(o,a,c,l=0)=>new pr(1,o,6,40).scale(a,c,.11).translate(0,e,l),r=[[new Zn(.009*t,.011*t,e-.106,10).translate(0,(e-.106)*.5,0),hs],...[-1,1].map(o=>[new Zn(.004*t,.005*t,e-.255,8).translate(0,(e-.023)*.5,o*.007*t),n]),[new Zn(.016,.022,.184,10).translate(0,.01,0),hs],[new Zn(.02,.021,.017,10).translate(0,.092,0),16760115],[new Zn(.025,.025,.02,10).translate(0,-.08,0),n],[s(.115*t,.1,.129),hs],...[-1,1].map(o=>[s(.065*t,.1,.129,o*.012*t),n])];for(let o=-6;o<=6;o++){const a=o/7,c=Math.sqrt(1-a*a);r.push([new Tn(.003,.26*c).translate(.101*a,e,0),16777194],[new Tn(.202*c,.003).translate(0,e+.13*a,0),16777194])}return Nf(r)}function ay(i){const t=new Pt,n=[],s=[],r=new Dt(new Float32Array(42),3);for(let c=0;c<=6;c++){const l=2*c;c<6&&n.push(l,l+1,l+2,l+2,l+1,l+3);for(let h=0;h<2;h++)s.push(1,1,1,(1-c/6)**1.4)}t.setIndex(n),t.setAttribute("position",r),t.setAttribute("color",new mt(s,4));const o=new Ct({color:14810111,vertexColors:!0,transparent:!0,depthWrite:!1,side:Kt}),a=new pt(t,o);return a.name="racket-swish",a.frustumCulled=!1,a.visible=!1,i.add(a),(c,l)=>{a.visible=!1;const h=c.t;if(!l||h<-.095||h>=0||!(l.clip.high||l.name.startsWith("drive")))return;const u=l.sample(h-$.swishTime),f=c.bat.bed.distanceTo(u.bat.bed)/$.swishTime;if(!(f<=$.swishSpeed)){a.visible=!0,o.opacity=$.swishOpacity*Ke(f/$.swishSpeed-1)*Ke(-h/.009);for(let d=0;d<=6;d++){const{bat:p}=d===0?c:d===6?u:l.sample(h-$.swishTime*d/6),v=p.bed.clone().sub(p.p).normalize();for(let m=0;m<2;m++){const g=(m-.5)*2*$.swishWidth*(1-d/6),w=p.bed.clone().addScaledVector(v,.047+g);r.setXYZ(2*d+m,w.x,w.y,w.z)}}r.needsUpdate=!0}}}let yc;function ia(i,e,t){if(!yc){const n=document.createElement("canvas");n.width=n.height=64;const s=n.getContext("2d"),r=s.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,"#fff"),r.addColorStop(.58,"#ffffffaa"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,64,64),yc=new vs(n)}return new pt(new Tn(i,e).rotateX(-Math.PI/2),new Ct({map:yc,color:595252,transparent:!0,opacity:t,depthWrite:!1}))}const cy={vikram:new URL(""+new URL("vikram-DxwhJU8w.glb",import.meta.url).href,import.meta.url),keiko:new URL(""+new URL("keiko-DgRWY1jm.glb",import.meta.url).href,import.meta.url),callum:new URL(""+new URL("callum-CuQIEV84.glb",import.meta.url).href,import.meta.url),meena:new URL(""+new URL("meena-BWVdFtUi.glb",import.meta.url).href,import.meta.url),vikramOld:new URL(""+new URL("vikram-toon-B6f0XaLY.glb",import.meta.url).href,import.meta.url),keikoOld:new URL(""+new URL("keiko-toon-CKvNH8pU.glb",import.meta.url).href,import.meta.url)};async function ly(i,e="vikram",t=!1,n=!0){const s=new Un,{scene:r}=await new nh().loadAsync(cy[e].href);let o;r.traverse(b=>{b.isSkinnedMesh&&(o=b)});const{boneInverses:a,bones:c}=o.skeleton,l={},h=[];for(let b=0;b<c.length;b++){const M=c[b],N=M.name.replace(/[._]/g,""),A=l[N]=a[b].clone().invert();h.push({bone:M,name:N,q:new vt().setFromRotationMatrix(A)}),s.add(M)}const u=sy(l),f=o.material.map;if(o.material=new Ea({map:f,gradientMap:Uf,emissive:16777215,emissiveMap:f,emissiveIntensity:.19}),t&&(o.material.onBeforeCompile=b=>{b.vertexShader=`varying vec3 rest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rest=position;`),b.fragmentShader=`varying vec3 rest;
`+b.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        if (rest.y>.94 && rest.y<1.55 && diffuseColor.b > diffuseColor.r*1.35 && diffuseColor.g>.15) {
          float value=dot(diffuseColor.rgb,vec3(.22,.68,.10));
          diffuseColor.rgb=vec3(1.,.092,.025)*(.42+.7*value);
        }`)}),s.add(o),o.frustumCulled=!1,n){const b=new Ct({color:hs,side:Jt});b.onBeforeCompile=N=>{N.vertexShader=N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=normal*.005;`).replace("#include <project_vertex>",`#include <project_vertex>
 mvPosition.z-=.012;gl_Position=projectionMatrix*mvPosition;`)};const M=new Vl(o.geometry,b);M.bind(o.skeleton,o.bindMatrix),M.frustumCulled=!1,s.add(M)}let d=Ju(t),p=$.shaft,v=$.racketWeight;const m=[ia(.41,.5,.5),ia(.41,.5,.5),ia(1.6,.76,.32)];s.add(d,...m);const g=ay(s),w=ux(s);return i.add(s),{body:u,group:s,get bat(){return d},mesh:o,draw(b,M=!0,N){g(b,M&&N),w(b,M&&N),(p!==$.shaft||v!==$.racketWeight)&&(s.remove(d),d.geometry.dispose(),d.material.dispose(),p=$.shaft,v=$.racketWeight,d=Ju(t),s.add(d));for(const{bone:D,name:x,q:y}of h){const S=b.bones[x];D.position.copy(S.p),D.quaternion.multiplyQuaternions(S.q,y)}d.position.copy(b.bat.p),d.quaternion.copy(b.bat.q);for(let D=0;D<2;D++){const x=b.legs[D],y=m[D];y.position.copy(x.spot).setY(.006),y.rotation.y=x.dir*Math.PI/180,y.material.opacity=.52*Math.exp(-x.spot.y*7)}m[2].position.copy(b.root).setY(.005);const A=Math.min(1,b.airHeight/.56),I=M?$.shadowSquash*b.squash:0;m[2].scale.set(1-.42*A+I,1,1-.42*A+.38*I),m[2].material.opacity=.32-.16*A}}}const Qe=i=>document.getElementById(i),Qu=new URLSearchParams(location.search),Hn=Qu.has("touch")?Qu.get("touch")!=="0":matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",Hn);function hy(i=!1){const e=new pf,t=new rn(42,1,.04,65),n=new ff({canvas:Qe("scene"),antialias:!0,alpha:!0,powerPreference:"high-performance"});oy(e,i);function s(){const{clientWidth:r,clientHeight:o}=n.domElement;n.setPixelRatio(Math.min(window.devicePixelRatio,Hn?1.45:2)),n.setSize(r,o,!1),t.aspect=r/o,t.updateProjectionMatrix()}return window.addEventListener("resize",s),s(),{scene:e,camera:t,renderer:n,resize:s}}function uy(i){console.error(i),Qe("loading").hidden=!1,Qe("loading").textContent=i.message+" • Check local assets and WebGL 2."}const Bs=(i,e)=>i.setAttribute("aria-pressed",String(e));function ss(i,e){i.dataset.playing=e,i.ariaLabel=i.title=e?"Pause":"Play"}const dy=i=>Math.abs(i.x)<=Et.wide&&Math.abs(i.z)<=Et.half,Sl=(i,e,t)=>i+(e-i)*t;function wl(i,e,t,n,s=!1){const r=$.gravity,o=r/$.terminal**2,a=1/Math.max(240,$.hz);let c=0,l=i.y,h=Math.cos(n)*t,u=Math.sin(n)*t,f=0,d=l,p=null,v=!1,m=!1;const g=[],w=()=>i.clone().addScaledVector(e,c).setY(l),b=()=>g.push({p:w(),v:e.clone().multiplyScalar(h).setY(u),t:f});s&&b();for(let A=0;A<8/a;A++){const I=o*Math.hypot(h,u),D=h-I*h*a*.5,x=u-(r+I*u)*a*.5,y=o*Math.hypot(D,x),S=c,_=l;if(c+=D*a,l+=x*a,f+=a,h-=y*D*a,u-=(r+y*x)*a,d=Math.max(d,l),s&&!p&&(i.z+e.z*c)*i.z<=0){const T=-i.z/e.z,C=i.x+e.x*T,E=Cf(C),O=Sl(_,l,(T-S)/(c-S));p={x:C,y:O,space:O-E,t:f-a+(T-S)/D},Math.abs(C)<=Et.post&&O<E+$.cork&&(O>=E-$.cork?(v=!0,h*=$.cordLoss,u=Math.abs(u)*$.cordLoss+.45):(m=!0,h*=-.06,u=Math.min(0,u)*.16,c=T-$.cork))}if(l<=0){const T=_/(_-l);f-=a*(1-T),c=Sl(S,c,T),l=0,s&&b();break}s&&b()}if(!s)return c;const M=w();function N(A){const I=ke(Math.floor(A/a),0,g.length-2),D=g[I],x=g[I+1],y=ke((A-D.t)/(x.t-D.t));return{p:D.p.clone().lerp(x.p,y),v:D.v.clone().lerp(x.v,y)}}return{samples:g,dt:a,peak:d,speed:t,angle:n,landing:M,cord:v,blocked:m,crossing:p,duration:f,in:!m&&dy(M),sample:N}}function nn(i,e,t,n=$[t]){const s=e.clone().sub(i).setY(0),r=s.length();s.normalize();const o=["clear","lift","net","block"].includes(t),a=f=>wl(i,s,n,f);let c=-1.52,l=1.565,h=.4;for(let f=0;f<14;f++){let d=-.8,p=1.35;for(let v=0;v<14;v++){const m=(2*d+p)/3,g=(d+2*p)/3;a(m)<a(g)?d=m:p=g}if(h=(d+p)*.5,a(h)>=r)break;n*=1.08}o?c=h:l=h;for(let f=0;f<26;f++){const d=(c+l)*.5;a(d)<r!==o?c=d:l=d}const u=wl(i,s,n,(c+l)*.5,!0);return u.style=t,u}function Ff(i,e){let t=nn(i,e,"smash");if(t.crossing.space>=$.attackClearance)return t;let n=$.smash*.48,s=$.smash;for(let r=0;r<12;r++){const o=(n+s)*.5,a=nn(i,e,"smash",o);a.crossing.space<$.attackClearance?s=o:(t=a,n=o)}return t}function El(i,e){const t=i.samples;for(let n=t.length-1;n>0;n--)if(t[n-1].p.y>=e){const s=Sl(t[n-1].t,t[n].t,(e-t[n-1].p.y)/(t[n].p.y-t[n-1].p.y));return{...i.sample(s),t:s}}return null}function fy(i,e,t){const n=je(0,-1,0),s=i.sample(e).v.normalize(),r=new vt().setFromUnitVectors(n,s);return t&&e<$.turnover&&r.slerp(new vt().setFromUnitVectors(n,t.clone().normalize()),1-Ke(e/$.turnover)),i.style==="net"&&e<$.tumble&&r.multiply(new vt().setFromAxisAngle(je(1,0,0),2*Math.PI*Ke(e/$.tumble))),r}function Of(i,e,t,n=$[t]){const s=nn(i,e,t,n),r=e.clone().sub(i).setY(0).normalize();for(let o=1;o<90;o++){const a=wl(i,r,s.speed,s.angle-.025*o,!0);if(a.blocked)return a.style=t,a}return null}const At=(i,e)=>je(i.x*e,i.y,i.z*e),py={serve:()=>["high-serve-fh","lift"],short:()=>["short-serve-fh","drop",8.6],clear:i=>["clear"+i,"clear"],drop:i=>["drop"+i,"drop"],smash:i=>["smash"+i,"smash"],jump:i=>[i==="-fh"?"jump-smash":"round-the-head","smash"],lift:i=>["lob"+i,"lift"],dig:i=>["block"+i,"lift"],block:i=>["block"+i,"block"],net:i=>["net"+i,"net"],drive:i=>["drive"+i,"drive"]},as=-1,Jn=1,my=[{server:Jn,end:"miss",shots:[["serve",-1.2,5.6],["clear",1.3,4.7],["clear",-1.3,5.8],["drop",1.4,1.5],["net",-.9,1.35],["lift",1.3,5.7],["smash",-1.3,5.1],["dig",1.2,5.5],["jump",1.3,5.1,!0],["block",-1.4,1.7],["lift",-1.2,5.8],["smash",1.4,4.9],["dig",-1.1,5.6],["jump",1.95,5,!0]]},{server:Jn,end:"miss",shots:[["short",.7,2.5],["lift",-1.3,4.7],["smash",1.3,5.1],["block",-1.3,1.6],["net",1,1.35],["lift",-1.3,5.7],["jump",-1.2,5.1,!0],["dig",1.3,5.6],["drop",-1.4,1.5],["net",1,1.35],["lift",1.2,5.7],["clear",-1.2,5.8],["jump",-1.95,4.9,!0]]},{server:as,end:"miss",shots:[["short",-.7,2.5],["lift",1.2,4.7],["drop",-1.3,1.5],["lift",-1.2,5.7],["smash",1.3,5],["dig",-1.2,5.5],["smash",-1.3,5],["block",1.3,1.6],["net",-1,1.35],["lift",-1.2,5.6],["jump",1.5,4.6,!0],["dig",-1,5.9],["drop",1.75,1.35,!0]]}],gy=[{server:Jn,end:"early",call:"Too early!",why:"Swung before the shuttle arrived",shots:[["serve",.9,5.5],["clear",-1.2,4.7],["clear",1,5.5]]},{server:Jn,end:"net",call:"Into the net!",why:"Hit it flat and too soft",shots:[["short",.6,2.4],["lift",-1,4.7],["drop",1.2,1.5],["net",-.8,1.35]]},{server:Jn,end:"out",call:"Way out!",why:"Swung far too hard",shots:[["serve",-.9,5.5],["clear",1.1,4.7],["drop",-1.2,1.5],["lift",1.1,5.6],["clear",-1,5.7],["clear",.9,8.1]]},{server:Jn,end:"leave",call:"It was in!",why:"Stood and watched it drop",shots:[["short",-.6,2.4],["lift",1.1,4.7],["drop",-1.2,1.5],["lift",-1.1,5.6],["clear",1.6,5.95]]}],vy=i=>(i+540)%360-180;function sa(i,e,t){const n=(o,a)=>o.clone().lerp(a,t),s=(o,a)=>o.clone().slerp(a,t),r={};for(const o in e.bones)r[o]={p:n(i.bones[o].p,e.bones[o].p),q:s(i.bones[o].q,e.bones[o].q)};return{...e,bones:r,root:n(i.root,e.root),airHeight:i.airHeight+(e.airHeight-i.airHeight)*t,bat:{p:n(i.bat.p,e.bat.p),q:s(i.bat.q,e.bat.q),bed:n(i.bat.bed,e.bat.bed),face:n(i.bat.face,e.bat.face).normalize()},legs:e.legs.map((o,a)=>({...o,spot:n(i.legs[a].spot,o.spot),dir:i.legs[a].dir+vy(o.dir-i.legs[a].dir)*t}))}}function ua(i){const e=i.bones.fingersL.p,t=i.bones.handL.p;return e.clone().lerp(t,-.55).add(je(0,-.035,0))}function kf(i,e,t){const n=ke(t),s=i.clone().lerp(e,n);return s.y=i.y+(e.y-i.y)*n*n,s}function Bf(i,e){if(e<=0)return i;const t=s=>s.clone().setY(s.y+e),n={};for(const s in i.bones)n[s]={p:t(i.bones[s].p),q:i.bones[s].q};return{...i,bones:n,root:t(i.root),airHeight:i.airHeight+e,bat:{...i.bat,p:t(i.bat.p),bed:t(i.bat.bed)},legs:i.legs.map(s=>({...s,spot:t(s.spot)}))}}function _y(i,e){var D,x,y,S;const t=_=>i[_===as?0:1],{server:n,end:s}=e,r=e.shots.length,o=e.shots.map(([_,T,C,E],O)=>{const B=n*(O%2?-1:1),H=O&&e.shots[O-1][1]*B>.15?"-bh":"-fh",[Z,le,ie]=py[_](H);return{i:O,sign:B,kind:_,name:Z,style:le,speed:ie,x:T,z:C,perfect:E}}),a=o[r-1],c=s==="net"||s==="out"?-a.sign:a.sign;let l=null;if(s==="miss"||s==="early"){const _=-a.sign,T=a.x*_>.15?"-bh":"-fh";l={i:r,sign:_,ghost:!0,name:(s==="miss"?"full-stretch":"clear")+T,style:s==="miss"?"lift":"clear"}}const h=l?[...o,l]:o,u=h.map(_=>Yr(t(_.sign),_.name)),f=u.map(_=>_.target.clone().sub(_.to)),d={[n]:je(-.45,0,-3.05),[-n]:je(.25,0,-3.4)};d[n]=je(-1.23,0,-2.47).sub(je(f[0].x,0,f[0].z));let p=At(d[n].clone().add(f[0]),n),v=0;for(const _ of o){const T=je(_.x,0,_.z*_.sign),C=_.i===r-1,E=_.speed??$[_.style];let O;if(C&&s==="net"?O=Of(p,T,_.style,E):O=_.style==="smash"?Ff(p,T):nn(p,T,_.style,E),!(C&&s==="net"))for(let H=1;H<=12&&((D=O.crossing)==null?void 0:D.space)<$.clearance;H++)O=nn(p,T,_.style,E*(1+(_.style==="drop"?-.025:.04)*H));if(_.kind==="short"&&(O.blocked||((x=O.crossing)==null?void 0:x.space)<0)&&(O=nn(p,T,"net")),!O||!(C&&s==="net")&&O.blocked)throw Error("No flight for shot "+_.i+" "+_.name);Object.assign(_,{start:p,flight:O,at:v}),_.i||(_.to=d[_.sign].clone());const B=o[_.i+1];if(B){const H=El(O,f[_.i+1].y);if(!H||H.p.z*_.sign<0)throw Error("No contact for shot "+B.i+" "+B.name);B.to=At(H.p,B.sign).sub(f[B.i]).setY(0),_.dt=H.t,p=H.p,v+=_.dt}else _.dt=O.duration}const m=a.at+a.flight.duration;if(l){const _=El(a.flight,f[r].y)||{t:a.flight.duration*.8,...a.flight.sample(a.flight.duration*.8)};l.at=a.at+_.t-(s==="early"?.24:0),l.start=a.flight.sample(_.t).p,l.to=At(l.start,l.sign).sub(f[r]).setY(0),l.flight=a.flight}const g=je(0,0,-$.base);for(const _ of h){h[_.i-2]||(_.before=void 0);const C=h[_.i+2],E=h[_.i+1];if(_.ghost)continue;if(!C){_.after=1,_.home=_.to.clone().lerp(g,.6);continue}if(C.ghost){const ce=C.at-_.at;_.after=Math.max(.34,Math.min(ce-.5,_.dt-.095,.8)),C.before=ce-_.after,C.splitAt=-Math.max(.2,C.at-E.at),_.home=_.to.clone().lerp(g,.75);const De=_.home.clone().sub(C.to),j=De.length();s==="miss"&&j>.01?C.to.addScaledVector(De.normalize(),Math.min(j*.5,.55)):C.to.x+=.12;continue}const O=_.dt+E.dt,B=_.name==="jump-smash"||_.name==="round-the-head",H=E.style==="smash",Z=C.to.z<-5;_.fast=_.style==="smash"||_.style==="drive",_.late=_.name.startsWith("full-stretch")||(((y=h[_.i-1])==null?void 0:y.dt)??2)<.74,_.after=ke(_.dt-.095,B?.755:.66,O-(H?.62:Z?$.rearApproach:$.approach)),C.before=O-_.after,C.received=B&&_.dt<.5,C.splitAt=-E.dt-(H?.045:0);const le=_.fast?.58:.79,ie=$.run*Math.max(.06,_.after-(B?.385:.28))*(B?.41:.55);if(_.home=_.to.clone().lerp(g,Math.min(le,ie/Math.max(.001,_.to.distanceTo(g)))),_.kind==="serve"||_.kind==="short"){_.home=_.to.clone(),C.before=O-_.after;continue}if(H){const ce=u[C.i].steps.sample(0).shoes[1].p;_.home.copy(C.to).add(ce).sub(u[C.i].to).addScaledVector(je(-.47,0,.056),t(_.sign).leg)}else{const ce=Math.max(ie,_.to.distanceTo(_.home)),De=Math.min(1.9,$.run*(C.before-(Z?.32:.2))*(Z?.48:.6));_.home.distanceTo(C.to)>De&&_.home.lerp(C.to,1-De/Math.max(.001,_.home.distanceTo(C.to)));const j=_.home.distanceTo(_.to);j>ce&&_.home.lerp(_.to,1-ce/j)}}const w={[as]:[],[Jn]:[]};for(const _ of h){const T=t(_.sign),C=w[_.sign],E=C.at(-1),O=h[_.i-1],B=E?E.home.clone():d[_.sign].clone(),Z={watch:ie=>At(ie<0&&O?O.flight.sample(ke(_.at+ie-O.at+.041,0,O.flight.duration)).p:_.flight.sample(Math.min(_.ghost?_.at-a.at+ie:ie,_.flight.duration)).p,_.sign),to:_.to,from:B,home:_.home||_.to,startFeet:E==null?void 0:E.motion.steps.finish,splitAt:_.splitAt,received:_.received,fast:_.fast,late:_.ghost?!0:_.late,before:_.before,after:_.after,clock:_.at+10,period:1e3};if(_.ghost||Object.assign(Z,{contact:At(_.start,_.sign),outgoing:At(_.flight.samples[0].v,_.sign)}),_.motion=Yr(T,_.name,Z),_.run=B.distanceTo(_.motion.to)/T.leg,!_.ghost&&!_.motion.reachable)throw Error("Unreachable "+_.i+" "+_.name+" gap "+_.motion.error.toFixed(3));_.incoming=O==null?void 0:O.flight.sample(_.ghost?_.at-O.at:O.dt).v,_.lead=(O==null?void 0:O.dt)??1;const le={h:_,motion:_.motion,at:_.at,begin:_.at-_.motion.before,home:_.home||_.to};C.push(le)}a.grade=s==="net"?"Net":s==="out"?"Long":void 0,l&&(l.grade=s==="early"?"Too early":"Missed");for(const _ of[as,Jn]){const T=w[_],C=T.at(-1),E=_===c?"point-won":"point-lost",O=C.home.clone(),B=Math.max(m+.78,C.at+1.05),H=Yr(t(_),E,{from:O,to:O,home:O,startFeet:C.motion.steps.finish,before:.7,after:1.3,clock:B+10,period:1e3}),Z={i:r+1,sign:_,name:E,style:null,motion:H,start:C.h.start,flight:a.flight,lead:1};T.push({h:Z,motion:H,at:B,begin:Math.max(B-.7,C.at+.42),home:O,reaction:!0})}const b=(_,T)=>_.motion.sample(ke(T-_.at,-_.motion.before,_.motion.after));function M(_,T){var le;const C=w[_];let E=0;for(;E+1<C.length&&C[E+1].begin<=T;)E++;const O=C[E];let B=b(O,T);const H=O.reaction?.34:.2,Z=(T-Math.max(O.begin,((le=C[E-1])==null?void 0:le.begin)??-99))/H;if(E&&Z<1&&(B=sa(b(C[E-1],T),B,Ke(Z))),O.reaction&&_===c){const ie=(T-O.at+.24)/.48;ie>0&&ie<1&&(B=Bf(B,.24*Math.sin(Math.PI*ie)))}return{h:O.h,pose:B}}const N=[...o.map(_=>({t:_.at,kind:"hit",h:_})),{t:m,kind:"land"}];s==="early"&&N.push({t:l.at+.05,kind:"call"}),s==="net"&&N.push({t:a.at+(((S=a.flight.crossing)==null?void 0:S.t)??.2),kind:"call"}),N.sort((_,T)=>_.t-T.t);const A=Math.max(...[as,Jn].map(_=>w[_].at(-1).at))+1.35,I=(_,T,C)=>_>T&&_<C;return{hits:o,ghost:l,end:s,winner:c,landing:m,duration:A,events:N,call:e.call,why:e.why,begin:-o[0].motion.before+.05,peak:Math.max(...o.map(_=>_.flight.peak)),tempo(_){return s==="early"?I(_,l.at-.3,l.at+.34)?.38:1:s==="net"?I(_,a.at-.12,a.at+.5)?.42:1:s==="miss"&&I(_,a.at+.06,m)?a.style==="smash"?.36:.5:I(_,m,m+.22)?.45:1},state(_){const T=o.findLast(Z=>Z.at<=_+1e-9)||o[0],C=_-T.at,E=[M(as,_),M(Jn,_)],O=_>=m-1e-9;let{p:B,v:H}=T.flight.sample(ke(C,0,T.flight.duration));if(C<0){const Z=o[0].motion,le=Z.clip.drop;B=C<-le?At(ua(E[n===as?0:1].pose),n):kf(At(ua(Z.sample(-le)),n),T.start,1+C/le)}return{t:_,shot:T,age:C,next:o[T.i+1],players:E,p:B,v:H,over:O,sinceEnd:_-m}}}}const xy=(i,e,t)=>Math.max(e,Math.min(t,i)),da=[3,6,10];da[da.length-1];const yy=2,ed=["","Warm","Hot","On fire"],td=[16770984,16765803,16747068,16731514];function My(){let i={};const e={},t=r=>i[r]??(i[r]={run:0,owe:0}),n=r=>{var o;return((o=e[r])==null?void 0:o.levels)??da},s=r=>n(r).filter(o=>t(r).run>=o).length;return{reset(){i={}},setup(r,o){o?e[r]=o:delete e[r]},levels:n,clean(r){const o=t(r),a=s(r);return o.owe?(o.owe--,o.owe?null:{event:"kept",level:a}):(o.run=Math.min(n(r)[2],o.run+1),s(r)>a?{event:"up",level:s(r)}:null)},slip(r){var c;const o=t(r),a=s(r);return a?o.owe?(o.run=o.owe=0,{event:"lost",level:a}):(o.owe=((c=e[r])==null?void 0:c.grace)??yy,{event:"risk",level:a}):(o.run=0,null)},set(r,o,a){const c=t(r),l=s(r),h=c.owe;c.run=o,c.owe=a;const u=s(r);return u>l?{event:"up",level:u}:l&&!u?{event:"lost",level:l}:a&&!h?{event:"risk",level:u}:h&&!a?{event:"kept",level:u}:null},level:s,run:r=>t(r).run,owe:r=>t(r).owe,boost:r=>s(r)/da.length,glow:r=>xy((t(r).run-1)/(n(r)[2]-1),0,1)}}const fa=.42,ra=.74,Mc=i=>ke((i-fa)/(1-fa),0,1),jn={floor:.1,fine:.15,shown:.6,shot:.009,metre:.011,long:.003,jump:.035,smash:.012,worn:.03,late:20};function by({run:i=0,turned:e=!1,smash:t=!1,perfect:n=!1,jump:s=!1,fake:r=!1}){return ke((i-1.3)/2.2,0,1)*.3+(e?.2:0)+(t?.26:0)+(n?.12:0)+(s?.1:0)+(r?.4:0)}function Sy(){const i=My();let e={},t=0;const n=a=>e[a]??(e[a]={off:0,legs:1,x:0,z:0,way:1,met:!1}),s=a=>ke((1-n(a).legs-jn.fine)/jn.shown,0,1),r=()=>1+jn.worn*Math.min(t,jn.late),o=(a,c)=>{const l=n(a);l.legs=ke(l.legs-c*r(),jn.floor,1)};return{heat:i,tired:s,spend:o,wear:r,off:a=>n(a).off,way:a=>n(a).way,legs:a=>n(a).legs,reset(){e={},t=0,i.reset()},rest(){t++;for(const a of Object.values(e))a.off=0,a.met=!1,a.legs=1},add(a,c){const l=n(a);l.off=ke(l.off+c,0,1)},take(a,c,l,h){const u=n(a),f=.75*ke((h-12)/24,0,1),d=u.met&&(Math.abs(l.z-u.z)>2.2||l.x*u.x<0&&Math.abs(l.x-u.x)>1.6),p=by({...c,turned:d})*(1-.3*i.boost(a));return u.way=Math.sign(l.x-c.from.x)||u.way,u.off=ke(Math.max(f,u.off*(.5+.2*s(a))+p*(1+.5*f)),0,1),u.x=l.x,u.z=l.z,u.met=!0,o(a,jn.shot+jn.metre*c.run+jn.long*Math.max(0,h-10)),u.off}}}const wy=new W(1,0,0),Ey=new W(0,0,1),Ty=/^(spine|chest|neck|head|bicep|upperarm|forearm|twist|hand|fingers|thumb)/;function Ay(i,e,t,n){if(!e&&!t)return i;const s=-e*(.3+.07*Math.sin(n*11)),r=t*(.17+.035*Math.sin(n*5.2))+Math.abs(e)*.08*Math.sin(n*8.3),o=new vt().setFromAxisAngle(Ey,s).multiply(new vt().setFromAxisAngle(wy,r)),a=i.bones.spine.p,c=u=>u.clone().sub(a).applyQuaternion(o).add(a),l={};for(const u in i.bones){const f=i.bones[u];l[u]=Ty.test(u)?{p:c(f.p),q:o.clone().multiply(f.q)}:f}const h=i.bat;return{...i,bones:l,bat:{p:c(h.p),q:o.clone().multiply(h.q),bed:c(h.bed),face:h.face.clone().applyQuaternion(o)}}}const St=[-1,1,-1,1],pa={early:.28,late:.07},nd={clear:5.7,drop:1.5,smash:4.7,net:1.25,lift:5.5,block:1.65,drive:4.2};function Ry(i,e){const t=i.map(()=>new Map);return{bodies:i,doubles:e,wide:e?3.05:Et.wide,players:e?[0,1,2,3]:[0,1],anchor(n,s){let r=t[n].get(s);if(!r){const o=Yr(i[n],s);r=o.target.clone().sub(o.to),t[n].set(s,r)}return r}}}const Cy=i=>i==="lift"||i==="clear"?"high":i==="smash"?"attack":"low";function Ly(i,e,t){return e==="smash"?"defend":e==="drive"?"drive":e==="clear"||e==="lift"?Math.abs(i.landing.z)>2.9?"over":"drive":t||Math.abs(i.landing.z)<3.2?"front":"drive"}function id(i,e,t,n){return i==="over"?n?t==="-fh"?"jump-smash":"round-the-head":(e==="drop"?"drop":e==="smash"?"smash":"clear")+t:e==="smash"&&i!=="drive"?"drive"+t:i==="front"?(e==="lob"?"lob":"net")+t:i==="defend"?"block"+t:"drive"+t}function bc(i,e){return e==="lob"?i==="over"?"clear":"lift":i==="over"?e==="drop"?"drop":e==="smash"?"smash":"clear":e==="smash"?"drive":i==="front"?"net":i==="defend"||e==="drop"?"block":"drive"}const sd={friendly:{miss:1.9,attack:.26,fake:0,perfect:.04,good:.45,away:.25},tough:{miss:1,attack:.5,fake:.1,perfect:.2,good:.6,away:.6},ruthless:{miss:.42,attack:.7,fake:.2,perfect:.45,good:.85,away:.85}};function Py(i,e){const{server:t,score:n,human:s,level:r=1}=e,o=e.random||Math.random,a=P=>St[P]>0&&sd[e.skill]||sd.tough,c=Object.fromEntries(i.players.map(P=>[P,{k:P,sign:St[P],segs:[]}])),l=[],h=[],u=[],f=[];let d=0,p=null,v=!1,m=0,g,w,b=1/0,M=null;const N={live:!0,hits:h,events:u,duration:1/0,begin:0,end:"live"},A=e.drill?null:e.condition||null,I=P=>A?A.off(P):0,D=P=>A?A.tired(P):0,x=P=>A?A.heat.boost(P):0,y=P=>1-.16*D(P),S=[],_=(P,X)=>{const Y=A&&(X?A.heat.clean(P):A.heat.slip(P));Y&&S.push({kind:"form",k:P,...Y})},T=Object.fromEntries(i.players.map(P=>[P,{off:0,tired:D(P),way:1}]));let C=null;function E(P){const X=C===null?0:ke(P-C,0,.1);C=P;for(const Y of i.players){const K=T[Y];K.off+=(Mc(I(Y))-K.off)*(1-Math.exp(-4*X)),K.tired+=(D(Y)-K.tired)*(1-Math.exp(-1.5*X)),A&&K.off<.05&&(K.way=A.way(Y))}}const O=P=>l.findLast(X=>X.t0<=P)||l[0],B={},H=P=>{const X=O(P);return X?X.flight.sample(ke(P-X.t0,0,X.flight.duration)).p:At(B[t],St[t])},Z=(P,X)=>Y=>At(H(Math.min(X+Y,d+.05)),St[P]),le=1.35,ie=.25;function ce(P,X){const Y=P.motion,K=Y.before+Y.after-ie,ee=le*(1-.3*D(P.who)),Me=((X*ee+P.phase*.4)%K+K)%K-Y.before;let oe=Y.sample(Me);const de=(Me+Y.before)/ie;return de<1&&(oe=sa(Y.sample(Me+K),oe,Ke(de))),P.still??(P.still=Y.sample(-Y.before+.3)),sa(P.still,oe,.55)}const De=(P,X)=>P.bounce?ce(P,X):P.motion.sample(j(P,X)),j=(P,X)=>{const Y=P.motion;if(P.idle)return-Y.before+.06*(1+Math.sin(X*3.1+P.phase));let K=X-P.at;return P.hold&&!P.swung&&K>-.14&&(K=-.14+Math.max(0,K-.22)),ke(K,-Y.before,Y.after)};function re(P,X){const Y=c[P].segs;let K=Y.length-1;for(;K>0&&Y[K].begin>X;)K--;const ee=Y[K];let Me=De(ee,X);const oe=(X-ee.begin)/(ee.span??.22);if(K&&oe<1&&oe>=0&&(Me=sa(De(Y[K-1],X),Me,Ke(oe))),ee.cheer){const z=(X-ee.at+.24)/.48;z>0&&z<1&&(Me=Bf(Me,.24*Math.sin(Math.PI*z)))}const de=T[P];if(de.off>.01||de.tired>.01){const z=Number.isFinite(ee.at)?Ke((Math.abs(X-ee.at)-.1)/.3):1;Me=Ay(Me,z*de.off*de.way,z*de.tired,X+P)}return{h:ee.h,pose:Me}}function se(P,X){X.who=P;const Y=c[P].segs;for(;Y.length&&Y.at(-1).begin>=X.begin-1e-9;)Y.pop();Y.push(X),Y.length>3&&Y.shift()}const J=P=>{const X=re(P,d).pose;return{from:X.root.clone().setY(0),feet:X.legs.map(Y=>({p:Y.spot.clone().setY(0),yaw:Y.dir}))}},ge=(P,X,Y)=>Yr(i.bodies[P],X,{clock:d+10,period:1e3,...Y});function Te(P,X,Y=-9){const K=ge(P,"split-step",{from:X,to:X,home:X});K.bounce=!0,se(P,{motion:K,at:1/0,begin:Y,idle:!0,bounce:!0,phase:P*1.7,span:.4,h:{style:null,motion:K,name:"ready"}})}function Q(P,X){if(!c[P])return;const{from:Y,feet:K}=J(P),ee=X.clone().sub(Y),Me=ee.length();if(Me<.35)return;const oe=ee.z>Math.abs(ee.x)?"forward-steps":ee.z<-Math.abs(ee.x)?"running-back":"side-steps",de=ke(Me/($.run*.45),.55,1.1),z=$.run*.7*de*y(P);Me>z&&(X=Y.clone().addScaledVector(ee,z/Me));const _e=ge(P,oe,{from:Y,to:X,home:X,startFeet:K,before:de,after:.7,splitAt:-de,watch:Z(P,d+de)});se(P,{motion:_e,at:d+de,begin:d,h:{style:null,motion:_e,name:oe}})}const ae=St[t],ve=n[ae<0?0:1]%2?1:-1,ye=i.players.filter(P=>St[P]!==ae),V=e.receiver??ye[0],Ne=i.doubles?"back":"fore",pe=s(t)?Ne:o()<(i.doubles?.85:.5)?"back":"fore";for(const P of i.players){const X=St[P]===ae,Y=P===(X?t:V);if(B[P]=je(Y?ve*.85:-ve*1.25,0,Y?X?-2.5:-3.3:X?-4.4:-3.7),P===t){const K=B[P],ee="short-serve"+(pe==="back"?"-bh":"-fh"),Me=ge(P,ee,{from:K,to:K,home:K});se(P,{motion:Me,at:1/0,begin:-9,idle:!0,phase:0,h:{style:null,motion:Me,name:"serve"}})}else Te(P,B[P])}let Ce=s(t)?1/0:.8;const we=P=>{var X;return((X=e.armed)==null?void 0:X.call(e,P))??null};function Be(P,X){if(p||v||l.length)return!1;const Y=(X?"high":"short")+"-serve"+(P==="back"?"-bh":"-fh"),K=B[t],ee=Aa[Y].lead,Me=ge(t,Y,{from:K,to:K,home:K,startFeet:J(t).feet,stepAt:-ee}),oe=d+ee;return se(t,{motion:Me,at:oe,begin:d,span:.28,h:{style:X?"lift":"net",motion:Me,name:Y,start:At(Me.target,ae),lead:1,perfect:!1,flight:{landing:je()}}}),p={serve:!0,k:t,t:oe,p:At(Me.target,ae),high:X,motion:Me,name:Y},u.push({t:oe,kind:"contact"}),!0}function Le(P,X,Y){const K=i.players.filter(oe=>St[oe]===P);if(K.length<2)return K[0];const ee=At(X.sample(Y).p,P),Me=oe=>{const{from:de}=J(oe);return Math.hypot(de.x-ee.x,(de.z-ee.z)*.9)};return K.sort((oe,de)=>Me(oe)-Me(de))[0]}function F(P,X,Y){for(const K of P.samples)if(!(K.p.z*X>=0)&&(At(K.p,X).z<=Y||K.p.y<=.65&&K.v.y<0))return K.p.y>.3&&K.p.y<2.1&&K.t>.12?{t:K.t,p:K.p.clone()}:null;return null}function L(P,X,Y){const{k:K,flight:ee,t0:Me,zone:oe}=P,de=St[K],{from:z,feet:_e}=J(K),ue=At(ee.sample(ee.duration*.75).p,de).x-z.x>(oe==="over"?.45:.1),xe=oe==="over"&&Y?Y==="back"?"-bh":"-fh":ue?"-bh":"-fh",Ee=Xe=>{const at=id(oe,X,xe,Xe),Je=i.anchor(K,at);let ct=oe==="defend"||oe==="drive"?F(ee,de,z.z+Je.z):null;if(ct=ct||El(ee,Je.y),!ct||ct.p.z*de>0||ct.t<.12){const Ut=ee.duration*(oe==="front"?.72:.66);ct={t:Ut,p:ee.sample(Ut).p}}const Lt=Me+ct.t-d,kt=At(ct.p,de).sub(Je).setY(0),mn=$.run*(oe==="defend"?.66:.85)*y(K)*Math.max(0,Lt)+.6;return{name:at,c:ct,ttc:Lt,to:kt,far:z.distanceTo(kt)/mn,jump:Xe}};let Ge=Ee(!1);if(oe==="over"&&X==="smash"&&I(K)<ra&&D(K)<.75){const Xe=Ee(!0);Xe.ttc>.78&&Xe.far<=1&&(Ge=Xe)}return{...Ge,sfx:xe,from:z,feet:_e,back:ue}}function te(P,X,Y){var Ee;const K=P.zone==="over"&&((Ee=e.disguise)==null?void 0:Ee.call(e,P.k)),ee=L(P,K?"smash":X,Y),Me=St[P.k];if(P.motion&&(P.t0+ee.c.t<d+.18||ee.far>1.05&&!P.impossible))return;const oe=je(i.doubles?ee.to.x*.35:0,0,-(i.doubles?3.5:$.base)),de=Math.max(ee.ttc+.02,.42),z={from:ee.from,home:oe,startFeet:ee.feet,before:de,after:.85,splitAt:-Math.max(.2,ee.ttc),received:ee.jump&&ee.ttc<.9,fast:P.zone==="defend"||P.zone==="drive",late:ee.far>.75,watch:Z(P.k,P.t0+ee.c.t)},_e=ee.far>1.05;let ne;if(_e){const Ge=ee.to.clone().sub(ee.from);ne=ge(P.k,"full-stretch"+(ee.back?"-bh":"-fh"),{...z,to:ee.from.clone().addScaledVector(Ge,.9/ee.far)})}else ne=ge(P.k,ee.name,{...z,contact:At(ee.c.p,Me)});Object.assign(P,{name:ee.name,motion:ne,t:P.t0+ee.c.t,p:ee.c.p,sfx:ee.sfx,jump:ee.jump,impossible:_e,shotPlanned:X,pressPlanned:Y});const ue={style:bc(P.zone,X),name:ee.name,motion:ne,start:ee.c.p,flight:P.flight,lead:P.flight.duration,perfect:!1,i:h.length};se(P.k,{motion:ne,at:P.t,begin:d,h:ue,hold:s(P.k)&&!ee.jump,swung:!!Y});const xe=u.find(Ge=>Ge.kind==="contact");xe?xe.t=P.t:u.push({t:P.t,kind:"contact"})}function me(P,X){const Y=o(),K=P.zone,ee=a(P.k);P.shot=K==="over"?Y<ee.attack?"smash":Y<ee.attack+.24?"drop":null:K==="front"?Y<.45?"lob":null:K==="defend"?Y<.4?"lob":null:Y<.2?"lob":Y<.32?"drop":null,P.fake=P.shot==="smash"&&o()<ee.fake;const{from:Me}=J(P.k),oe=Me.distanceTo(At(X.flight.landing,St[P.k]));let de=.015+.14*Mc(I(P.k))+.07*D(P.k)+(X.style==="smash"?.16+(X.perfect?.14:0)+(X.jump?.08:0):0)+(X.fake?.45:0)+(X.style==="drop"&&oe>2.6?.12:0)+(oe>3.6?.1:0)+(X.weak?-.02:0)+Math.max(0,h.length-8)*.018;P.miss=o()<ke(de*r*ee.miss*(1-.3*x(P.k)),0,.85)}function he(P,X,Y){if(!i.doubles)return;const K=St[P],ee=i.players.find(de=>de!==P&&St[de]===K),Me=i.players.find(de=>de!==Y&&St[de]!==K),{from:oe}=J(P);if(Cy(X)==="high"){const de=oe.x>0?1:-1;f.push(()=>Q(ee,je(-1.45*de,0,-4))),f.push(()=>Q(Me,je(oe.x>0?-.3:.3,0,-1.9)))}else{f.push(()=>Q(ee,je(0,0,oe.z<-3.4?-1.9:-4.4)));const{from:de}=J(Y??Me);f.push(()=>Q(Me,je(de.x>0?-1.45:1.45,0,-3.9)))}}function fe(P,X,Y,K){l.push({t0:d,flight:P,style:X,by:Y,sign:St[Y],...K});const ee=-St[Y];if(p=null,b=d+P.duration,u.push({t:b,kind:"end"}),P.blocked)return;const Me=Ly(P,X,K.serve),oe=Le(ee,P,P.duration*.72),de=Math.abs(P.landing.x)>i.wide||Math.abs(P.landing.z)>Et.half,z={k:oe,flight:P,t0:d,zone:Me,out:de,shot:null,press:null,released:null,style:X},_e={flight:P,style:X,...K};if(A&&!de){const ne=J(oe).from,ue=At(P.sample(P.duration*.75).p,St[oe]),xe=A.off(oe),Ee=A.tired(oe),Ge=A.take(oe,{from:ne,run:Math.hypot(ue.x-ne.x,ue.z-ne.z),smash:X==="smash",perfect:!!K.perfect,jump:!!K.jump,fake:!!K.fake},ue,h.length);for(const[Xe,at]of[["off",ra],["stretched",fa]])if(xe<at&&Ge>=at){S.push({kind:"footing",k:oe,level:Xe});break}Ee<.4&&A.tired(oe)>=.4&&S.push({kind:"legs",k:oe})}s(oe)||(me(z,_e),de&&o()>.07&&(z.leave=!0)),p=z,e.drill&&!s(oe)&&(z.leave=!0),s(oe)&&(z.shot=we(oe)),z.leave?Te(oe,J(oe).from,d):te(z,z.shot,null),he(Y,X,oe)}const Oe=(P,X,Y)=>{const K=i.wide-(X==="perfect"?.32:X==="good"?.5:.7),ee=(X==="perfect"?.08:X==="good"?.18:.42)*(1-.35*Y);return(P===null?(o()-.5)*i.wide*.9:P*K)+(o()-.5)*2*ee};function Ae(P,X,Y,K,ee,Me,oe=1){var ne,ue;const de=je(K,0,ee*X);if(Y==="smash"){let xe=Ff(P,de);if(Me==="plain"){const Ee=nn(P,de,"smash",xe.speed*.78);((ne=Ee.crossing)==null?void 0:ne.space)>$.attackClearance*.5&&(xe=Ee)}if(Math.abs(oe-1)>.005){const Ee=nn(P,de,"smash",xe.speed*oe);!Ee.blocked&&((ue=Ee.crossing)==null?void 0:ue.space)>$.attackClearance*.5&&(xe=Ee)}return xe.style="smash",xe}let z=nn(P,de,Y);for(let xe=1;xe<=12&&z.crossing&&z.crossing.space<$.clearance;xe++)z=nn(P,de,Y,$[Y]*(1+(Y==="drop"?-.025:.04)*xe));const _e=xe=>{var Ee;return((Ee=xe.crossing)==null?void 0:Ee.space)>=$.clearance};if(Y==="drive"&&!_e(z)){for(let xe=$.drive*.9;xe>9&&!_e(z);xe*=.88)z=nn(P,de,Y,xe);_e(z)||(z=nn(P,de,"block"),z.style=Y)}return z}function Ie(){var mn,Ut,An;const P=p,X=[];if(P.serve){const Nt=ae,Tt=P.p,gn=-Tt.x*(.7+o()*.6),Fn=je(ke(gn,-i.wide+.4,i.wide-.4),0,(P.high?i.doubles?5:5.5:2.4)*Nt);let Ft;if(P.high)Ft=nn(Tt,Fn,"lift");else{let ji=8.6;Ft=nn(Tt,Fn,"drop",ji);for(let Ei=0;Ei<8&&((mn=Ft.crossing)==null?void 0:mn.space)<$.clearance;Ei++)Ft=nn(Tt,Fn,"drop",ji*=.96);(Ft.blocked||Ft.crossing.space<0)&&(Ft=nn(Tt,Fn,"net"))}const vn={i:0,sign:Nt,name:P.name,style:P.high?"lift":"net",perfect:!1,start:Tt,flight:Ft,motion:P.motion,dt:Ft.duration};return h.push(vn),fe(Ft,vn.style,P.k,{serve:!0}),[{kind:"hit",h:vn},...S.splice(0)]}const Y=s(P.k),K=St[P.k],ee=Y?P.press:P.miss?null:P.sfx==="-bh"?"back":"fore";if(!ee||P.impossible)return M={k:P.k,by:P.impossible?"reach":Y?"none":"miss",out:P.out},p=null,Y&&!P.out&&X.push({kind:"note",text:P.impossible?"Out of reach":"No swing"}),X;const Me=c[P.k].segs.at(-1);Me.swung=!0;let oe="plain";if(Y){const Nt=P.released===null?null:P.released-d,Tt=((Ut=e.timing)==null?void 0:Ut.call(e,P.k))||{perfect:.096,good:.2,held:"good"};oe=Nt===null?Tt.held:Nt>-Tt.perfect?"perfect":Nt>-Tt.good?"good":"plain"}else oe=o()<a(P.k).perfect?"perfect":o()<a(P.k).good?"good":"plain";const de=P.zone!=="over"&&ee!==(P.sfx==="-bh"?"back":"fore");if(Y&&((An=e.auto)!=null&&An.call(e,P.k))){const Nt=i.players.some(Tt=>St[Tt]!==K&&Math.abs(J(Tt).from.z)<2.4);P.shot=P.zone==="over"?oe==="plain"?null:"smash":P.zone==="front"&&Nt?"lob":null}let z=bc(P.zone,P.shot),_e=!1;P.fake&&z==="smash"&&(z="drop",_e=!0),z==="smash"&&P.sfx==="-bh"&&!P.jump&&(oe="plain");const ne=I(P.k),ue=Mc(ne),xe=D(P.k),Ee=x(P.k),Ge=ne>=ra&&z==="smash";Ge&&(z="drop",oe="plain");let Xe=nd[z]+(o()-.5)*(oe==="plain"?.7:.3);z==="clear"||z==="lift"?Xe-=1.6*ue+.5*xe:(z==="drop"||z==="net"||z==="block")&&(Xe+=.6*ue);let at=Oe(Y?P.aim??0:o()<.5?-1:o()<.5?1:null,de?"plain":oe,Ee);if(!Y){const Nt=i.players.filter(gn=>St[gn]!==K),Tt=At(J(Nt[0]).from,-K).x;o()<a(P.k).away&&(at=(Tt>0?-1:1)*(i.wide-.55)*(.55+o()*.45))}at*=1-.55*ue,de&&(z="lift",Xe=3.4,oe="plain");const Je=P.p;let ct=null,Lt=null;!Y&&o()<.035*r*a(P.k).miss&&(o()<.5?(ct=Of(Je,je(at,0,Xe*K),z==="smash"?"drop":z),Lt="net"):(Xe=7.4,Lt="out")),ct=ct||Ae(Je,K,z,at,Xe,oe,(1-.14*xe)*(1+.06*Ee)*(1-.2*ue));const kt={i:h.length,sign:K,name:P.name,style:z,perfect:oe==="perfect",start:Je,flight:ct,motion:P.motion,dt:ct.duration,grade:oe,wrong:de,fake:_e,jump:P.jump,mine:Y};return Me.h={...Me.h,style:z,perfect:kt.perfect,flight:ct,grade:de?"Wrong side":_e?"Fake!":oe==="perfect"?"Perfect":oe==="good"?"Good":"OK"},kt.unsteady=Ge,h.push(kt),de||Lt?_(P.k,!1):oe!=="plain"&&_(P.k,!0),A&&z==="smash"&&(A.spend(P.k,P.jump?jn.jump:jn.smash),P.jump&&A.add(P.k,.2)),fe(ct,z,P.k,{perfect:kt.perfect,fake:_e,jump:P.jump,weak:de}),X.push({kind:"hit",h:kt},...S.splice(0)),X}function Ve(){if(e.drill)return p=null,[];const P=l.at(-1),X=P.flight,Y=P.sign,K=!X.blocked&&Math.abs(X.landing.x)<=i.wide&&Math.abs(X.landing.z)<=Et.half&&X.landing.z*Y>0;m=K?Y:-Y,v=!0,p=null,K&&M&&_(M.k,!1);const ee=m<0,Me=P.style==="smash"?Math.round(X.speed*3.6)+" km/h ":"";g=ee?"POINT!":"THEIR POINT",w=X.blocked?"Into the net":K?P.fake?"Fooled by the fake":Me?Me+"winner":(M==null?void 0:M.by)==="none"?"No swing":"Unreturned":M!=null&&M.out?"Left it: out":"Out",N.duration=d+2;for(const oe of i.players)f.push(()=>{const{from:de,feet:z}=J(oe),_e=St[oe]===m,ne=_e?"point-won":"point-lost",ue=ge(oe,ne,{from:de,to:de,home:de,startFeet:z,before:.7,after:1.3});se(oe,{motion:ue,at:d+.72,begin:d,span:.34,cheer:_e,h:{style:null,motion:ue,name:ne}})});return[{kind:"land"},...S.splice(0)]}return Object.defineProperties(N,Object.getOwnPropertyDescriptors({server:t,get winner(){return m},get call(){return g},get why(){return w},get landing(){return b},get pending(){return p},get over(){return v},get waiting(){return!l.length&&!p&&s(t)},peak:7.4,step(P){var Y;d=P,E(P),Ce<=P&&(Ce=1/0,Be(pe,e.high??o()<(pe==="back"?.18:.6))),(Y=f.shift())==null||Y();const X=p;if(X&&!X.serve&&!X.braced&&X.shot==="smash"&&X.zone==="over"&&X.t-P<.45){X.braced=!0;for(const K of i.players)if(St[K]!==St[X.k]){const{from:ee}=J(K);f.push(()=>Q(K,je(ee.x,0,Math.max(-5.3,ee.z-.75))))}}},resolve(P){return u.splice(u.indexOf(P),1),d=P.t,P.kind==="contact"&&p?Ie():P.kind==="end"?Math.abs(P.t-b)>1e-6?[]:Ve():[]},preview(P,X,Y){const K=p&&p.k===P&&!p.serve?p:null,ee=K!=null&&K.fake?"drop":X,Me=K?bc(K.zone,ee):ee==="smash"?"smash":ee==="drop"?"drop":"clear";return{style:Me,x:Y*(i.wide-.32),z:nd[Me]*St[P]}},press(P,X,Y){if(v)return;if(!l.length&&P===t){Be(X,we(P)==="lob");return}const K=p;if(!K||K.serve||K.k!==P)return;K.press=X,K.released=null,K.aim=Y;const ee=c[P].segs.at(-1);ee.swung=!0,K.zone==="over"&&(X==="back"?"-bh":"-fh")!==K.sfx&&K.t-d>.3&&te(K,K.shot,X)},release(P,X,Y){const K=p;!K||K.serve||K.k!==P||K.press!==X||K.released!==null||(K.released=d,K.aim=Y)},aim(P,X){p&&p.k===P&&(p.aim=X)},arm(P,X){var ee;const Y=p;if(!Y||Y.serve||Y.k!==P)return null;const K=Y.t-d;return Y.shot==="smash"&&X==="drop"&&Y.zone==="over"&&K<pa.early?K<=pa.late?"late":(Y.fake=!0,Y.released!==null&&(Y.released=d),"fake"):(Y.shot=X,Y.fake=!1,Y.zone==="over"&&((ee=e.disguise)!=null&&ee.call(e,P))||K>.24&&(Y.zone==="over"||id(Y.zone,X,Y.sfx)!==Y.name)&&te(Y,X,Y.press),null)},state(P){const X=O(P);let Y,K,ee,Me;if(X){const oe=l.indexOf(X);Y={...h[oe],flight:X.flight,dt:p&&!p.serve&&!p.leave?p.t-X.t0:X.flight.duration,incoming:oe?l[oe-1].flight.sample(X.t0-l[oe-1].t0).v:void 0},K=P-X.t0,{p:ee,v:Me}=X.flight.sample(ke(K,0,X.flight.duration))}else{const oe=c[t].segs.at(-1),de=At(oe.motion.target,ae),z=oe.motion,_e=z.clip.drop,ne=p?p.t-P:1/0;ee=ne>_e?At(ua(re(t,P).pose),ae):kf(At(ua(z.sample(-_e)),ae),de,1-ne/_e),Me=je(0,-1,0),K=-1,Y={style:"serve",start:de,dt:1,perfect:!1,motion:oe.motion,sign:ae,name:"serve",flight:{duration:0,landing:de,sample:()=>({p:de.clone(),v:je(0,-1,0)})}}}return{t:P,shot:Y,age:K,next:void 0,players:i.players.map(oe=>re(oe,P)),p:ee,v:Me,over:v,sinceEnd:v?P-b:-1}},tempo(P){const X=p;if(X&&!X.serve&&s(X.k)&&X.t-P<.42&&X.t-P>-.05)return X.jump?.92:.82;const Y=l.at(-1);return Y&&Y.style==="smash"&&!X&&!v&&b-P<.3?.5:1}}))}function Iy(i){const e=new Map,t=new Map,n=i.clone();return zf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function zf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)zf(i.children[n],e.children[n],t)}const sn=(i=0,e=0,t=0)=>new W(i,e,t),Yn=()=>new vt,Dy=sn(0,1,0),qn=sn(1,0,0),rd=sn(1,1,1),od=(()=>{const i=sn(),e=sn(),t=sn(),n=new $e;return(s,r,o=Yn())=>(e.copy(s).normalize(),i.copy(r).addScaledVector(e,-r.dot(e)),i.lengthSq()<1e-6&&i.set(0,0,1).addScaledVector(e,-e.z),i.normalize(),o.setFromRotationMatrix(n.makeBasis(i,e,t.crossVectors(i,e))))})(),Ni=(i,e,t,n)=>od(t,n).multiply(od(i,e).invert());function ad(i,e,t,n,s){const r=e.clone().sub(i),o=Fl.clamp(r.length(),Math.abs(t-n)+.01,t+n-.002);r.normalize();const a=(t*t-n*n+o*o)/(2*o),c=s.clone().addScaledVector(r,-s.dot(r)).normalize();return i.clone().addScaledVector(r,a).addScaledVector(c,Math.sqrt(Math.max(t*t-a*a,0)))}function Uy(i){i.updateMatrixWorld(!0);const e={},t={};i.traverse(b=>{if(!b.isBone)return;const M=b.name.replace(/[._]/g,""),N=sn(),A=Yn(),I=sn();b.matrixWorld.decompose(N,A,I),e[M]=b,b.userData.home=b.position.clone(),b.userData.q0=b.quaternion.clone(),t[M]={p:N,q:A}});const n=e.hips.parent.matrixWorld.clone(),s=(b,M)=>t[M].p.clone().sub(t[b].p).normalize(),r=(b,M)=>t[b].p.distanceTo(t[M].p),o={},a=b=>o[e[b].parent.name.replace(/[._]/g,"")]||n,c=new $e,l=new $e,h=sn(),u=b=>e[b].userData.home.clone().applyMatrix4(a(b)),f=(b,M,N)=>{const A=e[b],I=N||u(b);return(o[b]??(o[b]=new $e)).compose(I,M.clone().multiply(t[b].q),rd),l.copy(c.copy(a(b)).invert()).multiply(o[b]),l.decompose(A.position,A.quaternion,h),I},d={};for(const b of["R","L"]){const M=s("hand"+b,"fingers"+b),N=t["thumb"+b].p.clone().addScaledVector(sn(0,1,0).applyQuaternion(t["thumb"+b].q),.07).sub(t["hand"+b].p);N.addScaledVector(M,-N.dot(M)).normalize();const A=b==="R"?N.clone().cross(M):M.clone().cross(N);d[b]={along:M,palm:A.normalize(),roll:0}}const p=sn(0,1,0),v=sn(0,0,1),m={hips:t.hips.p.y,shoulder:t.upperarmL.p.clone(),head:t.head.p.y,ankle:t.footL.p.clone(),arm:r("upperarmL","forearmL")+r("forearmL","handL"),thigh:t.thighL.p.clone(),leg:r("thighL","shinL")+r("shinL","footL")};function g(b){const M=I=>sn(Math.cos(I),0,-Math.sin(I)),N=I=>sn(0,Math.cos(I),Math.sin(I));f("hips",Ni(p,qn,N(b.lean*.25),qn),b.hips),f("spine",Ni(p,qn,N(b.lean*.8),M(b.twist*.4))),f("chest",Ni(p,qn,N(b.lean),M(b.twist)));const A=Yn().setFromEuler(new Nn(b.nod*.4+b.lean*.4,b.twist+b.look*.35,0,"YXZ"));f("neck",A),f("head",Yn().setFromEuler(new Nn(b.nod,b.twist+b.look,0,"YXZ")));for(const I of["R","L"]){const D=I==="L"?1:-1,x=b.hands[I],y=d[I],S=u("clavicle"+I),_=o.chest.clone().multiply(c.compose(sn(),t.chest.q,rd).invert()),T=Yn().setFromRotationMatrix(_),C=Fl.clamp((x.at.y-m.shoulder.y+(t.hips.p.y-b.hips.y))/.4,0,1);f("clavicle"+I,Yn().setFromAxisAngle(v,D*C*.3).multiply(T),S);const E=u("upperarm"+I),O=r("upperarm"+I,"forearm"+I),B=r("forearm"+I,"hand"+I),H=ad(E,x.at,O,B,x.pole),Z=H.clone().sub(E),le=H.clone().add(x.at.clone().sub(H).setLength(B)),ie=le.clone().sub(H),ce=le.clone().sub(E).normalize(),De=x.pole.clone().addScaledVector(ce,-x.pole.dot(ce)).normalize().cross(ce);f("upperarm"+I,Ni(s("upperarm"+I,"forearm"+I),qn,Z,De),E);const j=Ni(s("forearm"+I,"hand"+I),qn,ie,De),re=ie.clone().normalize(),se=ve=>ve.addScaledVector(re,-ve.dot(re)),J=se(y.palm.clone().applyQuaternion(j)).normalize(),ge=se(x.palm.clone());if(ge.length()>.25){ge.normalize();const ve=Math.atan2(re.dot(J.clone().cross(ge)),J.dot(ge));let ye=y.roll+Math.atan2(Math.sin(ve-y.roll),Math.cos(ve-y.roll));Math.abs(ye)>2.8&&(ye-=Math.sign(ye)*Math.PI*2),y.roll+=(ye-y.roll)*.35}const Te=ve=>Yn().setFromAxisAngle(re,y.roll*ve).multiply(j);f("forearm"+I,Te(.2),H),f("twist"+I,Te(.7));const Q=Ni(y.along,y.palm,x.point,x.palm);f("hand"+I,Q);const ae=y.along.clone().cross(y.palm).normalize();f("fingers"+I,Q.clone().multiply(Yn().setFromAxisAngle(ae,x.curl))),f("thumb"+I,Q.clone().multiply(Yn().setFromAxisAngle(ae,x.curl*.4)))}for(const I of["R","L"]){const D=b.feet[I],x=u("thigh"+I),y=ad(x,D.at,r("thigh"+I,"shin"+I),r("shin"+I,"foot"+I),D.pole);f("thigh"+I,Ni(s("thigh"+I,"shin"+I),qn,y.clone().sub(x),qn),x),f("shin"+I,Ni(s("shin"+I,"foot"+I),qn,D.at.clone().sub(y),qn),y),f("foot"+I,Yn(),y.clone().add(D.at.clone().sub(y).setLength(r("shin"+I,"foot"+I))))}}return{sizes:m,pose:g,handAt:(b,M=sn())=>M.setFromMatrixPosition(o["hand"+b]),up:Dy}}const ma=(i,e,t)=>Math.max(e,Math.min(t,i)),Ny=i=>(i=ma(i,0,1),i*i*(3-2*i)),cd=(i,e,t)=>i+ma(Math.atan2(Math.sin(e-i),Math.cos(e-i)),-t,t);function ld(i){const e=[];let t=0;for(let n=1;n<i.length;n++){const[s,r]=i[n-1],[o,a]=i[n],c=Math.hypot(o-s,a-r);e.push({ax:s,az:r,dx:(o-s)/c,dz:(a-r)/c,from:t,d:c}),t+=c}return{long:t,at(n){const s=e.find(o=>n<=o.from+o.d)||e[e.length-1],r=n-s.from;return{x:s.ax+s.dx*r,z:s.az+s.dz*r,yaw:Math.atan2(s.dx,s.dz)}}}}const hd=.3,ud=.095,Vo=(i,e,t,n)=>({x:i+Math.cos(t)*ud*n,z:e-Math.sin(t)*ud*n});function Fy(i,e,t){const n={x:i,z:e,yaw:t,feet:[1,-1].map(h=>({side:h,...Vo(i,e,t,h),y:0}))};let s=null,r=1,o=null,a=0,c=0,l=null;return n.go=(h,u)=>{o=h,a=0,l=u},n.put=(h,u,f,d)=>{Object.assign(n,{x:h,z:u,yaw:f}),o=null,s=null,c=0,l=f,n.feet.forEach((p,v)=>Object.assign(p,(d==null?void 0:d[v])??Vo(h,u,f,p.side),{y:0}))},n.walking=()=>!!o,n.settled=()=>!o&&!s,n.update=(h,u=1.05)=>{let f=null;if(o){const p=o.long-a,v=o.at(a),m=Math.abs(Math.atan2(Math.sin(v.yaw-n.yaw),Math.cos(v.yaw-n.yaw))),g=u*ma(1.25-m,.15,1)*ma(p/.35+.25,0,1);c+=(g-c)*(1-Math.exp(-5*h)),a=Math.min(o.long,a+c*h);const w=o.at(a);n.x=w.x,n.z=w.z,n.yaw=cd(n.yaw,w.yaw,4.2*h),f=o.at(Math.min(o.long,a+c*hd*1.5)),a>=o.long-1e-4&&(o=null,c=0,f=null)}else l!==null&&(n.yaw=cd(n.yaw,l,3.2*h));const d=p=>f?Vo(f.x,f.z,f.yaw,p.side):Vo(n.x,n.z,n.yaw,p.side);if(!s){const p=n.feet.map(m=>{const g=d(m);return Math.hypot(g.x-m.x,g.z-m.z)});let v=o?1-r:p[0]>p[1]?0:1;o&&p[v]<.05&&(v=p[0]>p[1]?0:1),p[v]>(o?.07:.11)&&(s={i:v,k:0,from:{x:n.feet[v].x,z:n.feet[v].z}})}if(s){const p=n.feet[s.i],v=d(p);s.k=Math.min(1,s.k+h/hd);const m=Ny(s.k);p.x=s.from.x+(v.x-s.from.x)*m,p.z=s.from.z+(v.z-s.from.z)*m,p.y=Math.sin(Math.PI*s.k)*.075,s.k>=1&&(p.y=0,r=s.i,s=null)}return n.speed=c,n},n}const Oy=Math.PI,ze=(i=0,e=0,t=0)=>new W(i,e,t),kr=(i,e,t)=>Math.max(e,Math.min(t,i)),Sc=i=>(i=kr(i,0,1),i*i*(3-2*i)),Fi=(i,e)=>i+Math.random()*(e-i),zs=[["L",1],["R",-1]],ky=(i,e)=>e?4:i>=10?3:i>=7?2:i>=4?1:0,By=2.8,dd=new We(16748410),fd=new We(16777215),wc={y:.792,z:.36,x:.11},zy=.9,pd=.9,hn=(i,e,t,n,s=.25)=>({at:i,point:e.normalize(),palm:t.normalize(),pole:n.normalize(),curl:s});function Hy(i){const e=new Un,t=new Zn(.042,.036,.095,16),n=new pr(.025,.008,8,16).translate(-.048,0,0);for(const s of[t,n])e.add(new pt(s,i.toon(16052454)),new pt(i.hull(s,.006),i.inkMat));return e}function Vy(i,e,t,n,s){const r=new Un;r.position.set(t.x,0,t.z),r.rotation.y=t.yaw,i.add(r);const o=s.mark();if(o.position.y=t.head+.4,r.add(o),t.seated){const x=new Un;x.position.set(t.x,0,t.z),x.rotation.y=t.yaw,x.scale.y=zy,s.chair(x),i.add(x)}const a=t.seated?null:Hy(s);a&&r.add(a);const c={...t,group:r,here:!1,angryFor:0,face:t.yaw};let l=null,h=null;e.loadAsync(t.url).then(x=>{const y=Iy(x.scene);l=Uy(y);let S=null;y.traverse(T=>{T.isSkinnedMesh&&(S=T)});const _=S.material.map;h=new Ea({map:_,gradientMap:s.ramp,emissive:16777215,emissiveMap:_,emissiveIntensity:.18}),S.material=h,S.frustumCulled=!1,r.add(y),c.here=!0}).catch(x=>console.warn("Colleague did not load",t.model,x));function u(x,y){const S=l.sizes,_=t.seated?ze(0,.575+y,-.05):ze(0,S.hips-.006,0),T=E=>ze(E*Math.abs(S.shoulder.x),_.y+(S.shoulder.y-S.hips),_.z+Math.sin(x)*.34);return{s:S,hips:_,shoulder:T,from:(E,O,B,H)=>T(E).add(ze(E*O,B,H))}}function f(x,y,S){const{from:_}=S,T={};for(const[C,E]of zs){const O=ze(E*.8,-1,-.5),B=ze(E,-.25,-.35);if(x==="type")T[C]=hn(ze(E*wc.x,wc.y,wc.z),ze(-E*.15,-.2,1),ze(0,-1,0),O,.35);else if(x==="lap")T[C]=hn(ze(E*.12,S.hips.y+.105,.14),ze(-E*.2,-.2,1),ze(0,-1,0),O,.35);else if(x==="stretch")T[C]=hn(_(E,.1,.4,-.06),ze(E*.1,1,-.5),ze(0,.3,1),B,.1);else if(x==="cheer"){const H=Math.sin(y*10+n*1.7+(E>0?0:1.2));T[C]=hn(_(E,.17+H*.05,.37+H*.03,.07),ze(E*.15+H*.25,1,0),ze(0,0,1),B,.05)}else if(x==="clap"){const H=Math.abs(Math.sin(y*12+n));T[C]=hn(ze(E*(.028+H*.08),S.shoulder(E).y-.08,.28),ze(-E*.1,.65,.75),ze(-E,0,0),ze(E,-.8,-.2),.05)}else if(x==="fist"||x==="shake"){const H=Math.sin(y*(x==="fist"?13:22));E>0?T[C]=f(t.seated?"lap":"mug",y,S).L:x==="fist"?T[C]=hn(_(E,.1,.27+H*.08,.14),ze(0,1,.1),ze(1,0,0),ze(-1,-.7,0),1.5):T[C]=hn(_(E,.22,.2+H*.07,.25+H*.05),ze(H*.35,1,.25),ze(.5,0,-1),ze(-1,-1,0),1.5)}else if(x==="mug"||x==="sip"){const H=x==="sip"?S.s.head-S.s.hips+S.hips.y+.02:S.shoulder(E).y-.19;T[C]=hn(ze(E*.075,H,x==="sip"?.19:.2),ze(-E*.85,.15,.5),ze(-E,0,-.25),ze(E*.7,-1,-.2),.8)}else if(x==="down"){const H=Math.sin(y)*E;T[C]=hn(_(E,.05,-.43+Math.abs(H)*.02,.02+H*.13),ze(0,-1,.12+H*.2),ze(-E,0,0),ze(E*.3,-.2,-1),.45)}else if(x==="crossed")T[C]=hn(ze(-E*.075,S.shoulder(E).y-.19-(E>0?0:.035),.15+(E>0?.02:0)),ze(-E,.1,.05),ze(0,0,-1),ze(E,-.55,.25),.4);else if(x==="hips")T[C]=hn(ze(E*.165,S.hips.y+.07,.02),ze(-E*.5,-.85,.2),ze(-E,0,0),ze(E,0,-.45),.35);else if(x==="mouth")T[C]=hn(ze(E*.052,S.s.head-S.s.hips+S.hips.y-.05,.16),ze(-E*.25,1,.05),ze(-E*.3,0,-1),ze(E*.55,-1,.1),.2);else if(x==="head")T[C]=hn(ze(E*.11,S.s.head-S.s.hips+S.hips.y+.11,.03),ze(-E,.45,0),ze(-E*.5,-1,0),ze(E,.15,.1),.25);else if(x==="toast"){const H=Math.sin(y*10);T[C]=E<0?hn(_(E,.12,.28+H*.07,.13),ze(.3,.5,.8),ze(1,0,0),B,.9):hn(_(E,.18,.36-H*.05,.06),ze(E*.15,1,0),ze(0,0,1),B,.05)}}return T}const d={burst:Fi(0,3),glance:Fi(1,4),glancing:0,aside:Fi(6,14),asideFor:0,cheer:0,seen:0},p=Math.atan2(-t.x,-t.z),v={lean:0,nod:0,look:0,hop:0,swivel:0,together:1,hands:null},m={state:"home",up:t.seated?0:1,waited:0,stride:0,react:0,mood:null},g=ld([[t.x,t.z],...t.path]),w=ld([...t.path].reverse().concat([[t.x,t.z]])),b=()=>[1,-1].map(x=>{const y=x*.13,S=.36;return{x:t.x+Math.cos(t.yaw)*y+Math.sin(t.yaw)*S,z:t.z-Math.sin(t.yaw)*y+Math.cos(t.yaw)*S}}),M=Fy(t.x,t.z,t.yaw),N=x=>Math.atan2(x.ball.x*.4-M.x,x.ball.z*.4-M.z);function A(x,y){m.waited=y.gather?m.waited+x:0,m.state==="home"&&y.gather&&m.waited>n*.55&&!c.angryFor?(m.state=t.seated?"rising":"out",t.seated?M.put(t.x,t.z,t.yaw,b()):(M.put(t.x,t.z,r.rotation.y),M.go(g,Math.atan2(-t.post[0],-t.post[1])))):m.state==="rising"?(m.up=Math.min(1,m.up+x/pd),m.up>=1&&(m.state="out",M.go(g,Math.atan2(-t.post[0],-t.post[1])))):m.state==="out"&&!M.walking()?m.state="there":m.state==="there"&&!y.gather&&!m.react?(m.state="back",M.go(w,t.yaw)):m.state==="back"&&!M.walking()&&Math.abs(Math.atan2(Math.sin(t.yaw-M.yaw),Math.cos(t.yaw-M.yaw)))<.05?m.state=t.seated?"sitting":"home":m.state==="sitting"&&(m.up=Math.max(0,m.up-x/pd),m.up<=0&&(m.state="home",v.hands=null))}function I(x,y,S){M.update(x),m.stride+=M.speed*x;const _=m.state==="there",T=m.up,C=Sc((T-.2)/.8);r.position.set(M.x,0,M.z),r.rotation.y=M.yaw,c.face=M.yaw;const E=l.sizes,O=M.walking(),B=ze(0,.575+(E.hips-.012-.575)*C,-.05*(1-C)),H=Math.cos(M.yaw),Z=Math.sin(M.yaw),le={};let ie=B.y;for(const[ye,V]of zs){const Ne=M.feet.find(F=>F.side===V),pe=Ne.x-M.x,Ce=Ne.z-M.z;let we=H*pe-Z*Ce,Be=Z*pe+H*Ce,Le=Ne.y;if(m.state==="rising"||m.state==="sitting"){const F=Sc(T/.35);we=V*(.13+(.095-.13)*F),Be=.36+(0-.36)*F,Le=Math.sin(Math.PI*F)*.04}else{const F=(we-V*Math.abs(E.thigh.x))**2+(Be-B.z)**2,L=Math.sqrt(Math.max((E.leg-.004)**2-F,.2));ie=Math.min(ie,E.ankle.y+Le+L-(E.thigh.y-E.hips))}le[ye]={at:ze(we,E.ankle.y+Le,Be),pole:ze(V*.12,1-C,.6+C)}}B.y=ie;const ce=ye=>ze(ye*Math.abs(E.shoulder.x),B.y+(E.shoulder.y-E.hips),B.z),De={s:E,hips:B,shoulder:ce,from:(ye,V,Ne,pe)=>ce(ye).add(ze(ye*V,Ne,pe))};S.points!==d.seen&&(S.points>d.seen&&_&&(m.react=2.1+n*.12,m.mood=S.winner==="you"?n===1?"clap":"cheer":n===1?"cheer":"head"),d.seen=S.points),m.react=Math.max(0,m.react-x);const j=S.live&&S.rally>=10;let re=a?"mug":"down";_&&(re=a?j?"sip":"mug":j&&n===0?"mouth":n===0?"crossed":"hips"),S.over&&_?re=a?"toast":"cheer":m.react>0&&(re=a&&m.mood==="cheer"?"toast":m.mood),c.angryFor>0&&(re="shake");const se=re==="cheer"||re==="toast",J=f(re==="sip"&&!j?"mug":re,re==="down"?m.stride*5.4:y,De);v.hands??(v.hands=J);const ge=1-Math.exp(-(O?14:9)*x),Te={};for(const[ye,V]of zs){const Ne=v.hands[ye],pe=J[ye];Ne.at.lerp(pe.at,ge);for(const Ce of["point","palm","pole"])Ne[Ce].lerp(pe[Ce],ge).normalize();Ne.curl+=(pe.curl-Ne.curl)*ge,Te[ye]={...Ne,at:Ne.at.clone()}}const Q=.04+Math.sin(Math.PI*T)*(T<1?.34:0)+(_&&j?.14:0)+(O?.05:0);v.lean+=(Q-v.lean)*(1-Math.exp(-8*x));const ae=_?kr(Math.atan2(Math.sin(N(S)-M.yaw),Math.cos(N(S)-M.yaw)),-1,1):0;v.look+=(ae-v.look)*(1-Math.exp(-8*x)),v.nod+=((_?.07:.02)-v.nod)*(1-Math.exp(-6*x));const ve=se&&_?Math.max(0,Math.sin(y*10+n*2))*.05:0;v.hop+=(ve-v.hop)*(1-Math.exp(-18*x)),r.position.y=v.hop;for(const[ye]of zs)le[ye].at.y-=Math.min(v.hop,.012);l.pose({hips:B,lean:v.lean+Math.sin(y*1.9+n*2)*.008,twist:v.look*.18,nod:v.nod,look:v.look*.82,hands:Te,feet:le}),a&&(v.together+=((re==="toast"?0:1)-v.together)*(1-Math.exp(-9*x)),D())}function D(){const x=l.handAt("R"),y=l.handAt("L"),S=x.clone().add(y).multiplyScalar(.5).add(ze(0,.02,.055)),_=x.clone().add(ze(.035,.065,.045));a.position.copy(_.lerp(S,Sc(v.together)))}return c.update=(x,y,S)=>{const _=c.angryFor;c.angryFor=Math.max(0,_-x);const T=_>0?kr((By-c.angryFor)/.18,0,1)*kr(c.angryFor/.45,0,1):0,C=ky(S.top,S.over);if(l&&A(x,S),m.state!=="home"){I(x,y,S),o.visible=T>.15,h.color.copy(fd).lerp(dd,T*.7);return}t.seated||r.position.set(t.x,r.position.y,t.z),S.points!==d.seen&&(S.points>d.seen&&C>=2&&(d.cheer=[0,0,1.3,1.9,99][C]+n*.08),d.seen=S.points,C<4&&(d.cheer=Math.min(d.cheer,2.2))),d.cheer=Math.max(0,d.cheer-x),d.burst-=x,d.burst<-Fi(.6,2.2)&&(d.burst=Fi(1.6,4.5)),d.glance-=x,d.glance<=0&&(d.glancing=Fi(1.2,2.8),d.glance=d.glancing+Fi(2.5,6)),d.glancing=Math.max(0,d.glancing-x),d.aside-=x,d.aside<=0&&(d.asideFor=2.4,d.aside=Fi(9,18)),d.asideFor=Math.max(0,d.asideFor-x);const E=C>=2||C===1&&d.glancing>0,O=t.seated&&!E&&d.burst>0&&d.asideFor<=0,B={lean:0,nod:.05,look:0,hop:0,swivel:[0,.2,.7,1,1][C],pose:t.seated?"type":"mug"};if(C===1&&d.glancing<=0&&(B.swivel=0),t.seated?(B.lean=.17,O?B.nod=.2+Math.sin(y*2.3+n)*.04:(B.nod=.08,B.look=Math.sin(y*.8+n*2)*.22),!E&&d.asideFor>0&&(B.pose="stretch",B.lean=-.14,B.nod=-.25)):E||(d.asideFor>.3?(B.pose="sip",B.nod=-.1):B.look=Math.sin(y*.6)*.3),E){const j=t.yaw+Math.atan2(Math.sin(p-t.yaw),Math.cos(p-t.yaw))*B.swivel,re=Math.atan2(S.ball.x-t.x,S.ball.z-t.z);B.look=kr(Math.atan2(Math.sin(re-j),Math.cos(re-j)),-1.1,1.1),B.nod=.06,C===1&&(B.lean=t.seated?.1:0),C>=2&&(B.lean=C===2?.2:.28,t.seated&&(B.pose="lap")),C===3&&(B.hop=Math.max(0,Math.sin(y*5+n*2))*.018)}d.cheer>0&&C>=2&&C<4&&(t.seated?C===2?B.pose="clap":(B.pose="fist",B.hop=Math.max(0,Math.sin(y*11))*.05):(B.pose="toast",B.hop=Math.max(0,Math.sin(y*11))*.04*(C-1)),B.lean=.04),C===4&&(B.pose=t.seated?"cheer":"toast",B.lean=-.04,B.nod=-.18,B.hop=Math.max(0,Math.sin(y*8+n*2.2))*(t.seated?.06:.11)),T&&(B.swivel=T,B.pose="shake",B.lean=.18,B.look=0,B.hop=Math.abs(Math.sin(y*11))*.05);const H=j=>1-Math.exp(-j*x);for(const j of["lean","nod","look"])v[j]+=(B[j]-v[j])*H(8);if(v.hop+=(B.hop-v.hop)*H(18),v.swivel+=(B.swivel-v.swivel)*H(T?9:3),v.together+=((B.pose==="toast"||B.pose==="shake"?0:1)-v.together)*H(9),c.face=t.yaw+Math.atan2(Math.sin(p-t.yaw),Math.cos(p-t.yaw))*v.swivel,r.rotation.y=c.face,t.seated||(r.position.y=v.hop),o.visible=T>.15,!l)return;const Z=u(v.lean,t.seated?v.hop:0),le=f(B.pose,y,Z);v.hands??(v.hands=le);const ie=H(C===4||T?12:8),ce={};for(const[j,re]of zs){const se=v.hands[j],J=le[j];se.at.lerp(J.at,ie);for(const Te of["point","palm","pole"])se[Te].lerp(J[Te],ie).normalize();se.curl+=(J.curl-se.curl)*ie;const ge=ce[j]={...se,at:se.at.clone()};if(O&&B.pose==="type"){const Te=Math.max(0,Math.sin(y*13+(re>0?0:Oy)+n));ge.at.y+=Te*.014,ge.curl+=Math.sin(y*17+re+n)*.14}}const De={};for(const[j,re]of zs){const se=Z.s.ankle;De[j]=t.seated?{at:ze(re*.13,se.y,.36),pole:ze(re*.15,1,.6)}:{at:ze(re*Math.abs(se.x),se.y,se.z),pole:ze(0,0,1)}}l.pose({hips:Z.hips,lean:v.lean+Math.sin(y*1.9+n*2)*.008,twist:v.look*.18,nod:v.nod,look:v.look*.82,hands:ce,feet:De}),a&&D(),h.color.copy(fd).lerp(dd,T*.7)},c.where=()=>ze(r.position.x,m.state==="home"?t.head:1.45,r.position.z),c.arrived=()=>m.state==="there",c.trip=()=>m.state,c.feet=()=>M.feet,c}const Gy=`
varying vec3 vMood;
vec3 mood(vec3 p){
  float away=length(max(vec2(abs(p.x)-2.9,abs(p.z)-6.9),0.));
  vec3 light=mix(vec3(.30,.31,.53),vec3(.93,.91,.90),1.-smoothstep(0.,4.6,away));
  // two warm lamps over the halves
  for(float s=-1.;s<2.;s+=2.){
    vec2 q=(p.xz-vec2(0.,s*3.5))*vec2(.36,.27);
    light+=vec3(.25,.20,.13)*exp(-dot(q,q)*1.6);
  }
  // sun through the glass wall, one shaft for each pair of panes
  float deep=p.z+11.4;
  float bay=abs(fract((p.x-deep*.34)/4.3)-.5);
  float shaft=(1.-smoothstep(.17,.27,bay))*(1.-smoothstep(3.,19.,deep));
  light+=vec3(.62,.29,.08)*shaft*(1.-smoothstep(.05,.9,p.y));
  // the ceiling end of the walls goes dark
  return light*(1.-.34*smoothstep(1.6,7.5,p.y));
}`;function ih(i){return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vMood;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vMood=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=Gy+`
`+e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb*=mood(vMood);`)},i.customProgramCacheKey=()=>"mood",i}const Wy=1251906,Mn=Math.PI,Xy=(i,e,t)=>new W(i,e,t),sh=new so(new Uint8Array([165,215,255]),3,1,hr);sh.needsUpdate=!0;const qy=(i,e=.14)=>new Ea({color:i,gradientMap:sh,emissive:i,emissiveIntensity:e}),Yy=new Ct({color:Wy,side:Jt}),jy=(i,e,t,n=.03)=>new gs(i,e,t);function Ky(i,e,t,n=.02){const s=Math.min(n,t/2.5,i/2,e/2),r=t/2,o=s*.3,a=[[0,-r],[e-s,-r],[e-o,-r+o],[e,-r+s],[i,r-s],[i-o,r-o],[i-s,r],[0,r]];return new wa(a.map(([c,l])=>new Ue(c,l)),8)}function md(){const i=new Map,e=[],t=(n,s,r,o,a,{ry:c=0,rx:l=0,rz:h=0,ink:u=.011}={})=>{const f=n.index?n.toNonIndexed():n;if(l&&f.rotateX(l),h&&f.rotateZ(h),c&&f.rotateY(c),f.translate(r,o,a),i.has(s)||i.set(s,[]),i.get(s).push(f),u&&n.type==="BoxGeometry"){const{width:d,height:p,depth:v}=n.parameters,m=new gs(d+u*2,p+u*2,v+u*2).toNonIndexed();m.rotateX(l).rotateZ(h).rotateY(c).translate(r,o,a),e.push(m)}};return{box:(n,s,r,o,a,c,l,h={})=>t(jy(n,s,r,h.r),o,a,c,l,h),drum:(n,s,r,o,a,c,l,h)=>t(Ky(n,s,r),o,a,c,l,h),ball:(n,s,r,o,a,c)=>t(new rr(n,10,7),s,r,o,a,c),pill:(n,s,r,o,a,c,l)=>t(new ql(n,s,3,10),r,o,a,c,l),ring:(n,s,r,o,a,c,l)=>t(new pr(n,s,5,12),r,o,a,c,l),leaf(n,s,r,o,a,c,l){const h=new rr(n,7,5);h.scale(.42,1,.16),h.computeVertexNormals(),t(h,s,r,o,a,{rz:c,ry:l,ink:.009})},into(n){const s=[];for(const[o,a]of i){const c=ta(a),l=new We(o),h=c.attributes.position.count,u=new Float32Array(3*h);for(let f=0;f<h;f++)l.toArray(u,3*f);c.setAttribute("color",new Dt(u,3)),s.push(c)}const r=qy(16777215,.025);r.vertexColors=!0,ih(r),n.add(new pt(ta(s),r)),n.add(new pt(ta(e),Yy))}}}function rh(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new vs(n);return s.colorSpace=Bt,s.anisotropy=8,s}const oh=i=>()=>(i=i*16807%2147483647)/2147483647;function $y(){const i=rh(512,512,(e,t,n)=>{const s=oh(11),r=["#d7ad82","#d1a477","#deb88d"];for(let o=0;o<8;o++)for(let a=-s()*300;a<n;){const c=220+s()*260;e.fillStyle=r[Math.floor(s()*r.length)],e.fillRect(o*64,a,64,c),e.fillStyle="rgba(19,26,66,.38)",e.fillRect(o*64,a,64,3),e.fillRect(o*64,a,2.5,c),e.fillStyle="rgba(255,240,215,.14)",e.fillRect(o*64+3,a+3,7,c-6),a+=c}});return i.wrapS=i.wrapT=us,i.repeat.set(9,9),i}function Zy(){return rh(2048,320,(i,e,t)=>{const n=i.createLinearGradient(0,0,0,t);for(const[o,a]of[[0,"#4a4f8c"],[.38,"#a86f9e"],[.66,"#f4906a"],[1,"#ffd28a"]])n.addColorStop(o,a);i.fillStyle=n,i.fillRect(0,0,e,t);const s=i.createRadialGradient(e*.57,t*.62,6,e*.57,t*.62,210);for(const[o,a]of[[0,"#fff6cf"],[.13,"#ffe08a"],[.16,"#ffbb6ecc"],[1,"#ff9a5a00"]])s.addColorStop(o,a);i.fillStyle=s,i.fillRect(0,0,e,t);const r=oh(5);i.fillStyle="#ffb99a";for(let o=0;o<9;o++){const a=r()*e,c=30+r()*70;for(const[l,h]of[[0,24],[28,32],[62,22]])i.beginPath(),i.arc(a+l,c,h,Mn,0),i.fill()}i.strokeStyle="#26234a",i.lineWidth=3;for(const[o,a]of[[["#76598a","#8a6590"],190],[["#3b3763","#453a68","#353c66"],115]])for(let c=-20;c<e;){const l=60+r()*90,h=50+r()*a;i.fillStyle=o[Math.floor(r()*o.length)],i.beginPath(),i.roundRect(c,t-h,l,h+10,8),i.fill(),i.stroke();for(let u=t-h+14;u<t-14;u+=22)for(let f=c+10;f<c+l-14;f+=18)i.fillStyle=r()<.3?"#ffd77a":"rgba(255,205,170,.16)",i.fillRect(f,u,8,11);c+=l+8+r()*30}})}const st={top:14862754,steel:8226713,dark:4015448,screen:10474464,coral:14250074,teal:5216916,leaf:6134626,leaf2:7910251,pot:13994596,cream:15853782,wall:14471096,sky:8365782,mustard:14263873,plum:9202336},ah=(i,e,t)=>{const n=Math.sin(t),s=Math.cos(t);return(r,o,a=0)=>[i+n*r+s*a,o,e+s*r-n*a]};function Ec(i,e,t,n){const s=ah(e,t,n),r={ry:n};i.box(1.16,.065,.62,st.top,...s(.62,.665),r);for(const o of[-.5,.5])i.box(.07,.65,.07,st.steel,...s(.4,.325,o),r),i.box(.07,.65,.07,st.steel,...s(.82,.325,o),r);i.box(.54,.34,.045,st.dark,...s(.8,.985),r),i.box(.47,.27,.02,st.screen,...s(.772,.99),{ry:n,ink:0}),i.drum(.025,.03,.12,st.steel,...s(.82,.765)),i.drum(.1,.11,.025,st.steel,...s(.82,.71)),i.box(.36,.028,.14,st.cream,...s(.47,.71),r),i.drum(.048,.042,.11,st.coral,...s(.52,.755,.37)),i.ring(.028,.01,st.coral,...s(.52,.755,.43),{ry:n,ink:.006}),i.box(.2,.05,.27,st.teal,...s(.62,.723,-.4),{ry:n+.3}),i.box(.18,.04,.25,st.mustard,...s(.62,.767,-.4),{ry:n-.1})}function Tc(i,e,t,n){const s=ah(e,t,n),r={ry:n};i.box(.48,.09,.46,st.dark,...s(0,.47),{ry:n,r:.045}),i.box(.44,.5,.09,st.dark,...s(-.25,.82),{ry:n,r:.045}),i.box(.08,.26,.04,st.steel,...s(-.25,.55),r),i.drum(.035,.035,.34,st.steel,...s(0,.26));for(let o=0;o<5;o++){const a=n+o/5*Mn*2;i.box(.05,.045,.28,st.dark,e+Math.sin(a)*.13,.085,t+Math.cos(a)*.13,{ry:a}),i.ball(.035,st.dark,e+Math.sin(a)*.27,.04,t+Math.cos(a)*.27)}}function Jy(i,e,t,n){const s=ah(e,t,n),r={ry:n};for(const o of[-.4,.4])i.box(.07,1.04,.07,st.steel,...s(0,.52,o),r),i.box(.09,.05,.46,st.dark,...s(0,.03,o),r);i.box(.98,.06,.46,st.top,...s(0,1.07),r),i.box(.38,.025,.26,st.steel,...s(-.02,1.115),r),i.box(.38,.25,.025,st.dark,...s(.13,1.25),{ry:n,rx:0}),i.box(.33,.2,.012,st.screen,...s(.115,1.255),{ry:n,ink:0})}function Go(i,e,t,n=1){i.drum(.25*n,.17*n,.42*n,st.pot,e,.21*n,t),i.drum(.275*n,.27*n,.07*n,st.pot,e,.43*n,t);const s=oh(Math.round(Math.abs(e*97+t*31))+3);for(let r=0;r<11;r++){const o=r/11*Mn*2+s(),a=.2+s()*.75,c=(.27+s()*.13)*n,l=Math.sin(a)*c;i.leaf(c,r%2?st.leaf:st.leaf2,e+Math.cos(o)*l,(.45+s()*.12)*n+Math.cos(a)*c,t+Math.sin(o)*l,-a,-o)}}function Qy(i){const s=a=>rh(960,1984,(c,l,h)=>{c.translate(l/2,h/2),c.scale(128,128);const u=(p,v,m,g)=>{c.fillStyle=g,c.beginPath(),c.roundRect(-p/2,-v/2,p,v,m),c.fill()};u(7.5,15.5,.18,"#162548"),u(7.4,15.4,.15,"#334775"),u(6.66,14.74,.06,"#122951"),u(6.56,14.64,.04,"#167f8c"),u(5.18,13.4,0,"#1c9a98"),c.fillStyle="#199292";for(const p of[-1,1])c.fillRect(-a,p*Et.service,2*a,-p*Et.service);c.strokeStyle="#fffbda",c.lineWidth=Et.line;const f=a-Et.line/2,d=Et.half-Et.line/2;c.strokeRect(-f,-d,f*2,d*2);for(const p of[-1,1]){if(c.beginPath(),c.moveTo(-f,p*Et.service),c.lineTo(f,p*Et.service),c.moveTo(0,p*Et.service),c.lineTo(0,p*d),c.stroke(),a>Et.wide){const v=Et.wide-Et.line/2;c.strokeRect(-v,-d,v*2,d*2)}c.save(),c.translate(p*3.51,0),c.rotate(p*Mn/2),c.fillStyle="#a1bedc",c.font="600 .18px Fredoka",c.textAlign="center",c.scale(.01,.01),c.font="600 18px Fredoka",c.fillText("4 T H   F L O O R      •      W E L L N E S S",0,6);for(const v of[-1,1])c.fillRect(v*245-53,-4,106,7);c.restore()}}),r=new pt(new Tn(7.5,15.5),ih(new Ct({map:s(Et.wide),transparent:!0,alphaTest:.5})));r.rotation.x=-Mn/2,r.material.transparent=!1,i.add(r);const o={};return a=>{o.false=o.false||r.material.map,r.material.map=o[!!a]=o[!!a]||s(a?3.05:Et.wide)}}function eM(i,e){for(const r of[-1,1]){const o=r*Et.post;e.drum(.042,.05,Et.top,2371935,o,Et.top/2,0),e.drum(.049,.049,.12,16760118,o,1.489,0),e.box(.25,.11,.44,2438247,o,.056,0),e.box(.23,.025,.42,16760118,o,.118,0)}const t=new Tn(Et.post*2,.76,36,1),n=t.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,n.getY(r)+Cf(n.getX(r))-.38);const s=new pt(t,new Si({transparent:!0,depthWrite:!1,side:Kt,uniforms:{racket:{value:Xy(0,0,0)}},vertexShader:`varying vec2 coord;
    void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coord;uniform vec3 racket;
    void main(){
      vec2 s=coord*vec2(144.,18.);
      vec2 grid=abs(fract(s-.5)-.5)/max(fwidth(s),vec2(.01));
      float a=1.-smoothstep(.0,.8,min(grid.x,grid.y));
      float tape=step(.945,coord.y);
      float open=smoothstep(.15,.55,length(gl_FragCoord.xy-racket.xy)/racket.z);
      gl_FragColor=vec4(mix(vec3(.045,.1,.24),vec3(1.,.98,.86),tape),
         mix(.06+.31*a,.97,tape)*mix(.13,1.,open));
    }`}));return s.renderOrder=3,i.add(s),(r,o,a)=>{const c=a.clone().project(r);s.material.uniforms.racket.value.set((c.x+1)*o.width/2,(c.y+1)*o.height/2,o.height*.5*r.projectionMatrix.elements[5]/r.position.distanceTo(a))}}function tM(i){i.background=new We(2435666),i.fog=new zl(2895704,19,44);const e=new pt(new Tn(44,40),ih(new Ct({map:$y()})));e.rotation.x=-Mn/2,e.position.y=-.018,i.add(e);const t=Qy(i),n=md(),s=eM(i,n),r=new pt(new Tn(26,7.5),new Ct({map:Zy(),fog:!1}));r.position.set(0,4.35,-11.5),i.add(r);for(let c=-6;c<=6;c++)n.box(.073,8,.12,4215148,c*2.15,4,-11.39);for(const c of[.64,3.8,7.6])n.box(26,.13,.14,4215148,0,c,-11.34);n.box(26,.67,.3,st.wall,0,.33,-11.27);for(const c of[-1,1]){n.box(.23,9,24,9940411,c*11,4.5,0),n.box(.25,.5,24,5663105,c*10.98,.25,0);for(const l of[-9,-3,3,9])n.box(.47,9,.61,6848922,10.75*c,4.5,l);for(const l of[-6.6,-4.7,-2.8,-.9,1,2.9,4.8,6.7])n.box(.05,.46,1.72,3492990,c*4.3,.27,l),n.box(.06,.046,1.47,9090262,c*4.3,.396,l,{ink:0});for(const l of[1,3,5,7])n.box(1.91,.54,.11,3360629,l*c,.31,-8.32),n.box(1.62,.057,.12,9746130,l*c,.425,-8.32,{ink:0});Go(n,c*4.55,-7.95,1.35),Go(n,c*7.9,-1.7,1.36),Go(n,c*6.8,3.1),Ec(n,5.08*c,-4.15,c*Mn/2+.24),Ec(n,6.4*c,-7.6,c*Mn/2-.16),Tc(n,6.4*c,-7.6,c*Mn/2-.16),Jy(n,8.35*c,-5.7,-c*.44),Tc(n,7.08*c,.47,Mn),Ec(n,7.08*c,.47,Mn);for(let l=0;l<6;l++){const h=-2-l*.72;n.box(.65,1.96,.68,l%3?st.sky:st.teal,9.98*c,.98,h);for(const u of[1.73,1.82])n.box(.03,.034,.35,st.dark,9.644*c,u,h,{ink:0});n.box(.04,.18,.054,st.cream,9.64*c,.94,h+.21)}n.box(2.5,.4,.86,st.coral,c*3.67,.32,-10.07),n.box(2.5,.62,.22,st.coral,c*3.67,.78,-10.41);for(const l of[-1,1])n.box(.21,.6,.87,st.coral,c*3.67+l*1.22,.42,-10.07);Go(n,c*1.97,-10.25);for(let l=0;l<3;l++)n.drum(.16,.16,1.14,[st.mustard,st.plum,st.teal][l],c*(5.2+.33*l),.16,1.8,{rx:Mn/2});n.ball(.48,st.sky,5.83*c,.47,2.99)}n.into(i);const o=[],a=[new URL(""+new URL("worker-a-fsnvh2AF.glb",import.meta.url).href,import.meta.url),new URL(""+new URL("worker-b-BBtwXgTw.glb",import.meta.url).href,import.meta.url)];for(let c=0;c<2;c++){const l=c*2-1,h=[[4.89*l,-3.38],[4.74*l,-1.93]],u={x:5.08*l,z:-4.15,yaw:l*Mn/2+.24,head:1.12,seated:!0,path:h,post:h.at(-1),url:a[c].href};o.push(Vy(i,new nh,u,c,{ramp:sh,mark:()=>new Un,chair:f=>{const d=md();Tc(d,0,0,0),d.into(f)}}))}return{clear:s,lines:t,update(c,l,h,u){for(const f of o)f.update(c,performance.now()/1e3,{ball:h,top:u?l:0,rally:l,points:0,live:u,gather:u&&l>=$.gather})}}}function gd(i,e){let t=0,n=0;const s=Math.max(...e.hits.map(r=>r.flight.peak));return(r,o,a=0,c=0,l)=>{const h=l?Math.max(-2.6,Math.min(2.6,l.x)):0;if(t+=(-o.root.x*$.follow+h*.1-t)*(1-Math.exp(-r*$.damping)),i.aspect<.8){const N=(e.wide||2.59)+.16,A=Math.max(.5,N/Math.hypot(6.2,13.8-4)/i.aspect)*(e.buttons?1.12:1),I=Math.atan2(6.2,13.8-6.7)-Math.atan((e.buttons?.3:.62)*A);n+=(o.root.x*.35+h*.13-n)*(1-Math.exp(-r*$.damping)),i.fov=2*Math.atan(A)/It*(1-c),i.position.set(n,6.2+a,13.8),i.rotation.set(-I,0,0),i.updateProjectionMatrix(),i.updateMatrixWorld();return}const u=$.cameraY,f=$.cameraZ+Math.max(0,1-i.aspect)*3,d=i.aspect>1&&globalThis.innerHeight<500,p=d?Math.min(s,3.6):s,v=Math.atan2(Math.max(0,p+.35-u),f-4)/It,m=Math.atan2(u,f-7.1)/It,g=Math.atan2(3.21,(f-6.7)*i.aspect)/It,w=Math.min($.pitch,(m-v)*.5);i.fov=Math.max(d?0:$.fov,2*Math.max(m-w+1.4,w+v+1.4,g))*(1-c),i.position.set(t,u+a,f),i.rotation.set(-w*It,0,0),i.updateProjectionMatrix(),i.updateMatrixWorld()}}const vd=(i,e)=>`<kbd class="mouse" title="${e}"><svg viewBox="0 0 24 34" aria-label="${e}">
  <path class="lit" d="${i==="l"?"M12 2C6 2 2 6 2 12v2h10z":"M12 2c6 0 10 4 10 10v2H12z"}"/>
  <rect x="2" y="2" width="20" height="30" rx="10"/><path d="M2 14h20M12 2v12"/></svg></kbd>`,nM=`
<div class="hud-shots">
  <div class="pad" data-k="lob"><span>Lob</span><kbd>W</kbd></div>
  <div class="pad" data-k="drop"><span>Drop</span><kbd>A</kbd></div>
  <div class="pad" data-k="smash"><span>Smash</span><kbd>S</kbd></div>
</div>
<div class="hud-sides">
  <div class="pad" data-k="back"><span>Back</span>${vd("l","Left click or J")}</div>
  <div class="pad" data-k="fore"><span>Fore</span>${vd("r","Right click or L")}</div>
</div>
<div class="hud-aim"><i data-a="-1">◀</i><em>Aim</em><i data-a="1">▶</i></div>
<div class="hud-ring"></div>
<div class="hud-tag"></div>
<div class="hud-grade"></div>
<div class="hud-hint"></div>
<div class="hud-guide"></div>
<div class="hud-fake">Pull back to fake!</div>
<div class="hud-goal"></div>
<div class="hud-high">▲</div>
<div class="hud-target"><b></b></div>
<div class="hud-stick"><b data-k="lob">High</b><b data-k="drop">Soft</b><b data-k="smash">Smash</b><i></i></div>
<div class="hud-dot" hidden></div>`;function iM(i,e){const t=document.createElement("div");t.id="hud",t.hidden=!0,t.innerHTML=nM,document.body.append(t);const n=D=>t.querySelector(D),s=Object.fromEntries([...t.querySelectorAll(".pad")].map(D=>[D.dataset.k,D])),r=n(".hud-ring"),o=n(".hud-tag"),a=n(".hud-grade"),c=n(".hud-hint"),l=t.querySelectorAll(".hud-aim i"),h=D=>{const x=je().copy(D).project(i);return{x:e.clientWidth*(x.x+1)/2,y:e.clientHeight*(1-x.y)/2}},u=(D,x)=>{D.style.left=x.x+"px",D.style.top=x.y+"px"};let f={text:"",until:0,bad:!1,perfect:!1,side:"fore"};const d=n(".hud-guide"),p=n(".hud-fake"),v=n(".hud-dot"),m=n(".hud-high"),g=n(".hud-goal"),w=n(".hud-target"),b=n(".hud-stick"),M=b.querySelector("i"),N={swipe:'<b data-k="lob">↑ High</b><b data-k="smash">↓ Smash</b><b data-k="drop">• Soft</b><b>↔ Aim</b>',tap:"<b>Tap as the ring closes</b>"};let A=null;const I=D=>{D.hidden=!1,D.style.animation="none",D.offsetWidth,D.style.animation=""};return{set on(D){t.hidden=!D},finger(D){u(v,D),I(v)},grade(D,x,{bad:y=!1,perfect:S=!1}={}){f={text:D,side:x||f.side,bad:y,perfect:S,until:performance.now()+850}},update(D,x){var De;if(t.hidden)return;const y=x.scheme!=="buttons";t.classList.toggle("gest",y),A!==x.scheme&&(A=x.scheme,d.innerHTML=N[x.scheme]||"");const S=x.stick?x.stick.shot:x.armed;for(const j of d.children)j.classList.toggle("on",!!S&&j.dataset.k===S);if(b.hidden=!x.stick,x.stick){const{from:j,to:re,shot:se}=x.stick,J={x:ke(j.x,70,innerWidth-70),y:ke(j.y,96,innerHeight-96)};u(b,J),M.style.translate=ke(re.x-j.x,-90,90)+"px "+ke(re.y-j.y,-64,64)+"px";for(const ge of b.querySelectorAll("b"))ge.classList.toggle("on",ge.dataset.k===se)}const _=D.p&&h(D.p);if(m.hidden=!_||_.y>0,m.hidden||(m.style.left=ke(_.x,20,e.clientWidth-20)+"px"),g.hidden=!x.goal,x.goal){const{x:j,z:re}=x.goal,se=h(je(j,.02,re)),J=h(je(j+.75,.02,re));u(g,se),g.style.setProperty("--w",Math.max(52,Math.abs(J.x-se.x)*2).toFixed(0)+"px")}for(const j in s)s[j].classList.toggle("teach",!!((De=x.teach)!=null&&De.includes(j)));if(w.hidden=!x.target,x.target){const{x:j,z:re,name:se,style:J}=x.target,ge=h(je(j,.02,re)),Te=h(je(j+.5,.02,re));u(w,ge),w.style.setProperty("--w",Math.max(34,Math.abs(Te.x-ge.x)*2).toFixed(0)+"px"),w.dataset.k=J,w.firstChild.textContent=se}const T=x.pending,C=T&&T.k===0&&!T.serve,E=C?T.t-x.now:0,O=C?T.sfx==="-bh"?"back":"fore":null,B=C&&T.zone==="over";for(const[j,re]of Object.entries(s))re.classList.toggle("armed",j===x.armed),re.classList.toggle("held",j===x.held),re.classList.toggle("ready",j==="smash"&&B&&x.armed!=="smash");const H=x.stick?x.stick.shot==="smash":x.armed==="smash",Z=B&&H&&!x.faked&&E<pa.early&&E>pa.late;s.drop.classList.toggle("fake",Z),s.drop.querySelector("span").textContent=Z?"Fake!":"Drop",p.hidden=!(Z&&x.scheme==="swipe");const le=Math.abs(x.aim)<.2?0:Math.sign(x.aim);for(const j of l)j.classList.toggle("on",+j.dataset.a===le);n(".hud-aim em").textContent=le<0?"Left":le>0?"Right":"Middle";const ie=C&&E<.8&&E>0&&!T.impossible;if(r.hidden=!ie,ie&&(u(r,h(D.p)),r.style.setProperty("--size",(34+76*ke(E/.8)).toFixed(1)+"px"),r.classList.toggle("now",E<.09),r.classList.toggle("fake",Z)),o.hidden=!C||E<=0||y&&T.zone!=="over"&&!T.impossible,!o.hidden){const j=h(je(T.p.x,.02,T.p.z));j.y=Math.min(j.y,e.clientHeight-78),x.you&&Math.abs(j.x-x.you.x)<80&&Math.abs(j.y-x.you.y)<30&&(j.y=x.you.y-74),u(o,j),o.textContent=T.impossible?"Too far":T.zone==="over"?"Overhead":O==="back"?"Back":"Fore"}for(const j of["back","fore"])s[j].classList.toggle("call",C&&T.zone!=="over"&&O===j&&!T.press&&E>0);const ce=f.until-performance.now();if(a.hidden=ce<=0,ce>0){const j=(y?d:s[f.side]).getBoundingClientRect();u(a,{x:j.left+j.width/2,y:j.top-(y?12:18)}),a.textContent=f.text,a.classList.toggle("perfect",f.perfect),a.classList.toggle("bad",f.bad),a.style.opacity=ke(ce/200)}c.hidden=!x.waiting,x.waiting&&(c.textContent=x.scheme==="swipe"?"Your serve: tap, or drag up for high":x.scheme==="tap"?"Your serve: tap anywhere":x.armed==="lob"?"High serve: press Back or Fore":"Your serve: Back or Fore (Lob first for high)")}}}const ga={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},_d="ob-tips",Hf="ob-played",Tl=()=>+ga.get(Hf)||0,sM=()=>ga.set(Hf,Tl()+1),xd=(i,e)=>`<div class="team ${i}">
  <div class="row"><span class="name"></span><span class="serve" aria-hidden="true"></span><b>0</b></div>
  <div class="pips" aria-hidden="true">${"<i></i>".repeat(e)}</div>
  <div class="form"><span class="legs"><em>Legs</em><s><i></i></s></span><span class="heat"></span></div></div>`;function rM(i,e,t,{touch:n=!1,target:s=11}={}){const r=Math.min(15,s),o=document.createElement("div");o.id="court-hud",o.hidden=!0,o.innerHTML=`<div id="me" hidden><b>You</b></div>
  <div id="me-head" aria-hidden="true" hidden><i></i></div>
  <div id="scoreboard">${xd("us",r)}<div id="rally"><b>0</b><span>rally</span></div>${xd("them",r)}</div>
  <div id="msg" role="status"><h2></h2><p></p></div>
  <div id="keys"></div>`,document.body.append(o);const a=x=>o.querySelector(x),c=a("#me"),l=a("#me-head"),h=a("#msg"),u=a("#rally"),f=a("#keys"),d=[".us",".them"].map(x=>a(x)),p=new pt(new fr(.34,.43,48),new Ct({color:7130367,transparent:!0,opacity:.9,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.renderOrder=2,p.visible=!1,i.add(p);const v=new W,m=(x,y,S)=>(v.set(x,y,S).project(e),{x:t.clientWidth*(v.x+1)/2,y:t.clientHeight*(1-v.y)/2});let g=0,w=0,b=0,M=!1;const N=[null,null],A=()=>{f.innerHTML=M?"Start · pause<br>LB back · RB fore<br>Y lob · X drop · A smash":"P · pause and menu<br>H · shuttle guides<br>M · sound",f.hidden=n||Tl()>=3};A();const I=(x,y="",S="",_=2.2)=>{b=performance.now(),h.querySelector("h2").textContent=x,h.querySelector("p").textContent=y,h.className="on "+S,clearTimeout(w),w=setTimeout(()=>h.classList.remove("on"),_*1e3)},D=["","Warm","Hot","On fire"];return{say:I,condition(x){d.forEach((y,S)=>{const _=y.querySelector(".form"),T=x&&x[S],C=T?Math.round(T.legs*40)+" "+T.level+" "+T.risk:"";if(_.dataset.key===C||(_.dataset.key=C,_.hidden=!T,!T))return;const E=_.querySelector(".legs");E.querySelector("i").style.width=(T.legs*100).toFixed(0)+"%",E.classList.toggle("low",T.legs<.6),E.classList.toggle("spent",T.legs<.35);const O=_.querySelector(".heat");O.textContent=D[T.level],O.dataset.level=T.level,O.classList.toggle("risk",T.risk)})},shout(x,y,S){const _=m(S.x,S.y+.35,S.z),T=document.createElement("div");T.className="shout "+y,T.textContent=x,T.style.left=ke(_.x,70,t.clientWidth-70)+"px",T.style.top=Math.max(96,_.y)+"px",o.append(T),T.addEventListener("animationend",()=>T.remove()),setTimeout(()=>T.remove(),1800)},tip(x,y,S,_="",T=2.6){const C=(ga.get(_d)||"").split(",");C.includes(x)||performance.now()-b<3e3||(ga.set(_d,[...C.filter(Boolean),x].join(",")),I(y,S,_,T+(Tl()<3?.8:0)))},pad(x){M=x,A()},set on(x){o.hidden=!x,x||(p.visible=!1)},match({names:x}){d.forEach((y,S)=>y.querySelector(".name").textContent=x[S]),N.fill(null),g=-1,h.className="",A()},score(x,y){d.forEach((S,_)=>{if(S.classList.toggle("serving",y===_),N[_]===x[_])return;const T=S.querySelector("b");T.textContent=x[_],N[_]!==null&&(T.classList.remove("flip"),T.offsetWidth,T.classList.add("flip")),N[_]=x[_],S.querySelectorAll(".pips i").forEach((C,E)=>C.classList.toggle("on",E<x[_]))})},rally(x){if(x===g)return;g=x;const y=u.querySelector("b");y.textContent=x,y.style.color=x>11?"var(--bad-ink)":x>5?"var(--warn-ink)":"",u.classList.remove("bump"),u.offsetWidth,u.classList.add("bump")},you(x){if(c.hidden=p.visible=!x,c.hidden=!x,p.visible=!!x,l.hidden=!x||!x.between,!x)return;p.position.set(x.x,.012,x.z),p.material.color.set(x.footing==="off"?16734789:x.footing==="stretched"?16756782:7130367),p.material.opacity=x.mine?.95:.45;const y=t.clientWidth,S=t.clientHeight,_=m(x.x,0,x.z),T=Math.max(_.y,...x.feet.map(O=>m(O.x,0,O.z).y)),C=ke(_.x,44,y-44),E=Math.min(T+12,S-(n?64:92));if(c.style.transform=`translate(${C}px, ${E}px) translateX(-50%)`,c.classList.toggle("waiting",!x.mine),x.between&&x.head){const O=m(x.head.x,x.head.y+.32,x.head.z);l.style.transform=`translate(${O.x}px, ${O.y}px)`}return{x:C,y:E}}}}const Kn={vikram:{name:"Vikram",word:"Steady",line:"IT desk. Has never missed a lunch break."},meena:{name:"Meena",word:"Quick",line:"Finance. Closes the books and the rally."},callum:{name:"Callum",word:"Strong",line:"Sales. Hits everything like a quarter end."},keiko:{name:"Keiko",word:"Tricky",line:"Design. Looks left, goes right."}},fi=Object.keys(Kn),oM={vikram:new URL(""+new URL("vikram-DxwhJU8w.glb",import.meta.url).href,import.meta.url),meena:new URL(""+new URL("meena-BWVdFtUi.glb",import.meta.url).href,import.meta.url),callum:new URL(""+new URL("callum-CuQIEV84.glb",import.meta.url).href,import.meta.url),keiko:new URL(""+new URL("keiko-DgRWY1jm.glb",import.meta.url).href,import.meta.url)},Wo={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},yd="ob-settings";function aM(i){const e=matchMedia("(prefers-reduced-motion: reduce)").matches,t={controls:Wo.get("ob-controls")||(i?"swipe":"buttons"),level:"tough",speed:1,sound:!0,fx:!e,aids:!0,buzz:!0,text:"normal",motion:e?"calm":"full",mode:"singles",you:"vikram",partner:"keiko",opponent:"callum"};let n={};try{n=JSON.parse(Wo.get(yd))||{}}catch{}const s={...t,...n};for(const r of["you","partner","opponent"])Kn[s[r]]||(s[r]=t[r]);return s.save=()=>{Wo.set(yd,JSON.stringify(s)),Wo.set("ob-controls",s.controls)},s}async function cM(i){const e=new ff({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(200,200);const t=new so(new Uint8Array([165,215,255]),3,1,hr);t.needsUpdate=!0;for(const n of fi)try{const s=new pf;s.add(new _l(15134200,5654330,1));const r=new Jl(16773856,1.8);r.position.set(-1.5,3,2.5),s.add(r);const o=(await new nh().loadAsync(oM[n].href)).scene;let a=null;o.traverse(h=>{if(h.isBone&&h.name==="head"&&(a=h),h.isMesh){const u=h.material.map;u&&(h.material=new Ea({map:u,gradientMap:t,emissive:16777215,emissiveMap:u,emissiveIntensity:.18})),h.frustumCulled=!1}}),s.add(o),o.updateMatrixWorld(!0);const c=a.getWorldPosition(new W),l=new rn(22,1,.1,10);l.position.set(c.x+.25,c.y+.08,c.z+1.5),l.lookAt(c.x,c.y+.02,c.z),e.render(s,l),i(n,e.domElement.toDataURL())}catch(s){console.warn("No portrait for "+n,s)}e.dispose(),e.forceContextLoss()}const Md='<img class="racket" src="./ui/racket.webp" alt="">',bd='<img class="shuttle" src="./ui/shuttle.webp" alt="">',Sd=i=>`<svg viewBox="0 0 52 36" aria-hidden="true"><rect x="9" y="6" width="34" height="24" rx="3" fill="#1f7f79"/><path d="M26 4 V32" stroke="#fff6e3"/>${i}</svg>`,Hs=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="4.5" fill="${t}"/>`,lM=[["controls","Controls",[["swipe","Swipe"],["tap","One tap"],["buttons","Buttons"]]],["speed","Game speed",[[.85,"Relaxed"],[1,"Normal"]]],["sound","Sound",[[!0,"On"],[!1,"Off"]]],["fx","Crowd and impacts",[[!0,"On"],[!1,"Off"]]],["aids","Shuttle guides",[[!0,"On"],[!1,"Off"]]],["buzz","Vibration",[[!0,"On"],[!1,"Off"]],"touch"],["text","Text size",[["normal","Normal"],["large","Large"]]],["motion","Motion",[["full","Full"],["calm","Reduced"]]]],hM={swipe:"<b>Swipe:</b> one thumb, anywhere. Hold and drag: up is high, down smashes, level is soft. Left or right aims. Let go as the ring closes.",tap:"<b>One tap:</b> the shot is chosen for you. Tap as the ring closes; tap left, middle or right to aim.",buttons:"<b>Buttons:</b> Back or Fore to swing, held and let go as the ring closes. Lob, Drop and Smash load the next shot."},uM=i=>`
<h3>The game</h3><div class="grid">
<div class="card"><b>First to 11</b>Win by two. Every rally scores, and the winner of it serves next.</div>
<div class="card" style="--c:var(--ok)"><b>In or out</b>The shuttle must clear the net and land inside the lines. Let a long one drop.</div>
<div class="card" style="--c:var(--gold)"><b>Your feet</b>They move on their own. You choose the shot, the side and the moment.</div></div>
<h3>Form</h3><div class="grid">
<div class="card"><b>Heat</b>Well timed shots warm you up: harder and straighter. A mistake puts it on the line.</div>
<div class="card" style="--c:var(--ok)"><b>Balance</b>Hard shots stack up. Off balance yours go short, with no smash, until an easy one.</div>
<div class="card" style="--c:var(--gold)"><b>Legs</b>Long rallies and jump smashes tire you. You recover between points, but tire faster late in a match.</div></div>
<h3>Your shots</h3><div class="grid">
<div class="card"><b>Lob</b>High and deep. Buys time and pushes them back.</div>
<div class="card" style="--c:var(--ok)"><b>Drop</b>Soft, just over the net. Best when they are deep.</div>
<div class="card" style="--c:var(--bad)"><b>Smash</b>Only from a high shuttle. Wait for a proper one and you jump.</div>
<div class="card" style="--c:var(--gold)"><b>Fake</b>Load a smash, then switch to Drop just before you hit. They brace, you tap it short.</div></div>
<h3>Controls</h3><div class="grid">${i?`
<div class="card"><b>Swipe</b>Hold and drag anywhere: up high, down smash, level soft, sideways to aim. Lift as the ring closes.</div>
<div class="card"><b>One tap</b>Tap as the ring closes. The shot is chosen for you.</div>
<div class="card"><b>Buttons</b>Hold Back or Fore, slide to aim, let go on the ring.</div>`:`
<div class="card"><b>Mouse</b>Left click backhand, right click forehand. Hold, let go as the ring closes. Point to aim.</div>
<div class="card"><b>Keys</b>W lob, A drop, S smash. J and L swing, arrows aim. P pause, H guides, M sound.</div>
<div class="card"><b>Controller</b>LB back, RB fore, Y lob, X drop, A smash, Start pause.</div>`}</div>`;function dM(i,{touch:e=!1,win:t=11,actions:n,games:s=null}){const r=document.getElementById("panel"),o=document.getElementById("hop"),a={},c=S=>`<img data-face="${S}" ${a[S]?`src="${a[S]}"`:""} alt="">`;o.innerHTML=`<i>${bd}</i>`,r.innerHTML=`
<section class="screen" data-screen="home" hidden>
  <div class="logo"><div class="tape">Lunch break, 4th floor</div>
    <h1 class="word">${bd}<span><small>Office</small>Badminton!</span></h1>
    <p>Your feet move on their own. You pick the shot, the side and the moment.</p></div>
  ${s?`<a class="back-games button-tag" href="${s}">‹ Office Games</a>`:""}
  <div class="things">
    <button type="button" class="thing paddle primary" data-do="select">${Md}<span class="label">Play</span></button>
    <div class="pile">
      <button type="button" class="thing note" data-do="learn"><span class="label">Learn to play</span><small>2 minutes, by doing</small></button>
      <button type="button" class="thing wboard" data-do="watch"><svg viewBox="0 0 54 36" aria-hidden="true"><path d="M4 18Q27-4 50 18Q27 40 4 18Z"/><circle cx="27" cy="18" r="7"/></svg>Watch</button>
      <button type="button" class="thing wboard" data-do="help"><svg viewBox="0 0 54 36" aria-hidden="true"><path d="M13 9 H41 L50 29 H4 Z M10 19 H44 M27 9 V29"/></svg>Rules</button>
      <button type="button" class="thing clip" data-do="settings"><svg viewBox="0 0 44 38" aria-hidden="true"><path d="M5 8 H39 M5 19 H39 M5 30 H39" fill="none"/><circle cx="29" cy="8" r="5"/><circle cx="14" cy="19" r="5"/><circle cx="25" cy="30" r="5"/></svg>Settings</button>
    </div>
  </div>
  <div class="nameplate"><span></span></div>
  <div class="by"><img src="./ui/studio-mark.png" width="219" height="220" alt="">Ultimate<br>Pudding</div>
</section>

<section class="screen" data-screen="select" hidden>
  <div id="s-roster" role="group" aria-label="Your player"></div>
  <div class="desk">
    <h2 class="tape">Who plays?</h2>
    <div class="toggle" id="s-mode" role="group" aria-label="Match type">
      <button type="button" data-mode="singles">${Sd(Hs(6,18,"#6cccff")+Hs(46,18,"#ff6d4a"))}Singles</button>
      <button type="button" data-mode="doubles">${Sd(Hs(6,11,"#6cccff")+Hs(6,25,"#6cccff")+Hs(46,11,"#ff6d4a")+Hs(46,25,"#ff6d4a"))}Doubles</button></div>
    <div id="s-card" aria-live="polite"><div id="s-name"></div><em id="s-word"></em><p id="s-line"></p></div>
    <div class="snaps"><h3 id="s-role"></h3><div id="s-others" role="group" aria-labelledby="s-role"></div><p id="s-versus"></p></div>
    <div class="serve-up"><div class="side">
      <h3 id="s-hard">How tough?</h3>
      <div id="s-rivals" role="group" aria-labelledby="s-hard"><button type="button" data-level="friendly">Friendly</button><button type="button" data-level="tough">Tough</button><button type="button" data-level="ruthless">Ruthless</button></div>
      <button type="button" class="tag" data-do="home">Back</button></div>
      <button type="button" class="thing paddle primary" data-do="start" aria-label="Start match">${Md}<span class="label">Start</span></button></div>
  </div>
</section>

<section class="screen" data-screen="pause" hidden>
  <div class="hanger"><div class="sign"><h2>Paused</h2><p>Gone for coffee</p>
    <div class="stack">
      <button type="button" class="primary plain" data-do="resume">Resume</button>
      <button type="button" class="plain" data-do="settings">Settings</button>
      <button type="button" class="plain" data-do="help">Rules</button>
      <button type="button" class="plain" data-do="quit">Main menu</button></div></div></div>
</section>

<section class="screen" data-screen="result" hidden>
  <div class="gazette">
    <div class="masthead">The Lunch Break Times</div>
    <div class="dateline"><span>4th floor edition</span><span>Free with coffee</span></div>
    <h2 id="r-title"></h2>
    <div class="shot"><img id="r-face" alt=""><div><b id="r-score"></b><span id="r-line"></span></div></div>
    <div class="stack">
      <button type="button" class="primary" data-do="start">Play again</button>
      <button type="button" class="plain" data-do="select">Change players</button>
      <button type="button" class="plain" data-do="quit">Main menu</button></div>
  </div>
</section>

<section class="screen" data-screen="learned" hidden>
  <div class="diploma">
    <div class="kicker">Certificate of lunch break readiness</div>
    <h2 id="l-title">You’re ready</h2><b id="l-name"></b>
    <p id="l-line">Read the ring. Pick your shot. Smash the high ones.</p>
    <div class="stack" style="margin-top:18px">
      <button type="button" class="primary" data-do="select">Play a match</button>
      <button type="button" class="plain" data-do="learn">Practise again</button>
      <button type="button" class="plain" data-do="quit">Main menu</button></div>
  </div>
</section>

<section class="screen" data-screen="settings" hidden>
  <div class="sheet"><div class="clipboard"><div class="page">
    <button type="button" class="primary back" data-do="back">Done</button>
    <h2 class="head">Settings</h2>
    <div id="settings">${lM.map(([S,_,T,C])=>C==="touch"&&!e?"":`
      <div class="option"><span>${_}</span><div role="group" aria-label="${_}">${T.map(([E,O])=>`<button type="button" data-set="${S}" data-value='${JSON.stringify(E)}'>${O}</button>`).join("")}</div></div>`).join("")}
      <p id="s-how"></p></div>
  </div></div></div>
</section>

<section class="screen" data-screen="help" hidden>
  <div class="sheet"><div class="whiteboard">
    <button type="button" class="primary back" data-do="back">Done</button>
    <h2 class="head">Rules</h2>${uM(e)}
  </div></div>
</section>`;const l=S=>r.querySelector(S);let h=null,u="home",f=0;function d(){var E,O,B,H;const S=i.mode==="doubles";l(".nameplate span").textContent=Kn[i.you].name;for(const Z of r.querySelectorAll("#s-roster .tile"))Z.setAttribute("aria-pressed",Z.dataset.id===i.you);for(const Z of r.querySelectorAll("#s-mode button"))Z.setAttribute("aria-pressed",Z.dataset.mode===i.mode);for(const Z of r.querySelectorAll("#s-rivals button"))Z.setAttribute("aria-pressed",Z.dataset.level===i.level);for(const Z of r.querySelectorAll("[data-set]"))Z.setAttribute("aria-pressed",JSON.parse(Z.dataset.value)===i[Z.dataset.set]);l("#s-how").innerHTML=hM[i.controls];const _=Kn[i.you];l("#s-name").textContent=_.name,l("#s-word").textContent=_.word,l("#s-line").textContent=_.line,l("#s-role").textContent=S?"Your partner":"Your opponent";const T=S?"partner":"opponent",C=(B=(O=(E=document.activeElement)==null?void 0:E.closest)==null?void 0:O.call(E,"#s-others button"))==null?void 0:B.dataset.id;l("#s-others").innerHTML=fi.filter(Z=>Z!==i.you).map(Z=>`<button type="button" class="them" data-slot="${T}" data-id="${Z}" aria-pressed="${i[T]===Z}">${c(Z)}<span><b>${Kn[Z].name}</b><span>${Kn[Z].word}</span></span></button>`).join(""),C&&((H=l(`#s-others [data-id="${C}"]`))==null||H.focus({preventScroll:!0})),l("#s-versus").textContent=S?"Against you: "+fi.filter(Z=>Z!==i.you&&Z!==i.partner).map(Z=>Kn[Z].name).join(" and "):""}l("#s-roster").innerHTML=fi.map(S=>`<button type="button" class="tile" data-slot="you" data-id="${S}">
    <span class="pass">Staff pass</span>${c(S)}<b>${Kn[S].name}</b><em>${Kn[S].word}</em><i class="bars" aria-hidden="true"></i></button>`).join("");function p(){const S=()=>fi.filter(_=>_!==i.you);for(const _ of["partner","opponent"])i[_]===i.you&&(i[_]=S()[0])}let v=null;function m(S){if(!S||S.closest(".sheet")||!S.getClientRects().length){o.classList.remove("on"),v=null;return}const _=S.getBoundingClientRect(),T=S.classList.contains("paddle"),C=T&&!!S.closest(".serve-up"),E=S.matches(".thing,.tile,.them"),O=C?_.left+_.width*.94:E?_.left+_.width/2:_.left+3,B=C?_.top+_.height*.26:E?_.top+(T?_.height*.07:4):_.top+_.height/2+15,H=o.classList.contains("on")&&v!==S?o.dataset.at.split(",").map(Number):null;o.getAnimations().forEach(Z=>Z.cancel()),o.dataset.at=[O,B],o.style.transform=`translate(${O}px, ${B}px)`,o.classList.add("on"),H&&i.motion!=="calm"&&o.animate([{transform:`translate(${H[0]}px, ${H[1]}px)`,easing:"ease-out"},{transform:`translate(${(H[0]+O)/2}px, ${Math.max(34,Math.min(H[1],B)-70)}px)`,easing:"ease-in"},{transform:`translate(${O}px, ${B}px)`}],{duration:340}),v=S}let g=0;const w=()=>{clearTimeout(g),o.classList.remove("on"),g=setTimeout(()=>{h&&m(r.querySelector(`[data-screen="${h}"] .primary`))},520)},b=S=>{const _=S.target.closest("button");_&&_!==v&&performance.now()-f>520&&m(_)};r.addEventListener("pointerover",b),r.addEventListener("focusin",b),addEventListener("resize",()=>{v&&h&&m(v)});function M(S){var _,T;if(S!==h){(S==="settings"||S==="help")&&h!=="settings"&&h!=="help"&&(u=h||"home"),h=S,f=performance.now(),r.hidden=!1,r.scrollTop=0;for(const C of r.querySelectorAll(".screen"))C.hidden=C.dataset.screen!==S;document.body.classList.add("in-menu"),document.body.classList.toggle("paused-menu",S==="pause"||(S==="settings"||S==="help")&&u==="pause"),p(),d(),w(),(_=l(`[data-screen="${S}"] .primary`))==null||_.focus({preventScroll:!0}),(T=n.shown)==null||T.call(n,S)}}function N(){var S,_;h=null,r.hidden=!0,clearTimeout(g),o.classList.remove("on"),document.body.classList.remove("in-menu","paused-menu"),(_=(S=document.activeElement)==null?void 0:S.blur)==null||_.call(S)}const A=()=>{if(h==="settings"||h==="help"){u==="closed"?N():M(u);return}if(h==="select"){M("home");return}h==="pause"&&n.resume()};r.addEventListener("click",S=>{var le;const _=S.target.closest("button");if(!_)return;n.blip();const{do:T,mode:C,level:E,set:O,value:B,slot:H,id:Z}=_.dataset;if(O){i[O]=JSON.parse(B),i.save(),d(),n.changed(O);return}if(C){i.mode=C,i.save(),d();return}if(E){i.level=E,i.save(),d();return}if(H){i[H]=Z,p(),i.save(),d();return}if(T==="back"){A();return}if(T==="home"||T==="select"||T==="settings"||T==="help"){M(T);return}T==="start"?n.play():(le=n[T])==null||le.call(n)}),addEventListener("keydown",S=>{if(h){if(S.code==="Escape"||S.code==="KeyP"&&h==="pause"){S.preventDefault(),S.stopImmediatePropagation(),A();return}h==="select"&&(S.code==="ArrowLeft"||S.code==="ArrowRight")&&(S.preventDefault(),i.you=fi[(fi.indexOf(i.you)+(S.code==="ArrowRight"?1:fi.length-1))%fi.length],p(),i.save(),d(),l(`#s-roster [data-id="${i.you}"]`).focus())}},!0);const I=[];let D=0;function x(S,_){const T=[...r.querySelectorAll("button,a[href]")].filter(le=>le.getClientRects().length);if(!T.length)return;const C=document.activeElement;if(!T.includes(C)){(T.find(le=>le.matches(".primary"))||T[0]).focus();return}const E=C.getBoundingClientRect(),O=E.left+E.width/2,B=E.top+E.height/2;let H=null,Z=1/0;for(const le of T){if(le===C)continue;const ie=le.getBoundingClientRect(),ce=ie.left+ie.width/2-O,De=ie.top+ie.height/2-B,j=ce*S+De*_,re=Math.abs(ce*_-De*S);j<=2||j+re*2.2<Z&&(Z=j+re*2.2,H=le)}H==null||H.focus(),H==null||H.scrollIntoView({block:"nearest"})}function y(){var H,Z,le;const S=(H=navigator.getGamepads)==null?void 0:H.call(navigator).find(Boolean);if(!S)return;const _=S.axes[0]||0,T=S.axes[1]||0,C=ie=>{var ce;return!!((ce=S.buttons[ie])!=null&&ce.pressed)},E=[C(0),C(1),C(9),C(12)||T<-.55,C(13)||T>.55,C(14)||_<-.55,C(15)||_>.55],O=ie=>E[ie]&&!I[ie],B=h;if(B){const ie=performance.now(),ce=[[3,0,-1],[4,0,1],[5,-1,0],[6,1,0]];for(const[De,j,re]of ce)(O(De)||E[De]&&ie>D)&&(x(j,re),D=ie+(O(De)?380:160));O(0)?(le=(Z=document.activeElement)==null?void 0:Z.click)==null||le.call(Z):O(1)?A():O(2)&&(B==="pause"||B==="settings"||B==="help")&&n.resume()}E.forEach((ie,ce)=>{I[ce]=ie})}return cM((S,_)=>{a[S]=_;for(const T of r.querySelectorAll(`img[data-face="${S}"]`))T.src=_;l("#r-face").dataset.id===S&&(l("#r-face").src=_)}),{show:M,hide:N,pad:y,get screen(){return h},get open(){return!!h},paint:d,result({title:S,score:_,line:T,face:C}){l("#r-title").textContent=S,l("#r-score").textContent=_,l("#r-line").textContent=T,l("#r-face").dataset.id=C,a[C]&&(l("#r-face").src=a[C]),M("result")},learned(S){l("#l-title").textContent=S?"Lesson skipped":"You’re ready",l("#l-name").textContent=Kn[i.you].name,l("#l-line").textContent=S?"Learn to play is on the front page whenever you like.":"Read the ring. Pick your shot. Smash the high ones.",M("learned")}}}const fM=i=>i==="smash"?"smash":/lift|lob/.test(i)?"lob":i==="drop"?"drop":null,pM=i=>i.endsWith("-bh")?"back":"fore",wd=(i,e)=>`<kbd class="mouse" title="${e}"><svg viewBox="0 0 24 34" aria-label="${e}">
  <path class="lit" d="${i==="l"?"M12 2C6 2 2 6 2 12v2h10z":"M12 2c6 0 10 4 10 10v2H12z"}"/>
  <rect x="2" y="2" width="20" height="30" rx="10"/><path d="M2 14h20M12 2v12"/></svg></kbd>`,mM=`
<div class="hud-score"><b>YOU <i class="hud-you">0</i></b><span>–</span><b class="rival"><i class="hud-rival">0</i> RIVAL</b><small>Shot <i class="hud-n">0</i></small></div>
<div class="hud-shots">
  <div class="pad" data-k="lob"><span>Lob</span><kbd>W</kbd></div>
  <div class="pad" data-k="drop"><span>Drop</span><kbd>A</kbd></div>
  <div class="pad" data-k="smash"><span>Smash</span><kbd>S</kbd></div>
</div>
<div class="hud-sides">
  <div class="pad" data-k="back"><span>Back</span>${wd("l","Left click or J")}</div>
  <div class="pad" data-k="fore"><span>Fore</span>${wd("r","Right click or L")}</div>
</div>
<div class="hud-aim"><i data-a="-1">◀</i><em>Aim</em><i data-a="1">▶</i></div>
<div class="hud-ring"></div>
<div class="hud-tag"></div>
<div class="hud-grade"></div>
<div class="hud-touch"></div><div class="hud-touch"></div>`;function gM(i,e){const t=document.createElement("div");t.id="hud-watch",t.hidden=!0,t.innerHTML=mM,document.body.append(t);const n=p=>t.querySelector(p),s=Object.fromEntries([...t.querySelectorAll(".pad")].map(p=>[p.dataset.k,p])),r=n(".hud-ring"),o=n(".hud-tag"),a=n(".hud-grade"),c=t.querySelectorAll(".hud-touch"),l=t.querySelectorAll(".hud-aim i"),h=n(".hud-n"),u=p=>{const v=je().copy(p).project(i);return{x:e.clientWidth*(v.x+1)/2,y:e.clientHeight*(1-v.y)/2}},f=(p,v)=>{p.style.left=v.x+"px",p.style.top=v.y+"px"};function d(p,v,m){if(p.hidden=!v,!v)return;const g=v.getBoundingClientRect();f(p,{x:g.left+g.width*.55,y:g.top+g.height*.55}),p.style.setProperty("--ripple",ke(m/.3).toFixed(2))}return{set on(p){t.hidden=!p},update(p,v,m,g){if(t.hidden)return;const{pose:w,h:b}=p.players[0],M=w.t,N={dt:b.lead??1},A=-Math.min(.8,N.dt*.85),I=-Math.min(.46,N.dt*.62),D=fM(b.style),x=pM(b.name),y=D&&M>=A&&M<.04,S=!!b.style&&M>=I&&M<-.008,_=!!b.style&&M>=-.008&&M<.55,T=b.style&&b.start.y>2.2&&M>=A-.1&&M<0;for(const[O,B]of Object.entries(s))B.classList.toggle("armed",y&&O===D),B.classList.toggle("down",S&&O===x||y&&O===D&&M<A+.16),B.classList.toggle("ready",O==="smash"&&T);d(c[0],y&&M<A+.2?s[D]:null,M-A),d(c[1],S?s[x]:null,M-I);const C=S||_&&M<.2?b.flight.landing.x>.7?1:b.flight.landing.x<-.7?-1:0:null;for(const O of l)O.classList.toggle("on",C!==null&&C!==0&&+O.dataset.a===C);n(".hud-aim em").textContent=C===0?"Middle":C===null?"Aim":C>0?"Right":"Left";const E=!!b.style&&M>=A&&M<0;if(r.hidden=!E,E){f(r,u(p.p));const O=ke(M/A);r.style.setProperty("--size",(34+76*O).toFixed(1)+"px"),r.classList.toggle("now",M>-.09)}if(o.hidden=!E,E){const O=u(je(b.start.x,.02,b.start.z));O.y=Math.min(O.y,e.clientHeight-78),f(o,O),o.textContent=x==="back"?"Back":"Fore"}if(a.hidden=!_,_){const O=s[x].getBoundingClientRect();f(a,{x:O.left+O.width/2,y:O.top-18}),a.textContent=b.grade??(b.perfect?"Perfect":"Good"),a.classList.toggle("perfect",!!b.perfect),a.classList.toggle("bad",!!b.grade),a.style.opacity=ke((.55-M)/.2)}h.textContent=m,n(".hud-you").textContent=g[0],n(".hud-rival").textContent=g[1]}}}const Ed=34,Td=90,vM=i=>i<-Ed?"lob":i>Ed?"smash":"drop",Ad=(i,e)=>Math.abs(i)<10?0:ke(i/e,-1,1);function _M({press:i,release:e,shot:t,aim:n,pause:s,active:r,scheme:o,start:a,drag:c,gesture:l}){const h={KeyJ:"back",KeyL:"fore"},u={KeyW:"lob",KeyA:"drop",KeyS:"smash",Space:"smash"},f={0:"back",2:"fore"};let d=0,p=0,v=0,m=0,g="mouse";const w=()=>g==="pad"?v:g==="key"?p:g==="touch"?m:d,b=()=>n(w()),M=_=>_<-.28?-1:_>.28?1:0,N=_=>M(2*_/innerWidth-1),A=_=>{const T=(2*_/innerWidth-1)*1.6;return Math.abs(T)<.14?0:ke(T,-1,1)},I=_=>_.target.closest("button,a,input,select,summary,details,#menu");addEventListener("keydown",_=>{!r()||_.target.matches("input")||(h[_.code]?(_.repeat||i(h[_.code],w()),_.preventDefault()):u[_.code]?(_.repeat||t(u[_.code]),_.preventDefault()):_.code==="ArrowLeft"||_.code==="ArrowRight"?(p=_.code==="ArrowLeft"?-1:1,g="key",b(),_.preventDefault()):_.code==="ArrowDown"||_.code==="ArrowUp"?(p=0,g="key",b(),_.preventDefault()):!_.repeat&&(_.code==="KeyP"||_.code==="Escape")&&(s(),_.preventDefault()))}),addEventListener("keyup",_=>{h[_.code]&&e(h[_.code],w())}),addEventListener("mousemove",_=>{g==="touch"||o()!=="buttons"||(d=A(_.clientX),g="mouse",b())});let D="mouse";addEventListener("pointerdown",_=>{D=_.pointerType},!0),addEventListener("mousedown",_=>{o()!=="buttons"||D!=="mouse"||!r()||I(_)||(g="mouse",d=A(_.clientX),f[_.button]?i(f[_.button],w()):_.button===1&&t("drop"),_.preventDefault())}),addEventListener("mouseup",_=>{o()==="buttons"&&D==="mouse"&&f[_.button]&&e(f[_.button],w())}),addEventListener("wheel",_=>{r()&&_.deltaY&&o()==="buttons"&&t(_.deltaY<0?"lob":"smash")},{passive:!0}),addEventListener("contextmenu",_=>{r()&&_.preventDefault()});const x=new Map;addEventListener("pointerdown",_=>{if(!r())return;if(o()!=="buttons"){if(I(_)||_.button>0)return;_.preventDefault();const E={x:_.clientX,y:_.clientY};if(o()==="tap"){g="touch",m=N(_.clientX),a(m,E),l(null,m);return}if([...x.values()].some(O=>O.stick))return;g="touch",m=0,x.set(_.pointerId,{stick:!0,x:_.clientX,y:_.clientY,shot:"drop"}),a(0,E),c("drop",0,E,E);return}if(_.pointerType==="mouse")return;const T=_.target.closest("#hud .pad");if(!T)return;_.preventDefault();const C=T.dataset.k;C==="back"||C==="fore"?(g="touch",m=0,x.set(_.pointerId,{k:C,x:_.clientX}),i(C,0)):t(C)}),addEventListener("pointermove",_=>{const T=x.get(_.pointerId);if(!T)return;const C=_.clientX-T.x;if(T.k){m=Ad(C,Td),g="touch",b();return}T.shot=vM(_.clientY-T.y),m=Ad(C,Td),g="touch",c(T.shot,m,{x:T.x,y:T.y},{x:_.clientX,y:_.clientY})});const y=_=>{const T=x.get(_.pointerId);T&&(x.delete(_.pointerId),T.k?e(T.k,w()):l(T.shot,m))};addEventListener("pointerup",y),addEventListener("pointercancel",y),addEventListener("blur",()=>{e("back",0),e("fore",0),x.clear()});const S=[];return{aim:w,poll(){var O;const _=(O=navigator.getGamepads)==null?void 0:O.call(navigator).find(Boolean);if(!_)return;const T=B=>{var H;return(H=_.buttons[B])==null?void 0:H.pressed},C=M(_.axes[0]||0);C!==v&&(v=C,g="pad",b()),[T(4)||T(6),T(5)||T(7),T(3),T(2),T(0),T(1),T(9)].forEach((B,H)=>{B!==!!S[H]&&(S[H]=B,B&&(g="pad"),H<2?(B?i:e)(H?"fore":"back",w()):B&&H===6?s():B&&r()&&t(["lob","drop","smash",null][H-2]))})}}}const xM="ob-taught",yM=()=>{try{localStorage.setItem(xM,"1")}catch{}};function MM(i,e){const t=s=>e?s==="back"?"Back":"Fore":s==="back"?"Left click":"Right click",n={id:"serve",feed:null,reps:1};return i==="swipe"?[{...n,show:"tap",title:"Tap to serve",hint:"Anywhere on the screen."},{id:"high",feed:"short",want:"lob",stop:!0,reps:1,show:"up",title:"Drag up, let go",hint:"High and deep. It buys you time."},{id:"soft",feed:"high",want:"drop",stop:!0,reps:1,show:"tap",title:"Just tap: soft",hint:"It drops just over the net."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"down",title:"Drag down: smash!",hint:"For a high shuttle."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:"Slide onto the gold ring",hint:"Hold, drag sideways, let go."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"tap",title:"Let go as the ring closes",hint:"On time flies faster and closer to the line."},{id:"fake",feed:"high",fake:!0,stop:!0,reps:1,slow:.7,show:"back",title:"Fake the smash",hint:"Drag down and hold. Pull back when told."}]:i==="tap"?[{...n,show:"tap",title:"Tap to serve",hint:"Anywhere on the screen."},{id:"hit",feed:"short",stop:!0,reps:1,show:"tap",title:"Tap as the ring closes",hint:"The shot is picked for you."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"tap",title:"High one: tap on time",hint:"Good timing smashes it."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:s=>"Tap the "+(s.side>0?"right":"left")+" side",hint:"It goes where you tap."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"tap",title:"Now with the clock running",hint:"Tap when the ring is nearly closed."}]:[{...n,show:"fore",title:t("fore")+" to serve",hint:e?"The big button on the right.":"The right mouse button, or L."},{id:"sides",feed:"short",stop:!0,sides:!0,reps:2,show:s=>s.hand,title:s=>t(s.hand)+": "+(s.hand==="back"?"backhand":"forehand"),hint:"Hit on the side the shuttle is on."},{id:"high",feed:"short",want:"lob",stop:!0,reps:1,show:"lob",title:e?"Lob, then hit":"W, then hit",hint:"High and deep. It buys you time."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"smash",title:e?"Smash, then hit":"S, then hit: smash!",hint:e?"Drop works the same way.":"A arms a drop the same way."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:"Aim at the gold ring",hint:e?"Hold a hit button and slide.":"Move the mouse, or use the arrows."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"fore",title:"Let go as the ring closes",hint:"Hold first, release on time."},{id:"fake",feed:"high",fake:!0,stop:!0,reps:1,slow:.7,show:"smash",title:e?"Fake: Smash, then Drop":"Fake: S, then A",hint:"Arm the smash, hold hit, switch when told."}]}const bM={lob:["lift","clear"],drop:["drop","net","block"],smash:["smash"]};function SM(i){const e=document.createElement("div");e.id="coach",e.hidden=!0,e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.innerHTML='<div class="plate"><div class="glyph" aria-hidden="true"><i></i><b></b></div><div><div class="dots"></div><div class="title"></div><p class="hint"></p></div></div><button type="button">Skip the lesson</button>',document.body.append(e);const t=y=>e.querySelector(y);let n=!1,s=[],r=0,o=0,a=!1,c=!1,l=!1,h=null,u=0,f=0,d="buttons";const p={side:1,hand:"fore"},v=()=>s[r],m=y=>typeof y=="function"?y(p):y;function g(y,S,_=""){t(".title").textContent=y,t(".hint").textContent=S,e.dataset.tone=_}function w(){const y=v();g(m(y.title),m(y.hint)+(y.reps>1?`  (${o}/${y.reps})`:""));const S=m(y.show),_=t(".glyph");_.dataset.show=S;const T=d!=="buttons"?"":i.touch?{fore:"Fore",back:"Back",lob:"Lob",smash:"Smash",side:"◀ ▶"}[S]:{fore:"Right click",back:"Left click",lob:"W",smash:"S",side:"◀ ▶"}[S];_.classList.toggle("key",!!T),t(".glyph b").textContent=T||"",t(".dots").innerHTML=s.map((C,E)=>`<i class="${E<r?"done":E===r?"now":""}"></i>`).join("")}const b=(y,S)=>{u=y,h=S};function M(){c=l=!1,p.side=o%2?-1:1,w();const y=v();i.feed(y.feed==="mix"?o%2?"short":"high":y.feed)}function N(){n=!1,e.hidden=!0,h=null,document.body.classList.remove("lesson")}function A(y){n&&(yM(),N(),i.done(y))}t("button").onclick=()=>A(!0);function I(y,S){l=!0,a=!0,g(y,S,"bad"),b(2,M)}function D(){l=!0,a=!1,o++;const y=v();g(o>=y.reps?"Nice.":"Yes. Again.",y.reps>1?`${o}/${y.reps}`:"","good"),b(1.4,()=>{if(o<y.reps)return M();if(r===s.length-1)return A(!1);r++,o=0,M()})}function x(y,S){return g(y,S,"bad"),f=1.6,!1}return{get on(){return n},start(y){n=!0,d=y,s=MM(y,i.touch),r=o=0,a=c=l=!1,h=null,p.side=1,p.hand="fore",e.hidden=!1,document.body.classList.add("lesson"),w()},stop:N,feed:()=>v().feed==="mix"?o%2?"short":"high":v().feed,allow({shot:y,aim:S,side:_}){const T=v();return!n||l||T.id==="serve"?!0:T.sides&&_&&_!==p.hand?x("Other side",`This one is your ${p.hand==="back"?"backhand":"forehand"}.`):T.fake&&!i.faked()?d==="swipe"?x("Keep holding","Drag down, then pull back when told."):y!=="smash"?x("Arm the smash first",i.touch?"Tap Smash, then hold a hit button.":"Press S, then hold a hit button."):!0:T.want&&d!=="tap"&&!T.fake&&y!==T.want?x("Not that one",m(T.title)+"."):T.aim&&d!=="buttons"&&S*p.side<.55?x("Onto the gold ring",p.side>0?"It is on the right.":"It is on the left."):(c=!0,!0)},pace(){if(!n)return 1;const y=v(),S=i.pending();let _=!1;if(S&&S.k===0&&!S.serve&&!l&&(y.stop||a)){const T=y.fake||d==="tap"?.2:y.want?.3:y.timing&&d==="buttons"?.14:.2,C=!y.aim||d!=="buttons"||i.aim()*p.side>=.55;_=S.t-i.clock()<=T&&!(y.fake?i.faked():c&&C)}return e.classList.toggle("stopped",_),_?0:y.slow||.85},hit(y){if(!n||l)return;const S=v();if(!y)return I("Too late",d==="buttons"?"Press sooner.":"Touch sooner, let go as the ring closes.");if(S.id==="serve")return D();if(y.wrong)return I("Other side","Use the other hit button.");if(S.fake)return y.fake?D():I("That one was not a fake","Switch just before you hit.");if(S.want&&!bM[S.want].includes(y.style))return I("Not quite",m(S.title)+".");if(S.aim&&y.flight.landing.x*p.side<.8)return I("Just off the ring","Aim further over.");if(S.timing&&y.grade==="plain")return I("Too early","Wait until the ring is nearly closed.");D()},goal(y){return!n||l||!v().aim?null:{x:p.side*i.wide()*.8,z:y??-4.2}},teach(){if(!n||l||d!=="buttons")return[];const y=v();return y.id==="serve"?["fore"]:y.sides?[p.hand]:y.want?i.armed()===y.want?["fore","back"]:[y.want]:y.fake?i.armed()==="smash"?i.held()?["drop"]:["fore","back"]:["smash"]:["fore","back"]},frame(y){if(!n)return;const S=i.pending();if(v().sides&&!l&&S&&S.k===0&&!S.serve&&S.sfx){const _=S.sfx==="-bh"?"back":"fore";_!==p.hand&&(p.hand=_,w())}if(h&&(u-=y)<=0){const _=h;h=null,_()}else f>0&&(f-=y)<=0&&!l&&w()}}}const Dr={perfect:{glow:16723837,core:16775106,width:.25,time:.19,alpha:.95},smash:{glow:16741399,core:16773544,width:.22,time:.17,alpha:.92},drive:{glow:1227246,core:16777215,width:.13,time:.15,alpha:.8},high:{glow:5209599,core:16777215,width:.11,time:.3,alpha:.68},soft:{glow:1690011,core:16777215,width:.085,time:.26,alpha:.66}},wM=i=>i.style==="smash"?i.perfect?Dr.perfect:Dr.smash:/drive/.test(i.style)?Dr.drive:/clear|lift|serve|lob/.test(i.style)?Dr.high:Dr.soft;function Rd(i,e){const t=new Pt,n=[];for(let r=0;r<e;r++){const o=2*r;n.push(o,o+1,o+2,o+2,o+1,o+3)}t.setIndex(n),t.setAttribute("position",new Dt(new Float32Array(6*(e+1)),3)),t.setAttribute("color",new Dt(new Float32Array(8*(e+1)),4));const s=new pt(t,new Ct({vertexColors:!0,transparent:!0,depthWrite:!1,side:Kt}));return s.frustumCulled=!1,s.renderOrder=8,i.add(s),{mesh:s,n:e}}const Cd=i=>{const e=new pt(new fr(.74,1,40),new Ct({color:16777215,transparent:!0,depthWrite:!1,side:Kt}));return e.renderOrder=9,e.visible=!1,i.add(e),e};function Ld(i,e){const t=new Pt;t.setAttribute("position",new Dt(new Float32Array(6*e),3));const n=new yf(t,new ba({color:16774328,transparent:!0,depthWrite:!1}));return n.frustumCulled=!1,n.renderOrder=11,i.add(n),n}function EM(i){const e=Rd(i,26),t=Rd(i,26),n=[0,1,2].map(()=>Cd(i)),s=Cd(i),r=Ld(i,16),o=Ld(i,7),a=new We;function c(l,h,u,f,d,p,v){const m=l.mesh.geometry.attributes.position,g=l.mesh.geometry.attributes.color;a.set(f);for(let w=0;w<=l.n;w++){const b=w/l.n,M=h(b),A=h(Math.max(0,b-.02)).clone().sub(h(Math.min(1,b+.02))).cross(u.position.clone().sub(M)).normalize(),I=Math.max(1,u.position.distanceTo(M)/11),D=d*I*(v?.3+.7*Math.sin(Math.PI*Math.min(1,.18+b*.82)):1)*(1-b)**.6/2;for(let x=0;x<2;x++){const y=M.clone().addScaledVector(A,x?D:-D);m.setXYZ(2*w+x,y.x,y.y,y.z),g.setXYZW(2*w+x,a.r,a.g,a.b,p*(1-b)**1.25)}}m.needsUpdate=g.needsUpdate=!0}return(l,h,u)=>{const{age:f,shot:d}=l,p=d.flight;for(const N of[e.mesh,t.mesh,r,o,s,...n])N.visible=!1;if(!u)return;const v=wM(d),m=d.style==="smash",g=p.sample(f).p.distanceTo(p.sample(Math.max(0,f-.02)).p)/.02,w=Math.min(f,v.time*$.trailScale);if(w>.004){const N=I=>p.sample(f-w*I).p,A=ke(g/7,.45,1);e.mesh.visible=t.mesh.visible=!0,c(e,N,h,v.glow,v.width*$.trailScale,v.alpha*A,!0),c(t,N,h,v.core,v.width*$.trailScale*.34,A,!1)}if(!m&&f<.17){const N=f/.17;s.visible=!0,s.position.copy(d.start),s.quaternion.copy(h.quaternion),s.scale.setScalar(.08+.3*Ke(N)),s.material.color.set(v.core),s.material.opacity=.9*(1-N)}if(!m)return;n.forEach((N,A)=>{const I=.028+.05*A,D=(f-I)/.24;if(D<0||D>=1)return;const x=p.sample(I).p,y=p.sample(I+.02).p;N.visible=!0,N.position.copy(x),N.lookAt(y),N.scale.setScalar((.14+.5*Ke(D))*(1-.18*A)),N.material.color.set(A===1?16777215:v.glow),N.material.opacity=.85*(1-D)});const b=je(1,0,0).applyQuaternion(h.quaternion),M=je(0,1,0).applyQuaternion(h.quaternion);if(f<.22){const N=f/.22,A=r.geometry.attributes.position,I=A.count/2;for(let D=0;D<I;D++){const x=D/I*Math.PI*2+D%3*.17,y=(D%2?.55:.9)*(1-(1-N)**3),S=b.clone().multiplyScalar(Math.cos(x)).addScaledVector(M,Math.sin(x)),_=d.start.clone().addScaledVector(S,.1+y*.55),T=d.start.clone().addScaledVector(S,.16+y);A.setXYZ(2*D,_.x,_.y,_.z),A.setXYZ(2*D+1,T.x,T.y,T.z)}A.needsUpdate=!0,r.visible=!0,r.material.opacity=1-N*N}if(f>.03&&g>11){const N=o.geometry.attributes.position;for(let A=0;A<N.count/2;A++){const I=A*2.4,D=.09+.035*(A%3),x=b.clone().multiplyScalar(Math.cos(I)*D).addScaledVector(M,Math.sin(I)*D),y=p.sample(Math.max(0,f-.008*(A%4))).p.clone().add(x),S=p.sample(Math.max(0,f-.05-.011*(A%3))).p.clone().add(x);N.setXYZ(2*A,y.x,y.y,y.z),N.setXYZ(2*A+1,S.x,S.y,S.z)}N.needsUpdate=!0,o.visible=!0,o.material.opacity=.8*ke((g-11)/14)}}}function TM(){const i=[[new rr(.015,12,8),16764470],[new Zn(.016,.014,.009,14).translate(0,.01,0),hs],[new Zn(.029,.013,.046,16,1,!0).translate(0,.037,0),16776160],[new pr(.031,.002,5,16).rotateX(Math.PI/2).translate(0,.069,0),hs]];for(let e=0;e<12;e++){const t=new rr(1,5,4).scale(.009,.028,.002);i.push([t.rotateX(.34).translate(0,.05,.024).rotateY(e*Math.PI/6),e%2?16777215:14281471])}return Nf(i)}const Xo=(i,e)=>new pt(new fr(e,1,44),new Ct({transparent:!0,depthWrite:!1,color:i,side:Kt}));function AM(i,e){const t=new Pt;t.setAttribute("position",new Dt(new Float32Array(3*i),3));const n=new Sa(t,new ba({transparent:!0,depthWrite:!1,color:e}));return n.frustumCulled=!1,n}function RM(i){const e=TM(),t=ia(.33,.33,.74),n=AM(2,16774320),s=Xo(16768834,.86),r=Xo(hs,.7),o=Xo(16775079,.865),a=Xo(16776675,.932);i.add(e,t,n,s,r,a,o);const c=EM(i);e.material.transparent=!0,e.material.depthTest=!1,e.renderOrder=12;for(const h of[s,r,a])h.rotation.x=-Math.PI/2;o.renderOrder=9;const l=new vt().setFromAxisAngle(je(0,0,1),1.75);return function(u,f,d,p){const{p:v,age:m,shot:g}=u,w=g.flight;if(e.position.copy(v),e.quaternion.copy(fy(w,m,g.incoming)),e.scale.setScalar($.shuttleScale*Math.max(.84,f.position.distanceTo(v)/11)),u.over&&(e.quaternion.slerp(l,Ke((u.sinceEnd-.12)/.3)),e.position.y=Math.max(v.y,.04*Ke((u.sinceEnd-.12)/.3))),t.position.copy(v).setY(.014),t.material.opacity=.8-.045*v.y,n.visible=p&&v.y>$.highLine,n.visible){const M=n.geometry.attributes.position;M.setXYZ(0,v.x,.03,v.z),M.setXYZ(1,v.x,v.y-.1,v.z),M.needsUpdate=!0,n.material.opacity=.43*Ke((v.y-$.highLine)/.7)}const b=ke(m/g.dt);for(const M of[s,r,a])M.visible=p&&!u.over&&m>=0,M.position.copy(w.landing).setY(M===r?.009:.013),M.scale.setScalar(M===r?.247:M===a?.237+.27*(1-b):.229),M.material.opacity=M===a?.66:.9;o.visible=d&&g.style==="smash"&&m>=0&&m<$.ring&&!u.over,o.visible&&(o.position.copy(g.start),o.quaternion.copy(f.quaternion),o.scale.setScalar(.16+$.ringSize*Ke(m/$.ring)),o.material.opacity=1-m/$.ring),c(u,f,d&&m>=0&&!u.over)}}function CM(i){const e=(c,l)=>{const h=new pt(c,new Ct({color:l,transparent:!0,depthWrite:!1,side:Kt}));return h.rotation.x=-Math.PI/2,h.visible=!1,h.renderOrder=8,i.add(h),h},t=[16774840,16765503,16742981].map(c=>e(new fr(.86,1,48),c)),n=e(new Yl(1,32),16777215),s=new xf(new Kl(.055),new Ct({transparent:!0,depthWrite:!1}),44),r=[16765503,16739658,7130367,16774883].map(c=>new We(c));for(let c=0;c<s.count;c++)s.setColorAt(c,r[c%4]);s.frustumCulled=!1,s.visible=!1,i.add(s);const o=new Rt,a=[...t,n,s];return(c,l,h)=>{for(const u of a)u.visible=!1;if(!(c<0||c>1.5)){for(let u=0;u<t.length;u++){const f=t[u],d=(c-.07*u)/(.42+.1*u);d<0||d>=1||(f.visible=!0,f.position.set(l.x,.02+.002*u,l.z),f.scale.setScalar(.12+(1.15+.45*u)*h*(1-(1-d)**3)),f.material.opacity=(1-d)*.95)}c<.13&&(n.visible=!0,n.position.set(l.x,.025,l.z),n.scale.setScalar(.2+.6*h*c/.13),n.material.opacity=.9*(1-c/.13)),s.visible=!0,s.material.opacity=ke((1.5-c)/.6);for(let u=0;u<s.count;u++){const f=u*2.39996,d=(.55+.11*(u%9))*h,p=(2.1+.33*(u%7))*h,v=Math.min(c,2*p/9.8);o.position.set(l.x+Math.cos(f)*d*v*1.7,.04+p*v-4.9*v*v,l.z+Math.sin(f)*d*v*1.7),o.rotation.set(f+v*9,v*13,f),o.scale.setScalar(h>1?1.5:u<30||h>.8?1:0),o.updateMatrix(),s.setMatrixAt(u,o.matrix)}s.instanceMatrix.needsUpdate=!0}}}let Ot,Al,Qn;function qo(i){if(i&&!Ot){Ot=new AudioContext,Qn=Ot.createGain(),Qn.connect(Ot.destination),Al=Ot.createBuffer(1,Ot.sampleRate,Ot.sampleRate);const e=Al.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}Ot&&(i&&Ot.resume(),Qn.gain.value=i?$.volume:0)}function Mt(i,e,t,n,s=0,r=!1){const o=Ot.currentTime+s,a=r?Ot.createBufferSource():Ot.createOscillator(),c=Ot.createGain();let l;r?(a.buffer=Al,l=Ot.createBiquadFilter(),l.type="bandpass",a.connect(l).connect(c)):a.connect(c);const h=(l||a).frequency;h.setValueAtTime(i,o),h.exponentialRampToValueAtTime(e,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(n,o+.004),c.gain.exponentialRampToValueAtTime(1e-4,o+t),c.connect(Qn),a.start(o),a.stop(o+t)}function LM(){!Ot||!Qn.gain.value||Mt(720,1080,.07,.16)}function PM(){!Ot||!Qn.gain.value||(Mt(124,48,.24,.63),Mt(640,1310,.144,.13,.048),Mt(1820,1090,.15,.24,.072,!0))}function IM(i,e){if(!Ot||!Qn.gain.value)return;const t=i.style==="smash";if(Mt(4500,950,t?.19:.106,t?2.3:.85,0,!0),Mt(t?510:830,155,.085,t?.66:.24),i.perfect&&Mt(1568,1568,.26,.23,.039),i.motion.clip.stretch&&(Mt(130,53,.28,.7),Mt(770,1320,.18,.19,.04)),e>=$.gather){const n=Math.min(.57,.054*(e-$.gather+1));Mt(670,930,.91,n,.09,!0),Mt(920,560,.79,n,.23,!0)}}let Pd=0;function DM(i,e){if(!(!Ot||!Qn.gain.value||Ot.currentTime-Pd<.07)&&(Pd=Ot.currentTime,Mt(230,85,.075,.5*e,0,!0),i)){const t=1800+Math.random()*900;Mt(t,t*1.32,.07,.11*e,.006),Mt(t*1.02,t*1.4,.05,.06*e,.045)}}function Ac(i){if(!(!Ot||!Qn.gain.value||i<3))if(i===3)Mt(7200,1800,.065,1.6,0,!0),Mt(185,42,.31,.95,.105),Mt(1200,220,.25,1.1,.12,!0);else{Mt(98,29,.54,1.3),Mt(460,82,.33,1.5,.015,!0);for(let e=0;e<3;e++)Mt(3200-e*640,610,.09,.65-e*.15,.075+e*.052,!0)}}function Id(i){!Ot||!Qn.gain.value||(Mt(240,60,.16,1.1),Mt(2600,420,.12,1.4,0,!0),i?(Mt(560,900,1.1,.62,.12,!0),Mt(980,620,1.25,.5,.34,!0),Mt(523,523,.18,.2,.3),Mt(659,659,.18,.2,.43),Mt(784,784,.42,.24,.56)):(Mt(330,277,.3,.26,.42),Mt(262,165,.62,.3,.74)))}const UM=.135,NM=1.2,no=Math.PI*2,Rc=[0,.24,.34,.54,1.1],FM=[0,.018,.045,.115,.14],OM=[0,0,.022,.055,.05],jr="#121432",Oi="#fff6e3",Xs="#ff5036",Kr="#ffd23f";function kM(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle=Kr,e.fillRect(0,0,128,128),e.fillStyle=Xs,e.beginPath(),e.arc(64,64,59,0,no),e.fill(),e.fillStyle=Oi,e.beginPath(),e.arc(75,54,60,0,no),e.fill();const t=new vs(i);return t.colorSpace=Bt,new E_({matcap:t,fog:!1,toneMapped:!1})}function BM(){const i=document.createElement("canvas");i.width=i.height=384;const e=i.getContext("2d");e.translate(192,192);let t=11;const n=()=>(t=t*16807%2147483647)/2147483647;function s(o,...a){e.fillStyle=o,e.beginPath(),e.moveTo(a[0],a[1]);for(let c=2;c<a.length;c+=2)e.lineTo(a[c],a[c+1]);e.fill()}for(let o=0;o<10;o++){e.rotate(no/10);const a=112+n()*72,c=12+n()*13,l=10+n()*20;s(jr,0,-34,57,-12,80,-l,74,-9,a,6,69,4,50,c,0,32),s(jr,49,9,83,10,a*.77,45,77,21),s(Xs,4,-12,55,-7,72,-19,66,-4,a*.83,4,57,0,24,16),s(Kr,19,-7,57,-4,45,4),s(Oi,73,4,a,6,84,9),s(jr,97,-22,118,-31,104,-14)}const r=new vs(i);return r.colorSpace=Bt,r}function zM(i,e,t,n){const s=document.createElement("canvas");s.id="impact",s.hidden=!0,t.domElement.after(s);const r=s.getContext("2d"),o=new pt(new Tn(3.25,3.25).rotateX(-Math.PI/2),new Ct({map:BM(),transparent:!0,depthWrite:!1}));o.visible=!1,o.renderOrder=7,i.add(o);const a=kM(),c=new We(jr),l=[],h=new W,u=new W,f=new W,d={shake:0,zoom:0};let p=0,v=0,m=0,g=-9,w=1,b=!1;const M=()=>(w=w*16807%2147483647)/2147483647;function N(S,_,T,C,E,O,B,H){const Z=Math.hypot(T,C);r.fillStyle=B,r.beginPath();for(let le=0;le<O;le++){const ie=(le+M()*.8)/O*Math.PI*2,ce=(.004+M()*.016)*H,De=E*(1+M()*1.5);r.moveTo(S+Math.cos(ie-ce)*Z,_+Math.sin(ie-ce)*Z),r.lineTo(S+Math.cos(ie)*De,_+Math.sin(ie)*De),r.lineTo(S+Math.cos(ie+ce)*Z,_+Math.sin(ie+ce)*Z)}r.fill()}function A(S,_,T){r.fillStyle=T;for(let C=0;C<2;C++){r.beginPath(),r.arc(0,0,S,.12,2.94);const E=S*(1-_);r.bezierCurveTo(-S*.89,E*.71,-S*.49,E,0,E),r.bezierCurveTo(S*.52,E,S*.94,E*.65,S*Math.cos(.12),S*Math.sin(.12)),r.fill(),r.rotate(Math.PI)}}function I(S){r.scale(S,S);for(let _=0;_<14;_++){const T=_===0?2.45:_===7?1.6:.55+M()*.66;r.fillStyle=_%2?Xs:Kr,r.beginPath(),r.moveTo(0,-.17),r.lineTo(T,0),r.lineTo(0,.17),r.fill(),r.rotate(no/14)}r.fillStyle=Oi,r.beginPath(),r.moveTo(-1.1,0),r.lineTo(-.12,-.1),r.lineTo(0,-.83),r.lineTo(.11,-.09),r.lineTo(1.95,0),r.lineTo(.11,.09),r.lineTo(0,.83),r.lineTo(-.12,.1),r.fill()}function D(S){S.visible&&(S.visible=!1,l.push(S))}function x(){l.length=0;const S=n();e:for(const C of i.children){for(const E of S)if(E.group===C)continue e;D(C)}for(const C of S)for(const E of C.group.children)E!==C.mesh&&E!==C.bat&&!E.isBone&&D(E);const{background:_,overrideMaterial:T}=i;i.background=c,i.overrideMaterial=a,t.render(i,e),i.background=_,i.overrideMaterial=T;for(const C of l)C.visible=!0}function y(S){const _=t.domElement.clientWidth,T=t.domElement.clientHeight,C=Math.min(window.devicePixelRatio||1,1.5);(s.width!==Math.round(_*C)||s.height!==Math.round(T*C))&&(s.width=Math.round(_*C),s.height=Math.round(T*C)),s.hidden=!1,r.setTransform(C,0,0,C,0,0),r.clearRect(0,0,_,T),f.copy(h).project(e);const E=_*(1+f.x)/2,O=T*(1-f.y)/2,B=Math.min(_,T);f.copy(u).project(e);const H=Math.atan2(T*(1-f.y)/2-O,_*(1+f.x)/2-E);if(w=977,S){N(E,O,_,T,B*.23,58,"#373467",1.65),N(E,O,_,T,B*.17,32,Xs,.72),N(E,O,_,T,B*.14,44,Kr,.32),r.translate(E,O),r.rotate(H),A(B*.125,.22,Xs),A(B*.125,.09,Oi),I(B*.105);return}const Z=ke((v-m)/(Rc[p]-m)),le=1-(1-Z)**3;r.globalAlpha=1-Z,p>1&&N(E,O,_,T,B*(.29+.28*le),p===3?48:26,Oi,p===3?.65:.38),r.translate(E,O),r.rotate(H),r.scale(.74,1);const ie=B*(.035+.115*p*le);if(A(ie,.22*(1-Z),jr),A(ie,.15*(1-Z),p===1?Oi:Kr),p>1){A(ie*.84,.054*(1-Z),Oi);for(let ce=0;ce<16;ce++){r.rotate(no/16);const De=ie*(.86+M()*.56);r.fillStyle=ce%3?Oi:Xs,r.beginPath(),r.moveTo(De,0),r.lineTo(De-ie*.19,-ie*.018),r.lineTo(De-ie*.13,ie*.02),r.fill()}}r.globalAlpha=1}return{play(S,_,T,C=!1,E=!1){const O=performance.now()/1e3;return(S===3||E)&&O-g<NM&&(E=!1,S=Math.min(S,2)),(S===3||E)&&(g=O),m=S===3?UM:E?.085:0,p=S,v=0,b=C,h.copy(_),u.copy(T||_),S===4&&(o.position.set(_.x,.012,_.z),o.rotation.y=_.x*3.1),p},clear(){p=0,o.visible=!1,s.hidden=!0,document.body.classList.remove("beat")},kick(){const S=v-m;return d.shake=S>0?FM[p]*Math.sin(56*S)*Math.exp(-S*11):0,d.zoom=OM[p]*Math.exp(-Math.max(0,S)*8),d},pace:()=>!b&&p===4&&v<.55?.5:1,get floorAge(){return p===4?v:-1},get origin(){return h},render(S,_){const T=p>0&&v<m;document.body.classList.toggle("beat",T),o.visible=p===4,o.visible&&(o.material.opacity=ke((Rc[4]-v)/.35),o.scale.setScalar(1-.7*(1-ke(v/.115))**3)),T?x():t.render(i,e),p&&p!==4?y(T):s.hidden=!0,v+=b?_:S,v>=Rc[p]&&(p=0)}}}function Dd(i,e){const t={uThick:{value:0},uRise:{value:0},uTime:{value:0}},n=new Ct({side:Jt,transparent:!0,depthWrite:!1});n.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=`uniform float uThick, uRise, uTime;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  float lick = sin( position.y * 34.0 - uTime * 11.0 + position.x * 21.0 ) * sin( position.x * 29.0 + position.z * 33.0 + uTime * 7.0 );
  transformed += normalize( normal ) * uThick * ( 1.0 + 0.3 * lick );`).replace("#include <project_vertex>",`#include <project_vertex>
  float tongue = max( sin( position.x * 43.0 + uTime * 9.0 ) * sin( position.z * 39.0 - uTime * 13.0 + position.y * 11.0 ), 0.0 );
  mvPosition.xyz += ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz * uRise * tongue * tongue * smoothstep( -0.2, 0.8, normal.y );
  gl_Position = projectionMatrix * mvPosition;`)},n.customProgramCacheKey=()=>e;const s=new Vl(i.geometry,n);return s.bind(i.skeleton,i.bindMatrix),s.frustumCulled=!1,s.renderOrder=9.5,s.visible=!1,i.parent.add(s),{mesh:s,material:n,u:t}}function HM(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,6,64,64,62);return t.addColorStop(0,"rgba(255,255,255,.85)"),t.addColorStop(.55,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new vs(i)}function VM(i){const e=HM(),t=new Map,n=new We,s=new We(16777215);return{fit(r,o){let a=null;if(o.traverse(l=>{l.isSkinnedMesh&&l.material.isMeshToonMaterial&&(a=l)}),!a)return;const c=new pt(new Tn(1,1),new Ct({map:e,transparent:!0,depthWrite:!1,blending:Cc}));c.rotation.x=-Math.PI/2,c.visible=!1,i.add(c),t.set(r,{outer:Dd(a,"aura-outer"),inner:Dd(a,"aura-inner"),pool:c,shown:0,colour:new We(td[0])})},update(r,{dt:o,time:a,glow:c=0,level:l=0,risk:h=!1,still:u=!1,at:f=r.group.position,mirrored:d=!1}){const p=t.get(r);if(!p)return;p.shown+=(c-p.shown)*(1-Math.exp(-(c>p.shown?4:7)*o));const v=p.shown,m=v>.02&&r.group.visible;if(p.outer.mesh.visible=p.inner.mesh.visible=p.pool.visible=m,!m)return;p.colour.lerp(n.set(td[l]),1-Math.exp(-6*o));const g=h?u?.5:Math.sin(a*15)>0?.95:.2:1,w=u?0:a;p.inner.u.uTime.value=w,p.inner.u.uThick.value=.006+.006*v,p.inner.u.uRise.value=.012+.018*v,p.inner.material.color.copy(p.colour).lerp(s,.35),p.inner.material.opacity=(.16+.4*v)*g,p.outer.u.uTime.value=w*.8+2,p.outer.u.uThick.value=.011+.015*v,p.outer.u.uRise.value=.018+.065*v*v,p.outer.material.color.copy(p.colour),p.outer.material.opacity=(.07+.15*v)*g,p.pool.position.set(f.x,.007,f.z),p.pool.scale.setScalar(.75+.45*v+(u?0:Math.sin(a*5)*.02)),p.pool.material.color.copy(p.colour),p.pool.material.opacity=(.12+.22*v)*g},off(){for(const r of t.values())r.shown=0,r.outer.mesh.visible=r.inner.mesh.visible=r.pool.visible=!1}}}function GM(i,e=36){const t=document.createElement("canvas");t.width=t.height=32;const n=t.getContext("2d");n.fillStyle="#e8f8ff",n.strokeStyle="#5aa8e0",n.lineWidth=4,n.beginPath(),n.arc(16,16,11,0,Math.PI*2),n.fill(),n.stroke();const s=new vs(t);s.colorSpace=Bt;const r=Array.from({length:e},()=>{const a=new vf(new Hl({map:s,transparent:!0,depthWrite:!1}));return a.visible=!1,i.add(a),{s:a,v:new W,age:9}});let o=0;return{emit(a){const c=r[o++%e],l=Math.random()*Math.PI*2;c.s.position.copy(a),c.s.position.y+=.08,c.v.set(Math.cos(l)*.55,.5+Math.random()*.5,Math.sin(l)*.4),c.age=0,c.s.visible=!0},update(a){for(const c of r)c.s.visible&&(c.age+=a,c.v.y-=4.5*a,c.s.position.addScaledVector(c.v,a),c.s.scale.set(.045,.062,1),c.s.material.opacity=1-c.age/.55,c.age>.55&&(c.s.visible=!1))},off(){for(const a of r)a.s.visible=!1}}}const pi={vikram:"Vikram",callum:"Callum",meena:"Meena",keiko:"Keiko"},Yo=Object.keys(pi),Ud={clear:"High",lift:"Lob",drop:"Drop",smash:"Smash",drive:"Drive",net:"Net",block:"Soft"};async function WM(){const{scene:i,camera:e,renderer:t}=hy(!0),n=new URLSearchParams(location.search),s=["vikram","callum","keiko","meena"],r=(R,G)=>{const q=s.indexOf(G);q<0||(s[q]=s[R],s[R]=G)};["you","rival","partner"].forEach(R=>{const G=n.get(R);Yo.includes(G)&&r({you:0,rival:1,partner:2}[R],G)});let o=n.has("noob");const a=aM(Hn),c=["swipe","tap","buttons"];c.includes(n.get("controls"))&&(a.controls=n.get("controls")),c.includes(a.controls)||(a.controls=Hn?"swipe":"buttons");let l=a.controls;n.has("you")||r(0,a.you),n.has("rival")||r(1,a.opponent);let h=0,u=0,f=0;const d=Math.max(1,Math.min(30,Math.round(+n.get("to"))||11)),p=d+4,v=new Map,m=(R,G)=>{const q=R+(G?"-far":"");return v.has(q)||v.set(q,ly(i,R,G,!Hn).then(k=>(k.group.rotation.y=G?0:Math.PI,i.remove(k.group),k)).catch(k=>{throw v.delete(q),k})),v.get(q)};let g=[];const w=VM(i),b=new WeakSet;async function M(R){const G=await Promise.all(Array.from({length:R},(q,k)=>m(s[k],St[k]>0)));for(const q of g)i.remove(q.group);for(const q of G)i.add(q.group),b.has(q)||(w.fit(q,q.group),b.add(q));g=G,w.off()}await M(2),await document.fonts.load("600 18px Fredoka");const N=tM(i),A=RM(i),I=CM(i),D=zM(i,e,t,()=>g);let x=null;const y=iM(e,t.domElement),S=gM(e,t.domElement),_=rM(i,e,t.domElement,{touch:Hn,target:d}),T=je();let C="watch",E,O,B=0,H=0,Z=0,le=0,ie=[0,0],ce=!0,De=0;const j=[0,0,0,0];let re=new Map,se=0,J,ge=0,Te=[0,1],Q=!1,ae=null,ve=!1,ye=null,V=null,Ne=null,pe=null,Ce=!1;const we=Sy(),Be=GM(i),Le=R=>g[R].group.getObjectByName("head").getWorldPosition(je()),F=()=>C!=="watch"&&!de.on&&!Xe.open,L=["","heat-1","heat-2","heat-3"];function te(R){const G=R.k===0,q=pi[s[R.k]],k=Le(R.k);R.kind==="form"?R.event==="up"?G?(_.shout(ed[R.level],L[R.level],k),_.tip("heat","Heating up","Clean shots build heat: harder and straighter. A mistake puts it on the line.","good",3.2)):R.level===3&&_.shout(q+" is on fire","heat-3",k):G&&R.event==="lost"?_.shout("Gone cold","cool",k):G&&R.event==="kept"&&_.shout("Still "+ed[R.level].toLowerCase(),L[R.level],k):R.kind==="footing"?G?(_.shout(R.level==="off"?"Off balance":"Stretched",R.level==="off"?"bad":"warn",k),_.tip("footing","Off balance","Hard shots stack up: yours go short and drift to the middle, with no smash. An easy one wins it back.","warn",3.6),xe(30)):R.level==="off"&&_.shout("Off balance","warn",k):R.kind==="legs"&&(_.shout(G?"Legs going":q+" is tiring","cool",k),G&&_.tip("legs","Legs going","Long rallies and jump smashes cost you. You recover between points, but tire faster late in a match.","warn",3.4))}function me(R,G,q){const k=F(),Se=Pe=>({legs:we.legs(Pe),level:we.heat.level(Pe),risk:we.heat.owe(Pe)>0}),Re=(Pe,be)=>({legs:(we.legs(Pe)+we.legs(be))/2,level:Math.max(we.heat.level(Pe),we.heat.level(be)),risk:!1});_.condition(k?[Se(0),C==="doubles"?Re(1,3):Se(1)]:null),g.forEach((Pe,be)=>{const Ye=k&&he.fx;w.update(Pe,{dt:G,time:q/1e3,glow:Ye?we.heat.glow(be):0,level:we.heat.level(be),risk:we.heat.owe(be)>0,still:document.body.classList.contains("calm"),at:At(R[be].pose.root,St[be])}),Ye&&ce&&Math.random()<we.tired(be)*G*5&&Be.emit(Le(be))}),Be.update(G)}const he={fx:a.fx,sound:!1,aids:a.aids,slow:!1,player:n.has("player")},fe=()=>{const R=C!=="watch";y.on=R,_.on=R,S.on=!R&&he.player,document.body.classList.toggle("playing-view",R||he.player),document.body.classList.toggle("live",R)},Oe=()=>{B=E.begin,H=Z=le=0,j.fill(0),ae=ye=V=pe=null,ve=!1,Qe("call").hidden=!0,x=null,D.clear()},Ae=()=>o?gy:my;function Ie(R){const G=(R%Ae().length+Ae().length)%Ae().length,q=(o?"n":"r")+G;return re.has(q)||re.set(q,_y(g.map(k=>k.body),Ae()[G])),re.get(q)}function Ve(R){se=R,E=Ie(R),O=gd(e,{hits:[{flight:{peak:Math.max(E.peak,7.4)}}]}),Oe()}const P=R=>(R+2)%4;function X(){const R=de.on?de.feed():null;de.on&&(ge=R?1:0);const G=ge%2,q=ie[G]%2,k=1-G,Se=C==="doubles"?q?P(Te[k]):Te[k]:k;E=Py(J,{server:ge,receiver:Se,score:ie,condition:we,level:o?2.2:1,skill:a.level,drill:de.on,high:R?R==="high":void 0,human:Re=>Re===0,armed:Re=>Re===0?ae:null,disguise:Re=>Re===0&&l!=="buttons",auto:Re=>Re===0&&l==="tap",timing:()=>l==="buttons"?null:{perfect:.145,good:.31,held:"plain"}}),O=gd(e,{hits:[{flight:{peak:E.peak}}],wide:J.wide,buttons:l==="buttons"}),Oe(),de.on||Y()}function Y(){const[R,G]=ie,q=C==="doubles";R+G===0?_.say(ge%2?q?"They serve":pi[s[1]]+" serves":"You serve","First to "+d+", win by two.","",2.4):R>=d-1&&G>=d-1&&R===G?_.say("All square","Two clear to win.","warn"):R>=d-1&&R>G?_.say("Game point","One more wins it.","good"):G>=d-1&&G>R&&_.say(q?"Their game point":"Game point to "+pi[s[1]],"Keep it in.","warn")}function K(R){de.on||(R.mine&&R.wrong?_.tip("side","Wrong side",l==="buttons"?"Back for your backhand side, Fore for your forehand. Watch the word under the ring.":"Watch which side the shuttle is on.","bad"):R.mine&&R.grade==="plain"?_.tip("timing","Timing",l==="buttons"?"Let go as the ring closes for a faster shot.":l==="tap"?"Tap as the ring closes for a faster shot.":"Lift your finger as the ring closes.","good"):!R.mine&&R.sign>0&&R.style==="smash"&&_.tip("smashed","Smash coming","Stand your ground: just get the racket on it.","warn"))}function ee(){we.rest();const R=E.winner<0?0:1,G=ge%2;C==="doubles"?R===G?Te[R]=P(Te[R]):ge=ie[R]%2?P(Te[R]):Te[R]:ge=R,X()}const Me=()=>Math.max(...ie)>=p||Math.max(...ie)>=d&&Math.abs(ie[0]-ie[1])>=2;async function oe(R){const G=R==="doubles"?4:2;Qe("loading").hidden=!1;try{await M(G)}finally{Qe("loading").hidden=!0}C=R,ie=[0,0],re=new Map,Q=!1,h=u=0,we.reset(),w.off(),Be.off(),N.lines(C==="doubles"),_.match({names:C==="doubles"?["Us","Them"]:[pi[s[0]],pi[s[1]]]}),C==="watch"?Ve(0):(J=Ry(g.map(q=>q.body),C==="doubles"),ge=0,Te=[0,1],X()),fe()}const de=SM({touch:Hn,pending:()=>E.pending,clock:()=>B,wide:()=>J.wide,armed:()=>ae,faked:()=>ve,held:()=>ye,aim:()=>Ft.aim(),feed:()=>{Ce=!1,X()},done(R){Q=!0,ce=!1,Xe.learned(R)}});async function z(){kt||(de.start(l),await mn("singles"))}const _e=()=>{var R,G,q;Hn&&!document.fullscreenElement&&((q=(G=(R=document.documentElement).requestFullscreen)==null?void 0:G.call(R,{navigationUI:"hide"}))==null||q.catch(()=>{}))};let ne=null;const ue=async()=>{var R;try{(!ne||ne.released)&&(ne=await((R=navigator.wakeLock)==null?void 0:R.request("screen")))}catch{}},xe=R=>{var G,q;Hn&&a.buzz&&((G=navigator.userActivation)==null?void 0:G.hasBeenActive)!==!1&&((q=navigator.vibrate)==null||q.call(navigator,R))};function Ee(){r(0,a.you),a.mode==="doubles"?r(2,a.partner):r(1,a.opponent)}function Ge(){document.body.classList.toggle("calm",a.motion==="calm"),document.body.classList.toggle("big-text",a.text==="large"),he.fx=a.fx,he.aids=a.aids,Bs(Qe("fx"),he.fx),Bs(Qe("aids"),he.aids),qo(he.sound&&he.fx)}const Xe=dM(a,{touch:Hn,win:d,games:"../",actions:{blip:()=>An(),play(){Ut(a.sound),_e(),ue(),de.stop(),Ee(),mn(a.mode)},learn(){Ut(a.sound),_e(),ue(),Ee(),z()},async watch(){Ut(a.sound),de.stop(),Ee(),await mn("watch")},resume(){Je()},quit(){ct()},shown(R){document.body.classList.remove("lesson")},changed(R){R==="controls"&&l!==a.controls&&(l=a.controls,ae=ye=V=pe=null,ve=!1,de.on&&de.start(l)),R==="sound"&&Ut(a.sound),Ge()}}});function at(){if(!(Xe.open||performance.now()-f<300)){if(C==="watch"){ce=!ce,ss(Qe("play"),ce);return}ce=!1,ss(Qe("play"),!1),Xe.show("pause")}}function Je(){f=performance.now(),Xe.hide(),ce=!0,ss(Qe("play"),!0),ue(),document.body.classList.toggle("lesson",de.on)}async function ct(){de.stop(),C!=="watch"&&await oe("watch"),ce=!0,ss(Qe("play"),!0),Xe.show("home")}function Lt(){Bs(Qe("noob"),o),Qe("noob").textContent=o?"Noob player: on":"Noob player: off",Qe("you").textContent="You: "+pi[s[0]],Qe("rival").textContent="Rival: "+pi[s[1]]}let kt=!1;async function mn(R){if(!kt){kt=!0;try{Xe.hide(),await oe(R),ce=!0,ss(Qe("play"),!0),document.body.classList.toggle("lesson",de.on),Lt()}catch(G){console.error(G),Xe.show("home"),Qe("loading").textContent="That did not load. Try again."}kt=!1}}document.addEventListener("visibilitychange",()=>{document.hidden&&C!=="watch"&&!Xe.open&&!Q&&at()}),Qe("menubtn").onclick=()=>{Xe.open||(C!=="watch"&&!Q?at():ct())};function Ut(R){he.sound=R,Bs(Qe("sound"),R),qo(he.sound&&he.fx)}function An(){a.sound&&!he.sound&&Ut(!0),LM()}Qe("play").onclick=()=>{C==="watch"?(ce=!ce,ss(Qe("play"),ce)):at()},ss(Qe("play"),!0);for(const R in he){const G=Qe(R);Bs(G,he[R]),G.onclick=()=>{he[R]=!he[R],Bs(G,he[R]),(R==="sound"||R==="fx"||R==="aids")&&(a[R]=he[R],a.save()),R==="player"&&fe(),(R==="sound"||R==="fx")&&qo(he.sound&&he.fx)}}Qe("noob").onclick=()=>{o=!o,Lt(),re=new Map,ie=[0,0],Ve(0)},["you","rival"].forEach((R,G)=>Qe(R).onclick=async()=>{if(kt)return;kt=!0;const q=[...s];r(G,Yo[(Yo.indexOf(s[G])+1)%Yo.length]);try{await M(2),Lt(),re=new Map,ie=[0,0],Ve(0)}catch(k){s.splice(0,4,...q),console.error(k)}kt=!1});const Nt=()=>C!=="watch"&&!Xe.open&&ce&&performance.now()-f>250,Tt=()=>{const R=E.pending;return R&&R.k===0&&!R.serve?R:null},gn=R=>R.sfx==="-bh"?"back":"fore";function Fn(){const R=Tt();if(!(!pe||!R)){if(R.press||E.press(0,gn(R),pe.aim),pe.for!==R&&(pe.for=R,pe.sent=null),pe.sent!==pe.shot){pe.sent=pe.shot;const G=E.arm(0,pe.shot);ve=G==="fake",ae=G?"smash":pe.shot,G==="late"&&y.grade("Too late to fake",null,{bad:!0})}E.aim(0,pe.aim)}}const Ft=_M({active:Nt,scheme:()=>l,pause:()=>{C!=="watch"&&at()},start(R,G){if(!Nt())return;l==="tap"&&y.finger(G);const q=Tt();if(de.on&&!q&&!(E.waiting&&E.server===0)){Ce=!0;return}if(de.on&&q&&l==="tap"&&!de.allow({aim:R})){Ce=!0;return}q?q.press||E.press(0,gn(q),R):E.waiting&&E.server===0||(V={side:null,aim:R,at:performance.now(),released:!1})},drag(R,G,q,k){Nt()&&(pe={for:null,sent:null,...pe,shot:R,aim:G,from:q,to:k},Fn())},gesture(R,G){const q=pe;if(pe=null,!Nt())return;if(Ce){Ce=!1;return}if(E.waiting&&E.server===0){ae=R==="lob"?"lob":null,E.press(0,"fore",G);return}const k=Tt();if(!k){V&&(V.released=!0,ae=R);return}q&&(pe={...q,shot:R,aim:G},Fn(),pe=null),!(de.on&&l==="swipe"&&!de.allow({shot:R,aim:G}))&&(k.press||E.press(0,gn(k),G),E.release(0,k.press,G))},press(R,G){Nt()&&(de.on&&!(E.waiting&&E.server===0)&&(!Tt()||!de.allow({shot:ae,aim:G,side:R}))||(ye=R,Tt()||E.waiting&&E.server===0?E.press(0,R,G):V={side:R,aim:G,at:performance.now(),released:!1}))},release(R,G){C!=="watch"&&(ye===R&&(ye=null),(V==null?void 0:V.side)===R&&(V.released=!0),E.release(0,R,G))},aim(R){C!=="watch"&&E.aim(0,R)},shot(R){if(!Nt())return;const G=Tt();if(G&&ae==="smash"&&R==="drop"&&G.zone==="over"){const q=E.arm(0,"drop");if(q==="fake"){ve=!0;return}if(q==="late"){y.grade("Too late to fake","fore",{bad:!0});return}ae="drop";return}ae=R&&ae!==R?R:null,ve=!1,G&&E.arm(0,ae)}});window.addEventListener("keydown",R=>{if(!(R.repeat||R.target.matches("input"))&&!Xe.open){if(C!=="watch"){R.code==="KeyM"&&Ut(!he.sound),R.code==="KeyH"&&Qe("aids").click();return}R.code==="KeyV"&&Qe("player").click(),R.code==="KeyN"&&Qe("noob").click(),!R.target.matches("button,summary")&&["Space","KeyP","Escape"].includes(R.code)&&(at(),R.preventDefault())}}),addEventListener("gamepadconnected",()=>{_.pad(!0),_.tip("pad","Controller on","LB and RB swing. Y lob, X drop, A smash.","good",4)}),addEventListener("gamepaddisconnected",()=>_.pad(!1)),tx(R=>{if(R==="volume"&&qo(he.sound&&he.fx),C!=="watch")return;const G=re;try{re=new Map,Ve(0),ie=[0,0],Qe("loading").hidden=!0}catch{return re=G,Qe("loading").textContent="Unreachable return. Previous value restored.",Qe("loading").hidden=!1,setTimeout(()=>{Qe("loading").hidden=!0},1800),!1}});const vn=(R,G,q,k=!1)=>{Qe("call").classList.toggle("boom",k),Qe("word").textContent=R,Qe("speed").textContent=G,Qe("call").classList.toggle("big",q),Qe("call").hidden=!1,De=B},ji={perfect:"Perfect",good:"Good",plain:"OK"};function Ei(R){const{fx:G}=he,q=C!=="watch";if(R.kind==="form"||R.kind==="footing"||R.kind==="legs")return te(R);if(R.kind==="note")return de.hit(null),y.grade(R.text,ye||"fore",{bad:!0});if(R.kind==="hit"){const k=R.h,Se=k.style==="smash";if(le++,q&&(h=Math.max(h,le),k.mine&&k.style==="smash"&&(u=Math.max(u,Math.round(k.flight.speed*3.6)))),(k.mine||k.i===0&&E.server===0)&&de.hit(k),q)if(K(k),k.mine){const Re=k.name.endsWith("-bh")?"back":"fore";y.grade(k.wrong?"Wrong side":k.unsteady?"Off balance":k.fake?"Fake!":Ud[k.style]+(de.on?"":" · "+ji[k.grade]),Re,{bad:k.wrong||k.unsteady,perfect:k.perfect||k.fake}),xe(k.perfect||k.fake?[18,40,32]:14),ae=null,ve=!1}else E.server===0&&k.i===0&&(ae=null);if(x=null,G){const Re=!q&&k.i===E.hits.length-1&&E.end==="miss";Se&&(H=$.stop+(k.motion.clip.jump?$.jumpStop:0)+(k.perfect?$.perfectExtra:0)+(Re?.09:0)),IM(k,le);let Pe=0;if(Se){const be=k.jump??k.motion.clip.jump,Ye=be&&k.perfect?3:be||k.perfect?2:1,Ze=Ye===2&&be&&k.grade==="good";Pe=D.play(Ye,k.start,k.flight.landing,!1,Ze),be&&(x=k),Pe===3?(H=Math.max(H,.205),Ac(3)):Ze&&(H=Math.max(H,.14))}k.fake?vn("FAKE!","soft drop",!1):(Se||k.perfect&&(!q||k.mine))&&vn(Pe===3?"THUNDER!":k.perfect?"PERFECT!":Pe===2?"JUMP SMASH!":"SMASH!",Se?Math.round(k.flight.speed*3.6)+" km/h":"",!1,Pe===3)}}else if(R.kind==="land"){ie[E.winner<0?0:1]++;const k=G&&x&&x===E.hits.at(-1)&&E.winner===x.sign;if(k&&(D.play(4,x.flight.landing),Ac(4)),q){G&&Id(E.winner<0),xe(E.winner<0?[30,50,60]:60);const Se=C==="doubles";vn(k?"BOOM!":E.winner<0?"POINT!":Se?"THEIR POINT":"RIVAL POINT",k?(E.winner<0?"Point to you":"Point to them")+" · "+Math.round(x.flight.speed*3.6)+" km/h":E.why,!0,k)}else if(G&&Id(!E.call),E.call)vn(E.call,E.why,!0);else{const Se=E.hits.at(-1),Re=Se.style==="smash"?" · "+Math.round(Se.flight.speed*3.6)+" km/h winner":" · winner";vn(k?"BOOM!":"POINT!",(E.winner<0?"You":"Rival")+Re,!0,k)}}else vn(E.call,E.why,!0)}let oo=performance.now();function ao(R){var lh,hh,uh;const G=Math.max(0,Math.min($.maxFrame,(R-oo)/1e3)),q=ce?G:0;oo=R;const{fx:k,slow:Se,aids:Re}=he,Pe=C!=="watch";if(Xe.pad(),Ft.poll(),Pe&&ce){E.step(B);const ut=Tt();if(ut!==Ne&&(Ne=ut,ve=!1,ut&&ut.zone==="over"&&!de.on&&le>1&&_.tip("high","High shuttle",l==="buttons"?Hn?"Tap Smash, then hold Back or Fore.":"Press S to load a smash, then swing.":l==="swipe"?"Drag down to smash it.":"Time it well and it is smashed for you.","good")),V&&R-V.at>600&&(V=null),V&&(ut&&!ut.press||V.side&&E.waiting&&E.server===0)){const cn=V.side||(ut?gn(ut):"fore");E.press(0,cn,Ft.aim()),ut&&l==="swipe"&&ae&&!pe&&E.arm(0,ae),V.released&&ut&&E.release(0,cn,Ft.aim()),V=null}Fn()}let be=E.state(B),Ye=(Se&&!Pe?$.halfSpeed:1)*$.speed*(Pe?a.speed:1);de.on&&ce&&(de.frame(q),Ye*=de.pace(),be=E.state(B)),k&&(Ye*=E.tempo(B)*D.pace(),Pe||((lh=be.next)!=null&&lh.perfect&&be.next.motion.clip.jump&&be.shot.dt-be.age<$.slowSpan&&(Ye*=$.jumpSlow),be.shot.motion.clip.stretch&&be.age>0&&be.age<$.breath&&(Ye*=$.assist))),k||(H=0,D.clear(),x=null);const Ze=ce?q+Z:0;let He=Math.max(0,Ze-H)*Ye;H=Math.max(0,H-Ze),ce&&(Z=0);let et;for(const ut of E.events)ut.t>B-(Pe?.5:-1e-9)&&(!et||ut.t<et.t)&&(et=ut);if(et&&ce&&He>=et.t-B)if(Z=Math.max(0,He-(et.t-B))/Ye,He=Math.max(0,et.t-B),Pe){B=Math.max(B,et.t);for(const ut of E.resolve(et))Ei(ut)}else{B=et.t+1e-8;for(const ut of E.events)Math.abs(ut.t-et.t)<1e-8&&Ei(ut)}else B+=He;if(B>=E.duration){if(!Pe)Ve(se+1);else if(!Me())ee();else if(!Q){Q=!0,sM();const ut=ie[0]>ie[1];ce=!1;const cn=C==="doubles";Xe.result({title:ut?cn?"Your team takes it":"You take it":cn?"They take it":pi[s[1]]+" takes it",score:ie[0]+" – "+ie[1],line:"Longest rally "+h+" shots"+(u?" · your fastest smash "+u+" km/h":""),face:s[ut?0:1]})}}be=E.state(B);const{shot:_t,age:ft,players:zt}=be,dt=_t.style==="smash"&&ft>=0&&!be.over;g.forEach((ut,cn)=>{const{pose:Xn,h:$i}=zt[cn],dh=$i.motion.steps.land;if(k&&$i.motion.clip.jump&&j[cn]<dh&&Xn.t>=dh&&PM(),k&&ce&&Xn.t>j[cn]&&Xn.t-j[cn]<.12){const xr=$i.motion.steps.tracks.flat().find(fh=>fh.end>j[cn]&&fh.end<=Xn.t);xr&&DM(xr.type==="heel"||xr.role==="brake"||xr.type==="lower"||xr.type==="split",(Xn.root.z<0?1:.5)*($i.motion.bounce?.3:1))}j[cn]=Xn.t,ut.draw(Xn,k,$i.motion)});const qe=k&&dt?$.nudge*Math.sin($.shakeFrequency*ft)*Math.exp(-ft*$.shakeDecay):0,$t=zt[0],ht=$t.pose.t-$t.h.motion.steps.land,_n=k&&$t.h.motion.clip.jump&&ht>0&&ht<.17?$.landingPunch*Math.sin(Math.PI*ht/.17)**2:0,si=$t.h.motion.clip.lunge&&$t.h.motion.steps.tracks.flat().find(ut=>ut.type==="heel"),Zt=si?$t.pose.t-si.end:-1,Ki=k&&Zt>0&&Zt<.13?$.lungePunch*Math.sin(Math.PI*Zt/.13)**2:0,bt=_t.motion.clip.jump?1:.6;let pn=k&&dt?$.zoomPunch*bt*Math.exp(-ft*11):0,Ti=0;if(k&&be.over){const ut=Pe?1:E.call?.3:1;D.floorAge<0&&(Ti=.16*ut*Math.sin(52*be.sinceEnd)*Math.exp(-be.sinceEnd*9)),pn+=.07*Math.min(1,Math.max(0,be.sinceEnd-.25)/.9)}const on={drive:.024,clear:.018,lift:.018,block:.012,drop:.012,net:.01}[_t.style];k&&on&&ft>=0&&!be.over&&(pn+=on*Math.exp(-ft*13));const On=D.kick();O(q,$t.pose,qe*bt+Ti-_n-Ki+On.shake,pn+On.zoom,k?be.p:null);const an=Qe("streak"),ri=Pe&&k&&!de.on&&!be.over&&le>=4?le:0;ri!==+an.dataset.n&&(an.dataset.n=ri,an.hidden=!ri,ri&&(an.textContent="Rally "+ri,an.classList.toggle("hot",ri>=$.gather),an.getAnimations().forEach(ut=>{ut.cancel(),ut.play()}))),N.clear(e,t.domElement,zt[1].pose.bat.bed),N.update(He,le,be.p,k),A(be,e,k,Re);const Vf=x&&E.winner===x.sign;D.floorAge>=0?I(D.floorAge,D.origin,1.25):I(k&&be.over&&!Vf?be.sinceEnd:-1,((hh=E.hits.at(-1))==null?void 0:hh.flight.landing)??be.p,!Pe&&E.call?.5:1),Qe("count").textContent=String(le).padStart(2,"0"),Qe("score-you").textContent=ie[0],Qe("score-rival").textContent=ie[1],!Qe("call").classList.contains("big")&&B-De>$.callTime&&(Qe("call").hidden=!0),Qe("fade").style.opacity=Q?0:Math.max(0,1-(B-E.begin)/.22,(B-E.duration+.22)/.22).toFixed(2),D.render(q,G);const _s=!Pe||be.over?null:pe?E.preview(0,pe.shot,pe.aim):l==="buttons"&&Tt()?E.preview(0,ae,Ft.aim()):null;let ch=null;if(Pe){const ut=zt[0].pose,cn=At(ut.root,St[0]);(uh=g[0].group.getObjectByName("head"))==null||uh.getWorldPosition(T);const Xn=E.pending;ch=_.you(be.over&&be.sinceEnd>2?null:{x:cn.x,z:cn.z,head:T,feet:ut.legs.map($i=>At($i.spot,St[0])),mine:Xn?Xn.k===0:E.waiting&&E.server===0,between:be.over||be.age<0,footing:de.on?"":we.off(0)>=ra?"off":we.off(0)>=fa?"stretched":""}),_.score(ie,E.server%2),_.rally(le)}Pe?y.update(be,{pending:E.pending,now:B,armed:ae,faked:ve,held:ye,aim:Ft.aim(),stick:pe,target:_s&&{..._s,name:ve?"Fake drop":Ud[_s.style]},goal:de.goal(_s==null?void 0:_s.z),teach:de.teach(),waiting:E.waiting&&E.server===0,scheme:l,you:ch}):S.update(be,E,le,ie),me(zt,G,R),requestAnimationFrame(ao)}Ve(0),fe(),Lt(),Ge(),Qe("loading").hidden=!0;const U=n.get("play");n.has("learn")?await z():["singles","doubles","watch"].includes(U)?await oe(U):(await oe("watch"),Xe.show("home")),requestAnimationFrame(ao),window.rallyView={seek(R,G){G!==void 0&&G!==se&&Ve(G),B=R,H=Z=0,ce=!1,De=R},fire(R){for(const G of E.events)G.t<=R&&Ei(G)},fx(R){if(!he.fx||!Number.isInteger(R)||R<1||R>4)return 0;const G=E.state(B).p.clone();R===4&&(G.y=0);const q=D.play(R,G,G.clone().multiply({x:-.5,y:0,z:-1}),!0);return Ac(q),q},open:oe,menu:Xe,shape:we,get state(){return{mode:C,clock:B,score:[...ie],server:ge,armed:ae,faked:ve,playing:ce,matchOver:Q,pending:E.pending&&{k:E.pending.k,t:E.pending.t,serve:!!E.pending.serve,sfx:E.pending.sfx,zone:E.pending.zone,press:E.pending.press}}},get point(){return E},get playing(){return ce},get count(){return le},info:t.info.render}}WM().catch(uy);
