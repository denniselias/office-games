(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Il="170",Zf=0,yh=1,Qf=2,Gd=1,ep=2,mi=3,wi=0,Zt=1,Jt=2,ji=0,$s=1,Dc=2,Mh=3,bh=4,tp=5,ls=100,np=101,ip=102,sp=103,rp=104,op=200,ap=201,cp=202,lp=203,Uc=204,Nc=205,hp=206,up=207,dp=208,fp=209,pp=210,mp=211,gp=212,vp=213,_p=214,Fc=0,kc=1,Oc=2,nr=3,Bc=4,zc=5,Hc=6,Vc=7,Wd=0,xp=1,yp=2,Ki=0,Mp=1,bp=2,Sp=3,wp=4,Ep=5,Tp=6,Ap=7,Sh="attached",Rp="detached",Xd=300,ir=301,sr=302,Gc=303,Wc=304,ya=306,ds=1e3,qi=1001,la=1002,dn=1003,qd=1004,Br=1005,wn=1006,Jo=1007,yi=1008,Ei=1009,Yd=1010,jd=1011,to=1012,Dl=1013,fs=1014,Wn=1015,co=1016,Ul=1017,Nl=1018,rr=1020,Kd=35902,$d=1021,Jd=1022,Un=1023,Zd=1024,Qd=1025,Js=1026,or=1027,pr=1028,Fl=1029,ef=1030,kl=1031,Ol=1033,Zo=33776,Qo=33777,ea=33778,ta=33779,Xc=35840,qc=35841,Yc=35842,jc=35843,Kc=36196,$c=37492,Jc=37496,Zc=37808,Qc=37809,el=37810,tl=37811,nl=37812,il=37813,sl=37814,rl=37815,ol=37816,al=37817,cl=37818,ll=37819,hl=37820,ul=37821,na=36492,dl=36494,fl=36495,tf=36283,pl=36284,ml=36285,gl=36286,no=2300,io=2301,Da=2302,wh=2400,Eh=2401,Th=2402,Cp=2500,Lp=0,nf=1,vl=2,Pp=3200,Ip=3201,Ma=0,Dp=1,Hi="",kt="srgb",fn="srgb-linear",ba="linear",St="srgb",bs=7680,Ah=519,Up=512,Np=513,Fp=514,sf=515,kp=516,Op=517,Bp=518,zp=519,_l=35044,Rh="300 es",Mi=2e3,ha=2001;class mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ch=1234567;const Wr=Math.PI/180,ar=180/Math.PI;function Xn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function Bl(i,e){return(i%e+e)%e}function Hp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Vp(i,e,t){return i!==e?(t-i)/(e-i):0}function Xr(i,e,t){return(1-t)*i+t*e}function Gp(i,e,t,n){return Xr(i,e,1-Math.exp(-t*n))}function Wp(i,e=1){return e-Math.abs(Bl(i,e*2)-e)}function Xp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function jp(i,e){return i+Math.random()*(e-i)}function Kp(i){return i*(.5-Math.random())}function $p(i){i!==void 0&&(Ch=i);let e=Ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jp(i){return i*Wr}function Zp(i){return i*ar}function Qp(i){return(i&i-1)===0&&i!==0}function em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nm(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const zl={DEG2RAD:Wr,RAD2DEG:ar,generateUUID:Xn,clamp:Gt,euclideanModulo:Bl,mapLinear:Hp,inverseLerp:Vp,lerp:Xr,damp:Gp,pingpong:Wp,smoothstep:Xp,smootherstep:qp,randInt:Yp,randFloat:jp,randFloatSpread:Kp,seededRandom:$p,degToRad:Jp,radToDeg:Zp,isPowerOfTwo:Qp,ceilPowerOfTwo:em,floorPowerOfTwo:tm,setQuaternionFromProperEuler:nm,normalize:_t,denormalize:Gn};class Fe{constructor(e=0,t=0){Fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class it{constructor(e,t,n,s,r,o,a,c,l){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],w=s[1],M=s[4],y=s[7],k=s[2],A=s[5],I=s[8];return r[0]=o*v+a*w+c*k,r[3]=o*m+a*M+c*A,r[6]=o*g+a*y+c*I,r[1]=l*v+h*w+u*k,r[4]=l*m+h*M+u*A,r[7]=l*g+h*y+u*I,r[2]=f*v+d*w+p*k,r[5]=f*m+d*M+p*A,r[8]=f*g+d*y+p*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ua.makeScale(e,t)),this}rotate(e){return this.premultiply(Ua.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new it;function rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function im(){const i=so("canvas");return i.style.display="block",i}const Lh={};function zr(i){i in Lh||(Lh[i]=!0,console.warn(i))}function sm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function rm(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function om(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const dt={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(i.r=Zs(i.r),i.g=Zs(i.g),i.b=Zs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?ba:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ph=[.64,.33,.3,.6,.15,.06],Ih=[.2126,.7152,.0722],Dh=[.3127,.329],Uh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[fn]:{primaries:Ph,whitePoint:Dh,transfer:ba,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:Ih,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:Ph,whitePoint:Dh,transfer:St,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:Ih,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}});let Ss;class am{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ss===void 0&&(Ss=so("canvas")),Ss.width=e.width,Ss.height=e.height;const n=Ss.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=so("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cm=0;class of{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?am.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lm=0;class Wt extends mr{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=qi,s=qi,r=wn,o=yi,a=Un,c=Ei,l=Wt.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Xn(),this.name="",this.source=new of(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Xd;Wt.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,n=0,s=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,y=(d+1)/2,k=(g+1)/2,A=(h+f)/4,I=(u+v)/4,D=(p+m)/4;return M>y&&M>k?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=I/n):y>k?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=D/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=I/r,s=D/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hm extends mr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new of(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ps extends hm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class af extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class um extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let m=1-a;const g=c*f+l*d+h*p+u*v,w=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const k=Math.sqrt(M),A=Math.atan2(k,g*w);m=Math.sin(m*A)/k,a=Math.sin(a*A)/k}const y=a*w;if(c=c*m+f*y,l=l*m+d*y,h=h*m+p*y,u=u*m+v*y,m===1-a){const k=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=k,l*=k,h*=k,u*=k}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,n=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new V,Fh=new vt;class Ai{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),fo.subVectors(this.max,Er),ws.subVectors(e.a,Er),Es.subVectors(e.b,Er),Ts.subVectors(e.c,Er),Li.subVectors(Es,ws),Pi.subVectors(Ts,Es),Zi.subVectors(ws,Ts);let t=[0,-Li.z,Li.y,0,-Pi.z,Pi.y,0,-Zi.z,Zi.y,Li.z,0,-Li.x,Pi.z,0,-Pi.x,Zi.z,0,-Zi.x,-Li.y,Li.x,0,-Pi.y,Pi.x,0,-Zi.y,Zi.x,0];return!ka(t,ws,Es,Ts,fo)||(t=[1,0,0,0,1,0,0,0,1],!ka(t,ws,Es,Ts,fo))?!1:(po.crossVectors(Li,Pi),t=[po.x,po.y,po.z],ka(t,ws,Es,Ts,fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const li=[new V,new V,new V,new V,new V,new V,new V,new V],zn=new V,uo=new Ai,ws=new V,Es=new V,Ts=new V,Li=new V,Pi=new V,Zi=new V,Er=new V,fo=new V,po=new V,Qi=new V;function ka(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);const a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const dm=new Ai,Tr=new V,Oa=new V;class ni{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);const t=Tr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Oa)),this.expandByPoint(Tr.copy(e.center).sub(Oa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hi=new V,Ba=new V,mo=new V,Ii=new V,za=new V,go=new V,Ha=new V;class Sa{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ba.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(Ba);const r=e.distanceTo(t)*.5,o=-this.direction.dot(mo),a=Ii.dot(this.direction),c=-Ii.dot(mo),l=Ii.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ba).addScaledVector(mo,f),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){za.subVectors(t,e),go.subVectors(n,e),Ha.crossVectors(za,go);let o=this.direction.dot(Ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,e);const c=a*this.direction.dot(go.crossVectors(Ii,go));if(c<0)return null;const l=a*this.direction.dot(za.cross(Ii));if(l<0||c+l>o)return null;const h=-a*Ii.dot(Ha);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,p,v,m){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,v,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),o=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,p=l*h,v=l*u;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,p=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fm,e,pm)}lookAt(e,t,n){const s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Di.crossVectors(n,xn),Di.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Di.crossVectors(n,xn)),Di.normalize(),vo.crossVectors(xn,Di),s[0]=Di.x,s[4]=vo.x,s[8]=xn.x,s[1]=Di.y,s[5]=vo.y,s[9]=xn.y,s[2]=Di.z,s[6]=vo.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],w=n[3],M=n[7],y=n[11],k=n[15],A=s[0],I=s[4],D=s[8],x=s[12],b=s[1],S=s[5],_=s[9],T=s[13],E=s[2],L=s[6],N=s[10],U=s[14],z=s[3],q=s[7],de=s[11],re=s[15];return r[0]=o*A+a*b+c*E+l*z,r[4]=o*I+a*S+c*L+l*q,r[8]=o*D+a*_+c*N+l*de,r[12]=o*x+a*T+c*U+l*re,r[1]=h*A+u*b+f*E+d*z,r[5]=h*I+u*S+f*L+d*q,r[9]=h*D+u*_+f*N+d*de,r[13]=h*x+u*T+f*U+d*re,r[2]=p*A+v*b+m*E+g*z,r[6]=p*I+v*S+m*L+g*q,r[10]=p*D+v*_+m*N+g*de,r[14]=p*x+v*T+m*U+g*re,r[3]=w*A+M*b+y*E+k*z,r[7]=w*I+M*S+y*L+k*q,r[11]=w*D+M*_+y*N+k*de,r[15]=w*x+M*T+y*U+k*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15];return p*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+g*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],w=u*m*l-v*f*l+v*c*d-a*m*d-u*c*g+a*f*g,M=p*f*l-h*m*l-p*c*d+o*m*d+h*c*g-o*f*g,y=h*v*l-p*u*l+p*a*d-o*v*d-h*a*g+o*u*g,k=p*u*c-h*v*c-p*a*f+o*v*f+h*a*m-o*u*m,A=t*w+n*M+s*y+r*k;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/A;return e[0]=w*I,e[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*g-n*f*g)*I,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*g+n*c*g)*I,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*I,e[4]=M*I,e[5]=(h*m*r-p*f*r+p*s*d-t*m*d-h*s*g+t*f*g)*I,e[6]=(p*c*r-o*m*r-p*s*l+t*m*l+o*s*g-t*c*g)*I,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*I,e[8]=y*I,e[9]=(p*u*r-h*v*r-p*n*d+t*v*d+h*n*g-t*u*g)*I,e[10]=(o*v*r-p*a*r+p*n*l-t*v*l-o*n*g+t*a*g)*I,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*I,e[12]=k*I,e[13]=(h*v*s-p*u*s+p*n*f-t*v*f-h*n*m+t*u*m)*I,e[14]=(p*a*s-o*v*s-p*n*c+t*v*c+o*n*m-t*a*m)*I,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*I,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,v=o*h,m=o*u,g=a*u,w=c*l,M=c*h,y=c*u,k=n.x,A=n.y,I=n.z;return s[0]=(1-(v+g))*k,s[1]=(d+y)*k,s[2]=(p-M)*k,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(f+g))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(p+M)*I,s[9]=(m-w)*I,s[10]=(1-(f+v))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=As.set(s[0],s[1],s[2]).length();const o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);const l=1/r,h=1/o,u=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Mi){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,p;if(a===Mi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ha)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Mi){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h;let p,v;if(a===Mi)p=(o+r)*u,v=-2*u;else if(a===ha)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const As=new V,Hn=new Je,fm=new V(0,0,0),pm=new V(1,1,1),Di=new V,vo=new V,xn=new V,kh=new Je,Oh=new vt;class Fn{constructor(e=0,t=0,n=0,s=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class cf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mm=0;const Bh=new V,Rs=new vt,ui=new Je,_o=new V,Ar=new V,gm=new V,vm=new vt,zh=new V(1,0,0),Hh=new V(0,1,0),Vh=new V(0,0,1),Gh={type:"added"},_m={type:"removed"},Cs={type:"childadded",child:null},Va={type:"childremoved",child:null};class Rt extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new V,t=new Fn,n=new vt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new it}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(Hh,e)}rotateZ(e){return this.rotateOnAxis(Vh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(Hh,e)}translateZ(e){return this.translateOnAxis(Vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_o.copy(e):_o.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Ar,_o,this.up):ui.lookAt(_o,Ar,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(ui),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),Va.child=e,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Rt.DEFAULT_UP=new V(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new V,di=new V,Ga=new V,fi=new V,Ls=new V,Ps=new V,Wh=new V,Wa=new V,Xa=new V,qa=new V,Ya=new gt,ja=new gt,Ka=new gt;class Dn{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),di.subVectors(n,t),Ga.subVectors(e,t);const o=Vn.dot(Vn),a=Vn.dot(di),c=Vn.dot(Ga),l=di.dot(di),h=di.dot(Ga),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ya.setScalar(0),ja.setScalar(0),Ka.setScalar(0),Ya.fromBufferAttribute(e,t),ja.fromBufferAttribute(e,n),Ka.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ya,r.x),o.addScaledVector(ja,r.y),o.addScaledVector(Ka,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),di.subVectors(e,t),Vn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Vn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Dn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ls.subVectors(s,n),Ps.subVectors(r,n),Wa.subVectors(e,n);const c=Ls.dot(Wa),l=Ps.dot(Wa);if(c<=0&&l<=0)return t.copy(n);Xa.subVectors(e,s);const h=Ls.dot(Xa),u=Ps.dot(Xa);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ls,o);qa.subVectors(e,r);const d=Ls.dot(qa),p=Ps.dot(qa);if(p>=0&&d<=p)return t.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ps,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Wh.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Wh,a);const g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(Ls,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},xo={h:0,s:0,l:0};function $a(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Bl(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$a(o,r,e+1/3),this.g=$a(o,r,e),this.b=$a(o,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return dt.fromWorkingColorSpace(tn.copy(this),e),Math.round(Gt(tn.r*255,0,255))*65536+Math.round(Gt(tn.g*255,0,255))*256+Math.round(Gt(tn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(tn.copy(this),t);const n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=kt){dt.fromWorkingColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,s=tn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(xo);const n=Xr(Ui.h,xo.h,t),s=Xr(Ui.s,xo.s,t),r=Xr(Ui.l,xo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new qe;qe.NAMES=lf;let xm=0;class En extends mr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Xn(),this.name="",this.blending=$s,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Nc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uc&&(n.blendSrc=this.blendSrc),this.blendDst!==Nc&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pt extends En{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new V,yo=new Fe;class Ut{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}}class hf extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class uf extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ym=0;const Rn=new Je,Ja=new Rt,Is=new V,yn=new Ai,Rr=new Ai,jt=new V;class It extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rf(e)?uf:hf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Ja.lookAt(e),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(yn.min,Rr.min),yn.expandByPoint(jt),jt.addVectors(yn.max,Rr.max),yn.expandByPoint(jt)):(yn.expandByPoint(Rr.min),yn.expandByPoint(Rr.max))}yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jt.fromBufferAttribute(a,l),c&&(Is.fromBufferAttribute(e,l),jt.add(Is)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new V,c[D]=new V;const l=new V,h=new V,u=new V,f=new Fe,d=new Fe,p=new Fe,v=new V,m=new V;function g(D,x,b){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,x),p.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const S=1/(d.x*p.y-p.x*d.y);isFinite(S)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(S),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(S),a[D].add(v),a[x].add(v),a[b].add(v),c[D].add(m),c[x].add(m),c[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,x=w.length;D<x;++D){const b=w[D],S=b.start,_=b.count;for(let T=S,E=S+_;T<E;T+=3)g(e.getX(T+0),e.getX(T+1),e.getX(T+2))}const M=new V,y=new V,k=new V,A=new V;function I(D){k.fromBufferAttribute(s,D),A.copy(k);const x=a[D];M.copy(x),M.sub(k.multiplyScalar(k.dot(x))).normalize(),y.crossVectors(A,x);const S=y.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,S)}for(let D=0,x=w.length;D<x;++D){const b=w[D],S=b.start,_=b.count;for(let T=S,E=S+_;T<E;T+=3)I(e.getX(T+0)),I(e.getX(T+1)),I(e.getX(T+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Ut(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xh=new Je,es=new Sa,Mo=new ni,qh=new V,bo=new V,So=new V,wo=new V,Za=new V,Eo=new V,Yh=new V,To=new V;class pt extends Rt{constructor(e=new It,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Za.fromBufferAttribute(u,e),o?Eo.addScaledVector(Za,h):Eo.addScaledVector(Za.sub(t),h))}t.add(Eo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Mo.containsPoint(es.origin)===!1&&(es.intersectSphere(Mo,qh)===null||es.origin.distanceToSquared(qh)>(e.far-e.near)**2))&&(Xh.copy(r).invert(),es.copy(e.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,k=M;y<k;y+=3){const A=a.getX(y),I=a.getX(y+1),D=a.getX(y+2);s=Ao(this,g,e,n,l,h,u,A,I,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const w=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Ao(this,o,e,n,l,h,u,w,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,k=M;y<k;y+=3){const A=y,I=y+1,D=y+2;s=Ao(this,g,e,n,l,h,u,A,I,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const w=m,M=m+1,y=m+2;s=Ao(this,o,e,n,l,h,u,w,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Mm(i,e,t,n,s,r,o,a){let c;if(e.side===Zt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===wi,a),c===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(To);return l<t.near||l>t.far?null:{distance:l,point:To.clone(),object:i}}function Ao(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,bo),i.getVertexPosition(c,So),i.getVertexPosition(l,wo);const h=Mm(i,e,t,n,bo,So,wo,Yh);if(h){const u=new V;Dn.getBarycoord(Yh,bo,So,wo,u),s&&(h.uv=Dn.getInterpolatedAttribute(s,a,c,l,u,new Fe)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,a,c,l,u,new Fe)),o&&(h.normal=Dn.getInterpolatedAttribute(o,a,c,l,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new V,materialIndex:0};Dn.getNormal(bo,So,wo,f.normal),h.face=f,h.barycoord=u}return h}class vs extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function p(v,m,g,w,M,y,k,A,I,D,x){const b=y/I,S=k/D,_=y/2,T=k/2,E=A/2,L=I+1,N=D+1;let U=0,z=0;const q=new V;for(let de=0;de<N;de++){const re=de*S-T;for(let pe=0;pe<L;pe++){const Te=pe*b-_;q[v]=Te*w,q[m]=re*M,q[g]=E,l.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=A>0?1:-1,h.push(q.x,q.y,q.z),u.push(pe/I),u.push(1-de/D),U+=1}}for(let de=0;de<D;de++)for(let re=0;re<I;re++){const pe=f+re+L*de,Te=f+re+L*(de+1),W=f+(re+1)+L*(de+1),se=f+(re+1)+L*de;c.push(pe,Te,se),c.push(Te,W,se),z+=6}a.addGroup(d,z,x),d+=z,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function cr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function un(i){const e={};for(let t=0;t<i.length;t++){const n=cr(i[t]);for(const s in n)e[s]=n[s]}return e}function bm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function df(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Sm={clone:cr,merge:un};var wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends En{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ff extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new V,jh=new Fe,Kh=new Fe;class on extends ff{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,jh,Kh),t.subVectors(Kh,jh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ds=-90,Us=1;class Tm extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Ds,Us,e,t);s.layers=this.layers,this.add(s);const r=new on(Ds,Us,e,t);r.layers=this.layers,this.add(r);const o=new on(Ds,Us,e,t);o.layers=this.layers,this.add(o);const a=new on(Ds,Us,e,t);a.layers=this.layers,this.add(a);const c=new on(Ds,Us,e,t);c.layers=this.layers,this.add(c);const l=new on(Ds,Us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class pf extends Wt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ir,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Am extends ps{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vs(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:ji});r.uniforms.tEquirect.value=t;const o=new pt(s,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=wn),new Tm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Qa=new V,Rm=new V,Cm=new it;class os{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Qa.subVectors(n,t).cross(Rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Cm.getNormalMatrix(e),s=this.coplanarPoint(Qa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new ni,Ro=new V;class Hl{constructor(e=new os,t=new os,n=new os,s=new os,r=new os,o=new os){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],v=s[10],m=s[11],g=s[12],w=s[13],M=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,m-d,y-g).normalize(),n[1].setComponents(c+r,f+l,m+d,y+g).normalize(),n[2].setComponents(c+o,f+h,m+p,y+w).normalize(),n[3].setComponents(c-o,f-h,m-p,y-w).normalize(),n[4].setComponents(c-a,f-u,m-v,y-M).normalize(),t===Mi)n[5].setComponents(c+a,f+u,m+v,y+M).normalize();else if(t===ha)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ro.x=s.normal.x>0?e.max.x:e.min.x,Ro.y=s.normal.y>0?e.max.y:e.min.y,Ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lm(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Tn extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const w=g*f-o;for(let M=0;M<l;M++){const y=M*u-r;p.push(y,-w,0),v.push(0,0,1),m.push(M/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let w=0;w<a;w++){const M=w+l*g,y=w+l*(g+1),k=w+1+l*(g+1),A=w+1+l*g;d.push(M,y,A),d.push(y,k,A)}this.setIndex(d),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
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
#endif`,C0=`struct PhysicalMaterial {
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
}`,L0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,H0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mg=`float getShadowMask() {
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
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,Yg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,$g=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Qg=`#define PHONG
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
}`,e1=`#define STANDARD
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
}`,t1=`#define STANDARD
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
}`,n1=`#define TOON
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
}`,i1=`#define TOON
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
}`,s1=`uniform float size;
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,a1=`uniform vec3 color;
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
}`,c1=`uniform float rotation;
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
}`,l1=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Pm,alphahash_pars_fragment:Im,alphamap_fragment:Dm,alphamap_pars_fragment:Um,alphatest_fragment:Nm,alphatest_pars_fragment:Fm,aomap_fragment:km,aomap_pars_fragment:Om,batching_pars_vertex:Bm,batching_vertex:zm,begin_vertex:Hm,beginnormal_vertex:Vm,bsdfs:Gm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Km,color_fragment:$m,color_pars_fragment:Jm,color_pars_vertex:Zm,color_vertex:Qm,common:e0,cube_uv_reflection_fragment:t0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:o0,colorspace_fragment:a0,colorspace_pars_fragment:c0,envmap_fragment:l0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:S0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:v0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:x0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:M0,lights_pars_begin:b0,lights_toon_fragment:w0,lights_toon_pars_fragment:E0,lights_phong_fragment:T0,lights_phong_pars_fragment:A0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:L0,lights_fragment_maps:P0,lights_fragment_end:I0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:F0,map_fragment:k0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:z0,metalnessmap_fragment:H0,metalnessmap_pars_fragment:V0,morphinstance_vertex:G0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:j0,normal_fragment_maps:K0,normal_pars_fragment:$0,normal_pars_vertex:J0,normal_vertex:Z0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:ng,iridescence_pars_fragment:ig,opaque_fragment:sg,packing:rg,premultiplied_alpha_fragment:og,project_vertex:ag,dithering_fragment:cg,dithering_pars_fragment:lg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:fg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:vg,skinning_vertex:_g,skinnormal_vertex:xg,specularmap_fragment:yg,specularmap_pars_fragment:Mg,tonemapping_fragment:bg,tonemapping_pars_fragment:Sg,transmission_fragment:wg,transmission_pars_fragment:Eg,uv_pars_fragment:Tg,uv_pars_vertex:Ag,uv_vertex:Rg,worldpos_vertex:Cg,background_vert:Lg,background_frag:Pg,backgroundCube_vert:Ig,backgroundCube_frag:Dg,cube_vert:Ug,cube_frag:Ng,depth_vert:Fg,depth_frag:kg,distanceRGBA_vert:Og,distanceRGBA_frag:Bg,equirect_vert:zg,equirect_frag:Hg,linedashed_vert:Vg,linedashed_frag:Gg,meshbasic_vert:Wg,meshbasic_frag:Xg,meshlambert_vert:qg,meshlambert_frag:Yg,meshmatcap_vert:jg,meshmatcap_frag:Kg,meshnormal_vert:$g,meshnormal_frag:Jg,meshphong_vert:Zg,meshphong_frag:Qg,meshphysical_vert:e1,meshphysical_frag:t1,meshtoon_vert:n1,meshtoon_frag:i1,points_vert:s1,points_frag:r1,shadow_vert:o1,shadow_frag:a1,sprite_vert:c1,sprite_frag:l1},Oe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Zn={basic:{uniforms:un([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:un([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:un([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:un([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:un([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:un([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:un([Oe.points,Oe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:un([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:un([Oe.common,Oe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:un([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:un([Oe.sprite,Oe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:un([Oe.common,Oe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:un([Oe.lights,Oe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Zn.physical={uniforms:un([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Co={r:0,b:0,g:0},ns=new Fn,h1=new Je;function u1(i,e,t,n,s,r,o){const a=new qe(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function v(w){let M=!1;const y=p(w);y===null?g(a,c):y&&y.isColor&&(g(y,1),M=!0);const k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){const y=p(M);y&&(y.isCubeTexture||y.mapping===ya)?(h===void 0&&(h=new pt(new vs(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:cr(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ns.copy(M.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(ns)),h.material.toneMapped=dt.getTransfer(y.colorSpace)!==St,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new pt(new Tn(2,2),new Ti({name:"BackgroundMaterial",uniforms:cr(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=dt.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function g(w,M){w.getRGB(Co,df(i)),n.buffers.color.setClear(Co.r,Co.g,Co.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,g(a,c)},render:v,addToRenderList:m}}function d1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,S,_,T,E){let L=!1;const N=u(T,_,S);r!==N&&(r=N,l(r.object)),L=d(b,T,_,E),L&&p(b,T,_,E),E!==null&&e.update(E,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(b,S,_,T),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,S,_){const T=_.wireframe===!0;let E=n[b.id];E===void 0&&(E={},n[b.id]=E);let L=E[S.id];L===void 0&&(L={},E[S.id]=L);let N=L[T];return N===void 0&&(N=f(c()),L[T]=N),N}function f(b){const S=[],_=[],T=[];for(let E=0;E<t;E++)S[E]=0,_[E]=0,T[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:_,attributeDivisors:T,object:b,attributes:{},index:null}}function d(b,S,_,T){const E=r.attributes,L=S.attributes;let N=0;const U=_.getAttributes();for(const z in U)if(U[z].location>=0){const de=E[z];let re=L[z];if(re===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),de===void 0||de.attribute!==re||re&&de.data!==re.data)return!0;N++}return r.attributesNum!==N||r.index!==T}function p(b,S,_,T){const E={},L=S.attributes;let N=0;const U=_.getAttributes();for(const z in U)if(U[z].location>=0){let de=L[z];de===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(de=b.instanceColor));const re={};re.attribute=de,de&&de.data&&(re.data=de.data),E[z]=re,N++}r.attributes=E,r.attributesNum=N,r.index=T}function v(){const b=r.newAttributes;for(let S=0,_=b.length;S<_;S++)b[S]=0}function m(b){g(b,0)}function g(b,S){const _=r.newAttributes,T=r.enabledAttributes,E=r.attributeDivisors;_[b]=1,T[b]===0&&(i.enableVertexAttribArray(b),T[b]=1),E[b]!==S&&(i.vertexAttribDivisor(b,S),E[b]=S)}function w(){const b=r.newAttributes,S=r.enabledAttributes;for(let _=0,T=S.length;_<T;_++)S[_]!==b[_]&&(i.disableVertexAttribArray(_),S[_]=0)}function M(b,S,_,T,E,L,N){N===!0?i.vertexAttribIPointer(b,S,_,E,L):i.vertexAttribPointer(b,S,_,T,E,L)}function y(b,S,_,T){v();const E=T.attributes,L=_.getAttributes(),N=S.defaultAttributeValues;for(const U in L){const z=L[U];if(z.location>=0){let q=E[U];if(q===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){const de=q.normalized,re=q.itemSize,pe=e.get(q);if(pe===void 0)continue;const Te=pe.buffer,W=pe.type,se=pe.bytesPerElement,ne=W===i.INT||W===i.UNSIGNED_INT||q.gpuType===Dl;if(q.isInterleavedBufferAttribute){const $=q.data,xe=$.stride,Pe=q.offset;if($.isInstancedInterleavedBuffer){for(let Q=0;Q<z.locationSize;Q++)g(z.location+Q,$.meshPerAttribute);b.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Q=0;Q<z.locationSize;Q++)m(z.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Q=0;Q<z.locationSize;Q++)M(z.location+Q,re/z.locationSize,W,de,xe*se,(Pe+re/z.locationSize*Q)*se,ne)}else{if(q.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)g(z.location+$,q.meshPerAttribute);b.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let $=0;$<z.locationSize;$++)m(z.location+$);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let $=0;$<z.locationSize;$++)M(z.location+$,re/z.locationSize,W,de,re*se,re/z.locationSize*$*se,ne)}}else if(N!==void 0){const de=N[U];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(z.location,de);break;case 3:i.vertexAttrib3fv(z.location,de);break;case 4:i.vertexAttrib4fv(z.location,de);break;default:i.vertexAttrib1fv(z.location,de)}}}}w()}function k(){D();for(const b in n){const S=n[b];for(const _ in S){const T=S[_];for(const E in T)h(T[E].object),delete T[E];delete S[_]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const S=n[b.id];for(const _ in S){const T=S[_];for(const E in T)h(T[E].object),delete T[E];delete S[_]}delete n[b.id]}function I(b){for(const S in n){const _=n[S];if(_[b.id]===void 0)continue;const T=_[b.id];for(const E in T)h(T[E].object),delete T[E];delete _[b.id]}}function D(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:x,dispose:k,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function f1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function p1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Un&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const D=I===co&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Ei&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Wn&&!D)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=p>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:k,maxSamples:A}}function m1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new os,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const w=r?0:n,M=w*4;let y=g.clippingState||null;c.value=y,y=h(p,f,M,d);for(let k=0;k!==M;++k)y[k]=t[k];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,p!==!0||m===null){const g=d+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function g1(i){let e=new WeakMap;function t(o,a){return a===Gc?o.mapping=ir:a===Wc&&(o.mapping=sr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Gc||a===Wc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Am(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Vl extends ff{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qs=4,$h=[.125,.215,.35,.446,.526,.582],hs=20,ec=new Vl,Jh=new qe;let tc=null,nc=0,ic=0,sc=!1;const as=(1+Math.sqrt(5))/2,Ns=1/as,Zh=[new V(-as,Ns,0),new V(as,Ns,0),new V(-Ns,0,as),new V(Ns,0,as),new V(0,as,-Ns),new V(0,as,Ns),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class Qh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,e.scissorTest=!1,Lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:co,format:Un,colorSpace:fn,depthBuffer:!1},s=eu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v1(r)),this._blurMaterial=_1(r,e,t)}return s}_compileMaterial(e){const t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,n,s){const a=new on(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Jh),h.toneMapping=Ki,h.autoClear=!1;const d=new Pt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),p=new pt(new vs,d);let v=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(Jh),v=!0);for(let g=0;g<6;g++){const w=g%3;w===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):w===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));const M=this._cubeSize;Lo(s,w*M,g>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ir||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Lo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ec)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zh[(s-r-1)%Zh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new pt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hs-1),v=r/p,m=isFinite(r)?1+Math.floor(h*v):hs;m>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);const g=[];let w=0;for(let I=0;I<hs;++I){const D=I/v,x=Math.exp(-D*D/2);g.push(x),I===0?w+=x:I<m&&(w+=2*x)}for(let I=0;I<g.length;I++)g[I]=g[I]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;const y=this._sizeLods[s],k=3*y*(s>M-qs?s-M+qs:0),A=4*(this._cubeSize-y);Lo(t,k,A,3*y,2*y),c.setRenderTarget(t),c.render(u,ec)}}function v1(i){const e=[],t=[],n=[];let s=i;const r=i-qs+1+$h.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-qs?c=$h[o-i+qs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,m=2,g=1,w=new Float32Array(v*p*d),M=new Float32Array(m*p*d),y=new Float32Array(g*p*d);for(let A=0;A<d;A++){const I=A%3*2/3-1,D=A>2?0:-1,x=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];w.set(x,v*p*A),M.set(f,m*p*A);const b=[A,A,A,A,A,A];y.set(b,g*p*A)}const k=new It;k.setAttribute("position",new Ut(w,v)),k.setAttribute("uv",new Ut(M,m)),k.setAttribute("faceIndex",new Ut(y,g)),e.push(k),s>qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function eu(i,e,t){const n=new ps(i,e,t);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _1(i,e,t){const n=new Float32Array(hs),s=new V(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function tu(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function nu(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Gl(){return`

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
	`}function x1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Gc||c===Wc,h=c===ir||c===sr;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Qh(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Qh(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function y1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M1(i,e,t,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let m=0,g=v.length;m<g;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const v=d[p];for(let m=0,g=v.length;m<g;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const w=d.array;v=d.version;for(let M=0,y=w.length;M<y;M+=3){const k=w[M+0],A=w[M+1],I=w[M+2];f.push(k,A,A,I,I,k)}}else if(p!==void 0){const w=p.array;v=p.version;for(let M=0,y=w.length/3-1;M<y;M+=3){const k=M+0,A=M+1,I=M+2;f.push(k,A,A,I,I,k)}}else return;const m=new(rf(f)?uf:hf)(f,1);m.version=v;const g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function b1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,n,1)}function u(f,d,p,v){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let g=0;for(let w=0;w<p;w++)g+=d[w]*v[w];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function S1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function w1(i,e,t){const n=new WeakMap,s=new gt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let x=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,k=1;y>e.maxTextureSize&&(k=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const A=new Float32Array(y*k*4*u),I=new af(A,y,k,u);I.type=Wn,I.needsUpdate=!0;const D=M*4;for(let b=0;b<u;b++){const S=m[b],_=g[b],T=w[b],E=y*k*4*b;for(let L=0;L<S.count;L++){const N=L*D;d===!0&&(s.fromBufferAttribute(S,L),A[E+N+0]=s.x,A[E+N+1]=s.y,A[E+N+2]=s.z,A[E+N+3]=0),p===!0&&(s.fromBufferAttribute(_,L),A[E+N+4]=s.x,A[E+N+5]=s.y,A[E+N+6]=s.z,A[E+N+7]=0),v===!0&&(s.fromBufferAttribute(T,L),A[E+N+8]=s.x,A[E+N+9]=s.y,A[E+N+10]=s.z,A[E+N+11]=T.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new Fe(y,k)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function E1(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class gf extends Wt{constructor(e,t,n,s,r,o,a,c,l,h=Js){if(h!==Js&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Js&&(n=fs),n===void 0&&h===or&&(n=rr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const vf=new Wt,iu=new gf(1,1),_f=new af,xf=new um,yf=new pf,su=[],ru=[],ou=new Float32Array(16),au=new Float32Array(9),cu=new Float32Array(4);function gr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wa(i,e){let t=ru[e];t===void 0&&(t=new Int32Array(e),ru[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function T1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function A1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function R1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function C1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function L1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;cu.set(n),i.uniformMatrix2fv(this.addr,!1,cu),qt(t,n)}}function P1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;au.set(n),i.uniformMatrix3fv(this.addr,!1,au),qt(t,n)}}function I1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,!1,ou),qt(t,n)}}function D1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function N1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function F1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function k1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function B1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function H1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(iu.compareFunction=sf,r=iu):r=vf,t.setTexture2D(e||r,s)}function V1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xf,s)}function G1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yf,s)}function W1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_f,s)}function X1(i){switch(i){case 5126:return T1;case 35664:return A1;case 35665:return R1;case 35666:return C1;case 35674:return L1;case 35675:return P1;case 35676:return I1;case 5124:case 35670:return D1;case 35667:case 35671:return U1;case 35668:case 35672:return N1;case 35669:case 35673:return F1;case 5125:return k1;case 36294:return O1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return W1}}function q1(i,e){i.uniform1fv(this.addr,e)}function Y1(i,e){const t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function j1(i,e){const t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function K1(i,e){const t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function $1(i,e){const t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J1(i,e){const t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Z1(i,e){const t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q1(i,e){i.uniform1iv(this.addr,e)}function ev(i,e){i.uniform2iv(this.addr,e)}function tv(i,e){i.uniform3iv(this.addr,e)}function nv(i,e){i.uniform4iv(this.addr,e)}function iv(i,e){i.uniform1uiv(this.addr,e)}function sv(i,e){i.uniform2uiv(this.addr,e)}function rv(i,e){i.uniform3uiv(this.addr,e)}function ov(i,e){i.uniform4uiv(this.addr,e)}function av(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vf,r[o])}function cv(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xf,r[o])}function lv(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||yf,r[o])}function hv(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_f,r[o])}function uv(i){switch(i){case 5126:return q1;case 35664:return Y1;case 35665:return j1;case 35666:return K1;case 35674:return $1;case 35675:return J1;case 35676:return Z1;case 5124:case 35670:return Q1;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return hv}}class dv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X1(t.type)}}class fv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}}class pv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function lu(i,e){i.seq.push(e),i.map[e.id]=e}function mv(i,e,t){const n=i.name,s=n.length;for(rc.lastIndex=0;;){const r=rc.exec(n),o=rc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lu(t,l===void 0?new dv(a,i,e):new fv(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new pv(a),lu(t,u)),t=u}}}class ia{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);mv(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function hu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const gv=37297;let vv=0;function _v(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const uu=new it;function xv(i){dt._getMatrix(uu,dt.workingColorSpace,i);const e=`mat3( ${uu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function du(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_v(i.getShaderSource(e),o)}else return s}function yv(i,e){const t=xv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mv(i,e){let t;switch(e){case Mp:t="Linear";break;case bp:t="Reinhard";break;case Sp:t="Cineon";break;case wp:t="ACESFilmic";break;case Tp:t="AgX";break;case Ap:t="Neutral";break;case Ep:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Po=new V;function bv(){dt.getLuminanceCoefficients(Po);const i=Po.x.toFixed(4),e=Po.y.toFixed(4),t=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function wv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ev(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Hr(i){return i!==""}function fu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(i){return i.replace(Tv,Rv)}const Av=new Map;function Rv(i,e){let t=rt[e];if(t===void 0){const n=Av.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xl(t)}const Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(Cv,Lv)}function Lv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Pv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ep?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Iv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ir:case sr:e="ENVMAP_TYPE_CUBE";break;case ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case sr:e="ENVMAP_MODE_REFRACTION";break}return e}function Uv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wd:e="ENVMAP_BLENDING_MULTIPLY";break;case xp:e="ENVMAP_BLENDING_MIX";break;case yp:e="ENVMAP_BLENDING_ADD";break}return e}function Nv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fv(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Pv(t),l=Iv(t),h=Dv(t),u=Uv(t),f=Nv(t),d=Sv(t),p=wv(r),v=s.createProgram();let m,g,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Hr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Hr).join(`
`),g.length>0&&(g+=`
`)):(m=[gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),g=[gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,yv("linearToOutputTexel",t.outputColorSpace),bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),o=xl(o),o=fu(o,t),o=pu(o,t),a=xl(a),a=fu(a,t),a=pu(a,t),o=mu(o),a=mu(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=w+m+o,y=w+g+a,k=hu(s,s.VERTEX_SHADER,M),A=hu(s,s.FRAGMENT_SHADER,y);s.attachShader(v,k),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(S){if(i.debug.checkShaderErrors){const _=s.getProgramInfoLog(v).trim(),T=s.getShaderInfoLog(k).trim(),E=s.getShaderInfoLog(A).trim();let L=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,k,A);else{const U=du(s,k,"vertex"),z=du(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+_+`
`+U+`
`+z)}else _!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_):(T===""||E==="")&&(N=!1);N&&(S.diagnostics={runnable:L,programLog:_,vertexShader:{log:T,prefix:m},fragmentShader:{log:E,prefix:g}})}s.deleteShader(k),s.deleteShader(A),D=new ia(s,v),x=Ev(s,v)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let x;this.getAttributes=function(){return x===void 0&&I(this),x};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,gv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=k,this.fragmentShader=A,this}let kv=0;class Ov{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Bv(e),t.set(e,n)),n}}class Bv{constructor(e){this.id=kv++,this.code=e,this.usedTimes=0}}function zv(i,e,t,n,s,r,o){const a=new cf,c=new Ov,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,S,_,T){const E=_.fog,L=T.geometry,N=x.isMeshStandardMaterial?_.environment:null,U=(x.isMeshStandardMaterial?t:e).get(x.envMap||N),z=U&&U.mapping===ya?U.image.height:null,q=p[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const de=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,re=de!==void 0?de.length:0;let pe=0;L.morphAttributes.position!==void 0&&(pe=1),L.morphAttributes.normal!==void 0&&(pe=2),L.morphAttributes.color!==void 0&&(pe=3);let Te,W,se,ne;if(q){const Ze=Zn[q];Te=Ze.vertexShader,W=Ze.fragmentShader}else Te=x.vertexShader,W=x.fragmentShader,c.update(x),se=c.getVertexShaderID(x),ne=c.getFragmentShaderID(x);const $=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Pe=T.isInstancedMesh===!0,Q=T.isBatchedMesh===!0,fe=!!x.map,be=!!x.matcap,ve=!!U,H=!!x.aoMap,Ne=!!x.lightMap,_e=!!x.bumpMap,De=!!x.normalMap,Se=!!x.displacementMap,He=!!x.emissiveMap,Re=!!x.metalnessMap,O=!!x.roughnessMap,C=x.anisotropy>0,te=x.clearcoat>0,ge=x.dispersion>0,Me=x.iridescence>0,me=x.sheen>0,Ce=x.transmission>0,Ie=C&&!!x.anisotropyMap,Ue=te&&!!x.clearcoatMap,Ye=te&&!!x.clearcoatNormalMap,P=te&&!!x.clearcoatRoughnessMap,G=Me&&!!x.iridescenceMap,X=Me&&!!x.iridescenceThicknessMap,j=me&&!!x.sheenColorMap,ee=me&&!!x.sheenRoughnessMap,we=!!x.specularMap,he=!!x.specularColorMap,Ae=!!x.specularIntensityMap,B=Ce&&!!x.transmissionMap,ae=Ce&&!!x.thicknessMap,Z=!!x.gradientMap,ue=!!x.alphaMap,ye=x.alphaTest>0,Le=!!x.alphaHash,Ge=!!x.extensions;let Qe=Ki;x.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Qe=i.toneMapping);const ht={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:W,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Q,batchingColor:Q&&T._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&T.instanceColor!==null,instancingMorph:Pe&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:fn,alphaToCoverage:!!x.alphaToCoverage,map:fe,matcap:be,envMap:ve,envMapMode:ve&&U.mapping,envMapCubeUVHeight:z,aoMap:H,lightMap:Ne,bumpMap:_e,normalMap:De,displacementMap:f&&Se,emissiveMap:He,normalMapObjectSpace:De&&x.normalMapType===Dp,normalMapTangentSpace:De&&x.normalMapType===Ma,metalnessMap:Re,roughnessMap:O,anisotropy:C,anisotropyMap:Ie,clearcoat:te,clearcoatMap:Ue,clearcoatNormalMap:Ye,clearcoatRoughnessMap:P,dispersion:ge,iridescence:Me,iridescenceMap:G,iridescenceThicknessMap:X,sheen:me,sheenColorMap:j,sheenRoughnessMap:ee,specularMap:we,specularColorMap:he,specularIntensityMap:Ae,transmission:Ce,transmissionMap:B,thicknessMap:ae,gradientMap:Z,opaque:x.transparent===!1&&x.blending===$s&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:ye,alphaHash:Le,combine:x.combine,mapUv:fe&&v(x.map.channel),aoMapUv:H&&v(x.aoMap.channel),lightMapUv:Ne&&v(x.lightMap.channel),bumpMapUv:_e&&v(x.bumpMap.channel),normalMapUv:De&&v(x.normalMap.channel),displacementMapUv:Se&&v(x.displacementMap.channel),emissiveMapUv:He&&v(x.emissiveMap.channel),metalnessMapUv:Re&&v(x.metalnessMap.channel),roughnessMapUv:O&&v(x.roughnessMap.channel),anisotropyMapUv:Ie&&v(x.anisotropyMap.channel),clearcoatMapUv:Ue&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:X&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:j&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&v(x.sheenRoughnessMap.channel),specularMapUv:we&&v(x.specularMap.channel),specularColorMapUv:he&&v(x.specularColorMap.channel),specularIntensityMapUv:Ae&&v(x.specularIntensityMap.channel),transmissionMapUv:B&&v(x.transmissionMap.channel),thicknessMapUv:ae&&v(x.thicknessMap.channel),alphaMapUv:ue&&v(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(De||C),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(fe||ue),fog:!!E,useFog:x.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:xe,skinning:T.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:fe&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jt,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ge&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&x.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function g(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const S in x.defines)b.push(S),b.push(x.defines[S]);return x.isRawShaderMaterial===!1&&(w(b,x),M(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function w(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function M(x,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){const b=p[x.type];let S;if(b){const _=Zn[b];S=Sm.clone(_.uniforms)}else S=x.uniforms;return S}function k(x,b){let S;for(let _=0,T=h.length;_<T;_++){const E=h[_];if(E.cacheKey===b){S=E,++S.usedTimes;break}}return S===void 0&&(S=new Fv(i,b,x,r),h.push(S)),S}function A(x){if(--x.usedTimes===0){const b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),x.destroy()}}function I(x){c.remove(x)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:k,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:D}}function Hv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _u(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,p,v,m){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:m},i[e]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=v,g.group=m),e++,g}function a(u,f,d,p,v,m){const g=o(u,f,d,p,v,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(u,f,d,p,v,m){const g=o(u,f,d,p,v,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function l(u,f){t.length>1&&t.sort(u||Vv),n.length>1&&n.sort(f||vu),s.length>1&&s.sort(f||vu)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Gv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new _u,i.set(n,[o])):s>=r.length?(o=new _u,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new qe};break;case"SpotLight":t={position:new V,direction:new V,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Xv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let qv=0;function Yv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jv(i){const e=new Wv,t=Xv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);const s=new V,r=new Je,o=new Je;function a(l){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,w=0,M=0,y=0,k=0,A=0,I=0;l.sort(Yv);for(let x=0,b=l.length;x<b;x++){const S=l[x],_=S.color,T=S.intensity,E=S.distance,L=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=_.r*T,u+=_.g*T,f+=_.b*T;else if(S.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(S.sh.coefficients[N],T);I++}else if(S.isDirectionalLight){const N=e.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const U=S.shadow,z=t.get(S);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=S.shadow.matrix,w++}n.directional[d]=N,d++}else if(S.isSpotLight){const N=e.get(S);N.position.setFromMatrixPosition(S.matrixWorld),N.color.copy(_).multiplyScalar(T),N.distance=E,N.coneCos=Math.cos(S.angle),N.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),N.decay=S.decay,n.spot[v]=N;const U=S.shadow;if(S.map&&(n.spotLightMap[k]=S.map,k++,U.updateMatrices(S),S.castShadow&&A++),n.spotLightMatrix[v]=U.matrix,S.castShadow){const z=t.get(S);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=L,y++}v++}else if(S.isRectAreaLight){const N=e.get(S);N.color.copy(_).multiplyScalar(T),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=N,m++}else if(S.isPointLight){const N=e.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),N.distance=S.distance,N.decay=S.decay,S.castShadow){const U=S.shadow,z=t.get(S);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,z.shadowCameraNear=U.camera.near,z.shadowCameraFar=U.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=S.shadow.matrix,M++}n.point[p]=N,p++}else if(S.isHemisphereLight){const N=e.get(S);N.skyColor.copy(S.color).multiplyScalar(T),N.groundColor.copy(S.groundColor).multiplyScalar(T),n.hemi[g]=N,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==d||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==g||D.numDirectionalShadows!==w||D.numPointShadows!==M||D.numSpotShadows!==y||D.numSpotMaps!==k||D.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+k-A,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,D.directionalLength=d,D.pointLength=p,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=g,D.numDirectionalShadows=w,D.numPointShadows=M,D.numSpotShadows=y,D.numSpotMaps=k,D.numLightProbes=I,n.version=qv++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0;const m=h.matrixWorldInverse;for(let g=0,w=l.length;g<w;g++){const M=l[g];if(M.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function xu(i){const e=new jv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Kv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new xu(i),e.set(s,[a])):r>=o.length?(a=new xu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class $v extends En{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jv extends En{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`;function e_(i,e,t){let n=new Hl;const s=new Fe,r=new Fe,o=new gt,a=new $v({depthPacking:Ip}),c=new Jv,l={},h=t.maxTextureSize,u={[wi]:Zt,[Zt]:wi,[Jt]:Jt},f=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Zv,fragmentShader:Qv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new It;p.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let g=this.type;this.render=function(A,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const x=i.getRenderTarget(),b=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),_=i.state;_.setBlending(ji),_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);const T=g!==mi&&this.type===mi,E=g===mi&&this.type!==mi;for(let L=0,N=A.length;L<N;L++){const U=A[L],z=U.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const q=z.getFrameExtents();if(s.multiply(q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,z.mapSize.y=r.y)),z.map===null||T===!0||E===!0){const re=this.type!==mi?{minFilter:dn,magFilter:dn}:{};z.map!==null&&z.map.dispose(),z.map=new ps(s.x,s.y,re),z.map.texture.name=U.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const de=z.getViewportCount();for(let re=0;re<de;re++){const pe=z.getViewport(re);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),_.viewport(o),z.updateMatrices(U,re),n=z.getFrustum(),y(I,D,z.camera,U,this.type)}z.isPointLightShadow!==!0&&this.type===mi&&w(z,D),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(x,b,S)};function w(A,I){const D=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ps(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,D,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,D,d,v,null)}function M(A,I,D,x){let b=null;const S=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)b=S;else if(b=D.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const _=b.uuid,T=I.uuid;let E=l[_];E===void 0&&(E={},l[_]=E);let L=E[T];L===void 0&&(L=b.clone(),E[T]=L,I.addEventListener("dispose",k)),b=L}if(b.visible=I.visible,b.wireframe=I.wireframe,x===mi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const _=i.properties.get(b);_.light=D}return b}function y(A,I,D,x,b){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===mi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const T=e.update(A),E=A.material;if(Array.isArray(E)){const L=T.groups;for(let N=0,U=L.length;N<U;N++){const z=L[N],q=E[z.materialIndex];if(q&&q.visible){const de=M(A,q,x,b);A.onBeforeShadow(i,A,I,D,T,de,z),i.renderBufferDirect(D,null,T,de,A,z),A.onAfterShadow(i,A,I,D,T,de,z)}}}else if(E.visible){const L=M(A,E,x,b);A.onBeforeShadow(i,A,I,D,T,L,null),i.renderBufferDirect(D,null,T,L,A,null),A.onAfterShadow(i,A,I,D,T,L,null)}}const _=A.children;for(let T=0,E=_.length;T<E;T++)y(_[T],I,D,x,b)}function k(A){A.target.removeEventListener("dispose",k);for(const D in l){const x=l[D],b=A.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}const t_={[Fc]:kc,[Oc]:Hc,[Bc]:Vc,[nr]:zc,[kc]:Fc,[Hc]:Oc,[Vc]:Bc,[zc]:nr};function n_(i,e){function t(){let B=!1;const ae=new gt;let Z=null;const ue=new gt(0,0,0,0);return{setMask:function(ye){Z!==ye&&!B&&(i.colorMask(ye,ye,ye,ye),Z=ye)},setLocked:function(ye){B=ye},setClear:function(ye,Le,Ge,Qe,ht){ht===!0&&(ye*=Qe,Le*=Qe,Ge*=Qe),ae.set(ye,Le,Ge,Qe),ue.equals(ae)===!1&&(i.clearColor(ye,Le,Ge,Qe),ue.copy(ae))},reset:function(){B=!1,Z=null,ue.set(-1,0,0,0)}}}function n(){let B=!1,ae=!1,Z=null,ue=null,ye=null;return{setReversed:function(Le){if(ae!==Le){const Ge=e.get("EXT_clip_control");ae?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const Qe=ye;ye=null,this.setClear(Qe)}ae=Le},getReversed:function(){return ae},setTest:function(Le){Le?$(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(Le){Z!==Le&&!B&&(i.depthMask(Le),Z=Le)},setFunc:function(Le){if(ae&&(Le=t_[Le]),ue!==Le){switch(Le){case Fc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case Oc:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case zc:i.depthFunc(i.GEQUAL);break;case Hc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Le}},setLocked:function(Le){B=Le},setClear:function(Le){ye!==Le&&(ae&&(Le=1-Le),i.clearDepth(Le),ye=Le)},reset:function(){B=!1,Z=null,ue=null,ye=null,ae=!1}}}function s(){let B=!1,ae=null,Z=null,ue=null,ye=null,Le=null,Ge=null,Qe=null,ht=null;return{setTest:function(Ze){B||(Ze?$(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Ze){ae!==Ze&&!B&&(i.stencilMask(Ze),ae=Ze)},setFunc:function(Ze,$e,Ct){(Z!==Ze||ue!==$e||ye!==Ct)&&(i.stencilFunc(Ze,$e,Ct),Z=Ze,ue=$e,ye=Ct)},setOp:function(Ze,$e,Ct){(Le!==Ze||Ge!==$e||Qe!==Ct)&&(i.stencilOp(Ze,$e,Ct),Le=Ze,Ge=$e,Qe=Ct)},setLocked:function(Ze){B=Ze},setClear:function(Ze){ht!==Ze&&(i.clearStencil(Ze),ht=Ze)},reset:function(){B=!1,ae=null,Z=null,ue=null,ye=null,Le=null,Ge=null,Qe=null,ht=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,m=null,g=null,w=null,M=null,y=null,k=null,A=null,I=new qe(0,0,0),D=0,x=!1,b=null,S=null,_=null,T=null,E=null;const L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,U=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=U>=1):z.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=U>=2);let q=null,de={};const re=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),Te=new gt().fromArray(re),W=new gt().fromArray(pe);function se(B,ae,Z,ue){const ye=new Uint8Array(4),Le=i.createTexture();i.bindTexture(B,Le),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Z;Ge++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ae+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Le}const ne={};ne[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(nr),_e(!1),De(yh),$(i.CULL_FACE),H(ji);function $(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function xe(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Pe(B,ae){return u[B]!==ae?(i.bindFramebuffer(B,ae),u[B]=ae,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Q(B,ae){let Z=d,ue=!1;if(B){Z=f.get(ae),Z===void 0&&(Z=[],f.set(ae,Z));const ye=B.textures;if(Z.length!==ye.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,Ge=ye.length;Le<Ge;Le++)Z[Le]=i.COLOR_ATTACHMENT0+Le;Z.length=ye.length,ue=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Z)}function fe(B){return p!==B?(i.useProgram(B),p=B,!0):!1}const be={[ls]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};be[sp]=i.MIN,be[rp]=i.MAX;const ve={[op]:i.ZERO,[ap]:i.ONE,[cp]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[pp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[hp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[Nc]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[up]:i.ONE_MINUS_DST_ALPHA,[mp]:i.CONSTANT_COLOR,[gp]:i.ONE_MINUS_CONSTANT_COLOR,[vp]:i.CONSTANT_ALPHA,[_p]:i.ONE_MINUS_CONSTANT_ALPHA};function H(B,ae,Z,ue,ye,Le,Ge,Qe,ht,Ze){if(B===ji){v===!0&&(xe(i.BLEND),v=!1);return}if(v===!1&&($(i.BLEND),v=!0),B!==tp){if(B!==m||Ze!==x){if((g!==ls||y!==ls)&&(i.blendEquation(i.FUNC_ADD),g=ls,y=ls),Ze)switch(B){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,M=null,k=null,A=null,I.set(0,0,0),D=0,m=B,x=Ze}return}ye=ye||ae,Le=Le||Z,Ge=Ge||ue,(ae!==g||ye!==y)&&(i.blendEquationSeparate(be[ae],be[ye]),g=ae,y=ye),(Z!==w||ue!==M||Le!==k||Ge!==A)&&(i.blendFuncSeparate(ve[Z],ve[ue],ve[Le],ve[Ge]),w=Z,M=ue,k=Le,A=Ge),(Qe.equals(I)===!1||ht!==D)&&(i.blendColor(Qe.r,Qe.g,Qe.b,ht),I.copy(Qe),D=ht),m=B,x=!1}function Ne(B,ae){B.side===Jt?xe(i.CULL_FACE):$(i.CULL_FACE);let Z=B.side===Zt;ae&&(Z=!Z),_e(Z),B.blending===$s&&B.transparent===!1?H(ji):H(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const ue=B.stencilWrite;a.setTest(ue),ue&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),He(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(B){b!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),b=B)}function De(B){B!==Zf?($(i.CULL_FACE),B!==S&&(B===yh?i.cullFace(i.BACK):B===Qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),S=B}function Se(B){B!==_&&(N&&i.lineWidth(B),_=B)}function He(B,ae,Z){B?($(i.POLYGON_OFFSET_FILL),(T!==ae||E!==Z)&&(i.polygonOffset(ae,Z),T=ae,E=Z)):xe(i.POLYGON_OFFSET_FILL)}function Re(B){B?$(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function O(B){B===void 0&&(B=i.TEXTURE0+L-1),q!==B&&(i.activeTexture(B),q=B)}function C(B,ae,Z){Z===void 0&&(q===null?Z=i.TEXTURE0+L-1:Z=q);let ue=de[Z];ue===void 0&&(ue={type:void 0,texture:void 0},de[Z]=ue),(ue.type!==B||ue.texture!==ae)&&(q!==Z&&(i.activeTexture(Z),q=Z),i.bindTexture(B,ae||ne[B]),ue.type=B,ue.texture=ae)}function te(){const B=de[q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ge(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function P(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(B){Te.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Te.copy(B))}function ee(B){W.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),W.copy(B))}function we(B,ae){let Z=l.get(ae);Z===void 0&&(Z=new WeakMap,l.set(ae,Z));let ue=Z.get(B);ue===void 0&&(ue=i.getUniformBlockIndex(ae,B.name),Z.set(B,ue))}function he(B,ae){const ue=l.get(ae).get(B);c.get(ae)!==ue&&(i.uniformBlockBinding(ae,ue,B.__bindingPointIndex),c.set(ae,ue))}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,de={},u={},f=new WeakMap,d=[],p=null,v=!1,m=null,g=null,w=null,M=null,y=null,k=null,A=null,I=new qe(0,0,0),D=0,x=!1,b=null,S=null,_=null,T=null,E=null,Te.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:xe,bindFramebuffer:Pe,drawBuffers:Q,useProgram:fe,setBlending:H,setMaterial:Ne,setFlipSided:_e,setCullFace:De,setLineWidth:Se,setPolygonOffset:He,setScissorTest:Re,activeTexture:O,bindTexture:C,unbindTexture:te,compressedTexImage2D:ge,compressedTexImage3D:Me,texImage2D:G,texImage3D:X,updateUBOMapping:we,uniformBlockBinding:he,texStorage2D:Ye,texStorage3D:P,texSubImage2D:me,texSubImage3D:Ce,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Ue,scissor:j,viewport:ee,reset:Ae}}function yu(i,e,t,n){const s=i_(n);switch(t){case $d:return i*e;case Zd:return i*e;case Qd:return i*e*2;case pr:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case ef:return i*e*2/s.components*s.byteLength;case kl:return i*e*2/s.components*s.byteLength;case Jd:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case Ol:return i*e*4/s.components*s.byteLength;case Zo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:case jc:return Math.max(i,16)*Math.max(e,8)/4;case Xc:case Yc:return Math.max(i,8)*Math.max(e,8)/2;case Kc:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case na:case dl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tf:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i_(i){switch(i){case Ei:case Yd:return{byteLength:1,components:1};case to:case jd:case co:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case fs:case Dl:case Wn:return{byteLength:4,components:1};case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s_(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,C){return d?new OffscreenCanvas(O,C):so("canvas")}function v(O,C,te){let ge=1;const Me=Re(O);if((Me.width>te||Me.height>te)&&(ge=te/Math.max(Me.width,Me.height)),ge<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const me=Math.floor(ge*Me.width),Ce=Math.floor(ge*Me.height);u===void 0&&(u=p(me,Ce));const Ie=C?p(me,Ce):u;return Ie.width=me,Ie.height=Ce,Ie.getContext("2d").drawImage(O,0,0,me,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+me+"x"+Ce+")."),Ie}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),O;return O}function m(O){return O.generateMipmaps}function g(O){i.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(O,C,te,ge,Me=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let me=C;if(C===i.RED&&(te===i.FLOAT&&(me=i.R32F),te===i.HALF_FLOAT&&(me=i.R16F),te===i.UNSIGNED_BYTE&&(me=i.R8)),C===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(me=i.R8UI),te===i.UNSIGNED_SHORT&&(me=i.R16UI),te===i.UNSIGNED_INT&&(me=i.R32UI),te===i.BYTE&&(me=i.R8I),te===i.SHORT&&(me=i.R16I),te===i.INT&&(me=i.R32I)),C===i.RG&&(te===i.FLOAT&&(me=i.RG32F),te===i.HALF_FLOAT&&(me=i.RG16F),te===i.UNSIGNED_BYTE&&(me=i.RG8)),C===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(me=i.RG8UI),te===i.UNSIGNED_SHORT&&(me=i.RG16UI),te===i.UNSIGNED_INT&&(me=i.RG32UI),te===i.BYTE&&(me=i.RG8I),te===i.SHORT&&(me=i.RG16I),te===i.INT&&(me=i.RG32I)),C===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(me=i.RGB8UI),te===i.UNSIGNED_SHORT&&(me=i.RGB16UI),te===i.UNSIGNED_INT&&(me=i.RGB32UI),te===i.BYTE&&(me=i.RGB8I),te===i.SHORT&&(me=i.RGB16I),te===i.INT&&(me=i.RGB32I)),C===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),te===i.UNSIGNED_INT&&(me=i.RGBA32UI),te===i.BYTE&&(me=i.RGBA8I),te===i.SHORT&&(me=i.RGBA16I),te===i.INT&&(me=i.RGBA32I)),C===i.RGB&&te===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),C===i.RGBA){const Ce=Me?ba:dt.getTransfer(ge);te===i.FLOAT&&(me=i.RGBA32F),te===i.HALF_FLOAT&&(me=i.RGBA16F),te===i.UNSIGNED_BYTE&&(me=Ce===St?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function y(O,C){let te;return O?C===null||C===fs||C===rr?te=i.DEPTH24_STENCIL8:C===Wn?te=i.DEPTH32F_STENCIL8:C===to&&(te=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===fs||C===rr?te=i.DEPTH_COMPONENT24:C===Wn?te=i.DEPTH_COMPONENT32F:C===to&&(te=i.DEPTH_COMPONENT16),te}function k(O,C){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==dn&&O.minFilter!==wn?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function A(O){const C=O.target;C.removeEventListener("dispose",A),D(C),C.isVideoTexture&&h.delete(C)}function I(O){const C=O.target;C.removeEventListener("dispose",I),b(C)}function D(O){const C=n.get(O);if(C.__webglInit===void 0)return;const te=O.source,ge=f.get(te);if(ge){const Me=ge[C.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&x(O),Object.keys(ge).length===0&&f.delete(te)}n.remove(O)}function x(O){const C=n.get(O);i.deleteTexture(C.__webglTexture);const te=O.source,ge=f.get(te);delete ge[C.__cacheKey],o.memory.textures--}function b(O){const C=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(C.__webglFramebuffer[ge]))for(let Me=0;Me<C.__webglFramebuffer[ge].length;Me++)i.deleteFramebuffer(C.__webglFramebuffer[ge][Me]);else i.deleteFramebuffer(C.__webglFramebuffer[ge]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ge])}else{if(Array.isArray(C.__webglFramebuffer))for(let ge=0;ge<C.__webglFramebuffer.length;ge++)i.deleteFramebuffer(C.__webglFramebuffer[ge]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ge=0;ge<C.__webglColorRenderbuffer.length;ge++)C.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ge]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const te=O.textures;for(let ge=0,Me=te.length;ge<Me;ge++){const me=n.get(te[ge]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(te[ge])}n.remove(O)}let S=0;function _(){S=0}function T(){const O=S;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),S+=1,O}function E(O){const C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function L(O,C){const te=n.get(O);if(O.isVideoTexture&&Se(O),O.isRenderTargetTexture===!1&&O.version>0&&te.__version!==O.version){const ge=O.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(te,O,C);return}}t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+C)}function N(O,C){const te=n.get(O);if(O.version>0&&te.__version!==O.version){W(te,O,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+C)}function U(O,C){const te=n.get(O);if(O.version>0&&te.__version!==O.version){W(te,O,C);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+C)}function z(O,C){const te=n.get(O);if(O.version>0&&te.__version!==O.version){se(te,O,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+C)}const q={[ds]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},de={[dn]:i.NEAREST,[qd]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Jo]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},re={[Up]:i.NEVER,[zp]:i.ALWAYS,[Np]:i.LESS,[sf]:i.LEQUAL,[Fp]:i.EQUAL,[Bp]:i.GEQUAL,[kp]:i.GREATER,[Op]:i.NOTEQUAL};function pe(O,C){if(C.type===Wn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===wn||C.magFilter===Jo||C.magFilter===Br||C.magFilter===yi||C.minFilter===wn||C.minFilter===Jo||C.minFilter===Br||C.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,q[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,q[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,q[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,de[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,de[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,re[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===dn||C.minFilter!==Br&&C.minFilter!==yi||C.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Te(O,C){let te=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",A));const ge=C.source;let Me=f.get(ge);Me===void 0&&(Me={},f.set(ge,Me));const me=E(C);if(me!==O.__cacheKey){Me[me]===void 0&&(Me[me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),Me[me].usedTimes++;const Ce=Me[O.__cacheKey];Ce!==void 0&&(Me[O.__cacheKey].usedTimes--,Ce.usedTimes===0&&x(C)),O.__cacheKey=me,O.__webglTexture=Me[me].texture}return te}function W(O,C,te){let ge=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ge=i.TEXTURE_3D);const Me=Te(O,C),me=C.source;t.bindTexture(ge,O.__webglTexture,i.TEXTURE0+te);const Ce=n.get(me);if(me.version!==Ce.__version||Me===!0){t.activeTexture(i.TEXTURE0+te);const Ie=dt.getPrimaries(dt.workingColorSpace),Ue=C.colorSpace===Hi?null:dt.getPrimaries(C.colorSpace),Ye=C.colorSpace===Hi||Ie===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let P=v(C.image,!1,s.maxTextureSize);P=He(C,P);const G=r.convert(C.format,C.colorSpace),X=r.convert(C.type);let j=M(C.internalFormat,G,X,C.colorSpace,C.isVideoTexture);pe(ge,C);let ee;const we=C.mipmaps,he=C.isVideoTexture!==!0,Ae=Ce.__version===void 0||Me===!0,B=me.dataReady,ae=k(C,P);if(C.isDepthTexture)j=y(C.format===or,C.type),Ae&&(he?t.texStorage2D(i.TEXTURE_2D,1,j,P.width,P.height):t.texImage2D(i.TEXTURE_2D,0,j,P.width,P.height,0,G,X,null));else if(C.isDataTexture)if(we.length>0){he&&Ae&&t.texStorage2D(i.TEXTURE_2D,ae,j,we[0].width,we[0].height);for(let Z=0,ue=we.length;Z<ue;Z++)ee=we[Z],he?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ee.width,ee.height,G,X,ee.data):t.texImage2D(i.TEXTURE_2D,Z,j,ee.width,ee.height,0,G,X,ee.data);C.generateMipmaps=!1}else he?(Ae&&t.texStorage2D(i.TEXTURE_2D,ae,j,P.width,P.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,G,X,P.data)):t.texImage2D(i.TEXTURE_2D,0,j,P.width,P.height,0,G,X,P.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){he&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,j,we[0].width,we[0].height,P.depth);for(let Z=0,ue=we.length;Z<ue;Z++)if(ee=we[Z],C.format!==Un)if(G!==null)if(he){if(B)if(C.layerUpdates.size>0){const ye=yu(ee.width,ee.height,C.format,C.type);for(const Le of C.layerUpdates){const Ge=ee.data.subarray(Le*ye/ee.data.BYTES_PER_ELEMENT,(Le+1)*ye/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Le,ee.width,ee.height,1,G,Ge)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,ee.width,ee.height,P.depth,G,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,j,ee.width,ee.height,P.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,ee.width,ee.height,P.depth,G,X,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,j,ee.width,ee.height,P.depth,0,G,X,ee.data)}else{he&&Ae&&t.texStorage2D(i.TEXTURE_2D,ae,j,we[0].width,we[0].height);for(let Z=0,ue=we.length;Z<ue;Z++)ee=we[Z],C.format!==Un?G!==null?he?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,ee.width,ee.height,G,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,j,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ee.width,ee.height,G,X,ee.data):t.texImage2D(i.TEXTURE_2D,Z,j,ee.width,ee.height,0,G,X,ee.data)}else if(C.isDataArrayTexture)if(he){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,j,P.width,P.height,P.depth),B)if(C.layerUpdates.size>0){const Z=yu(P.width,P.height,C.format,C.type);for(const ue of C.layerUpdates){const ye=P.data.subarray(ue*Z/P.data.BYTES_PER_ELEMENT,(ue+1)*Z/P.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,P.width,P.height,1,G,X,ye)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,G,X,P.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,j,P.width,P.height,P.depth,0,G,X,P.data);else if(C.isData3DTexture)he?(Ae&&t.texStorage3D(i.TEXTURE_3D,ae,j,P.width,P.height,P.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,G,X,P.data)):t.texImage3D(i.TEXTURE_3D,0,j,P.width,P.height,P.depth,0,G,X,P.data);else if(C.isFramebufferTexture){if(Ae)if(he)t.texStorage2D(i.TEXTURE_2D,ae,j,P.width,P.height);else{let Z=P.width,ue=P.height;for(let ye=0;ye<ae;ye++)t.texImage2D(i.TEXTURE_2D,ye,j,Z,ue,0,G,X,null),Z>>=1,ue>>=1}}else if(we.length>0){if(he&&Ae){const Z=Re(we[0]);t.texStorage2D(i.TEXTURE_2D,ae,j,Z.width,Z.height)}for(let Z=0,ue=we.length;Z<ue;Z++)ee=we[Z],he?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,G,X,ee):t.texImage2D(i.TEXTURE_2D,Z,j,G,X,ee);C.generateMipmaps=!1}else if(he){if(Ae){const Z=Re(P);t.texStorage2D(i.TEXTURE_2D,ae,j,Z.width,Z.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,G,X,P)}else t.texImage2D(i.TEXTURE_2D,0,j,G,X,P);m(C)&&g(ge),Ce.__version=me.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function se(O,C,te){if(C.image.length!==6)return;const ge=Te(O,C),Me=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+te);const me=n.get(Me);if(Me.version!==me.__version||ge===!0){t.activeTexture(i.TEXTURE0+te);const Ce=dt.getPrimaries(dt.workingColorSpace),Ie=C.colorSpace===Hi?null:dt.getPrimaries(C.colorSpace),Ue=C.colorSpace===Hi||Ce===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Ye=C.isCompressedTexture||C.image[0].isCompressedTexture,P=C.image[0]&&C.image[0].isDataTexture,G=[];for(let ue=0;ue<6;ue++)!Ye&&!P?G[ue]=v(C.image[ue],!0,s.maxCubemapSize):G[ue]=P?C.image[ue].image:C.image[ue],G[ue]=He(C,G[ue]);const X=G[0],j=r.convert(C.format,C.colorSpace),ee=r.convert(C.type),we=M(C.internalFormat,j,ee,C.colorSpace),he=C.isVideoTexture!==!0,Ae=me.__version===void 0||ge===!0,B=Me.dataReady;let ae=k(C,X);pe(i.TEXTURE_CUBE_MAP,C);let Z;if(Ye){he&&Ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,we,X.width,X.height);for(let ue=0;ue<6;ue++){Z=G[ue].mipmaps;for(let ye=0;ye<Z.length;ye++){const Le=Z[ye];C.format!==Un?j!==null?he?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye,0,0,Le.width,Le.height,j,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye,we,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye,0,0,Le.width,Le.height,j,ee,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye,we,Le.width,Le.height,0,j,ee,Le.data)}}}else{if(Z=C.mipmaps,he&&Ae){Z.length>0&&ae++;const ue=Re(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,we,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(P){he?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,G[ue].width,G[ue].height,j,ee,G[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,we,G[ue].width,G[ue].height,0,j,ee,G[ue].data);for(let ye=0;ye<Z.length;ye++){const Ge=Z[ye].image[ue].image;he?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye+1,0,0,Ge.width,Ge.height,j,ee,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye+1,we,Ge.width,Ge.height,0,j,ee,Ge.data)}}else{he?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,j,ee,G[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,we,j,ee,G[ue]);for(let ye=0;ye<Z.length;ye++){const Le=Z[ye];he?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye+1,0,0,j,ee,Le.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye+1,we,j,ee,Le.image[ue])}}}m(C)&&g(i.TEXTURE_CUBE_MAP),me.__version=Me.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function ne(O,C,te,ge,Me,me){const Ce=r.convert(te.format,te.colorSpace),Ie=r.convert(te.type),Ue=M(te.internalFormat,Ce,Ie,te.colorSpace),Ye=n.get(C),P=n.get(te);if(P.__renderTarget=C,!Ye.__hasExternalTextures){const G=Math.max(1,C.width>>me),X=Math.max(1,C.height>>me);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,me,Ue,G,X,C.depth,0,Ce,Ie,null):t.texImage2D(Me,me,Ue,G,X,0,Ce,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),De(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Me,P.__webglTexture,0,_e(C)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,Me,P.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(O,C,te){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){const ge=C.depthTexture,Me=ge&&ge.isDepthTexture?ge.type:null,me=y(C.stencilBuffer,Me),Ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=_e(C);De(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,me,C.width,C.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,me,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,O)}else{const ge=C.textures;for(let Me=0;Me<ge.length;Me++){const me=ge[Me],Ce=r.convert(me.format,me.colorSpace),Ie=r.convert(me.type),Ue=M(me.internalFormat,Ce,Ie,me.colorSpace),Ye=_e(C);te&&De(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Ue,C.width,C.height):De(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye,Ue,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=n.get(C.depthTexture);ge.__renderTarget=C,(!ge.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),L(C.depthTexture,0);const Me=ge.__webglTexture,me=_e(C);if(C.depthTexture.format===Js)De(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0);else if(C.depthTexture.format===or)De(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Pe(O){const C=n.get(O),te=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){const ge=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ge){const Me=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ge.removeEventListener("dispose",Me)};ge.addEventListener("dispose",Me),C.__depthDisposeCallback=Me}C.__boundDepthTexture=ge}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");xe(C.__webglFramebuffer,O)}else if(te){C.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ge]),C.__webglDepthbuffer[ge]===void 0)C.__webglDepthbuffer[ge]=i.createRenderbuffer(),$(C.__webglDepthbuffer[ge],O,!1);else{const Me=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=C.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,me)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),$(C.__webglDepthbuffer,O,!1);else{const ge=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(O,C,te){const ge=n.get(O);C!==void 0&&ne(ge.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Pe(O)}function fe(O){const C=O.texture,te=n.get(O),ge=n.get(C);O.addEventListener("dispose",I);const Me=O.textures,me=O.isWebGLCubeRenderTarget===!0,Ce=Me.length>1;if(Ce||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=C.version,o.memory.textures++),me){te.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(C.mipmaps&&C.mipmaps.length>0){te.__webglFramebuffer[Ie]=[];for(let Ue=0;Ue<C.mipmaps.length;Ue++)te.__webglFramebuffer[Ie][Ue]=i.createFramebuffer()}else te.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ie=0;Ie<C.mipmaps.length;Ie++)te.__webglFramebuffer[Ie]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let Ie=0,Ue=Me.length;Ie<Ue;Ie++){const Ye=n.get(Me[Ie]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&De(O)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ie=0;Ie<Me.length;Ie++){const Ue=Me[Ie];te.__webglColorRenderbuffer[Ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[Ie]);const Ye=r.convert(Ue.format,Ue.colorSpace),P=r.convert(Ue.type),G=M(Ue.internalFormat,Ye,P,Ue.colorSpace,O.isXRRenderTarget===!0),X=_e(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,G,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,te.__webglColorRenderbuffer[Ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),$(te.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),pe(i.TEXTURE_CUBE_MAP,C);for(let Ie=0;Ie<6;Ie++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ue=0;Ue<C.mipmaps.length;Ue++)ne(te.__webglFramebuffer[Ie][Ue],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ue);else ne(te.__webglFramebuffer[Ie],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);m(C)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let Ie=0,Ue=Me.length;Ie<Ue;Ie++){const Ye=Me[Ie],P=n.get(Ye);t.bindTexture(i.TEXTURE_2D,P.__webglTexture),pe(i.TEXTURE_2D,Ye),ne(te.__webglFramebuffer,O,Ye,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,0),m(Ye)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ie=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,ge.__webglTexture),pe(Ie,C),C.mipmaps&&C.mipmaps.length>0)for(let Ue=0;Ue<C.mipmaps.length;Ue++)ne(te.__webglFramebuffer[Ue],O,C,i.COLOR_ATTACHMENT0,Ie,Ue);else ne(te.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,Ie,0);m(C)&&g(Ie),t.unbindTexture()}O.depthBuffer&&Pe(O)}function be(O){const C=O.textures;for(let te=0,ge=C.length;te<ge;te++){const Me=C[te];if(m(Me)){const me=w(O),Ce=n.get(Me).__webglTexture;t.bindTexture(me,Ce),g(me),t.unbindTexture()}}}const ve=[],H=[];function Ne(O){if(O.samples>0){if(De(O)===!1){const C=O.textures,te=O.width,ge=O.height;let Me=i.COLOR_BUFFER_BIT;const me=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(O),Ie=C.length>1;if(Ie)for(let Ue=0;Ue<C.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ue=0;Ue<C.length;Ue++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),Ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ue]);const Ye=n.get(C[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ye,0)}i.blitFramebuffer(0,0,te,ge,0,0,te,ge,Me,i.NEAREST),c===!0&&(ve.length=0,H.length=0,ve.push(i.COLOR_ATTACHMENT0+Ue),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ve.push(me),H.push(me),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ie)for(let Ue=0;Ue<C.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ue]);const Ye=n.get(C[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){const C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function _e(O){return Math.min(s.maxSamples,O.samples)}function De(O){const C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Se(O){const C=o.render.frame;h.get(O)!==C&&(h.set(O,C),O.update())}function He(O,C){const te=O.colorSpace,ge=O.format,Me=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||te!==fn&&te!==Hi&&(dt.getTransfer(te)===St?(ge!==Un||Me!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),C}function Re(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=_,this.setTexture2D=L,this.setTexture2DArray=N,this.setTexture3D=U,this.setTextureCube=z,this.rebindTextures=Q,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=De}function r_(i,e){function t(n,s=Hi){let r;const o=dt.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yd)return i.BYTE;if(n===jd)return i.SHORT;if(n===to)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===co)return i.HALF_FLOAT;if(n===$d)return i.ALPHA;if(n===Jd)return i.RGB;if(n===Un)return i.RGBA;if(n===Zd)return i.LUMINANCE;if(n===Qd)return i.LUMINANCE_ALPHA;if(n===Js)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===pr)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===ef)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===Zo||n===Qo||n===ea||n===ta)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===qc||n===Yc||n===jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===$c||n===Jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===$c)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===dl||n===fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===na)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tf||n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class o_ extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Nn extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const a_={type:"move"};class oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ti({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u_ extends mr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const v=new h_,m=t.getContextAttributes();let g=null,w=null;const M=[],y=[],k=new Fe;let A=null;const I=new on;I.viewport=new gt;const D=new on;D.viewport=new gt;const x=[I,D],b=new o_;let S=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let se=M[W];return se===void 0&&(se=new oc,M[W]=se),se.getTargetRaySpace()},this.getControllerGrip=function(W){let se=M[W];return se===void 0&&(se=new oc,M[W]=se),se.getGripSpace()},this.getHand=function(W){let se=M[W];return se===void 0&&(se=new oc,M[W]=se),se.getHandSpace()};function T(W){const se=y.indexOf(W.inputSource);if(se===-1)return;const ne=M[se];ne!==void 0&&(ne.update(W.inputSource,W.frame,l||o),ne.dispatchEvent({type:W.type,data:W.inputSource}))}function E(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",L);for(let W=0;W<M.length;W++){const se=y[W];se!==null&&(y[W]=null,M[W].disconnect(se))}S=null,_=null,v.reset(),e.setRenderTarget(g),d=null,f=null,u=null,s=null,w=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",E),s.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(k),s.renderState.layers===void 0){const se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new ps(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,ne=null,$=null;m.depth&&($=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?or:Js,ne=m.stencil?rr:fs);const xe={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new ps(f.textureWidth,f.textureHeight,{format:Un,type:Ei,depthTexture:new gf(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function L(W){for(let se=0;se<W.removed.length;se++){const ne=W.removed[se],$=y.indexOf(ne);$>=0&&(y[$]=null,M[$].disconnect(ne))}for(let se=0;se<W.added.length;se++){const ne=W.added[se];let $=y.indexOf(ne);if($===-1){for(let Pe=0;Pe<M.length;Pe++)if(Pe>=y.length){y.push(ne),$=Pe;break}else if(y[Pe]===null){y[Pe]=ne,$=Pe;break}if($===-1)break}const xe=M[$];xe&&xe.connect(ne)}}const N=new V,U=new V;function z(W,se,ne){N.setFromMatrixPosition(se.matrixWorld),U.setFromMatrixPosition(ne.matrixWorld);const $=N.distanceTo(U),xe=se.projectionMatrix.elements,Pe=ne.projectionMatrix.elements,Q=xe[14]/(xe[10]-1),fe=xe[14]/(xe[10]+1),be=(xe[9]+1)/xe[5],ve=(xe[9]-1)/xe[5],H=(xe[8]-1)/xe[0],Ne=(Pe[8]+1)/Pe[0],_e=Q*H,De=Q*Ne,Se=$/(-H+Ne),He=Se*-H;if(se.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(He),W.translateZ(Se),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),xe[10]===-1)W.projectionMatrix.copy(se.projectionMatrix),W.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Re=Q+Se,O=fe+Se,C=_e-He,te=De+($-He),ge=be*fe/O*Re,Me=ve*fe/O*Re;W.projectionMatrix.makePerspective(C,te,ge,Me,Re,O),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function q(W,se){se===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(se.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let se=W.near,ne=W.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(ne=v.depthFar)),b.near=D.near=I.near=se,b.far=D.far=I.far=ne,(S!==b.near||_!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,_=b.far),I.layers.mask=W.layers.mask|2,D.layers.mask=W.layers.mask|4,b.layers.mask=I.layers.mask|D.layers.mask;const $=W.parent,xe=b.cameras;q(b,$);for(let Pe=0;Pe<xe.length;Pe++)q(xe[Pe],$);xe.length===2?z(b,I,D):b.projectionMatrix.copy(I.projectionMatrix),de(W,b,$)};function de(W,se,ne){ne===null?W.matrix.copy(se.matrixWorld):(W.matrix.copy(ne.matrixWorld),W.matrix.invert(),W.matrix.multiply(se.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(se.projectionMatrix),W.projectionMatrixInverse.copy(se.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ar*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let re=null;function pe(W,se){if(h=se.getViewerPose(l||o),p=se,h!==null){const ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let $=!1;ne.length!==b.cameras.length&&(b.cameras.length=0,$=!0);for(let Pe=0;Pe<ne.length;Pe++){const Q=ne[Pe];let fe=null;if(d!==null)fe=d.getViewport(Q);else{const ve=u.getViewSubImage(f,Q);fe=ve.viewport,Pe===0&&(e.setRenderTargetTextures(w,ve.colorTexture,f.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(w))}let be=x[Pe];be===void 0&&(be=new on,be.layers.enable(Pe),be.viewport=new gt,x[Pe]=be),be.matrix.fromArray(Q.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Q.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(fe.x,fe.y,fe.width,fe.height),Pe===0&&(b.matrix.copy(be.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),$===!0&&b.cameras.push(be)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")){const Pe=u.getDepthInformation(ne[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(e,Pe,s.renderState)}}for(let ne=0;ne<M.length;ne++){const $=y[ne],xe=M[ne];$!==null&&xe!==void 0&&xe.update($,se,l||o)}re&&re(W,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}const Te=new mf;Te.setAnimationLoop(pe),this.setAnimationLoop=function(W){re=W},this.dispose=function(){}}}const is=new Fn,d_=new Je;function f_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,df(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,M,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,w,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Zt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Zt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const w=e.get(g),M=w.envMap,y=w.envMapRotation;M&&(m.envMap.value=M,is.copy(y),is.x*=-1,is.y*=-1,is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(is)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,w,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,w){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const w=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){const y=M.program;n.uniformBlockBinding(w,y)}function l(w,M){let y=s[w.id];y===void 0&&(p(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));const k=M.program;n.updateUBOMapping(w,k);const A=e.render.frame;r[w.id]!==A&&(f(w),r[w.id]=A)}function h(w){const M=u();w.__bindingPointIndex=M;const y=i.createBuffer(),k=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,k,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const M=s[w.id],y=w.uniforms,k=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,I=y.length;A<I;A++){const D=Array.isArray(y[A])?y[A]:[y[A]];for(let x=0,b=D.length;x<b;x++){const S=D[x];if(d(S,A,x,k)===!0){const _=S.__offset,T=Array.isArray(S.value)?S.value:[S.value];let E=0;for(let L=0;L<T.length;L++){const N=T[L],U=v(N);typeof N=="number"||typeof N=="boolean"?(S.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,_+E,S.__data)):N.isMatrix3?(S.__data[0]=N.elements[0],S.__data[1]=N.elements[1],S.__data[2]=N.elements[2],S.__data[3]=0,S.__data[4]=N.elements[3],S.__data[5]=N.elements[4],S.__data[6]=N.elements[5],S.__data[7]=0,S.__data[8]=N.elements[6],S.__data[9]=N.elements[7],S.__data[10]=N.elements[8],S.__data[11]=0):(N.toArray(S.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,_,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,M,y,k){const A=w.value,I=M+"_"+y;if(k[I]===void 0)return typeof A=="number"||typeof A=="boolean"?k[I]=A:k[I]=A.clone(),!0;{const D=k[I];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return k[I]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function p(w){const M=w.uniforms;let y=0;const k=16;for(let I=0,D=M.length;I<D;I++){const x=Array.isArray(M[I])?M[I]:[M[I]];for(let b=0,S=x.length;b<S;b++){const _=x[b],T=Array.isArray(_.value)?_.value:[_.value];for(let E=0,L=T.length;E<L;E++){const N=T[E],U=v(N),z=y%k,q=z%U.boundary,de=z+q;y+=q,de!==0&&k-de<U.storage&&(y+=k-de),_.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=y,y+=U.storage}}}const A=y%k;return A>0&&(y+=k-A),w.__size=y,w.__cache={},this}function v(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){const M=w.target;M.removeEventListener("dispose",m);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}class Mf{constructor(e={}){const{canvas:t=im(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=Ki,this.toneMappingExposure=1;const y=this;let k=!1,A=0,I=0,D=null,x=-1,b=null;const S=new gt,_=new gt;let T=null;const E=new qe(0);let L=0,N=t.width,U=t.height,z=1,q=null,de=null;const re=new gt(0,0,N,U),pe=new gt(0,0,N,U);let Te=!1;const W=new Hl;let se=!1,ne=!1;const $=new Je,xe=new Je,Pe=new V,Q=new gt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function ve(){return D===null?z:1}let H=n;function Ne(F,J){return t.getContext(F,J)}try{const F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Il}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",Le,!1),H===null){const J="webgl2";if(H=Ne(J,F),H===null)throw Ne(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let _e,De,Se,He,Re,O,C,te,ge,Me,me,Ce,Ie,Ue,Ye,P,G,X,j,ee,we,he,Ae,B;function ae(){_e=new y1(H),_e.init(),he=new r_(H,_e),De=new p1(H,_e,e,he),Se=new n_(H,_e),De.reverseDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),He=new S1(H),Re=new Hv,O=new s_(H,_e,Se,Re,De,he,He),C=new g1(y),te=new x1(y),ge=new Lm(H),Ae=new d1(H,ge),Me=new M1(H,ge,He,Ae),me=new E1(H,Me,ge,He),j=new w1(H,De,O),P=new m1(Re),Ce=new zv(y,C,te,_e,De,Ae,P),Ie=new f_(y,Re),Ue=new Gv,Ye=new Kv(_e),X=new u1(y,C,te,Se,me,d,c),G=new e_(y,me,De),B=new p_(H,He,De,Se),ee=new f1(H,_e,He),we=new b1(H,_e,He),He.programs=Ce.programs,y.capabilities=De,y.extensions=_e,y.properties=Re,y.renderLists=Ue,y.shadowMap=G,y.state=Se,y.info=He}ae();const Z=new u_(y,H);this.xr=Z,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const F=_e.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=_e.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(F){F!==void 0&&(z=F,this.setSize(N,U,!1))},this.getSize=function(F){return F.set(N,U)},this.setSize=function(F,J,ce=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=F,U=J,t.width=Math.floor(F*z),t.height=Math.floor(J*z),ce===!0&&(t.style.width=F+"px",t.style.height=J+"px"),this.setViewport(0,0,F,J)},this.getDrawingBufferSize=function(F){return F.set(N*z,U*z).floor()},this.setDrawingBufferSize=function(F,J,ce){N=F,U=J,z=ce,t.width=Math.floor(F*ce),t.height=Math.floor(J*ce),this.setViewport(0,0,F,J)},this.getCurrentViewport=function(F){return F.copy(S)},this.getViewport=function(F){return F.copy(re)},this.setViewport=function(F,J,ce,le){F.isVector4?re.set(F.x,F.y,F.z,F.w):re.set(F,J,ce,le),Se.viewport(S.copy(re).multiplyScalar(z).round())},this.getScissor=function(F){return F.copy(pe)},this.setScissor=function(F,J,ce,le){F.isVector4?pe.set(F.x,F.y,F.z,F.w):pe.set(F,J,ce,le),Se.scissor(_.copy(pe).multiplyScalar(z).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(F){Se.setScissorTest(Te=F)},this.setOpaqueSort=function(F){q=F},this.setTransparentSort=function(F){de=F},this.getClearColor=function(F){return F.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor.apply(X,arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha.apply(X,arguments)},this.clear=function(F=!0,J=!0,ce=!0){let le=0;if(F){let R=!1;if(D!==null){const Y=D.texture.format;R=Y===Ol||Y===kl||Y===Fl}if(R){const Y=D.texture.type,oe=Y===Ei||Y===fs||Y===to||Y===rr||Y===Ul||Y===Nl,ie=X.getClearColor(),ke=X.getClearAlpha(),We=ie.r,ze=ie.g,Ee=ie.b;oe?(p[0]=We,p[1]=ze,p[2]=Ee,p[3]=ke,H.clearBufferuiv(H.COLOR,0,p)):(v[0]=We,v[1]=ze,v[2]=Ee,v[3]=ke,H.clearBufferiv(H.COLOR,0,v))}else le|=H.COLOR_BUFFER_BIT}J&&(le|=H.DEPTH_BUFFER_BIT),ce&&(le|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ue.dispose(),Ye.dispose(),Re.dispose(),C.dispose(),te.dispose(),me.dispose(),Ae.dispose(),B.dispose(),Ce.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",an),Z.removeEventListener("sessionend",vn),Ot.stop()};function ue(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const F=He.autoReset,J=G.enabled,ce=G.autoUpdate,le=G.needsUpdate,R=G.type;ae(),He.autoReset=F,G.enabled=J,G.autoUpdate=ce,G.needsUpdate=le,G.type=R}function Le(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Ge(F){const J=F.target;J.removeEventListener("dispose",Ge),Qe(J)}function Qe(F){ht(F),Re.remove(F)}function ht(F){const J=Re.get(F).programs;J!==void 0&&(J.forEach(function(ce){Ce.releaseProgram(ce)}),F.isShaderMaterial&&Ce.releaseShaderCache(F))}this.renderBufferDirect=function(F,J,ce,le,R,Y){J===null&&(J=fe);const oe=R.isMesh&&R.matrixWorld.determinant()<0,ie=On(F,J,ce,le,R);Se.setMaterial(le,oe);let ke=ce.index,We=1;if(le.wireframe===!0){if(ke=Me.getWireframeAttribute(ce),ke===void 0)return;We=2}const ze=ce.drawRange,Ee=ce.attributes.position;let et=ze.start*We,ft=(ze.start+ze.count)*We;Y!==null&&(et=Math.max(et,Y.start*We),ft=Math.min(ft,(Y.start+Y.count)*We)),ke!==null?(et=Math.max(et,0),ft=Math.min(ft,ke.count)):Ee!=null&&(et=Math.max(et,0),ft=Math.min(ft,Ee.count));const Mt=ft-et;if(Mt<0||Mt===1/0)return;Ae.setup(R,le,ie,ce,ke);let zt,nt=ee;if(ke!==null&&(zt=ge.get(ke),nt=we,nt.setIndex(zt)),R.isMesh)le.wireframe===!0?(Se.setLineWidth(le.wireframeLinewidth*ve()),nt.setMode(H.LINES)):nt.setMode(H.TRIANGLES);else if(R.isLine){let Xe=le.linewidth;Xe===void 0&&(Xe=1),Se.setLineWidth(Xe*ve()),R.isLineSegments?nt.setMode(H.LINES):R.isLineLoop?nt.setMode(H.LINE_LOOP):nt.setMode(H.LINE_STRIP)}else R.isPoints?nt.setMode(H.POINTS):R.isSprite&&nt.setMode(H.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)nt.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))nt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{const Xe=R._multiDrawStarts,Qt=R._multiDrawCounts,lt=R._multiDrawCount,mn=ke?ge.get(ke).bytesPerElement:1,Ci=Re.get(le).currentProgram.getUniforms();for(let Ft=0;Ft<lt;Ft++)Ci.setValue(H,"_gl_DrawID",Ft),nt.render(Xe[Ft]/mn,Qt[Ft])}else if(R.isInstancedMesh)nt.renderInstances(et,Mt,R.count);else if(ce.isInstancedBufferGeometry){const Xe=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Qt=Math.min(ce.instanceCount,Xe);nt.renderInstances(et,Mt,Qt)}else nt.render(et,Mt)};function Ze(F,J,ce){F.transparent===!0&&F.side===Jt&&F.forceSinglePass===!1?(F.side=Zt,F.needsUpdate=!0,Lt(F,J,ce),F.side=wi,F.needsUpdate=!0,Lt(F,J,ce),F.side=Jt):Lt(F,J,ce)}this.compile=function(F,J,ce=null){ce===null&&(ce=F),g=Ye.get(ce),g.init(J),M.push(g),ce.traverseVisible(function(R){R.isLight&&R.layers.test(J.layers)&&(g.pushLight(R),R.castShadow&&g.pushShadow(R))}),F!==ce&&F.traverseVisible(function(R){R.isLight&&R.layers.test(J.layers)&&(g.pushLight(R),R.castShadow&&g.pushShadow(R))}),g.setupLights();const le=new Set;return F.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;const Y=R.material;if(Y)if(Array.isArray(Y))for(let oe=0;oe<Y.length;oe++){const ie=Y[oe];Ze(ie,ce,R),le.add(ie)}else Ze(Y,ce,R),le.add(Y)}),M.pop(),g=null,le},this.compileAsync=function(F,J,ce=null){const le=this.compile(F,J,ce);return new Promise(R=>{function Y(){if(le.forEach(function(oe){Re.get(oe).currentProgram.isReady()&&le.delete(oe)}),le.size===0){R(F);return}setTimeout(Y,10)}_e.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let $e=null;function Ct(F){$e&&$e(F)}function an(){Ot.stop()}function vn(){Ot.start()}const Ot=new mf;Ot.setAnimationLoop(Ct),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(F){$e=F,Z.setAnimationLoop(F),F===null?Ot.stop():Ot.start()},Z.addEventListener("sessionstart",an),Z.addEventListener("sessionend",vn),this.render=function(F,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(J),J=Z.getCamera()),F.isScene===!0&&F.onBeforeRender(y,F,J,D),g=Ye.get(F,M.length),g.init(J),M.push(g),xe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W.setFromProjectionMatrix(xe),ne=this.localClippingEnabled,se=P.init(this.clippingPlanes,ne),m=Ue.get(F,w.length),m.init(),w.push(m),Z.enabled===!0&&Z.isPresenting===!0){const Y=y.xr.getDepthSensingMesh();Y!==null&&Yt(Y,J,-1/0,y.sortObjects)}Yt(F,J,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(q,de),be=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,be&&X.addToRenderList(m,F),this.info.render.frame++,se===!0&&P.beginShadows();const ce=g.state.shadowsArray;G.render(ce,F,J),se===!0&&P.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=m.opaque,R=m.transmissive;if(g.setupLights(),J.isArrayCamera){const Y=J.cameras;if(R.length>0)for(let oe=0,ie=Y.length;oe<ie;oe++){const ke=Y[oe];Et(le,R,F,ke)}be&&X.render(F);for(let oe=0,ie=Y.length;oe<ie;oe++){const ke=Y[oe];Bt(m,F,ke,ke.viewport)}}else R.length>0&&Et(le,R,F,J),be&&X.render(F),Bt(m,F,J);D!==null&&(O.updateMultisampleRenderTarget(D),O.updateRenderTargetMipmap(D)),F.isScene===!0&&F.onAfterRender(y,F,J),Ae.resetDefaultState(),x=-1,b=null,M.pop(),M.length>0?(g=M[M.length-1],se===!0&&P.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Yt(F,J,ce,le){if(F.visible===!1)return;if(F.layers.test(J.layers)){if(F.isGroup)ce=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(J);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||W.intersectsSprite(F)){le&&Q.setFromMatrixPosition(F.matrixWorld).applyMatrix4(xe);const oe=me.update(F),ie=F.material;ie.visible&&m.push(F,oe,ie,ce,Q.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||W.intersectsObject(F))){const oe=me.update(F),ie=F.material;if(le&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Q.copy(F.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Q.copy(oe.boundingSphere.center)),Q.applyMatrix4(F.matrixWorld).applyMatrix4(xe)),Array.isArray(ie)){const ke=oe.groups;for(let We=0,ze=ke.length;We<ze;We++){const Ee=ke[We],et=ie[Ee.materialIndex];et&&et.visible&&m.push(F,oe,et,ce,Q.z,Ee)}}else ie.visible&&m.push(F,oe,ie,ce,Q.z,null)}}const Y=F.children;for(let oe=0,ie=Y.length;oe<ie;oe++)Yt(Y[oe],J,ce,le)}function Bt(F,J,ce,le){const R=F.opaque,Y=F.transmissive,oe=F.transparent;g.setupLightsView(ce),se===!0&&P.setGlobalState(y.clippingPlanes,ce),le&&Se.viewport(S.copy(le)),R.length>0&&qn(R,J,ce),Y.length>0&&qn(Y,J,ce),oe.length>0&&qn(oe,J,ce),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Et(F,J,ce,le){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[le.id]===void 0&&(g.state.transmissionRenderTarget[le.id]=new ps(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?co:Ei,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const Y=g.state.transmissionRenderTarget[le.id],oe=le.viewport||S;Y.setSize(oe.z,oe.w);const ie=y.getRenderTarget();y.setRenderTarget(Y),y.getClearColor(E),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),be&&X.render(ce);const ke=y.toneMapping;y.toneMapping=Ki;const We=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),g.setupLightsView(le),se===!0&&P.setGlobalState(y.clippingPlanes,le),qn(F,ce,le),O.updateMultisampleRenderTarget(Y),O.updateRenderTargetMipmap(Y),_e.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ee=0,et=J.length;Ee<et;Ee++){const ft=J[Ee],Mt=ft.object,zt=ft.geometry,nt=ft.material,Xe=ft.group;if(nt.side===Jt&&Mt.layers.test(le.layers)){const Qt=nt.side;nt.side=Zt,nt.needsUpdate=!0,pn(Mt,ce,le,zt,nt,Xe),nt.side=Qt,nt.needsUpdate=!0,ze=!0}}ze===!0&&(O.updateMultisampleRenderTarget(Y),O.updateRenderTargetMipmap(Y))}y.setRenderTarget(ie),y.setClearColor(E,L),We!==void 0&&(le.viewport=We),y.toneMapping=ke}function qn(F,J,ce){const le=J.isScene===!0?J.overrideMaterial:null;for(let R=0,Y=F.length;R<Y;R++){const oe=F[R],ie=oe.object,ke=oe.geometry,We=le===null?oe.material:le,ze=oe.group;ie.layers.test(ce.layers)&&pn(ie,J,ce,ke,We,ze)}}function pn(F,J,ce,le,R,Y){F.onBeforeRender(y,J,ce,le,R,Y),F.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),R.onBeforeRender(y,J,ce,le,F,Y),R.transparent===!0&&R.side===Jt&&R.forceSinglePass===!1?(R.side=Zt,R.needsUpdate=!0,y.renderBufferDirect(ce,J,le,R,F,Y),R.side=wi,R.needsUpdate=!0,y.renderBufferDirect(ce,J,le,R,F,Y),R.side=Jt):y.renderBufferDirect(ce,J,le,R,F,Y),F.onAfterRender(y,J,ce,le,R,Y)}function Lt(F,J,ce){J.isScene!==!0&&(J=fe);const le=Re.get(F),R=g.state.lights,Y=g.state.shadowsArray,oe=R.state.version,ie=Ce.getParameters(F,R.state,Y,J,ce),ke=Ce.getProgramCacheKey(ie);let We=le.programs;le.environment=F.isMeshStandardMaterial?J.environment:null,le.fog=J.fog,le.envMap=(F.isMeshStandardMaterial?te:C).get(F.envMap||le.environment),le.envMapRotation=le.environment!==null&&F.envMap===null?J.environmentRotation:F.envMapRotation,We===void 0&&(F.addEventListener("dispose",Ge),We=new Map,le.programs=We);let ze=We.get(ke);if(ze!==void 0){if(le.currentProgram===ze&&le.lightsStateVersion===oe)return oi(F,ie),ze}else ie.uniforms=Ce.getUniforms(F),F.onBeforeCompile(ie,y),ze=Ce.acquireProgram(ie,ke),We.set(ke,ze),le.uniforms=ie.uniforms;const Ee=le.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Ee.clippingPlanes=P.uniform),oi(F,ie),le.needsLights=Ia(F),le.lightsStateVersion=oe,le.needsLights&&(Ee.ambientLightColor.value=R.state.ambient,Ee.lightProbe.value=R.state.probe,Ee.directionalLights.value=R.state.directional,Ee.directionalLightShadows.value=R.state.directionalShadow,Ee.spotLights.value=R.state.spot,Ee.spotLightShadows.value=R.state.spotShadow,Ee.rectAreaLights.value=R.state.rectArea,Ee.ltc_1.value=R.state.rectAreaLTC1,Ee.ltc_2.value=R.state.rectAreaLTC2,Ee.pointLights.value=R.state.point,Ee.pointLightShadows.value=R.state.pointShadow,Ee.hemisphereLights.value=R.state.hemi,Ee.directionalShadowMap.value=R.state.directionalShadowMap,Ee.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Ee.spotShadowMap.value=R.state.spotShadowMap,Ee.spotLightMatrix.value=R.state.spotLightMatrix,Ee.spotLightMap.value=R.state.spotLightMap,Ee.pointShadowMap.value=R.state.pointShadowMap,Ee.pointShadowMatrix.value=R.state.pointShadowMatrix),le.currentProgram=ze,le.uniformsList=null,ze}function kn(F){if(F.uniformsList===null){const J=F.currentProgram.getUniforms();F.uniformsList=ia.seqWithValue(J.seq,F.uniforms)}return F.uniformsList}function oi(F,J){const ce=Re.get(F);ce.outputColorSpace=J.outputColorSpace,ce.batching=J.batching,ce.batchingColor=J.batchingColor,ce.instancing=J.instancing,ce.instancingColor=J.instancingColor,ce.instancingMorph=J.instancingMorph,ce.skinning=J.skinning,ce.morphTargets=J.morphTargets,ce.morphNormals=J.morphNormals,ce.morphColors=J.morphColors,ce.morphTargetsCount=J.morphTargetsCount,ce.numClippingPlanes=J.numClippingPlanes,ce.numIntersection=J.numClipIntersection,ce.vertexAlphas=J.vertexAlphas,ce.vertexTangents=J.vertexTangents,ce.toneMapping=J.toneMapping}function On(F,J,ce,le,R){J.isScene!==!0&&(J=fe),O.resetTextureUnits();const Y=J.fog,oe=le.isMeshStandardMaterial?J.environment:null,ie=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fn,ke=(le.isMeshStandardMaterial?te:C).get(le.envMap||oe),We=le.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,ze=!!ce.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ee=!!ce.morphAttributes.position,et=!!ce.morphAttributes.normal,ft=!!ce.morphAttributes.color;let Mt=Ki;le.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Mt=y.toneMapping);const zt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,nt=zt!==void 0?zt.length:0,Xe=Re.get(le),Qt=g.state.lights;if(se===!0&&(ne===!0||F!==b)){const gn=F===b&&le.id===x;P.setState(le,F,gn)}let lt=!1;le.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Qt.state.version||Xe.outputColorSpace!==ie||R.isBatchedMesh&&Xe.batching===!1||!R.isBatchedMesh&&Xe.batching===!0||R.isBatchedMesh&&Xe.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&Xe.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&Xe.instancing===!1||!R.isInstancedMesh&&Xe.instancing===!0||R.isSkinnedMesh&&Xe.skinning===!1||!R.isSkinnedMesh&&Xe.skinning===!0||R.isInstancedMesh&&Xe.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Xe.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Xe.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Xe.instancingMorph===!1&&R.morphTexture!==null||Xe.envMap!==ke||le.fog===!0&&Xe.fog!==Y||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==P.numPlanes||Xe.numIntersection!==P.numIntersection)||Xe.vertexAlphas!==We||Xe.vertexTangents!==ze||Xe.morphTargets!==Ee||Xe.morphNormals!==et||Xe.morphColors!==ft||Xe.toneMapping!==Mt||Xe.morphTargetsCount!==nt)&&(lt=!0):(lt=!0,Xe.__version=le.version);let mn=Xe.currentProgram;lt===!0&&(mn=Lt(le,J,R));let Ci=!1,Ft=!1,ai=!1;const Tt=mn.getUniforms(),_n=Xe.uniforms;if(Se.useProgram(mn.program)&&(Ci=!0,Ft=!0,ai=!0),le.id!==x&&(x=le.id,Ft=!0),Ci||b!==F){Se.buffers.depth.getReversed()?($.copy(F.projectionMatrix),rm($),om($),Tt.setValue(H,"projectionMatrix",$)):Tt.setValue(H,"projectionMatrix",F.projectionMatrix),Tt.setValue(H,"viewMatrix",F.matrixWorldInverse);const Bn=Tt.map.cameraPosition;Bn!==void 0&&Bn.setValue(H,Pe.setFromMatrixPosition(F.matrixWorld)),De.logarithmicDepthBuffer&&Tt.setValue(H,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Tt.setValue(H,"isOrthographic",F.isOrthographicCamera===!0),b!==F&&(b=F,Ft=!0,ai=!0)}if(R.isSkinnedMesh){Tt.setOptional(H,R,"bindMatrix"),Tt.setOptional(H,R,"bindMatrixInverse");const gn=R.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Tt.setValue(H,"boneTexture",gn.boneTexture,O))}R.isBatchedMesh&&(Tt.setOptional(H,R,"batchingTexture"),Tt.setValue(H,"batchingTexture",R._matricesTexture,O),Tt.setOptional(H,R,"batchingIdTexture"),Tt.setValue(H,"batchingIdTexture",R._indirectTexture,O),Tt.setOptional(H,R,"batchingColorTexture"),R._colorsTexture!==null&&Tt.setValue(H,"batchingColorTexture",R._colorsTexture,O));const ci=ce.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&j.update(R,ce,mn),(Ft||Xe.receiveShadow!==R.receiveShadow)&&(Xe.receiveShadow=R.receiveShadow,Tt.setValue(H,"receiveShadow",R.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(_n.envMap.value=ke,_n.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&J.environment!==null&&(_n.envMapIntensity.value=J.environmentIntensity),Ft&&(Tt.setValue(H,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&Ri(_n,ai),Y&&le.fog===!0&&Ie.refreshFogUniforms(_n,Y),Ie.refreshMaterialUniforms(_n,le,z,U,g.state.transmissionRenderTarget[F.id]),ia.upload(H,kn(Xe),_n,O)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(ia.upload(H,kn(Xe),_n,O),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Tt.setValue(H,"center",R.center),Tt.setValue(H,"modelViewMatrix",R.modelViewMatrix),Tt.setValue(H,"normalMatrix",R.normalMatrix),Tt.setValue(H,"modelMatrix",R.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const gn=le.uniformsGroups;for(let Bn=0,An=gn.length;Bn<An;Bn++){const Sr=gn[Bn];B.update(Sr,mn),B.bind(Sr,mn)}}return mn}function Ri(F,J){F.ambientLightColor.needsUpdate=J,F.lightProbe.needsUpdate=J,F.directionalLights.needsUpdate=J,F.directionalLightShadows.needsUpdate=J,F.pointLights.needsUpdate=J,F.pointLightShadows.needsUpdate=J,F.spotLights.needsUpdate=J,F.spotLightShadows.needsUpdate=J,F.rectAreaLights.needsUpdate=J,F.hemisphereLights.needsUpdate=J}function Ia(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(F,J,ce){Re.get(F.texture).__webglTexture=J,Re.get(F.depthTexture).__webglTexture=ce;const le=Re.get(F);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ce===void 0,le.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,J){const ce=Re.get(F);ce.__webglFramebuffer=J,ce.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(F,J=0,ce=0){D=F,A=J,I=ce;let le=!0,R=null,Y=!1,oe=!1;if(F){const ke=Re.get(F);if(ke.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(H.FRAMEBUFFER,null),le=!1;else if(ke.__webglFramebuffer===void 0)O.setupRenderTarget(F);else if(ke.__hasExternalTextures)O.rebindTextures(F,Re.get(F.texture).__webglTexture,Re.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const Ee=F.depthTexture;if(ke.__boundDepthTexture!==Ee){if(Ee!==null&&Re.has(Ee)&&(F.width!==Ee.image.width||F.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(F)}}const We=F.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(oe=!0);const ze=Re.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(ze[J])?R=ze[J][ce]:R=ze[J],Y=!0):F.samples>0&&O.useMultisampledRTT(F)===!1?R=Re.get(F).__webglMultisampledFramebuffer:Array.isArray(ze)?R=ze[ce]:R=ze,S.copy(F.viewport),_.copy(F.scissor),T=F.scissorTest}else S.copy(re).multiplyScalar(z).floor(),_.copy(pe).multiplyScalar(z).floor(),T=Te;if(Se.bindFramebuffer(H.FRAMEBUFFER,R)&&le&&Se.drawBuffers(F,R),Se.viewport(S),Se.scissor(_),Se.setScissorTest(T),Y){const ke=Re.get(F.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+J,ke.__webglTexture,ce)}else if(oe){const ke=Re.get(F.texture),We=J||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.__webglTexture,ce||0,We)}x=-1},this.readRenderTargetPixels=function(F,J,ce,le,R,Y,oe){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=Re.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&oe!==void 0&&(ie=ie[oe]),ie){Se.bindFramebuffer(H.FRAMEBUFFER,ie);try{const ke=F.texture,We=ke.format,ze=ke.type;if(!De.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=F.width-le&&ce>=0&&ce<=F.height-R&&H.readPixels(J,ce,le,R,he.convert(We),he.convert(ze),Y)}finally{const ke=D!==null?Re.get(D).__webglFramebuffer:null;Se.bindFramebuffer(H.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(F,J,ce,le,R,Y,oe){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ie=Re.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&oe!==void 0&&(ie=ie[oe]),ie){const ke=F.texture,We=ke.format,ze=ke.type;if(!De.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=F.width-le&&ce>=0&&ce<=F.height-R){Se.bindFramebuffer(H.FRAMEBUFFER,ie);const Ee=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ee),H.bufferData(H.PIXEL_PACK_BUFFER,Y.byteLength,H.STREAM_READ),H.readPixels(J,ce,le,R,he.convert(We),he.convert(ze),0);const et=D!==null?Re.get(D).__webglFramebuffer:null;Se.bindFramebuffer(H.FRAMEBUFFER,et);const ft=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await sm(H,ft,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ee),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Y),H.deleteBuffer(Ee),H.deleteSync(ft),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,J=null,ce=0){F.isTexture!==!0&&(zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,F=arguments[1]);const le=Math.pow(2,-ce),R=Math.floor(F.image.width*le),Y=Math.floor(F.image.height*le),oe=J!==null?J.x:0,ie=J!==null?J.y:0;O.setTexture2D(F,0),H.copyTexSubImage2D(H.TEXTURE_2D,ce,0,0,oe,ie,R,Y),Se.unbindTexture()},this.copyTextureToTexture=function(F,J,ce=null,le=null,R=0){F.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,F=arguments[1],J=arguments[2],R=arguments[3]||0,ce=null);let Y,oe,ie,ke,We,ze,Ee,et,ft;const Mt=F.isCompressedTexture?F.mipmaps[R]:F.image;ce!==null?(Y=ce.max.x-ce.min.x,oe=ce.max.y-ce.min.y,ie=ce.isBox3?ce.max.z-ce.min.z:1,ke=ce.min.x,We=ce.min.y,ze=ce.isBox3?ce.min.z:0):(Y=Mt.width,oe=Mt.height,ie=Mt.depth||1,ke=0,We=0,ze=0),le!==null?(Ee=le.x,et=le.y,ft=le.z):(Ee=0,et=0,ft=0);const zt=he.convert(J.format),nt=he.convert(J.type);let Xe;J.isData3DTexture?(O.setTexture3D(J,0),Xe=H.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(O.setTexture2DArray(J,0),Xe=H.TEXTURE_2D_ARRAY):(O.setTexture2D(J,0),Xe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,J.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,J.unpackAlignment);const Qt=H.getParameter(H.UNPACK_ROW_LENGTH),lt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),mn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ci=H.getParameter(H.UNPACK_SKIP_ROWS),Ft=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Mt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Mt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ke),H.pixelStorei(H.UNPACK_SKIP_ROWS,We),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ze);const ai=F.isDataArrayTexture||F.isData3DTexture,Tt=J.isDataArrayTexture||J.isData3DTexture;if(F.isRenderTargetTexture||F.isDepthTexture){const _n=Re.get(F),ci=Re.get(J),gn=Re.get(_n.__renderTarget),Bn=Re.get(ci.__renderTarget);Se.bindFramebuffer(H.READ_FRAMEBUFFER,gn.__webglFramebuffer),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let An=0;An<ie;An++)ai&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Re.get(F).__webglTexture,R,ze+An),F.isDepthTexture?(Tt&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Re.get(J).__webglTexture,R,ft+An),H.blitFramebuffer(ke,We,Y,oe,Ee,et,Y,oe,H.DEPTH_BUFFER_BIT,H.NEAREST)):Tt?H.copyTexSubImage3D(Xe,R,Ee,et,ft+An,ke,We,Y,oe):H.copyTexSubImage2D(Xe,R,Ee,et,ft+An,ke,We,Y,oe);Se.bindFramebuffer(H.READ_FRAMEBUFFER,null),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Tt?F.isDataTexture||F.isData3DTexture?H.texSubImage3D(Xe,R,Ee,et,ft,Y,oe,ie,zt,nt,Mt.data):J.isCompressedArrayTexture?H.compressedTexSubImage3D(Xe,R,Ee,et,ft,Y,oe,ie,zt,Mt.data):H.texSubImage3D(Xe,R,Ee,et,ft,Y,oe,ie,zt,nt,Mt):F.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,R,Ee,et,Y,oe,zt,nt,Mt.data):F.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,R,Ee,et,Mt.width,Mt.height,zt,Mt.data):H.texSubImage2D(H.TEXTURE_2D,R,Ee,et,Y,oe,zt,nt,Mt);H.pixelStorei(H.UNPACK_ROW_LENGTH,Qt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,lt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,mn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ci),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ft),R===0&&J.generateMipmaps&&H.generateMipmap(Xe),Se.unbindTexture()},this.copyTextureToTexture3D=function(F,J,ce=null,le=null,R=0){return F.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,le=arguments[1]||null,F=arguments[2],J=arguments[3],R=arguments[4]||0),zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,J,ce,le,R)},this.initRenderTarget=function(F){Re.get(F).__webglFramebuffer===void 0&&O.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?O.setTextureCube(F,0):F.isData3DTexture?O.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?O.setTexture2DArray(F,0):O.setTexture2D(F,0),Se.unbindTexture()},this.resetState=function(){A=0,I=0,D=null,Se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}class Wl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new Wl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bf extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Sf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new V;class ro{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ro(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xl extends En{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fs;const Cr=new V,ks=new V,Os=new V,Bs=new Fe,Lr=new Fe,wf=new Je,Io=new V,Pr=new V,Do=new V,Mu=new Fe,ac=new Fe,bu=new Fe;class Ef extends Rt{constructor(e=new Xl){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sf(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new ro(n,3,0,!1)),Fs.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new Fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),wf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Os.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Uo(Io.set(-.5,-.5,0),Os,o,ks,s,r),Uo(Pr.set(.5,-.5,0),Os,o,ks,s,r),Uo(Do.set(.5,.5,0),Os,o,ks,s,r),Mu.set(0,0),ac.set(1,0),bu.set(1,1);let a=e.ray.intersectTriangle(Io,Pr,Do,!1,Cr);if(a===null&&(Uo(Pr.set(-.5,.5,0),Os,o,ks,s,r),ac.set(0,1),a=e.ray.intersectTriangle(Io,Do,Pr,!1,Cr),a===null))return;const c=e.ray.origin.distanceTo(Cr);c<e.near||c>e.far||t.push({distance:c,point:Cr.clone(),uv:Dn.getInterpolation(Cr,Io,Pr,Do,Mu,ac,bu,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Uo(i,e,t,n,s,r){Bs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*Bs.x-s*Bs.y,Lr.y=s*Bs.x+r*Bs.y):Lr.copy(Bs),i.copy(e),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(wf)}const Su=new V,wu=new gt,Eu=new gt,m_=new V,Tu=new Je,No=new V,cc=new ni,Au=new Je,lc=new Sa;class ql extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sh,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingSphere.expandByPoint(No)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(s),e.ray.intersectsSphere(cc)!==!1&&(Au.copy(s).invert(),lc.copy(e.ray).applyMatrix4(Au),!(this.boundingBox!==null&&lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;wu.fromBufferAttribute(s.attributes.skinIndex,e),Eu.fromBufferAttribute(s.attributes.skinWeight,e),Su.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Eu.getComponent(r);if(o!==0){const a=wu.getComponent(r);Tu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(m_.copy(Su).applyMatrix4(Tu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Tf extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class lo extends Wt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=dn,h=dn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ru=new Je,g_=new Je;class Yl{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:g_;Ru.multiplyMatrices(a,t[r]),Ru.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Yl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new lo(t,e,e,Un,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Tf),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class yl extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zs=new Je,Cu=new Je,Fo=[],Lu=new Ai,v_=new Je,Ir=new pt,Dr=new ni;class Af extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Lu.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Lu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Dr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Cu.multiplyMatrices(n,zs),Ir.matrixWorld=Cu,Ir.raycast(e,Fo);for(let o=0,a=Fo.length;o<a;o++){const c=Fo[o];c.instanceId=r,c.object=this,t.push(c)}Fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lo(new Float32Array(s*this.count),s,this.count,pr,Wn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ea extends En{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ua=new V,da=new V,Pu=new Je,Ur=new Sa,ko=new ni,hc=new V,Iu=new V;class Ta extends Rt{constructor(e=new It,t=new Ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ua.fromBufferAttribute(t,s-1),da.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ua.distanceTo(da);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,e.ray.intersectsSphere(ko)===!1)return;Pu.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(Pu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=l){const g=h.getX(v),w=h.getX(v+1),M=Oo(this,e,Ur,c,g,w);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(d),g=Oo(this,e,Ur,c,v,m);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=l){const g=Oo(this,e,Ur,c,v,v+1);g&&t.push(g)}if(this.isLineLoop){const v=Oo(this,e,Ur,c,p-1,d);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Oo(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(ua.fromBufferAttribute(o,s),da.fromBufferAttribute(o,r),t.distanceSqToSegment(ua,da,hc,Iu)>n)return;hc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(hc);if(!(c<e.near||c>e.far))return{distance:c,point:Iu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Du=new V,Uu=new V;class Rf extends Ta{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Du.fromBufferAttribute(t,s),Uu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Du.distanceTo(Uu);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class __ extends Ta{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Cf extends En{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Nu=new Je,Ml=new Sa,Bo=new ni,zo=new V;class x_ extends Rt{constructor(e=new It,t=new Cf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;Nu.copy(s).invert(),Ml.copy(e.ray).applyMatrix4(Nu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const m=l.getX(p);zo.fromBufferAttribute(u,m),Fu(zo,m,c,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)zo.fromBufferAttribute(u,p),Fu(zo,p,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fu(i,e,t,n,s,r,o){const a=Ml.distanceSqToPoint(i);if(a<t){const c=new V;Ml.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class _s extends Wt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Fe:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new V,s=[],r=[],o=[],a=new V,c=new Je;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Gt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class jl extends ii{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Fe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class y_ extends jl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Kl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Ho=new V,uc=new Kl,dc=new Kl,fc=new Kl;class M_ extends ii{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ho.subVectors(s[0],s[1]).add(s[0]),l=Ho);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ho),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),uc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,m),dc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,m),fc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),dc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),fc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(uc.calc(c),dc.calc(c),fc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ku(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function b_(i,e){const t=1-i;return t*t*e}function S_(i,e){return 2*(1-i)*i*e}function w_(i,e){return i*i*e}function qr(i,e,t,n){return b_(i,e)+S_(i,t)+w_(i,n)}function E_(i,e){const t=1-i;return t*t*t*e}function T_(i,e){const t=1-i;return 3*t*t*i*e}function A_(i,e){return 3*(1-i)*i*i*e}function R_(i,e){return i*i*i*e}function Yr(i,e,t,n,s){return E_(i,e)+T_(i,t)+A_(i,n)+R_(i,s)}class Lf extends ii{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,s.x,r.x,o.x,a.x),Yr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class C_ extends ii{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,s.x,r.x,o.x,a.x),Yr(e,s.y,r.y,o.y,a.y),Yr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Pf extends ii{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class L_ extends ii{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends ii{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,s.x,r.x,o.x),qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class P_ extends ii{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,s.x,r.x,o.x),qr(e,s.y,r.y,o.y),qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Df extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ku(a,c.x,l.x,h.x,u.x),ku(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}}var Ou=Object.freeze({__proto__:null,ArcCurve:y_,CatmullRomCurve3:M_,CubicBezierCurve:Lf,CubicBezierCurve3:C_,EllipseCurve:jl,LineCurve:Pf,LineCurve3:L_,QuadraticBezierCurve:If,QuadraticBezierCurve3:P_,SplineCurve:Df});class I_ extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ou[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ou[s.type]().fromJSON(s))}return this}}class D_ extends I_{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Pf(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new If(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Lf(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s),new Fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Df(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new jl(e,t,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Aa extends It{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Gt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new V,f=new Fe,d=new V,p=new V,v=new V;let m=0,g=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,g=e[w+1].y-e[w].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[w+1].x-e[w].x,g=e[w+1].y-e[w].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let w=0;w<=t;w++){const M=n+w*h*s,y=Math.sin(M),k=Math.cos(M);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*y,u.y=e[A].y,u.z=e[A].x*k,o.push(u.x,u.y,u.z),f.x=w/t,f.y=A/(e.length-1),a.push(f.x,f.y);const I=c[3*A+0]*y,D=c[3*A+1],x=c[3*A+0]*k;l.push(I,D,x)}}for(let w=0;w<t;w++)for(let M=0;M<e.length-1;M++){const y=M+w*e.length,k=y,A=y+e.length,I=y+e.length+1,D=y+1;r.push(k,A,D),r.push(I,D,A)}this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.points,e.segments,e.phiStart,e.phiLength)}}class $l extends Aa{constructor(e=1,t=1,n=4,s=8){const r=new D_;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new $l(e.radius,e.length,e.capSegments,e.radialSegments)}}class Jl extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new V,h=new Fe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Qn extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],m=n/2;let g=0;w(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function w(){const y=new V,k=new V;let A=0;const I=(t-e)/n;for(let D=0;D<=r;D++){const x=[],b=D/r,S=b*(t-e)+e;for(let _=0;_<=s;_++){const T=_/s,E=T*c+a,L=Math.sin(E),N=Math.cos(E);k.x=S*L,k.y=-b*n+m,k.z=S*N,u.push(k.x,k.y,k.z),y.set(L,I,N).normalize(),f.push(y.x,y.y,y.z),d.push(T,1-b),x.push(p++)}v.push(x)}for(let D=0;D<s;D++)for(let x=0;x<r;x++){const b=v[x][D],S=v[x+1][D],_=v[x+1][D+1],T=v[x][D+1];(e>0||x!==0)&&(h.push(b,S,T),A+=3),(t>0||x!==r-1)&&(h.push(S,_,T),A+=3)}l.addGroup(g,A,0),g+=A}function M(y){const k=p,A=new Fe,I=new V;let D=0;const x=y===!0?e:t,b=y===!0?1:-1;for(let _=1;_<=s;_++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;const S=p;for(let _=0;_<=s;_++){const E=_/s*c+a,L=Math.cos(E),N=Math.sin(E);I.x=x*N,I.y=m*b,I.z=x*L,u.push(I.x,I.y,I.z),f.push(0,b,0),A.x=L*.5+.5,A.y=N*.5*b+.5,d.push(A.x,A.y),p++}for(let _=0;_<s;_++){const T=k+_,E=S+_;y===!0?h.push(E,E+1,T):h.push(E+1,E,T),D+=3}l.addGroup(g,D,y===!0?1:2),g+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zl extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const M=new V,y=new V,k=new V;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],y),d(t[A+2],k),c(M,y,k,w)}function c(w,M,y,k){const A=k+1,I=[];for(let D=0;D<=A;D++){I[D]=[];const x=w.clone().lerp(y,D/A),b=M.clone().lerp(y,D/A),S=A-D;for(let _=0;_<=S;_++)_===0&&D===A?I[D][_]=x:I[D][_]=x.clone().lerp(b,_/S)}for(let D=0;D<A;D++)for(let x=0;x<2*(A-D)-1;x++){const b=Math.floor(x/2);x%2===0?(f(I[D][b+1]),f(I[D+1][b]),f(I[D][b])):(f(I[D][b+1]),f(I[D+1][b+1]),f(I[D+1][b]))}}function l(w){const M=new V;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(w),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const w=new V;for(let M=0;M<r.length;M+=3){w.x=r[M+0],w.y=r[M+1],w.z=r[M+2];const y=m(w)/2/Math.PI+.5,k=g(w)/Math.PI+.5;o.push(y,1-k)}p(),u()}function u(){for(let w=0;w<o.length;w+=6){const M=o[w+0],y=o[w+2],k=o[w+4],A=Math.max(M,y,k),I=Math.min(M,y,k);A>.9&&I<.1&&(M<.2&&(o[w+0]+=1),y<.2&&(o[w+2]+=1),k<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,M){const y=w*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){const w=new V,M=new V,y=new V,k=new V,A=new Fe,I=new Fe,D=new Fe;for(let x=0,b=0;x<r.length;x+=9,b+=6){w.set(r[x+0],r[x+1],r[x+2]),M.set(r[x+3],r[x+4],r[x+5]),y.set(r[x+6],r[x+7],r[x+8]),A.set(o[b+0],o[b+1]),I.set(o[b+2],o[b+3]),D.set(o[b+4],o[b+5]),k.copy(w).add(M).add(y).divideScalar(3);const S=m(k);v(A,b+0,w,S),v(I,b+2,M,S),v(D,b+4,y,S)}}function v(w,M,y,k){k<0&&w.x===1&&(o[M]=w.x-1),y.x===0&&y.z===0&&(o[M]=k/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zl(e.vertices,e.indices,e.radius,e.details)}}class vr extends It{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/s,d=new V,p=new Fe;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const w=g+m,M=w,y=w+n+1,k=w+n+2,A=w+1;a.push(M,y,A),a.push(y,k,A)}}this.setIndex(a),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class lr extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new V,f=new V,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const w=[],M=g/n;let y=0;g===0&&o===0?y=.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let k=0;k<=t;k++){const A=k/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+M*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+y,1-M),w.push(l++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<t;w++){const M=h[g][w+1],y=h[g][w],k=h[g+1][w],A=h[g+1][w+1];(g!==0||o>0)&&d.push(M,y,A),(g!==n-1||c<Math.PI)&&d.push(y,k,A)}this.setIndex(d),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ql extends Zl{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ql(e.radius,e.detail)}}class _r extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new V,u=new V,f=new V;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,w=(s+1)*d+p;o.push(v,m,w),o.push(m,g,w)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class eh extends En{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class si extends eh{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ra extends En{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new qe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class U_ extends En{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new qe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Vo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function N_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function F_(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Uf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class ho{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class k_ extends ho{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eh:r=e,a=2*t-n;break;case Th:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Eh:o=e,c=2*n-t;break;case Th:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let k=0;k!==a;++k)r[k]=g*o[h+k]+w*o[l+k]+M*o[c+k]+y*o[u+k];return r}}class O_ extends ho{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class B_ extends ho{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ri{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new B_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new O_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new k_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case io:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return Da}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&N_(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=io;class xr extends ri{constructor(e,t,n){super(e,t,n)}}xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=no;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;class Nf extends ri{}Nf.prototype.ValueTypeName="color";class hr extends ri{}hr.prototype.ValueTypeName="number";class z_ extends ho{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let h=l+a;l!==h;l+=4)vt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class ur extends ri{InterpolantFactoryMethodLinear(e){return new z_(this.times,this.values,this.getValueSize(),e)}}ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;class yr extends ri{constructor(e,t,n){super(e,t,n)}}yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=no;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;class dr extends ri{}dr.prototype.ValueTypeName="vector";class H_{constructor(e="",t=-1,n=[],s=Cp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(G_(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ri.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=F_(c);c=Bu(c,1,h),l=Bu(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new hr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,v){if(d.length!==0){const m=[],g=[];Uf(d,m,g,p),m.length!==0&&v.push(new u(f,m,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(const v in d){const m=[],g=[];for(let w=0;w!==f[p].morphTargets.length;++w){const M=f[p];m.push(M.time),g.push(M.morphTarget===v?1:0)}s.push(new hr(".morphTargetInfluence["+v+"]",m,g))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(dr,d+".position",f,"pos",s),n(ur,d+".quaternion",f,"rot",s),n(dr,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function V_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hr;case"vector":case"vector2":case"vector3":case"vector4":return dr;case"color":return Nf;case"quaternion":return ur;case"bool":case"boolean":return xr;case"string":return yr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function G_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=V_(i.type);if(i.times===void 0){const t=[],n=[];Uf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class W_{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}}const X_=new W_;class Mr{constructor(e){this.manager=e!==void 0?e:X_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";const pi={};class q_ extends Error{constructor(e,t){super(e),this.response=t}}class Ff extends Mr{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Yi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:n,onError:s});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=pi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const m=new ReadableStream({start(g){w();function w(){u.read().then(({done:M,value:y})=>{if(M)g.close();else{v+=y.byteLength;const k=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let A=0,I=h.length;A<I;A++){const D=h[A];D.onProgress&&D.onProgress(k)}g.enqueue(y),w()}},M=>{g.error(M)})}}});return new Response(m)}else throw new q_(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Yi.add(e,l);const h=pi[e];delete pi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=pi[e];if(h===void 0)throw this.manager.itemError(e),l;delete pi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Y_ extends Mr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Yi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=so("img");function c(){h(),Yi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class j_ extends Mr{constructor(e){super(e)}load(e,t,n,s){const r=new Wt,o=new Y_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ca extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class bl extends Ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const pc=new Je,zu=new V,Hu=new V;class th{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hl,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(zu),Hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hu),t.updateMatrixWorld(),pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class K_ extends th{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class $_ extends Ca{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new K_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Vu=new Je,Nr=new V,mc=new V;class J_ extends th{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Nr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Nr),mc.copy(n.position),mc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(mc),n.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Vu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vu)}}class Z_ extends Ca{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new J_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Q_ extends th{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nh extends Ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Q_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class jr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class ex extends Mr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Yi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Yi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Yi.add(e,c),r.manager.itemStart(e)}}const ih="\\[\\]\\.:\\/",tx=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",nx="[^"+ih.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",sh),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),ax=new RegExp("^"+ix+sx+rx+ox+"$"),cx=["material","materials","bones","map"];class lx{constructor(e,t,n){const s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class xt{constructor(e,t,n){this.path=t,this.parsedPath=n||xt.parseTrackName(t),this.node=xt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new xt.Composite(e,t,n):new xt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){const t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=xt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}xt.Composite=lx;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);const K={gravity:9.81,terminal:6.8,hz:480,clear:41,drop:15.4,smash:90,lift:30,net:5.96,drive:27,block:12.4,scissorRise:.115,jumpRise:.68,hang:1,apex:2.55,referenceLeg:.797,launchHeight:.905,load:.175,absorb:.093,gatherDip:.132,bow:18,heelKick:.14,whip:12,recoil:11,landingDip:.162,gatherLean:15,reachUp:17,drawBack:14,chopAcross:21,chopDown:17,landingFold:27,armLag:16,armSweep:42,bowTurn:12,bowTilt:13,lungeDip:.112,lungeLean:12,heelRock:2,stepLean:13,stepDrive:1,impactScale:1,landingPunch:.062,lungePunch:.03,shadowSquash:.58,swishTime:.034,swishWidth:.082,swishOpacity:.78,swishSpeed:8,burstTime:.15,burstSize:.62,dustTime:.5,dustSize:.24,ringSize:.82,trailScale:1,zoomPunch:.05,attackClearance:.18,racketWeight:1.6,turnover:.068,tumble:.28,cordLoss:.56,cork:.013,maxFrame:.045,halfSpeed:.5,speed:1,stop:.085,jumpStop:.04,perfectExtra:.022,jumpSlow:.66,slowSpan:.085,assist:.75,breath:.17,streak:.085,nudge:.095,ring:.19,cameraY:5.85,cameraZ:12.62,pitch:21,fov:56,shuttleScale:2.15,gather:8,callTime:.56,shakeFrequency:46,shakeDecay:13,volume:.44,follow:.25,damping:4,highLine:2.45,base:3.45,rearApproach:1.06,recovery:.91,approach:.67,clearance:.044,stride:1.28,step:.22,run:5.7,split:.116,stepHeight:.125,faceLimit:31,reach:.996,pin:.17,shaft:.475,liftShoulder:.5,burst:.12,settleHome:.06,flatOut:2.8,counter:.05,gather:.03,overshoot:.06,snapHold:.05,snapThrough:.042,kneeRelax:.78,standing:.955,deepAt:.58,kneeBlend:.14,kneeEase:.05,looseness:1,armSpring:4.2,armDamping:.42,armDrag:23,racketDrag:34,elbowDrag:.12,shoulderSwing:.36},wt={half:6.7,wide:2.59,service:1.98,post:3.05,top:1.55,centre:1.524,line:.04},kf=i=>wt.centre+(wt.top-wt.centre)*(i/wt.post)**2;function hx(i){if(!new URLSearchParams(location.search).has("tune"))return;const e=document.createElement("details");e.id="tune",e.innerHTML="<summary>Tune</summary>";for(const[t,n]of Object.entries(K)){const s=document.createElement("label");s.textContent=t;const r=document.createElement("input");r.type="number",r.step=n>=10?1:n>=1?.05:.001,r.min=t==="hz"?240:t==="reach"?.98:n*.5,r.max=t==="reach"?.999:t==="volume"?1:n*1.6,r.value=n,r.onchange=()=>{const o=K[t];r.value=K[t]=Math.min(+r.max,Math.max(+r.min,+r.value)),i(t)===!1&&(r.value=K[t]=o)},s.append(r),e.append(s)}document.body.append(e)}const ux={"short-serve-bh":{lead:.64,drop:.09,back:!0,backFoot:1,turnBack:12,feet:[[-.17,.21,-4],[.17,-.19,32]],keys:[{t:-.8,phase:"Address",ease:0,body:[14,.83,20,13,0,0,19],arm:[-22.657,-30.384,.42,68.55,0],free:[-2.709,-33.378,.825,44.681,-65],bat:[137.374,-33.497,198.801,.25],roll:16.448,shift:0,forward:.02,heel:0},{t:-.64,phase:"Address",ease:0,body:[14,.83,20,13,0,0,19],arm:[-22.657,-30.384,.42,68.55,0],free:[-2.709,-33.378,.825,44.681,-65],bat:[137.374,-33.497,198.801,.25],roll:16.448,shift:0,forward:.02,heel:0},{t:-.3,phase:"Set",ease:.2,body:[14,.815,20,15,0,0,23],arm:[-25.817,-32.066,.42,70.175,0],free:[-1.306,-34.782,.792,44.681,-65],bat:[137.298,-36.053,198.877,.25],roll:16.964,shift:0,forward:.035,heel:0},{t:-.12,phase:"Draw",ease:.5,body:[10,.775,14,17,0,0,27],arm:[-32.854,-28.254,.42,91.502,0],free:[.985,-31.098,.84,48.32,-65],bat:[145.543,-31.93,192.199,.25],roll:14.805,shift:-.01,forward:-.045,heel:0},{t:0,phase:"Contact",ease:1.2,body:[19,.875,28,11,0,0,16],arm:[-9.587,-23.703,.42,69.029,0],free:[2.241,-43.236,.791,49.142,-65],bat:[134.771,-27.855,194.877,.25],roll:6.457,shift:0,forward:.105,heel:.7},{t:.14,phase:"Push",ease:.6,body:[18,.875,25,12,0,0,5],arm:[9.8,-10.027,.5,58.1,0],free:[28.112,-51.949,.744,49.142,-65],bat:[120,-14.802,190.907,.25],roll:-17.292,shift:0,forward:.11,heel:.8},{t:.4,phase:"Racket up",ease:.2,body:[9,.83,11,13,0,0,-4],arm:[-18.981,-23.869,.43,38.169,0],free:[42.666,-41.753,.648,48.263,-65],bat:[25.877,-15,175.298,.25],roll:-12.881,shift:0,forward:.05,heel:.2},{t:.86,phase:"Ready",ease:0,body:[0,.714,-9,30,0,0,-7],arm:[1,-6,.81,30,74],free:[47,-23,.77,29,-65],bat:[26,16,72,.25],roll:145,shift:0,forward:0,heel:0}]},"high-serve-bh":{lead:.64,drop:.09,back:!0,backFoot:1,turnBack:12,feet:[[-.17,.21,-4],[.17,-.19,32]],keys:[{t:-.8,phase:"Address",ease:0,body:[14,.83,20,13,0,0,19],arm:[-22.657,-30.384,.42,68.55,0],free:[-2.709,-33.378,.825,44.681,-65],bat:[137.374,-33.497,198.801,.25],roll:16.448,shift:0,forward:.02,heel:0},{t:-.64,phase:"Address",ease:0,body:[14,.83,20,13,0,0,19],arm:[-22.657,-30.384,.42,68.55,0],free:[-2.709,-33.378,.825,44.681,-65],bat:[137.374,-33.497,198.801,.25],roll:16.448,shift:0,forward:.02,heel:0},{t:-.3,phase:"Set",ease:.2,body:[14,.815,20,15,0,0,23],arm:[-25.817,-32.06,.42,70.175,0],free:[-1.306,-34.782,.792,44.681,-65],bat:[137.298,-36.053,198.877,.25],roll:16.964,shift:0,forward:.035,heel:0},{t:-.12,phase:"Draw",ease:.5,body:[10,.775,14,17,0,0,27],arm:[-36.091,-29.362,.42,91.275,0],free:[.985,-31.098,.84,46.927,-65],bat:[152.04,-21.205,188.153,.25],roll:16.426,shift:-.01,forward:-.045,heel:0},{t:0,phase:"Contact",ease:1.3,body:[18,.86,26,11,0,0,13],arm:[-5.389,-21.159,.42,69,0],free:[5.592,-42.581,.788,46.058,-65],bat:[130.696,-23.732,180.229,.25],roll:-2.852,shift:0,forward:.085,heel:.6},{t:.1,phase:"Snap",ease:.9,body:[21,.9,31,6,0,0,-4],arm:[11.659,4.439,.446,51.947,0],free:[34.333,-51.337,.793,46.937,-65],bat:[85.696,-8.885,182.756,.25],roll:-32.566,shift:0,forward:.12,heel:1},{t:.26,phase:"Follow-through",ease:.5,body:[19,.9,29,4,0,0,-12],arm:[7.066,17.554,.477,18.765,0],free:[46.149,-47.669,.737,46.937,-65],bat:[7.212,-10.386,168.316,.25],roll:36.688,shift:0,forward:.11,heel:.8},{t:.5,phase:"Settle",ease:.2,body:[9,.84,12,11,0,0,-8],arm:[-11.402,-8.685,.432,31.94,0],free:[43.897,-41.452,.635,46.058,-65],bat:[11.335,-10.386,176.456,.25],roll:44.443,shift:0,forward:.05,heel:.2},{t:.9,phase:"Ready",ease:0,body:[0,.714,-9,30,0,0,-7],arm:[1,-6,.81,30,74],free:[47,-23,.77,29,-65],bat:[26,16,72,.25],roll:145,shift:0,forward:0,heel:0}]},"short-serve-fh":{lead:.82,drop:.36,back:!1,backFoot:0,turnBack:40,feet:[[-.21,-.29,-68],[.19,.29,-18]],keys:[{t:-.98,phase:"Address",ease:0,body:[-42,.86,-54,3,0,-4,6],arm:[-108.965,-44.349,.746,-36.768,0],free:[-1.614,-6.746,.755,42.461,-65],bat:[-55.877,54.847,143.369,.25],roll:45.008,shift:-.06,forward:-.12,heel:0},{t:-.82,phase:"Address",ease:0,body:[-42,.86,-54,3,0,-4,6],arm:[-108.965,-44.349,.746,-36.768,0],free:[-1.614,-6.746,.755,42.461,-65],bat:[-55.877,54.847,143.369,.25],roll:45.008,shift:-.06,forward:-.12,heel:0},{t:-.52,phase:"Coil",ease:.4,body:[-47,.85,-61,4,0,-4,10],arm:[-109.632,-39.809,.771,-31.527,0],free:[1.807,-4.625,.776,43.341,-65],bat:[-46.825,57.298,154.075,.25],roll:27.416,shift:-.07,forward:-.13,heel:0},{t:-.34,phase:"Drop",ease:.8,body:[-40,.845,-52,7,0,-3,20],arm:[-105.783,-50.19,.888,-27.947,0],free:[-4.119,-6.899,.71,43.341,-65],bat:[-81.251,67.702,118.147,.25],roll:15.326,shift:-.05,forward:-.07,heel:0},{t:-.19,phase:"Swing",ease:1,body:[-24,.835,-35,10,-3,-2,25],arm:[-104.2,-50.19,.915,-43.205,0],free:[12.516,-14.484,.576,42.435,-65],bat:[-61.256,99.725,135.586,.25],roll:34.465,shift:-.02,forward:.01,heel:.2},{t:-.085,phase:"Lag",ease:1,body:[-10,.845,-20,11,-3,0,27],arm:[-84.127,-52.883,.904,-41.427,0],free:[29.866,-26.418,.537,43.341,-65],bat:[96.053,54.742,126.053,.25],roll:66.088,shift:0,forward:.06,heel:.45},{t:0,phase:"Contact",ease:1.2,body:[2,.865,-6,12,-2,0,25],arm:[-57.161,-49.072,.822,-13.335,0],free:[57.994,-34.161,.511,42.435,-65],bat:[88.281,-15.772,196.737,.25],roll:64.538,shift:.01,forward:.11,heel:.7},{t:.14,phase:"Push",ease:.6,body:[10,.89,8,9,0,0,9],arm:[-33.094,-36.629,.687,-23.359,0],free:[77.534,-38.382,.576,43.341,-65],bat:[81.375,-21.679,216.526,.25],roll:55.828,shift:.02,forward:.15,heel:.9},{t:.42,phase:"Racket up",ease:.2,body:[6,.85,6,11,0,0,-3],arm:[-12.13,-22.078,.514,2.108,0],free:[68.51,-41.205,.568,43.341,-65],bat:[16.672,-2.473,182.831,.25],roll:131.606,shift:0,forward:.08,heel:.4},{t:.9,phase:"Ready",ease:0,body:[0,.714,-9,30,0,0,-7],arm:[1,-6,.81,30,74],free:[47,-23,.77,29,-65],bat:[26,16,72,.25],roll:145,shift:0,forward:0,heel:0}]},"high-serve-fh":{lead:.94,drop:.4,back:!1,backFoot:0,turnBack:40,feet:[[-.21,-.29,-68],[.19,.29,-18]],keys:[{t:-1.1,phase:"Address",ease:0,body:[-42,.86,-54,3,0,-4,6],arm:[-108.365,-44.348,.751,-45.792,0],free:[-.008,-6.722,.755,43.639,-65],bat:[-53.321,54.847,145.925,.25],roll:40.486,shift:-.06,forward:-.12,heel:0},{t:-.94,phase:"Address",ease:0,body:[-42,.86,-54,3,0,-4,6],arm:[-108.365,-44.348,.751,-45.792,0],free:[-.008,-6.722,.755,43.639,-65],bat:[-53.321,54.847,145.925,.25],roll:40.486,shift:-.06,forward:-.12,heel:0},{t:-.64,phase:"Coil",ease:.4,body:[-50,.845,-67,1,2,-6,8],arm:[-103.355,-27.664,.723,-47.771,0],free:[3.127,-2.2,.854,43.639,-65],bat:[-36.053,50.772,163.175,.25],roll:45.574,shift:-.08,forward:-.16,heel:0},{t:-.4,phase:"Drop",ease:.8,body:[-44,.835,-58,6,1,-4,18],arm:[-104.076,-46.313,.925,-26.485,0],free:[-3.349,-7.288,.768,43.639,-65],bat:[-81.298,74.275,115.573,.25],roll:14.796,shift:-.06,forward:-.09,heel:0},{t:-.22,phase:"Swing",ease:1,body:[-24,.82,-38,9,-5,-2,26],arm:[-93.522,-60.433,.996,-35.184,0],free:[12.974,-7.87,.578,44.518,-65],bat:[-131.333,54.895,61.539,.25],roll:56.038,shift:-.02,forward:0,heel:.2},{t:-.095,phase:"Lag",ease:1,body:[-7,.83,-21,10,-7,0,30],arm:[-62.056,-63.1,.996,-68.777,0],free:[37.745,-17.263,.473,43.639,-65],bat:[-150,40,34.123,.25],roll:50.872,shift:0,forward:.07,heel:.5},{t:0,phase:"Contact",ease:1.3,body:[7,.88,-2,8,-6,0,27],arm:[-32.574,-52.622,.914,-58.419,0],free:[64.34,-27.688,.479,44.518,-65],bat:[-236.047,2.848,.685,.25],roll:21.658,shift:.02,forward:.13,heel:.75},{t:.12,phase:"Drive up",ease:1,body:[17,.93,22,3,-2,2,4],arm:[-4.829,-10.565,.573,-64.163,0],free:[69.395,-34.164,.592,44.518,-65],bat:[-285,-5.444,4.111,.25],roll:12.553,shift:.03,forward:.17,heel:.95},{t:.34,phase:"Finish",ease:.25,body:[25,.945,48,-3,3,4,-14],arm:[91.566,51.843,.536,85.238,0],free:[70.815,-34.164,.723,44.518,-65],bat:[-416.03,-19.639,-21.01,.25],roll:121.475,shift:.04,forward:.19,heel:1},{t:.7,phase:"Hold",ease:.1,body:[23,.93,45,-1,3,3,-12],arm:[98.748,38.658,.495,130.238,0],free:[69.412,-37.832,.707,44.518,-65],bat:[-409.381,-23.761,-20.981,.25],roll:217.3,shift:.04,forward:.18,heel:.9},{t:1.15,phase:"Ready",ease:0,body:[0,.714,-9,30,0,0,-7],arm:[1,-6,.81,30,74],free:[47,-23,.77,29,-65],bat:[-334,16,72,.25],roll:145,shift:0,forward:0,heel:0}]}},Vi=[0,.714,-9,30,0,0,-7],Gi=[1,-6,.81,30,74],Wi=[47,-23,.77,29,-65],Xi=[26,16,72,.25];function st(i,e,t=Vi,n=Gi,s=Wi,r=Xi,o=1){return{t:i,phase:e,v:[...t,...n,...s,...r],ease:o}}const ms=i=>st(i,"Prepare",Vi,Gi,Wi,Xi,0),gs=i=>st(i,"Recover",Vi,Gi,Wi,Xi,0),Kr=[[-.45,.045,-21],[.45,-.045,21]],oo=(i,e,t,n)=>[[-i,e,t],[i,-e,n]],La={};function br(i,e,t,n={}){const s=n.feet||Kr;La[i]={name:i,group:e,keys:t,feet:s,plant:-.115,release:.12,travel:[0,0],before:Math.max(-t[0].t+.12,.83),after:Math.max(t.at(-1).t+.08,.79),...n}}function Pa(i,e,t=!1){const n=e==="drop",s=e==="smash",r=e==="round",o=e==="jump"||r,a=e==="scissor"||o,c=s||o,l=e==="clear"||e==="scissor",h=!t&&(c||l||n),u=c?1:n?.3:l?.6:1,f=a,d=t?[[.19,.4,99],[-.19,-.4,79]]:oo(.29,-.29,-60,-22),p={hit:!0,high:!0,hard:c,hammer:h,force:u,kind:e,back:t,air:f,jump:o,feet:d,landing:oo(.29,.34,9,38),plant:o?-.56:a?-.34:-.28,release:o?.49:a?.28:.19,travel:[t?.82:-.72,-1.55],before:o?1.49:1.26,after:o?1.22:1.14},v=[ms(-.86),st(-.59,"Turn",[66,.84,91,13,-4,30,-21],[34,-16,.69,22,55],[52,-18,.76,33,-75],[28,-20,108,.25]),st(-.34,"Load",[111,.78,144,14,-6,69,-32],[66,12,.55,66,34],[118,-10,.86,30,-70],[-5,-38,121,.32],.55),st(-.16,"Drive",[103,.854,130,6,-6,56,-37],[71,42,.61,110,24],[124,-24,.8,28,-62],[-31,-50,125,.42]),st(-.078,"Swing",[88,.91,107,0,-5,40,-37],[55,59,.81,115,31],[128,-36,.76,28,-64],[-26,-34,141,.65]),st(0,"Contact",[68,.925,79,4,-3,25,-31],[29,68,.991,106,65],[150,-30,.82,28,-67],[c?17:n?4:-11,-19,174,.99]),st(.1,n?"Hold":"Follow-through",[62,.89,62,12,0,16,-16],[n?29:18,n?54:24,.9,74,96],[146,-20,.9,26,-66],[n?23:69,-24,196,.64]),st(.27,"Brake",[50,.813,39,19,3,7,-4],[12,n?30:-6,.76,42,99],[104,-34,.76,24,-66],[n?44:86,-15,153,.46]),gs(.74)],m=[ms(-.77),st(-.56,"Prepare",[-38,.85,-59,6,-2,-8,-21],[-50,6,.68,47,83],[3,12,.77,24,-70],[9,27,79,.24]),st(-.355,"Load",[-57,f?.71:.8,-81,-7,-3,-12,-36],[-114,32,.65,79,66],[-8,51,.93,27,-71],[-16,22,93,.25],.55),st(-.213,"Drive",[-41,.939,-72,-13,-5,-9,-41],[-125,42,.74,112,47],[-11,53,.9,25,-71],[-48,15,88,.31]),st(-.115,"Swing",[-12,.955,-47,-13,-9,-5,-42],[-97,57,.76,137,28],[-9,20,.75,22,-76],[-72,3,66,.4]),st(-.059,"Whip",[5,.957,-22,-9,r?-22:-11,0,-40],[-50,71,.884,136,36],[4,-9,.63,29,-67],[-46,6,36,.57]),st(0,"Contact",[18,.95,9,c?4:-2,r?-29:-9,r?9:-4,-29],[r?25:-12,r?71:74,.992,120,67],[9,-32,.6,36,-66],[c?17:n?4:-10,r?-17:11,0,1]),st(.068,n?"Hold":"Follow-through",[26,.92,32,c?20:9,r?-19:-6,0,-10],[11,n?57:c?21:40,.94,76,108],[34,-42,.68,37,-72],[n?28:c?81:53,-7,-35,.75]),st(.19,"Brake",[30,f?.93:.83,48,c?28:17,1,1,1],[33,n?19:c?-39:-12,.81,39,131],[74,-40,.75,41,-72],[n?63:c?119:88,-40,-48,.52],.6),st(.36,"Land",[18,.754,22,21,5,0,-3],[31,-33,.7,24,112],[42,-41,.62,34,-65],[79,-33,1,.33]),gs(.74)];br(i,"Rear court",t?v:h?Of(r,{a:1,b:1},!o,e==="scissor"?"clear":e):m,p)}function Of(i,{a:e,b:t},n,s="smash"){const r=Math.atan2(t,e)*180/Math.PI,o=Math.hypot(e,t)/(e+t),a=(h,u,f)=>[h,r+u,o,0,f],c=(h,u,f,d,p,v,m,g=1)=>{const w=st(h,u,f,d,p,v,g);return w.v.push(m),w},l=[c(-1.22,"Prepare",Vi,Gi,Wi,Xi,145,0),c(-.97,"Drop step",[-34,.824,-49,7,-2,-12,-25],[-69,21,.73,24,76],[18,30,.82,19,-70],[14,14,-4,.22],167),c(-.783,"Approach",[-54,.85,-67,1,-2,-13,-34],[-116,r-7,.74,8,65],[23,43,.9,18,-72],[6,10,-67,.23],194,.72),c(-.622,"Track",[-59,.813,-74,-4,-1,-15,-38],[-126,r-4,.735,5,57],[24,54,.96,17,-73],[5,7,-82,.25],206),c(-.501,"Gather",[-65,.65,-79,4,-3,-14,-38],a(-129,-7,51),[24,46,.94,16,-75],[11,8,-87,.23],215,.56),c(-.406,"Drive",[-66,.69,-81,-4,-3,-14,-41],a(-132,-3,47),[25,53,.969,14,-76],[12,6,-91,.24],218),c(-.338,"Take-off",[-64,.905,-82,-16,-4,-14,-42],a(-135,0,43),[18,67,.977,13,-77],[10,7,-94,.26],222),c(-.236,"Loaded",[-56,.905,-80,-19,-6,-12,-45],a(-137,0,38),[19,62,.982,14,-78],[7,7,-95,.31],223,.52),c(-.183,"Bow",[-43,.905,-74,-22,-9,-9,-46],a(-138,3,33),[36,51,.964,15,-78],[-3,8,-93,.34],221,.53),c(-.148,"Elbow drive",[-32,.905,-63,-23,-10,-6,-46],[-131,r+7,.748,-38,27],[36,38,.917,18,-80],[-46,5,-86,.38],198),c(-.109,"Elbow lead",[-17,.905,-50,-21,-12,-3,-44],[-125,49,.668,-92,24],[30,17,.813,26,-79],[-124,1,-80,.44],152),c(-.081,"Racket drop",[-7,.905,-41,-18,i?-19:-14,-2,-43],[-110,57,.641,-104,26],[16,0,.724,31,-77],[-151,2,-77,.48],137,.54),c(-.044,"Drive up",[4,.905,-27,-12,i?-24:-16,0,-41],[-122,69,.81,-111,34],[-9,-17,.649,34,-74],[-125,5,-67,.56],132),c(-.021,"Extend",[12,.905,-13,-5,i?-28:-18,i?5:-2,-36],[i?-160:-147,69,.885,i?-158:-148,46],[-15,-28,.592,29,-71],[-70,i?-7:8,-44,.78],143),c(0,"Contact",[21,.905,6,9,i?-30:-16,i?10:-3,-30],[i?28:-12,i?69:71,.995,i?46:7,68],[-17,-36,.546,24,-68],[19,i?-16:9,0,1],207,1.26),c(.021,"Snap over",[27,.905,19,15,i?-25:-13,3,-22],[i?22:-3,70,.993,i?56:33,88],[0,-43,.586,31,-69],[86,i?-21:-5,32,.97],258),c(.048,"Hammer",[33,.905,33,26,i?-19:-9,2,-12],[i?20:1,62,.989,i?65:53,103],[28,-48,.625,37,-72],[121,-16,44,.89],292),c(.084,"Chop",[40,.905,48,41,i?-21:-15,2,-4],[i?22:10,45,.963,71,118],[66,-46,.712,42,-72],[143,-28,49,.74],313),c(.128,"Fold",[45,.905,62,54,i?-26:-19,1,3],[18,18,.909,65,131],[95,-33,.803,42,-74],[161,-49,46,.65],320),c(.194,"Fold through",[46,.905,71,58,i?-28:-23,0,7],[70,-28,.855,46,138],[113,-18,.92,35,-76],[189,-71,14,.53],302,.8),c(.253,"Across hip",[42,.905,63,51,i?-23:-18,0,6],[132,-51,.833,31,129],[112,-23,.913,33,-75],[211,-69,-27,.46],276),c(.338,"Land",[31,.905,42,41,-10,0,1],[72,-39,.754,32,111],[92,-36,.822,31,-69],[106,-44,7,.37],226),c(.42,"Step through",[21,.711,23,34,-5,0,-3],[22,-21,.75,27,93],[62,-39,.737,26,-68],[55,-13,46,.33],177),c(.548,"Run out",[5,.764,-8,29,-2,0,-7],[-8,-14,.771,24,81],[41,-36,.731,28,-66],[36,9,61,.28],151),c(.725,"Recover",[-7,.824,-16,19,-2,0,-6],[4,-18,.716,25,78],[13,-20,.703,27,-66],[22,14,70,.26],146),c(.946,"Base",Vi,Gi,Wi,Xi,145,0)];if(n){const h=l.filter(u=>u.t>=-.236&&u.t<=.253);for(const u of h)u.v[1]=.94-.12*Math.min(1,Math.abs(u.t)/.25)**2;l.splice(0,l.length,c(-.77,"Prepare",Vi,Gi,Wi,Xi,145,0),c(-.55,"Turn",[-39,.852,-57,9,-2,-8,-21],[-104,12,.7,18,70],[22,44,.91,19,-70],[16,6,-34,.22],167),c(-.35,"Plant",[-58,.8,-74,1,-4,-12,-37],a(-125,-6,51),[11,48,.94,16,-75],[11,8,-81,.23],205),...h,c(.384,"Recover",[21,.795,29,30,4,0,-2],[30,-30,.76,27,96],[94,-24,.85,26,-68],[70,-24,30,.34],192),c(.74,"Base",Vi,Gi,Wi,Xi,145,0))}if(s==="clear"||s==="drop"){const h=l.find(u=>u.t===0).v;h[0]=18,h[2]=9,h[3]=-2,h[4]=-9,h[5]=-4,h[7]=-20,h[8]=67}if(s==="clear")for(const h of l)h.t===0&&(h.v[17]=-10),h.t>0&&h.t<.7&&(h.v[3]*=.6,h.t<.2?(h.v[8]+=14,h.v[9]=Math.min(.985,h.v[9]+.012),h.v[17]-=30):h.t<.36&&(h.v[8]+=22,h.v[9]=Math.min(.96,h.v[9]+.04)));if(s==="drop"){const h=l.find(u=>u.t===0);h.v[17]=4,l.splice(l.indexOf(h)+1,l.length,c(.03,"Snap over",[24,.92,20,8,-12,3,-18],[8,64,.975,38,84],[2,-40,.62,31,-69],[50,-15,10,.9],258),c(.08,"Hammer",[28,.91,26,12,-9,2,-12],[12,46,.94,48,96],[20,-42,.7,33,-72],[66,-17,16,.8],294),c(.2,"Check",[28,.85,28,15,-5,1,-8],[8,20,.85,46,92],[48,-34,.78,34,-70],[76,-10,34,.5],300,.6),c(.4,"Recover",[10,.79,6,22,0,0,-6],[8,0,.78,36,78],[40,-22,.74,30,-66],[38,14,60,.3],205),c(.74,"Base",Vi,Gi,Wi,Xi,145,0))}for(const{v:h,t:u}of l)u>=0&&(h[7]-=180,h[8]=180-h[8],h[10]-=180);return l}const Go=[[0,[-.24,0,-.27,-56,0],[.22,0,.423,-24,0]],[.085,[-.24,.17,-.407,-44,28],[.23,.15,.17,6,20]],[.18,[-.23,.39,-.539,-36,52],[.22,.34,-.25,14,45]],[.295,[-.22,.47,-.54,-10,60],[.21,.44,-.446,9,56]],[.395,[-.235,.506,-.508,-8,63],[.232,.482,-.447,8,59]],[.425,[-.24,.475,-.423,-9,58],[.239,.466,-.448,12,56]],[.493,[-.244,.284,-.173,-7,44],[.257,.278,-.263,10,44]],[.606,[-.252,.09,.246,-8,24],[.275,.076,.031,13,28]],[.733,[-.28,.071,.392,-12,9],[.303,.027,.093,17,14]],[.87,[-.345,.052,.39,-15,0],[.363,-.019,-.051,21,5]],[1,[-.439,.088,.28,-17,0],[.439,0,-.132,26,0]]];function Wo(i,e,t,n=!1,s=!1){const r=e==="lob",o=e==="block",a=e==="net",c=(t?1:-1)*(n?69:s?43:24),l=c+31,h=c+(t?53:28),u=s?.53:.583,f=c+(t?5:-9),d=s?-39:o?-21:r?-32:-19,p=t?159:21,v=t?-1:1,m=a?84:o?73:109,g=[f,d,s?.991:a?.877:.93,t?17:36,t?37:105],w={dir:c,lead:s?.598:.535,trail:Math.sqrt(.988**2-u*u)};br(i,n||s||e==="reach"?"Lunges":"Strokes",[ms(-.59),st(-.38,"Prepare",[l*.47,.849,h*.65,16,c*-.09,c*.4,1],[f*.6,-9,.78,26,73],[46,-27,.74,33,-68],[19,v*32,t?111:52,.18]),st(-.219,"Load",[l*.84,.763,h*.88,23,-c*.18,c*.7,6],[f+(t?19:-20),d+11,.85,t?22:40,t?48:85],[69,-21,.82,39,-78],[r?-26:-9,v*(m-14),p+v*21,.21]),st(-.09,"Swing",[l,.636,h,s?34:27,-c*.25,c*.75,12],[f+(t?8:-8),d+4,.91,g[3],g[4]],[99,-16,.912,48,-79],[r?-43:-17,v*(m+3),p+v*9,.29]),st(0,"Contact",[l,u,h,s?37:30,-c*.28,c*.78,15],g,[143,-9,.967,43,-81],[r?-33:a?-18:-9,v*m,p,r?.93:.61]),st(.115,"Follow-through",[l,u+.037,h-7,s?34:27,-c*.27,c*.7,6],[f+(t?3:7),d+(r?39:a?5:12),.916,29,g[4]+v*8],[129,-17,.895,41,-76],[r?9:-12,v*(m-(r?47:a?7:17)),p-v*9,.49],.45),st(.33,"Push",[l*.6,.752,h*.6,22,-c*.13,c*.32,-7],[f*.53,r?12:-16,.74,27,79],[55,-26,.72,34,-70],[27,v*36,t?115:43,.32]),gs(.63)],{hit:!0,back:t,lunge:!0,stretch:s,feet:w,plant:-.072,release:.105,travel:[Math.sin(c*Math.PI/180)*1.58,Math.cos(c*Math.PI/180)*1.58],before:1,after:1})}function dx(i,e,t=!1,n=!1){const s=e?1:-1,r=t?16:41,o=e?151:26,a=e?41:-38,c=e?-1:1,l=t?-32:1,h=e&&!t?62:0;br(i,t?"Service":"Strokes",[ms(t?-.8:-.49),st(t?-.54:-.32,"Prepare",[a*.58,.86,a*.84,12,0,0,t?13:-4],[s*19,-15,.71,29,72],t?[-21,-17,.92,35,-67]:[30+h,-19,.74,34,-74],[17,c*43,e?120:46,.26]),st(t?-.26:-.173,"Load",[a*.71,.81,a*1.1,13,3,0,t?19:0],[s*(r+(n?74:25)),l+5,.67,45,e?48:77],t?[-19,-24,.97,37,-88]:[44+h,-17,.81,35,-67],[-21,c*(t?106:53),o+c*22,.25]),st(-.071,"Swing",[a*.25,.844,a*.66,11,2,0,t?12:0],[s*(r+13),l,.767,38,e?44:91],[35+h,-26,.76,33,-74],[-13,c*(t?108:72),o+c*15,.45]),st(0,"Contact",[0,.875,e?18:4,13,3,s*13,t?6:1],[s*r,l,t?.83:.916,31,e?38:103],[56+h,-29,.8,29,-66],[t?n?-34:-17:2,c*(t?101:75),o,t&&!n?.55:1]),st(.133,"Follow-through",[-a*.39,.89,-a*.58,16,-3,0,-7],[s*(t&&!n?14:3),t&&!n?-23:n?26:9,.83,26,e?58:112],[58+h*.8,-32,.74,28,-60],[32,c*(t&&!n?89:33),o-c*25,.54]),gs(.53)],{hit:!0,back:e,serve:t,feet:oo(.32,e?.157:-.157,-21,23),travel:t?[0,0]:[s*.94,.22],plant:t?-.61:-.15,before:t?1.18:.87})}for(const i of[!1,!0]){const e=i?"-bh":"-fh";for(const t of["clear","drop","smash"])Pa(t+e,t,i);for(const t of["net","lob","block"])Wo(t+e,t,i);Wo("front-lunge"+e,"reach",i),Wo("side-lunge"+e,"reach",i,!0),Wo("full-stretch"+e,"reach",i,!1,!0),dx("drive"+e,i)}Pa("jump-smash","jump");Pa("scissor-jump","scissor");Pa("round-the-head","round");for(const[i,e,t,n]of[["ready",0,0,0],["split-step",0,0,0],["side-steps",-2.1,0,-19],["running-back",-.7,-2.62,-41],["forward-steps",.48,2.38,11],["recovery",1.22,-1.68,16],["turn-and-step-back",-1,-1.86,-71]]){const s=i==="ready",r=i.startsWith("turn"),o=i==="split-step",a=t<0,c=!t,l=i==="forward-steps",h=a?-32:-3,u=[ms(-1.06),st(-.84,"Read",[n*.26,.687,n*.12,28,2,n*.59,a?-21:-7]),st(-.53,"Push",[n*.72,.737,n*.48,l?34:22,-5,n*.47,a?-25:-7],[h,-4,.71,27,73],[41,-18,.77,31,-73],[23,21,76,.28]),st(-.245,"Stride",[n,.784,n*.94,a?15:24,1,n*.35,a?-27:-10],[a?-55:-7,a?17:-6,.735,33,68],[24,a?19:-12,.807,24,-70],[13,27,78,.28]),st(-.015,"Brake",[n*.77,.666,n,a?19:31,5,n*.2,a?-18:-5],[h,a?13:0,.797,26,73],[35,-14,.743,33,-75],[19,12,74,.32]),st(.24,"Reverse",[n*.24,.723,n*.63,32,1,-n*.3,-9],[2,-6,.8,34,81],[58,-17,.687,32,-66],[29,-2,68,.29]),st(.56,"Recover",[-n*.33,.756,-n*.26,25,-4,-n*.2,-10],[14,-12,.74,31,76],[19,-13,.726,26,-67],[28,14,72,.24]),gs(1.03)];br(i,"Footwork",s||o?[ms(-1.06),st(0,o?"Hop":"Track"),gs(1.03)]:u,{quiet:s,travel:[e,t],feet:r?oo(.25,-.32,-65,-29):c?Kr:oo(.32,l?.23:-.23,-26,13),plant:0,release:.065,before:1.06,after:1.03})}for(const i of[!0,!1])br(i?"point-won":"point-lost","Reactions",[ms(-.7),st(-.32,"Exhale",[-13,.828,-23,18,6,-14,8],[-46,-48,.74,32,78],[26,-36,.68,30,-70],[25,44,55,.38]),st(0,i?"Fist pump":"Slump",i?[-6,.955,15,-5,-6,16,-23]:[6,.847,4,29,8,-9,36],i?[-36,56,.9,40,87]:[-46,-66,.88,40,87],i?[10,48,.65,79,-77]:[32,-68,.88,27,-59],[36,i?26:110,47,.44],.2),st(.24,"Settle",[2,.912,9,i?4:26,3,13,i?-9:33],[-31,-42,.78,34,81],i?[2,12,.49,29,-86]:[29,-62,.86,23,-62],[34,68,46,.37]),gs(.86)],{quiet:!0,won:i,after:1});function fx(i,e){const t=e.keys.map(n=>{const s=st(n.t,n.phase,n.body,n.arm,n.free,n.bat,n.ease);return s.v.push(n.roll,n.shift,n.forward,n.heel),s});br(i,"Service",t,{hit:!0,serve:!0,back:e.back,backFoot:e.backFoot,turnBack:e.turnBack,feet:e.feet,lead:e.lead,drop:e.drop,travel:[0,0],plant:-.6,release:.1,before:-t[0].t,after:t.at(-1).t})}for(const[i,e]of Object.entries(ux))fx(i,e);for(const i of Object.values(La)){if(i.hammer||i.serve)continue;const e=i.group==="Footwork"?i.keys.map((t,n)=>[145,145,145,161,149,141,143,145][n]):i.high?i.back?[145,151,192,204,192,166,193,201,145]:[145,179,202,229,244,231,211,228,224,193,145]:i.lunge?i.back?[145,82,24,7,9,38,86,145]:[145,172,196,211,212,190,166,145]:i.hit?i.back?[145,96,44,21,17,51,145]:[145,171,210,212,204,181,145]:[145,157,166,159,145];i.keys.forEach((t,n)=>t.v.push(e[n]))}function rh(i,e){const t=i.keys;let n=0;for(;n<t.length-2&&t[n+1].t<e;)n++;const s=t[n-1],r=t[n],o=t[n+1],a=t[n+2],c=o.t-r.t,l=Math.max(0,Math.min(1,(e-r.t)/c));return r.v.map((h,u)=>{const f=i.hammer&&u===9,d=o.v[u],p=s&&!(f&&r.t===0)?r.ease*(d-s.v[u])/(o.t-s.t):0,v=a&&!(f&&o.t===0)?o.ease*(a.v[u]-h)/(a.t-r.t):0;return h+(d-h)*l*l*(3-2*l)+c*l*(1-l)*((1-l)*p-l*v)})}const je=(...i)=>new V(...i),Dt=Math.PI/180,Be=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Ke=i=>Be(i)**2*(3-2*Be(i)),gc=i=>{const e=Be(i);return e*e*e*(10+e*(6*e-15))},Gu=i=>i>0&&i<1?Math.sin(Math.PI*i)**2:0,Sl=i=>je(Math.sin(i*Dt),0,Math.cos(i*Dt)),Fr=i=>i===0?-1:1,Vr=(i,e)=>je(i,0,e);function Fi(i,e,t){return e.map(([n,s,r])=>({p:i.clone().addScaledVector(Vr(n,s),t),yaw:r}))}function px({clip:i,back:e,d:t,side:n,lead:s,urgent:r,fast:o,late:a,need:c,reach:l}){const h=(d,p,v=.55,m=.44)=>({name:d,beats:[[p,0,v],[1-p,m,1]]}),u=(d,p,v=.51)=>({name:d,beats:[[p,0,.37,v],[1-p,.234,.766],[p,.63,1]]}),f=d=>({name:"chasse",beats:[[d,0,.354,.505],[1-d,.156,.752,1,"close"],[d,.505,1]]});if(!c[0]&&!c[1])return{name:"hold",beats:[]};if(!c[0]||!c[1])return{name:e?"push back":i.lunge?"lunge":"reach",beats:[[c[0]?0:1,0,1]]};if(e){const d=i.air?1:i.lunge?0:i.high&&i.back?1:s;return t>2.55&&i.lunge?{name:"push and cross",beats:[[0,0,.435,.597],[1,.265,.781],[0,.562,1]]}:t>2.55&&i.hit?u("push and cross",d):i.high&&i.back?h("unwind",1,.6,.411):i.lunge?a&&t<1.02?h("push through",1,.55,.31):h(a?"drive out":"push back",0,.709,.442):i.jump?h("run out",1,.628,.326):n&&t>1.51?f(d):o&&a?h("push back",d,.62,.34):n||o?h("shuffle in",d,.67,.33):t>1.92?h("push and glide",i.name==="forward-steps"?0:d,.695,.329):h(a?"drive out":"push back",d,.57,.423)}return i.lunge?t>2.48?u("cross and lunge",0,.39):h("step and lunge",1,.526,n&&!i.back?.258:t>2.05?.276:.369):i.high&&i.back?l[1]<1.22?h("backhand pivot",1):u("backhand turn",1,.58):t>3.01?{name:"rear chase and plant",beats:[[0,0,.342,.308],[1,.161,.554,.59],[0,.405,.819],[1,.627,1]]}:i.jump&&t>1.3?u("drop and cross",0):n?t>1.48?f(s):h("side push",s,.61,.33):i.high||s===1?r&&t>1.63&&!i.high?f(0):t>1.86?u("drop and cross",0):h("turn and drop",1,.55,.42):t>1.9?u("forward cross",0):h("forward drive",1)}function mx(i,e,t,n,s,r,o,a=!0,c={}){const l=i.leg,h=[[],[]],u=e.stretch&&e.back?[Kr[0],[.45,-.185,25]]:Kr,f=c.startFeet||Fi(t,e.serve?e.feet:u,l),d=Q=>{var fe;return((fe=h[Q].at(-1))==null?void 0:fe.to)||f[Q]};function p(Q,fe,be,ve,H,Ne,_e){h[Q].push({i:Q,t:fe,end:be,from:d(Q),to:ve,height:H*l,type:Ne,..._e})}const v=e.lunge?[0,1].map(Q=>{const fe=e.feet,be=e.keys.find(H=>H.t===0).v[0];return{p:n.clone().addScaledVector(Sl(be+90),Fr(Q)*i.hip).addScaledVector(Sl(fe.dir),(Q?-fe.trail:fe.lead)*l),yaw:fe.dir+(Q?56:0)}}):Fi(n,e.name.startsWith("drive")?e.feet.map(([Q,fe,be])=>[Q*1.35,fe,be]):e.feet,l),m=e.air?(e.jump?K.jumpRise:K.scissorRise)*l/K.referenceLeg:0,g=Math.sqrt(2*m/K.gravity)*K.hang,w=-g,M=e.jump?w-K.load:e.plant,y=e.jump?g+K.absorb:e.release,k=Q=>m?m*Math.max(0,1-Math.abs(Q/g)**K.apex):0,A=e.name==="split-step",I=!e.quiet&&!e.serve&&!A,D=Vr(Be((n.x-t.x)/l*.072,-.1,.1),.115).multiplyScalar(e.jump?l:0),x=n.clone().sub(D),b=n.clone().add(D),S=(Q,fe)=>Fi(Q,fe.slice(1).map(([be,,ve,H])=>[be,ve,H]),l),_=e.jump?S(x,Go[0]):v,T=e.jump?S(b,Go.at(-1)):e.air?Fi(n,e.landing,l):_,E=e.jump?Math.min(.072,(o-g)*.16):0,L=e.jump?{p:T[0].p.clone().addScaledVector(Vr(-.022,-.043),l),yaw:-17}:null,N=e.serve?Fi(n,e.feet,l):Fi(s,u,l),U=(Q,fe)=>Q.p.distanceTo(fe.p)<.58*l;if(I)for(const Q of[0,1]){const fe=Q===0&&L?L:T[Q];U(N[Q],fe)&&Math.abs(N[Q].yaw-fe.yaw)<65&&(N[Q]=fe,!c.startFeet&&t.equals(s)&&(f[Q]=fe))}const z=r+M,q=A?.158:Math.min(K.split*1.24,z*.203),de=A?-.079:Be((c.splitAt??-r+.12)-q*.56,-r+.014,M-q-.13),re=de+q,pe=!e.quiet&&!e.serve&&!c.received;if(pe){const Q=A?f:Fi(t,[[-.499,.056,-24],[.499,u===Kr?-.056:-.188,24]],l);for(const fe of[0,1]){const ve=!A&&U(Q[fe],_[fe])&&f[fe].p.distanceTo(_[fe].p)<.58*l&&Math.abs(_[fe].yaw-f[fe].yaw)<78?_[fe]:Q[fe];p(fe,de,re,ve,.087,"split")}}const Te=[];function W(Q,fe,be,ve,H,Ne){const _e=fe.clone().sub(Q),De=_e.length()/l,Se=H-ve,He=Math.abs(_e.x)>Math.abs(_e.z)*1.25,Re=He?_e.x<0?0:1:_e.z<0?1:0,O=De*l>Se*K.run*.58,C=be.map((X,j)=>X.p.distanceTo(d(j).p)/l),te=be.map((X,j)=>C[j]>.001||Math.abs(d(j).yaw-X.yaw)>1),ge=c.fast??(e.hard||e.name.startsWith("drive")),Me=c.late??(e.stretch||O),{name:me,beats:Ce}=px({clip:e,back:Ne,d:De,side:He,lead:Re,urgent:O,fast:ge,late:Me,need:te,reach:C}),Ie=me==="push and glide"||me==="shuffle in",Ue=Ne?Ie?.455+.098*Math.max(0,De-1.5):(e.jump?.532:.561)+.152*Math.max(0,De-1.6):.61+.103*De,Ye=Math.min(Se,Ce.length===1?.37:Ue),P=Ne?ve:e.lunge?H-Ye:Math.min(H-Ye,ve+.068),G={name:me,start:P,end:P+Ye,source:Q,target:fe,back:Ne,d:De,dir:_e.normalize(),fast:ge,late:Me,glide:Ie,beats:[]};Te.push(G);for(const[X,j,ee,we=1,he]of Ce){const Ae=be[X],B=d(X),ae=e.high&&e.back&&!Ne?67:Ne?Fr(X)*16:He?Fr(X)*18:_e.z<0?-42:6,Z=we===1?Ae:{p:B.p.clone().lerp(Ae.p,we),yaw:ae},ue=U(B,Z)&&Math.abs(B.yaw-Z.yaw)>45,Le=e.lunge&&!Ne&&X===0&&we===1?"heel":Ne?"push":"stride",Ge=ue?.035:K.stepHeight*Be(B.p.distanceTo(Z.p)/l*.72,.55,He?.81:Ie?.9:1.19);p(X,P+Ye*j,P+Ye*ee,Z,Ge,Le,{glide:Ie,phase:Ne?"return":"out",pattern:me,role:ue?"pivot":he||(ee===1?"brake":we<1?"open":"drive")}),G.beats.push(h[X].at(-1))}return G}if(e.serve&&c.startFeet){const Q=Fi(t,e.feet,l);let be=(c.stepAt??-r)+.02;for(const ve of e.backFoot?[0,1]:[1,0])f[ve].p.distanceTo(Q[ve].p)<.07*l&&Math.abs(f[ve].yaw-Q[ve].yaw)<14||(p(ve,be,be+.19,Q[ve],.085,"stride"),be+=.13)}let se=null;if(I){const Q=W(t,x,_,pe?re+.036:-r,M,!1);if(e.air)for(let be=0;be<2;be++)p(be,w,g,T[be],0,"scissor");L&&p(0,g,g+E,L,0,"lower");const fe=W(b,s,N,e.jump?g+.106:y,o,!0);if(e.jump){const be=[0,1].map(H=>({keys:Go.map(Ne=>({t:Ne[0],v:Ne[H+1],ease:.84}))})),ve=H=>n.clone().addScaledVector(D,H/g);se={down:E,span:fe.end-g,start:Q.start,touch:b,centreAt:ve,kicks:be}}}const ne=Q=>Q<.12?Q*Q/.2112:Q>.88?1-(1-Q)*(1-Q)/.2112:(Q-.06)/.88;function $(Q,fe){let be=f[Q],ve=0,H=-1;for(const[Ne,_e]of h[Q].entries()){if(fe<_e.t)break;if(fe>=_e.end){be=_e.to,H=Ne,ve=_e.type==="heel"?-15*(1-Ke((fe-_e.end)/.068)):0;continue}const De=(fe-_e.t)/(_e.end-_e.t),Se=_e.glide?ne(De)+(_e.role==="brake"?1:-1)*.045*Math.sin(Math.PI*De)**2:_e.pattern==="chasse"&&_e.role!=="open"?Ke(De)+(_e.role==="close"?-.092:.092)*Math.sin(Math.PI*De)**2:Ke(De),He=_e.from.p.clone().lerp(_e.to.p,Se);_e.arc&&He.addScaledVector(_e.arc,Math.sin(Math.PI*De)**2);const Re=_e.type==="scissor",O=Math.sin(Math.PI*De);if(Re&&e.jump){const[te,ge,Me,me,Ce]=rh(se.kicks[Q],De),Ie=Ke((De-.17)/.17)*Ke((.523-De)/.106),Ue=i.rest.R.thigh/l,Ye=((a?K.impactScale*K.heelKick:0)-Math.max(0,Ue-.51)*1.12)*Ie;return He.copy(se.centreAt(fe)).addScaledVector(je(te,ge+Ye,Me),l),He.y+=k(fe),{p:He,yaw:me,pitch:Ce,plant:De===0?Ne:null,type:_e.type,u:De}}if(_e.type==="lower")return He.y=Go.at(-1)[1][1]*l*(1-De),{p:He,yaw:_e.from.yaw+(_e.to.yaw-_e.from.yaw)*Se,pitch:0,plant:null,type:_e.type,u:De};He.y=Re?k(fe)+l*O*(Q?.085:.165):_e.height*O**1.25,Re&&(He.x+=Fr(Q)*l*.125*O);const C=Re?O*(Q?24:35):_e.type==="heel"?12*O-15*Se:O*12;return{p:He,yaw:_e.from.yaw+(_e.to.yaw-_e.from.yaw)*Se,pitch:C,plant:null,type:_e.type,u:De}}return{p:be.p.clone(),yaw:be.yaw,pitch:ve,plant:H}}for(const Q of h.flat()){if(!["stride","push","heel"].includes(Q.type))continue;const fe=Q.to.p.clone().sub(Q.from.p),be=Vr(-fe.z,fe.x).normalize();let ve=0;for(let H=1;H<12;H++){const Ne=H/12,_e=Q.t+(Q.end-Q.t)*Ne,De=$(Q.i,_e).p.sub($(1-Q.i,_e).p);if(De.y=0,De.length()>.405*l)continue;const Se=De.dot(be),He=Math.sqrt(Math.max(0,(.463*l)**2-De.lengthSq()+Se*Se)),Re=(Math.sign(Se||1)*He-Se)/Math.sin(Math.PI*Ne)**2;Math.abs(Re)>Math.abs(ve)&&(ve=Be(Re,-.33*l,.33*l))}ve&&(Q.arc=be.multiplyScalar(ve))}const xe=Te.map(Q=>{const fe=Math.max(-r,Q.start-.06),be=Q.back?Math.min(o,Q.end+.06):Math.min(M,Q.end+.05),ve=Be((K.flatOut-Q.d*l/(Q.end-Q.start))/1.6),H=Q.back?se?0:-K.settleHome:K.burst;return{lo:fe,hi:be,shift:H*ve*(be-fe)}}).filter(Q=>Q.shift&&Q.hi-Q.lo>.12),Pe=Q=>{for(const{lo:fe,hi:be,shift:ve}of xe)if(Q>fe&&Q<be)return Q+ve*Math.sin(Math.PI*(Q-fe)/(be-fe))**2;return Q};return{tracks:h,passages:Te,finish:N,before:r,after:o,launch:w,land:g,settle:M,release:y,rise:m,attack:se,sample(Q){const fe=Pe(Q),be=[$(0,fe),$(1,fe)],ve=t.clone(),H=Vr(0,0);let Ne=0,_e=0,De=0,Se=0,He=0,Re=0;for(const ge of Te){const{start:Me,end:me,source:Ce,target:Ie,back:Ue,dir:Ye,d:P}=ge,G=Ue&&se?g:Math.max(-r,Me-(Ue?ge.glide?.052:.081:.063)),X=Math.min(me+(Ue?se?0:.026:e.jump?.04:.066),Ue?o:0),j=Be((fe-G)/(X-G)),ee=Ke(j)+(e.lunge&&Ue?.057*Math.sin(j*Math.PI)**2:0);if(fe>=G&&ve.copy(Ce).lerp(Ie,ee),!ge.beats.length)continue;const we=Be(P,.33,1);if(!Ue){const ae=we*(ge.late?.35:1),Z=Gu((fe-G+.1)/.2)*Ke((fe+r)/.09),ue=Gu((fe-X+.13)/.34);ve.addScaledVector(Ye,l*(ue*K.overshoot*(se?.4:1)*we-Z*K.counter*ae)),Re+=Z*ae,H.addScaledVector(Ye,ue*we*.55-Z*ae*.5)}if(j===0||j===1)continue;const he=Math.sin(Math.PI*j)**2,Ae=Math.sin(Math.PI*Be((j-.68)/.32))**2;Ne+=we*(he-.67*Ae),_e+=we*Ae;for(const ae of ge.beats){if(ae.end===me||ae.role==="close")continue;const Z=Ke(1-Math.abs(fe-ae.end-.028)/.153)*he;Ne-=.78*Z,De+=Fr(ae.i)*Z}Ue&&ge.fast&&(Se=he*(ge.late?1:.68)),!Ue&&e.high&&(He=he*(e.back?1:-1));const B=Be((gc(j+.02)-2*gc(j)+gc(j-.02))/4e-4/6,-1.1,1.1);H.addScaledVector(Ye,we*(B+.35*he))}const O=k(fe);if(se){if(fe>=w&&fe<=g)ve.copy(se.centreAt(fe));else if(fe>M&&fe<w){const ge=(fe-M)/(w-M);ve.lerp(se.centreAt(fe),Ke(ge))}}const C=be[0].type==="split"?Math.sin(be[0].u*Math.PI)**1.5:0,te=pe?Ke((fe-re+.024)/.085)*Ke((re+.208-fe)/.147):0;return{centre:ve,shoes:be,jump:O,split:C,sink:te,drive:H,glide:Ne,brake:_e,loadSide:De,guard:Se,open:He,gather:Re}}}}const gx=i=>i==="jump-smash"||i==="round-the-head"?1:i.startsWith("smash")||i==="scissor-jump"?.72:i.startsWith("drive")?.42:0;function vx(){const e=[];for(let s=0;s<11;s++){const r=s/11*Math.PI*2,o=s%2?.66:1,a=.11;e.push(Math.cos(r-a)*.3,Math.sin(r-a)*.3,0,Math.cos(r)*o,Math.sin(r)*o,0,Math.cos(r+a)*.3,Math.sin(r+a)*.3,0)}const t=new It;t.setAttribute("position",new mt(e,3));const n=new pt(t,new Pt({color:16774840,transparent:!0,depthWrite:!1,depthTest:!1,side:Jt}));return n.renderOrder=10,n.frustumCulled=!1,n.visible=!1,n}let vc;function _x(){if(!vc){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,"#fff"),n.addColorStop(.62,"#ffffffd0"),n.addColorStop(1,"#ffffff00"),t.fillStyle=n,t.fillRect(0,0,64,64),vc=new _s(e)}const i=new Ef(new Xl({map:vc,color:16511967,transparent:!0,depthWrite:!1}));return i.visible=!1,i}const Wu=new WeakMap;function xx(i){let e=Wu.get(i);if(e)return e;const t=[],n=(o,a,c)=>{const{legs:l}=i.sample(o);for(const h of c)t.push({t:o,power:a,p:l[h].spot.clone().setY(0)})};i.clip.jump&&(n(i.steps.launch,.6,[0,1]),n(i.steps.land,1,[0,1]));const s=i.steps.tracks.flat().find(o=>o.type==="split");if(s&&!i.clip.quiet&&!i.bounce&&n(s.end,.34,[0,1]),i.clip.lunge){const o=i.steps.tracks.flat().find(a=>a.type==="heel");o&&n(o.end,.75,[0])}const r=gx(i.name);return e={floor:t,hit:r,bed:r?i.sample(0).bat.bed.clone():null},Wu.set(i,e),e}function yx(i){const e=vx(),t=Array.from({length:32},_x);return i.add(e,...t),(n,s)=>{e.visible=!1;for(const h of t)h.visible=!1;if(!s)return;const{floor:r,hit:o,bed:a}=xx(s),c=n.t/K.burstTime;o&&n.t>=0&&c<1&&(e.visible=!0,e.position.copy(a),e.scale.setScalar(K.burstSize*o*(.45+.55*Math.sqrt(c))),e.rotation.z=.35*c,e.material.opacity=1-c*c);let l=0;for(const h of r){const u=(n.t-h.t)/K.dustTime;if(u<0||u>=1)continue;const f=1-(1-u)**3;for(let d=0;d<8&&l<t.length;d++,l++){const p=t[l],v=d/8*Math.PI*2+.4,m=(.1+.46*f)*h.power;p.visible=!0,p.position.set(h.p.x+Math.cos(v)*m,.05+.13*f*(d%2?1:.55),h.p.z+Math.sin(v)*m),p.scale.setScalar(K.dustSize*h.power*(.55+.8*f)*(d%3?1:1.25)),p.material.opacity=Be(.85*(1-u)*h.power)}}}}function sa(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new It;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Xu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=Xu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Xu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Ut(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function qu(i,e){if(e===Lp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vl||e===nf){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===vl)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class oh extends Mr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ex(t)}),this.register(function(t){return new Tx(t)}),this.register(function(t){return new Nx(t)}),this.register(function(t){return new Fx(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new Rx(t)}),this.register(function(t){return new Cx(t)}),this.register(function(t){return new Lx(t)}),this.register(function(t){return new Px(t)}),this.register(function(t){return new wx(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new Ax(t)}),this.register(function(t){return new Ux(t)}),this.register(function(t){return new Dx(t)}),this.register(function(t){return new bx(t)}),this.register(function(t){return new Ox(t)}),this.register(function(t){return new Bx(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=jr.extractUrlBase(e);o=jr.resolveURL(l,this.path)}else o=jr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ff(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Bf){try{o[ct.KHR_BINARY_GLTF]=new zx(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Qx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:o[u]=new Sx;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[u]=new Hx(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[u]=new Vx;break;case ct.KHR_MESH_QUANTIZATION:o[u]=new Gx;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Mx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bx{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new qe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],fn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new nh(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Z_(h),l.distance=u;break;case"spot":l=new $_(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,_i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Sx{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Pt}extendParams(e,t,n){const s=[];e.color=new qe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],fn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}}class wx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Ex{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(a,a)}return Promise.all(r)}}class Tx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Ax{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Rx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],fn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,kt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Cx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Lx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(a[0],a[1],a[2],fn),Promise.all(r)}}class Px{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Ix{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(a[0],a[1],a[2],fn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,kt)),Promise.all(r)}}class Dx{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Ux{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:si}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Nx{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Fx{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class kx{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Ox{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class Bx{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const p of u){const v=new Je,m=new V,g=new vt,w=new V(1,1,1),M=new Af(p.geometry,p.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,y),c.SCALE&&w.fromBufferAttribute(c.SCALE,y),M.setMatrixAt(y,v.compose(m,g,w));for(const y in c)if(y==="_COLOR_0"){const k=c[y];M.instanceColor=new yl(k.array,k.itemSize,k.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,c[y]);Rt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Bf="glTF",kr=12,Yu={JSON:1313821514,BIN:5130562};class zx{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,kr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-kr,r=new DataView(e,kr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Yu.JSON){const l=new Uint8Array(e,kr+o,a);this.content=n.decode(l)}else if(c===Yu.BIN){const l=kr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Hx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=wl[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=wl[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Qs[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],m=c[p];m!==void 0&&(v.normalized=m)}u(d)},a,l,fn,f)})})}}class Vx{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Gx{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}}class zf extends ho{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,v=p-l,m=-2*d+3*f,g=d-f,w=1-m,M=g-f+u;for(let y=0;y!==a;y++){const k=o[v+y+a],A=o[v+y+c]*h,I=o[p+y+a],D=o[p+y]*h;r[y]=w*k+M*A+m*I+g*D}return r}}const Wx=new vt;class Xx extends zf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Wx.fromArray(r).normalize().toArray(r),r}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Qs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ju={9728:dn,9729:wn,9984:qd,9985:Jo,9986:Br,9987:yi},Ku={33071:qi,33648:la,10497:ds},_c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qx={CUBICSPLINE:void 0,LINEAR:io,STEP:no},xc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new eh({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wi})),i.DefaultMaterial}function ss(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jx(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Kx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $x(i){let e;const t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yc(t.attributes):e=i.indices+":"+yc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yc(i.targets[n]);return e}function yc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function El(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Jx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Zx=new Je;class Qx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new j_(this.options.manager):this.textureLoader=new ex(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ff(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ss(r,a,s),_i(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(jr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=_c[s.type],a=Qs[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ut(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=_c[s.type],l=Qs[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let v,m;if(d&&d!==u){const g=Math.floor(f/d),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let M=t.cache.get(w);M||(v=new l(a,g*d,s.count*d/h),M=new Sf(v,d/h),t.cache.add(w,M)),m=new ro(M,c,f%d/h,p)}else a===null?v=new l(s.count*c):v=new l(a,f,s.count*c),m=new Ut(v,c,p);if(s.sparse!==void 0){const g=_c.SCALAR,w=Qs[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,k=new w(o[1],M,s.sparse.count*g),A=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,D=k.length;I<D;I++){const x=k[I];if(m.setX(x,A[I*c]),c>=2&&m.setY(x,A[I*c+1]),c>=3&&m.setZ(x,A[I*c+2]),c>=4&&m.setW(x,A[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=ju[f.magFilter]||wn,h.minFilter=ju[f.minFilter]||yi,h.wrapS=Ku[f.wrapS]||ds,h.wrapT=Ku[f.wrapT]||ds,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==dn&&h.minFilter!==wn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(v){const m=new Wt(v);m.needsUpdate=!0,f(m)}),t.load(jr.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),_i(u,o),u.userData.mimeType=o.mimeType||Jx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Cf,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Ea,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return eh}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){const u=s[ct.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new qe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],fn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,kt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Jt);const h=r.alphaMode||xc.OPAQUE;if(h===xc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===xc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Pt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Pt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Pt){const u=r.emissiveFactor;a.emissive=new qe().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&o!==Pt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),_i(u,r),t.associations.set(u,{materials:e}),r.extensions&&ss(s,u,r),u})}createUniqueName(e){const t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return $u(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=$x(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=$u(new It,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?Yx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],m=o[d];let g;const w=l[d];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new ql(v,w):new pt(v,w),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?g.geometry=qu(g.geometry,nf):m.mode===Pn.TRIANGLE_FAN&&(g.geometry=qu(g.geometry,vl));else if(m.mode===Pn.LINES)g=new Rf(v,w);else if(m.mode===Pn.LINE_STRIP)g=new Ta(v,w);else if(m.mode===Pn.LINE_LOOP)g=new __(v,w);else if(m.mode===Pn.POINTS)g=new x_(v,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Kx(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),_i(g,r),m.extensions&&ss(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ss(s,u[0],r),u[0];const f=new Nn;r.extensions&&ss(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(zl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vl(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_i(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Je;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yl(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],v=d.target,m=v.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,w=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",w)),l.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let w=0,M=f.length;w<M;w++){const y=f[w],k=d[w],A=p[w],I=v[w],D=m[w];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const x=n._createAnimationTracks(y,k,A,I,D);if(x)for(let b=0;b<x.length;b++)g.push(x[b])}return new H_(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Zx)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Tf:l.length>1?h=new Nn:l.length===1?h=l[0]:h=new Rt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),_i(h,r),r.extensions&&ss(n,h,r),r.matrix!==void 0){const u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Nn;n.name&&(r.name=s.createUniqueName(n.name)),_i(r,n),n.extensions&&ss(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof En||f instanceof Wt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];ki[r.path]===ki.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ki[r.path]){case ki.weights:l=hr;break;case ki.rotation:l=ur;break;case ki.position:case ki.scale:l=dr;break;default:switch(n.itemSize){case 1:l=hr;break;case 2:case 3:default:l=dr;break}break}const h=s.interpolation!==void 0?qx[s.interpolation]:io,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+ki[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=El(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof ur?Xx:zf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ey(i,e,t){const n=e.attributes,s=new Ai;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new V(c[0],c[1],c[2]),new V(l[0],l[1],l[2])),a.normalized){const h=El(Qs[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new V,c=new V;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=El(Qs[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new ni;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function $u(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=wl[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),_i(i,e),ey(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?jx(i,e.targets,t):i})}const bn=(i,e,t)=>i+(e-i)*t,ty=i=>{const e=Be(i);return e*e*e*(10+e*(6*e-15))},fr=(i,e,t)=>ty((i-e)/(t-e)),at=(i,e,t,n,s)=>fr(i,e,t)*fr(i,s,n),er=je(1,0,0),Hf=je(0,1,0),ny=je(0,0,1),bi=(i,e)=>new vt().setFromAxisAngle(i,e*Dt);function iy(i){const e=i.length,t=i.map(o=>o.t),n=t.slice(1).map((o,a)=>o-t[a]),s=i.map(o=>o.v.map(()=>0)),r=(o,a)=>(i[o+1].v[a]-i[o].v[a])/n[o];for(let o=0;o<s[0].length;o++){const a=[0];for(let c=1;c<e-1;c++){const l=n[c],h=n[c-1],u=2*(l+h)-l*a[c-1];a[c]=h/u,s[c][o]=(3*(l*r(c-1,o)+h*r(c,o))-l*s[c-1][o])/u}for(let c=e-2;c>0;c--)s[c][o]-=a[c]*s[c+1][o]}return o=>{let a=0;for(;a<e-2&&o>t[a+1];)a++;const c=Be((o-t[a])/n[a]);return i[a].v.map((l,h)=>bn(l,i[a+1].v[h],Ke(c))+n[a]*c*(1-c)*((1-c)*s[a][h]-c*s[a+1][h]))}}function sy({a:i,b:e}){const t=o=>Math.acos(Be((o*o*(i+e)**2-i*i-e*e)/(2*i*e),-1,1))/Dt,n=o=>Math.atan2(e*Math.sin(o*Dt),i+e*Math.cos(o*Dt))/Dt;return{flex:t,shoulder:n,reach:o=>Math.sqrt(i*i+e*e+2*i*e*Math.cos(o*Dt))/(i+e),upper:o=>bi(Hf,o[7]).multiply(bi(er,-o[8])).multiply(bi(ny,-o[10])).multiply(bi(er,n(t(o[9]))))}}const fa=(i,e,t)=>fr(i,e-t,e+t),Kt=(i,e,t)=>fa(i,e,t)-fa(0,e,t);function ry(i,e){const{keys:t,high:n,back:s,lunge:r,serve:o,name:a}=i,c=t.findIndex(x=>x.t===0),l=t[c].v,h=t[c-(n&&!s?3:2)].v,u=t[c+1].v,f=a.startsWith("lob"),d=a.startsWith("net"),p=a.startsWith("drop"),v=s?-1:1,m=!r&&!n&&!o,g=e.upper(h),w=e.upper(l),M=e.upper(u),y=n?s?48:82:r?23:o?29:39,k=n?s?74:102:r?33:o?42:55,A=n?1:o?1.06:m?.85:.96,I=n?1:m?.88:o?1.06:1,D=n?p?47:85:f?54:d?17:r?25:m?48:a.startsWith("high")?68:31;return(x,b)=>{if(b<-.48||b>.34)return;const S=b/A,_=at(b,-.48,-.265,.08,.34);x[0]=bn(x[0],l[0]+v*y*Kt(S,r?-.165:-.142,r?.147:.19),_),x[2]=bn(x[2],l[2]+v*k*Kt(S,-.098,.159),_);const T=at(b,-.342,-.181,.097,.238);if(!T)return;const E=b/I,L=-Kt(E,-.057,n&&s?.063:m?.095:.115),N=Kt(E,.105,.17),U=w.clone().slerp(g,L);U.multiply(w.clone().invert().multiply(M).slerp(new vt,1-N));const z=e.upper(x).slerp(U,T),q=e.flex(l[9])+(e.flex(h[9])-e.flex(l[9]))*-Kt(E,-.026,.061)+(e.flex(u[9])-e.flex(l[9]))*Kt(E,.107,.116);x[9]=bn(x[9],e.reach(Math.max(11,q)),T),x[11]=bn(x[11],l[11]+(l[11]-h[11])*Kt(E,-.057,.106),T),x[21]=bn(x[21],l[21]+v*(n?59:m?49:o?72:29)*Kt(E,-.021,o?.045:.067),T);const de=Kt(E,0,p?.078:n?.104:o?.081:.094),re=Kt(E,.098,.144),pe=n?s?22:-16:v*(f?-36:-15);for(const[Te,W,se]of[[17,D,u[17]-l[17]-D*.44],[18,pe*.46,pe*.6],[19,v*(n?-57:-28),0]]){const ne=Kt(E,-.123,.133),$=l[Te]-h[Te]-.5*W;x[Te]=bn(x[Te],l[Te]+W*de+se*re+$*ne,T)}return z.multiply(bi(er,-e.shoulder(e.flex(x[9]))))}}function oy(i,e){const t=h=>i.keys.find(u=>u.phase===h).v,n=e.upper(t("Racket drop")),s=e.upper(t("Contact")),r=e.upper(t("Loaded")),o=e.upper(t("Hammer")),a=e.flex(t("Racket drop")[9]),c=e.flex(t("Contact")[9]),l=i.force??1;return(h,u,f)=>{const d=at(u,-.32,-.185,.044,.18);h[0]=bn(h[0],21+92*Kt(u,-.101,.175)+16*Kt(u,.086,.144),d);const p=i.jump?f:0;if(h[2]=bn(h[2],6+(109+K.bowTurn*p)*Kt(u,-.066,.116)+42*Kt(u,.071,.134),d),h[3]=bn(h[3],9-11*(1-l)+(34*l+K.bow*p)*Kt(u,-.061,.11),at(u,-.22,-.138,-.035,.068)),u<-.218||u>=.077)return;const v=r.clone().premultiply(bi(Hf,-K.drawBack*p)).slerp(n,fa(u,-.122,.101));v.premultiply(bi(er,-5*at(u,-.16,-.098,-.084,-.044)));const m=v.slerp(s,fa(u,-.039,.025)),g=at(u,-.063,-.029,-.028,0);m.premultiply(bi(er,-8*g));const w=Kt(u,.019,.082)/Kt(.048,.019,.082);m.multiply(s.clone().invert().multiply(o).slerp(new vt,1-w));const M=e.upper(h).slerp(m,at(u,-.218,-.17,.023,.077)),y=Be(1+u/.087),k=e.reach(bn(a,c,1-(1-y**3.25)**2));return h[9]=bn(h[9],k,at(u,-.154,-.085,0,.043)),M.multiply(bi(er,-e.shoulder(e.flex(h[9]))))}}function ay(i,e,t){const{before:n,after:s,tracks:r}=e,{clock:o=0,period:a=n+s}=t,c=2*Math.PI*Math.max(1,Math.round(a/1.28))/a,l=r.flat().filter(u=>!["split","lower","scissor"].includes(u.type)),h=(u,f)=>{let d=0;for(const p of l){const v=p.end-p.t,m=Math.max(.157,v*.8),g=(u+f-(p.t+p.end)*.5)/m;Math.abs(g)<1&&(d+=(p.i?-1:1)*Math.min(1,v/.266)*(.5+.5*Math.cos(Math.PI*g)))}return d};return(u,f,d)=>{const p=c*(o+f),{jump:v,hit:m,quiet:g,serve:w}=i,M=i.group==="Reactions",y=g&&!M,k=i.name==="split-step",A=!m&&!g&&!k,I=Math.min(f+n,s-f),D=fr(I,0,.17),x=y?1:M?1-at(f,-.69,-.32,.43,.86):m?1-at(f,v?-.98:-.61,v?-.62:-.24,v?.4:.17,v?.83:.63):1,b=Math.sin(p),S=Math.cos(p),_=bn(1,x,D),T=i.travel[0],E=i.travel[1],L=Math.sign(T||1),N=m?at(f,-n,-n+.18,-.46,-.2):A?at(f,-n,-n+.21,-.18,.24):0,U=h(f,.048)*D,z=h(f,0)*D,q=h(f,-.055)*D,de=t.impact===!1?0:K.impactScale,re=(m?x:1)*K.stepDrive*(.67+.33*de),pe=(.68+.32*de)*D*(m?x:1),Te=d.drive.x*pe,W=d.drive.z*pe,se=d.brake*pe,ne=d.loadSide*pe,$=d.split,xe=d.sink*(m?x:1),Pe=m?v?11:w?0:8:A?19:0,Q=m&&!v?at(f,-.48,-.242,-.188,-.02):0,fe=m&&!v?at(f,.015,.152,.21,.53):0,be=L*(Q-fe);if(u[0]+=_*5.7*b+re*10*U+N*L*6,u[1]+=_*(.022*Math.sin(2*p-.7)+.014*S)-.071*xe+.072*$,u[2]+=_*6.8*Math.sin(p-.45)-re*8*z,u[3]+=_*3.1*Math.cos(2*p)-5*$+6*xe,u[4]+=_*3.1*S+re*4*z-3*be,u[0]+=d.open*pe*18,u[2]+=d.open*pe*12,u[4]-=K.stepLean*Te+5*ne,u[3]+=K.stepLean*W+4*se,u[1]+=.071*d.glide*pe-.016*se-K.gather*d.gather*pe,u[3]+=5*d.gather*pe,u[12]+=9*Te,u[13]+=8*se-6*W,u[5]+=_*8.4*Math.sin(p+.85)+L*Pe*N+re*4.2*U,u[6]+=_*3.2*Math.sin(2*p+.3)+re*2.7*z+(E<0?-8:5)*N,u[7]+=_*6.7*Math.sin(p-.48)+re*10*q,u[8]+=(i.hammer&&f>=0?-1:1)*(_*4*Math.cos(2*p-.42)-re*11*q+5*$),u[8]+=d.guard*pe*16,u[9]+=_*.029*Math.sin(p+.6)-re*.053*q,u[12]+=_*10*Math.sin(p+.29)-re*16*q+be*8,u[13]+=_*6*Math.cos(2*p-.9)+re*19*q+9*$,u[14]+=_*.05*S+re*.069*q,u[15]+=re*13*q,u[17]+=_*5*Math.cos(p-.5)-re*6*q,u[18]+=_*6*Math.sin(p-.8)+re*6*z,d.rock=_*K.heelRock*(1-$)*(1-xe),d.beat=p,d.shift=_*.077*b+re*.049*U+.061*be,d.forward=_*.027*Math.sin(2*p+.7)+.044*fe-.041*Q,d.curve=_*3.6*S+re*5*z+4*Q-3*fe,d.shoulder=re*.11*q+.07*_*S,d.hipTilt=_*2.7*S+re*4*z+3.5*be,d.hipPitch=_*(2.5*b+2*Math.cos(2*p))+re*4*q+4*xe+3*Q,d.shift+=.037*Te+.04*ne,d.hipTilt+=3*ne,d.forward+=.032*W,d.hipPitch+=5*se,M){const ve=i.won,H=at(f,-.57,-.23,-.17,.085),Ne=at(f,-.16,.06,.22,.67);d.shift+=.14*(Ne-H),d.hipTilt+=6*(Ne-H),d.hipPitch+=8*H+(ve?-5:7)*Ne,u[0]+=(ve?13:-11)*Ne,d.curve+=H*6+Ne*(ve?-5:10),u[1]-=.078*H+(ve?0:.095*Ne),u[5]+=(ve?12:-16)*at(f,-.46,-.17,.06,.64),u[6]+=(ve?-8:9)*at(f,-.32,-.06,.14,.53),u[12]+=ve?16*H+21*Ne:23*Ne,u[13]+=ve?19*Ne:-8*H,u[14]+=ve?.237*at(f,-.258,-.08,.017,.23):0}}}function cy(i,e){const t=e.period??3;return(n,s,r)=>{const o=rh(i,n),a=2*Math.PI*((e.clock??0)+s)/Math.max(1,t/400),c=Math.sin(a*.9)*(1-fr(s,-.5,-.3)*fr(s,.9,.5));return o[1]+=.007*c,o[2]+=1.1*c,o[12]+=1.6*c,r.rock=0,r.beat=0,r.curve=c*.8,r.shoulder=0,r.shift=o[22],r.forward=o[23],r.pivot=o[24],r.hipTilt=0,r.hipPitch=0,r.compression=0,r.target=null,o}}function Ju(i,e,t,n){if(e.serve)return cy(e,n);const s=iy(e.keys),r=sy(i.rest.R),o=e.hammer?oy(e,r):e.hit?ry(e,r):null,a=ay(e,t,n);return(c,l,h)=>{const u=s(c);if(e.hammer){const d=rh(e,c);for(const p of[7,8,9,10,11,17,18,19,20,21])u[p]=d[p]}a(u,l,h);const f=n.impact===!1?0:K.impactScale;if(h.compression=0,e.jump){const d=at(l,t.launch-.09,-.216,-.116,-.005),p=at(l,t.launch-.259,t.launch-.13,t.launch-.105,t.launch),v=at(l,t.land,t.land+.078,t.land+.089,t.land+.217);u[3]+=f*(K.gatherLean*p-K.bow*d+K.landingFold*v),u[4]-=f*K.bowTilt*d,u[5]-=4*f*d,u[6]-=6*at(l,t.launch-.42,t.launch-.127,t.launch-.079,t.launch+.09)+f*11*d,u[7]-=f*(.6*K.armSweep*at(l,t.launch-.372,t.launch-.135,t.launch-.115,t.launch+.035)+K.drawBack*d),u[8]-=f*13*p,u[12]+=f*K.armSweep*p,u[13]+=f*(K.reachUp*d-23*p),u[14]+=f*.011*d,u[17]-=f*7*d,u[2]-=f*10*d,u[1]-=f*.04*v;const m=f*at(l,t.land-.016,t.land+.093,t.land+.114,t.land+.25);u[8]+=m*K.armLag,u[13]-=m*K.armLag,h.squash=f*v,h.compression=f*(K.gatherDip*p+K.landingDip*v),h.curve+=f*(9*d+6*v),h.hipPitch+=f*(8*p-13*at(l,t.launch-.064,-.238,-.21,0)+9*v),h.hipPitch+=12*at(l,-.204,.012,.107,.336),h.shift*=1-at(l,t.launch-.1,t.launch,t.land,t.land+.13),h.forward*=1-at(l,t.launch-.1,t.launch,t.land,t.land+.13)}if(e.lunge){const d=at(l,-.46,-.299,-.257,-.117),p=at(l,-.179,-.055,-.05,0),v=at(l,.015,.166,.202,.4),m=at(l,-.46,-.25,-.16,.045),g=at(l,-.223,-.044,.03,.225),w=e.back?-1:1;u[1]+=f*(-K.gatherDip*d-K.lungeDip*p+.064*v),u[3]+=f*(9*d-8*v)+K.lungeLean*g,u[4]+=w*(f*8*d+8*g),u[7]-=w*f*16*d,u[12]+=f*(K.armSweep*m-20*v+(e.back?48:13)*g),u[13]+=f*(24*g-28*d),h.squash=f*.55*g}if(e.hit){const d=f*(e.hammer?e.force??1:e.high?.72:e.serve?.29:.48),p=at(l,.001,.076,.084,.19),v=at(l,.068,.168,.184,.302);if(u[3]+=d*(K.whip*p-K.recoil*v),u[6]+=d*K.recoil*(2*at(l,.007,.098,.107,.194)-v),u[13]-=d*11*p,u[14]-=d*.087*p,e.hammer){const m=at(l,.064,.148,.176,.269);u[7]+=d*K.chopAcross*m,u[8]+=d*K.chopDown*m,u[4]-=d*(e.jump?9:4)*p}u[17]+=d*6*v}return h.target=o==null?void 0:o(u,c,f),u}}const In=i=>{const e=Be(i);return e*e*(3-2*e)},Mc=new vt;function Zu(i,e){const t=i.clone().multiply(e.clone().invert());t.w<0&&t.set(-t.x,-t.y,-t.z,-t.w);const n=Math.hypot(t.x,t.y,t.z);return n<1e-8?new V:new V(t.x,t.y,t.z).multiplyScalar(2*Math.atan2(n,t.w)/n)}const Qu=i=>{const e=i.length();return e<1e-8?new vt:new vt().setFromAxisAngle(i.clone().divideScalar(e),e)},ed=(i,e)=>{const t=i.length();return t<1e-8?i:i.multiplyScalar(e*Math.tanh(t/e)/t)};function ly(i,e,t,n){const r=.004166666666666667,o=Math.ceil((e+t)*240)+1,a=n(-e),c=[[K.armSpring,K.armDamping,K.armDrag*Math.PI/180],[K.armSpring*.95,K.armDamping,K.armDrag*.55*Math.PI/180],[K.armSpring*1.2,K.armDamping*.85,K.racketDrag*Math.PI/180]],l=a.q.map(f=>({q:f.clone(),w:new V})),h=a.e.map(f=>({x:f,v:0})),u=[];for(let f=0;f<o;f++){const d=Math.min(t,-e+f*r),p=f?n(d):a,v=i.hit?d<0?In((-d-.06)/.16):In((d-.012)/.09):1,m=In(Math.min(d+e,t-d)/.2)*K.looseness,g=v*m,w=i.hit?m*(d<0?In((-d-.17)/.17):In((d-.012)/.1)):m,M=i.hammer?m*(d<0?In((-d-.36)/.16):In((d-.12)/.12)):g,y=i.hammer?m*(d<0?In((-d-.27)/.14):In((d-.02)/.09)):w*(i.lunge?.5:1),k=l.map((D,x)=>{const[b,S]=c[x],_=2*Math.PI*b,T=Zu(p.q[x],D.q).multiplyScalar(_*_).addScaledVector(D.w,-2*S*_);return D.w.addScaledVector(T,r),D.q.premultiply(Qu(D.w.clone().multiplyScalar(r))).normalize(),Qu(ed(Zu(D.q,p.q[x]),c[x][2]).multiplyScalar(x===1?g:x===2?i.hammer?M:w:y))}),A=h.map((D,x)=>{const b=2*Math.PI*K.armSpring*.9;return D.v+=((p.e[x]-D.x)*b*b-2*K.armDamping*b*D.v)*r,D.x+=D.v*r,K.elbowDrag*Math.tanh((D.x-p.e[x])/K.elbowDrag)*(x===1?g:y)}),I=[0,1].map(D=>{const x=S=>new V(0,0,1).applyQuaternion(S),b=x(p.q[D]).sub(x(l[D].q));return ed(b.multiplyScalar(K.shoulderSwing),K.shoulderSwing*.62).multiplyScalar(D===1?g*.65:y)});u.push({q:k,e:A,clav:I})}return f=>{const d=Be((f+e)*240,0,o-1),p=Math.floor(d),v=Math.min(o-1,p+1),m=d-p,g=u[p],w=u[v];return{q:g.q.map((M,y)=>m?M.clone().slerp(w.q[y],m):M.clone()),e:g.e.map((M,y)=>M+(w.e[y]-M)*m),clav:g.clav.map((M,y)=>M.clone().lerp(w.clav[y],m))}}}function hy(i,e,t,n){const r=.008333333333333333,o=Math.ceil((i+e)*120)+1,a=h=>K.kneeRelax*In((h-K.deepAt)/K.kneeBlend)*Math.max(0,K.standing-h);let c=Array.from({length:o},(h,u)=>a(t(Math.min(e,-i+u*r))));const l=Math.round(K.kneeEase*120);for(let h=0;h<2;h++)c=c.map((u,f)=>{let d=0;for(let p=f-l;p<=f+l;p++)d+=c[Be(p,0,o-1)];return d/(l*2+1)});return h=>{const u=Be((h+i)*120,0,o-1),f=Math.floor(u),d=Math.min(o-1,f+1),p=c[f]+(c[d]-c[f])*(u-f),v=In(Math.min(h+i,e-h)/.07)*(n?In(Math.abs(h)/.12):1);if(v>=1)return p;const m=a(t(Be(h,-i,e)));return m+(p-m)*v}}const uy=()=>({q:[Mc.clone(),Mc.clone(),Mc.clone()],e:[0,0],clav:[new V,new V]}),$i=je(1,0,0),ra=je(0,1,0),Ys=je(0,0,1),tr=(i,e)=>new vt().setFromAxisAngle(i,e*Dt),nn=i=>tr(ra,i),Cn=i=>tr($i,i),xi=i=>tr(Ys,i),Sn=(i,e)=>i.clone().sub(e),$r=(i,e)=>Sn(e,i).normalize(),Vt=(i,e)=>i.clone().applyQuaternion(e),dy=(i,e,t=0)=>nn(i).multiply(Cn(-e)).multiply(xi(t));function Jr(i,e){const t=i.clone().cross(e).normalize();return new vt().setFromRotationMatrix(new Je().makeBasis(t.clone().cross(i),t,i))}const td=(i,e,t=$i)=>Jr(e,t).multiply(Jr(i,$i).invert()),Tl=["R","L"];function fy(i){const e={},t={};for(const[s,r]of Object.entries(i))e[s]=je().setFromMatrixPosition(r);const n=(s,r)=>e[s].distanceTo(e[r]);for(const s of Tl){const r=h=>e[h+s],o=(h,u)=>$r(r(h),r(u)),a=o("hand","fingers"),l=Sn(r("thumb"),r("hand")).addScaledVector(je().setFromMatrixColumn(i["thumb"+s],1),.064).cross(a).normalize().multiplyScalar(s==="R"?1:-1);t[s]={a:n("upperarm"+s,"forearm"+s),b:n("forearm"+s,"hand"+s),thigh:n("thigh"+s,"shin"+s),shin:n("shin"+s,"foot"+s),upper:Jr(o("upperarm","forearm"),$i).invert(),fore:Jr(o("forearm","hand"),$i).invert(),hand:Jr(a,l).invert(),curl:a.clone().cross(l).normalize(),size:n("hand"+s,"fingers"+s),quad:o("thigh","shin"),calf:o("shin","foot")}}return{p:e,rest:t,leg:t.R.thigh+t.R.shin,hip:Math.abs(e.thighR.x),width:e.upperarmL.x-e.upperarmR.x}}function nd(i,e){const[t,n,s,r]=i.slice(17);return{q:Cn(t).multiply(xi(n)).multiply(nn(s)),grip:r,thumb:e?Ke((s-80)/55):0}}function bc(i,e){const[t,n,,s]=i.slice(7+5*e);return dy(t,n,(e?1:-1)*s)}function js(i,e,t){const n=(i*i+t*t-e*e)/(2*t);return[n,Math.sqrt(Math.max(0,i*i-n*n))]}function py(i,e){if(!i.hit||i.hammer||i.serve)return e;const t=1;return e>-.46&&e<-.18?e-t*K.snapHold*Math.sin(Math.PI*(e+.46)/.28)**2:e>.06&&e<.36?e+t*K.snapThrough*Math.sin(Math.PI*(e-.06)/.3)**2:e}const Sc=(i,e,t)=>py(i,t<0?t*Math.max(1,-i.keys[0].t/e.before):t*Math.max(1,i.keys.at(-1).t/e.after));function Hs(i,e,t,n,s){var W,se;const{p:r,leg:o,rest:a,width:c}=i,l={};function h(ne,$,xe){return l[ne]={q:$,p:xe},xe}function u(ne,$){return Vt(Sn(r[$],r[ne]),l[ne].q).add(l[ne].p)}const f=Sc(e,t,n),d=t.sample(n),p=t.perform(f,n,d),v=e.hit&&Math.abs(n)<1e-6;if(!v&&!e.serve&&((W=t.loose)==null?void 0:W.for)!==t.perform){const ne=$=>{const xe=Sc(e,t,$),Pe=t.sample($),Q=t.perform(xe,$,Pe);return{q:[(Pe.target||bc(Q,0)).clone(),bc(Q,1),nd(Q,e.back).q],e:[Q[9],Q[14]]}};t.loose={for:t.perform,at:ly(e,t.before,t.after,ne)}}const m=v||e.serve?uy():t.loose.at(n),[g,,w,M,y,k,A]=p;let I=p[1];if(e.jump){const ne=Math.abs(n)-t.land,$=n<0?K.load*.59:K.absorb,xe=t.rise*K.apex/t.land*$/(2*o),Pe=Be(ne/$),Q=K.launchHeight-xe*(2*Pe-Pe*Pe);I+=(Q-I)*(1-Ke((ne-$)/.145))}const{centre:D,shoes:x,jump:b}=d,S=e.jump?Ke((n-t.settle+.45)/.42)*Ke((t.release+.5-n)/.42)*Ke(Math.min(n+t.before,t.after-n)/.3):0;if(((se=t.relax)==null?void 0:se.for)!==t.perform){const ne=$=>t.perform(Sc(e,t,$),$,t.sample($))[1];t.relax={for:t.perform,at:hy(t.before,t.after,ne,e.hit)}}I+=(1-S)*t.relax.at(n),I-=d.compression;const _=Ke(1-Math.abs(n)/K.pin),T=(ne,$)=>Cn(M*$).multiply(xi(y*$)).multiply(nn(ne)),E=nn(g).multiply(Cn(d.hipPitch)).multiply(xi(d.hipTilt)),L=D.clone().addScaledVector(je(d.shift,0,d.forward),o),N=x.map(({p:ne,pitch:$,yaw:xe,plant:Pe,type:Q,u:fe},be)=>{var Ie;const ve=Tl[be],H=a[ve],Ne=r["foot"+ve],_e=e.serve&&be===e.backFoot?d.pivot:0,De=$+34*_e,Se=xe+(be?-1:1)*(e.turnBack??0)*_e,He=d.rock*(.5+.5*Math.sin(2*d.beat-.7+(be?-.72:.72)))*Ke(1-ne.y/(.064*o))*Ke(1+De/3),Re=De+He,O=Re*Dt,C=(((Ie=r["toe"+ve])==null?void 0:Ie.z)??Ne.z+o*.13)-Ne.z,te=Re<0?-.115*o:C,ge=be?-41:41,Me=nn(Se).multiply(Cn(Re)).multiply(nn(ge)),me=je(0,Ne.y,-te).applyAxisAngle($i,O).add(je(0,0,te));Q==="scissor"&&e.jump&&(me.z=0);const Ce=Vt(me,nn(Se)).add(ne);return _e&&Ce.add(Vt(je(0,0,C),nn(xe))).sub(Vt(je(0,0,C),nn(Se))),{ankle:Ce,q:Me,dir:Se,S:ve,leg:H,angle:Re,shoeTurn:ge,plant:Pe,type:Q,u:fe,spot:ne,offset:Vt(Sn(r["thigh"+ve],r.hips),E)}});for(let ne=0;ne<3;ne++)for(const $ of N){const xe=Sn(L,$.ankle).add($.offset);xe.y=0;const Pe=.89*($.leg.thigh+$.leg.shin);xe.length()>Pe&&L.addScaledVector(xe,Pe/xe.length()-1)}L.y=r.footR.y+I*o+b-(r.thighR.y-r.hips.y);for(const ne of N){const $=Sn(L,ne.ankle).add(ne.offset),xe=(ne.leg.thigh+ne.leg.shin)*.995,Pe=ne.ankle.y-ne.offset.y+Math.sqrt(Math.max(0,xe*xe-$.x*$.x-$.z*$.z)),Q=o*.115*Ke((Math.abs(n)-(e.jump?t.land:.08))/.126),fe=Math.max(0,Q-Math.abs(Pe-L.y));L.y=Math.min(L.y,Pe)-(Q?fe*fe/(4*Q):0)}h("hips",E,L);for(const ne of N){const{S:$,leg:xe,ankle:Pe,dir:Q,q:fe,angle:be}=ne,ve=u("hips","thigh"+$),H=Sn(Pe,ve),Ne=H.length();H.normalize();const[_e,De]=js(xe.thigh,xe.shin,Ne),He=Sl(Q).clone().cross(H).normalize(),Re=H.clone().cross(He).normalize(),O=ve.clone().addScaledVector(H,_e).addScaledVector(Re,De);if(h("thigh"+$,td(xe.quad,$r(ve,O),He),ve),h("shin"+$,td(xe.calf,$r(O,Pe),He),O),h("foot"+$,fe,Pe),r["toe"+$]){const C=be>0&&ne.type!=="scissor"?.68*Ke(1-ne.spot.y/(.1*o)):0,te=nn(Q).multiply(Cn(be*(1-C))).multiply(nn(ne.shoeTurn));h("toe"+$,te,u("foot"+$,"toe"+$))}Object.assign(ne,{hip:ve,knee:O,bend:Re})}const U=Cn(M*.86+d.curve).multiply(xi(y*.74)).multiply(nn(.52*g+.48*w));h("spine",U,u("hips","spine"));const z=T(w,1);h("chest",z,u("spine","chest"));const q=u("chest","neck"),de=nn(k).multiply(Cn(A)).multiply(xi(y*.38));if(t.watch){const ne=t.watch(n).sub(q),$=Math.atan2(ne.x,Math.max(ne.z,.26))/Dt,xe=-Math.atan2(ne.y-.12,Math.hypot(ne.x,ne.z))/Dt,Pe=nn(k+Be($-k,-31,31)).multiply(Cn(A+Be(xe-A,-22,22))).multiply(xi(y*.38)),Q=Ke(Math.min(n+t.before,t.after-n)/.185)*Ke((Math.abs(n)-.05)/.116);de.slerp(Pe,.77*Q)}h("neck",z.clone().slerp(de,.47),q);const re=h("head",de,u("neck","head")),pe=nd(p,e.back);pe.q.premultiply(m.q[2]),s&&pe.q.premultiply(new vt().slerp(s.turn,_));const Te=Tl.map((ne,$)=>{const{a:xe,b:Pe,upper:Q,fore:fe,hand:be,curl:ve,size:H}=a[ne],Ne=$?1:-1,[,_e,De,,Se]=p.slice(7+$*5),He=$?Se:p[21];let Re=m.q[$].multiply(!$&&d.target?d.target:bc(p,$));const O="clavicle"+ne,C=Vt(Ys,Re).applyQuaternion(z.clone().invert()),te=_e>90?180-_e:_e,ge=K.liftShoulder*Ke((te+22)/95),Me=.34*Ke((.5-Ne*C.x)/.9)*Ke((C.z+.1)/.7),me=Sn(r["upperarm"+ne],r[O]).normalize(),Ce=m.clav[$].clone().applyQuaternion(z.clone().invert()),Ie=me.clone().add(je(0,ge+Ne*d.shoulder+Ce.y,Me+Ce.z)).normalize(),Ue=z.clone().multiply(new vt().setFromUnitVectors(me,Ie));h(O,Ue,u("chest",O));const Ye=u(O,"upperarm"+ne);let P=Be(De+m.e[$],.414,K.reach)*(xe+Pe);!$&&s&&(Re.premultiply(new vt().slerp(s.arm,_)),P+=(s.length-(xe+Pe)*e.keys.find(Ze=>Ze.t===0).v[9])*_,P=Be(P,(xe+Pe)*.414,(xe+Pe)*K.reach));const[G,X]=js(xe,Pe,P),j=Vt(Ys,Re),ee=Vt(ra,Re).negate(),we=Ye.clone().addScaledVector(j,G).addScaledVector(ee,X),he=Ye.clone().addScaledVector(j,P),Ae=Re.clone().multiply(Cn(Math.atan2(X,G)/Dt)).multiply(Q),B=Re.clone().multiply(Cn(-Math.atan2(X,P-G)/Dt)),ae=Ae.clone().multiply(tr($r(r["upperarm"+ne],r["forearm"+ne]),Ne*Se*.34));h("upperarm"+ne,ae,Ye),r["bicep"+ne]&&h("bicep"+ne,Ae,u("upperarm"+ne,"bicep"+ne));const Z=Ze=>B.clone().multiply(xi(He*Ze)).multiply(fe),ue=e.hammer?Ke((f+.44)/.18)*Ke((.39-f)/.15):0;h("forearm"+ne,Z($?.16:.3+.11*ue),we),h("twist"+ne,Z($?.73:.65+.07*ue),u("forearm"+ne,"twist"+ne));const ye=B.clone().multiply(xi(He-90));if(!$){const Ze=(53+pe.thumb*6+pe.grip*3)*Dt,$e=Vt(je(0,Math.sin(Ze),Math.cos(Ze)),ye),Ct=Vt(ra,pe.q),an=new vt().setFromUnitVectors($e,Ct),vn=62*Dt,Ot=Math.min(1,vn/Math.max(1e-4,$e.angleTo(Ct)));if(ye.premultiply(new vt().slerp(an,Ot)),e.hammer){const Yt=pe.q.clone().multiply(nn(90)).multiply(Cn(-48));ye.slerp(Yt,Ke((f+.44)/.18)*Ke((.33-f)/.18))}else if(e.hit){t.bevel||(t.bevel=pe.q.clone().invert().multiply(ye));const Yt=Ke((f+.224)/.161)*Ke((.219-f)/.174);if(e.high&&!e.back)ye.slerp(pe.q.clone().multiply(t.bevel),Ke((f+.693)/.203)*Ke((.3-f)/.194));else if(e.high){if(!t.wind&&f<0&&(t.wind=pe.q.clone().invert().multiply(ye)),t.wind){const Bt=t.wind.clone().slerp(t.bevel,Ke((f+.43)/.396));ye.slerp(pe.q.clone().multiply(Bt),Ke((f+.57)/.192)*Ke((.219-f)/.174))}}else e.serve||ye.slerp(pe.q.clone().multiply(t.bevel),Yt)}}const Le=Vt(Ys,ye),Ge=Vt($i,ye),Qe=ye.multiply(be);h("hand"+ne,Qe,he);const ht=$?e.won?1.52*_:0:.26*pe.grip;return h("fingers"+ne,Qe.clone().multiply(tr(ve,(($?.3:1.75)+ht)/Dt)),u("hand"+ne,"fingers"+ne)),h("thumb"+ne,Qe.clone().multiply(tr(ve,$?12:51-32*pe.thumb+10*pe.grip)),u("hand"+ne,"thumb"+ne)),$||(pe.p=he.clone().addScaledVector(Le,H*.71).addScaledVector(Ge,H*.12),pe.bed=pe.p.clone().addScaledVector(Vt(ra,pe.q),K.shaft),pe.face=Vt(Ys,pe.q)),{shoulder:Ye,elbow:we,wrist:he,axis:j,bend:ee}});return{bones:l,legs:N,arms:Te,root:L,head:re,bat:pe,width:c,t:n,airHeight:b,squash:d.squash??0}}function id(i,e,t){const n=e.arms[0],s=n.shoulder,{a:r,b:o}=i.rest.R,a=Sn(e.bat.bed,e.bat.p),c=Sn(e.bat.p,n.wrist),l=Sn(t,s),h=l.clone().normalize(),u=$r(s,e.bat.bed),f=new vt().setFromUnitVectors(u,h),d=n.wrist.distanceTo(s);let p=d,v=f.clone();const m=Vt(a,f);m.addScaledVector(h,-m.dot(h)),m.length()<.001&&m.copy($i),m.normalize();const g=Vt(a,f).normalize(),w=c.clone();for(let M=0;M<6;M++){const y=l.clone().sub(Vt(w,v)),k=(r+o)*K.reach,A=y.clone().addScaledVector(g,-K.shaft);if(p=Be(A.length(),(r+o)*.414,k),Math.abs(p-A.length())>1e-5||Math.abs(p-d)>.003&&e.arms[0].axis.y>.82){p=Be(d,Math.abs(y.length()-K.shaft),Math.min(y.length()+K.shaft,k));const[S,_]=js(K.shaft,p,y.length()),T=y.normalize(),E=m.clone().addScaledVector(T,-m.dot(T)).normalize();g.copy(T).multiplyScalar(S).addScaledVector(E,_).normalize()}const I=l.clone().sub(Vt(w,v)).addScaledVector(g,-K.shaft).normalize();v.setFromUnitVectors(n.axis,I);const D=Math.atan2(js(r,o,p)[1],p-js(r,o,p)[0]),[x,b]=js(r,o,d);w.copy(c).applyAxisAngle(n.axis.clone().cross(n.bend).normalize(),Math.atan2(b,d-x)-D)}return{arm:v,turn:new vt().setFromUnitVectors(a.normalize(),g),length:p}}function Zr(i,e,t={}){let n=La[e];const{before:s=n.before,after:r=n.after,from:o=je(),home:a=o,contact:c,outgoing:l}=t;let h=t.to||o.clone().addScaledVector(je(n.travel[0],0,n.travel[1]),i.leg);n.hammer&&(n={...n,keys:Of(e==="round-the-head",i.rest.R,!n.jump,n.kind==="scissor"?"clear":n.kind)});const u=()=>{const y=mx(i,n,o,h,a,s,r,t.impact,t);return y.watch=t.watch,y.perform=Ju(i,n,y,t),y};let f=u(),d=Hs(i,n,f,0);if(c&&!t.to){const y=Sn(c,d.bat.bed);y.y=0,h=h.clone().add(y),f=u(),d=Hs(i,n,f,0)}if(n.jump){const{land:y,attack:k}=f,A=Math.min(1,y/.3);for(const I of n.keys){const D=Math.abs(I.t)-.338;Math.abs(I.t)<=.253?I.t*=A:D<=0?I.t=Math.sign(I.t)*y:I.t<0?I.t=-y-D*(-k.start-y)/.882:I.t=y+D*k.span/.608}}n.jump&&(f.perform=Ju(i,n,f,t)),n.high&&n.back&&Hs(i,n,f,-.338);const p=c||d.bat.bed;let v=c?id(i,d,c):null;if(v){const y=c.clone();for(let k=0;k<8;k++){const A=Sn(c,Hs(i,n,f,0,v).bat.bed);if(A.lengthSq()<1e-10)break;v=id(i,d,y.add(A))}}let m=0;if(l){const y=Hs(i,n,f,0,v).bat.q,k=l.clone().applyQuaternion(y.clone().invert()),A=k.z<0?-1:1;m=Be(Math.atan2(A*k.x,A*k.z)/Dt,-K.faceLimit,K.faceLimit)}const g=y=>{const k=Hs(i,n,f,y,v);return m&&(k.bat.q.multiply(nn(m*Ke(1-Math.abs(y)/K.pin))),k.bat.face=Vt(Ys,k.bat.q)),k},w=g(0).bat.bed.distanceTo(p),M=o.distanceTo(h);return{name:e,clip:n,steps:f,from:o,to:h,home:a,before:s,after:r,target:p,sample:g,error:w,reachable:w<.04&&M<=K.run*(s+n.plant)+i.leg*.35}}const us=1777737,Vf=new lo(new Uint8Array([145,203,255]),3,1,pr);Vf.needsUpdate=!0;function my(i,e=!1){const t=(n,s,r,o,a)=>{const c=new nh(n,s);c.position.set(r,o,a),i.add(c)};e?(i.add(new bl(16773340,6054568,1.3)),t(16770756,1.75,-5,9,4),t(16747069,1.9,8,3,-5),t(7310591,.8,-8,3,-2)):(i.add(new bl(16776436,13885695,1.8)),t(16774621,1.62,-5,9,4))}function Gf(i){const e=i.map(([t,n])=>{const s=t.index?t.toNonIndexed():t,r=s.attributes.position.count,o=new qe(n),a=new Float32Array(3*r);for(let c=0;c<r;c++)o.toArray(a,c*3);return s.setAttribute("color",new Ut(a,3)),s});return new pt(sa(e),new Pt({vertexColors:!0,side:Jt}))}function sd(i){const e=K.shaft,t=K.racketWeight,n=i?16737595:2348799,s=(o,a,c,l=0)=>new _r(1,o,6,40).scale(a,c,.11).translate(0,e,l),r=[[new Qn(.009*t,.011*t,e-.106,10).translate(0,(e-.106)*.5,0),us],...[-1,1].map(o=>[new Qn(.004*t,.005*t,e-.255,8).translate(0,(e-.023)*.5,o*.007*t),n]),[new Qn(.016,.022,.184,10).translate(0,.01,0),us],[new Qn(.02,.021,.017,10).translate(0,.092,0),16760115],[new Qn(.025,.025,.02,10).translate(0,-.08,0),n],[s(.115*t,.1,.129),us],...[-1,1].map(o=>[s(.065*t,.1,.129,o*.012*t),n])];for(let o=-6;o<=6;o++){const a=o/7,c=Math.sqrt(1-a*a);r.push([new Tn(.003,.26*c).translate(.101*a,e,0),16777194],[new Tn(.202*c,.003).translate(0,e+.13*a,0),16777194])}return Gf(r)}function gy(i){const t=new It,n=[],s=[],r=new Ut(new Float32Array(42),3);for(let c=0;c<=6;c++){const l=2*c;c<6&&n.push(l,l+1,l+2,l+2,l+1,l+3);for(let h=0;h<2;h++)s.push(1,1,1,(1-c/6)**1.4)}t.setIndex(n),t.setAttribute("position",r),t.setAttribute("color",new mt(s,4));const o=new Pt({color:14810111,vertexColors:!0,transparent:!0,depthWrite:!1,side:Jt}),a=new pt(t,o);return a.name="racket-swish",a.frustumCulled=!1,a.visible=!1,i.add(a),(c,l)=>{a.visible=!1;const h=c.t;if(!l||h<-.095||h>=0||!(l.clip.high||l.name.startsWith("drive")))return;const u=l.sample(h-K.swishTime),f=c.bat.bed.distanceTo(u.bat.bed)/K.swishTime;if(!(f<=K.swishSpeed)){a.visible=!0,o.opacity=K.swishOpacity*Ke(f/K.swishSpeed-1)*Ke(-h/.009);for(let d=0;d<=6;d++){const{bat:p}=d===0?c:d===6?u:l.sample(h-K.swishTime*d/6),v=p.bed.clone().sub(p.p).normalize();for(let m=0;m<2;m++){const g=(m-.5)*2*K.swishWidth*(1-d/6),w=p.bed.clone().addScaledVector(v,.047+g);r.setXYZ(2*d+m,w.x,w.y,w.z)}}r.needsUpdate=!0}}}let wc;function oa(i,e,t){if(!wc){const n=document.createElement("canvas");n.width=n.height=64;const s=n.getContext("2d"),r=s.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,"#fff"),r.addColorStop(.58,"#ffffffaa"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,64,64),wc=new _s(n)}return new pt(new Tn(i,e).rotateX(-Math.PI/2),new Pt({map:wc,color:595252,transparent:!0,opacity:t,depthWrite:!1}))}const vy={vikram:new URL(""+new URL("vikram-DxwhJU8w.glb",import.meta.url).href,import.meta.url),keiko:new URL(""+new URL("keiko-DgRWY1jm.glb",import.meta.url).href,import.meta.url),callum:new URL(""+new URL("callum-CuQIEV84.glb",import.meta.url).href,import.meta.url),meena:new URL(""+new URL("meena-BWVdFtUi.glb",import.meta.url).href,import.meta.url),vikramOld:new URL(""+new URL("vikram-toon-B6f0XaLY.glb",import.meta.url).href,import.meta.url),keikoOld:new URL(""+new URL("keiko-toon-CKvNH8pU.glb",import.meta.url).href,import.meta.url)};async function _y(i,e="vikram",t=!1,n=!0){const s=new Nn,{scene:r}=await new oh().loadAsync(vy[e].href);let o;r.traverse(M=>{M.isSkinnedMesh&&(o=M)});const{boneInverses:a,bones:c}=o.skeleton,l={},h=[];for(let M=0;M<c.length;M++){const y=c[M],k=y.name.replace(/[._]/g,""),A=l[k]=a[M].clone().invert();h.push({bone:y,name:k,q:new vt().setFromRotationMatrix(A)}),s.add(y)}const u=fy(l),f=o.material.map;if(o.material=new Ra({map:f,gradientMap:Vf,emissive:16777215,emissiveMap:f,emissiveIntensity:.19}),t&&(o.material.onBeforeCompile=M=>{M.vertexShader=`varying vec3 rest;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rest=position;`),M.fragmentShader=`varying vec3 rest;
`+M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        if (rest.y>.94 && rest.y<1.55 && diffuseColor.b > diffuseColor.r*1.35 && diffuseColor.g>.15) {
          float value=dot(diffuseColor.rgb,vec3(.22,.68,.10));
          diffuseColor.rgb=vec3(1.,.092,.025)*(.42+.7*value);
        }`)}),s.add(o),o.frustumCulled=!1,n){const M=new Pt({color:us,side:Zt});M.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=normal*.005;`).replace("#include <project_vertex>",`#include <project_vertex>
 mvPosition.z-=.012;gl_Position=projectionMatrix*mvPosition;`)};const y=new ql(o.geometry,M);y.bind(o.skeleton,o.bindMatrix),y.frustumCulled=!1,s.add(y)}let d=sd(t),p=K.shaft,v=K.racketWeight;const m=[oa(.41,.5,.5),oa(.41,.5,.5),oa(1.6,.76,.32)];s.add(d,...m);const g=gy(s),w=yx(s);return i.add(s),{body:u,group:s,get bat(){return d},mesh:o,draw(M,y=!0,k){g(M,y&&k),w(M,y&&k),(p!==K.shaft||v!==K.racketWeight)&&(s.remove(d),d.geometry.dispose(),d.material.dispose(),p=K.shaft,v=K.racketWeight,d=sd(t),s.add(d));for(const{bone:D,name:x,q:b}of h){const S=M.bones[x];D.position.copy(S.p),D.quaternion.multiplyQuaternions(S.q,b)}d.position.copy(M.bat.p),d.quaternion.copy(M.bat.q);for(let D=0;D<2;D++){const x=M.legs[D],b=m[D];b.position.copy(x.spot).setY(.006),b.rotation.y=x.dir*Math.PI/180,b.material.opacity=.52*Math.exp(-x.spot.y*7)}m[2].position.copy(M.root).setY(.005);const A=Math.min(1,M.airHeight/.56),I=y?K.shadowSquash*M.squash:0;m[2].scale.set(1-.42*A+I,1,1-.42*A+.38*I),m[2].material.opacity=.32-.16*A}}}const tt=i=>document.getElementById(i),rd=new URLSearchParams(location.search),Ln=rd.has("touch")?rd.get("touch")!=="0":matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",Ln);function xy(i=!1){const e=new bf,t=new on(42,1,.04,65),n=new Mf({canvas:tt("scene"),antialias:!0,alpha:!0,powerPreference:"high-performance"});my(e,i);function s(){const{clientWidth:r,clientHeight:o}=n.domElement;n.setPixelRatio(Math.min(window.devicePixelRatio,Ln?1.45:2)),n.setSize(r,o,!1),t.aspect=r/o,t.updateProjectionMatrix()}return window.addEventListener("resize",s),s(),{scene:e,camera:t,renderer:n,resize:s}}function yy(i){console.error(i),tt("loading").hidden=!1,tt("loading").textContent=i.message+" • Check local assets and WebGL 2."}const Vs=(i,e)=>i.setAttribute("aria-pressed",String(e));function rs(i,e){i.dataset.playing=e,i.ariaLabel=i.title=e?"Pause":"Play"}const My=i=>Math.abs(i.x)<=wt.wide&&Math.abs(i.z)<=wt.half,Al=(i,e,t)=>i+(e-i)*t;function Rl(i,e,t,n,s=!1){const r=K.gravity,o=r/K.terminal**2,a=1/Math.max(240,K.hz);let c=0,l=i.y,h=Math.cos(n)*t,u=Math.sin(n)*t,f=0,d=l,p=null,v=!1,m=!1;const g=[],w=()=>i.clone().addScaledVector(e,c).setY(l),M=()=>g.push({p:w(),v:e.clone().multiplyScalar(h).setY(u),t:f});s&&M();for(let A=0;A<8/a;A++){const I=o*Math.hypot(h,u),D=h-I*h*a*.5,x=u-(r+I*u)*a*.5,b=o*Math.hypot(D,x),S=c,_=l;if(c+=D*a,l+=x*a,f+=a,h-=b*D*a,u-=(r+b*x)*a,d=Math.max(d,l),s&&!p&&(i.z+e.z*c)*i.z<=0){const T=-i.z/e.z,E=i.x+e.x*T,L=kf(E),N=Al(_,l,(T-S)/(c-S));p={x:E,y:N,space:N-L,t:f-a+(T-S)/D},Math.abs(E)<=wt.post&&N<L+K.cork&&(N>=L-K.cork?(v=!0,h*=K.cordLoss,u=Math.abs(u)*K.cordLoss+.45):(m=!0,h*=-.06,u=Math.min(0,u)*.16,c=T-K.cork))}if(l<=0){const T=_/(_-l);f-=a*(1-T),c=Al(S,c,T),l=0,s&&M();break}s&&M()}if(!s)return c;const y=w();function k(A){const I=Be(Math.floor(A/a),0,g.length-2),D=g[I],x=g[I+1],b=Be((A-D.t)/(x.t-D.t));return{p:D.p.clone().lerp(x.p,b),v:D.v.clone().lerp(x.v,b)}}return{samples:g,dt:a,peak:d,speed:t,angle:n,landing:y,cord:v,blocked:m,crossing:p,duration:f,in:!m&&My(y),sample:k}}function sn(i,e,t,n=K[t]){const s=e.clone().sub(i).setY(0),r=s.length();s.normalize();const o=["clear","lift","net","block"].includes(t),a=f=>Rl(i,s,n,f);let c=-1.52,l=1.565,h=.4;for(let f=0;f<14;f++){let d=-.8,p=1.35;for(let v=0;v<14;v++){const m=(2*d+p)/3,g=(d+2*p)/3;a(m)<a(g)?d=m:p=g}if(h=(d+p)*.5,a(h)>=r)break;n*=1.08}o?c=h:l=h;for(let f=0;f<26;f++){const d=(c+l)*.5;a(d)<r!==o?c=d:l=d}const u=Rl(i,s,n,(c+l)*.5,!0);return u.style=t,u}function Wf(i,e){let t=sn(i,e,"smash");if(t.crossing.space>=K.attackClearance)return t;let n=K.smash*.48,s=K.smash;for(let r=0;r<12;r++){const o=(n+s)*.5,a=sn(i,e,"smash",o);a.crossing.space<K.attackClearance?s=o:(t=a,n=o)}return t}function Cl(i,e){const t=i.samples;for(let n=t.length-1;n>0;n--)if(t[n-1].p.y>=e){const s=Al(t[n-1].t,t[n].t,(e-t[n-1].p.y)/(t[n].p.y-t[n-1].p.y));return{...i.sample(s),t:s}}return null}function by(i,e,t){const n=je(0,-1,0),s=i.sample(e).v.normalize(),r=new vt().setFromUnitVectors(n,s);return t&&e<K.turnover&&r.slerp(new vt().setFromUnitVectors(n,t.clone().normalize()),1-Ke(e/K.turnover)),i.style==="net"&&e<K.tumble&&r.multiply(new vt().setFromAxisAngle(je(1,0,0),2*Math.PI*Ke(e/K.tumble))),r}function Xf(i,e,t,n=K[t]){const s=sn(i,e,t,n),r=e.clone().sub(i).setY(0).normalize();for(let o=1;o<90;o++){const a=Rl(i,r,s.speed,s.angle-.025*o,!0);if(a.blocked)return a.style=t,a}return null}const At=(i,e)=>je(i.x*e,i.y,i.z*e),Sy={serve:()=>["high-serve-fh","lift"],short:()=>["short-serve-fh","drop",8.6],clear:i=>["clear"+i,"clear"],drop:i=>["drop"+i,"drop"],smash:i=>["smash"+i,"smash"],jump:i=>[i==="-fh"?"jump-smash":"round-the-head","smash"],lift:i=>["lob"+i,"lift"],dig:i=>["block"+i,"lift"],block:i=>["block"+i,"block"],net:i=>["net"+i,"net"],drive:i=>["drive"+i,"drive"]},cs=-1,ei=1,wy=[{server:ei,end:"miss",shots:[["serve",-1.2,5.6],["clear",1.3,4.7],["clear",-1.3,5.8],["drop",1.4,1.5],["net",-.9,1.35],["lift",1.3,5.7],["smash",-1.3,5.1],["dig",1.2,5.5],["jump",1.3,5.1,!0],["block",-1.4,1.7],["lift",-1.2,5.8],["smash",1.4,4.9],["dig",-1.1,5.6],["jump",1.95,5,!0]]},{server:ei,end:"miss",shots:[["short",.7,2.5],["lift",-1.3,4.7],["smash",1.3,5.1],["block",-1.3,1.6],["net",1,1.35],["lift",-1.3,5.7],["jump",-1.2,5.1,!0],["dig",1.3,5.6],["drop",-1.4,1.5],["net",1,1.35],["lift",1.2,5.7],["clear",-1.2,5.8],["jump",-1.95,4.9,!0]]},{server:cs,end:"miss",shots:[["short",-.7,2.5],["lift",1.2,4.7],["drop",-1.3,1.5],["lift",-1.2,5.7],["smash",1.3,5],["dig",-1.2,5.5],["smash",-1.3,5],["block",1.3,1.6],["net",-1,1.35],["lift",-1.2,5.6],["jump",1.5,4.6,!0],["dig",-1,5.9],["drop",1.75,1.35,!0]]}],Ey=[{server:ei,end:"early",call:"Too early!",why:"Swung before the shuttle arrived",shots:[["serve",.9,5.5],["clear",-1.2,4.7],["clear",1,5.5]]},{server:ei,end:"net",call:"Into the net!",why:"Hit it flat and too soft",shots:[["short",.6,2.4],["lift",-1,4.7],["drop",1.2,1.5],["net",-.8,1.35]]},{server:ei,end:"out",call:"Way out!",why:"Swung far too hard",shots:[["serve",-.9,5.5],["clear",1.1,4.7],["drop",-1.2,1.5],["lift",1.1,5.6],["clear",-1,5.7],["clear",.9,8.1]]},{server:ei,end:"leave",call:"It was in!",why:"Stood and watched it drop",shots:[["short",-.6,2.4],["lift",1.1,4.7],["drop",-1.2,1.5],["lift",-1.1,5.6],["clear",1.6,5.95]]}],Ty=i=>(i+540)%360-180;function aa(i,e,t){const n=(o,a)=>o.clone().lerp(a,t),s=(o,a)=>o.clone().slerp(a,t),r={};for(const o in e.bones)r[o]={p:n(i.bones[o].p,e.bones[o].p),q:s(i.bones[o].q,e.bones[o].q)};return{...e,bones:r,root:n(i.root,e.root),airHeight:i.airHeight+(e.airHeight-i.airHeight)*t,bat:{p:n(i.bat.p,e.bat.p),q:s(i.bat.q,e.bat.q),bed:n(i.bat.bed,e.bat.bed),face:n(i.bat.face,e.bat.face).normalize()},legs:e.legs.map((o,a)=>({...o,spot:n(i.legs[a].spot,o.spot),dir:i.legs[a].dir+Ty(o.dir-i.legs[a].dir)*t}))}}function pa(i){const e=i.bones.fingersL.p,t=i.bones.handL.p;return e.clone().lerp(t,-.55).add(je(0,-.035,0))}function qf(i,e,t){const n=Be(t),s=i.clone().lerp(e,n);return s.y=i.y+(e.y-i.y)*n*n,s}function Yf(i,e){if(e<=0)return i;const t=s=>s.clone().setY(s.y+e),n={};for(const s in i.bones)n[s]={p:t(i.bones[s].p),q:i.bones[s].q};return{...i,bones:n,root:t(i.root),airHeight:i.airHeight+e,bat:{...i.bat,p:t(i.bat.p),bed:t(i.bat.bed)},legs:i.legs.map(s=>({...s,spot:t(s.spot)}))}}function Ay(i,e){var D,x,b,S;const t=_=>i[_===cs?0:1],{server:n,end:s}=e,r=e.shots.length,o=e.shots.map(([_,T,E,L],N)=>{const U=n*(N%2?-1:1),z=N&&e.shots[N-1][1]*U>.15?"-bh":"-fh",[q,de,re]=Sy[_](z);return{i:N,sign:U,kind:_,name:q,style:de,speed:re,x:T,z:E,perfect:L}}),a=o[r-1],c=s==="net"||s==="out"?-a.sign:a.sign;let l=null;if(s==="miss"||s==="early"){const _=-a.sign,T=a.x*_>.15?"-bh":"-fh";l={i:r,sign:_,ghost:!0,name:(s==="miss"?"full-stretch":"clear")+T,style:s==="miss"?"lift":"clear"}}const h=l?[...o,l]:o,u=h.map(_=>Zr(t(_.sign),_.name)),f=u.map(_=>_.target.clone().sub(_.to)),d={[n]:je(-.45,0,-3.05),[-n]:je(.25,0,-3.4)};d[n]=je(-1.23,0,-2.47).sub(je(f[0].x,0,f[0].z));let p=At(d[n].clone().add(f[0]),n),v=0;for(const _ of o){const T=je(_.x,0,_.z*_.sign),E=_.i===r-1,L=_.speed??K[_.style];let N;if(E&&s==="net"?N=Xf(p,T,_.style,L):N=_.style==="smash"?Wf(p,T):sn(p,T,_.style,L),!(E&&s==="net"))for(let z=1;z<=12&&((D=N.crossing)==null?void 0:D.space)<K.clearance;z++)N=sn(p,T,_.style,L*(1+(_.style==="drop"?-.025:.04)*z));if(_.kind==="short"&&(N.blocked||((x=N.crossing)==null?void 0:x.space)<0)&&(N=sn(p,T,"net")),!N||!(E&&s==="net")&&N.blocked)throw Error("No flight for shot "+_.i+" "+_.name);Object.assign(_,{start:p,flight:N,at:v}),_.i||(_.to=d[_.sign].clone());const U=o[_.i+1];if(U){const z=Cl(N,f[_.i+1].y);if(!z||z.p.z*_.sign<0)throw Error("No contact for shot "+U.i+" "+U.name);U.to=At(z.p,U.sign).sub(f[U.i]).setY(0),_.dt=z.t,p=z.p,v+=_.dt}else _.dt=N.duration}const m=a.at+a.flight.duration;if(l){const _=Cl(a.flight,f[r].y)||{t:a.flight.duration*.8,...a.flight.sample(a.flight.duration*.8)};l.at=a.at+_.t-(s==="early"?.24:0),l.start=a.flight.sample(_.t).p,l.to=At(l.start,l.sign).sub(f[r]).setY(0),l.flight=a.flight}const g=je(0,0,-K.base);for(const _ of h){h[_.i-2]||(_.before=void 0);const E=h[_.i+2],L=h[_.i+1];if(_.ghost)continue;if(!E){_.after=1,_.home=_.to.clone().lerp(g,.6);continue}if(E.ghost){const pe=E.at-_.at;_.after=Math.max(.34,Math.min(pe-.5,_.dt-.095,.8)),E.before=pe-_.after,E.splitAt=-Math.max(.2,E.at-L.at),_.home=_.to.clone().lerp(g,.75);const Te=_.home.clone().sub(E.to),W=Te.length();s==="miss"&&W>.01?E.to.addScaledVector(Te.normalize(),Math.min(W*.5,.55)):E.to.x+=.12;continue}const N=_.dt+L.dt,U=_.name==="jump-smash"||_.name==="round-the-head",z=L.style==="smash",q=E.to.z<-5;_.fast=_.style==="smash"||_.style==="drive",_.late=_.name.startsWith("full-stretch")||(((b=h[_.i-1])==null?void 0:b.dt)??2)<.74,_.after=Be(_.dt-.095,U?.755:.66,N-(z?.62:q?K.rearApproach:K.approach)),E.before=N-_.after,E.received=U&&_.dt<.5,E.splitAt=-L.dt-(z?.045:0);const de=_.fast?.58:.79,re=K.run*Math.max(.06,_.after-(U?.385:.28))*(U?.41:.55);if(_.home=_.to.clone().lerp(g,Math.min(de,re/Math.max(.001,_.to.distanceTo(g)))),_.kind==="serve"||_.kind==="short"){_.home=_.to.clone(),E.before=N-_.after;continue}if(z){const pe=u[E.i].steps.sample(0).shoes[1].p;_.home.copy(E.to).add(pe).sub(u[E.i].to).addScaledVector(je(-.47,0,.056),t(_.sign).leg)}else{const pe=Math.max(re,_.to.distanceTo(_.home)),Te=Math.min(1.9,K.run*(E.before-(q?.32:.2))*(q?.48:.6));_.home.distanceTo(E.to)>Te&&_.home.lerp(E.to,1-Te/Math.max(.001,_.home.distanceTo(E.to)));const W=_.home.distanceTo(_.to);W>pe&&_.home.lerp(_.to,1-pe/W)}}const w={[cs]:[],[ei]:[]};for(const _ of h){const T=t(_.sign),E=w[_.sign],L=E.at(-1),N=h[_.i-1],U=L?L.home.clone():d[_.sign].clone(),q={watch:re=>At(re<0&&N?N.flight.sample(Be(_.at+re-N.at+.041,0,N.flight.duration)).p:_.flight.sample(Math.min(_.ghost?_.at-a.at+re:re,_.flight.duration)).p,_.sign),to:_.to,from:U,home:_.home||_.to,startFeet:L==null?void 0:L.motion.steps.finish,splitAt:_.splitAt,received:_.received,fast:_.fast,late:_.ghost?!0:_.late,before:_.before,after:_.after,clock:_.at+10,period:1e3};if(_.ghost||Object.assign(q,{contact:At(_.start,_.sign),outgoing:At(_.flight.samples[0].v,_.sign)}),_.motion=Zr(T,_.name,q),_.run=U.distanceTo(_.motion.to)/T.leg,!_.ghost&&!_.motion.reachable)throw Error("Unreachable "+_.i+" "+_.name+" gap "+_.motion.error.toFixed(3));_.incoming=N==null?void 0:N.flight.sample(_.ghost?_.at-N.at:N.dt).v,_.lead=(N==null?void 0:N.dt)??1;const de={h:_,motion:_.motion,at:_.at,begin:_.at-_.motion.before,home:_.home||_.to};E.push(de)}a.grade=s==="net"?"Net":s==="out"?"Long":void 0,l&&(l.grade=s==="early"?"Too early":"Missed");for(const _ of[cs,ei]){const T=w[_],E=T.at(-1),L=_===c?"point-won":"point-lost",N=E.home.clone(),U=Math.max(m+.78,E.at+1.05),z=Zr(t(_),L,{from:N,to:N,home:N,startFeet:E.motion.steps.finish,before:.7,after:1.3,clock:U+10,period:1e3}),q={i:r+1,sign:_,name:L,style:null,motion:z,start:E.h.start,flight:a.flight,lead:1};T.push({h:q,motion:z,at:U,begin:Math.max(U-.7,E.at+.42),home:N,reaction:!0})}const M=(_,T)=>_.motion.sample(Be(T-_.at,-_.motion.before,_.motion.after));function y(_,T){var de;const E=w[_];let L=0;for(;L+1<E.length&&E[L+1].begin<=T;)L++;const N=E[L];let U=M(N,T);const z=N.reaction?.34:.2,q=(T-Math.max(N.begin,((de=E[L-1])==null?void 0:de.begin)??-99))/z;if(L&&q<1&&(U=aa(M(E[L-1],T),U,Ke(q))),N.reaction&&_===c){const re=(T-N.at+.24)/.48;re>0&&re<1&&(U=Yf(U,.24*Math.sin(Math.PI*re)))}return{h:N.h,pose:U}}const k=[...o.map(_=>({t:_.at,kind:"hit",h:_})),{t:m,kind:"land"}];s==="early"&&k.push({t:l.at+.05,kind:"call"}),s==="net"&&k.push({t:a.at+(((S=a.flight.crossing)==null?void 0:S.t)??.2),kind:"call"}),k.sort((_,T)=>_.t-T.t);const A=Math.max(...[cs,ei].map(_=>w[_].at(-1).at))+1.35,I=(_,T,E)=>_>T&&_<E;return{hits:o,ghost:l,end:s,winner:c,landing:m,duration:A,events:k,call:e.call,why:e.why,begin:-o[0].motion.before+.05,peak:Math.max(...o.map(_=>_.flight.peak)),tempo(_){return s==="early"?I(_,l.at-.3,l.at+.34)?.38:1:s==="net"?I(_,a.at-.12,a.at+.5)?.42:1:s==="miss"&&I(_,a.at+.06,m)?a.style==="smash"?.36:.5:I(_,m,m+.22)?.45:1},state(_){const T=o.findLast(q=>q.at<=_+1e-9)||o[0],E=_-T.at,L=[y(cs,_),y(ei,_)],N=_>=m-1e-9;let{p:U,v:z}=T.flight.sample(Be(E,0,T.flight.duration));if(E<0){const q=o[0].motion,de=q.clip.drop;U=E<-de?At(pa(L[n===cs?0:1].pose),n):qf(At(pa(q.sample(-de)),n),T.start,1+E/de)}return{t:_,shot:T,age:E,next:o[T.i+1],players:L,p:U,v:z,over:N,sinceEnd:_-m}}}}const Ry=(i,e,t)=>Math.max(e,Math.min(t,i)),ma=[3,6,10];ma[ma.length-1];const Cy=2,od=["","Warm","Hot","On fire"],ad=[16770984,16765803,16747068,16731514];function Ly(){let i={};const e={},t=r=>i[r]??(i[r]={run:0,owe:0}),n=r=>{var o;return((o=e[r])==null?void 0:o.levels)??ma},s=r=>n(r).filter(o=>t(r).run>=o).length;return{reset(){i={}},setup(r,o){o?e[r]=o:delete e[r]},levels:n,clean(r){const o=t(r),a=s(r);return o.owe?(o.owe--,o.owe?null:{event:"kept",level:a}):(o.run=Math.min(n(r)[2],o.run+1),s(r)>a?{event:"up",level:s(r)}:null)},slip(r){var c;const o=t(r),a=s(r);return a?o.owe?(o.run=o.owe=0,{event:"lost",level:a}):(o.owe=((c=e[r])==null?void 0:c.grace)??Cy,{event:"risk",level:a}):(o.run=0,null)},set(r,o,a){const c=t(r),l=s(r),h=c.owe;c.run=o,c.owe=a;const u=s(r);return u>l?{event:"up",level:u}:l&&!u?{event:"lost",level:l}:a&&!h?{event:"risk",level:u}:h&&!a?{event:"kept",level:u}:null},level:s,run:r=>t(r).run,owe:r=>t(r).owe,boost:r=>s(r)/ma.length,glow:r=>Ry((t(r).run-1)/(n(r)[2]-1),0,1)}}const ga=.42,ca=.74,Ec=i=>Be((i-ga)/(1-ga),0,1),$n={floor:.1,fine:.15,shown:.6,shot:.009,metre:.011,long:.003,jump:.035,smash:.012,worn:.03,late:20};function Py({run:i=0,turned:e=!1,smash:t=!1,perfect:n=!1,jump:s=!1,fake:r=!1}){return Be((i-1.3)/2.2,0,1)*.3+(e?.2:0)+(t?.26:0)+(n?.12:0)+(s?.1:0)+(r?.4:0)}function Iy(){const i=Ly();let e={},t=0;const n=a=>e[a]??(e[a]={off:0,legs:1,x:0,z:0,way:1,met:!1}),s=a=>Be((1-n(a).legs-$n.fine)/$n.shown,0,1),r=()=>1+$n.worn*Math.min(t,$n.late),o=(a,c)=>{const l=n(a);l.legs=Be(l.legs-c*r(),$n.floor,1)};return{heat:i,tired:s,spend:o,wear:r,off:a=>n(a).off,way:a=>n(a).way,legs:a=>n(a).legs,reset(){e={},t=0,i.reset()},rest(){t++;for(const a of Object.values(e))a.off=0,a.met=!1,a.legs=1},add(a,c){const l=n(a);l.off=Be(l.off+c,0,1)},take(a,c,l,h){const u=n(a),f=.75*Be((h-12)/24,0,1),d=u.met&&(Math.abs(l.z-u.z)>2.2||l.x*u.x<0&&Math.abs(l.x-u.x)>1.6),p=Py({...c,turned:d})*(1-.3*i.boost(a));return u.way=Math.sign(l.x-c.from.x)||u.way,u.off=Be(Math.max(f,u.off*(.5+.2*s(a))+p*(1+.5*f)),0,1),u.x=l.x,u.z=l.z,u.met=!0,o(a,$n.shot+$n.metre*c.run+$n.long*Math.max(0,h-10)),u.off}}}const Dy=new V(1,0,0),Uy=new V(0,0,1),Ny=/^(spine|chest|neck|head|bicep|upperarm|forearm|twist|hand|fingers|thumb)/;function Fy(i,e,t,n){if(!e&&!t)return i;const s=-e*(.3+.07*Math.sin(n*11)),r=t*(.17+.035*Math.sin(n*5.2))+Math.abs(e)*.08*Math.sin(n*8.3),o=new vt().setFromAxisAngle(Uy,s).multiply(new vt().setFromAxisAngle(Dy,r)),a=i.bones.spine.p,c=u=>u.clone().sub(a).applyQuaternion(o).add(a),l={};for(const u in i.bones){const f=i.bones[u];l[u]=Ny.test(u)?{p:c(f.p),q:o.clone().multiply(f.q)}:f}const h=i.bat;return{...i,bones:l,bat:{p:c(h.p),q:o.clone().multiply(h.q),bed:c(h.bed),face:h.face.clone().applyQuaternion(o)}}}const bt=[-1,1,-1,1],va={early:.28,late:.07},cd={clear:5.7,drop:1.5,smash:4.7,net:1.25,lift:5.5,block:1.65,drive:4.2};function ky(i,e){const t=i.map(()=>new Map);return{bodies:i,doubles:e,wide:e?3.05:wt.wide,players:e?[0,1,2,3]:[0,1],anchor(n,s){let r=t[n].get(s);if(!r){const o=Zr(i[n],s);r=o.target.clone().sub(o.to),t[n].set(s,r)}return r}}}const Oy=i=>i==="lift"||i==="clear"?"high":i==="smash"?"attack":"low";function By(i,e,t){return e==="smash"?"defend":e==="drive"?"drive":e==="clear"||e==="lift"?Math.abs(i.landing.z)>2.9?"over":"drive":t||Math.abs(i.landing.z)<3.2?"front":"drive"}function ld(i,e,t,n){return i==="over"?n?t==="-fh"?"jump-smash":"round-the-head":(e==="drop"?"drop":e==="smash"?"smash":"clear")+t:e==="smash"&&i!=="drive"?"drive"+t:i==="front"?(e==="lob"?"lob":"net")+t:i==="defend"?"block"+t:"drive"+t}function Tc(i,e){return e==="lob"?i==="over"?"clear":"lift":i==="over"?e==="drop"?"drop":e==="smash"?"smash":"clear":e==="smash"?"drive":i==="front"?"net":i==="defend"||e==="drop"?"block":"drive"}const hd={friendly:{miss:1.9,attack:.26,fake:0,perfect:.04,good:.45,away:.25},tough:{miss:1,attack:.5,fake:.1,perfect:.2,good:.6,away:.6},ruthless:{miss:.42,attack:.7,fake:.2,perfect:.45,good:.85,away:.85}};function zy(i,e){const{server:t,score:n,human:s,level:r=1}=e,o=e.random||Math.random,a=P=>bt[P]>0&&hd[e.skill]||hd.tough,c=Object.fromEntries(i.players.map(P=>[P,{k:P,sign:bt[P],segs:[]}])),l=[],h=[],u=[],f=[];let d=0,p=null,v=!1,m=0,g,w,M=1/0,y=null;const k={live:!0,hits:h,events:u,duration:1/0,begin:0,end:"live"},A=e.drill?null:e.condition||null,I=P=>A?A.off(P):0,D=P=>A?A.tired(P):0,x=P=>A?A.heat.boost(P):0,b=P=>1-.16*D(P),S=[],_=(P,G)=>{const X=A&&(G?A.heat.clean(P):A.heat.slip(P));X&&S.push({kind:"form",k:P,...X})},T=Object.fromEntries(i.players.map(P=>[P,{off:0,tired:D(P),way:1}]));let E=null;function L(P){const G=E===null?0:Be(P-E,0,.1);E=P;for(const X of i.players){const j=T[X];j.off+=(Ec(I(X))-j.off)*(1-Math.exp(-4*G)),j.tired+=(D(X)-j.tired)*(1-Math.exp(-1.5*G)),A&&j.off<.05&&(j.way=A.way(X))}}const N=P=>l.findLast(G=>G.t0<=P)||l[0],U={},z=P=>{const G=N(P);return G?G.flight.sample(Be(P-G.t0,0,G.flight.duration)).p:At(U[t],bt[t])},q=(P,G)=>X=>At(z(Math.min(G+X,d+.05)),bt[P]),de=1.35,re=.25;function pe(P,G){const X=P.motion,j=X.before+X.after-re,ee=de*(1-.3*D(P.who)),we=((G*ee+P.phase*.4)%j+j)%j-X.before;let he=X.sample(we);const Ae=(we+X.before)/re;return Ae<1&&(he=aa(X.sample(we+j),he,Ke(Ae))),P.still??(P.still=X.sample(-X.before+.3)),aa(P.still,he,.55)}const Te=(P,G)=>P.bounce?pe(P,G):P.motion.sample(W(P,G)),W=(P,G)=>{const X=P.motion;if(P.idle)return-X.before+.06*(1+Math.sin(G*3.1+P.phase));let j=G-P.at;return P.hold&&!P.swung&&j>-.14&&(j=-.14+Math.max(0,j-.22)),Be(j,-X.before,X.after)};function se(P,G){const X=c[P].segs;let j=X.length-1;for(;j>0&&X[j].begin>G;)j--;const ee=X[j];let we=Te(ee,G);const he=(G-ee.begin)/(ee.span??.22);if(j&&he<1&&he>=0&&(we=aa(Te(X[j-1],G),we,Ke(he))),ee.cheer){const B=(G-ee.at+.24)/.48;B>0&&B<1&&(we=Yf(we,.24*Math.sin(Math.PI*B)))}const Ae=T[P];if(Ae.off>.01||Ae.tired>.01){const B=Number.isFinite(ee.at)?Ke((Math.abs(G-ee.at)-.1)/.3):1;we=Fy(we,B*Ae.off*Ae.way,B*Ae.tired,G+P)}return{h:ee.h,pose:we}}function ne(P,G){G.who=P;const X=c[P].segs;for(;X.length&&X.at(-1).begin>=G.begin-1e-9;)X.pop();X.push(G),X.length>3&&X.shift()}const $=P=>{const G=se(P,d).pose;return{from:G.root.clone().setY(0),feet:G.legs.map(X=>({p:X.spot.clone().setY(0),yaw:X.dir}))}},xe=(P,G,X)=>Zr(i.bodies[P],G,{clock:d+10,period:1e3,...X});function Pe(P,G,X=-9){const j=xe(P,"split-step",{from:G,to:G,home:G});j.bounce=!0,ne(P,{motion:j,at:1/0,begin:X,idle:!0,bounce:!0,phase:P*1.7,span:.4,h:{style:null,motion:j,name:"ready"}})}function Q(P,G){if(!c[P])return;const{from:X,feet:j}=$(P),ee=G.clone().sub(X),we=ee.length();if(we<.35)return;const he=ee.z>Math.abs(ee.x)?"forward-steps":ee.z<-Math.abs(ee.x)?"running-back":"side-steps",Ae=Be(we/(K.run*.45),.55,1.1),B=K.run*.7*Ae*b(P);we>B&&(G=X.clone().addScaledVector(ee,B/we));const ae=xe(P,he,{from:X,to:G,home:G,startFeet:j,before:Ae,after:.7,splitAt:-Ae,watch:q(P,d+Ae)});ne(P,{motion:ae,at:d+Ae,begin:d,h:{style:null,motion:ae,name:he}})}const fe=bt[t],be=n[fe<0?0:1]%2?1:-1,ve=i.players.filter(P=>bt[P]!==fe),H=e.receiver??ve[0],Ne=i.doubles?"back":"fore",_e=s(t)?Ne:o()<(i.doubles?.85:.5)?"back":"fore";for(const P of i.players){const G=bt[P]===fe,X=P===(G?t:H);if(U[P]=je(X?be*.85:-be*1.25,0,X?G?-2.5:-3.3:G?-4.4:-3.7),P===t){const j=U[P],ee="short-serve"+(_e==="back"?"-bh":"-fh"),we=xe(P,ee,{from:j,to:j,home:j});ne(P,{motion:we,at:1/0,begin:-9,idle:!0,phase:0,h:{style:null,motion:we,name:"serve"}})}else Pe(P,U[P])}let De=s(t)?1/0:.8;const Se=P=>{var G;return((G=e.armed)==null?void 0:G.call(e,P))??null};function He(P,G){if(p||v||l.length)return!1;const X=(G?"high":"short")+"-serve"+(P==="back"?"-bh":"-fh"),j=U[t],ee=La[X].lead,we=xe(t,X,{from:j,to:j,home:j,startFeet:$(t).feet,stepAt:-ee}),he=d+ee;return ne(t,{motion:we,at:he,begin:d,span:.28,h:{style:G?"lift":"net",motion:we,name:X,start:At(we.target,fe),lead:1,perfect:!1,flight:{landing:je()}}}),p={serve:!0,k:t,t:he,p:At(we.target,fe),high:G,motion:we,name:X},u.push({t:he,kind:"contact"}),!0}function Re(P,G,X){const j=i.players.filter(he=>bt[he]===P);if(j.length<2)return j[0];const ee=At(G.sample(X).p,P),we=he=>{const{from:Ae}=$(he);return Math.hypot(Ae.x-ee.x,(Ae.z-ee.z)*.9)};return j.sort((he,Ae)=>we(he)-we(Ae))[0]}function O(P,G,X){for(const j of P.samples)if(!(j.p.z*G>=0)&&(At(j.p,G).z<=X||j.p.y<=.65&&j.v.y<0))return j.p.y>.3&&j.p.y<2.1&&j.t>.12?{t:j.t,p:j.p.clone()}:null;return null}function C(P,G,X){const{k:j,flight:ee,t0:we,zone:he}=P,Ae=bt[j],{from:B,feet:ae}=$(j),ue=At(ee.sample(ee.duration*.75).p,Ae).x-B.x>(he==="over"?.45:.1),ye=he==="over"&&X?X==="back"?"-bh":"-fh":ue?"-bh":"-fh",Le=Qe=>{const ht=ld(he,G,ye,Qe),Ze=i.anchor(j,ht);let $e=he==="defend"||he==="drive"?O(ee,Ae,B.z+Ze.z):null;if($e=$e||Cl(ee,Ze.y),!$e||$e.p.z*Ae>0||$e.t<.12){const Ot=ee.duration*(he==="front"?.72:.66);$e={t:Ot,p:ee.sample(Ot).p}}const Ct=we+$e.t-d,an=At($e.p,Ae).sub(Ze).setY(0),vn=K.run*(he==="defend"?.66:.85)*b(j)*Math.max(0,Ct)+.6;return{name:ht,c:$e,ttc:Ct,to:an,far:B.distanceTo(an)/vn,jump:Qe}};let Ge=Le(!1);if(he==="over"&&G==="smash"&&I(j)<ca&&D(j)<.75){const Qe=Le(!0);Qe.ttc>.78&&Qe.far<=1&&(Ge=Qe)}return{...Ge,sfx:ye,from:B,feet:ae,back:ue}}function te(P,G,X){var Le;const j=P.zone==="over"&&((Le=e.disguise)==null?void 0:Le.call(e,P.k)),ee=C(P,j?"smash":G,X),we=bt[P.k];if(P.motion&&(P.t0+ee.c.t<d+.18||ee.far>1.05&&!P.impossible))return;const he=je(i.doubles?ee.to.x*.35:0,0,-(i.doubles?3.5:K.base)),Ae=Math.max(ee.ttc+.02,.42),B={from:ee.from,home:he,startFeet:ee.feet,before:Ae,after:.85,splitAt:-Math.max(.2,ee.ttc),received:ee.jump&&ee.ttc<.9,fast:P.zone==="defend"||P.zone==="drive",late:ee.far>.75,watch:q(P.k,P.t0+ee.c.t)},ae=ee.far>1.05;let Z;if(ae){const Ge=ee.to.clone().sub(ee.from);Z=xe(P.k,"full-stretch"+(ee.back?"-bh":"-fh"),{...B,to:ee.from.clone().addScaledVector(Ge,.9/ee.far)})}else Z=xe(P.k,ee.name,{...B,contact:At(ee.c.p,we)});Object.assign(P,{name:ee.name,motion:Z,t:P.t0+ee.c.t,p:ee.c.p,sfx:ee.sfx,jump:ee.jump,impossible:ae,shotPlanned:G,pressPlanned:X});const ue={style:Tc(P.zone,G),name:ee.name,motion:Z,start:ee.c.p,flight:P.flight,lead:P.flight.duration,perfect:!1,i:h.length};ne(P.k,{motion:Z,at:P.t,begin:d,h:ue,hold:s(P.k)&&!ee.jump,swung:!!X});const ye=u.find(Ge=>Ge.kind==="contact");ye?ye.t=P.t:u.push({t:P.t,kind:"contact"})}function ge(P,G){const X=o(),j=P.zone,ee=a(P.k);P.shot=j==="over"?X<ee.attack?"smash":X<ee.attack+.24?"drop":null:j==="front"?X<.45?"lob":null:j==="defend"?X<.4?"lob":null:X<.2?"lob":X<.32?"drop":null,P.fake=P.shot==="smash"&&o()<ee.fake;const{from:we}=$(P.k),he=we.distanceTo(At(G.flight.landing,bt[P.k]));let Ae=.015+.14*Ec(I(P.k))+.07*D(P.k)+(G.style==="smash"?.16+(G.perfect?.14:0)+(G.jump?.08:0):0)+(G.fake?.45:0)+(G.style==="drop"&&he>2.6?.12:0)+(he>3.6?.1:0)+(G.weak?-.02:0)+Math.max(0,h.length-8)*.018;P.miss=o()<Be(Ae*r*ee.miss*(1-.3*x(P.k)),0,.85)}function Me(P,G,X){if(!i.doubles)return;const j=bt[P],ee=i.players.find(Ae=>Ae!==P&&bt[Ae]===j),we=i.players.find(Ae=>Ae!==X&&bt[Ae]!==j),{from:he}=$(P);if(Oy(G)==="high"){const Ae=he.x>0?1:-1;f.push(()=>Q(ee,je(-1.45*Ae,0,-4))),f.push(()=>Q(we,je(he.x>0?-.3:.3,0,-1.9)))}else{f.push(()=>Q(ee,je(0,0,he.z<-3.4?-1.9:-4.4)));const{from:Ae}=$(X??we);f.push(()=>Q(we,je(Ae.x>0?-1.45:1.45,0,-3.9)))}}function me(P,G,X,j){l.push({t0:d,flight:P,style:G,by:X,sign:bt[X],...j});const ee=-bt[X];if(p=null,M=d+P.duration,u.push({t:M,kind:"end"}),P.blocked)return;const we=By(P,G,j.serve),he=Re(ee,P,P.duration*.72),Ae=Math.abs(P.landing.x)>i.wide||Math.abs(P.landing.z)>wt.half,B={k:he,flight:P,t0:d,zone:we,out:Ae,shot:null,press:null,released:null,style:G},ae={flight:P,style:G,...j};if(A&&!Ae){const Z=$(he).from,ue=At(P.sample(P.duration*.75).p,bt[he]),ye=A.off(he),Le=A.tired(he),Ge=A.take(he,{from:Z,run:Math.hypot(ue.x-Z.x,ue.z-Z.z),smash:G==="smash",perfect:!!j.perfect,jump:!!j.jump,fake:!!j.fake},ue,h.length);for(const[Qe,ht]of[["off",ca],["stretched",ga]])if(ye<ht&&Ge>=ht){S.push({kind:"footing",k:he,level:Qe});break}Le<.4&&A.tired(he)>=.4&&S.push({kind:"legs",k:he})}s(he)||(ge(B,ae),Ae&&o()>.07&&(B.leave=!0)),p=B,e.drill&&!s(he)&&(B.leave=!0),s(he)&&(B.shot=Se(he)),B.leave?Pe(he,$(he).from,d):te(B,B.shot,null),Me(X,G,he)}const Ce=(P,G,X)=>{const j=i.wide-(G==="perfect"?.32:G==="good"?.5:.7),ee=(G==="perfect"?.08:G==="good"?.18:.42)*(1-.35*X);return(P===null?(o()-.5)*i.wide*.9:P*j)+(o()-.5)*2*ee};function Ie(P,G,X,j,ee,we,he=1){var Z,ue;const Ae=je(j,0,ee*G);if(X==="smash"){let ye=Wf(P,Ae);if(we==="plain"){const Le=sn(P,Ae,"smash",ye.speed*.78);((Z=Le.crossing)==null?void 0:Z.space)>K.attackClearance*.5&&(ye=Le)}if(Math.abs(he-1)>.005){const Le=sn(P,Ae,"smash",ye.speed*he);!Le.blocked&&((ue=Le.crossing)==null?void 0:ue.space)>K.attackClearance*.5&&(ye=Le)}return ye.style="smash",ye}let B=sn(P,Ae,X);for(let ye=1;ye<=12&&B.crossing&&B.crossing.space<K.clearance;ye++)B=sn(P,Ae,X,K[X]*(1+(X==="drop"?-.025:.04)*ye));const ae=ye=>{var Le;return((Le=ye.crossing)==null?void 0:Le.space)>=K.clearance};if(X==="drive"&&!ae(B)){for(let ye=K.drive*.9;ye>9&&!ae(B);ye*=.88)B=sn(P,Ae,X,ye);ae(B)||(B=sn(P,Ae,"block"),B.style=X)}return B}function Ue(){var vn,Ot,Yt;const P=p,G=[];if(P.serve){const Bt=fe,Et=P.p,qn=-Et.x*(.7+o()*.6),pn=je(Be(qn,-i.wide+.4,i.wide-.4),0,(P.high?i.doubles?5:5.5:2.4)*Bt);let Lt;if(P.high)Lt=sn(Et,pn,"lift");else{let oi=8.6;Lt=sn(Et,pn,"drop",oi);for(let On=0;On<8&&((vn=Lt.crossing)==null?void 0:vn.space)<K.clearance;On++)Lt=sn(Et,pn,"drop",oi*=.96);(Lt.blocked||Lt.crossing.space<0)&&(Lt=sn(Et,pn,"net"))}const kn={i:0,sign:Bt,name:P.name,style:P.high?"lift":"net",perfect:!1,start:Et,flight:Lt,motion:P.motion,dt:Lt.duration};return h.push(kn),me(Lt,kn.style,P.k,{serve:!0}),[{kind:"hit",h:kn},...S.splice(0)]}const X=s(P.k),j=bt[P.k],ee=X?P.press:P.miss?null:P.sfx==="-bh"?"back":"fore";if(!ee||P.impossible)return y={k:P.k,by:P.impossible?"reach":X?"none":"miss",out:P.out},p=null,X&&!P.out&&G.push({kind:"note",text:P.impossible?"Out of reach":"No swing"}),G;const we=c[P.k].segs.at(-1);we.swung=!0;let he="plain";if(X){const Bt=P.released===null?null:P.released-d,Et=((Ot=e.timing)==null?void 0:Ot.call(e,P.k))||{perfect:.096,good:.2,held:"good"};he=Bt===null?Et.held:Bt>-Et.perfect?"perfect":Bt>-Et.good?"good":"plain"}else he=o()<a(P.k).perfect?"perfect":o()<a(P.k).good?"good":"plain";const Ae=P.zone!=="over"&&ee!==(P.sfx==="-bh"?"back":"fore");if(X&&((Yt=e.auto)!=null&&Yt.call(e,P.k))){const Bt=i.players.some(Et=>bt[Et]!==j&&Math.abs($(Et).from.z)<2.4);P.shot=P.zone==="over"?he==="plain"?null:"smash":P.zone==="front"&&Bt?"lob":null}let B=Tc(P.zone,P.shot),ae=!1;P.fake&&B==="smash"&&(B="drop",ae=!0),B==="smash"&&P.sfx==="-bh"&&!P.jump&&(he="plain");const Z=I(P.k),ue=Ec(Z),ye=D(P.k),Le=x(P.k),Ge=Z>=ca&&B==="smash";Ge&&(B="drop",he="plain");let Qe=cd[B]+(o()-.5)*(he==="plain"?.7:.3);B==="clear"||B==="lift"?Qe-=1.6*ue+.5*ye:(B==="drop"||B==="net"||B==="block")&&(Qe+=.6*ue);let ht=Ce(X?P.aim??0:o()<.5?-1:o()<.5?1:null,Ae?"plain":he,Le);if(!X){const Bt=i.players.filter(qn=>bt[qn]!==j),Et=At($(Bt[0]).from,-j).x;o()<a(P.k).away&&(ht=(Et>0?-1:1)*(i.wide-.55)*(.55+o()*.45))}ht*=1-.55*ue,Ae&&(B="lift",Qe=3.4,he="plain");const Ze=P.p;let $e=null,Ct=null;!X&&o()<.035*r*a(P.k).miss&&(o()<.5?($e=Xf(Ze,je(ht,0,Qe*j),B==="smash"?"drop":B),Ct="net"):(Qe=7.4,Ct="out")),$e=$e||Ie(Ze,j,B,ht,Qe,he,(1-.14*ye)*(1+.06*Le)*(1-.2*ue));const an={i:h.length,sign:j,name:P.name,style:B,perfect:he==="perfect",start:Ze,flight:$e,motion:P.motion,dt:$e.duration,grade:he,wrong:Ae,fake:ae,jump:P.jump,mine:X};return we.h={...we.h,style:B,perfect:an.perfect,flight:$e,grade:Ae?"Wrong side":ae?"Fake!":he==="perfect"?"Perfect":he==="good"?"Good":"OK"},an.unsteady=Ge,h.push(an),Ae||Ct?_(P.k,!1):he!=="plain"&&_(P.k,!0),A&&B==="smash"&&(A.spend(P.k,P.jump?$n.jump:$n.smash),P.jump&&A.add(P.k,.2)),me($e,B,P.k,{perfect:an.perfect,fake:ae,jump:P.jump,weak:Ae}),G.push({kind:"hit",h:an},...S.splice(0)),G}function Ye(){if(e.drill)return p=null,[];const P=l.at(-1),G=P.flight,X=P.sign,j=!G.blocked&&Math.abs(G.landing.x)<=i.wide&&Math.abs(G.landing.z)<=wt.half&&G.landing.z*X>0;m=j?X:-X,v=!0,p=null,j&&y&&_(y.k,!1);const ee=m<0,we=P.style==="smash"?Math.round(G.speed*3.6)+" km/h ":"";g=ee?"POINT!":"THEIR POINT",w=G.blocked?"Into the net":j?P.fake?"Fooled by the fake":we?we+"winner":(y==null?void 0:y.by)==="none"?"No swing":"Unreturned":y!=null&&y.out?"Left it: out":"Out",k.duration=d+2;for(const he of i.players)f.push(()=>{const{from:Ae,feet:B}=$(he),ae=bt[he]===m,Z=ae?"point-won":"point-lost",ue=xe(he,Z,{from:Ae,to:Ae,home:Ae,startFeet:B,before:.7,after:1.3});ne(he,{motion:ue,at:d+.72,begin:d,span:.34,cheer:ae,h:{style:null,motion:ue,name:Z}})});return[{kind:"land"},...S.splice(0)]}return Object.defineProperties(k,Object.getOwnPropertyDescriptors({server:t,get winner(){return m},get call(){return g},get why(){return w},get landing(){return M},get pending(){return p},get over(){return v},get waiting(){return!l.length&&!p&&s(t)},peak:7.4,step(P){var X;d=P,L(P),De<=P&&(De=1/0,He(_e,e.high??o()<(_e==="back"?.18:.6))),(X=f.shift())==null||X();const G=p;if(G&&!G.serve&&!G.braced&&G.shot==="smash"&&G.zone==="over"&&G.t-P<.45){G.braced=!0;for(const j of i.players)if(bt[j]!==bt[G.k]){const{from:ee}=$(j);f.push(()=>Q(j,je(ee.x,0,Math.max(-5.3,ee.z-.75))))}}},resolve(P){return u.splice(u.indexOf(P),1),d=P.t,P.kind==="contact"&&p?Ue():P.kind==="end"?Math.abs(P.t-M)>1e-6?[]:Ye():[]},preview(P,G,X){const j=p&&p.k===P&&!p.serve?p:null,ee=j!=null&&j.fake?"drop":G,we=j?Tc(j.zone,ee):ee==="smash"?"smash":ee==="drop"?"drop":"clear";return{style:we,x:X*(i.wide-.32),z:cd[we]*bt[P]}},press(P,G,X){if(v)return;if(!l.length&&P===t){He(G,Se(P)==="lob");return}const j=p;if(!j||j.serve||j.k!==P)return;j.press=G,j.released=null,j.aim=X;const ee=c[P].segs.at(-1);ee.swung=!0,j.zone==="over"&&(G==="back"?"-bh":"-fh")!==j.sfx&&j.t-d>.3&&te(j,j.shot,G)},release(P,G,X){const j=p;!j||j.serve||j.k!==P||j.press!==G||j.released!==null||(j.released=d,j.aim=X)},aim(P,G){p&&p.k===P&&(p.aim=G)},arm(P,G){var ee;const X=p;if(!X||X.serve||X.k!==P)return null;const j=X.t-d;return X.shot==="smash"&&G==="drop"&&X.zone==="over"&&j<va.early?j<=va.late?"late":(X.fake=!0,X.released!==null&&(X.released=d),"fake"):(X.shot=G,X.fake=!1,X.zone==="over"&&((ee=e.disguise)!=null&&ee.call(e,P))||j>.24&&(X.zone==="over"||ld(X.zone,G,X.sfx)!==X.name)&&te(X,G,X.press),null)},state(P){const G=N(P);let X,j,ee,we;if(G){const he=l.indexOf(G);X={...h[he],flight:G.flight,dt:p&&!p.serve&&!p.leave?p.t-G.t0:G.flight.duration,incoming:he?l[he-1].flight.sample(G.t0-l[he-1].t0).v:void 0},j=P-G.t0,{p:ee,v:we}=G.flight.sample(Be(j,0,G.flight.duration))}else{const he=c[t].segs.at(-1),Ae=At(he.motion.target,fe),B=he.motion,ae=B.clip.drop,Z=p?p.t-P:1/0;ee=Z>ae?At(pa(se(t,P).pose),fe):qf(At(pa(B.sample(-ae)),fe),Ae,1-Z/ae),we=je(0,-1,0),j=-1,X={style:"serve",start:Ae,dt:1,perfect:!1,motion:he.motion,sign:fe,name:"serve",flight:{duration:0,landing:Ae,sample:()=>({p:Ae.clone(),v:je(0,-1,0)})}}}return{t:P,shot:X,age:j,next:void 0,players:i.players.map(he=>se(he,P)),p:ee,v:we,over:v,sinceEnd:v?P-M:-1}},tempo(P){const G=p;if(G&&!G.serve&&s(G.k)&&G.t-P<.42&&G.t-P>-.05)return G.jump?.92:.82;const X=l.at(-1);return X&&X.style==="smash"&&!G&&!v&&M-P<.3?.5:1}}))}function Hy(i){const e=new Map,t=new Map,n=i.clone();return jf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function jf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)jf(i.children[n],e.children[n],t)}const rn=(i=0,e=0,t=0)=>new V(i,e,t),Kn=()=>new vt,Vy=rn(0,1,0),jn=rn(1,0,0),ud=rn(1,1,1),dd=(()=>{const i=rn(),e=rn(),t=rn(),n=new Je;return(s,r,o=Kn())=>(e.copy(s).normalize(),i.copy(r).addScaledVector(e,-r.dot(e)),i.lengthSq()<1e-6&&i.set(0,0,1).addScaledVector(e,-e.z),i.normalize(),o.setFromRotationMatrix(n.makeBasis(i,e,t.crossVectors(i,e))))})(),Oi=(i,e,t,n)=>dd(t,n).multiply(dd(i,e).invert());function fd(i,e,t,n,s){const r=e.clone().sub(i),o=zl.clamp(r.length(),Math.abs(t-n)+.01,t+n-.002);r.normalize();const a=(t*t-n*n+o*o)/(2*o),c=s.clone().addScaledVector(r,-s.dot(r)).normalize();return i.clone().addScaledVector(r,a).addScaledVector(c,Math.sqrt(Math.max(t*t-a*a,0)))}function Gy(i){i.updateMatrixWorld(!0);const e={},t={};i.traverse(M=>{if(!M.isBone)return;const y=M.name.replace(/[._]/g,""),k=rn(),A=Kn(),I=rn();M.matrixWorld.decompose(k,A,I),e[y]=M,M.userData.home=M.position.clone(),M.userData.q0=M.quaternion.clone(),t[y]={p:k,q:A}});const n=e.hips.parent.matrixWorld.clone(),s=(M,y)=>t[y].p.clone().sub(t[M].p).normalize(),r=(M,y)=>t[M].p.distanceTo(t[y].p),o={},a=M=>o[e[M].parent.name.replace(/[._]/g,"")]||n,c=new Je,l=new Je,h=rn(),u=M=>e[M].userData.home.clone().applyMatrix4(a(M)),f=(M,y,k)=>{const A=e[M],I=k||u(M);return(o[M]??(o[M]=new Je)).compose(I,y.clone().multiply(t[M].q),ud),l.copy(c.copy(a(M)).invert()).multiply(o[M]),l.decompose(A.position,A.quaternion,h),I},d={};for(const M of["R","L"]){const y=s("hand"+M,"fingers"+M),k=t["thumb"+M].p.clone().addScaledVector(rn(0,1,0).applyQuaternion(t["thumb"+M].q),.07).sub(t["hand"+M].p);k.addScaledVector(y,-k.dot(y)).normalize();const A=M==="R"?k.clone().cross(y):y.clone().cross(k);d[M]={along:y,palm:A.normalize(),roll:0}}const p=rn(0,1,0),v=rn(0,0,1),m={hips:t.hips.p.y,shoulder:t.upperarmL.p.clone(),head:t.head.p.y,ankle:t.footL.p.clone(),arm:r("upperarmL","forearmL")+r("forearmL","handL"),thigh:t.thighL.p.clone(),leg:r("thighL","shinL")+r("shinL","footL")};function g(M){const y=I=>rn(Math.cos(I),0,-Math.sin(I)),k=I=>rn(0,Math.cos(I),Math.sin(I));f("hips",Oi(p,jn,k(M.lean*.25),jn),M.hips),f("spine",Oi(p,jn,k(M.lean*.8),y(M.twist*.4))),f("chest",Oi(p,jn,k(M.lean),y(M.twist)));const A=Kn().setFromEuler(new Fn(M.nod*.4+M.lean*.4,M.twist+M.look*.35,0,"YXZ"));f("neck",A),f("head",Kn().setFromEuler(new Fn(M.nod,M.twist+M.look,0,"YXZ")));for(const I of["R","L"]){const D=I==="L"?1:-1,x=M.hands[I],b=d[I],S=u("clavicle"+I),_=o.chest.clone().multiply(c.compose(rn(),t.chest.q,ud).invert()),T=Kn().setFromRotationMatrix(_),E=zl.clamp((x.at.y-m.shoulder.y+(t.hips.p.y-M.hips.y))/.4,0,1);f("clavicle"+I,Kn().setFromAxisAngle(v,D*E*.3).multiply(T),S);const L=u("upperarm"+I),N=r("upperarm"+I,"forearm"+I),U=r("forearm"+I,"hand"+I),z=fd(L,x.at,N,U,x.pole),q=z.clone().sub(L),de=z.clone().add(x.at.clone().sub(z).setLength(U)),re=de.clone().sub(z),pe=de.clone().sub(L).normalize(),Te=x.pole.clone().addScaledVector(pe,-x.pole.dot(pe)).normalize().cross(pe);f("upperarm"+I,Oi(s("upperarm"+I,"forearm"+I),jn,q,Te),L);const W=Oi(s("forearm"+I,"hand"+I),jn,re,Te),se=re.clone().normalize(),ne=be=>be.addScaledVector(se,-be.dot(se)),$=ne(b.palm.clone().applyQuaternion(W)).normalize(),xe=ne(x.palm.clone());if(xe.length()>.25){xe.normalize();const be=Math.atan2(se.dot($.clone().cross(xe)),$.dot(xe));let ve=b.roll+Math.atan2(Math.sin(be-b.roll),Math.cos(be-b.roll));Math.abs(ve)>2.8&&(ve-=Math.sign(ve)*Math.PI*2),b.roll+=(ve-b.roll)*.35}const Pe=be=>Kn().setFromAxisAngle(se,b.roll*be).multiply(W);f("forearm"+I,Pe(.2),z),f("twist"+I,Pe(.7));const Q=Oi(b.along,b.palm,x.point,x.palm);f("hand"+I,Q);const fe=b.along.clone().cross(b.palm).normalize();f("fingers"+I,Q.clone().multiply(Kn().setFromAxisAngle(fe,x.curl))),f("thumb"+I,Q.clone().multiply(Kn().setFromAxisAngle(fe,x.curl*.4)))}for(const I of["R","L"]){const D=M.feet[I],x=u("thigh"+I),b=fd(x,D.at,r("thigh"+I,"shin"+I),r("shin"+I,"foot"+I),D.pole);f("thigh"+I,Oi(s("thigh"+I,"shin"+I),jn,b.clone().sub(x),jn),x),f("shin"+I,Oi(s("shin"+I,"foot"+I),jn,D.at.clone().sub(b),jn),b),f("foot"+I,Kn(),b.clone().add(D.at.clone().sub(b).setLength(r("shin"+I,"foot"+I))))}}return{sizes:m,pose:g,handAt:(M,y=rn())=>y.setFromMatrixPosition(o["hand"+M]),up:Vy}}const _a=(i,e,t)=>Math.max(e,Math.min(t,i)),Wy=i=>(i=_a(i,0,1),i*i*(3-2*i)),pd=(i,e,t)=>i+_a(Math.atan2(Math.sin(e-i),Math.cos(e-i)),-t,t);function md(i){const e=[];let t=0;for(let n=1;n<i.length;n++){const[s,r]=i[n-1],[o,a]=i[n],c=Math.hypot(o-s,a-r);e.push({ax:s,az:r,dx:(o-s)/c,dz:(a-r)/c,from:t,d:c}),t+=c}return{long:t,at(n){const s=e.find(o=>n<=o.from+o.d)||e[e.length-1],r=n-s.from;return{x:s.ax+s.dx*r,z:s.az+s.dz*r,yaw:Math.atan2(s.dx,s.dz)}}}}const gd=.3,vd=.095,Xo=(i,e,t,n)=>({x:i+Math.cos(t)*vd*n,z:e-Math.sin(t)*vd*n});function Xy(i,e,t){const n={x:i,z:e,yaw:t,feet:[1,-1].map(h=>({side:h,...Xo(i,e,t,h),y:0}))};let s=null,r=1,o=null,a=0,c=0,l=null;return n.go=(h,u)=>{o=h,a=0,l=u},n.put=(h,u,f,d)=>{Object.assign(n,{x:h,z:u,yaw:f}),o=null,s=null,c=0,l=f,n.feet.forEach((p,v)=>Object.assign(p,(d==null?void 0:d[v])??Xo(h,u,f,p.side),{y:0}))},n.walking=()=>!!o,n.settled=()=>!o&&!s,n.update=(h,u=1.05)=>{let f=null;if(o){const p=o.long-a,v=o.at(a),m=Math.abs(Math.atan2(Math.sin(v.yaw-n.yaw),Math.cos(v.yaw-n.yaw))),g=u*_a(1.25-m,.15,1)*_a(p/.35+.25,0,1);c+=(g-c)*(1-Math.exp(-5*h)),a=Math.min(o.long,a+c*h);const w=o.at(a);n.x=w.x,n.z=w.z,n.yaw=pd(n.yaw,w.yaw,4.2*h),f=o.at(Math.min(o.long,a+c*gd*1.5)),a>=o.long-1e-4&&(o=null,c=0,f=null)}else l!==null&&(n.yaw=pd(n.yaw,l,3.2*h));const d=p=>f?Xo(f.x,f.z,f.yaw,p.side):Xo(n.x,n.z,n.yaw,p.side);if(!s){const p=n.feet.map(m=>{const g=d(m);return Math.hypot(g.x-m.x,g.z-m.z)});let v=o?1-r:p[0]>p[1]?0:1;o&&p[v]<.05&&(v=p[0]>p[1]?0:1),p[v]>(o?.07:.11)&&(s={i:v,k:0,from:{x:n.feet[v].x,z:n.feet[v].z}})}if(s){const p=n.feet[s.i],v=d(p);s.k=Math.min(1,s.k+h/gd);const m=Wy(s.k);p.x=s.from.x+(v.x-s.from.x)*m,p.z=s.from.z+(v.z-s.from.z)*m,p.y=Math.sin(Math.PI*s.k)*.075,s.k>=1&&(p.y=0,r=s.i,s=null)}return n.speed=c,n},n}const qy=Math.PI,Ve=(i=0,e=0,t=0)=>new V(i,e,t),Gr=(i,e,t)=>Math.max(e,Math.min(t,i)),Ac=i=>(i=Gr(i,0,1),i*i*(3-2*i)),Bi=(i,e)=>i+Math.random()*(e-i),Gs=[["L",1],["R",-1]],Yy=(i,e)=>e?4:i>=10?3:i>=7?2:i>=4?1:0,jy=2.8,_d=new qe(16748410),xd=new qe(16777215),Rc={y:.792,z:.36,x:.11},Ky=.9,yd=.9,hn=(i,e,t,n,s=.25)=>({at:i,point:e.normalize(),palm:t.normalize(),pole:n.normalize(),curl:s});function $y(i){const e=new Nn,t=new Qn(.042,.036,.095,16),n=new _r(.025,.008,8,16).translate(-.048,0,0);for(const s of[t,n])e.add(new pt(s,i.toon(16052454)),new pt(i.hull(s,.006),i.inkMat));return e}function Jy(i,e,t,n,s){const r=new Nn;r.position.set(t.x,0,t.z),r.rotation.y=t.yaw,i.add(r);const o=s.mark();if(o.position.y=t.head+.4,r.add(o),t.seated){const x=new Nn;x.position.set(t.x,0,t.z),x.rotation.y=t.yaw,x.scale.y=Ky,s.chair(x),i.add(x)}const a=t.seated?null:$y(s);a&&r.add(a);const c={...t,group:r,here:!1,angryFor:0,face:t.yaw};let l=null,h=null;e.loadAsync(t.url).then(x=>{const b=Hy(x.scene);l=Gy(b);let S=null;b.traverse(T=>{T.isSkinnedMesh&&(S=T)});const _=S.material.map;h=new Ra({map:_,gradientMap:s.ramp,emissive:16777215,emissiveMap:_,emissiveIntensity:.18}),S.material=h,S.frustumCulled=!1,r.add(b),c.here=!0}).catch(x=>console.warn("Colleague did not load",t.model,x));function u(x,b){const S=l.sizes,_=t.seated?Ve(0,.575+b,-.05):Ve(0,S.hips-.006,0),T=L=>Ve(L*Math.abs(S.shoulder.x),_.y+(S.shoulder.y-S.hips),_.z+Math.sin(x)*.34);return{s:S,hips:_,shoulder:T,from:(L,N,U,z)=>T(L).add(Ve(L*N,U,z))}}function f(x,b,S){const{from:_}=S,T={};for(const[E,L]of Gs){const N=Ve(L*.8,-1,-.5),U=Ve(L,-.25,-.35);if(x==="type")T[E]=hn(Ve(L*Rc.x,Rc.y,Rc.z),Ve(-L*.15,-.2,1),Ve(0,-1,0),N,.35);else if(x==="lap")T[E]=hn(Ve(L*.12,S.hips.y+.105,.14),Ve(-L*.2,-.2,1),Ve(0,-1,0),N,.35);else if(x==="stretch")T[E]=hn(_(L,.1,.4,-.06),Ve(L*.1,1,-.5),Ve(0,.3,1),U,.1);else if(x==="cheer"){const z=Math.sin(b*10+n*1.7+(L>0?0:1.2));T[E]=hn(_(L,.17+z*.05,.37+z*.03,.07),Ve(L*.15+z*.25,1,0),Ve(0,0,1),U,.05)}else if(x==="clap"){const z=Math.abs(Math.sin(b*12+n));T[E]=hn(Ve(L*(.028+z*.08),S.shoulder(L).y-.08,.28),Ve(-L*.1,.65,.75),Ve(-L,0,0),Ve(L,-.8,-.2),.05)}else if(x==="fist"||x==="shake"){const z=Math.sin(b*(x==="fist"?13:22));L>0?T[E]=f(t.seated?"lap":"mug",b,S).L:x==="fist"?T[E]=hn(_(L,.1,.27+z*.08,.14),Ve(0,1,.1),Ve(1,0,0),Ve(-1,-.7,0),1.5):T[E]=hn(_(L,.22,.2+z*.07,.25+z*.05),Ve(z*.35,1,.25),Ve(.5,0,-1),Ve(-1,-1,0),1.5)}else if(x==="mug"||x==="sip"){const z=x==="sip"?S.s.head-S.s.hips+S.hips.y+.02:S.shoulder(L).y-.19;T[E]=hn(Ve(L*.075,z,x==="sip"?.19:.2),Ve(-L*.85,.15,.5),Ve(-L,0,-.25),Ve(L*.7,-1,-.2),.8)}else if(x==="down"){const z=Math.sin(b)*L;T[E]=hn(_(L,.05,-.43+Math.abs(z)*.02,.02+z*.13),Ve(0,-1,.12+z*.2),Ve(-L,0,0),Ve(L*.3,-.2,-1),.45)}else if(x==="crossed")T[E]=hn(Ve(-L*.075,S.shoulder(L).y-.19-(L>0?0:.035),.15+(L>0?.02:0)),Ve(-L,.1,.05),Ve(0,0,-1),Ve(L,-.55,.25),.4);else if(x==="hips")T[E]=hn(Ve(L*.165,S.hips.y+.07,.02),Ve(-L*.5,-.85,.2),Ve(-L,0,0),Ve(L,0,-.45),.35);else if(x==="mouth")T[E]=hn(Ve(L*.052,S.s.head-S.s.hips+S.hips.y-.05,.16),Ve(-L*.25,1,.05),Ve(-L*.3,0,-1),Ve(L*.55,-1,.1),.2);else if(x==="head")T[E]=hn(Ve(L*.11,S.s.head-S.s.hips+S.hips.y+.11,.03),Ve(-L,.45,0),Ve(-L*.5,-1,0),Ve(L,.15,.1),.25);else if(x==="toast"){const z=Math.sin(b*10);T[E]=L<0?hn(_(L,.12,.28+z*.07,.13),Ve(.3,.5,.8),Ve(1,0,0),U,.9):hn(_(L,.18,.36-z*.05,.06),Ve(L*.15,1,0),Ve(0,0,1),U,.05)}}return T}const d={burst:Bi(0,3),glance:Bi(1,4),glancing:0,aside:Bi(6,14),asideFor:0,cheer:0,seen:0},p=Math.atan2(-t.x,-t.z),v={lean:0,nod:0,look:0,hop:0,swivel:0,together:1,hands:null},m={state:"home",up:t.seated?0:1,waited:0,stride:0,react:0,mood:null},g=md([[t.x,t.z],...t.path]),w=md([...t.path].reverse().concat([[t.x,t.z]])),M=()=>[1,-1].map(x=>{const b=x*.13,S=.36;return{x:t.x+Math.cos(t.yaw)*b+Math.sin(t.yaw)*S,z:t.z-Math.sin(t.yaw)*b+Math.cos(t.yaw)*S}}),y=Xy(t.x,t.z,t.yaw),k=x=>Math.atan2(x.ball.x*.4-y.x,x.ball.z*.4-y.z);function A(x,b){m.waited=b.gather?m.waited+x:0,m.state==="home"&&b.gather&&m.waited>n*.55&&!c.angryFor?(m.state=t.seated?"rising":"out",t.seated?y.put(t.x,t.z,t.yaw,M()):(y.put(t.x,t.z,r.rotation.y),y.go(g,Math.atan2(-t.post[0],-t.post[1])))):m.state==="rising"?(m.up=Math.min(1,m.up+x/yd),m.up>=1&&(m.state="out",y.go(g,Math.atan2(-t.post[0],-t.post[1])))):m.state==="out"&&!y.walking()?m.state="there":m.state==="there"&&!b.gather&&!m.react?(m.state="back",y.go(w,t.yaw)):m.state==="back"&&!y.walking()&&Math.abs(Math.atan2(Math.sin(t.yaw-y.yaw),Math.cos(t.yaw-y.yaw)))<.05?m.state=t.seated?"sitting":"home":m.state==="sitting"&&(m.up=Math.max(0,m.up-x/yd),m.up<=0&&(m.state="home",v.hands=null))}function I(x,b,S){y.update(x),m.stride+=y.speed*x;const _=m.state==="there",T=m.up,E=Ac((T-.2)/.8);r.position.set(y.x,0,y.z),r.rotation.y=y.yaw,c.face=y.yaw;const L=l.sizes,N=y.walking(),U=Ve(0,.575+(L.hips-.012-.575)*E,-.05*(1-E)),z=Math.cos(y.yaw),q=Math.sin(y.yaw),de={};let re=U.y;for(const[ve,H]of Gs){const Ne=y.feet.find(O=>O.side===H),_e=Ne.x-y.x,De=Ne.z-y.z;let Se=z*_e-q*De,He=q*_e+z*De,Re=Ne.y;if(m.state==="rising"||m.state==="sitting"){const O=Ac(T/.35);Se=H*(.13+(.095-.13)*O),He=.36+(0-.36)*O,Re=Math.sin(Math.PI*O)*.04}else{const O=(Se-H*Math.abs(L.thigh.x))**2+(He-U.z)**2,C=Math.sqrt(Math.max((L.leg-.004)**2-O,.2));re=Math.min(re,L.ankle.y+Re+C-(L.thigh.y-L.hips))}de[ve]={at:Ve(Se,L.ankle.y+Re,He),pole:Ve(H*.12,1-E,.6+E)}}U.y=re;const pe=ve=>Ve(ve*Math.abs(L.shoulder.x),U.y+(L.shoulder.y-L.hips),U.z),Te={s:L,hips:U,shoulder:pe,from:(ve,H,Ne,_e)=>pe(ve).add(Ve(ve*H,Ne,_e))};S.points!==d.seen&&(S.points>d.seen&&_&&(m.react=2.1+n*.12,m.mood=S.winner==="you"?n===1?"clap":"cheer":n===1?"cheer":"head"),d.seen=S.points),m.react=Math.max(0,m.react-x);const W=S.live&&S.rally>=10;let se=a?"mug":"down";_&&(se=a?W?"sip":"mug":W&&n===0?"mouth":n===0?"crossed":"hips"),S.over&&_?se=a?"toast":"cheer":m.react>0&&(se=a&&m.mood==="cheer"?"toast":m.mood),c.angryFor>0&&(se="shake");const ne=se==="cheer"||se==="toast",$=f(se==="sip"&&!W?"mug":se,se==="down"?m.stride*5.4:b,Te);v.hands??(v.hands=$);const xe=1-Math.exp(-(N?14:9)*x),Pe={};for(const[ve,H]of Gs){const Ne=v.hands[ve],_e=$[ve];Ne.at.lerp(_e.at,xe);for(const De of["point","palm","pole"])Ne[De].lerp(_e[De],xe).normalize();Ne.curl+=(_e.curl-Ne.curl)*xe,Pe[ve]={...Ne,at:Ne.at.clone()}}const Q=.04+Math.sin(Math.PI*T)*(T<1?.34:0)+(_&&W?.14:0)+(N?.05:0);v.lean+=(Q-v.lean)*(1-Math.exp(-8*x));const fe=_?Gr(Math.atan2(Math.sin(k(S)-y.yaw),Math.cos(k(S)-y.yaw)),-1,1):0;v.look+=(fe-v.look)*(1-Math.exp(-8*x)),v.nod+=((_?.07:.02)-v.nod)*(1-Math.exp(-6*x));const be=ne&&_?Math.max(0,Math.sin(b*10+n*2))*.05:0;v.hop+=(be-v.hop)*(1-Math.exp(-18*x)),r.position.y=v.hop;for(const[ve]of Gs)de[ve].at.y-=Math.min(v.hop,.012);l.pose({hips:U,lean:v.lean+Math.sin(b*1.9+n*2)*.008,twist:v.look*.18,nod:v.nod,look:v.look*.82,hands:Pe,feet:de}),a&&(v.together+=((se==="toast"?0:1)-v.together)*(1-Math.exp(-9*x)),D())}function D(){const x=l.handAt("R"),b=l.handAt("L"),S=x.clone().add(b).multiplyScalar(.5).add(Ve(0,.02,.055)),_=x.clone().add(Ve(.035,.065,.045));a.position.copy(_.lerp(S,Ac(v.together)))}return c.update=(x,b,S)=>{const _=c.angryFor;c.angryFor=Math.max(0,_-x);const T=_>0?Gr((jy-c.angryFor)/.18,0,1)*Gr(c.angryFor/.45,0,1):0,E=Yy(S.top,S.over);if(l&&A(x,S),m.state!=="home"){I(x,b,S),o.visible=T>.15,h.color.copy(xd).lerp(_d,T*.7);return}t.seated||r.position.set(t.x,r.position.y,t.z),S.points!==d.seen&&(S.points>d.seen&&E>=2&&(d.cheer=[0,0,1.3,1.9,99][E]+n*.08),d.seen=S.points,E<4&&(d.cheer=Math.min(d.cheer,2.2))),d.cheer=Math.max(0,d.cheer-x),d.burst-=x,d.burst<-Bi(.6,2.2)&&(d.burst=Bi(1.6,4.5)),d.glance-=x,d.glance<=0&&(d.glancing=Bi(1.2,2.8),d.glance=d.glancing+Bi(2.5,6)),d.glancing=Math.max(0,d.glancing-x),d.aside-=x,d.aside<=0&&(d.asideFor=2.4,d.aside=Bi(9,18)),d.asideFor=Math.max(0,d.asideFor-x);const L=E>=2||E===1&&d.glancing>0,N=t.seated&&!L&&d.burst>0&&d.asideFor<=0,U={lean:0,nod:.05,look:0,hop:0,swivel:[0,.2,.7,1,1][E],pose:t.seated?"type":"mug"};if(E===1&&d.glancing<=0&&(U.swivel=0),t.seated?(U.lean=.17,N?U.nod=.2+Math.sin(b*2.3+n)*.04:(U.nod=.08,U.look=Math.sin(b*.8+n*2)*.22),!L&&d.asideFor>0&&(U.pose="stretch",U.lean=-.14,U.nod=-.25)):L||(d.asideFor>.3?(U.pose="sip",U.nod=-.1):U.look=Math.sin(b*.6)*.3),L){const W=t.yaw+Math.atan2(Math.sin(p-t.yaw),Math.cos(p-t.yaw))*U.swivel,se=Math.atan2(S.ball.x-t.x,S.ball.z-t.z);U.look=Gr(Math.atan2(Math.sin(se-W),Math.cos(se-W)),-1.1,1.1),U.nod=.06,E===1&&(U.lean=t.seated?.1:0),E>=2&&(U.lean=E===2?.2:.28,t.seated&&(U.pose="lap")),E===3&&(U.hop=Math.max(0,Math.sin(b*5+n*2))*.018)}d.cheer>0&&E>=2&&E<4&&(t.seated?E===2?U.pose="clap":(U.pose="fist",U.hop=Math.max(0,Math.sin(b*11))*.05):(U.pose="toast",U.hop=Math.max(0,Math.sin(b*11))*.04*(E-1)),U.lean=.04),E===4&&(U.pose=t.seated?"cheer":"toast",U.lean=-.04,U.nod=-.18,U.hop=Math.max(0,Math.sin(b*8+n*2.2))*(t.seated?.06:.11)),T&&(U.swivel=T,U.pose="shake",U.lean=.18,U.look=0,U.hop=Math.abs(Math.sin(b*11))*.05);const z=W=>1-Math.exp(-W*x);for(const W of["lean","nod","look"])v[W]+=(U[W]-v[W])*z(8);if(v.hop+=(U.hop-v.hop)*z(18),v.swivel+=(U.swivel-v.swivel)*z(T?9:3),v.together+=((U.pose==="toast"||U.pose==="shake"?0:1)-v.together)*z(9),c.face=t.yaw+Math.atan2(Math.sin(p-t.yaw),Math.cos(p-t.yaw))*v.swivel,r.rotation.y=c.face,t.seated||(r.position.y=v.hop),o.visible=T>.15,!l)return;const q=u(v.lean,t.seated?v.hop:0),de=f(U.pose,b,q);v.hands??(v.hands=de);const re=z(E===4||T?12:8),pe={};for(const[W,se]of Gs){const ne=v.hands[W],$=de[W];ne.at.lerp($.at,re);for(const Pe of["point","palm","pole"])ne[Pe].lerp($[Pe],re).normalize();ne.curl+=($.curl-ne.curl)*re;const xe=pe[W]={...ne,at:ne.at.clone()};if(N&&U.pose==="type"){const Pe=Math.max(0,Math.sin(b*13+(se>0?0:qy)+n));xe.at.y+=Pe*.014,xe.curl+=Math.sin(b*17+se+n)*.14}}const Te={};for(const[W,se]of Gs){const ne=q.s.ankle;Te[W]=t.seated?{at:Ve(se*.13,ne.y,.36),pole:Ve(se*.15,1,.6)}:{at:Ve(se*Math.abs(ne.x),ne.y,ne.z),pole:Ve(0,0,1)}}l.pose({hips:q.hips,lean:v.lean+Math.sin(b*1.9+n*2)*.008,twist:v.look*.18,nod:v.nod,look:v.look*.82,hands:pe,feet:Te}),a&&D(),h.color.copy(xd).lerp(_d,T*.7)},c.where=()=>Ve(r.position.x,m.state==="home"?t.head:1.45,r.position.z),c.arrived=()=>m.state==="there",c.trip=()=>m.state,c.feet=()=>y.feet,c}const Zy=`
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
}`;function ah(i){return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vMood;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vMood=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=Zy+`
`+e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb*=mood(vMood);`)},i.customProgramCacheKey=()=>"mood",i}const Qy=1251906,Mn=Math.PI,eM=(i,e,t)=>new V(i,e,t),ch=new lo(new Uint8Array([165,215,255]),3,1,pr);ch.needsUpdate=!0;const tM=(i,e=.14)=>new Ra({color:i,gradientMap:ch,emissive:i,emissiveIntensity:e}),nM=new Pt({color:Qy,side:Zt}),iM=(i,e,t,n=.03)=>new vs(i,e,t);function sM(i,e,t,n=.02){const s=Math.min(n,t/2.5,i/2,e/2),r=t/2,o=s*.3,a=[[0,-r],[e-s,-r],[e-o,-r+o],[e,-r+s],[i,r-s],[i-o,r-o],[i-s,r],[0,r]];return new Aa(a.map(([c,l])=>new Fe(c,l)),8)}function Md(){const i=new Map,e=[],t=(n,s,r,o,a,{ry:c=0,rx:l=0,rz:h=0,ink:u=.011}={})=>{const f=n.index?n.toNonIndexed():n;if(l&&f.rotateX(l),h&&f.rotateZ(h),c&&f.rotateY(c),f.translate(r,o,a),i.has(s)||i.set(s,[]),i.get(s).push(f),u&&n.type==="BoxGeometry"){const{width:d,height:p,depth:v}=n.parameters,m=new vs(d+u*2,p+u*2,v+u*2).toNonIndexed();m.rotateX(l).rotateZ(h).rotateY(c).translate(r,o,a),e.push(m)}};return{box:(n,s,r,o,a,c,l,h={})=>t(iM(n,s,r,h.r),o,a,c,l,h),drum:(n,s,r,o,a,c,l,h)=>t(sM(n,s,r),o,a,c,l,h),ball:(n,s,r,o,a,c)=>t(new lr(n,10,7),s,r,o,a,c),pill:(n,s,r,o,a,c,l)=>t(new $l(n,s,3,10),r,o,a,c,l),ring:(n,s,r,o,a,c,l)=>t(new _r(n,s,5,12),r,o,a,c,l),leaf(n,s,r,o,a,c,l){const h=new lr(n,7,5);h.scale(.42,1,.16),h.computeVertexNormals(),t(h,s,r,o,a,{rz:c,ry:l,ink:.009})},into(n){const s=[];for(const[o,a]of i){const c=sa(a),l=new qe(o),h=c.attributes.position.count,u=new Float32Array(3*h);for(let f=0;f<h;f++)l.toArray(u,3*f);c.setAttribute("color",new Ut(u,3)),s.push(c)}const r=tM(16777215,.025);r.vertexColors=!0,ah(r),n.add(new pt(sa(s),r)),n.add(new pt(sa(e),nM))}}}function lh(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new _s(n);return s.colorSpace=kt,s.anisotropy=8,s}const hh=i=>()=>(i=i*16807%2147483647)/2147483647;function rM(){const i=lh(512,512,(e,t,n)=>{const s=hh(11),r=["#d7ad82","#d1a477","#deb88d"];for(let o=0;o<8;o++)for(let a=-s()*300;a<n;){const c=220+s()*260;e.fillStyle=r[Math.floor(s()*r.length)],e.fillRect(o*64,a,64,c),e.fillStyle="rgba(19,26,66,.38)",e.fillRect(o*64,a,64,3),e.fillRect(o*64,a,2.5,c),e.fillStyle="rgba(255,240,215,.14)",e.fillRect(o*64+3,a+3,7,c-6),a+=c}});return i.wrapS=i.wrapT=ds,i.repeat.set(9,9),i}function oM(){return lh(2048,320,(i,e,t)=>{const n=i.createLinearGradient(0,0,0,t);for(const[o,a]of[[0,"#4a4f8c"],[.38,"#a86f9e"],[.66,"#f4906a"],[1,"#ffd28a"]])n.addColorStop(o,a);i.fillStyle=n,i.fillRect(0,0,e,t);const s=i.createRadialGradient(e*.57,t*.62,6,e*.57,t*.62,210);for(const[o,a]of[[0,"#fff6cf"],[.13,"#ffe08a"],[.16,"#ffbb6ecc"],[1,"#ff9a5a00"]])s.addColorStop(o,a);i.fillStyle=s,i.fillRect(0,0,e,t);const r=hh(5);i.fillStyle="#ffb99a";for(let o=0;o<9;o++){const a=r()*e,c=30+r()*70;for(const[l,h]of[[0,24],[28,32],[62,22]])i.beginPath(),i.arc(a+l,c,h,Mn,0),i.fill()}i.strokeStyle="#26234a",i.lineWidth=3;for(const[o,a]of[[["#76598a","#8a6590"],190],[["#3b3763","#453a68","#353c66"],115]])for(let c=-20;c<e;){const l=60+r()*90,h=50+r()*a;i.fillStyle=o[Math.floor(r()*o.length)],i.beginPath(),i.roundRect(c,t-h,l,h+10,8),i.fill(),i.stroke();for(let u=t-h+14;u<t-14;u+=22)for(let f=c+10;f<c+l-14;f+=18)i.fillStyle=r()<.3?"#ffd77a":"rgba(255,205,170,.16)",i.fillRect(f,u,8,11);c+=l+8+r()*30}})}const ot={top:14862754,steel:8226713,dark:4015448,screen:10474464,coral:14250074,teal:5216916,leaf:6134626,leaf2:7910251,pot:13994596,cream:15853782,wall:14471096,sky:8365782,mustard:14263873,plum:9202336},uh=(i,e,t)=>{const n=Math.sin(t),s=Math.cos(t);return(r,o,a=0)=>[i+n*r+s*a,o,e+s*r-n*a]};function Cc(i,e,t,n){const s=uh(e,t,n),r={ry:n};i.box(1.16,.065,.62,ot.top,...s(.62,.665),r);for(const o of[-.5,.5])i.box(.07,.65,.07,ot.steel,...s(.4,.325,o),r),i.box(.07,.65,.07,ot.steel,...s(.82,.325,o),r);i.box(.54,.34,.045,ot.dark,...s(.8,.985),r),i.box(.47,.27,.02,ot.screen,...s(.772,.99),{ry:n,ink:0}),i.drum(.025,.03,.12,ot.steel,...s(.82,.765)),i.drum(.1,.11,.025,ot.steel,...s(.82,.71)),i.box(.36,.028,.14,ot.cream,...s(.47,.71),r),i.drum(.048,.042,.11,ot.coral,...s(.52,.755,.37)),i.ring(.028,.01,ot.coral,...s(.52,.755,.43),{ry:n,ink:.006}),i.box(.2,.05,.27,ot.teal,...s(.62,.723,-.4),{ry:n+.3}),i.box(.18,.04,.25,ot.mustard,...s(.62,.767,-.4),{ry:n-.1})}function Lc(i,e,t,n){const s=uh(e,t,n),r={ry:n};i.box(.48,.09,.46,ot.dark,...s(0,.47),{ry:n,r:.045}),i.box(.44,.5,.09,ot.dark,...s(-.25,.82),{ry:n,r:.045}),i.box(.08,.26,.04,ot.steel,...s(-.25,.55),r),i.drum(.035,.035,.34,ot.steel,...s(0,.26));for(let o=0;o<5;o++){const a=n+o/5*Mn*2;i.box(.05,.045,.28,ot.dark,e+Math.sin(a)*.13,.085,t+Math.cos(a)*.13,{ry:a}),i.ball(.035,ot.dark,e+Math.sin(a)*.27,.04,t+Math.cos(a)*.27)}}function aM(i,e,t,n){const s=uh(e,t,n),r={ry:n};for(const o of[-.4,.4])i.box(.07,1.04,.07,ot.steel,...s(0,.52,o),r),i.box(.09,.05,.46,ot.dark,...s(0,.03,o),r);i.box(.98,.06,.46,ot.top,...s(0,1.07),r),i.box(.38,.025,.26,ot.steel,...s(-.02,1.115),r),i.box(.38,.25,.025,ot.dark,...s(.13,1.25),{ry:n,rx:0}),i.box(.33,.2,.012,ot.screen,...s(.115,1.255),{ry:n,ink:0})}function qo(i,e,t,n=1){i.drum(.25*n,.17*n,.42*n,ot.pot,e,.21*n,t),i.drum(.275*n,.27*n,.07*n,ot.pot,e,.43*n,t);const s=hh(Math.round(Math.abs(e*97+t*31))+3);for(let r=0;r<11;r++){const o=r/11*Mn*2+s(),a=.2+s()*.75,c=(.27+s()*.13)*n,l=Math.sin(a)*c;i.leaf(c,r%2?ot.leaf:ot.leaf2,e+Math.cos(o)*l,(.45+s()*.12)*n+Math.cos(a)*c,t+Math.sin(o)*l,-a,-o)}}function cM(i){const s=a=>lh(960,1984,(c,l,h)=>{c.translate(l/2,h/2),c.scale(128,128);const u=(p,v,m,g)=>{c.fillStyle=g,c.beginPath(),c.roundRect(-p/2,-v/2,p,v,m),c.fill()};u(7.5,15.5,.18,"#162548"),u(7.4,15.4,.15,"#334775"),u(6.66,14.74,.06,"#122951"),u(6.56,14.64,.04,"#167f8c"),u(5.18,13.4,0,"#1c9a98"),c.fillStyle="#199292";for(const p of[-1,1])c.fillRect(-a,p*wt.service,2*a,-p*wt.service);c.strokeStyle="#fffbda",c.lineWidth=wt.line;const f=a-wt.line/2,d=wt.half-wt.line/2;c.strokeRect(-f,-d,f*2,d*2);for(const p of[-1,1]){if(c.beginPath(),c.moveTo(-f,p*wt.service),c.lineTo(f,p*wt.service),c.moveTo(0,p*wt.service),c.lineTo(0,p*d),c.stroke(),a>wt.wide){const v=wt.wide-wt.line/2;c.strokeRect(-v,-d,v*2,d*2)}c.save(),c.translate(p*3.51,0),c.rotate(p*Mn/2),c.fillStyle="#a1bedc",c.font="600 .18px Fredoka",c.textAlign="center",c.scale(.01,.01),c.font="600 18px Fredoka",c.fillText("4 T H   F L O O R      •      W E L L N E S S",0,6);for(const v of[-1,1])c.fillRect(v*245-53,-4,106,7);c.restore()}}),r=new pt(new Tn(7.5,15.5),ah(new Pt({map:s(wt.wide),transparent:!0,alphaTest:.5})));r.rotation.x=-Mn/2,r.material.transparent=!1,i.add(r);const o={};return a=>{o.false=o.false||r.material.map,r.material.map=o[!!a]=o[!!a]||s(a?3.05:wt.wide)}}function lM(i,e){for(const r of[-1,1]){const o=r*wt.post;e.drum(.042,.05,wt.top,2371935,o,wt.top/2,0),e.drum(.049,.049,.12,16760118,o,1.489,0),e.box(.25,.11,.44,2438247,o,.056,0),e.box(.23,.025,.42,16760118,o,.118,0)}const t=new Tn(wt.post*2,.76,36,1),n=t.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,n.getY(r)+kf(n.getX(r))-.38);const s=new pt(t,new Ti({transparent:!0,depthWrite:!1,side:Jt,uniforms:{racket:{value:eM(0,0,0)}},vertexShader:`varying vec2 coord;
    void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coord;uniform vec3 racket;
    void main(){
      vec2 s=coord*vec2(144.,18.);
      vec2 grid=abs(fract(s-.5)-.5)/max(fwidth(s),vec2(.01));
      float a=1.-smoothstep(.0,.8,min(grid.x,grid.y));
      float tape=step(.945,coord.y);
      float open=smoothstep(.15,.55,length(gl_FragCoord.xy-racket.xy)/racket.z);
      gl_FragColor=vec4(mix(vec3(.045,.1,.24),vec3(1.,.98,.86),tape),
         mix(.06+.31*a,.97,tape)*mix(.13,1.,open));
    }`}));return s.renderOrder=3,i.add(s),(r,o,a)=>{const c=a.clone().project(r);s.material.uniforms.racket.value.set((c.x+1)*o.width/2,(c.y+1)*o.height/2,o.height*.5*r.projectionMatrix.elements[5]/r.position.distanceTo(a))}}function hM(i){i.background=new qe(2435666),i.fog=new Wl(2895704,19,44);const e=new pt(new Tn(44,40),ah(new Pt({map:rM()})));e.rotation.x=-Mn/2,e.position.y=-.018,i.add(e);const t=cM(i),n=Md(),s=lM(i,n),r=new pt(new Tn(26,7.5),new Pt({map:oM(),fog:!1}));r.position.set(0,4.35,-11.5),i.add(r);for(let c=-6;c<=6;c++)n.box(.073,8,.12,4215148,c*2.15,4,-11.39);for(const c of[.64,3.8,7.6])n.box(26,.13,.14,4215148,0,c,-11.34);n.box(26,.67,.3,ot.wall,0,.33,-11.27);for(const c of[-1,1]){n.box(.23,9,24,9940411,c*11,4.5,0),n.box(.25,.5,24,5663105,c*10.98,.25,0);for(const l of[-9,-3,3,9])n.box(.47,9,.61,6848922,10.75*c,4.5,l);for(const l of[-6.6,-4.7,-2.8,-.9,1,2.9,4.8,6.7])n.box(.05,.46,1.72,3492990,c*4.3,.27,l),n.box(.06,.046,1.47,9090262,c*4.3,.396,l,{ink:0});for(const l of[1,3,5,7])n.box(1.91,.54,.11,3360629,l*c,.31,-8.32),n.box(1.62,.057,.12,9746130,l*c,.425,-8.32,{ink:0});qo(n,c*4.55,-7.95,1.35),qo(n,c*7.9,-1.7,1.36),qo(n,c*6.8,3.1),Cc(n,5.08*c,-4.15,c*Mn/2+.24),Cc(n,6.4*c,-7.6,c*Mn/2-.16),Lc(n,6.4*c,-7.6,c*Mn/2-.16),aM(n,8.35*c,-5.7,-c*.44),Lc(n,7.08*c,.47,Mn),Cc(n,7.08*c,.47,Mn);for(let l=0;l<6;l++){const h=-2-l*.72;n.box(.65,1.96,.68,l%3?ot.sky:ot.teal,9.98*c,.98,h);for(const u of[1.73,1.82])n.box(.03,.034,.35,ot.dark,9.644*c,u,h,{ink:0});n.box(.04,.18,.054,ot.cream,9.64*c,.94,h+.21)}n.box(2.5,.4,.86,ot.coral,c*3.67,.32,-10.07),n.box(2.5,.62,.22,ot.coral,c*3.67,.78,-10.41);for(const l of[-1,1])n.box(.21,.6,.87,ot.coral,c*3.67+l*1.22,.42,-10.07);qo(n,c*1.97,-10.25);for(let l=0;l<3;l++)n.drum(.16,.16,1.14,[ot.mustard,ot.plum,ot.teal][l],c*(5.2+.33*l),.16,1.8,{rx:Mn/2});n.ball(.48,ot.sky,5.83*c,.47,2.99)}n.into(i);const o=[],a=[new URL(""+new URL("worker-a-fsnvh2AF.glb",import.meta.url).href,import.meta.url),new URL(""+new URL("worker-b-BBtwXgTw.glb",import.meta.url).href,import.meta.url)];for(let c=0;c<2;c++){const l=c*2-1,h=[[4.89*l,-3.38],[4.74*l,-1.93]],u={x:5.08*l,z:-4.15,yaw:l*Mn/2+.24,head:1.12,seated:!0,path:h,post:h.at(-1),url:a[c].href};o.push(Jy(i,new oh,u,c,{ramp:ch,mark:()=>new Nn,chair:f=>{const d=Md();Lc(d,0,0,0),d.into(f)}}))}return{clear:s,lines:t,update(c,l,h,u){for(const f of o)f.update(c,performance.now()/1e3,{ball:h,top:u?l:0,rally:l,points:0,live:u,gather:u&&l>=K.gather})}}}function bd(i,e){let t=0,n=0;const s=Math.max(...e.hits.map(r=>r.flight.peak));return(r,o,a=0,c=0,l)=>{const h=l?Math.max(-2.6,Math.min(2.6,l.x)):0;if(t+=(-o.root.x*K.follow+h*.1-t)*(1-Math.exp(-r*K.damping)),i.aspect<.8){const k=(e.wide||2.59)+.16,A=Math.max(.5,k/Math.hypot(6.2,13.8-4)/i.aspect)*(e.buttons?1.12:1),I=Math.atan2(6.2,13.8-6.7)-Math.atan((e.buttons?.3:.62)*A);n+=(o.root.x*.35+h*.13-n)*(1-Math.exp(-r*K.damping)),i.fov=2*Math.atan(A)/Dt*(1-c),i.position.set(n,6.2+a,13.8),i.rotation.set(-I,0,0),i.updateProjectionMatrix(),i.updateMatrixWorld();return}const u=K.cameraY,f=K.cameraZ+Math.max(0,1-i.aspect)*3,d=i.aspect>1&&globalThis.innerHeight<500,p=d?Math.min(s,3.6):s,v=Math.atan2(Math.max(0,p+.35-u),f-4)/Dt,m=Math.atan2(u,f-7.1)/Dt,g=Math.atan2(3.21,(f-6.7)*i.aspect)/Dt,w=Math.min(K.pitch,(m-v)*.5);i.fov=Math.max(d?0:K.fov,2*Math.max(m-w+1.4,w+v+1.4,g))*(1-c),i.position.set(t,u+a,f),i.rotation.set(-w*Dt,0,0),i.updateProjectionMatrix(),i.updateMatrixWorld()}}const Sd=(i,e)=>`<kbd class="mouse" title="${e}"><svg viewBox="0 0 24 34" aria-label="${e}">
  <path class="lit" d="${i==="l"?"M12 2C6 2 2 6 2 12v2h10z":"M12 2c6 0 10 4 10 10v2H12z"}"/>
  <rect x="2" y="2" width="20" height="30" rx="10"/><path d="M2 14h20M12 2v12"/></svg></kbd>`,uM=`
<div class="hud-shots">
  <div class="pad" data-k="lob"><span>Lob</span><kbd>W</kbd></div>
  <div class="pad" data-k="drop"><span>Drop</span><kbd>A</kbd></div>
  <div class="pad" data-k="smash"><span>Smash</span><kbd>S</kbd></div>
</div>
<div class="hud-sides">
  <div class="pad" data-k="back"><span>Back</span>${Sd("l","Left click or J")}</div>
  <div class="pad" data-k="fore"><span>Fore</span>${Sd("r","Right click or L")}</div>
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
<div class="hud-dot" hidden></div>`;function dM(i,e){const t=document.createElement("div");t.id="hud",t.hidden=!0,t.innerHTML=uM,document.body.append(t);const n=D=>t.querySelector(D),s=Object.fromEntries([...t.querySelectorAll(".pad")].map(D=>[D.dataset.k,D])),r=n(".hud-ring"),o=n(".hud-tag"),a=n(".hud-grade"),c=n(".hud-hint"),l=t.querySelectorAll(".hud-aim i"),h=D=>{const x=je().copy(D).project(i);return{x:e.clientWidth*(x.x+1)/2,y:e.clientHeight*(1-x.y)/2}},u=(D,x)=>{D.style.left=x.x+"px",D.style.top=x.y+"px"};let f={text:"",until:0,bad:!1,perfect:!1,side:"fore"};const d=n(".hud-guide"),p=n(".hud-fake"),v=n(".hud-dot"),m=n(".hud-high"),g=n(".hud-goal"),w=n(".hud-target"),M=n(".hud-stick"),y=M.querySelector("i"),k={swipe:'<b data-k="lob">↑ High</b><b data-k="smash">↓ Smash</b><b data-k="drop">• Soft</b><b>↔ Aim</b>',tap:"<b>Tap as the ring closes</b>"};let A=null;const I=D=>{D.hidden=!1,D.style.animation="none",D.offsetWidth,D.style.animation=""};return{set on(D){t.hidden=!D},finger(D){u(v,D),I(v)},grade(D,x,{bad:b=!1,perfect:S=!1}={}){f={text:D,side:x||f.side,bad:b,perfect:S,until:performance.now()+850}},update(D,x){var Te;if(t.hidden)return;const b=x.scheme!=="buttons";t.classList.toggle("gest",b),A!==x.scheme&&(A=x.scheme,d.innerHTML=k[x.scheme]||"");const S=x.stick?x.stick.shot:x.armed;for(const W of d.children)W.classList.toggle("on",!!S&&W.dataset.k===S);if(M.hidden=!x.stick,x.stick){const{from:W,to:se,shot:ne}=x.stick,$={x:Be(W.x,70,innerWidth-70),y:Be(W.y,96,innerHeight-96)};u(M,$),y.style.translate=Be(se.x-W.x,-90,90)+"px "+Be(se.y-W.y,-64,64)+"px";for(const xe of M.querySelectorAll("b"))xe.classList.toggle("on",xe.dataset.k===ne)}const _=D.p&&h(D.p);if(m.hidden=!_||_.y>0,m.hidden||(m.style.left=Be(_.x,20,e.clientWidth-20)+"px"),g.hidden=!x.goal,x.goal){const{x:W,z:se}=x.goal,ne=h(je(W,.02,se)),$=h(je(W+.75,.02,se));u(g,ne),g.style.setProperty("--w",Math.max(52,Math.abs($.x-ne.x)*2).toFixed(0)+"px")}for(const W in s)s[W].classList.toggle("teach",!!((Te=x.teach)!=null&&Te.includes(W)));if(w.hidden=!x.target,x.target){const{x:W,z:se,name:ne,style:$}=x.target,xe=h(je(W,.02,se)),Pe=h(je(W+.5,.02,se));u(w,xe),w.style.setProperty("--w",Math.max(34,Math.abs(Pe.x-xe.x)*2).toFixed(0)+"px"),w.dataset.k=$,w.firstChild.textContent=ne}const T=x.pending,E=T&&T.k===0&&!T.serve,L=E?T.t-x.now:0,N=E?T.sfx==="-bh"?"back":"fore":null,U=E&&T.zone==="over";for(const[W,se]of Object.entries(s))se.classList.toggle("armed",W===x.armed),se.classList.toggle("held",W===x.held),se.classList.toggle("ready",W==="smash"&&U&&x.armed!=="smash");const z=x.stick?x.stick.shot==="smash":x.armed==="smash",q=U&&z&&!x.faked&&L<va.early&&L>va.late;s.drop.classList.toggle("fake",q),s.drop.querySelector("span").textContent=q?"Fake!":"Drop",p.hidden=!(q&&x.scheme==="swipe");const de=Math.abs(x.aim)<.2?0:Math.sign(x.aim);for(const W of l)W.classList.toggle("on",+W.dataset.a===de);n(".hud-aim em").textContent=de<0?"Left":de>0?"Right":"Middle";const re=E&&L<.8&&L>0&&!T.impossible;if(r.hidden=!re,re&&(u(r,h(D.p)),r.style.setProperty("--size",(34+76*Be(L/.8)).toFixed(1)+"px"),r.classList.toggle("now",L<.09),r.classList.toggle("fake",q)),o.hidden=!E||L<=0||b&&T.zone!=="over"&&!T.impossible,!o.hidden){const W=h(je(T.p.x,.02,T.p.z));W.y=Math.min(W.y,e.clientHeight-78),x.you&&Math.abs(W.x-x.you.x)<80&&Math.abs(W.y-x.you.y)<30&&(W.y=x.you.y-74),u(o,W),o.textContent=T.impossible?"Too far":T.zone==="over"?"Overhead":N==="back"?"Back":"Fore"}for(const W of["back","fore"])s[W].classList.toggle("call",E&&T.zone!=="over"&&N===W&&!T.press&&L>0);const pe=f.until-performance.now();if(a.hidden=pe<=0,pe>0){const W=(b?d:s[f.side]).getBoundingClientRect();u(a,{x:W.left+W.width/2,y:W.top-(b?12:18)}),a.textContent=f.text,a.classList.toggle("perfect",f.perfect),a.classList.toggle("bad",f.bad),a.style.opacity=Be(pe/200)}c.hidden=!x.waiting,x.waiting&&(c.textContent=x.scheme==="swipe"?"Your serve: tap, or drag up for high":x.scheme==="tap"?"Your serve: tap anywhere":x.armed==="lob"?"High serve: press Back or Fore":"Your serve: Back or Fore (Lob first for high)")}}}const xa={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},wd="ob-tips",Kf="ob-played",Ll=()=>+xa.get(Kf)||0,fM=()=>xa.set(Kf,Ll()+1),Ed=(i,e)=>`<div class="team ${i}">
  <div class="row"><span class="name"></span><span class="serve" aria-hidden="true"></span><b>0</b></div>
  <div class="pips" aria-hidden="true">${"<i></i>".repeat(e)}</div>
  <div class="form"><span class="legs"><em>Legs</em><s><i></i></s></span><span class="heat"></span></div></div>`;function pM(i,e,t,{touch:n=!1,target:s=11}={}){const r=Math.min(15,s),o=document.createElement("div");o.id="court-hud",o.hidden=!0,o.innerHTML=`<div id="me" hidden><b>You</b></div>
  <div id="me-head" aria-hidden="true" hidden><i></i></div>
  <div id="scoreboard">${Ed("us",r)}<div id="rally"><b>0</b><span>rally</span></div>${Ed("them",r)}</div>
  <div id="msg" role="status"><h2></h2><p></p></div>
  <div id="keys"></div>`,document.body.append(o);const a=x=>o.querySelector(x),c=a("#me"),l=a("#me-head"),h=a("#msg"),u=a("#rally"),f=a("#keys"),d=[".us",".them"].map(x=>a(x)),p=new pt(new vr(.34,.43,48),new Pt({color:7130367,transparent:!0,opacity:.9,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.renderOrder=2,p.visible=!1,i.add(p);const v=new V,m=(x,b,S)=>(v.set(x,b,S).project(e),{x:t.clientWidth*(v.x+1)/2,y:t.clientHeight*(1-v.y)/2});let g=0,w=0,M=0,y=!1;const k=[null,null],A=()=>{f.innerHTML=y?"Start · pause<br>LB back · RB fore<br>Y lob · X drop · A smash":"P · pause and menu<br>H · shuttle guides<br>M · sound",f.hidden=n||Ll()>=3};A();const I=(x,b="",S="",_=2.2)=>{M=performance.now(),h.querySelector("h2").textContent=x,h.querySelector("p").textContent=b,h.className="on "+S,clearTimeout(w),w=setTimeout(()=>h.classList.remove("on"),_*1e3)},D=["","Warm","Hot","On fire"];return{say:I,condition(x){d.forEach((b,S)=>{const _=b.querySelector(".form"),T=x&&x[S],E=T?Math.round(T.legs*40)+" "+T.level+" "+T.risk:"";if(_.dataset.key===E||(_.dataset.key=E,_.hidden=!T,!T))return;const L=_.querySelector(".legs");L.querySelector("i").style.width=(T.legs*100).toFixed(0)+"%",L.classList.toggle("low",T.legs<.6),L.classList.toggle("spent",T.legs<.35);const N=_.querySelector(".heat");N.textContent=D[T.level],N.dataset.level=T.level,N.classList.toggle("risk",T.risk)})},shout(x,b,S){const _=m(S.x,S.y+.35,S.z),T=document.createElement("div");T.className="shout "+b,T.textContent=x,T.style.left=Be(_.x,70,t.clientWidth-70)+"px",T.style.top=Math.max(96,_.y)+"px",o.append(T),T.addEventListener("animationend",()=>T.remove()),setTimeout(()=>T.remove(),1800)},tip(x,b,S,_="",T=2.6){const E=(xa.get(wd)||"").split(",");E.includes(x)||performance.now()-M<3e3||(xa.set(wd,[...E.filter(Boolean),x].join(",")),I(b,S,_,T+(Ll()<3?.8:0)))},pad(x){y=x,A()},set on(x){o.hidden=!x,x||(p.visible=!1)},match({names:x,target:b=s}){d.forEach((S,_)=>{S.querySelector(".name").textContent=x[_];const T=S.querySelector(".pips");T&&(T.innerHTML="<i></i>".repeat(Math.min(15,b)))}),k.fill(null),g=-1,h.className="",A()},score(x,b){d.forEach((S,_)=>{if(S.classList.toggle("serving",b===_),k[_]===x[_])return;const T=S.querySelector("b");T.textContent=x[_],k[_]!==null&&(T.classList.remove("flip"),T.offsetWidth,T.classList.add("flip")),k[_]=x[_],S.querySelectorAll(".pips i").forEach((E,L)=>E.classList.toggle("on",L<x[_]))})},rally(x){if(x===g)return;g=x;const b=u.querySelector("b");b.textContent=x,b.style.color=x>11?"var(--bad-ink)":x>5?"var(--warn-ink)":"",u.classList.remove("bump"),u.offsetWidth,u.classList.add("bump")},you(x){if(c.hidden=p.visible=!x,c.hidden=!x,p.visible=!!x,l.hidden=!x||!x.between,!x)return;p.position.set(x.x,.012,x.z),p.material.color.set(x.footing==="off"?16734789:x.footing==="stretched"?16756782:7130367),p.material.opacity=x.mine?.95:.45;const b=t.clientWidth,S=t.clientHeight,_=m(x.x,0,x.z),T=Math.max(_.y,...x.feet.map(N=>m(N.x,0,N.z).y)),E=Be(_.x,44,b-44),L=Math.min(T+12,S-(n?64:92));if(c.style.transform=`translate(${E}px, ${L}px) translateX(-50%)`,c.classList.toggle("waiting",!x.mine),x.between&&x.head){const N=m(x.head.x,x.head.y+.32,x.head.z);l.style.transform=`translate(${N.x}px, ${N.y}px)`}return{x:E,y:L}}}}function mM(){const i=document.createElement("div");i.id="demo",i.hidden=!0,i.setAttribute("aria-hidden","true"),i.innerHTML='<i class="path"></i><div class="finger"><i class="touch"></i><img src="./ui/hand.webp" alt=""></div>',document.body.append(i);let e=null;return{show(t){t!==e&&(e=t,i.hidden=!t,t&&(i.dataset.move=t))}}}const $t={serve:{title:"Your serve",hint:"Tap anywhere to serve."},lob:{title:"Send it high",hint:"Drag up, then let go."},smash:{title:"Smash time",hint:"High shuttle? Drag down."},drop:{title:"Just over the net",hint:"Just tap for a soft drop."},aim:{title:"Find the empty side",hint:"Drag sideways toward the gold ring."},time:{title:"Watch the ring",hint:"Let go as the white ring closes."},fake:{title:"Fake a smash",hint:"Drag down and hold. Wait for the cue."},fakeNow:"Back to middle!",fakeHold:{title:"Keep holding",hint:"Drag down and wait for the cue."},late:{title:"A little late",hint:"Touch sooner, as the hand shows."},early:{title:"A little early",hint:"Hold longer before letting go."},wrong:{title:"Try that again"},off:{title:"Nearly there",hint:"Aim for the gold ring."}},Td=["Nice shot!","Spot on!","Nailed it!","Great work!"],Ad={title:"After-work showdown",hint:"First to 3. No more freezes!"},Ws={done:{title:"Certified shuttler",hint:"Bragging rights at the coffee machine."},lost:{title:"Training complete",hint:"Every office champ starts somewhere."},fake:{title:"Sold it",hint:"Now try that on a real rival."}},$f="ob-taught",gM=()=>{try{return localStorage.getItem($f)==="1"}catch{return!1}},vM=()=>{try{localStorage.setItem($f,"1")}catch{}};function _M(i,e,t){const n=r=>e?r==="back"?"Back":"Fore":r==="back"?"Left click":"Right click",s={id:"serve",feed:null,reps:1};if(i==="swipe"){const r={...s,demo:"tap",...$t.serve};return t?[r,{id:"fake",feed:"high",fake:!0,stop:!0,reps:1,slow:.7,demo:"fake",...$t.fake}]:[r,{id:"high",feed:"short",want:"lob",stop:!0,reps:1,demo:"up",...$t.lob},{id:"smash",feed:"high",want:"smash",stop:!0,reps:2,demo:"down",...$t.smash},{id:"soft",feed:"high",want:"drop",stop:!0,reps:1,demo:"tap",...$t.drop},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,demo:o=>o.side>0?"right":"left",...$t.aim},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,demo:"hold",...$t.time}]}return i==="tap"?[{...s,show:"tap",title:"Tap to serve",hint:"Anywhere on the screen."},{id:"hit",feed:"short",stop:!0,reps:1,show:"tap",title:"Tap as the ring closes",hint:"The shot is picked for you."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"tap",title:"High one: tap on time",hint:"Good timing smashes it."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:r=>"Tap the "+(r.side>0?"right":"left")+" side",hint:"It goes where you tap."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"tap",title:"Now with the clock running",hint:"Tap when the ring is nearly closed."}]:[{...s,show:"fore",title:n("fore")+" to serve",hint:e?"The big button on the right.":"The right mouse button, or L."},{id:"sides",feed:"short",stop:!0,sides:!0,reps:2,show:r=>r.hand,title:r=>n(r.hand)+": "+(r.hand==="back"?"backhand":"forehand"),hint:"Hit on the side the shuttle is on."},{id:"high",feed:"short",want:"lob",stop:!0,reps:1,show:"lob",title:e?"Lob, then hit":"W, then hit",hint:"High and deep. It buys you time."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"smash",title:e?"Smash, then hit":"S, then hit: smash!",hint:e?"Drop works the same way.":"A arms a drop the same way."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:"Aim at the gold ring",hint:e?"Hold a hit button and slide.":"Move the mouse, or use the arrows."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"fore",title:"Let go as the ring closes",hint:"Hold first, release on time."},{id:"fake",feed:"high",fake:!0,stop:!0,reps:1,slow:.7,show:"smash",title:e?"Fake: Smash, then Drop":"Fake: S, then A",hint:"Arm the smash, hold hit, switch when told."}]}const xM={lob:["lift","clear"],drop:["drop","net","block"],smash:["smash"]};function yM(i){const e=mM(),t=document.createElement("div");t.id="coach",t.hidden=!0,t.setAttribute("role","status"),t.setAttribute("aria-live","polite"),t.innerHTML='<div class="plate"><div class="glyph" aria-hidden="true"><i></i><b></b></div><div><div class="dots"></div><div class="title"></div><p class="hint"></p></div></div><button type="button">Skip the lesson</button>',document.body.append(t);const n=E=>t.querySelector(E);let s=!1,r=[],o=0,a=0,c=!1,l=!1,h=!1,u=null,f=0,d=0,p="buttons",v=!1,m=0,g=!1;const w={side:1,hand:"fore"},M=()=>r[o],y=E=>typeof E=="function"?E(w):E;function k(E,L,N=""){n(".title").textContent=E,n(".hint").textContent=L,t.dataset.tone=N}function A(){const E=M();k(y(E.title),y(E.hint)+(E.reps>1?`  (${a}/${E.reps})`:""));const L=y(E.show)||"",N=n(".glyph");N.dataset.show=L;const U=p!=="buttons"?"":i.touch?{fore:"Fore",back:"Back",lob:"Lob",smash:"Smash",side:"◀ ▶"}[L]:{fore:"Right click",back:"Left click",lob:"W",smash:"S",side:"◀ ▶"}[L];N.classList.toggle("key",!!U),n(".glyph b").textContent=U||"",n(".dots").innerHTML=r.map((z,q)=>`<i class="${q<o?"done":q===o?"now":""}"></i>`).join("")}const I=(E,L)=>{f=E,u=L};function D(){l=h=!1,w.side=a%2?-1:1,A();const E=M();i.feed(E.feed==="mix"?a%2?"short":"high":E.feed)}function x(){s=!1,t.hidden=!0,u=null,e.show(null),document.body.classList.remove("lesson")}function b(E){s&&(vM(),x(),i.done(E,g))}n("button").onclick=()=>b(!0);function S(E,L){h=!0,c=!0,e.show(null),k(E,L,"bad"),I(2,D)}function _(){h=!0,c=!1,a++,e.show(null);const E=M(),L=p==="swipe"?Td[m++%Td.length]:a>=E.reps?"Nice.":"Yes. Again.";k(L,E.reps>1?`${a}/${E.reps}`:"","good"),I(1.4,()=>{if(a<E.reps)return D();if(o===r.length-1)return b(!1);o++,a=0,D()})}function T(E,L){return k(E,L,"bad"),d=1.6,!1}return{get on(){return s},start(E,L=!1){s=!0,p=E,g=L&&E==="swipe",r=_M(E,i.touch,g),o=a=m=0,c=l=h=v=!1,u=null,w.side=1,w.hand="fore",t.classList.toggle("words",E==="swipe"),t.hidden=!1,document.body.classList.add("lesson"),A()},stop:x,feed:()=>M().feed==="mix"?a%2?"short":"high":M().feed,allow({shot:E,aim:L,side:N}){const U=M();return!s||h||U.id==="serve"?!0:U.sides&&N&&N!==w.hand?T("Other side",`This one is your ${w.hand==="back"?"backhand":"forehand"}.`):U.fake&&!i.faked()?p==="swipe"?T($t.fakeHold.title,$t.fakeHold.hint):E!=="smash"?T("Arm the smash first",i.touch?"Tap Smash, then hold a hit button.":"Press S, then hold a hit button."):!0:U.want&&p!=="tap"&&!U.fake&&E!==U.want?p==="swipe"?T($t.wrong.title,y(U.hint)):T("Not that one",y(U.title)+"."):U.aim&&p!=="buttons"&&L*w.side<.55?T(p==="swipe"?$t.off.title:"Onto the gold ring",w.side>0?"It is on the right.":"It is on the left."):(l=!0,!0)},pace(){if(!s)return 1;const E=M(),L=i.pending();let N=!1;if(L&&L.k===0&&!L.serve&&!h&&(E.stop||c)){const U=E.fake||p==="tap"?.2:E.want?.3:E.timing&&p==="buttons"?.14:.2,z=!E.aim||p!=="buttons"||i.aim()*w.side>=.55;N=L.t-i.clock()<=U&&!(E.fake?i.faked():l&&z)}return t.classList.toggle("stopped",N),v=N,N?0:E.slow||.85},hit(E){if(!s||h)return;const L=M();if(!E)return p==="swipe"?S($t.late.title,$t.late.hint):S("Too late",p==="buttons"?"Press sooner.":"Touch sooner, let go as the ring closes.");if(L.id==="serve")return _();if(E.wrong)return S("Other side","Use the other hit button.");if(L.fake)return E.fake?_():S("That one was not a fake","Switch just before you hit.");if(L.want&&!xM[L.want].includes(E.style))return S("Not quite",y(L.title)+".");if(L.aim&&E.flight.landing.x*w.side<.8)return S(p==="swipe"?$t.off.title:"Just off the ring",p==="swipe"?$t.off.hint:"Aim further over.");if(L.timing&&E.grade==="plain")return p==="swipe"?S($t.early.title,$t.early.hint):S("Too early","Wait until the ring is nearly closed.");_()},goal(E){return!s||h||!M().aim?null:{x:w.side*i.wide()*.8,z:E??-4.2}},teach(){if(!s||h||p!=="buttons")return[];const E=M();return E.id==="serve"?["fore"]:E.sides?[w.hand]:E.want?i.armed()===E.want?["fore","back"]:[E.want]:E.fake?i.armed()==="smash"?i.held()?["drop"]:["fore","back"]:["smash"]:["fore","back"]},frame(E){if(!s)return;const L=i.pending();if(M().sides&&!h&&L&&L.k===0&&!L.serve&&L.sfx){const q=L.sfx==="-bh"?"back":"fore";q!==w.hand&&(w.hand=q,A())}if(u&&(f-=E)<=0){const q=u;u=null,q()}else d>0&&(d-=E)<=0&&!h&&A();if(!s)return;const N=M(),U=L&&L.k===0&&!L.serve,z=N.id==="serve"?i.serving():v||N.timing&&U&&!L.press;e.show(p==="swipe"&&!h&&!i.touching()&&z?y(N.demo):null),p==="swipe"&&N.fake&&v&&!h&&i.touching()&&d<=0&&(n(".title").textContent=$t.fakeNow,n(".hint").textContent="Keep your thumb down.")}}}const Jn={vikram:{name:"Vikram",word:"Steady",line:"IT desk. Has never missed a lunch break."},meena:{name:"Meena",word:"Quick",line:"Finance. Closes the books and the rally."},callum:{name:"Callum",word:"Strong",line:"Sales. Hits everything like a quarter end."},keiko:{name:"Keiko",word:"Tricky",line:"Design. Looks left, goes right."}},gi=Object.keys(Jn),MM={vikram:new URL(""+new URL("vikram-DxwhJU8w.glb",import.meta.url).href,import.meta.url),meena:new URL(""+new URL("meena-BWVdFtUi.glb",import.meta.url).href,import.meta.url),callum:new URL(""+new URL("callum-CuQIEV84.glb",import.meta.url).href,import.meta.url),keiko:new URL(""+new URL("keiko-DgRWY1jm.glb",import.meta.url).href,import.meta.url)},Yo={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},Rd="ob-settings";function bM(i){const e=matchMedia("(prefers-reduced-motion: reduce)").matches,t={controls:Yo.get("ob-controls")||(i?"swipe":"buttons"),level:"tough",speed:1,sound:!0,fx:!e,aids:!0,buzz:!0,text:"normal",motion:e?"calm":"full",mode:"singles",you:"vikram",partner:"keiko",opponent:"callum"};let n={};try{n=JSON.parse(Yo.get(Rd))||{}}catch{}const s={...t,...n};for(const r of["you","partner","opponent"])Jn[s[r]]||(s[r]=t[r]);return s.save=()=>{Yo.set(Rd,JSON.stringify(s)),Yo.set("ob-controls",s.controls)},s}async function SM(i){const e=new Mf({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(200,200);const t=new lo(new Uint8Array([165,215,255]),3,1,pr);t.needsUpdate=!0;for(const n of gi)try{const s=new bf;s.add(new bl(15134200,5654330,1));const r=new nh(16773856,1.8);r.position.set(-1.5,3,2.5),s.add(r);const o=(await new oh().loadAsync(MM[n].href)).scene;let a=null;o.traverse(h=>{if(h.isBone&&h.name==="head"&&(a=h),h.isMesh){const u=h.material.map;u&&(h.material=new Ra({map:u,gradientMap:t,emissive:16777215,emissiveMap:u,emissiveIntensity:.18})),h.frustumCulled=!1}}),s.add(o),o.updateMatrixWorld(!0);const c=a.getWorldPosition(new V),l=new on(22,1,.1,10);l.position.set(c.x+.25,c.y+.08,c.z+1.5),l.lookAt(c.x,c.y+.02,c.z),e.render(s,l),i(n,e.domElement.toDataURL())}catch(s){console.warn("No portrait for "+n,s)}e.dispose(),e.forceContextLoss()}const Cd='<img class="racket" src="./ui/racket.webp" alt="">',Ld='<img class="shuttle" src="./ui/shuttle.webp" alt="">',Pd=i=>`<svg viewBox="0 0 52 36" aria-hidden="true"><rect x="9" y="6" width="34" height="24" rx="3" fill="#1f7f79"/><path d="M26 4 V32" stroke="#fff6e3"/>${i}</svg>`,Xs=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="4.5" fill="${t}"/>`,wM=[["controls","Controls",[["swipe","Swipe"],["tap","One tap"],["buttons","Buttons"]]],["speed","Game speed",[[.85,"Relaxed"],[1,"Normal"]]],["sound","Sound",[[!0,"On"],[!1,"Off"]]],["fx","Crowd and impacts",[[!0,"On"],[!1,"Off"]]],["aids","Shuttle guides",[[!0,"On"],[!1,"Off"]]],["buzz","Vibration",[[!0,"On"],[!1,"Off"]],"touch"],["text","Text size",[["normal","Normal"],["large","Large"]]],["motion","Motion",[["full","Full"],["calm","Reduced"]]]],EM={swipe:"<b>Swipe:</b> one thumb, anywhere. Hold and drag: up is high, down smashes, level is soft. Left or right aims. Let go as the ring closes.",tap:"<b>One tap:</b> the shot is chosen for you. Tap as the ring closes; tap left, middle or right to aim.",buttons:"<b>Buttons:</b> Back or Fore to swing, held and let go as the ring closes. Lob, Drop and Smash load the next shot."},TM=i=>`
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
<div class="card"><b>Controller</b>LB back, RB fore, Y lob, X drop, A smash, Start pause.</div>`}</div>`;function AM(i,{touch:e=!1,win:t=11,actions:n,games:s=null}){const r=document.getElementById("panel"),o=document.getElementById("hop"),a={},c=S=>`<img data-face="${S}" ${a[S]?`src="${a[S]}"`:""} alt="">`;o.innerHTML=`<i>${Ld}</i>`,r.innerHTML=`
<section class="screen" data-screen="home" hidden>
  <div class="logo"><div class="tape">Lunch break, 4th floor</div>
    <h1 class="word">${Ld}<span><small>Office</small>Badminton!</span></h1>
    <p>Your feet move on their own. You pick the shot, the side and the moment.</p></div>
  ${s?`<a class="back-games button-tag" href="${s}">‹ Office Games</a>`:""}
  <div class="things">
    <button type="button" class="thing paddle primary" data-do="select">${Cd}<span class="label">Play</span></button>
    <div class="pile">
      <button type="button" class="thing note" data-do="learn"><span class="label">Learn to play</span><small>One thumb, by doing</small></button>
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
      <button type="button" data-mode="singles">${Pd(Xs(6,18,"#6cccff")+Xs(46,18,"#ff6d4a"))}Singles</button>
      <button type="button" data-mode="doubles">${Pd(Xs(6,11,"#6cccff")+Xs(6,25,"#6cccff")+Xs(46,11,"#ff6d4a")+Xs(46,25,"#ff6d4a"))}Doubles</button></div>
    <div id="s-card" aria-live="polite"><div id="s-name"></div><em id="s-word"></em><p id="s-line"></p></div>
    <div class="snaps"><h3 id="s-role"></h3><div id="s-others" role="group" aria-labelledby="s-role"></div><p id="s-versus"></p></div>
    <div class="serve-up"><div class="side">
      <h3 id="s-hard">How tough?</h3>
      <div id="s-rivals" role="group" aria-labelledby="s-hard"><button type="button" data-level="friendly">Friendly</button><button type="button" data-level="tough">Tough</button><button type="button" data-level="ruthless">Ruthless</button></div>
      <button type="button" class="tag" data-do="home">Back</button></div>
      <button type="button" class="thing paddle primary" data-do="start" aria-label="Start match">${Cd}<span class="label">Start</span></button></div>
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
      <button type="button" class="plain" data-do="fake">Try the fake</button>
      <button type="button" class="plain" data-do="learn">Practise again</button>
      <button type="button" class="plain" data-do="quit">Main menu</button></div>
  </div>
</section>

<section class="screen" data-screen="settings" hidden>
  <div class="sheet"><div class="clipboard"><div class="page">
    <button type="button" class="primary back" data-do="back">Done</button>
    <h2 class="head">Settings</h2>
    <div id="settings">${wM.map(([S,_,T,E])=>E==="touch"&&!e?"":`
      <div class="option"><span>${_}</span><div role="group" aria-label="${_}">${T.map(([L,N])=>`<button type="button" data-set="${S}" data-value='${JSON.stringify(L)}'>${N}</button>`).join("")}</div></div>`).join("")}
      <p id="s-how"></p></div>
  </div></div></div>
</section>

<section class="screen" data-screen="help" hidden>
  <div class="sheet"><div class="whiteboard">
    <button type="button" class="primary back" data-do="back">Done</button>
    <h2 class="head">Rules</h2>${TM(e)}
  </div></div>
</section>`;const l=S=>r.querySelector(S);let h=null,u="home",f=0;function d(){var L,N,U,z;const S=i.mode==="doubles";l(".nameplate span").textContent=Jn[i.you].name;for(const q of r.querySelectorAll("#s-roster .tile"))q.setAttribute("aria-pressed",q.dataset.id===i.you);for(const q of r.querySelectorAll("#s-mode button"))q.setAttribute("aria-pressed",q.dataset.mode===i.mode);for(const q of r.querySelectorAll("#s-rivals button"))q.setAttribute("aria-pressed",q.dataset.level===i.level);for(const q of r.querySelectorAll("[data-set]"))q.setAttribute("aria-pressed",JSON.parse(q.dataset.value)===i[q.dataset.set]);l("#s-how").innerHTML=EM[i.controls];const _=Jn[i.you];l("#s-name").textContent=_.name,l("#s-word").textContent=_.word,l("#s-line").textContent=_.line,l("#s-role").textContent=S?"Your partner":"Your opponent";const T=S?"partner":"opponent",E=(U=(N=(L=document.activeElement)==null?void 0:L.closest)==null?void 0:N.call(L,"#s-others button"))==null?void 0:U.dataset.id;l("#s-others").innerHTML=gi.filter(q=>q!==i.you).map(q=>`<button type="button" class="them" data-slot="${T}" data-id="${q}" aria-pressed="${i[T]===q}">${c(q)}<span><b>${Jn[q].name}</b><span>${Jn[q].word}</span></span></button>`).join(""),E&&((z=l(`#s-others [data-id="${E}"]`))==null||z.focus({preventScroll:!0})),l("#s-versus").textContent=S?"Against you: "+gi.filter(q=>q!==i.you&&q!==i.partner).map(q=>Jn[q].name).join(" and "):""}l("#s-roster").innerHTML=gi.map(S=>`<button type="button" class="tile" data-slot="you" data-id="${S}">
    <span class="pass">Staff pass</span>${c(S)}<b>${Jn[S].name}</b><em>${Jn[S].word}</em><i class="bars" aria-hidden="true"></i></button>`).join("");function p(){const S=()=>gi.filter(_=>_!==i.you);for(const _ of["partner","opponent"])i[_]===i.you&&(i[_]=S()[0])}let v=null;function m(S){if(!S||S.closest(".sheet")||!S.getClientRects().length){o.classList.remove("on"),v=null;return}const _=S.getBoundingClientRect(),T=S.classList.contains("paddle"),E=T&&!!S.closest(".serve-up"),L=S.matches(".thing,.tile,.them"),N=E?_.left+_.width*.94:L?_.left+_.width/2:_.left+3,U=E?_.top+_.height*.26:L?_.top+(T?_.height*.07:4):_.top+_.height/2+15,z=o.classList.contains("on")&&v!==S?o.dataset.at.split(",").map(Number):null;o.getAnimations().forEach(q=>q.cancel()),o.dataset.at=[N,U],o.style.transform=`translate(${N}px, ${U}px)`,o.classList.add("on"),z&&i.motion!=="calm"&&o.animate([{transform:`translate(${z[0]}px, ${z[1]}px)`,easing:"ease-out"},{transform:`translate(${(z[0]+N)/2}px, ${Math.max(34,Math.min(z[1],U)-70)}px)`,easing:"ease-in"},{transform:`translate(${N}px, ${U}px)`}],{duration:340}),v=S}let g=0;const w=()=>{clearTimeout(g),o.classList.remove("on"),g=setTimeout(()=>{h&&m(r.querySelector(`[data-screen="${h}"] .primary`))},520)},M=S=>{const _=S.target.closest("button");_&&_!==v&&performance.now()-f>520&&m(_)};r.addEventListener("pointerover",M),r.addEventListener("focusin",M),addEventListener("resize",()=>{v&&h&&m(v)});function y(S){var _,T;if(S!==h){(S==="settings"||S==="help")&&h!=="settings"&&h!=="help"&&(u=h||"home"),h=S,f=performance.now(),r.hidden=!1,r.scrollTop=0;for(const E of r.querySelectorAll(".screen"))E.hidden=E.dataset.screen!==S;document.body.classList.add("in-menu"),document.body.classList.toggle("paused-menu",S==="pause"||(S==="settings"||S==="help")&&u==="pause"),p(),d(),w(),(_=l(`[data-screen="${S}"] .primary`))==null||_.focus({preventScroll:!0}),(T=n.shown)==null||T.call(n,S)}}function k(){var S,_;h=null,r.hidden=!0,clearTimeout(g),o.classList.remove("on"),document.body.classList.remove("in-menu","paused-menu"),(_=(S=document.activeElement)==null?void 0:S.blur)==null||_.call(S)}const A=()=>{if(h==="settings"||h==="help"){u==="closed"?k():y(u);return}if(h==="select"){y("home");return}h==="pause"&&n.resume()};r.addEventListener("click",S=>{var de;const _=S.target.closest("button");if(!_)return;n.blip();const{do:T,mode:E,level:L,set:N,value:U,slot:z,id:q}=_.dataset;if(N){i[N]=JSON.parse(U),i.save(),d(),n.changed(N);return}if(E){i.mode=E,i.save(),d();return}if(L){i.level=L,i.save(),d();return}if(z){i[z]=q,p(),i.save(),d();return}if(T==="back"){A();return}if(T==="home"||T==="select"||T==="settings"||T==="help"){y(T);return}T==="start"?n.play():(de=n[T])==null||de.call(n)}),addEventListener("keydown",S=>{if(h){if(S.code==="Escape"||S.code==="KeyP"&&h==="pause"){S.preventDefault(),S.stopImmediatePropagation(),A();return}h==="select"&&(S.code==="ArrowLeft"||S.code==="ArrowRight")&&(S.preventDefault(),i.you=gi[(gi.indexOf(i.you)+(S.code==="ArrowRight"?1:gi.length-1))%gi.length],p(),i.save(),d(),l(`#s-roster [data-id="${i.you}"]`).focus())}},!0);const I=[];let D=0;function x(S,_){const T=[...r.querySelectorAll("button,a[href]")].filter(de=>de.getClientRects().length);if(!T.length)return;const E=document.activeElement;if(!T.includes(E)){(T.find(de=>de.matches(".primary"))||T[0]).focus();return}const L=E.getBoundingClientRect(),N=L.left+L.width/2,U=L.top+L.height/2;let z=null,q=1/0;for(const de of T){if(de===E)continue;const re=de.getBoundingClientRect(),pe=re.left+re.width/2-N,Te=re.top+re.height/2-U,W=pe*S+Te*_,se=Math.abs(pe*_-Te*S);W<=2||W+se*2.2<q&&(q=W+se*2.2,z=de)}z==null||z.focus(),z==null||z.scrollIntoView({block:"nearest"})}function b(){var z,q,de;const S=(z=navigator.getGamepads)==null?void 0:z.call(navigator).find(Boolean);if(!S)return;const _=S.axes[0]||0,T=S.axes[1]||0,E=re=>{var pe;return!!((pe=S.buttons[re])!=null&&pe.pressed)},L=[E(0),E(1),E(9),E(12)||T<-.55,E(13)||T>.55,E(14)||_<-.55,E(15)||_>.55],N=re=>L[re]&&!I[re],U=h;if(U){const re=performance.now(),pe=[[3,0,-1],[4,0,1],[5,-1,0],[6,1,0]];for(const[Te,W,se]of pe)(N(Te)||L[Te]&&re>D)&&(x(W,se),D=re+(N(Te)?380:160));N(0)?(de=(q=document.activeElement)==null?void 0:q.click)==null||de.call(q):N(1)?A():N(2)&&(U==="pause"||U==="settings"||U==="help")&&n.resume()}L.forEach((re,pe)=>{I[pe]=re})}return SM((S,_)=>{a[S]=_;for(const T of r.querySelectorAll(`img[data-face="${S}"]`))T.src=_;l("#r-face").dataset.id===S&&(l("#r-face").src=_)}),{show:y,hide:k,pad:b,get screen(){return h},get open(){return!!h},paint:d,result({title:S,score:_,line:T,face:E}){l("#r-title").textContent=S,l("#r-score").textContent=_,l("#r-line").textContent=T,l("#r-face").dataset.id=E,a[E]&&(l("#r-face").src=a[E]),y("result")},learned(S,{won:_,score:T,bonus:E=!1,fake:L=!1}={}){const N=_!==void 0;l("#l-title").textContent=S?"Lesson skipped":E?Ws.fake.title:_===!1?Ws.lost.title:Ws.done.title,l("#l-name").textContent=Jn[i.you].name,l("#l-line").textContent=S?"Learn to play is on the front page whenever you like.":E?Ws.fake.hint:N?T+" · "+(_?Ws.done.hint:Ws.lost.hint):"Read the ring. Pick your shot. Smash the high ones.",l('[data-screen="learned"] [data-do="fake"]').hidden=!L,l('[data-screen="learned"] [data-do="learn"]').hidden=L,y("learned")}}}const RM=i=>i==="smash"?"smash":/lift|lob/.test(i)?"lob":i==="drop"?"drop":null,CM=i=>i.endsWith("-bh")?"back":"fore",Id=(i,e)=>`<kbd class="mouse" title="${e}"><svg viewBox="0 0 24 34" aria-label="${e}">
  <path class="lit" d="${i==="l"?"M12 2C6 2 2 6 2 12v2h10z":"M12 2c6 0 10 4 10 10v2H12z"}"/>
  <rect x="2" y="2" width="20" height="30" rx="10"/><path d="M2 14h20M12 2v12"/></svg></kbd>`,LM=`
<div class="hud-score"><b>YOU <i class="hud-you">0</i></b><span>–</span><b class="rival"><i class="hud-rival">0</i> RIVAL</b><small>Shot <i class="hud-n">0</i></small></div>
<div class="hud-shots">
  <div class="pad" data-k="lob"><span>Lob</span><kbd>W</kbd></div>
  <div class="pad" data-k="drop"><span>Drop</span><kbd>A</kbd></div>
  <div class="pad" data-k="smash"><span>Smash</span><kbd>S</kbd></div>
</div>
<div class="hud-sides">
  <div class="pad" data-k="back"><span>Back</span>${Id("l","Left click or J")}</div>
  <div class="pad" data-k="fore"><span>Fore</span>${Id("r","Right click or L")}</div>
</div>
<div class="hud-aim"><i data-a="-1">◀</i><em>Aim</em><i data-a="1">▶</i></div>
<div class="hud-ring"></div>
<div class="hud-tag"></div>
<div class="hud-grade"></div>
<div class="hud-touch"></div><div class="hud-touch"></div>`;function PM(i,e){const t=document.createElement("div");t.id="hud-watch",t.hidden=!0,t.innerHTML=LM,document.body.append(t);const n=p=>t.querySelector(p),s=Object.fromEntries([...t.querySelectorAll(".pad")].map(p=>[p.dataset.k,p])),r=n(".hud-ring"),o=n(".hud-tag"),a=n(".hud-grade"),c=t.querySelectorAll(".hud-touch"),l=t.querySelectorAll(".hud-aim i"),h=n(".hud-n"),u=p=>{const v=je().copy(p).project(i);return{x:e.clientWidth*(v.x+1)/2,y:e.clientHeight*(1-v.y)/2}},f=(p,v)=>{p.style.left=v.x+"px",p.style.top=v.y+"px"};function d(p,v,m){if(p.hidden=!v,!v)return;const g=v.getBoundingClientRect();f(p,{x:g.left+g.width*.55,y:g.top+g.height*.55}),p.style.setProperty("--ripple",Be(m/.3).toFixed(2))}return{set on(p){t.hidden=!p},update(p,v,m,g){if(t.hidden)return;const{pose:w,h:M}=p.players[0],y=w.t,k={dt:M.lead??1},A=-Math.min(.8,k.dt*.85),I=-Math.min(.46,k.dt*.62),D=RM(M.style),x=CM(M.name),b=D&&y>=A&&y<.04,S=!!M.style&&y>=I&&y<-.008,_=!!M.style&&y>=-.008&&y<.55,T=M.style&&M.start.y>2.2&&y>=A-.1&&y<0;for(const[N,U]of Object.entries(s))U.classList.toggle("armed",b&&N===D),U.classList.toggle("down",S&&N===x||b&&N===D&&y<A+.16),U.classList.toggle("ready",N==="smash"&&T);d(c[0],b&&y<A+.2?s[D]:null,y-A),d(c[1],S?s[x]:null,y-I);const E=S||_&&y<.2?M.flight.landing.x>.7?1:M.flight.landing.x<-.7?-1:0:null;for(const N of l)N.classList.toggle("on",E!==null&&E!==0&&+N.dataset.a===E);n(".hud-aim em").textContent=E===0?"Middle":E===null?"Aim":E>0?"Right":"Left";const L=!!M.style&&y>=A&&y<0;if(r.hidden=!L,L){f(r,u(p.p));const N=Be(y/A);r.style.setProperty("--size",(34+76*N).toFixed(1)+"px"),r.classList.toggle("now",y>-.09)}if(o.hidden=!L,L){const N=u(je(M.start.x,.02,M.start.z));N.y=Math.min(N.y,e.clientHeight-78),f(o,N),o.textContent=x==="back"?"Back":"Fore"}if(a.hidden=!_,_){const N=s[x].getBoundingClientRect();f(a,{x:N.left+N.width/2,y:N.top-18}),a.textContent=M.grade??(M.perfect?"Perfect":"Good"),a.classList.toggle("perfect",!!M.perfect),a.classList.toggle("bad",!!M.grade),a.style.opacity=Be((.55-y)/.2)}h.textContent=m,n(".hud-you").textContent=g[0],n(".hud-rival").textContent=g[1]}}}const Dd=34,Ud=90,IM=i=>i<-Dd?"lob":i>Dd?"smash":"drop",Nd=(i,e)=>Math.abs(i)<10?0:Be(i/e,-1,1);function DM({press:i,release:e,shot:t,aim:n,pause:s,active:r,scheme:o,start:a,drag:c,gesture:l}){const h={KeyJ:"back",KeyL:"fore"},u={KeyW:"lob",KeyA:"drop",KeyS:"smash",Space:"smash"},f={0:"back",2:"fore"};let d=0,p=0,v=0,m=0,g="mouse";const w=()=>g==="pad"?v:g==="key"?p:g==="touch"?m:d,M=()=>n(w()),y=_=>_<-.28?-1:_>.28?1:0,k=_=>y(2*_/innerWidth-1),A=_=>{const T=(2*_/innerWidth-1)*1.6;return Math.abs(T)<.14?0:Be(T,-1,1)},I=_=>_.target.closest("button,a,input,select,summary,details,#menu,#pudding");addEventListener("keydown",_=>{!r()||_.target.matches("input")||(h[_.code]?(_.repeat||i(h[_.code],w()),_.preventDefault()):u[_.code]?(_.repeat||t(u[_.code]),_.preventDefault()):_.code==="ArrowLeft"||_.code==="ArrowRight"?(p=_.code==="ArrowLeft"?-1:1,g="key",M(),_.preventDefault()):_.code==="ArrowDown"||_.code==="ArrowUp"?(p=0,g="key",M(),_.preventDefault()):!_.repeat&&(_.code==="KeyP"||_.code==="Escape")&&(s(),_.preventDefault()))}),addEventListener("keyup",_=>{h[_.code]&&e(h[_.code],w())}),addEventListener("mousemove",_=>{g==="touch"||o()!=="buttons"||(d=A(_.clientX),g="mouse",M())});let D="mouse";addEventListener("pointerdown",_=>{D=_.pointerType},!0),addEventListener("mousedown",_=>{o()!=="buttons"||D!=="mouse"||!r()||I(_)||(g="mouse",d=A(_.clientX),f[_.button]?i(f[_.button],w()):_.button===1&&t("drop"),_.preventDefault())}),addEventListener("mouseup",_=>{o()==="buttons"&&D==="mouse"&&f[_.button]&&e(f[_.button],w())}),addEventListener("wheel",_=>{r()&&_.deltaY&&o()==="buttons"&&t(_.deltaY<0?"lob":"smash")},{passive:!0}),addEventListener("contextmenu",_=>{r()&&_.preventDefault()});const x=new Map;addEventListener("pointerdown",_=>{if(!r())return;if(o()!=="buttons"){if(I(_)||_.button>0)return;_.preventDefault();const L={x:_.clientX,y:_.clientY};if(o()==="tap"){g="touch",m=k(_.clientX),a(m,L),l(null,m);return}if([...x.values()].some(N=>N.stick))return;g="touch",m=0,x.set(_.pointerId,{stick:!0,x:_.clientX,y:_.clientY,shot:"drop"}),a(0,L),c("drop",0,L,L);return}if(_.pointerType==="mouse")return;const T=_.target.closest("#hud .pad");if(!T)return;_.preventDefault();const E=T.dataset.k;E==="back"||E==="fore"?(g="touch",m=0,x.set(_.pointerId,{k:E,x:_.clientX}),i(E,0)):t(E)}),addEventListener("pointermove",_=>{const T=x.get(_.pointerId);if(!T)return;const E=_.clientX-T.x;if(T.k){m=Nd(E,Ud),g="touch",M();return}T.shot=IM(_.clientY-T.y),m=Nd(E,Ud),g="touch",c(T.shot,m,{x:T.x,y:T.y},{x:_.clientX,y:_.clientY})});const b=_=>{const T=x.get(_.pointerId);T&&(x.delete(_.pointerId),T.k?e(T.k,w()):l(T.shot,m))};addEventListener("pointerup",b),addEventListener("pointercancel",b),addEventListener("blur",()=>{e("back",0),e("fore",0),x.clear()});const S=[];return{aim:w,poll(){var N;const _=(N=navigator.getGamepads)==null?void 0:N.call(navigator).find(Boolean);if(!_)return;const T=U=>{var z;return(z=_.buttons[U])==null?void 0:z.pressed},E=y(_.axes[0]||0);E!==v&&(v=E,g="pad",M()),[T(4)||T(6),T(5)||T(7),T(3),T(2),T(0),T(1),T(9)].forEach((U,z)=>{U!==!!S[z]&&(S[z]=U,U&&(g="pad"),z<2?(U?i:e)(z?"fore":"back",w()):U&&z===6?s():U&&r()&&t(["lob","drop","smash",null][z-2]))})}}}const Or={perfect:{glow:16723837,core:16775106,width:.25,time:.19,alpha:.95},smash:{glow:16741399,core:16773544,width:.22,time:.17,alpha:.92},drive:{glow:1227246,core:16777215,width:.13,time:.15,alpha:.8},high:{glow:5209599,core:16777215,width:.11,time:.3,alpha:.68},soft:{glow:1690011,core:16777215,width:.085,time:.26,alpha:.66}},UM=i=>i.style==="smash"?i.perfect?Or.perfect:Or.smash:/drive/.test(i.style)?Or.drive:/clear|lift|serve|lob/.test(i.style)?Or.high:Or.soft;function Fd(i,e){const t=new It,n=[];for(let r=0;r<e;r++){const o=2*r;n.push(o,o+1,o+2,o+2,o+1,o+3)}t.setIndex(n),t.setAttribute("position",new Ut(new Float32Array(6*(e+1)),3)),t.setAttribute("color",new Ut(new Float32Array(8*(e+1)),4));const s=new pt(t,new Pt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Jt}));return s.frustumCulled=!1,s.renderOrder=8,i.add(s),{mesh:s,n:e}}const kd=i=>{const e=new pt(new vr(.74,1,40),new Pt({color:16777215,transparent:!0,depthWrite:!1,side:Jt}));return e.renderOrder=9,e.visible=!1,i.add(e),e};function Od(i,e){const t=new It;t.setAttribute("position",new Ut(new Float32Array(6*e),3));const n=new Rf(t,new Ea({color:16774328,transparent:!0,depthWrite:!1}));return n.frustumCulled=!1,n.renderOrder=11,i.add(n),n}function NM(i){const e=Fd(i,26),t=Fd(i,26),n=[0,1,2].map(()=>kd(i)),s=kd(i),r=Od(i,16),o=Od(i,7),a=new qe;function c(l,h,u,f,d,p,v){const m=l.mesh.geometry.attributes.position,g=l.mesh.geometry.attributes.color;a.set(f);for(let w=0;w<=l.n;w++){const M=w/l.n,y=h(M),A=h(Math.max(0,M-.02)).clone().sub(h(Math.min(1,M+.02))).cross(u.position.clone().sub(y)).normalize(),I=Math.max(1,u.position.distanceTo(y)/11),D=d*I*(v?.3+.7*Math.sin(Math.PI*Math.min(1,.18+M*.82)):1)*(1-M)**.6/2;for(let x=0;x<2;x++){const b=y.clone().addScaledVector(A,x?D:-D);m.setXYZ(2*w+x,b.x,b.y,b.z),g.setXYZW(2*w+x,a.r,a.g,a.b,p*(1-M)**1.25)}}m.needsUpdate=g.needsUpdate=!0}return(l,h,u)=>{const{age:f,shot:d}=l,p=d.flight;for(const k of[e.mesh,t.mesh,r,o,s,...n])k.visible=!1;if(!u)return;const v=UM(d),m=d.style==="smash",g=p.sample(f).p.distanceTo(p.sample(Math.max(0,f-.02)).p)/.02,w=Math.min(f,v.time*K.trailScale);if(w>.004){const k=I=>p.sample(f-w*I).p,A=Be(g/7,.45,1);e.mesh.visible=t.mesh.visible=!0,c(e,k,h,v.glow,v.width*K.trailScale,v.alpha*A,!0),c(t,k,h,v.core,v.width*K.trailScale*.34,A,!1)}if(!m&&f<.17){const k=f/.17;s.visible=!0,s.position.copy(d.start),s.quaternion.copy(h.quaternion),s.scale.setScalar(.08+.3*Ke(k)),s.material.color.set(v.core),s.material.opacity=.9*(1-k)}if(!m)return;n.forEach((k,A)=>{const I=.028+.05*A,D=(f-I)/.24;if(D<0||D>=1)return;const x=p.sample(I).p,b=p.sample(I+.02).p;k.visible=!0,k.position.copy(x),k.lookAt(b),k.scale.setScalar((.14+.5*Ke(D))*(1-.18*A)),k.material.color.set(A===1?16777215:v.glow),k.material.opacity=.85*(1-D)});const M=je(1,0,0).applyQuaternion(h.quaternion),y=je(0,1,0).applyQuaternion(h.quaternion);if(f<.22){const k=f/.22,A=r.geometry.attributes.position,I=A.count/2;for(let D=0;D<I;D++){const x=D/I*Math.PI*2+D%3*.17,b=(D%2?.55:.9)*(1-(1-k)**3),S=M.clone().multiplyScalar(Math.cos(x)).addScaledVector(y,Math.sin(x)),_=d.start.clone().addScaledVector(S,.1+b*.55),T=d.start.clone().addScaledVector(S,.16+b);A.setXYZ(2*D,_.x,_.y,_.z),A.setXYZ(2*D+1,T.x,T.y,T.z)}A.needsUpdate=!0,r.visible=!0,r.material.opacity=1-k*k}if(f>.03&&g>11){const k=o.geometry.attributes.position;for(let A=0;A<k.count/2;A++){const I=A*2.4,D=.09+.035*(A%3),x=M.clone().multiplyScalar(Math.cos(I)*D).addScaledVector(y,Math.sin(I)*D),b=p.sample(Math.max(0,f-.008*(A%4))).p.clone().add(x),S=p.sample(Math.max(0,f-.05-.011*(A%3))).p.clone().add(x);k.setXYZ(2*A,b.x,b.y,b.z),k.setXYZ(2*A+1,S.x,S.y,S.z)}k.needsUpdate=!0,o.visible=!0,o.material.opacity=.8*Be((g-11)/14)}}}function FM(){const i=[[new lr(.015,12,8),16764470],[new Qn(.016,.014,.009,14).translate(0,.01,0),us],[new Qn(.029,.013,.046,16,1,!0).translate(0,.037,0),16776160],[new _r(.031,.002,5,16).rotateX(Math.PI/2).translate(0,.069,0),us]];for(let e=0;e<12;e++){const t=new lr(1,5,4).scale(.009,.028,.002);i.push([t.rotateX(.34).translate(0,.05,.024).rotateY(e*Math.PI/6),e%2?16777215:14281471])}return Gf(i)}const jo=(i,e)=>new pt(new vr(e,1,44),new Pt({transparent:!0,depthWrite:!1,color:i,side:Jt}));function kM(i,e){const t=new It;t.setAttribute("position",new Ut(new Float32Array(3*i),3));const n=new Ta(t,new Ea({transparent:!0,depthWrite:!1,color:e}));return n.frustumCulled=!1,n}function OM(i){const e=FM(),t=oa(.33,.33,.74),n=kM(2,16774320),s=jo(16768834,.86),r=jo(us,.7),o=jo(16775079,.865),a=jo(16776675,.932);i.add(e,t,n,s,r,a,o);const c=NM(i);e.material.transparent=!0,e.material.depthTest=!1,e.renderOrder=12;for(const h of[s,r,a])h.rotation.x=-Math.PI/2;o.renderOrder=9;const l=new vt().setFromAxisAngle(je(0,0,1),1.75);return function(u,f,d,p){const{p:v,age:m,shot:g}=u,w=g.flight;if(e.position.copy(v),e.quaternion.copy(by(w,m,g.incoming)),e.scale.setScalar(K.shuttleScale*Math.max(.84,f.position.distanceTo(v)/11)),u.over&&(e.quaternion.slerp(l,Ke((u.sinceEnd-.12)/.3)),e.position.y=Math.max(v.y,.04*Ke((u.sinceEnd-.12)/.3))),t.position.copy(v).setY(.014),t.material.opacity=.8-.045*v.y,n.visible=p&&v.y>K.highLine,n.visible){const y=n.geometry.attributes.position;y.setXYZ(0,v.x,.03,v.z),y.setXYZ(1,v.x,v.y-.1,v.z),y.needsUpdate=!0,n.material.opacity=.43*Ke((v.y-K.highLine)/.7)}const M=Be(m/g.dt);for(const y of[s,r,a])y.visible=p&&!u.over&&m>=0,y.position.copy(w.landing).setY(y===r?.009:.013),y.scale.setScalar(y===r?.247:y===a?.237+.27*(1-M):.229),y.material.opacity=y===a?.66:.9;o.visible=d&&g.style==="smash"&&m>=0&&m<K.ring&&!u.over,o.visible&&(o.position.copy(g.start),o.quaternion.copy(f.quaternion),o.scale.setScalar(.16+K.ringSize*Ke(m/K.ring)),o.material.opacity=1-m/K.ring),c(u,f,d&&m>=0&&!u.over)}}function BM(i){const e=(c,l)=>{const h=new pt(c,new Pt({color:l,transparent:!0,depthWrite:!1,side:Jt}));return h.rotation.x=-Math.PI/2,h.visible=!1,h.renderOrder=8,i.add(h),h},t=[16774840,16765503,16742981].map(c=>e(new vr(.86,1,48),c)),n=e(new Jl(1,32),16777215),s=new Af(new Ql(.055),new Pt({transparent:!0,depthWrite:!1}),44),r=[16765503,16739658,7130367,16774883].map(c=>new qe(c));for(let c=0;c<s.count;c++)s.setColorAt(c,r[c%4]);s.frustumCulled=!1,s.visible=!1,i.add(s);const o=new Rt,a=[...t,n,s];return(c,l,h)=>{for(const u of a)u.visible=!1;if(!(c<0||c>1.5)){for(let u=0;u<t.length;u++){const f=t[u],d=(c-.07*u)/(.42+.1*u);d<0||d>=1||(f.visible=!0,f.position.set(l.x,.02+.002*u,l.z),f.scale.setScalar(.12+(1.15+.45*u)*h*(1-(1-d)**3)),f.material.opacity=(1-d)*.95)}c<.13&&(n.visible=!0,n.position.set(l.x,.025,l.z),n.scale.setScalar(.2+.6*h*c/.13),n.material.opacity=.9*(1-c/.13)),s.visible=!0,s.material.opacity=Be((1.5-c)/.6);for(let u=0;u<s.count;u++){const f=u*2.39996,d=(.55+.11*(u%9))*h,p=(2.1+.33*(u%7))*h,v=Math.min(c,2*p/9.8);o.position.set(l.x+Math.cos(f)*d*v*1.7,.04+p*v-4.9*v*v,l.z+Math.sin(f)*d*v*1.7),o.rotation.set(f+v*9,v*13,f),o.scale.setScalar(h>1?1.5:u<30||h>.8?1:0),o.updateMatrix(),s.setMatrixAt(u,o.matrix)}s.instanceMatrix.needsUpdate=!0}}}let Nt,Pl,ti;function Ko(i){if(i&&!Nt){Nt=new AudioContext,ti=Nt.createGain(),ti.connect(Nt.destination),Pl=Nt.createBuffer(1,Nt.sampleRate,Nt.sampleRate);const e=Pl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}Nt&&(i&&Nt.resume(),ti.gain.value=i?K.volume:0)}function yt(i,e,t,n,s=0,r=!1){const o=Nt.currentTime+s,a=r?Nt.createBufferSource():Nt.createOscillator(),c=Nt.createGain();let l;r?(a.buffer=Pl,l=Nt.createBiquadFilter(),l.type="bandpass",a.connect(l).connect(c)):a.connect(c);const h=(l||a).frequency;h.setValueAtTime(i,o),h.exponentialRampToValueAtTime(e,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(n,o+.004),c.gain.exponentialRampToValueAtTime(1e-4,o+t),c.connect(ti),a.start(o),a.stop(o+t)}function zM(){!Nt||!ti.gain.value||yt(720,1080,.07,.16)}function HM(){!Nt||!ti.gain.value||(yt(124,48,.24,.63),yt(640,1310,.144,.13,.048),yt(1820,1090,.15,.24,.072,!0))}function VM(i,e){if(!Nt||!ti.gain.value)return;const t=i.style==="smash";if(yt(4500,950,t?.19:.106,t?2.3:.85,0,!0),yt(t?510:830,155,.085,t?.66:.24),i.perfect&&yt(1568,1568,.26,.23,.039),i.motion.clip.stretch&&(yt(130,53,.28,.7),yt(770,1320,.18,.19,.04)),e>=K.gather){const n=Math.min(.57,.054*(e-K.gather+1));yt(670,930,.91,n,.09,!0),yt(920,560,.79,n,.23,!0)}}let Bd=0;function GM(i,e){if(!(!Nt||!ti.gain.value||Nt.currentTime-Bd<.07)&&(Bd=Nt.currentTime,yt(230,85,.075,.5*e,0,!0),i)){const t=1800+Math.random()*900;yt(t,t*1.32,.07,.11*e,.006),yt(t*1.02,t*1.4,.05,.06*e,.045)}}function Pc(i){if(!(!Nt||!ti.gain.value||i<3))if(i===3)yt(7200,1800,.065,1.6,0,!0),yt(185,42,.31,.95,.105),yt(1200,220,.25,1.1,.12,!0);else{yt(98,29,.54,1.3),yt(460,82,.33,1.5,.015,!0);for(let e=0;e<3;e++)yt(3200-e*640,610,.09,.65-e*.15,.075+e*.052,!0)}}function zd(i){!Nt||!ti.gain.value||(yt(240,60,.16,1.1),yt(2600,420,.12,1.4,0,!0),i?(yt(560,900,1.1,.62,.12,!0),yt(980,620,1.25,.5,.34,!0),yt(523,523,.18,.2,.3),yt(659,659,.18,.2,.43),yt(784,784,.42,.24,.56)):(yt(330,277,.3,.26,.42),yt(262,165,.62,.3,.74)))}const WM=.135,XM=1.2,ao=Math.PI*2,Ic=[0,.24,.34,.54,1.1],qM=[0,.018,.045,.115,.14],YM=[0,0,.022,.055,.05],Qr="#121432",zi="#fff6e3",Ks="#ff5036",eo="#ffd23f";function jM(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle=eo,e.fillRect(0,0,128,128),e.fillStyle=Ks,e.beginPath(),e.arc(64,64,59,0,ao),e.fill(),e.fillStyle=zi,e.beginPath(),e.arc(75,54,60,0,ao),e.fill();const t=new _s(i);return t.colorSpace=kt,new U_({matcap:t,fog:!1,toneMapped:!1})}function KM(){const i=document.createElement("canvas");i.width=i.height=384;const e=i.getContext("2d");e.translate(192,192);let t=11;const n=()=>(t=t*16807%2147483647)/2147483647;function s(o,...a){e.fillStyle=o,e.beginPath(),e.moveTo(a[0],a[1]);for(let c=2;c<a.length;c+=2)e.lineTo(a[c],a[c+1]);e.fill()}for(let o=0;o<10;o++){e.rotate(ao/10);const a=112+n()*72,c=12+n()*13,l=10+n()*20;s(Qr,0,-34,57,-12,80,-l,74,-9,a,6,69,4,50,c,0,32),s(Qr,49,9,83,10,a*.77,45,77,21),s(Ks,4,-12,55,-7,72,-19,66,-4,a*.83,4,57,0,24,16),s(eo,19,-7,57,-4,45,4),s(zi,73,4,a,6,84,9),s(Qr,97,-22,118,-31,104,-14)}const r=new _s(i);return r.colorSpace=kt,r}function $M(i,e,t,n){const s=document.createElement("canvas");s.id="impact",s.hidden=!0,t.domElement.after(s);const r=s.getContext("2d"),o=new pt(new Tn(3.25,3.25).rotateX(-Math.PI/2),new Pt({map:KM(),transparent:!0,depthWrite:!1}));o.visible=!1,o.renderOrder=7,i.add(o);const a=jM(),c=new qe(Qr),l=[],h=new V,u=new V,f=new V,d={shake:0,zoom:0};let p=0,v=0,m=0,g=-9,w=1,M=!1;const y=()=>(w=w*16807%2147483647)/2147483647;function k(S,_,T,E,L,N,U,z){const q=Math.hypot(T,E);r.fillStyle=U,r.beginPath();for(let de=0;de<N;de++){const re=(de+y()*.8)/N*Math.PI*2,pe=(.004+y()*.016)*z,Te=L*(1+y()*1.5);r.moveTo(S+Math.cos(re-pe)*q,_+Math.sin(re-pe)*q),r.lineTo(S+Math.cos(re)*Te,_+Math.sin(re)*Te),r.lineTo(S+Math.cos(re+pe)*q,_+Math.sin(re+pe)*q)}r.fill()}function A(S,_,T){r.fillStyle=T;for(let E=0;E<2;E++){r.beginPath(),r.arc(0,0,S,.12,2.94);const L=S*(1-_);r.bezierCurveTo(-S*.89,L*.71,-S*.49,L,0,L),r.bezierCurveTo(S*.52,L,S*.94,L*.65,S*Math.cos(.12),S*Math.sin(.12)),r.fill(),r.rotate(Math.PI)}}function I(S){r.scale(S,S);for(let _=0;_<14;_++){const T=_===0?2.45:_===7?1.6:.55+y()*.66;r.fillStyle=_%2?Ks:eo,r.beginPath(),r.moveTo(0,-.17),r.lineTo(T,0),r.lineTo(0,.17),r.fill(),r.rotate(ao/14)}r.fillStyle=zi,r.beginPath(),r.moveTo(-1.1,0),r.lineTo(-.12,-.1),r.lineTo(0,-.83),r.lineTo(.11,-.09),r.lineTo(1.95,0),r.lineTo(.11,.09),r.lineTo(0,.83),r.lineTo(-.12,.1),r.fill()}function D(S){S.visible&&(S.visible=!1,l.push(S))}function x(){l.length=0;const S=n();e:for(const E of i.children){for(const L of S)if(L.group===E)continue e;D(E)}for(const E of S)for(const L of E.group.children)L!==E.mesh&&L!==E.bat&&!L.isBone&&D(L);const{background:_,overrideMaterial:T}=i;i.background=c,i.overrideMaterial=a,t.render(i,e),i.background=_,i.overrideMaterial=T;for(const E of l)E.visible=!0}function b(S){const _=t.domElement.clientWidth,T=t.domElement.clientHeight,E=Math.min(window.devicePixelRatio||1,1.5);(s.width!==Math.round(_*E)||s.height!==Math.round(T*E))&&(s.width=Math.round(_*E),s.height=Math.round(T*E)),s.hidden=!1,r.setTransform(E,0,0,E,0,0),r.clearRect(0,0,_,T),f.copy(h).project(e);const L=_*(1+f.x)/2,N=T*(1-f.y)/2,U=Math.min(_,T);f.copy(u).project(e);const z=Math.atan2(T*(1-f.y)/2-N,_*(1+f.x)/2-L);if(w=977,S){k(L,N,_,T,U*.23,58,"#373467",1.65),k(L,N,_,T,U*.17,32,Ks,.72),k(L,N,_,T,U*.14,44,eo,.32),r.translate(L,N),r.rotate(z),A(U*.125,.22,Ks),A(U*.125,.09,zi),I(U*.105);return}const q=Be((v-m)/(Ic[p]-m)),de=1-(1-q)**3;r.globalAlpha=1-q,p>1&&k(L,N,_,T,U*(.29+.28*de),p===3?48:26,zi,p===3?.65:.38),r.translate(L,N),r.rotate(z),r.scale(.74,1);const re=U*(.035+.115*p*de);if(A(re,.22*(1-q),Qr),A(re,.15*(1-q),p===1?zi:eo),p>1){A(re*.84,.054*(1-q),zi);for(let pe=0;pe<16;pe++){r.rotate(ao/16);const Te=re*(.86+y()*.56);r.fillStyle=pe%3?zi:Ks,r.beginPath(),r.moveTo(Te,0),r.lineTo(Te-re*.19,-re*.018),r.lineTo(Te-re*.13,re*.02),r.fill()}}r.globalAlpha=1}return{play(S,_,T,E=!1,L=!1){const N=performance.now()/1e3;return(S===3||L)&&N-g<XM&&(L=!1,S=Math.min(S,2)),(S===3||L)&&(g=N),m=S===3?WM:L?.085:0,p=S,v=0,M=E,h.copy(_),u.copy(T||_),S===4&&(o.position.set(_.x,.012,_.z),o.rotation.y=_.x*3.1),p},clear(){p=0,o.visible=!1,s.hidden=!0,document.body.classList.remove("beat")},kick(){const S=v-m;return d.shake=S>0?qM[p]*Math.sin(56*S)*Math.exp(-S*11):0,d.zoom=YM[p]*Math.exp(-Math.max(0,S)*8),d},pace:()=>!M&&p===4&&v<.55?.5:1,get floorAge(){return p===4?v:-1},get origin(){return h},render(S,_){const T=p>0&&v<m;document.body.classList.toggle("beat",T),o.visible=p===4,o.visible&&(o.material.opacity=Be((Ic[4]-v)/.35),o.scale.setScalar(1-.7*(1-Be(v/.115))**3)),T?x():t.render(i,e),p&&p!==4?b(T):s.hidden=!0,v+=M?_:S,v>=Ic[p]&&(p=0)}}}function Hd(i,e){const t={uThick:{value:0},uRise:{value:0},uTime:{value:0}},n=new Pt({side:Zt,transparent:!0,depthWrite:!1});n.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=`uniform float uThick, uRise, uTime;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  float lick = sin( position.y * 34.0 - uTime * 11.0 + position.x * 21.0 ) * sin( position.x * 29.0 + position.z * 33.0 + uTime * 7.0 );
  transformed += normalize( normal ) * uThick * ( 1.0 + 0.3 * lick );`).replace("#include <project_vertex>",`#include <project_vertex>
  float tongue = max( sin( position.x * 43.0 + uTime * 9.0 ) * sin( position.z * 39.0 - uTime * 13.0 + position.y * 11.0 ), 0.0 );
  mvPosition.xyz += ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz * uRise * tongue * tongue * smoothstep( -0.2, 0.8, normal.y );
  gl_Position = projectionMatrix * mvPosition;`)},n.customProgramCacheKey=()=>e;const s=new ql(i.geometry,n);return s.bind(i.skeleton,i.bindMatrix),s.frustumCulled=!1,s.renderOrder=9.5,s.visible=!1,i.parent.add(s),{mesh:s,material:n,u:t}}function JM(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,6,64,64,62);return t.addColorStop(0,"rgba(255,255,255,.85)"),t.addColorStop(.55,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new _s(i)}function ZM(i){const e=JM(),t=new Map,n=new qe,s=new qe(16777215);return{fit(r,o){let a=null;if(o.traverse(l=>{l.isSkinnedMesh&&l.material.isMeshToonMaterial&&(a=l)}),!a)return;const c=new pt(new Tn(1,1),new Pt({map:e,transparent:!0,depthWrite:!1,blending:Dc}));c.rotation.x=-Math.PI/2,c.visible=!1,i.add(c),t.set(r,{outer:Hd(a,"aura-outer"),inner:Hd(a,"aura-inner"),pool:c,shown:0,colour:new qe(ad[0])})},update(r,{dt:o,time:a,glow:c=0,level:l=0,risk:h=!1,still:u=!1,at:f=r.group.position,mirrored:d=!1}){const p=t.get(r);if(!p)return;p.shown+=(c-p.shown)*(1-Math.exp(-(c>p.shown?4:7)*o));const v=p.shown,m=v>.02&&r.group.visible;if(p.outer.mesh.visible=p.inner.mesh.visible=p.pool.visible=m,!m)return;p.colour.lerp(n.set(ad[l]),1-Math.exp(-6*o));const g=h?u?.5:Math.sin(a*15)>0?.95:.2:1,w=u?0:a;p.inner.u.uTime.value=w,p.inner.u.uThick.value=.006+.006*v,p.inner.u.uRise.value=.012+.018*v,p.inner.material.color.copy(p.colour).lerp(s,.35),p.inner.material.opacity=(.16+.4*v)*g,p.outer.u.uTime.value=w*.8+2,p.outer.u.uThick.value=.011+.015*v,p.outer.u.uRise.value=.018+.065*v*v,p.outer.material.color.copy(p.colour),p.outer.material.opacity=(.07+.15*v)*g,p.pool.position.set(f.x,.007,f.z),p.pool.scale.setScalar(.75+.45*v+(u?0:Math.sin(a*5)*.02)),p.pool.material.color.copy(p.colour),p.pool.material.opacity=(.12+.22*v)*g},off(){for(const r of t.values())r.shown=0,r.outer.mesh.visible=r.inner.mesh.visible=r.pool.visible=!1}}}function QM(i,e=36){const t=document.createElement("canvas");t.width=t.height=32;const n=t.getContext("2d");n.fillStyle="#e8f8ff",n.strokeStyle="#5aa8e0",n.lineWidth=4,n.beginPath(),n.arc(16,16,11,0,Math.PI*2),n.fill(),n.stroke();const s=new _s(t);s.colorSpace=kt;const r=Array.from({length:e},()=>{const a=new Ef(new Xl({map:s,transparent:!0,depthWrite:!1}));return a.visible=!1,i.add(a),{s:a,v:new V,age:9}});let o=0;return{emit(a){const c=r[o++%e],l=Math.random()*Math.PI*2;c.s.position.copy(a),c.s.position.y+=.08,c.v.set(Math.cos(l)*.55,.5+Math.random()*.5,Math.sin(l)*.4),c.age=0,c.s.visible=!0},update(a){for(const c of r)c.s.visible&&(c.age+=a,c.v.y-=4.5*a,c.s.position.addScaledVector(c.v,a),c.s.scale.set(.045,.062,1),c.s.material.opacity=1-c.age/.55,c.age>.55&&(c.s.visible=!1))},off(){for(const a of r)a.s.visible=!1}}}const vi={vikram:"Vikram",callum:"Callum",meena:"Meena",keiko:"Keiko"},$o=Object.keys(vi),Vd={clear:"High",lift:"Lob",drop:"Drop",smash:"Smash",drive:"Drive",net:"Net",block:"Soft"};async function eb(){const{scene:i,camera:e,renderer:t}=xy(!0),n=new URLSearchParams(location.search),s=["vikram","callum","keiko","meena"],r=(R,Y)=>{const oe=s.indexOf(Y);oe<0||(s[oe]=s[R],s[R]=Y)};["you","rival","partner"].forEach(R=>{const Y=n.get(R);$o.includes(Y)&&r({you:0,rival:1,partner:2}[R],Y)});let o=n.has("noob");const a=bM(Ln),c=["swipe","tap","buttons"];c.includes(n.get("controls"))&&(a.controls=n.get("controls")),c.includes(a.controls)||(a.controls=Ln?"swipe":"buttons");let l=a.controls;n.has("you")||r(0,a.you),n.has("rival")||r(1,a.opponent);let h=0,u=0,f=0;const d=Math.max(1,Math.min(30,Math.round(+n.get("to"))||11)),p=d+4,v=3;let m=!1;const g=new Map,w=(R,Y)=>{const oe=R+(Y?"-far":"");return g.has(oe)||g.set(oe,_y(i,R,Y,!Ln).then(ie=>(ie.group.rotation.y=Y?0:Math.PI,i.remove(ie.group),ie)).catch(ie=>{throw g.delete(oe),ie})),g.get(oe)};let M=[];const y=ZM(i),k=new WeakSet;async function A(R){const Y=await Promise.all(Array.from({length:R},(oe,ie)=>w(s[ie],bt[ie]>0)));for(const oe of M)i.remove(oe.group);for(const oe of Y)i.add(oe.group),k.has(oe)||(y.fit(oe,oe.group),k.add(oe));M=Y,y.off()}await A(2),await document.fonts.load("600 18px Fredoka");const I=hM(i),D=OM(i),x=BM(i),b=$M(i,e,t,()=>M);let S=null;const _=dM(e,t.domElement),T=PM(e,t.domElement),E=pM(i,e,t.domElement,{touch:Ln,target:d}),L=je();let N="watch",U,z,q=0,de=0,re=0,pe=0,Te=[0,0],W=!0,se=0;const ne=[0,0,0,0];let $=new Map,xe=0,Pe,Q=0,fe=[0,1],be=!1,ve=null,H=!1,Ne=null,_e=null,De=null,Se=null,He=!1;const Re=Iy(),O=QM(i),C=R=>M[R].group.getObjectByName("head").getWorldPosition(je()),te=()=>N!=="watch"&&!ae.on&&!$e.open,ge=["","heat-1","heat-2","heat-3"];function Me(R){const Y=R.k===0,oe=vi[s[R.k]],ie=C(R.k);R.kind==="form"?R.event==="up"?Y?(E.shout(od[R.level],ge[R.level],ie),E.tip("heat","Heating up","Clean shots build heat: harder and straighter. A mistake puts it on the line.","good",3.2)):R.level===3&&E.shout(oe+" is on fire","heat-3",ie):Y&&R.event==="lost"?E.shout("Gone cold","cool",ie):Y&&R.event==="kept"&&E.shout("Still "+od[R.level].toLowerCase(),ge[R.level],ie):R.kind==="footing"?Y?(E.shout(R.level==="off"?"Off balance":"Stretched",R.level==="off"?"bad":"warn",ie),E.tip("footing","Off balance","Hard shots stack up: yours go short and drift to the middle, with no smash. An easy one wins it back.","warn",3.6),Qe(30)):R.level==="off"&&E.shout("Off balance","warn",ie):R.kind==="legs"&&(E.shout(Y?"Legs going":oe+" is tiring","cool",ie),Y&&E.tip("legs","Legs going","Long rallies and jump smashes cost you. You recover between points, but tire faster late in a match.","warn",3.4))}function me(R,Y,oe){const ie=te(),ke=ze=>({legs:Re.legs(ze),level:Re.heat.level(ze),risk:Re.heat.owe(ze)>0}),We=(ze,Ee)=>({legs:(Re.legs(ze)+Re.legs(Ee))/2,level:Math.max(Re.heat.level(ze),Re.heat.level(Ee)),risk:!1});E.condition(ie?[ke(0),N==="doubles"?We(1,3):ke(1)]:null),M.forEach((ze,Ee)=>{const et=ie&&Ce.fx;y.update(ze,{dt:Y,time:oe/1e3,glow:et?Re.heat.glow(Ee):0,level:Re.heat.level(Ee),risk:Re.heat.owe(Ee)>0,still:document.body.classList.contains("calm"),at:At(R[Ee].pose.root,bt[Ee])}),et&&W&&Math.random()<Re.tired(Ee)*Y*5&&O.emit(C(Ee))}),O.update(Y)}const Ce={fx:a.fx,sound:!1,aids:a.aids,slow:!1,player:n.has("player")},Ie=()=>{const R=N!=="watch";_.on=R,E.on=R,T.on=!R&&Ce.player,document.body.classList.toggle("playing-view",R||Ce.player),document.body.classList.toggle("live",R)},Ue=()=>{q=U.begin,de=re=pe=0,ne.fill(0),ve=Ne=_e=Se=null,H=!1,tt("call").hidden=!0,S=null,b.clear()},Ye=()=>o?Ey:wy;function P(R){const Y=(R%Ye().length+Ye().length)%Ye().length,oe=(o?"n":"r")+Y;return $.has(oe)||$.set(oe,Ay(M.map(ie=>ie.body),Ye()[Y])),$.get(oe)}function G(R){xe=R,U=P(R),z=bd(e,{hits:[{flight:{peak:Math.max(U.peak,7.4)}}]}),Ue()}const X=R=>(R+2)%4;function j(){const R=ae.on?ae.feed():null;ae.on&&(Q=R?1:0);const Y=Q%2,oe=Te[Y]%2,ie=1-Y,ke=N==="doubles"?oe?X(fe[ie]):fe[ie]:ie;U=zy(Pe,{server:Q,receiver:ke,score:Te,condition:Re,level:m?2:o?2.2:1,skill:m?"friendly":a.level,drill:ae.on,high:R?R==="high":void 0,human:We=>We===0,armed:We=>We===0?ve:null,disguise:We=>We===0&&l!=="buttons",auto:We=>We===0&&l==="tap",timing:()=>l==="buttons"?null:{perfect:.145,good:.31,held:"plain"}}),z=bd(e,{hits:[{flight:{peak:U.peak}}],wide:Pe.wide,buttons:l==="buttons"}),Ue(),ae.on||ee()}function ee(){const[R,Y]=Te,oe=N==="doubles";if(m){R+Y===0?E.say(Ad.title,Ad.hint,"",2.8):Math.max(R,Y)===v-1&&E.say(R>Y?"Game point":Y>R?"Their game point":"Next one wins","",R>Y?"good":"warn");return}R+Y===0?E.say(Q%2?oe?"They serve":vi[s[1]]+" serves":"You serve","First to "+d+", win by two.","",2.4):R>=d-1&&Y>=d-1&&R===Y?E.say("All square","Two clear to win.","warn"):R>=d-1&&R>Y?E.say("Game point","One more wins it.","good"):Y>=d-1&&Y>R&&E.say(oe?"Their game point":"Game point to "+vi[s[1]],"Keep it in.","warn")}function we(R){ae.on||(R.mine&&R.wrong?E.tip("side","Wrong side",l==="buttons"?"Back for your backhand side, Fore for your forehand. Watch the word under the ring.":"Watch which side the shuttle is on.","bad"):R.mine&&R.grade==="plain"?E.tip("timing","Timing",l==="buttons"?"Let go as the ring closes for a faster shot.":l==="tap"?"Tap as the ring closes for a faster shot.":"Lift your finger as the ring closes.","good"):!R.mine&&R.sign>0&&R.style==="smash"&&E.tip("smashed","Smash coming","Stand your ground: just get the racket on it.","warn"))}function he(){Re.rest();const R=U.winner<0?0:1,Y=Q%2;N==="doubles"?R===Y?fe[R]=X(fe[R]):Q=Te[R]%2?X(fe[R]):fe[R]:Q=R,j()}const Ae=()=>m?Math.max(...Te)>=v:Math.max(...Te)>=p||Math.max(...Te)>=d&&Math.abs(Te[0]-Te[1])>=2;async function B(R,Y=!1){const oe=R==="doubles"?4:2;tt("loading").hidden=!1;try{await A(oe)}finally{tt("loading").hidden=!0}N=R,Te=[0,0],$=new Map,be=!1,h=u=0,m=Y,Re.reset(),y.off(),O.off(),I.lines(N==="doubles"),E.match({names:N==="doubles"?["Us","Them"]:[vi[s[0]],vi[s[1]]],target:m?v:d}),N==="watch"?G(0):(Pe=ky(M.map(ie=>ie.body),N==="doubles"),Q=0,fe=[0,1],j()),Ie()}const ae=yM({touch:Ln,pending:()=>U.pending,clock:()=>q,wide:()=>Pe.wide,armed:()=>ve,faked:()=>H,held:()=>Ne,aim:()=>On.aim(),feed:()=>{He=!1,j()},touching:()=>!!Se,serving:()=>U.waiting&&U.server===0,done(R,Y){if(be=!0,W=!1,R&&Z){Z=!1,vn();return}Z=!1,R||Y?$e.learned(R,{bonus:Y,fake:l==="swipe"&&!Y}):Bt("singles",!0)}});let Z=!1;async function ue(R=!1){Yt||(ae.start(l,R),await Bt("singles"))}const ye=()=>{var R,Y,oe;Ln&&!document.fullscreenElement&&((oe=(Y=(R=document.documentElement).requestFullscreen)==null?void 0:Y.call(R,{navigationUI:"hide"}))==null||oe.catch(()=>{}))};let Le=null;const Ge=async()=>{var R;try{(!Le||Le.released)&&(Le=await((R=navigator.wakeLock)==null?void 0:R.request("screen")))}catch{}},Qe=R=>{var Y,oe;Ln&&a.buzz&&((Y=navigator.userActivation)==null?void 0:Y.hasBeenActive)!==!1&&((oe=navigator.vibrate)==null||oe.call(navigator,R))};function ht(){r(0,a.you),a.mode==="doubles"?r(2,a.partner):r(1,a.opponent)}function Ze(){document.body.classList.toggle("calm",a.motion==="calm"),document.body.classList.toggle("big-text",a.text==="large"),Ce.fx=a.fx,Ce.aids=a.aids,Vs(tt("fx"),Ce.fx),Vs(tt("aids"),Ce.aids),Ko(Ce.sound&&Ce.fx)}const $e=AM(a,{touch:Ln,win:d,games:"../",actions:{blip:()=>qn(),play(){Et(a.sound),ye(),Ge(),ae.stop(),ht(),Bt(a.mode)},learn(){Et(a.sound),ye(),Ge(),ht(),ue()},fake(){Et(a.sound),ye(),Ge(),ht(),ue(!0)},async watch(){Et(a.sound),ae.stop(),ht(),await Bt("watch")},resume(){an()},quit(){vn()},shown(R){document.body.classList.remove("lesson")},changed(R){R==="controls"&&l!==a.controls&&(l=a.controls,ve=Ne=_e=Se=null,H=!1,ae.on&&ae.start(l)),R==="sound"&&Et(a.sound),Ze()}}});function Ct(){if(!($e.open||performance.now()-f<300)){if(N==="watch"){W=!W,rs(tt("play"),W);return}W=!1,rs(tt("play"),!1),$e.show("pause")}}function an(){f=performance.now(),$e.hide(),W=!0,rs(tt("play"),!0),Ge(),document.body.classList.toggle("lesson",ae.on)}async function vn(){Z=!1,ae.stop(),N!=="watch"&&await B("watch"),W=!0,rs(tt("play"),!0),$e.show("home")}function Ot(){Vs(tt("noob"),o),tt("noob").textContent=o?"Noob player: on":"Noob player: off",tt("you").textContent="You: "+vi[s[0]],tt("rival").textContent="Rival: "+vi[s[1]]}let Yt=!1;async function Bt(R,Y){if(!Yt){Yt=!0;try{$e.hide(),await B(R,Y),W=!0,rs(tt("play"),!0),document.body.classList.toggle("lesson",ae.on),Ot()}catch(oe){console.error(oe),$e.show("home"),tt("loading").textContent="That did not load. Try again."}Yt=!1}}document.addEventListener("visibilitychange",()=>{document.hidden&&N!=="watch"&&!$e.open&&!be&&Ct()}),tt("menubtn").onclick=()=>{$e.open||(N!=="watch"&&!be?Ct():vn())};function Et(R){Ce.sound=R,Vs(tt("sound"),R),Ko(Ce.sound&&Ce.fx)}function qn(){a.sound&&!Ce.sound&&Et(!0),zM()}tt("play").onclick=()=>{N==="watch"?(W=!W,rs(tt("play"),W)):Ct()},rs(tt("play"),!0);for(const R in Ce){const Y=tt(R);Vs(Y,Ce[R]),Y.onclick=()=>{Ce[R]=!Ce[R],Vs(Y,Ce[R]),(R==="sound"||R==="fx"||R==="aids")&&(a[R]=Ce[R],a.save()),R==="player"&&Ie(),(R==="sound"||R==="fx")&&Ko(Ce.sound&&Ce.fx)}}tt("noob").onclick=()=>{o=!o,Ot(),$=new Map,Te=[0,0],G(0)},["you","rival"].forEach((R,Y)=>tt(R).onclick=async()=>{if(Yt)return;Yt=!0;const oe=[...s];r(Y,$o[($o.indexOf(s[Y])+1)%$o.length]);try{await A(2),Ot(),$=new Map,Te=[0,0],G(0)}catch(ie){s.splice(0,4,...oe),console.error(ie)}Yt=!1});const pn=()=>N!=="watch"&&!$e.open&&W&&performance.now()-f>250,Lt=()=>{const R=U.pending;return R&&R.k===0&&!R.serve?R:null},kn=R=>R.sfx==="-bh"?"back":"fore";function oi(){const R=Lt();if(!(!Se||!R)){if(R.press||U.press(0,kn(R),Se.aim),Se.for!==R&&(Se.for=R,Se.sent=null),Se.sent!==Se.shot){Se.sent=Se.shot;const Y=U.arm(0,Se.shot);H=Y==="fake",ve=Y?"smash":Se.shot,Y==="late"&&_.grade("Too late to fake",null,{bad:!0})}U.aim(0,Se.aim)}}const On=DM({active:pn,scheme:()=>l,pause:()=>{N!=="watch"&&Ct()},start(R,Y){if(!pn())return;l==="tap"&&_.finger(Y);const oe=Lt();if(ae.on&&!oe&&!(U.waiting&&U.server===0)){He=!0;return}if(ae.on&&oe&&l==="tap"&&!ae.allow({aim:R})){He=!0;return}oe?oe.press||U.press(0,kn(oe),R):U.waiting&&U.server===0||(_e={side:null,aim:R,at:performance.now(),released:!1})},drag(R,Y,oe,ie){pn()&&(Se={for:null,sent:null,...Se,shot:R,aim:Y,from:oe,to:ie},oi())},gesture(R,Y){const oe=Se;if(Se=null,!pn())return;if(He){He=!1;return}if(U.waiting&&U.server===0){ve=R==="lob"?"lob":null,U.press(0,"fore",Y);return}const ie=Lt();if(!ie){_e&&(_e.released=!0,ve=R);return}oe&&(Se={...oe,shot:R,aim:Y},oi(),Se=null),!(ae.on&&l==="swipe"&&!ae.allow({shot:R,aim:Y}))&&(ie.press||U.press(0,kn(ie),Y),U.release(0,ie.press,Y))},press(R,Y){pn()&&(ae.on&&!(U.waiting&&U.server===0)&&(!Lt()||!ae.allow({shot:ve,aim:Y,side:R}))||(Ne=R,Lt()||U.waiting&&U.server===0?U.press(0,R,Y):_e={side:R,aim:Y,at:performance.now(),released:!1}))},release(R,Y){N!=="watch"&&(Ne===R&&(Ne=null),(_e==null?void 0:_e.side)===R&&(_e.released=!0),U.release(0,R,Y))},aim(R){N!=="watch"&&U.aim(0,R)},shot(R){if(!pn())return;const Y=Lt();if(Y&&ve==="smash"&&R==="drop"&&Y.zone==="over"){const oe=U.arm(0,"drop");if(oe==="fake"){H=!0;return}if(oe==="late"){_.grade("Too late to fake","fore",{bad:!0});return}ve="drop";return}ve=R&&ve!==R?R:null,H=!1,Y&&U.arm(0,ve)}});window.addEventListener("keydown",R=>{if(!(R.repeat||R.target.matches("input"))&&!$e.open){if(N!=="watch"){R.code==="KeyM"&&Et(!Ce.sound),R.code==="KeyH"&&tt("aids").click();return}R.code==="KeyV"&&tt("player").click(),R.code==="KeyN"&&tt("noob").click(),!R.target.matches("button,summary")&&["Space","KeyP","Escape"].includes(R.code)&&(Ct(),R.preventDefault())}}),addEventListener("gamepadconnected",()=>{E.pad(!0),E.tip("pad","Controller on","LB and RB swing. Y lob, X drop, A smash.","good",4)}),addEventListener("gamepaddisconnected",()=>E.pad(!1)),hx(R=>{if(R==="volume"&&Ko(Ce.sound&&Ce.fx),N!=="watch")return;const Y=$;try{$=new Map,G(0),Te=[0,0],tt("loading").hidden=!0}catch{return $=Y,tt("loading").textContent="Unreachable return. Previous value restored.",tt("loading").hidden=!1,setTimeout(()=>{tt("loading").hidden=!0},1800),!1}});const Ri=(R,Y,oe,ie=!1)=>{tt("call").classList.toggle("boom",ie),tt("word").textContent=R,tt("speed").textContent=Y,tt("call").classList.toggle("big",oe),tt("call").hidden=!1,se=q},Ia={perfect:"Perfect",good:"Good",plain:"OK"};function F(R){const{fx:Y}=Ce,oe=N!=="watch";if(R.kind==="form"||R.kind==="footing"||R.kind==="legs")return Me(R);if(R.kind==="note")return ae.hit(null),_.grade(R.text,Ne||"fore",{bad:!0});if(R.kind==="hit"){const ie=R.h,ke=ie.style==="smash";if(pe++,oe&&(h=Math.max(h,pe),ie.mine&&ie.style==="smash"&&(u=Math.max(u,Math.round(ie.flight.speed*3.6)))),(ie.mine||ie.i===0&&U.server===0)&&ae.hit(ie),oe)if(we(ie),ie.mine){const We=ie.name.endsWith("-bh")?"back":"fore";_.grade(ie.wrong?"Wrong side":ie.unsteady?"Off balance":ie.fake?"Fake!":Vd[ie.style]+(ae.on?"":" · "+Ia[ie.grade]),We,{bad:ie.wrong||ie.unsteady,perfect:ie.perfect||ie.fake}),Qe(ie.perfect||ie.fake?[18,40,32]:14),ve=null,H=!1}else U.server===0&&ie.i===0&&(ve=null);if(S=null,Y){const We=!oe&&ie.i===U.hits.length-1&&U.end==="miss";ke&&(de=K.stop+(ie.motion.clip.jump?K.jumpStop:0)+(ie.perfect?K.perfectExtra:0)+(We?.09:0)),VM(ie,pe);let ze=0;if(ke){const Ee=ie.jump??ie.motion.clip.jump,et=Ee&&ie.perfect?3:Ee||ie.perfect?2:1,ft=et===2&&Ee&&ie.grade==="good";ze=b.play(et,ie.start,ie.flight.landing,!1,ft),Ee&&(S=ie),ze===3?(de=Math.max(de,.205),Pc(3)):ft&&(de=Math.max(de,.14))}ie.fake?Ri("FAKE!","soft drop",!1):(ke||ie.perfect&&(!oe||ie.mine))&&Ri(ze===3?"THUNDER!":ie.perfect?"PERFECT!":ze===2?"JUMP SMASH!":"SMASH!",ke?Math.round(ie.flight.speed*3.6)+" km/h":"",!1,ze===3)}}else if(R.kind==="land"){Te[U.winner<0?0:1]++;const ie=Y&&S&&S===U.hits.at(-1)&&U.winner===S.sign;if(ie&&(b.play(4,S.flight.landing),Pc(4)),oe){Y&&zd(U.winner<0),Qe(U.winner<0?[30,50,60]:60);const ke=N==="doubles";Ri(ie?"BOOM!":U.winner<0?"POINT!":ke?"THEIR POINT":"RIVAL POINT",ie?(U.winner<0?"Point to you":"Point to them")+" · "+Math.round(S.flight.speed*3.6)+" km/h":U.why,!0,ie)}else if(Y&&zd(!U.call),U.call)Ri(U.call,U.why,!0);else{const ke=U.hits.at(-1),We=ke.style==="smash"?" · "+Math.round(ke.flight.speed*3.6)+" km/h winner":" · winner";Ri(ie?"BOOM!":"POINT!",(U.winner<0?"You":"Rival")+We,!0,ie)}}else Ri(U.call,U.why,!0)}let J=performance.now();function ce(R){var mh,gh,vh;const Y=Math.max(0,Math.min(K.maxFrame,(R-J)/1e3)),oe=W?Y:0;J=R;const{fx:ie,slow:ke,aids:We}=Ce,ze=N!=="watch";if($e.pad(),On.poll(),ze&&W){U.step(q);const ut=Lt();if(ut!==De&&(De=ut,H=!1,ut&&ut.zone==="over"&&!ae.on&&pe>1&&E.tip("high","High shuttle",l==="buttons"?Ln?"Tap Smash, then hold Back or Fore.":"Press S to load a smash, then swing.":l==="swipe"?"Drag down to smash it.":"Time it well and it is smashed for you.","good")),_e&&R-_e.at>600&&(_e=null),_e&&(ut&&!ut.press||_e.side&&U.waiting&&U.server===0)){const cn=_e.side||(ut?kn(ut):"fore");U.press(0,cn,On.aim()),ut&&l==="swipe"&&ve&&!Se&&U.arm(0,ve),_e.released&&ut&&U.release(0,cn,On.aim()),_e=null}oi()}let Ee=U.state(q),et=(ke&&!ze?K.halfSpeed:1)*K.speed*(ze?a.speed:1);const ft=m&&ze?Lt():null;ft&&!ft.press&&ft.t-q<.6&&(et*=.55),ae.on&&W&&(ae.frame(oe),et*=ae.pace(),Ee=U.state(q)),ie&&(et*=U.tempo(q)*b.pace(),ze||((mh=Ee.next)!=null&&mh.perfect&&Ee.next.motion.clip.jump&&Ee.shot.dt-Ee.age<K.slowSpan&&(et*=K.jumpSlow),Ee.shot.motion.clip.stretch&&Ee.age>0&&Ee.age<K.breath&&(et*=K.assist))),ie||(de=0,b.clear(),S=null);const Mt=W?oe+re:0;let zt=Math.max(0,Mt-de)*et;de=Math.max(0,de-Mt),W&&(re=0);let nt;for(const ut of U.events)ut.t>q-(ze?.5:-1e-9)&&(!nt||ut.t<nt.t)&&(nt=ut);if(nt&&W&&zt>=nt.t-q)if(re=Math.max(0,zt-(nt.t-q))/et,zt=Math.max(0,nt.t-q),ze){q=Math.max(q,nt.t);for(const ut of U.resolve(nt))F(ut)}else{q=nt.t+1e-8;for(const ut of U.events)Math.abs(ut.t-nt.t)<1e-8&&F(ut)}else q+=zt;if(q>=U.duration){if(!ze)G(xe+1);else if(!Ae())he();else if(!be){be=!0;const ut=Te[0]>Te[1];W=!1;const cn=N==="doubles";m?$e.learned(!1,{won:ut,score:Te[0]+" – "+Te[1],fake:l==="swipe"}):(fM(),$e.result({title:ut?cn?"Your team takes it":"You take it":cn?"They take it":vi[s[1]]+" takes it",score:Te[0]+" – "+Te[1],line:"Longest rally "+h+" shots"+(u?" · your fastest smash "+u+" km/h":""),face:s[ut?0:1]}))}}Ee=U.state(q);const{shot:Xe,age:Qt,players:lt}=Ee,mn=Xe.style==="smash"&&Qt>=0&&!Ee.over;M.forEach((ut,cn)=>{const{pose:Yn,h:Ji}=lt[cn],_h=Ji.motion.steps.land;if(ie&&Ji.motion.clip.jump&&ne[cn]<_h&&Yn.t>=_h&&HM(),ie&&W&&Yn.t>ne[cn]&&Yn.t-ne[cn]<.12){const wr=Ji.motion.steps.tracks.flat().find(xh=>xh.end>ne[cn]&&xh.end<=Yn.t);wr&&GM(wr.type==="heel"||wr.role==="brake"||wr.type==="lower"||wr.type==="split",(Yn.root.z<0?1:.5)*(Ji.motion.bounce?.3:1))}ne[cn]=Yn.t,ut.draw(Yn,ie,Ji.motion)});const Ci=ie&&mn?K.nudge*Math.sin(K.shakeFrequency*Qt)*Math.exp(-Qt*K.shakeDecay):0,Ft=lt[0],ai=Ft.pose.t-Ft.h.motion.steps.land,Tt=ie&&Ft.h.motion.clip.jump&&ai>0&&ai<.17?K.landingPunch*Math.sin(Math.PI*ai/.17)**2:0,_n=Ft.h.motion.clip.lunge&&Ft.h.motion.steps.tracks.flat().find(ut=>ut.type==="heel"),ci=_n?Ft.pose.t-_n.end:-1,gn=ie&&ci>0&&ci<.13?K.lungePunch*Math.sin(Math.PI*ci/.13)**2:0,Bn=Xe.motion.clip.jump?1:.6;let An=ie&&mn?K.zoomPunch*Bn*Math.exp(-Qt*11):0,Sr=0;if(ie&&Ee.over){const ut=ze?1:U.call?.3:1;b.floorAge<0&&(Sr=.16*ut*Math.sin(52*Ee.sinceEnd)*Math.exp(-Ee.sinceEnd*9)),An+=.07*Math.min(1,Math.max(0,Ee.sinceEnd-.25)/.9)}const dh={drive:.024,clear:.018,lift:.018,block:.012,drop:.012,net:.01}[Xe.style];ie&&dh&&Qt>=0&&!Ee.over&&(An+=dh*Math.exp(-Qt*13));const fh=b.kick();z(oe,Ft.pose,Ci*Bn+Sr-Tt-gn+fh.shake,An+fh.zoom,ie?Ee.p:null);const xs=tt("streak"),ys=ze&&ie&&!ae.on&&!Ee.over&&pe>=4?pe:0;ys!==+xs.dataset.n&&(xs.dataset.n=ys,xs.hidden=!ys,ys&&(xs.textContent="Rally "+ys,xs.classList.toggle("hot",ys>=K.gather),xs.getAnimations().forEach(ut=>{ut.cancel(),ut.play()}))),I.clear(e,t.domElement,lt[1].pose.bat.bed),I.update(zt,pe,Ee.p,ie),D(Ee,e,ie,We);const Jf=S&&U.winner===S.sign;b.floorAge>=0?x(b.floorAge,b.origin,1.25):x(ie&&Ee.over&&!Jf?Ee.sinceEnd:-1,((gh=U.hits.at(-1))==null?void 0:gh.flight.landing)??Ee.p,!ze&&U.call?.5:1),tt("count").textContent=String(pe).padStart(2,"0"),tt("score-you").textContent=Te[0],tt("score-rival").textContent=Te[1],!tt("call").classList.contains("big")&&q-se>K.callTime&&(tt("call").hidden=!0),tt("fade").style.opacity=be?0:Math.max(0,1-(q-U.begin)/.22,(q-U.duration+.22)/.22).toFixed(2),b.render(oe,Y);const Ms=!ze||Ee.over?null:Se?U.preview(0,Se.shot,Se.aim):l==="buttons"&&Lt()?U.preview(0,ve,On.aim()):null;let ph=null;if(ze){const ut=lt[0].pose,cn=At(ut.root,bt[0]);(vh=M[0].group.getObjectByName("head"))==null||vh.getWorldPosition(L);const Yn=U.pending;ph=E.you(Ee.over&&Ee.sinceEnd>2?null:{x:cn.x,z:cn.z,head:L,feet:ut.legs.map(Ji=>At(Ji.spot,bt[0])),mine:Yn?Yn.k===0:U.waiting&&U.server===0,between:Ee.over||Ee.age<0,footing:ae.on?"":Re.off(0)>=ca?"off":Re.off(0)>=ga?"stretched":""}),E.score(Te,U.server%2),E.rally(pe)}ze?_.update(Ee,{pending:U.pending,now:q,armed:ve,faked:H,held:Ne,aim:On.aim(),stick:Se,target:Ms&&{...Ms,name:H?"Fake drop":Vd[Ms.style]},goal:ae.goal(Ms==null?void 0:Ms.z),teach:ae.teach(),waiting:U.waiting&&U.server===0,scheme:l,you:ph}):T.update(Ee,U,pe,Te),me(lt,Y,R),requestAnimationFrame(ce)}G(0),Ie(),Ot(),Ze(),tt("loading").hidden=!0;const le=n.get("play");if(Z=l==="swipe"&&!le&&!n.has("learn")&&(n.has("first")||Ln&&!gM()),Z){ht(),await ue();const R=Y=>{var oe,ie;(ie=(oe=Y.target).closest)!=null&&ie.call(oe,"#pudding")||(removeEventListener("pointerup",R),Et(a.sound),ye(),Ge())};addEventListener("pointerup",R)}else n.has("learn")?await ue():["singles","doubles","watch"].includes(le)?await B(le):(await B("watch"),$e.show("home"));requestAnimationFrame(ce),window.rallyView={seek(R,Y){Y!==void 0&&Y!==xe&&G(Y),q=R,de=re=0,W=!1,se=R},fire(R){for(const Y of U.events)Y.t<=R&&F(Y)},fx(R){if(!Ce.fx||!Number.isInteger(R)||R<1||R>4)return 0;const Y=U.state(q).p.clone();R===4&&(Y.y=0);const oe=b.play(R,Y,Y.clone().multiply({x:-.5,y:0,z:-1}),!0);return Pc(oe),oe},open:B,menu:$e,shape:Re,get state(){return{mode:N,clock:q,score:[...Te],server:Q,armed:ve,faked:H,playing:W,matchOver:be,pending:U.pending&&{k:U.pending.k,t:U.pending.t,serve:!!U.pending.serve,sfx:U.pending.sfx,zone:U.pending.zone,press:U.pending.press}}},get point(){return U},get playing(){return W},get count(){return pe},info:t.info.render}}eb().catch(yy);
