(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,F=33778,I=33779,ee=35840,te=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2200,L=2201,ot=2202,st=2300,ct=2301,R=2302,lt=2303,z=2400,ut=2401,dt=2402,ft=2500,pt=2501,mt=3200,ht=3201,gt=`srgb`,_t=`srgb-linear`,vt=`linear`,yt=`srgb`,bt=7680,xt=35044,St=35048,Ct=2e3;function wt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Tt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function en(){let e=Et(`canvas`);return e.style.display=`block`,e}var tn={};function nn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function an(...e){let t=e.join(` `);t in tn||(tn[t]=!0,B(...e))}function on(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var sn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ln=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),un=1234567,dn=Math.PI/180,fn=180/Math.PI;function pn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ln[e&255]+ln[e>>8&255]+ln[e>>16&255]+ln[e>>24&255]+`-`+ln[t&255]+ln[t>>8&255]+`-`+ln[t>>16&15|64]+ln[t>>24&255]+`-`+ln[n&63|128]+ln[n>>8&255]+`-`+ln[n>>16&255]+ln[n>>24&255]+ln[r&255]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function mn(e,t){return(e%t+t)%t}function hn(e,t,n){return(1-n)*e+n*t}function gn(e){return 2**Math.floor(Math.log2(e))}function _n(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var bn={DEG2RAD:dn,RAD2DEG:fn,generateUUID:pn,clamp:H,euclideanModulo:mn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:hn,damp:function(e,t,n,r){return hn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(mn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(un=e);let t=un+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*dn},radToDeg:function(e){return e*fn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:gn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:yn,denormalize:vn},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sn.copy(this).projectOnVector(e),this.sub(Sn)}reflect(e){return this.sub(Sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sn=new W,Cn=new xn,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return an(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wn.makeScale(e,t)),this}rotate(e){return an(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wn.makeRotation(-e)),this}translate(e,t){return an(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wn=new G,Tn=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er=function(){let e={enabled:!0,workingColorSpace:_t,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_t]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rr,ir=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Et(`canvas`)),rr.width=e.width,rr.height=e.height;let t=rr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tr(t[e]/255)*255):t[e]=tr(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ar=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sr(r[t].image)):e.push(sr(r[t]))}else e=sr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ir.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var cr=0,lr=new W,ur=class e extends cn{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=pn(),this.name=``,this.source=new or(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lr).x}get height(){return this.source.getSize(lr).y}get depth(){return this.source.getSize(lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null,ur.DEFAULT_MAPPING=300,ur.DEFAULT_ANISOTROPY=1;var dr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fr=class extends cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dr(0,0,e,t),this.scissorTest=!1,this.viewport=new dr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ur({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new or(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends ur{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hr=class extends ur{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),i=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vr,e,yr)}lookAt(e,t,n){let r=this.elements;return Sr.subVectors(e,t),Sr.lengthSq()===0&&(Sr.z=1),Sr.normalize(),br.crossVectors(n,Sr),br.lengthSq()===0&&(Math.abs(n.z)===1?Sr.x+=1e-4:Sr.z+=1e-4,Sr.normalize(),br.crossVectors(n,Sr)),br.normalize(),xr.crossVectors(Sr,br),r[0]=br.x,r[4]=xr.x,r[8]=Sr.x,r[1]=br.y,r[5]=xr.y,r[9]=Sr.y,r[2]=br.z,r[6]=xr.z,r[10]=Sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(r[0],r[1],r[2]).length(),o=gr.set(r[4],r[5],r[6]).length(),s=gr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_r.copy(this);let c=1/a,l=1/o,u=1/s;return _r.elements[0]*=c,_r.elements[1]*=c,_r.elements[2]*=c,_r.elements[4]*=l,_r.elements[5]*=l,_r.elements[6]*=l,_r.elements[8]*=u,_r.elements[9]*=u,_r.elements[10]*=u,t.setFromRotationMatrix(_r),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new W,_r=new K,vr=new W(0,0,0),yr=new W(1,1,1),br=new W,xr=new W,Sr=new W,Cr=new K,wr=new xn,Tr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wr.setFromEuler(this),this.setFromQuaternion(wr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER=`XYZ`;var Er=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ei=0,ti=new W,ni=new xn,ri=new K,ii=new W,ai=new W,oi=new W,si=new xn,ci=new W(1,0,0),li=new W(0,1,0),ui=new W(0,0,1),di={type:`added`},fi={type:`removed`},pi={type:`childadded`,child:null},mi={type:`childremoved`,child:null},hi=!0,gi=!0,_i=class e extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=pn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Tr,r=new xn,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new G}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=hi,this.matrixWorldAutoUpdate=gi,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(ci,e)}rotateY(e){return this.rotateOnAxis(li,e)}rotateZ(e){return this.rotateOnAxis(ui,e)}translateOnAxis(e,t){return ti.copy(e).applyQuaternion(this.quaternion),this.position.add(ti.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ci,e)}translateY(e){return this.translateOnAxis(li,e)}translateZ(e){return this.translateOnAxis(ui,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ii.copy(e):ii.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ai,ii,this.up):ri.lookAt(ii,ai,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),ni.setFromRotationMatrix(ri),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,e,oi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,si,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return an(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){an(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return an(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){an(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gi=e}};_i.DEFAULT_UP=new W(0,1,0);var vi=class extends _i{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yi={type:`move`},bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Si={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function wi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=er.workingColorSpace){return this.r=e,this.g=t,this.b=n,er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=er.workingColorSpace){if(e=mn(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wi(i,r,e+1/3),this.g=wi(i,r,e),this.b=wi(i,r,e-1/3)}return er.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=xi[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return er.workingToColorSpace(Ti.copy(this),e),Math.round(H(Ti.r*255,0,255))*65536+Math.round(H(Ti.g*255,0,255))*256+Math.round(H(Ti.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=er.workingColorSpace){er.workingToColorSpace(Ti.copy(this),t);let n=Ti.r,r=Ti.g,i=Ti.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=er.workingColorSpace){return er.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=gt){er.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,n=Ti.g,r=Ti.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ci),Si.s===0&&(Si.h=Ci.h),Ci.s===0&&(Ci.h=Si.h);let n=hn(Si.h,Ci.h,t),r=hn(Si.s,Ci.s,t),i=hn(Si.l,Ci.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new q;q.NAMES=xi;var Ei=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ea=class extends _i{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ta=new W,na=new W,ra=new W,ia=new W,aa=new W,oa=new W,sa=new W,ca=new W,la=new W,ua=new W,da=new dr,fa=new dr,pa=new dr,ma=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ta.subVectors(e,t),r.cross(ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ta.subVectors(r,t),na.subVectors(n,t),ra.subVectors(e,t);let a=ta.dot(ta),o=ta.dot(na),s=ta.dot(ra),c=na.dot(na),l=na.dot(ra),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ia)!==null&&ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ia)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ia.x),s.addScaledVector(a,ia.y),s.addScaledVector(o,ia.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(da,i.x),a.addScaledVector(fa,i.y),a.addScaledVector(pa,i.z),a}static isFrontFacing(e,t,n,r){return ta.subVectors(n,t),na.subVectors(e,t),ta.cross(na).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),na.subVectors(this.a,this.b),ta.cross(na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;aa.subVectors(r,n),oa.subVectors(i,n),ca.subVectors(e,n);let s=aa.dot(ca),c=oa.dot(ca);if(s<=0&&c<=0)return t.copy(n);la.subVectors(e,r);let l=aa.dot(la),u=oa.dot(la);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(aa,a);ua.subVectors(e,i);let f=aa.dot(ua),p=oa.dot(ua);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ha=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_a.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_a.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_a.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_a):_a.fromBufferAttribute(r,t),_a.applyMatrix4(e.matrixWorld),this.expandByPoint(_a);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_a),_a.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),Ea.subVectors(this.max,Ta),ya.subVectors(e.a,Ta),ba.subVectors(e.b,Ta),xa.subVectors(e.c,Ta),!ro(no,ya,ba,xa,Ea)))return!1;Sa.subVectors(ba,ya),Ca.subVectors(xa,ba),wa.subVectors(ya,xa);let t=[0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,0,-wa.z,wa.y,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,wa.z,0,-wa.x,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0,-wa.y,wa.x,0];return ro(t,ya,ba,xa,Ea)?(eo.crossVectors(Sa,Ca),t=[eo.x,eo.y,eo.z],ro(t,ya,ba,xa,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_a).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_a).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ga=[new W,new W,new W,new W,new W,new W,new W,new W],_a=new W,va=new ha,ya=new W,ba=new W,xa=new W,Sa=new W,Ca=new W,wa=new W,Ta=new W,Ea=new W,eo=new W,to=new W,no=[1,0,0,0,1,0,0,0,1];function ro(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){to.fromArray(e,a);let o=i.x*Math.abs(to.x)+i.y*Math.abs(to.y)+i.z*Math.abs(to.z),s=t.dot(to),c=n.dot(to),l=r.dot(to);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var io=new W,ao=new U,oo=0,so=class extends cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:_n(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix4(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyNormalMatrix(e),this.setXYZ(t,io.x,io.y,io.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.transformDirection(e),this.setXYZ(t,io.x,io.y,io.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.round(e*t)}},co=class extends so{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lo=class extends so{constructor(e,t,n){super(new Uint32Array(e),t,n)}},uo=class extends so{constructor(e,t,n){super(new Float32Array(e),t,n)}},fo=new ha,po=new W,mo=new W,ho=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(po,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(mo)),this.expandByPoint(po.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},go=0,_o=new K,vo=new _i,yo=new W,bo=new ha,xo=new ha,So=new W,Co=new W,wo=new W,To=class e extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=pn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(wt(e)?lo:co)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _o.makeRotationFromQuaternion(e),this.applyMatrix4(_o),this}rotateX(e){return _o.makeRotationX(e),this.applyMatrix4(_o),this}rotateY(e){return _o.makeRotationY(e),this.applyMatrix4(_o),this}rotateZ(e){return _o.makeRotationZ(e),this.applyMatrix4(_o),this}translate(e,t,n){return _o.makeTranslation(e,t,n),this.applyMatrix4(_o),this}scale(e,t,n){return _o.makeScale(e,t,n),this.applyMatrix4(_o),this}lookAt(e){return vo.lookAt(e),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new uo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,bo.min),wo.addVectors(this.boundingBox.max,bo.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(bo.min),this.boundingBox.expandByPoint(bo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(bo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(bo.min,xo.min),wo.addVectors(bo.max,xo.max),bo.expandByPoint(Co),bo.expandByPoint(wo)):(bo.expandByPoint(xo.min),bo.expandByPoint(xo.max))}bo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)So.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(So));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)So.fromBufferAttribute(a,t),o&&(yo.fromBufferAttribute(e,t),So.add(yo)),r=Math.max(r,n.distanceToSquared(So))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new so(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new so(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)So.fromBufferAttribute(e,t),So.normalize(),e.setXYZ(t,So.x,So.y,So.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new so(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=xt,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function es(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ts=new W,ns=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:_n(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix4(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyNormalMatrix(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.transformDirection(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){nn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new so(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.data.array):Math.round(e*t)}},rs=new W,is=new W,as=new G,os=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rs.subVectors(n,t).cross(is.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||as.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ss=0,cs=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=pn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bt,this.stencilZFail=bt,this.stencilZPass=bt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new os().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=new W,us=new W,ds=class extends _i{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ls.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(ls);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ls.setFromMatrixPosition(e.matrixWorld),us.setFromMatrixPosition(this.matrixWorld);let n=ls.distanceTo(us)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<i&&t[r].hysteresis>0){let e=t[r].distance,i=e*(1-Math.min(t[r].hysteresis,1));n>i&&(t[r].object.visible=!0,this._transitionProgress=(n-i)/(e-i),r++)}for(;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},fs=new W,ps=new W,ms=new W,hs=new W,gs=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ps.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),hs.copy(this.origin).sub(ps);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ms),o=hs.dot(this.direction),s=-hs.dot(ms),c=hs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ps).addScaledVector(ms,d),f}intersectSphere(e,t){if(e.radius<0)return null;fs.subVectors(e.center,this.origin);let n=fs.dot(this.direction),r=fs.dot(fs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,oe=ie*re-ae*ne,se=ee*ae-te*ie,ce=ne*te-re*ee;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=I*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_s=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vs=new K,ys=new gs,bs=new ho,xs=new W,Ss=new W,Cs=new W,ws=new W,Ts=new W,Es=new W,ec=new W,tc=new U,nc=new U,rc=new U,ic=new dr,ac=new dr,oc=new W,sc=new W,cc=class extends _i{constructor(e=new To,t=new _s){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ac.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ic.fromBufferAttribute(a[e],t),o?ac.addScaledVector(ic,r):ac.addScaledVector(ic.sub(n),r))}n.add(ac)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bs.copy(n.boundingSphere),bs.applyMatrix4(i),ys.copy(e.ray).recast(e.near),bs.containsPoint(ys.origin)===!1&&(ys.intersectSphere(bs,xs)===null||ys.origin.distanceToSquared(xs)>(e.far-e.near)**2)||(vs.copy(i).invert(),ys.copy(e.ray).applyMatrix4(vs),(n.boundingBox===null||ys.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=uc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=uc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=uc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=uc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;sc.copy(s),sc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(sc);return c<n.near||c>n.far?null:{distance:c,point:sc.clone(),object:e}}function uc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Ss),e.getVertexAttribute(`position`,c,Cs),e.getVertexAttribute(`position`,l,ws);let u=lc(e,t,n,r,Ss,Cs,ws,oc);if(u){let t=new W;ma.getBarycoord(oc,Ss,Cs,ws,t),i&&(e.getVertexAttribute(`uv`,s,tc),e.getVertexAttribute(`uv`,c,nc),e.getVertexAttribute(`uv`,l,rc),u.uv=new U().addScaledVector(tc,t.x).addScaledVector(nc,t.y).addScaledVector(rc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,tc),e.getVertexAttribute(`uv1`,c,nc),e.getVertexAttribute(`uv1`,l,rc),u.uv1=new U().addScaledVector(tc,t.x).addScaledVector(nc,t.y).addScaledVector(rc,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ts),e.getVertexAttribute(`normal`,c,Es),e.getVertexAttribute(`normal`,l,ec),u.normal=new W().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};ma.getNormal(Ss,Cs,ws,n.normal),u.face=n,u.barycoord=t}return u}var dc=new dr,fc=new dr,pc=new dr,mc=new dr,hc=new dr,gc=new W,_c=new ho,vc=new K,yc=new gs,bc=class extends cc{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ha),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,gc),this.boundingBox.expandByPoint(gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ho),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,gc),this.boundingSphere.expandByPoint(gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(r),e.ray.intersectsSphere(_c)!==!1&&(vc.copy(r).invert(),yc.copy(e.ray).applyMatrix4(vc),this.boundingBox===null||yc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,yc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(hc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,hc),n.x=hc.x,n.y=hc.y,n.z=hc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;fc.fromBufferAttribute(r.attributes.skinIndex,e),pc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(dc.copy(t),t.set(0,0,0,0)):(dc.set(t.x,t.y,t.z,1),t.set(0,0,0)),dc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=pc.getComponent(e);if(r!==0){let i=fc.getComponent(e);mc.copy(dc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(mc,r)}}return t.isVector4&&(t.w=dc.w),t.applyMatrix4(this.bindMatrixInverse)}},xc=class extends _i{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Sc=class extends ur{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cc=new K,wc=new K,Tc=class e{constructor(e=[],t=[]){this.uuid=pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:wc;Cc.multiplyMatrices(i,t[r]),Cc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new xc),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ec=class extends so{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},el=new K,tl=new K,nl=[],rl=new ha,il=new K,al=new cc,ol=new ho,sl=class extends cc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,il)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ha),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,el),rl.copy(e.boundingBox).applyMatrix4(el),this.boundingBox.union(rl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,el),ol.copy(e.boundingSphere).applyMatrix4(el),this.boundingSphere.union(ol)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(al.geometry=this.geometry,al.material=this.material,al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(n),e.ray.intersectsSphere(ol)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,el),tl.multiplyMatrices(n,el),al.matrixWorld=tl,al.raycast(e,nl);for(let e=0,n=nl.length;e<n;e++){let n=nl[e];n.instanceId=i,n.object=this,t.push(n)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cl=new ho,ll=new U(.5,.5),ul=new W,dl=class{constructor(e=new os,t=new os,n=new os,r=new os,i=new os,a=new os){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ct,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cl)}intersectsSprite(e){return cl.center.set(0,0,0),cl.radius=.7071067811865476+ll.distanceTo(e.center),cl.applyMatrix4(e.matrixWorld),this.intersectsSphere(cl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ul.x=r.normal.x>0?e.max.x:e.min.x,ul.y=r.normal.y>0?e.max.y:e.min.y,ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fl=new K,pl=class e{constructor(){this.coordinateSystem=Ct,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new dl),n[e].setFromProjectionMatrix(fl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ml=class extends cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hl=new W,gl=new W,_l=new K,vl=new gs,yl=new ho,bl=new W,xl=new W,Sl=class extends _i{constructor(e=new To,t=new ml){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)hl.fromBufferAttribute(t,e-1),gl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=hl.distanceTo(gl);e.setAttribute(`lineDistance`,new uo(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),yl.radius+=i,e.ray.intersectsSphere(yl)===!1)return;_l.copy(r).invert(),vl.copy(e.ray).applyMatrix4(_l);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Cl(this,e,vl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Cl(this,e,vl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Cl(this,e,vl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Cl(this,e,vl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(hl.fromBufferAttribute(s,i),gl.fromBufferAttribute(s,a),n.distanceSqToSegment(hl,gl,bl,xl)>r)return;bl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(bl);if(!(c<t.near||c>t.far))return{distance:c,point:xl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var wl=new W,Tl=new W,El=class extends Sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)wl.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+wl.distanceTo(Tl);e.setAttribute(`lineDistance`,new uo(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},eu=class extends Sl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},tu=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new K,ru=new gs,iu=new ho,au=new W,ou=class extends _i{constructor(e=new To,t=new tu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(r),iu.radius+=i,e.ray.intersectsSphere(iu)===!1)return;nu.copy(r).invert(),ru.copy(e.ray).applyMatrix4(nu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);au.fromBufferAttribute(l,n),su(au,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)au.fromBufferAttribute(l,a),su(au,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function su(e,t,n,r,i,a,o){let s=ru.distanceSqToPoint(e);if(s<n){let n=new W;ru.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cu=class extends ur{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lu=class extends ur{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uu=class extends lu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},du=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fu=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new uo(c,3)),this.setAttribute(`normal`,new uo(l,3)),this.setAttribute(`uv`,new uo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pu=class e extends To{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new uo(a,3)),this.setAttribute(`normal`,new uo(o,3)),this.setAttribute(`uv`,new uo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mu=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new uo(u,3)),this.setAttribute(`normal`,new uo(d,3)),this.setAttribute(`uv`,new uo(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hu=class e extends To{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new uo(i,3)),this.setAttribute(`normal`,new uo(i.slice(),3)),this.setAttribute(`uv`,new uo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},gu=class e extends hu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_u=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vu=class e extends To{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new uo(s,3)),this.setAttribute(`normal`,new uo(c,3)),this.setAttribute(`uv`,new uo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},yu=class e extends To{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bu=class e extends To{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new uo(c,3)),this.setAttribute(`normal`,new uo(l,3)),this.setAttribute(`uv`,new uo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function xu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Cu(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Cu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Su(e){let t={};for(let n=0;n<e.length;n++){let r=xu(e[n]);for(let e in r)t[e]=r[e]}return t}function Cu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Tu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:er.workingColorSpace}var Eu={clone:xu,merge:Su},ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nd=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xu(e.uniforms),this.uniformsGroups=wu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rd=class extends nd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},id=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ad=class extends id{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return an(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){an(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},od=class extends cs{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new q(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sd=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cd=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ld(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ud(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function dd(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function fd(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function pd(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var md=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hd=class extends md{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:z,endingEnd:z}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gd=class extends md{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_d=class extends md{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vd=class extends md{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xd(n,t,g,y,r);i[p]=yd(x,o,_,b,m)}return i}};function yd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function bd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=yd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=bd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Sd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ld(t,this.TimeBufferType),this.values=ld(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ld(e.times,Array),values:ld(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ud(e.settings)&&(n.settings={inTangents:ld(e.settings.inTangents,Array),outTangents:ld(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case R:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return R;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ud(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ud(this.settings)&&(wd(this.settings.inTangents,e),wd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Tt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===R,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ud(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function wd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Sd.prototype.ValueTypeName=``,Sd.prototype.TimeBufferType=Float32Array,Sd.prototype.ValueBufferType=Float32Array,Sd.prototype.DefaultInterpolation=ct;var Td=class extends Sd{constructor(e,t,n){super(e,t,n)}};Td.prototype.ValueTypeName=`bool`,Td.prototype.ValueBufferType=Array,Td.prototype.DefaultInterpolation=st,Td.prototype.InterpolantFactoryMethodLinear=void 0,Td.prototype.InterpolantFactoryMethodSmooth=void 0;var Ed=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}};Ed.prototype.ValueTypeName=`color`;var ef=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}};ef.prototype.ValueTypeName=`number`;var tf=class extends md{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xn.slerpFlat(i,0,a,c-o,a,c,s);return i}},nf=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tf(this.times,this.values,this.getValueSize(),e)}};nf.prototype.ValueTypeName=`quaternion`,nf.prototype.InterpolantFactoryMethodSmooth=void 0;var rf=class extends Sd{constructor(e,t,n){super(e,t,n)}};rf.prototype.ValueTypeName=`string`,rf.prototype.ValueBufferType=Array,rf.prototype.DefaultInterpolation=st,rf.prototype.InterpolantFactoryMethodLinear=void 0,rf.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}};af.prototype.ValueTypeName=`vector`;var of=class{constructor(e=``,t=-1,n=[],r=ft){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(cf(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Sd.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=dd(o);o=fd(o,1,c),s=fd(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new ef(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sf(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return ef;case`vector`:case`vector2`:case`vector3`:case`vector4`:return af;case`color`:return Ed;case`quaternion`:return nf;case`bool`:case`boolean`:return Td;case`string`:return rf}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function cf(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=sf(e.type),n;if(e.times===void 0){let t=[],n=[];pd(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),ud(e.settings)&&(n.settings={inTangents:ld(e.settings.inTangents,Float32Array),outTangents:ld(e.settings.outTangents,Float32Array)}),n}var lf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(uf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!uf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function uf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var df=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ff=class{constructor(e){this.manager=e===void 0?df:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ff.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var pf={},mf=class extends Error{constructor(e,t){super(e),this.response=t}},hf=class extends ff{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=lf.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(pf[e]!==void 0){pf[e].push({onLoad:t,onProgress:n,onError:r});return}pf[e]=[],pf[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=pf[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new mf(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{lf.add(`file:${e}`,t);let n=pf[e];delete pf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=pf[e];if(n===void 0)throw this.manager.itemError(e),t;delete pf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},gf=new WeakMap,_f=class extends ff{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=lf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=gf.get(a);e===void 0&&(e=[],gf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Et(`img`);function s(){l(),t&&t(this);let n=gf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}gf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),lf.remove(`image:${e}`);let n=gf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}gf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),lf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},vf=class extends ff{constructor(e){super(e)}load(e,t,n,r){let i=new ur,a=new _f(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},yf=class extends _i{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bf=class extends yf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xf=new K,Sf=new W,Cf=new W,wf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new dr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),Cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tf=new W,Ef=new xn,ep=new W,tp=class extends _i{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=Ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tf,Ef,ep),ep.x===1&&ep.y===1&&ep.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tf,Ef,ep.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tf,Ef,ep),ep.x===1&&ep.y===1&&ep.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tf,Ef,ep.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},np=new W,rp=new U,ip=new U,ap=class extends tp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fn*2*Math.atan(Math.tan(dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){np.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(np.x,np.y).multiplyScalar(-e/np.z),np.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(np.x,np.y).multiplyScalar(-e/np.z)}getViewSize(e,t){return this.getViewBounds(e,rp,ip),t.subVectors(ip,rp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},op=class extends wf{constructor(){super(new ap(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sp=class extends yf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new op}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cp=class extends wf{constructor(){super(new ap(90,1,.5,500)),this.isPointLightShadow=!0}},lp=class extends yf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new cp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},up=class extends tp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dp=class extends wf{constructor(){super(new up(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fp=class extends yf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.shadow=new dp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},pp=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},mp=class extends To{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hp=new WeakMap,gp=class extends ff{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=lf.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{hp.has(a)===!0?(r&&r(hp.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return lf.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),hp.set(s,t),lf.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});lf.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_p=-90,vp=1,yp=class extends _i{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ap(_p,vp,e,t);r.layers=this.layers,this.add(r);let i=new ap(_p,vp,e,t);i.layers=this.layers,this.add(i);let a=new ap(_p,vp,e,t);a.layers=this.layers,this.add(a);let o=new ap(_p,vp,e,t);o.layers=this.layers,this.add(o);let s=new ap(_p,vp,e,t);s.layers=this.layers,this.add(s);let c=new ap(_p,vp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bp=class extends ap{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xp=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){xn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;xn.multiplyQuaternionsFlat(e,a,e,t,e,n),xn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Sp=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cp=`[^\\[\\]\\.:\\/]`,wp=`((?:WC+[\\/:])*)`.replace(`WC`,Cp),Tp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cp),Ep=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cp),em=RegExp(`^`+wp+`([^\\[\\]:\\/]+)?`+Tp+Ep+`$`),tm=[`material`,`materials`,`bones`,`map`],nm=[`__proto__`,`constructor`,`prototype`],rm=class{constructor(e,t,n){let r=n||im.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},im=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sp,``)}static parseTrackName(e){let t=em.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(nm.includes(r)||nm.includes(n.objectIndex)||nm.includes(i)||nm.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};im.Composite=rm,im.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},im.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},im.prototype.GetterByBindingType=[im.prototype._getValue_direct,im.prototype._getValue_array,im.prototype._getValue_arrayElement,im.prototype._getValue_toArray],im.prototype.SetterByBindingTypeAndVersioning=[[im.prototype._setValue_direct,im.prototype._setValue_direct_setNeedsUpdate,im.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[im.prototype._setValue_array,im.prototype._setValue_array_setNeedsUpdate,im.prototype._setValue_array_setMatrixWorldNeedsUpdate],[im.prototype._setValue_arrayElement,im.prototype._setValue_arrayElement_setNeedsUpdate,im.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[im.prototype._setValue_fromArray,im.prototype._setValue_fromArray_setNeedsUpdate,im.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var am=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:z,endingEnd:z};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=L,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case pt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case ft:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===ot;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=ut,r.endingEnd=ut):(r.endingStart=e?this.zeroSlopeAtStart?ut:z:dt,r.endingEnd=t?this.zeroSlopeAtEnd?ut:z:dt),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},om=new Float32Array(1),sm=class extends cn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new xp(im.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new gd(new Float32Array(2),new Float32Array(2),1,om),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?of.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?ft:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new am(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?of.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var cm=new U,lm=class{constructor(e=new U(1/0,1/0),t=new U(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},um=new W,dm=new W,fm=new W,pm=new W,mm=new W,hm=new W,gm=new W,_m=class{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){um.subVectors(e,this.start),dm.subVectors(this.end,this.start);let n=dm.dot(dm);if(n===0)return 0;let r=dm.dot(um)/n;return t&&(r=H(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=hm,n=gm){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;fm.subVectors(c,o),pm.subVectors(l,s),mm.subVectors(o,s);let u=fm.dot(fm),d=pm.dot(pm),f=pm.dot(mm);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=H(a,0,1);else{let e=fm.dot(mm);if(d<=r)a=0,i=H(-e/u,0,1);else{let t=fm.dot(pm),n=u*d-t*t;i=n===0?0:H((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=H(-e/u,0,1)):a>1&&(a=1,i=H((t-e)/u,0,1))}}return t.copy(o).addScaledVector(fm,i),n.copy(s).addScaledVector(pm,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},vm=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function ym(e){Math.abs(e)>65504&&B(`DataUtils.toHalfFloat(): Value out of range.`),e=H(e,-65504,65504),vm.floatView[0]=e;let t=vm.uint32View[0],n=t>>23&511;return vm.baseTable[n]+((t&8388607)>>vm.shiftTable[n])}function bm(e){let t=e>>10;return vm.uint32View[0]=vm.mantissaTable[vm.offsetTable[t]+(e&1023)]+vm.exponentTable[t],vm.floatView[0]}var xm=class{static toHalfFloat(e){return ym(e)}static fromHalfFloat(e){return bm(e)}};function Sm(e,t,n,r){let i=Cm(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case re:return Math.max(e,16)*Math.max(t,8)/4;case ee:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Cm(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function wm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Tm(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Em={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},eh=class extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fu(5,5,5),i=new nd({name:`CubemapFromEquirect`,uniforms:xu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new cc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new yp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},th=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yp(1,10,null),this._boxMesh=new cc(new fu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ih(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nh(e,t,n){return new eh(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:_t,depthBuffer:n})}function rh(e,t,n){return new nd({name:e,uniforms:t,vertexShader:Em.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ih(e){return rh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ah(e){return rh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var oh=256,sh=256,ch=512,lh=class{constructor(e){this._cubeMapGenerator=new th(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gn(6/i),16),oh),o=Math.min(2*a,sh),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nh(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uh());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gn(n),sh),ch);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function uh(){return rh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var J={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},dh={basic:{uniforms:Su([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Em.meshbasic_vert,fragmentShader:Em.meshbasic_frag},lambert:{uniforms:Su([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Em.meshlambert_vert,fragmentShader:Em.meshlambert_frag},phong:{uniforms:Su([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Em.meshphong_vert,fragmentShader:Em.meshphong_frag},standard:{uniforms:Su([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Em.meshphysical_vert,fragmentShader:Em.meshphysical_frag},toon:{uniforms:Su([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new q(0)}}]),vertexShader:Em.meshtoon_vert,fragmentShader:Em.meshtoon_frag},matcap:{uniforms:Su([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Em.meshmatcap_vert,fragmentShader:Em.meshmatcap_frag},points:{uniforms:Su([J.points,J.fog]),vertexShader:Em.points_vert,fragmentShader:Em.points_frag},dashed:{uniforms:Su([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Em.linedashed_vert,fragmentShader:Em.linedashed_frag},depth:{uniforms:Su([J.common,J.displacementmap]),vertexShader:Em.depth_vert,fragmentShader:Em.depth_frag},normal:{uniforms:Su([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Em.meshnormal_vert,fragmentShader:Em.meshnormal_frag},sprite:{uniforms:Su([J.sprite,J.fog]),vertexShader:Em.sprite_vert,fragmentShader:Em.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Em.background_vert,fragmentShader:Em.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:Em.backgroundCube_vert,fragmentShader:Em.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Em.cube_vert,fragmentShader:Em.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Em.equirect_vert,fragmentShader:Em.equirect_frag},distance:{uniforms:Su([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Em.distance_vert,fragmentShader:Em.distance_frag},shadow:{uniforms:Su([J.lights,J.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Em.shadow_vert,fragmentShader:Em.shadow_frag}};dh.physical={uniforms:Su([dh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:Em.meshphysical_vert,fragmentShader:Em.meshphysical_frag};var fh={r:0,b:0,g:0},ph=new K,mh=new G;mh.set(-1,0,0,0,1,0,0,0,1);function hh(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new lh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(fh,Tu(e)),n.buffers.color.setClear(fh.r,fh.g,fh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new cc(new fu(1,1,1),new nd({name:`BackgroundCubeMaterial`,uniforms:xu(dh.backgroundCube.uniforms),vertexShader:dh.backgroundCube.vertexShader,fragmentShader:dh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ph.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mh),l.material.toneMapped=er.getTransfer(i.colorSpace)!==yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new cc(new _u(2,2),new nd({name:`BackgroundMaterial`,uniforms:xu(dh.background.uniforms),vertexShader:dh.background.vertexShader,fragmentShader:dh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=er.getTransfer(i.colorSpace)!==yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function gh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function _h(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function yh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new os,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bh=256,xh=3,Sh=20,Ch=256,wh=16,Th=3,Eh=new W,eg=new q,tg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new th(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Eh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(eg));let h=new yp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bh,gn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nh(e,!1,!1),n=Math.log2(e)-xh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=rg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Th)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ch*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ig());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ng(){return rh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ch}u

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
	`)}function rg(){return rh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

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
	`)}function ig(){return rh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sh}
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
	`)}function ag(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new eh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new tg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new tg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function og(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&an(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lo:co)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function cg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function ug(e,t,n){let r=new WeakMap,i=new dr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new mr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new U(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function dg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pg(e,t,n,r,i,a){let o=new pr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new To;u.setAttribute(`position`,new uo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new uo([0,2,0,0,2,0],2));let d=new rd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new cc(u,d),p=new up(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new pr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new pr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new lu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},er.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mg=new ur,hg=new lu(1,1),gg=new uu(1),_g=new mr,vg=new hr,yg=new cu,bg=[],xg=[],Sg=new Float32Array(16),Cg=new Float32Array(9),wg=new Float32Array(4);function Tg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bg[i];if(a===void 0&&(a=new Float32Array(i),bg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Eg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function e_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function t_(e,t){let n=xg[t];n===void 0&&(n=new Int32Array(t),xg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function n_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function r_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eg(n,t))return;e.uniform2fv(this.addr,t),e_(n,t)}}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Eg(n,t))return;e.uniform3fv(this.addr,t),e_(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eg(n,t))return;e.uniform4fv(this.addr,t),e_(n,t)}}function o_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),e_(n,t)}else{if(Eg(n,r))return;wg.set(r),e.uniformMatrix2fv(this.addr,!1,wg),e_(n,r)}}function s_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),e_(n,t)}else{if(Eg(n,r))return;Cg.set(r),e.uniformMatrix3fv(this.addr,!1,Cg),e_(n,r)}}function c_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),e_(n,t)}else{if(Eg(n,r))return;Sg.set(r),e.uniformMatrix4fv(this.addr,!1,Sg),e_(n,r)}}function l_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function u_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eg(n,t))return;e.uniform2iv(this.addr,t),e_(n,t)}}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Eg(n,t))return;e.uniform3iv(this.addr,t),e_(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eg(n,t))return;e.uniform4iv(this.addr,t),e_(n,t)}}function p_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eg(n,t))return;e.uniform2uiv(this.addr,t),e_(n,t)}}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Eg(n,t))return;e.uniform3uiv(this.addr,t),e_(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eg(n,t))return;e.uniform4uiv(this.addr,t),e_(n,t)}}function __(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function v_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?__(hg):mg,n.setTexture2D(t||a,i)}function y_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vg,i)}function b_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?__(gg):yg,n.setTextureCube(t||a,i)}function x_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_g,i)}function S_(e){switch(e){case 5126:return n_;case 35664:return r_;case 35665:return i_;case 35666:return a_;case 35674:return o_;case 35675:return s_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return h_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return x_}}function C_(e,t){e.uniform1fv(this.addr,t)}function w_(e,t){let n=Tg(t,this.size,2);e.uniform2fv(this.addr,n)}function T_(e,t){let n=Tg(t,this.size,3);e.uniform3fv(this.addr,n)}function E_(e,t){let n=Tg(t,this.size,4);e.uniform4fv(this.addr,n)}function e1(e,t){let n=Tg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function t1(e,t){let n=Tg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n1(e,t){let n=Tg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function r1(e,t){e.uniform1iv(this.addr,t)}function i1(e,t){e.uniform2iv(this.addr,t)}function a1(e,t){e.uniform3iv(this.addr,t)}function o1(e,t){e.uniform4iv(this.addr,t)}function s1(e,t){e.uniform1uiv(this.addr,t)}function c1(e,t){e.uniform2uiv(this.addr,t)}function l1(e,t){e.uniform3uiv(this.addr,t)}function u1(e,t){e.uniform4uiv(this.addr,t)}function d1(e,t,n){let r=this.cache,i=t.length,a=t_(n,i),o;Eg(r,a)||(e.uniform1iv(this.addr,a),e_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?__(hg):mg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function f1(e,t,n){let r=this.cache,i=t.length,a=t_(n,i);Eg(r,a)||(e.uniform1iv(this.addr,a),e_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vg,a[e])}function p1(e,t,n){let r=this.cache,i=t.length,a=t_(n,i),o;Eg(r,a)||(e.uniform1iv(this.addr,a),e_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?__(gg):yg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function m1(e,t,n){let r=this.cache,i=t.length,a=t_(n,i);Eg(r,a)||(e.uniform1iv(this.addr,a),e_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_g,a[e])}function h1(e){switch(e){case 5126:return C_;case 35664:return w_;case 35665:return T_;case 35666:return E_;case 35674:return e1;case 35675:return t1;case 35676:return n1;case 5124:case 35670:return r1;case 35667:case 35671:return i1;case 35668:case 35672:return a1;case 35669:case 35673:return o1;case 5125:return s1;case 36294:return c1;case 36295:return l1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}var g1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S_(t.type)}},_1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h1(t.type)}},v1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},y1=/(\w+)(\])?(\[|\.)?/g;function b1(e,t){e.seq.push(t),e.map[t.id]=t}function x1(e,t,n){let r=e.name,i=r.length;for(y1.lastIndex=0;;){let a=y1.exec(r),o=y1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){b1(n,l===void 0?new g1(s,e,t):new _1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new v1(s),b1(n,e)),n=e}}}var S1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);x1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function C1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var w1=37297,T1=0;function E1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var e0=new G;function t0(e){er._getMatrix(e0,er.workingColorSpace,e);let t=`mat3( ${e0.elements.map(e=>e.toFixed(4))} )`;switch(er.getTransfer(e)){case vt:return[t,`LinearTransferOETF`];case yt:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function n0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+E1(e.getShaderSource(t),r)}return i}var r0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i0=new W;function a0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function o0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function s0(e){return e!==``}function c0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function l0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function d0(e){return e.replace(u0,f0)}function f0(e,t){let n=Em[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return d0(n)}var p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m0(e){return e.replace(p0,h0)}function h0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var _0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},v0={302:`ENVMAP_MODE_REFRACTION`},y0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function b0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:v0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:y0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(s0).join(`
`),p=a0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s0).join(`
`)).length>0&&(g+=`
`)):(h=[g0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(s0).join(`
`),g=[g0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Em.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r0[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Em.colorspace_pars_fragment,function(e,t){let n=t0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(er.getLuminanceCoefficients(i0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i0.x.toFixed(4)}, ${i0.y.toFixed(4)}, ${i0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(s0).join(`
`)),o=d0(o),o=c0(o,n),o=l0(o,n),s=d0(s),s=c0(s,n),s=l0(s,n),o=m0(o),s=m0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=C1(i,i.VERTEX_SHADER,v),x=C1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n0(i,b,`vertex`),n=n0(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new S1(i,m),w=o0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,w1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=T1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var x0=0,S0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new C0(e),t.set(e,n)),n}},C0=class{constructor(e){this.id=x0++,this.code=e,this.usedTimes=0}};function w0(e,t,n,r,i,a){let o=new Er,s=new S0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=dh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,te=ee&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,L=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,R=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(R=e.toneMapping);let lt=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,z={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:te,envMapMaxLod:te?lt.length-1:null,envMapSize:te?lt[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dh[t];n=Eu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new b0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function T0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function E0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ev(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||E0),r.length>1&&r.sort(t||ev),i.length>1&&i.sort(t||ev)}}}function nv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new tv,e.set(t,[i])):n>=r.length?(i=new tv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function rv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function iv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var av=0;function ov(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sv(e){let t=new rv,n=iv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new K,o=new K;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ov);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=av++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function cv(e){let t=new sv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function lv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cv(e),t.set(n,[a])):r>=i.length?(a=new cv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],pv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],mv=new K,hv=new W,gv=new W;function _v(e,t,n){let r=new dl,a=new U,o=new U,c=new dr,l=new sd,u=new cd,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new nd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:uv,fragmentShader:dv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new To;y.setAttribute(`position`,new so(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new cc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new pr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new lu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new eh(a.x),p.map.depthTexture=new uu(a.x,h)):(p.map=new pr(a.x,a.y),p.map.depthTexture=new lu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hv.setFromMatrixPosition(d.matrixWorld),e.position.copy(hv),gv.copy(e.position),gv.add(fv[t]),e.up.copy(pv[t]),e.lookAt(gv),e.updateMatrixWorld(),n.makeTranslation(-hv.x,-hv.y,-hv.z),mv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(mv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new pr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vv(e,t){let n=new function(){let t=!1,n=new dr,r=null,i=new dr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new dr().fromArray(F),te=new dr().fromArray(I);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ie(e.CULL_FACE),ce(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function yv(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Et(`canvas`)}function O(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?vt:er.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,ee),I(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,te),I(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function oe(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ne(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ue(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ye(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let de={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},fe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&an(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,de[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,de[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,de[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,fe[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,fe[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,pe[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ce(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ge(r.start,n.width,4),c=ge(t.start,n.width,4);r.start<=i+1&&s===c&&ge(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ve(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=he(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=er.getPrimaries(er.workingColorSpace),r=n.colorSpace===``?null:er.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=O(n.image,!1,p.maxTextureSize);c=et(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=M(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);me(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=P(n,c);if(n.isDepthTexture)f=N(n.format===D,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&_e(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=Sm(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=Sm(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=tt(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=tt(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ye(t,n,r){if(n.image.length!==6)return;let i=he(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=er.getPrimaries(er.workingColorSpace),s=n.colorSpace===``?null:er.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=et(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h),C;if(me(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=N(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=tt(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Te(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);Ee(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?ue(n.depthTexture,0):le(n.depthTexture,0);let s=a.__webglTexture,c=Te(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Se(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(n.__webglFramebuffer[0],t,0):Se(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),xe(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(p.maxSamples,e.samples)}function Ee(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=se;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=le,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ve(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ve(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=ue,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&be(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,te),F(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ee(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),me(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)be(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else be(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),me(s,i),be(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),me(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)be(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else be(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function bv(e,t){return{convert:function(n,r=``){let i,a=er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`,Cv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new du(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nd({vertexShader:xv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cc(new _u(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wv=class extends cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Cv,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new U,k=null,A=null,j=new ap;j.viewport=new dr;let M=new ap;M.viewport=new dr;let N=[j,M],P=new bp,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getHandSpace()};function ee(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new pr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new lu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new pr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;re(P,i);for(let e=0;e<a.length;e++)re(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,P,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new wm;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new ap,o.layers.enable(n),o.viewport=new dr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new du,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Tv=new K,Ev=new G;Ev.set(-1,0,0,0,1,0,0,0,1);function ey(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ev),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Tu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function ty(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ry=null;function iy(){return ry===null&&(ry=new Sc(ny,16,16,A,_),ry.name=`DFG_LUT`,ry.minFilter=s,ry.magFilter=s,ry.wrapS=n,ry.wrapT=n,ry.generateMipmaps=!1,ry.needsUpdate=!0),ry}var ay=class{constructor(e={}){let{canvas:t=en(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([M,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,A=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ee=!1,te=null,ne=null,re=null,ie=null;this._outputColorSpace=gt;let ae=0,oe=0,se=null,ce=-1,le=null,ue=new dr,de=new dr,fe=null,pe=new q(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new dr(0,0,he,ge),xe=new dr(0,0,he,ge),Se=!1,Ce=new dl,we=new pl,Te=!1,Ee=!1,et=new K,tt=new W,nt=new dr,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return se===null?_e:1}let L=n;function ot(e,n){return t.getContext(e,n)}let st,ct,R,lt,z,ut,dt,ft,pt,mt,ht,_t,vt,yt,bt,xt,St,wt,Tt,Et,tn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),L===null){let t=`webgl2`;if((L=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),V(`WebGLRenderer: `+e.message),e}function sn(){st=new og(L),st.init(),tn=new bv(L,st),ct=new vh(L,st,e,tn),R=new vv(L,st),ct.reversedDepthBuffer&&m&&R.buffers.depth.setReversed(!0),ne=L.createFramebuffer(),re=L.createFramebuffer(),ie=L.createFramebuffer(),lt=new lg(L),z=new T0,ut=new yv(L,st,R,z,ct,tn,lt),dt=new ag(I),ft=new Tm(L),rn=new gh(L,ft),pt=new sg(L,ft,lt,rn),mt=new dg(L,pt,ft,rn,lt),wt=new ug(L,ct,ut),bt=new yh(z),ht=new w0(I,dt,st,ct,rn,bt),_t=new ey(I,z),vt=new nv,yt=new lv(st),St=new hh(I,dt,R,mt,x,s),xt=new _v(I,mt,ct),an=new ty(L,lt,ct,R),Tt=new _h(L,st,lt),Et=new cg(L,st,lt),lt.programs=ht.programs,I.capabilities=ct,I.extensions=st,I.properties=z,I.renderLists=vt,I.shadowMap=xt,I.state=R,I.info=lt}S!==1009&&(F=new pg(S,t.width,t.height,o,r,i));let cn=new wv(I,L);this.xr=cn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){cn.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(se!==null){let t=se.texture.format;e=C.has(t)}if(e){let e=se.texture.type,t=w.has(e),n=St.getClearColor(),r=St.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),te=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),F!==null&&F.dispose(),St.dispose(),vt.dispose(),yt.dispose(),ut.dispose(),z.dispose(),dt.dispose(),mt.dispose(),pt.dispose(),rn.dispose(),an.dispose(),ht.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,mn),cn.removeEventListener(`sessionend`,hn),gn.stop()};function ln(e){e.preventDefault(),nn(`WebGLRenderer: Context Lost.`),ee=!0}function un(){nn(`WebGLRenderer: Context Restored.`),ee=!1;let e=lt.autoReset,t=xt.enabled,n=xt.autoUpdate,r=xt.needsUpdate,i=xt.type;sn(),lt.autoReset=e,xt.enabled=t,xt.autoUpdate=n,xt.needsUpdate=r,xt.type=i}function dn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){ht.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ht.releaseShaderCache(e)})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tn(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=Tt;if(c!==null&&(h=ft.get(c),(g=Et).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*at()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*at()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ft.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pn(e,t,n,r){te!==null&&e.isNodeMaterial&&te.setObject(r,e),Te===!0&&bt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),te!==null&&te.renderStart(e,t,n),A=yt.get(n),A.init(t),P.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),te!==null&&te.updateLights(A.state.lightsArray),Ee=this.localClippingEnabled,(Te=bt.init(this.clippingPlanes,Ee))===!0&&bt.setGlobalState(this.clippingPlanes,t),te!==null&&xt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),A=P.pop(),te!==null&&te.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let H=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new wm;gn.setAnimationLoop(function(e){H&&H(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){H=e,cn.setAnimationLoop(e),e===null?gn.stop():gn.start()},cn.addEventListener(`sessionstart`,mn),cn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;te!==null&&te.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=F!==null&&(se===null||n)&&F.begin(I,se);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,se),A=yt.get(e,P.length),A.init(t),A.state.textureUnits=ut.getTextureUnits(),P.push(A),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,Ct,t.reversedDepth),Ee=this.localClippingEnabled,Te=bt.init(this.clippingPlanes,Ee),O=vt.get(e,N.length),O.init(),N.push(O),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,I.sortObjects)}_n(e,t,0,I.sortObjects),O.finish(),te!==null&&te.updateLights(A.state.lightsArray),I.sortObjects===!0&&O.sort(ve,ye),(it=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&St.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&bt.beginShadows();let i=A.state.shadowsArray;if(xt.render(i,e,t),Te===!0&&bt.endShadows(),(r&&F.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);it&&St.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(O,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),it&&St.render(e),vn(O,e,t)}se!==null&&oe===0&&(ut.updateMultisampleRenderTarget(se),ut.updateRenderTargetMipmap(se)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),rn.resetDefaultState(),ce=-1,le=null,P.pop(),P.length>0?(A=P[P.length-1],ut.setTextureUnits(A.state.textureUnits),Te===!0&&bt.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,N.pop(),O=N.length>0?N[N.length-1]:null,te!==null&&te.renderEnd()};function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=mt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,nt.z,s,t)}}else a.visible&&O.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Te===!0&&bt.setGlobalState(I.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new pr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:er.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(pe),(me=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),it&&St.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Te===!0&&bt.setGlobalState(I.clippingPlanes,r),bn(e,n,r),ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,U(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(pe,me),p!==void 0&&(r.viewport=p),I.toneMapping=f}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&U(o,t,n,s,l,c)}}function U(e,t,n,r,i,a){te!==null&&i.isNodeMaterial&&te.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=rt);let r=z.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=ht.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=ht.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=ht.getUniforms(e),te!==null&&e.isNodeMaterial&&te.build(e,n,s),e.onBeforeCompile(s,I),d=ht.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=bt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function G(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=S1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e,t,n,r,i){t.isScene!==!0&&(t=rt),ut.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:er.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=A.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;bt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==bt.numPlanes||v.numIntersection!==bt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Cn(r,t,i,s,h):Sn(r,t,i),te&&r.isNodeMaterial&&te.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(T=w=C=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,ut),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,ut),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,ut),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,ut)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,ut))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,ut),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,ut),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,ut));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&wt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=iy()),w){if(E.setValue(L,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&En(O,T),a&&r.fog===!0&&_t.refreshFogUniforms(O,a),_t.refreshMaterialUniforms(O,r,_e,ge,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}S1.upload(L,G(v),O,ut)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(S1.upload(L,G(v),O,ut),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,S),an.bind(n,S)}}return S}function En(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){se=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)ut.setupRenderTarget(e);else if(o.__hasExternalTextures)ut.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ut.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ut.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).round(),de.copy(xe).multiplyScalar(_e).round(),fe=Se;if(n!==0&&(r=ne),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function tr(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await on(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ut.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(ut.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ut.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(ut.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,re),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&ut.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ut.setTextureCube(e,0):e.isData3DTexture?ut.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ut.setTexture2DArray(e,0):ut.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ae=0,oe=0,se=null,R.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=er._getDrawingBufferColorSpace(e),t.unpackColorSpace=er._getUnpackColorSpace()}},oy=1.25,sy=65535,cy=2**-24,ly=Symbol(`SKIP_GENERATION`),uy={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[ly]:!1};function dy(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function fy(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function py(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function my(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function hy(e,t){return t[e+15]===sy}function gy(e,t){return t[e+6]}function _y(e,t){return t[e+14]}function vy(e){return e+8}function yy(e,t){return e+t[e+6]*8}function by(e,t){return t[e+7]}function xy(e){return e}function Sy(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var Cy=8,wy=8,Ty=new Int32Array(Cy),Ey=new Float32Array(48),e2=new Float32Array(48),t2=new Float32Array(6),n2=new Float32Array(6),r2=new Int32Array(wy),i2=new Float32Array(48);function a2(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function o2(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function s2(e,t,n,r,i,a){let o=-1,s=0;if(a===0)(o=fy(t))!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)(o=fy(e))!==-1&&(s=c2(n,r,i,o));else if(a===2){let a=my(e),c=oy*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/Cy;if(i<wy){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[r2[a-1]+2*e]>i;)r2[a]=r2[a-1],a--;r2[a]=r}for(let e=0;e<3;e++)t2[e]=1/0,t2[e+3]=-1/0,n2[e]=1/0,n2[e+3]=-1/0;for(let e=i-1;e>=0;e--)py(r2[e],n,n2),i2.set(n2,e*6);for(let t=0;t<i-1;t++){py(r2[t],n,t2);let r=n[r2[t+1]+2*e];if(n[r2[t]+2*e]===r)continue;let l=t+1,u=i-l,d=my(t2)/a,f=o2(i2,l*6)/a,p=1+oy*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<Cy;e++){Ty[e]=0;for(let t=0;t<3;t++)Ey[e*6+t]=1/0,Ey[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=Cy&&(i=7),Ty[i]++,a2(t,n,Ey,i*6)}for(let e=0;e<6;e++)e2[42+e]=Ey[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)e2[t+e]=Math.min(Ey[t+e],e2[n+e]),e2[t+e+3]=Math.max(Ey[t+e+3],e2[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=Ty[n];if(d!==0)for(let e=0;e<3;e++)t===0?(t2[e]=Ey[u+e],t2[e+3]=Ey[u+e+3]):(t2[e]=Math.min(t2[e],Ey[u+e]),t2[e+3]=Math.max(t2[e+3],Ey[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=my(t2)/a);let m=i-t;m!==0&&(p=o2(e2,u+6)/a);let h=1+oy*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function c2(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function l2(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var u2=2**32,d2=new Float32Array(6),f2=new Float32Array(6);function p2(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return Sy(t,n,r,d2,f2),S(n,r,0),h.slice(0,y*32);function x(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=sy,function(e){d&&d((e-a.offset)/a.count)}(t+n)}function S(e,n,r){let i=y++,a=i*8;g.set(d2,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){x(a,e,n);return}let f=s2(d2,f2,t,e,n,u),h=f.axis===-1?-1:l2(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){x(a,e,n);return}f.axis=Math.max(0,fy(d2)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;Sy(t,e,v,d2,f2),S(e,v,r+1);let C=y-i;if(C>u2)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=C;let w=n-v;Sy(t,h,w,d2,f2),S(h,w,r+1)}}function m2(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>p2(e,o,n.offset,n.count,t,a))}var h2=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},g2=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},_2,v2,y2=[],b2=new h2(()=>new ha);function x2(e,t,n,r,i,a){_2=b2.getPrimitive(),v2=b2.getPrimitive(),y2.push(_2,v2),g2.setBuffer(e._roots[t]);let o=S2(0,e.geometry,n,r,i,a);g2.clearBuffer(),b2.releasePrimitive(_2),b2.releasePrimitive(v2),y2.pop(),y2.pop();let s=y2.length;return s>0&&(v2=y2[s-1],_2=y2[s-2]),o}function S2(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=g2,u=e*2;if(hy(u,c)){let t=gy(e,l),n=_y(u,c);return dy(xy(e),s,_2),r(t,n,!1,o,a+e/8,_2)}{let u=vy(e),d=yy(e,l),f=u,p=d,m,h,g,_;if(i&&(g=_2,_=v2,dy(xy(f),s,g),dy(xy(p),s,_),m=i(g),(h=i(_))<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=_2,dy(xy(f),s,g));let v=hy(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&S2(f,t,n,r,i,a,o+1);if(b)return!0;_=v2,dy(xy(p),s,_);let x=hy(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&S2(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=g2,r=e*2;for(;!hy(r,t);)e=vy(e),r=e*2;return gy(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=g2,r=e*2;for(;!hy(r,t);)e=yy(e,n),r=e*2;return gy(e,n)+_y(r,t)}}}var C2=new g2.constructor,w2=new g2.constructor,T2=new h2(()=>new ha),E2=new ha,e4=new ha,t4=new ha,n4=new ha,r4=!1;function i4(e,t,n,r){if(r4)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);r4=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new K().copy(n).invert();for(let e=0,t=i.length;e<t;e++){C2.setBuffer(i[e]),c=0;let t=T2.getPrimitive();dy(xy(0),C2.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(w2.setBuffer(a[e]),o=a4(0,0,n,l,r,s,c,0,0,t),w2.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(T2.releasePrimitive(t),C2.clearBuffer(),s+=i[e].byteLength/32,o)break}return r4=!1,o}function a4(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=w2,f=C2):(d=C2,f=w2);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=hy(y,h),S=hy(b,v),C=!1;if(S&&x)C=u?i(gy(t,_),_y(t*2,v),gy(e,m),_y(e*2,h),c,o+t/8,s,a+e/8):i(gy(e,m),_y(e*2,h),gy(t,_),_y(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=T2.getPrimitive();dy(xy(t),g,l),l.applyMatrix4(n);let d=vy(e),f=yy(e,m);dy(xy(d),p,E2),dy(xy(f),p,e4);let h=l.intersectsBox(E2),_=l.intersectsBox(e4);C=h&&a4(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&a4(t,f,r,n,i,o,a,c,s+1,l,!u),T2.releasePrimitive(l)}else{let d=vy(t),f=yy(t,_);dy(xy(d),g,t4),dy(xy(f),g,n4);let h=l.intersectsBox(t4),v=l.intersectsBox(n4);if(h&&v)C=a4(e,d,n,r,i,a,o,s,c+1,l,u)||a4(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=a4(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=T2.getPrimitive();t.copy(t4).applyMatrix4(n);let l=vy(e),f=yy(e,m);dy(xy(l),p,E2),dy(xy(f),p,e4);let h=t.intersectsBox(E2),g=t.intersectsBox(e4);C=h&&a4(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&a4(d,f,r,n,i,o,a,c,s+1,t,!u),T2.releasePrimitive(t)}}else if(v){if(x)C=a4(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=T2.getPrimitive();t.copy(n4).applyMatrix4(n);let l=vy(e),d=yy(e,m);dy(xy(l),p,E2),dy(xy(d),p,e4);let h=t.intersectsBox(E2),g=t.intersectsBox(e4);C=h&&a4(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&a4(f,d,r,n,i,o,a,c,s+1,t,!u),T2.releasePrimitive(t)}}}return C}var o4=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!hy(r,n);)e=vy(e),r=e*2;return gy(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!hy(r,n);)e=yy(e,t),r=e*2;return gy(e,t)+_y(r,n)};let i=(e,r,a)=>{let o=hy(r*2,n);if(!e(a,o,r)&&!o){let n=vy(r),o=yy(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=by(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},s4=new ha,c4=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=`0.10.1`);var l4=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...uy,...e},m2(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,c4,0);let[e,t,r,u,d,f]=c4;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,c4,0);let[e,t,a,o,s,c]=c4,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*cy,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*cy,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*cy}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;(t=new Uint32Array(new e(4*t.length))).set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;hy(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){o4.setBVH(this,t),o4.traverse(e),o4.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(hy(n,i)){let e=gy(t,r),o=_y(n,i);this.writePrimitiveRangeBounds(e,o,c4,0),a.set(c4,t)}else{let e=vy(t),n=yy(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{dy(0,new Float32Array(t),s4),e.union(s4)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=x2(this,e,n,r,t,c))break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return i4(this,e,t,r)}};function u4(){return typeof SharedArrayBuffer<`u`}function d4(e){return e.index?e.index.count:e.attributes.position.count}function f4(e){return d4(e)/3}function p4(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function m4(e,t){if(!e.index){let n=e.attributes.position.count,r=p4(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new so(r,1));for(let e=0;e<n;e++)r[e]=e}}function h4(e,t,n){let r=function(e,t,n){let r=d4(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}(e,t,n),i=function(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=d4(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function g4(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var _4=class extends l4{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!u4())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,(t={...uy,...t})[ly]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=g4(h4(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else m4(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ha))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:h4(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},v4=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};v4.prototype.setFromBox=(function(){let e=new W;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var y4=(function(){let e=new W,t=new W,n=new W;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),b4=(function(){let e=new U,t=new W,n=new W;return function(r,i,a,o){y4(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e,l;e=s<0?r.start:r.end,l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d)}}})(),x4=(function(){let e=new W,t=new W,n=new os,r=new _m;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),S4=[`x`,`y`,`z`],C4=1e-15,w4=C4*C4;function T4(e){return Math.abs(e)<C4}var E4=class extends ma{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new W),this.satBounds=[,,,,].fill().map(()=>new v4),this.points=[this.a,this.b,this.c],this.plane=new os,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new _m,this.needsUpdate=!0}intersectsSphere(e){return x4(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<C4?h<C4||g<C4?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<C4?g<C4?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<C4&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};E4.prototype.closestPointToSegment=(function(){let e=new W,t=new W,n=new _m;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),b4(n,r,e,t),(l=e.distanceToSquared(t))<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),(l=o.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),(l=s.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),E4.prototype.intersectsTriangle=(function(){let e=new E4,t=new v4,n=new v4,r=new W,i=new W,a=new W,o=new W,s=new _m,c=new _m,l=new W,u=new U,d=new U;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return T4(o)?T4(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):T4(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return T4(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<w4&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(T4(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:T4(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<w4&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);T4(g)&&(g=0),T4(_)&&(_=0),T4(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);T4(S)&&(S=0),T4(C)&&(C=0),T4(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),O=0,k=Math.abs(D.x),A=Math.abs(D.y);A>k&&(k=A,O=1),Math.abs(D.z)>k&&(O=2);let j=S4[O],M=this.a[j],N=this.b[j],P=this.c[j],F=t.a[j],I=t.b[j],ee=t.c[j];if(m(this,M,N,P,b,x,g,_,y,u,s)||m(t,F,I,ee,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),E4.prototype.distanceToPoint=(function(){let e=new W;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),E4.prototype.distanceToTriangle=(function(){let e=new W,t=new W,n=[`a`,`b`,`c`],r=new _m,i=new _m;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),(r=c.distanceToSquared(e))<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),(r=u.distanceToSquared(e))<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),b4(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var e3=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new W,this.max=new W,this.matrix=new K,this.invMatrix=new K,this.points=Array(8).fill().map(()=>new W),this.satAxes=[,,,].fill().map(()=>new W),this.satBounds=[,,,].fill().map(()=>new v4),this.alignedSatBounds=[,,,].fill().map(()=>new v4),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};e3.prototype.update=function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[+i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1},e3.prototype.intersectsBox=(function(){let e=new v4;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),e3.prototype.intersectsTriangle=(function(){let e=new E4,t=[,,,],n=new v4,r=new v4,i=new W;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),e3.prototype.closestPointToPoint=function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t},e3.prototype.distanceToPoint=(function(){let e=new W;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),e3.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new _m),n=Array(12).fill().map(()=>new _m),r=new W,i=new W;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){b4(a,n[e],r,i);let t=r.distanceToSquared(i);if(t<p&&(p=t,s&&s.copy(r),c&&c.copy(i),t<l))return Math.sqrt(t)}}return Math.sqrt(p)}})();var t3=new class extends h2{constructor(){super(()=>new E4)}},n3=new W,r3=new W;function i3(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(n3.copy(t).clamp(e.min,e.max),n3.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,n3);let r=t.distanceToSquared(n3);return r<s&&(r3.copy(n3),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(r3):n.point=r3.clone(),n.distance=l,n.faceIndex=c,n}var a3=!0,o3=new W,s3=new W,c3=new W,l3=new U,u3=new U,d3=new U,f3=new W,p3=new W,m3=new W,h3=new W;function g3(e,t,n,r,i,a,o,s){if((a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i))===null)return null;let c=e.origin.distanceTo(i);return c<o||c>s?null:{distance:c,point:i.clone()}}function _3(e,t,n,r,i,a,o,s,c,l,u){o3.fromBufferAttribute(t,a),s3.fromBufferAttribute(t,o),c3.fromBufferAttribute(t,s);let d=g3(e,o3,s3,c3,h3,c,l,u);if(d){if(r){l3.fromBufferAttribute(r,a),u3.fromBufferAttribute(r,o),d3.fromBufferAttribute(r,s),d.uv=new U;let e=ma.getInterpolation(h3,o3,s3,c3,l3,u3,d3,d.uv);a3||(d.uv=e)}if(i){l3.fromBufferAttribute(i,a),u3.fromBufferAttribute(i,o),d3.fromBufferAttribute(i,s),d.uv1=new U;let e=ma.getInterpolation(h3,o3,s3,c3,l3,u3,d3,d.uv1);a3||(d.uv1=e)}if(n){f3.fromBufferAttribute(n,a),p3.fromBufferAttribute(n,o),m3.fromBufferAttribute(n,s),d.normal=new W;let t=ma.getInterpolation(h3,o3,s3,c3,f3,p3,m3,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),a3||(d.normal=t)}let t={a,b:o,c:s,normal:new W,materialIndex:0};if(ma.getNormal(o3,s3,c3,t.normal),d.face=t,d.faceIndex=a,a3){let e=new W;ma.getBarycoord(h3,o3,s3,c3,e),d.barycoord=e}}return d}function v3(e){return e&&e.isMaterial?e.side:e}function y3(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=v3(t[v]),s=_3(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=v3(t),s=_3(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function b3(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function x3(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;(r=y3(s,t,n,e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}function S3(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,b3(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function C3(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(hy(l,s)){let t=gy(e,o),n=_y(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=vy(e),i=yy(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function w3(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function T3(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;(r=y3(s,t,n,c?c[e]:e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}function E3(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),b3(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function e6(e,t,n,r,i,a,o){g2.setBuffer(e._roots[t]),w3(0,g2.float32Array,r,a,o)&&t6(0,e,n,r,i,a,o),g2.clearBuffer()}function t6(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=g2,u=e*2;if(hy(u,c))(function(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)y3(c,t,n,e,a,o,s)})(t,n,r,gy(e,l),_y(u,c),i,a,o);else{let c=vy(e);w3(c,s,r,a,o)&&t6(c,t,n,r,i,a,o);let u=yy(e,l);w3(u,s,r,a,o)&&t6(u,t,n,r,i,a,o)}}var n6=[`x`,`y`,`z`];function r6(e,t,n,r,i,a){g2.setBuffer(e._roots[t]);let o=null;return w3(0,g2.float32Array,r,i,a)&&(o=i6(0,e,n,r,i,a)),g2.clearBuffer(),o}function i6(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=g2,l=e*2;if(hy(l,s))return x3(t,n,r,gy(e,c),_y(l,s),i,a);{let s=by(e,c),l=n6[s],u=r.direction[l]>=0,d,f;u?(d=vy(e),f=yy(e,c)):(d=yy(e,c),f=vy(e));let p=w3(d,o,r,i,a)?i6(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=w3(f,o,r,i,a)?i6(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var a6=new ha,o6=new E4,s6=new E4,c6=new K,l6=new e3,u6=new e3;function d6(e,t,n,r){g2.setBuffer(e._roots[t]);let i=f6(0,e,n,r);return g2.clearBuffer(),i}function f6(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=g2,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),l6.set(n.boundingBox.min,n.boundingBox.max,r),i=l6),hy(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=gy(e,s),m=_y(c,o);if(c6.copy(r).invert(),n.boundsTree)return dy(xy(e),a,u6),u6.matrix.copy(c6),u6.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>u6.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(b3(s6,t,l,u),s6.needsUpdate=!0,e.intersectsTriangle(s6))return!0;return!1}});{let e=f4(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){b3(o6,t,l,u),o6.a.applyMatrix4(c6),o6.b.applyMatrix4(c6),o6.c.applyMatrix4(c6),o6.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(b3(s6,t,d,f),s6.needsUpdate=!0,o6.intersectsTriangle(s6))return!0}}}else{let o=vy(e),c=yy(e,s);return dy(xy(o),a,a6),!!(i.intersectsBox(a6)&&f6(o,t,n,r,i)||(dy(xy(c),a,a6),i.intersectsBox(a6)&&f6(c,t,n,r,i)))}}var p6=new K,m6=new e3,h6=new e3,g6=new W,_6=new W,v6=new W,y6=new W;function b6(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),m6.set(t.boundingBox.min,t.boundingBox.max,n),m6.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=t3.getPrimitive(),p=t3.getPrimitive(),m=g6,h=_6,g=null,_=null;i&&(g=v6,_=y6);let v=1/0,y=null,b=null;return p6.copy(n).invert(),h6.matrix.copy(p6),e.shapecast({boundsTraverseOrder:e=>m6.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(h6.min.copy(e.min),h6.max.copy(e.max),h6.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>h6.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){b3(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){b3(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=f4(t);for(let t=0,o=i;t<o;t++){b3(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){b3(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),t3.releasePrimitive(f),t3.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(p6),h.applyMatrix4(p6),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function x6(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(hy(u,s)){let t=gy(n,o),a=_y(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=vy(n),r=yy(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function S6(e,t,n,r,i,a,o){g2.setBuffer(e._roots[t]),w3(0,g2.float32Array,r,a,o)&&C6(0,e,n,r,i,a,o),g2.clearBuffer()}function C6(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=g2,u=e*2;if(hy(u,c))(function(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)y3(c,t,n,l?l[e]:e,a,o,s)})(t,n,r,gy(e,l),_y(u,c),i,a,o);else{let c=vy(e);w3(c,s,r,a,o)&&C6(c,t,n,r,i,a,o);let u=yy(e,l);w3(u,s,r,a,o)&&C6(u,t,n,r,i,a,o)}}var w6=[`x`,`y`,`z`];function T6(e,t,n,r,i,a){g2.setBuffer(e._roots[t]);let o=null;return w3(0,g2.float32Array,r,i,a)&&(o=E6(0,e,n,r,i,a)),g2.clearBuffer(),o}function E6(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=g2,l=e*2;if(hy(l,s))return T3(t,n,r,gy(e,c),_y(l,s),i,a);{let s=by(e,c),l=w6[s],u=r.direction[l]>=0,d,f;u?(d=vy(e),f=yy(e,c)):(d=yy(e,c),f=vy(e));let p=w3(d,o,r,i,a)?E6(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=w3(f,o,r,i,a)?E6(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var eb=new ha,tb=new E4,nb=new E4,rb=new K,ib=new e3,ab=new e3;function ob(e,t,n,r){g2.setBuffer(e._roots[t]);let i=sb(0,e,n,r);return g2.clearBuffer(),i}function sb(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=g2,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),ib.set(n.boundingBox.min,n.boundingBox.max,r),i=ib),hy(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=gy(e,s),m=_y(c,o);if(rb.copy(r).invert(),n.boundsTree)return dy(xy(e),a,ab),ab.matrix.copy(rb),ab.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>ab.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(b3(nb,3*t.resolveTriangleIndex(n),l,u),nb.needsUpdate=!0,e.intersectsTriangle(nb))return!0;return!1}});{let e=f4(n);for(let n=p,r=m+p;n<r;n++){b3(tb,3*t.resolveTriangleIndex(n),l,u),tb.a.applyMatrix4(rb),tb.b.applyMatrix4(rb),tb.c.applyMatrix4(rb),tb.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(b3(nb,t,d,f),nb.needsUpdate=!0,tb.intersectsTriangle(nb))return!0}}}else{let o=vy(e),c=yy(e,s);return dy(xy(o),a,eb),!!(i.intersectsBox(eb)&&sb(o,t,n,r,i)||(dy(xy(c),a,eb),i.intersectsBox(eb)&&sb(c,t,n,r,i)))}}var cb=new K,lb=new e3,ub=new e3,db=new W,fb=new W,pb=new W,mb=new W;function hb(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),lb.set(t.boundingBox.min,t.boundingBox.max,n),lb.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=t3.getPrimitive(),p=t3.getPrimitive(),m=db,h=fb,g=null,_=null;i&&(g=pb,_=mb);let v=1/0,y=null,b=null;return cb.copy(n).invert(),ub.matrix.copy(cb),e.shapecast({boundsTraverseOrder:e=>lb.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(ub.min.copy(e.min),ub.max.copy(e.max),ub.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>ub.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);b3(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);b3(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=f4(t);for(let t=0,s=o;t<s;t++){b3(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);b3(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),t3.releasePrimitive(f),t3.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(cb),h.applyMatrix4(cb),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function gb(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var _b=new e3,vb=new gs,yb=new W,bb=new K,xb=new W,Sb=[`getX`,`getY`,`getZ`],Cb=class e extends _4{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),function(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;hy(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}(a));let s=new e(n,{...r,[ly]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new so(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[Sb[e]](c),i=a[Sb[e]](l),o=a[Sb[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*cy}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;bb.copy(e.matrixWorld).invert(),vb.copy(t.ray).applyMatrix4(bb),xb.setFromMatrixScale(e.matrixWorld),yb.copy(vb.direction).multiply(xb);let i=yb.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(vb,r,a,o);(i=gb(i,e,t))&&n.push(i)}else{let i=this.raycast(vb,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=gb(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?x6:C3)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?S6:e6;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?T6:r6;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?ob:d6;for(let a=0,o=r.length;a<o&&!(n=i(this,a,e,t));a++);return n}shapecast(e){let t=t3.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?E3:S3});return t3.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=t3.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=t3.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);b3(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(b3(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return _b.set(e.min,e.max,t),_b.needsUpdate=!0,this.shapecast({intersectsBounds:e=>_b.intersectsBox(e),intersectsTriangle:e=>_b.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?hb:b6)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return i3(this,e,t,n,r)}};function wb(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new To;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Tb(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Tb(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Tb(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new so(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function Eb(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function e8(e){let t=new Map,n=new Map,r=e.clone();return t8(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function t8(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)t8(e.children[r],t.children[r],n)}var n8=class extends ff{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new l8(e)}),this.register(function(e){return new u8(e)}),this.register(function(e){return new d8(e)}),this.register(function(e){return new b8(e)}),this.register(function(e){return new x8(e)}),this.register(function(e){return new S8(e)}),this.register(function(e){return new p8(e)}),this.register(function(e){return new m8(e)}),this.register(function(e){return new h8(e)}),this.register(function(e){return new g8(e)}),this.register(function(e){return new c8(e)}),this.register(function(e){return new _8(e)}),this.register(function(e){return new f8(e)}),this.register(function(e){return new y8(e)}),this.register(function(e){return new v8(e)}),this.register(function(e){return new o8(e)}),this.register(function(e){return new C8(e,a8.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new C8(e,a8.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new w8(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=pp.extractUrlBase(e);a=pp.resolveURL(t,this.path)}else a=pp.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new hf(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===T8){try{a[a8.KHR_BINARY_GLTF]=new tx(e)}catch(e){r&&r(e);return}i=JSON.parse(a[a8.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new e5(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case a8.KHR_MATERIALS_UNLIT:a[t]=new s8;break;case a8.KHR_DRACO_MESH_COMPRESSION:a[t]=new nx(i,this.dracoLoader);break;case a8.KHR_TEXTURE_TRANSFORM:a[t]=new rx;break;case a8.KHR_MESH_QUANTIZATION:a[t]=new ix;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function r8(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function i8(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var a8={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},o8=class{constructor(e){this.parser=e,this.name=a8.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new q(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],_t);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new fp(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new lp(s),o.distance=c;break;case`spot`:o=new sp(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),yx(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},s8=class{constructor(){this.name=a8.KHR_MATERIALS_UNLIT}getMaterialType(){return _s}extendParams(e,t,n){let r=[];e.color=new q(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],_t),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,gt))}return Promise.all(r)}},c8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},l8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(r)}},u8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},d8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_DISPERSION}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},f8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},p8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_SHEEN}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new q(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],_t)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},m8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},h8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_VOLUME}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new q().setRGB(i[0],i[1],i[2],_t),Promise.all(r)}},g8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_IOR}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},_8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_SPECULAR}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new q().setRGB(i[0],i[1],i[2],_t),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,gt)),Promise.all(r)}},v8=class{constructor(e){this.parser=e,this.name=a8.EXT_MATERIALS_BUMP}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},y8=class{constructor(e){this.parser=e,this.name=a8.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return i8(this.parser,e,this.name)===null?null:ad}extendMaterialParams(e,t){let n=i8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},b8=class{constructor(e){this.parser=e,this.name=a8.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},x8=class{constructor(e){this.parser=e,this.name=a8.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},S8=class{constructor(e){this.parser=e,this.name=a8.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},C8=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},w8=class{constructor(e){this.name=a8.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==cx.TRIANGLES&&e.mode!==cx.TRIANGLE_STRIP&&e.mode!==cx.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new K,n=new W,a=new xn,s=new W(1,1,1),c=new sl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Ec(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new To,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Ec(t.array,t.itemSize,t.normalized))}_i.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},T8=`glTF`,E8=12,ex={JSON:0x4e4f534a,BIN:5130562},tx=class{constructor(e){this.name=a8.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,E8),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==T8)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-E8,i=new DataView(e,E8),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===ex.JSON){let r=new Uint8Array(e,E8+a,t);this.content=n.decode(r)}else if(r===ex.BIN){let n=E8+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},nx=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=a8.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=px[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=px[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=lx[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,_t,n)})})}},rx=class{constructor(){this.name=a8.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ix=class{constructor(){this.name=a8.KHR_MESH_QUANTIZATION}},ax=class extends md{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},ox=new xn,sx=class extends ax{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return ox.fromArray(i).normalize().toArray(i),i}},cx={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},lx={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ux={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},dx={33071:n,33648:r,10497:t},fx={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},px={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},mx={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},hx={CUBICSPLINE:void 0,LINEAR:ct,STEP:st},gx={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function _x(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new id({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function vx(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function yx(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function bx(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function xx(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Sx(e){let t,n=e.extensions&&e.extensions[a8.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Cx(n.attributes):e.indices+`:`+Cx(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Cx(e.targets[n]);return t}function Cx(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function wx(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Tx(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Ex=new K,e5=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new r8,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new vf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new gp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return vx(i,a,r),yx(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[a8.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(pp.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=fx[r.type],t=lx[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new so(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=fx[r.type],o=lx[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Eo(f,u/s),t.cache.add(n,c)),p=new ns(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new so(f,a,d);if(r.sparse!==void 0){let t=fx.SCALAR,n=lx[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new so(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=ux[n.magFilter]||1006,t.minFilter=ux[n.minFilter]||1008,t.wrapS=dx[n.wrapS]||1e3,t.wrapT=dx[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ur(e);t.needsUpdate=!0,n(t)}),t.load(pp.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),yx(e,a),e.userData.mimeType=a.mimeType||Tx(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[a8.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[a8.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[a8.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new tu,cs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ml,cs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return id}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[a8.KHR_MATERIALS_UNLIT]){let e=r[a8.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new q(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],_t),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,gt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||gx.OPAQUE;if(l===gx.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===gx.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==_s&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==_s&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==_s){let e=i.emissiveFactor;o.emissive=new q().setRGB(e[0],e[1],e[2],_t)}return i.emissiveTexture!==void 0&&a!==_s&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,gt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),yx(n,i),t.associations.set(n,{materials:e}),i.extensions&&vx(r,n,i),n})}createUniqueName(e){let t=im.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[a8.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return n5(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Sx(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[a8.KHR_DRACO_MESH_COMPRESSION]?i(o):n5(new To,o,t),o.mode===cx.TRIANGLE_STRIP?e=e.then(e=>Eb(e,1)):o.mode===cx.TRIANGLE_FAN&&(e=e.then(e=>Eb(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?_x(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===cx.TRIANGLES||u.mode===cx.TRIANGLE_STRIP||u.mode===cx.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new bc(l,f):new cc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===cx.LINES)d=new El(l,f);else if(u.mode===cx.LINE_STRIP)d=new Sl(l,f);else if(u.mode===cx.LINE_LOOP)d=new eu(l,f);else if(u.mode===cx.POINTS)d=new ou(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&xx(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),yx(d,i),u.extensions&&vx(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&vx(r,c[0],i),c[0];let l=new vi;i.extensions&&vx(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new ap(bn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new up(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yx(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new K;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Tc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new of(i,void 0,l);return yx(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Ex)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new xc:t.length>1?new vi:t.length===1?t[0]:new _i)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),yx(o,i),i.extensions&&vx(n,o,i),i.matrix!==void 0){let e=new K;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new vi;n.name&&(i.name=r.createUniqueName(n.name)),yx(i,n),n.extensions&&vx(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(e8(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof cs||e instanceof ur)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(mx[i.path]===mx.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),mx[i.path]){case mx.weights:c=ef;break;case mx.rotation:c=nf;break;case mx.translation:case mx.scale:c=af;break;default:c=n.itemSize===1?ef:af}let u=r.interpolation===void 0?ct:hx[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+mx[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=wx(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof nf?sx:ax)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function t5(e,t,n){let r=t.attributes,i=new ha;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=wx(lx[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=wx(lx[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ho;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function n5(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=px[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return er.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${er.workingColorSpace}" not supported.`),yx(e,t),t5(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:bx(e,t.targets,n)})}var r5=15e3;function i5(e,t={"models/apple.glb":`3796916e`,"models/barrel.glb":`8736b977`,"models/beacon.glb":`c65fd2e7`,"models/bird.glb":`08c8644e`,"models/bridge_wedge.glb":`e8e69f8f`,"models/bridge.glb":`8cc523f0`,"models/bridgewright_corin.glb":`9896dd1a`,"models/bush_a.glb":`e20e7dec`,"models/butterfly.glb":`59589315`,"models/camp_tent.glb":`4b403579`,"models/campfire.glb":`c9cbc6a0`,"models/chest.glb":`8d211c44`,"models/cliff_a.glb":`1a7b888f`,"models/cliff_b.glb":`960fc9e5`,"models/club.glb":`e8e2f099`,"models/cooking_pot.glb":`9b0520d1`,"models/courier_satchel.glb":`43946db3`,"models/crate.glb":`ecde4c82`,"models/dispatch_board.glb":`2cedf867`,"models/dragonfly.glb":`2ca81d35`,"models/elder_tamsin.glb":`e75d226a`,"models/fern_a.glb":`a2a11fe2`,"models/field_note.glb":`e005034a`,"models/fish.glb":`556c1ee3`,"models/flower_a.glb":`4208b2c2`,"models/flower_b.glb":`0700d20c`,"models/gale_stalker.glb":`4fa72169`,"models/glider.glb":`10aac5f2`,"models/hollow_warden.glb":`9b6cdaab`,"models/hollow_wisp.glb":`9f76b0a8`,"models/hut_door.glb":`479600be`,"models/hut.glb":`9bce2938`,"models/keeper_maren.glb":`b60beebb`,"models/log_a.glb":`bce784c5`,"models/lore_tablet.glb":`0a4c9d50`,"models/mail_box.glb":`549d8e73`,"models/mossling_brute.glb":`67aba7ca`,"models/mossling.glb":`d8560176`,"models/mushroom.glb":`04166b22`,"models/palisade.glb":`5b6dbd84`,"models/rabbit.glb":`11ea3175`,"models/reed_a.glb":`d2fb09bc`,"models/rest_bunk.glb":`3e72170e`,"models/rock_a.glb":`7e963737`,"models/rock_b.glb":`7e0d370a`,"models/rock_c.glb":`5c401560`,"models/ruin_arch.glb":`f2516102`,"models/ruin_floor.glb":`ffd2075f`,"models/ruin_pillar_broken.glb":`ae5f6bc2`,"models/ruin_pillar.glb":`483d3c7c`,"models/ruin_wall.glb":`1e8ff872`,"models/shield.glb":`11e3794c`,"models/shrine_bell.glb":`15c43090`,"models/shrine_vane.glb":`b0fee9b6`,"models/signpost.glb":`7fd305c5`,"models/skygate.glb":`080acf9f`,"models/squirrel.glb":`25d206a2`,"models/supply_basket.glb":`4ab865a4`,"models/sword.glb":`4addc589`,"models/traveling_tinker.glb":`0d13e16f`,"models/tree_birch_a.glb":`cb36a482`,"models/tree_oak_a.glb":`3875e82a`,"models/tree_oak_b.glb":`c578716c`,"models/tree_pine_a.glb":`d54860a4`,"models/tree_pine_b.glb":`6566b395`,"models/trial_pennant.glb":`fbb6539b`,"models/vault_door.glb":`6f8526eb`,"models/vault_pedestal.glb":`66bb5a54`,"models/watch_lamp.glb":`33ca1822`,"models/watcher_oren.glb":`309d3257`,"models/wind_chime.glb":`aa7e76b2`,"models/wind_shrine_high.glb":`514e1c1b`,"models/wind_shrine_leaf.glb":`381fe599`,"models/wind_shrine_water.glb":`430c9cc8`,"models/wind_shrine.glb":`70685594`,"models/windpost_vault.glb":`23e43e43`,"models/wren.glb":`90774234`,"ui/dawn.webp":`b8afa36e`,"world/terrain_splat.bin":`cc46c316`,"world/terrain.bin":`b07cb131`,"world/world.json":`03a1acea`}){if(e.includes(`?`))return e;let n=/(?:^|\/)assets\/(.+)$/.exec(e),r=n?t[n[1]]:void 0;return r?`${e}?v=${r}`:e}async function a5(e,t,n=r5){let r=new AbortController,i,a,o=new Promise((e,t)=>{a=t});o.catch(()=>{});let s=()=>{clearTimeout(i),i=setTimeout(()=>{a(Error(`no data for ${n/1e3} s`)),r.abort()},n)};try{s();let n=await Promise.race([fetch(i5(e),{...t,signal:r.signal}),o]);if(!n.ok)throw n.body?.cancel().catch(()=>{}),Error(`HTTP ${n.status}`);let i=n.body?.getReader(),a=[],c=0;for(;i;){s();let{done:e,value:t}=await Promise.race([i.read(),o]);if(e)break;a.push(t),c+=t.length}let l=new Uint8Array(c),u=0;for(let e of a)l.set(e,u),u+=e.length;return{data:l,type:n.headers.get(`content-type`)??``}}finally{clearTimeout(i)}}var o5=class extends Error{name=`LoadError`},s5={low:.65,medium:1,high:1.35};function c5(e,t,n,r=0){let i=s5[n],a=r>500+e*2500?6:11,o=[Math.max(a,e*3.9)*i,Math.max(24,e*9.5)*i,Math.max(70,e*21)*Math.max(1,i)],s=Math.max(60,e*190)*Math.min(1.2,i);return[...o.slice(0,t-1),Math.max(s,80)]}var l5=.28;function u5(e,t,n){let r=e;for(;r<n.length&&t>n[r];)r++;for(;r>0&&t<n[r-1]*.95;)r--;return r}var d5=class{level;from;blend;active=!1;constructor(e){this.level=new Uint8Array(e).fill(255),this.from=new Uint8Array(e),this.blend=new Float32Array(e).fill(1)}update(e,t,n,r,i){let a=this.level[e]===255;if(a||!i){this.level[e]=u5(a?0:this.level[e],t,n),this.blend[e]=1;return}if(this.blend[e]<1){this.blend[e]=Math.min(1,this.blend[e]+r/l5),this.blend[e]<1&&(this.active=!0);return}let o=u5(this.level[e],t,n);o!==this.level[e]&&(this.from[e]=this.level[e],this.level[e]=o,this.blend[e]=0,this.active=!0)}},f5=16,p5=.35,m5=.002;function h5(e,t){e.updateWorldMatrix(!0,!0);let n=t?t.clone().invert():new K,r=[],i=new W,a=new K,o=e=>{let t=e;if(t.isLOD){o(t.levels[0].object);return}for(let t of e.children)o(t);let s=e;if(!s.isMesh)return;a.multiplyMatrices(n,s.matrixWorld);let c=s.geometry.getAttribute(`position`),l=s.geometry.index,u=l?l.count:c.count;for(let e=0;e<u;e++)i.fromBufferAttribute(c,l?l.getX(e):e).applyMatrix4(a),r.push(i.x,i.y,i.z)};if(o(e),!r.length)return null;let s=new To;return s.setAttribute(`position`,new so(new Float32Array(r),3)),s}var g5=80,_5=class{field;grid=new Map;stamp=0;near=[];box=new ha;seg=new _m;localSeg=new _m;localBox=new ha;triPoint=new W;capPoint=new W;n=new W;face=new W;ray=new gs;down=new W(0,-1,0);tmp=new W;contact={depth:0,n:new W,point:new W,faceY:0};wallN=new W;wallP=new W;wallDepth=-1;wallSource=`terrain`;constructor(e){this.field=e}heightAt(e,t){return this.field.heightAt(e,t)}normalAt(e,t,n){return this.field.normalAt(e,t,n)}addInstance(e,t){let n={bvh:e,toWorld:t.clone(),toLocal:t.clone().invert(),scale:t.getMaxScaleOnAxis(),box:e.getBoundingBox(new ha).applyMatrix4(t),stamp:0},r=[];return this.eachCell(n.box,e=>{r.push(e);let t=this.grid.get(e);t?t.push(n):this.grid.set(e,[n])}),()=>{for(let e of r){let t=this.grid.get(e),r=t?t.indexOf(n):-1;r>=0&&t.splice(r,1)}}}addStatic(e){let t=e.userData.collider;if(t)return e.updateWorldMatrix(!0,!1),this.addInstance(t,e.matrixWorld);let n=h5(e,null);return n?this.addInstance(new Cb(n),new K):()=>{}}key(e,t){return(e+32768)*65536+(t+32768)}eachCell(e,t){let n=Math.floor(e.max.x/f5),r=Math.floor(e.max.z/f5);for(let i=Math.floor(e.min.x/f5);i<=n;i++)for(let n=Math.floor(e.min.z/f5);n<=r;n++)t(this.key(i,n))}gather(e){let t=this.near;t.length=0;let n=++this.stamp,r=Math.floor(e.max.x/f5),i=Math.floor(e.max.z/f5);for(let a=Math.floor(e.min.x/f5);a<=r;a++)for(let r=Math.floor(e.min.z/f5);r<=i;r++){let i=this.grid.get(this.key(a,r));if(i)for(let r of i)r.stamp!==n&&r.box.intersectsBox(e)&&(r.stamp=n,t.push(r))}return t}rayStatic(e,t,n,r){this.box.min.set(Math.min(e.x,e.x+t.x*n),Math.min(e.y,e.y+t.y*n),Math.min(e.z,e.z+t.z*n)),this.box.max.set(Math.max(e.x,e.x+t.x*n),Math.max(e.y,e.y+t.y*n),Math.max(e.z,e.z+t.z*n));let i=-1;for(let a of this.gather(this.box)){this.ray.origin.copy(e).applyMatrix4(a.toLocal),this.ray.direction.copy(t).transformDirection(a.toLocal);let o=a.bvh.raycastFirst(this.ray,2,0,(i<0?n:i)/a.scale);if(!o)continue;let s=o.distance*a.scale;i>=0&&s>=i||(i=s,r.copy(o.face.normal).transformDirection(a.toWorld),r.dot(t)>0&&r.negate())}return i}roofAt(e,t){let n=this.field.heightAt(e,t)+g5,r=this.rayStatic(this.tmp.set(e,n,t),this.down,g5,this.n);return r<0?-1/0:n-r}raycast(e,t,n){let r=t.clone().normalize(),i=new W,a=this.field.raycast(e,r,n),o=this.rayStatic(e,r,a>=0?a:n,i);if(o<0&&a<0)return null;let s=o>=0?o:a,c=e.clone().addScaledVector(r,s);return o<0&&this.field.normalAt(c.x,c.z,i),{point:c,normal:i,distance:s,source:o>=0?`static`:`terrain`}}deepest(e,t,n,r,i){let{seg:a,contact:o}=this;a.start.set(e.x,e.y+t,e.z),a.end.set(e.x,e.y+Math.max(t,n-t),e.z),this.box.min.set(e.x-t,e.y,e.z-t),this.box.max.set(e.x+t,e.y+n,e.z+t),o.depth=0;for(let e of this.gather(this.box)){let n=t/e.scale,s=this.localSeg;s.start.copy(a.start).applyMatrix4(e.toLocal),s.end.copy(a.end).applyMatrix4(e.toLocal),this.localBox.makeEmpty().expandByPoint(s.start).expandByPoint(s.end).expandByScalar(n),e.bvh.shapecast({intersectsBounds:e=>e.intersectsBox(this.localBox),intersectsTriangle:t=>{let a=t.closestPointToSegment(s,this.triPoint,this.capPoint),c=(n-a)*e.scale;return c<=o.depth||(t.getNormal(this.face).transformDirection(e.toWorld),this.n.subVectors(this.capPoint,this.triPoint),this.n.lengthSq()<1e-12?this.n.copy(this.face):this.n.transformDirection(e.toWorld),this.face.dot(this.n)<0&&this.face.negate(),i&&this.face.y>=r&&this.n.y>0)||(o.depth=c,o.n.copy(this.n),o.faceY=this.face.y,o.point.copy(this.triPoint).applyMatrix4(e.toWorld)),!1}})}return o.depth>0}noteWall(e,t,n,r){n<=this.wallDepth||(this.wallDepth=n,this.wallN.copy(e),this.wallP.copy(t),this.wallSource=r)}terrainWalls(e,t,n){let r=this.field;for(let i=0;i<4;i++){let i=0,a=0,o=0;for(let s=0;s<9;s++){let c=s*Math.PI/4,l=s===8?e.x:e.x+Math.cos(c)*t,u=s===8?e.z:e.z+Math.sin(c)*t,d=r.heightAt(l,u);if(d<=e.y+.05)continue;let f=r.normalAt(l,u,this.n);if(f.y>=n)continue;let p=Math.hypot(f.x,f.z);if(p<1e-4)continue;let m=t-((e.x-l)*f.x+(e.y+t-d)*f.y+(e.z-u)*f.z);m<=i||(i=m,a=f.x/p*(m/p),o=f.z/p*(m/p),this.tmp.set(l,d,u),this.noteWall(f,this.tmp,m,`terrain`))}if(i<=m5)return;let s=Math.min(1,t/Math.hypot(a,o));e.x+=a*s,e.z+=o*s}}groundY(e,t,n,r,i){let a=-1/0,o=this.field.heightAt(e.x,e.z);o>=e.y-n&&(this.field.normalAt(e.x,e.z,i),i.y<r&&this.field.facetAt(e.x,e.z,i),i.y>=r||e.y<o)&&(a=o),this.tmp.set(e.x,e.y+t,e.z);let s=this.rayStatic(this.tmp,this.down,t+n,this.face);if(s>=0&&this.face.y>=r){let n=e.y+t-s;n>a&&(a=n,i.copy(this.face))}return a}resolve(e,t,n,r,i){let a=!1;this.terrainWalls(e,t,r);for(let o=0;o<6&&this.deepest(e,t,n,r,!0);o++){let{n,depth:o,faceY:s}=this.contact;if(n.y>=r)e.y+=o/n.y+m5*.5,i.copy(n),a=!0;else if(n.y<-.35)e.addScaledVector(n,o+m5);else{let i=Math.hypot(n.x,n.z);if(i<1e-4){e.y+=o;continue}let a=Math.min(t,(o+m5)/i);e.x+=n.x/i*a,e.z+=n.z/i*a,Math.abs(s)<Math.max(r,.7)&&this.noteWall(n,this.contact.point,o,`static`)}}return a}stepTry=new W;stepN=new W;moveCapsule(e,t,n,r,i){let a=Math.cos((i?.maxSlopeDeg??50)*Math.PI/180),o=(i?.snapToGround??!1)&&t.y<=0,s=e.clone(),c=new W(0,1,0),l=this.stepN,u=!1;this.wallDepth=-1;let d=t.length(),f=Math.max(1,Math.ceil(d/(n*.5))),p=t.x/f,m=t.y/f,h=t.z/f,g=Math.hypot(p,h);for(let e=0;e<f;e++){let e=s.x,t=s.y,i=s.z;if(s.x+=p,s.y+=m,s.z+=h,u=this.resolve(s,n,r,a,c),o&&g>1e-5&&this.wallDepth>0&&this.wallSource===`static`&&((s.x-e)*p+(s.z-i)*h)/g<g*.7){let o=this.stepTry.set(e+p,t+p5,i+h);if(!this.deepest(o,n,r,a,!0)){this.tmp.set(o.x+p/g*n,o.y,o.z+h/g*n);let e=this.stepTry2.copy(this.tmp),r=this.groundY(e,.02,p5,a,l);r>t+.02&&r<=t+.35+.02&&(s.set(o.x,r,o.z),c.copy(l),u=!0,this.wallDepth=-1)}}if(m<=0){let e=this.groundY(s,.39999999999999997,o?.39999999999999997:.02,a,l);e>-1/0&&e>=s.y-(o&&!u?.39999999999999997:.02)&&(l.y>=a&&(u=!0,c.copy(l)),s.y=e)}else{let e=this.field.heightAt(s.x,s.z);s.y<e&&(s.y=e)}}let _=this.wallDepth>=0?{point:this.wallP.clone(),normal:this.wallN.clone(),distance:Math.hypot(this.wallP.x-s.x,this.wallP.z-s.z),source:this.wallSource}:null;return{position:s,grounded:u,groundNormal:c,wall:_}}stepTry2=new W},v5=class{size;resolution;data;cell;constructor(e,t,n){if(this.size=e,this.resolution=t,this.data=n,n.length!==t*t)throw Error(`terrain.bin has ${n.length} samples, expected ${t*t}`);this.cell=e/(t-1)}heightAt(e,t){let n=this.size/2,r=this.inside(Math.min(n,Math.max(-n,e)),Math.min(n,Math.max(-n,t))),i=Math.abs(e)-n,a=Math.abs(t)-n;if(i<=0&&a<=0)return r;let o=Math.min(1,Math.hypot(Math.max(i,0),Math.max(a,0))/90);return r+(-14-r)*o*o*(3-2*o)}inside(e,t){let n=this.resolution,r=this.data,i=(e+this.size/2)/this.cell,a=(t+this.size/2)/this.cell,o=Math.min(n-2,Math.max(0,Math.floor(i))),s=Math.min(n-2,Math.max(0,Math.floor(a))),c=i-o,l=a-s,u=s*n+o,d=r[u],f=r[u+1],p=r[u+n],m=r[u+n+1];return c+l<=1?d+(f-d)*c+(p-d)*l:m+(p-m)*(1-c)+(f-m)*(1-l)}normalAt(e,t,n=new W){let r=this.cell*.5,i=this.heightAt(e-r,t)-this.heightAt(e+r,t),a=this.heightAt(e,t-r)-this.heightAt(e,t+r);return n.set(i,2*r,a).normalize()}facetAt(e,t,n){let r=this.resolution,i=this.data,a=(e+this.size/2)/this.cell,o=(t+this.size/2)/this.cell,s=Math.min(r-2,Math.max(0,Math.floor(a))),c=Math.min(r-2,Math.max(0,Math.floor(o))),l=c*r+s,u=i[l],d=i[l+1],f=i[l+r],p=i[l+r+1];return(a-s+o-c<=1?n.set(u-d,this.cell,u-f):n.set(f-p,this.cell,d-p)).normalize()}raycast(e,t,n){let r=0,i=e.y-this.heightAt(e.x,e.z);if(i<0)return 0;for(;r<n;){let a=Math.min(n-r,Math.max(.25,Math.min(8,i*.18))),o=r+a,s=e.y+t.y*o-this.heightAt(e.x+t.x*o,e.z+t.z*o);if(s<0){let n=r,i=o;for(let r=0;r<14;r++){let r=(n+i)/2;e.y+t.y*r<this.heightAt(e.x+t.x*r,e.z+t.z*r)?i=r:n=r}return n}if(r=o,i=s,a===0)break}return-1}},Y={wlTime:{value:0},wlWind:{value:new W(1,.4,1)},wlLightDir:{value:new W(.4,.8,.3)},wlLightCol:{value:new q(1,1,1)},wlSunDir:{value:new W(.4,.8,.3)},wlMoonDir:{value:new W(0,-1,0)},wlAmbSky:{value:new q},wlAmbGround:{value:new q},wlZenith:{value:new q},wlHorizon:{value:new q},wlSunGlow:{value:new q},wlAir:{value:new dr(.0016,.012,.45,0)},wlWet:{value:0},wlFocus:{value:new W},wlSubject:{value:new dr(0,0,0,0)},wlHeight:{value:null},wlNormal:{value:null},wlSplat:{value:null},wlNoise:{value:null},wlFire:{value:Array.from({length:2},()=>new dr)},wlWorld:{value:new W(1024,513,0)}},y5=e=>e.right<100,b5=`
uniform float wlTime; uniform vec3 wlWind; uniform vec3 wlLightDir; uniform vec3 wlLightCol;
uniform vec3 wlSunDir; uniform vec3 wlMoonDir; uniform vec3 wlAmbSky; uniform vec3 wlAmbGround;
uniform vec3 wlZenith; uniform vec3 wlHorizon; uniform vec3 wlSunGlow; uniform vec4 wlAir; uniform float wlWet;
uniform vec3 wlFocus; uniform vec4 wlSubject; uniform vec3 wlWorld;
uniform highp sampler2D wlHeight; uniform highp sampler2D wlNormal; uniform highp sampler2D wlSplat; uniform highp sampler2D wlNoise;
uniform vec4 wlFire[2];
`,x5=`
float wlTexel(ivec2 i) { return texelFetch(wlHeight, i, 0).r; }
float wlHeightAt(vec2 xz) {
  float halfSize = wlWorld.x * 0.5;
  vec2 c = clamp(xz, vec2(-halfSize), vec2(halfSize));
  vec2 g = (c / wlWorld.x + 0.5) * (wlWorld.y - 1.0);
  ivec2 i = clamp(ivec2(floor(g)), ivec2(0), ivec2(int(wlWorld.y) - 2));
  vec2 f = g - vec2(i);
  float b = wlTexel(i + ivec2(1, 0)), c1 = wlTexel(i + ivec2(0, 1));
  float h;
  if (f.x + f.y <= 1.0) { float a = wlTexel(i); h = a + (b - a) * f.x + (c1 - a) * f.y; }
  else { float e = wlTexel(i + ivec2(1)); h = e + (c1 - e) * (1.0 - f.x) + (b - e) * (1.0 - f.y); }
  float o = length(max(abs(xz) - halfSize, 0.0));
  return mix(h, ${(-14).toFixed(1)}, smoothstep(0.0, ${90 .toFixed(1)}, o));
}
vec2 wlMapUv(vec2 xz) { return ((xz / wlWorld.x + 0.5) * (wlWorld.y - 1.0) + 0.5) / wlWorld.y; }
vec4 wlNormalAt(vec2 xz) { return textureLod(wlNormal, wlMapUv(xz), 0.0); }
`,S5=`
vec3 wlSkyBase(vec3 d) {
  float y = max(d.y, 0.0);
  vec3 c = mix(wlHorizon, wlZenith, 1.0 - pow(1.0 - y, 3.2));
  float s = max(dot(d, wlSunDir), 0.0);
  float low = exp(-y * 5.0);
  c += wlSunGlow * (pow(s, 5.0) * 0.32 * low + pow(s, 48.0) * 0.35);
  return c;
}
/** rgb: colour of the haze, a: how much of it lies between the camera and a place. */
vec4 wlHaze(vec3 wpos) {
  vec3 v = wpos - cameraPosition;
  float d = length(v);
  vec3 dir = v / max(d, 1e-3);
  // Analytic exponential height fog.
  float k = wlAir.y;
  float dy = v.y * k;
  float integral = abs(dy) > 1e-3 ? (1.0 - exp(-dy)) / dy : 1.0;
  float od = wlAir.x * d * exp(-max(cameraPosition.y, 0.0) * k) * integral;
  float f = 1.0 - exp(-pow(od, 1.25));
  vec3 fogCol = wlSkyBase(normalize(vec3(dir.x, max(dir.y, 0.0) * 0.5 + 0.015, dir.z)));
  return vec4(fogCol, clamp(f, 0.0, 0.97));
}
vec3 wlFog(vec3 col, vec3 wpos) { vec4 z = wlHaze(wpos); return mix(col, z.rgb, z.a); }
`,C5=`
vec3 wlGrassCol(vec2 xz) {
  float a = textureLod(wlNoise, xz * 0.0031, 0.0).r;
  float b = textureLod(wlNoise, xz * 0.017 + 0.37, 0.0).g;
  vec3 deep = vec3(0.10, 0.215, 0.062), mid = vec3(0.19, 0.345, 0.075), light = vec3(0.33, 0.48, 0.115), dry = vec3(0.47, 0.43, 0.15);
  vec3 c = mix(deep, mid, smoothstep(0.25, 0.5, a));
  c = mix(c, light, smoothstep(0.45, 0.78, a * 0.65 + b * 0.4));
  return mix(c, dry, smoothstep(0.62, 0.85, b) * 0.4);
}
`,w5=`
const mat2 WL_R1 = mat2(0.921, 0.389, -0.389, 0.921), WL_R2 = mat2(0.74, -0.673, 0.673, 0.74);
/** Noise projected from the sides and from above. n: normal of the terrain. */
vec3 wlTriWeights(vec3 n) { vec3 w = pow(abs(n), vec3(4.0)); return w / (w.x + w.y + w.z); }
vec4 wlTri(vec3 p, vec3 w, mat2 m, float k) {
  return texture2D(wlNoise, m * p.zy * k) * w.x + texture2D(wlNoise, m * p.xz * k) * w.y + texture2D(wlNoise, m * p.xy * k) * w.z;
}
vec4 wlRockWide(vec3 p, vec3 w) { return wlTri(p, w, WL_R2, 0.0057); }
vec4 wlRockMid(vec3 p, vec3 w) { return wlTri(p, w, WL_R1, 0.019); }
/** 1: warm sandstone at the Emberfall side, 0: cool grey, also higher up. vary: local variation around 0.5. */
float wlRockWarm(vec3 p, float vary) {
  return smoothstep(0.2, 0.85, textureLod(wlNoise, p.xz * 0.0013 + 0.2, 0.0).r + 0.12 - p.y * 0.0024 + (vary - 0.5) * 0.5);
}
vec3 wlRockDark(float warm) { return mix(vec3(0.225, 0.22, 0.225), vec3(0.34, 0.195, 0.115), warm); }
vec3 wlRockLight(float warm) { return mix(vec3(0.46, 0.43, 0.37), vec3(0.6, 0.41, 0.26), warm); }
/** Rust in large, irregular fields. */
vec3 wlRockRust(vec3 rock, vec4 wide, vec4 mid) {
  return mix(rock, rock * vec3(1.16, 0.93, 0.76), smoothstep(0.5, 0.75, wide.b * 0.5 + mid.r * 0.5) * 0.7);
}
/** Average rock colour of the terrain at a place, without its small detail. */
vec3 wlRockTone(vec3 p, vec3 n) {
  vec3 w = wlTriWeights(n);
  vec4 wide = wlRockWide(p, w);
  float warm = wlRockWarm(p, wide.g);
  return wlRockRust((wlRockDark(warm) + wlRockLight(warm)) * 0.5, wide, wlRockMid(p, w));
}
vec3 wlDirtCol(float k) { return mix(vec3(0.27, 0.165, 0.085), vec3(0.47, 0.33, 0.185), smoothstep(0.3, 0.7, k)); }
/** Below white, so that sunlight does not burn it out: hollows are blue, crests bright. */
vec3 wlSnowCol(float k) { return mix(vec3(0.3, 0.41, 0.6), vec3(0.55, 0.59, 0.66), smoothstep(0.28, 0.6, k)); }
`,T5=`
{
  diffuseColor.rgb *= vRockTint;
  vec2 uv = wlMapUv(vWPos.xz);
  vec4 sp = textureLod(wlSplat, uv, 0.0);
  float dist = length(vWPos - cameraPosition);
  float near = 1.0 - smoothstep(5.0, 32.0, dist);
  if (near > 0.001) {
    vec3 w = wlTriWeights(wlN);
    vec4 rc = wlTri(vWPos, w, WL_R2, 0.55);
    vec4 rm = wlTri(vWPos, w, WL_R1, 1.5);
    float crack = smoothstep(0.78, 0.96, rc.b) * 0.55 + smoothstep(0.80, 0.97, rm.b) * 0.35;
    diffuseColor.rgb *= mix(1.0, (0.86 + 0.28 * rm.a) * (1.0 - crack * 0.26), near);
    vec3 micro = (vec3(rm.r, rm.g, rm.a) - 0.5) * 0.26 + (vec3(rc.g, rc.r, rc.a) - 0.5) * 0.22;
    wlN = normalize(wlN + micro * near);
    wlAo *= 1.0 - crack * 0.18 * near;
  }
  if (sp.a > 0.15) {
    vec4 sn = textureLod(wlNoise, vWPos.xz * 0.23 + vWPos.y * 0.07, 0.0);
    float ledgeSnow = smoothstep(0.2, 0.6, sp.a) * smoothstep(0.42, 0.78, wlN.y + (sn.g - 0.5) * 0.28);
    diffuseColor.rgb = mix(diffuseColor.rgb, wlSnowCol(sn.r), ledgeSnow * 0.85);
    wlRim = mix(0.6, 0.75, ledgeSnow);
  } else {
    wlRim = 0.6;
  }
  float above = vWPos.y - wlHeightAt(vWPos.xz);
  if (above < 1.8) {
    vec4 nz = textureLod(wlNoise, vWPos.xz * 0.19 + vWPos.y * 0.11, 0.0);
    float foot = smoothstep(1.3, 0.1, above + (nz.g - 0.5) * 1.6) * smoothstep(0.66, 0.8, textureLod(wlNormal, uv, 0.0).y) * (1.0 - smoothstep(0.3, 0.6, sp.b));
    vec3 ground = mix(wlGrassCol(vWPos.xz) * 0.62, wlDirtCol(nz.g), smoothstep(0.38, 0.56, sp.g));
    ground = mix(ground, wlSnowCol(nz.r), smoothstep(0.4, 0.55, sp.a));
    diffuseColor.rgb = mix(diffuseColor.rgb, ground, foot * 0.75);
  }
}
`,E5=`
{
  vec2 uv = wlMapUv(vWPos.xz);
  vec4 sp = textureLod(wlSplat, uv, 0.0);
  float dist = length(vWPos - cameraPosition);
  float near = 1.0 - smoothstep(5.0, 30.0, dist);
  if (near > 0.001) {
    vec3 w = wlTriWeights(wlN);
    vec4 rm = wlTri(vWPos, w, WL_R1, 1.4);
    float crack = smoothstep(0.79, 0.96, rm.b);
    diffuseColor.rgb *= mix(1.0, (0.88 + 0.24 * rm.a) * (1.0 - crack * 0.22), near);
    // A wall the sun only grazes sits on the edge between light and shade, where the grain would turn into blotches.
    float graze = smoothstep(0.08, 0.34, abs(dot(wlN, wlLightDir)));
    wlN = normalize(wlN + (vec3(rm.r, rm.g, rm.a) - 0.5) * 0.22 * near * graze);
    wlAo *= 1.0 - crack * 0.14 * near;
  }
  if (sp.a > 0.22) {
    vec4 sn = textureLod(wlNoise, vWPos.xz * 0.24 + vWPos.y * 0.08, 0.0);
    float cap = smoothstep(0.24, 0.6, sp.a) * smoothstep(0.36, 0.74, wlN.y + (sn.g - 0.5) * 0.26);
    diffuseColor.rgb = mix(diffuseColor.rgb, wlSnowCol(sn.r * 0.6 + 0.3), cap * 0.9);
    wlRim = mix(wlRim, 0.75, cap);
  }
}
`,e7=`
/** The scene is stored with 6 bits of mantissa (5 for blue); noise of one step hides the bands in smooth gradients. */
vec3 wlDither(vec3 c) {
  float d = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  return c * (1.0 + d * vec3(0.0156, 0.0156, 0.0312));
}
`,t7=`
${e7}
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 1
float wlSun(sampler2DShadow map, vec4 at, DirectionalLightShadow l) {
  #ifdef WL_LEAF
    // Foliage is far too busy to show a finer filter than the four texels of one lookup.
    return at.z + l.shadowBias > 1.0 ? 1.0 : texture(map, vec3(at.xy, at.z + l.shadowBias));
  #else
    return getShadow(map, l.shadowMapSize, 1.0, l.shadowBias, l.shadowRadius, at);
  #endif
}
#endif
float wlShadow() {
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 1
    if (!receiveShadow) return 1.0;
    vec3 a = vDirectionalShadowCoord[0].xyz;
    vec2 ea = abs(a.xy - 0.5) * 2.0;
    float inNear = 1.0 - smoothstep(0.86, 0.98, max(ea.x, ea.y));
    float s0 = 1.0, s1 = 1.0;
    if (inNear > 0.0) s0 = wlSun(directionalShadowMap[0], vDirectionalShadowCoord[0], directionalLightShadows[0]);
    if (inNear < 1.0) {
      vec2 eb = abs(vDirectionalShadowCoord[1].xy - 0.5) * 2.0;
      float edge = max(eb.x, eb.y);
      if (edge < 0.98) s1 = mix(wlSun(directionalShadowMap[1], vDirectionalShadowCoord[1], directionalLightShadows[1]), 1.0, smoothstep(0.8, 0.98, edge));
    }
    return mix(s1, s0, inNear);
  #else
    return 1.0;
  #endif
}
/** Warm light of the campfires, softly stepped like the sun. */
vec3 wlFireLight(vec3 albedo, vec3 n, vec3 wpos) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    if (wlFire[i].w <= 0.0) continue;
    vec3 l = wlFire[i].xyz - wpos;
    float d = length(l), k = max(0.0, 1.0 - d / ${15 .toFixed(1)});
    if (k <= 0.0) continue;
    float facing = smoothstep(-0.25, 0.4, dot(n, l / max(d, 0.05))) * 0.85 + 0.15;
    // Redder further out, where the light is weak.
    sum += mix(vec3(1.0, 0.37, 0.12), vec3(1.0, 0.46, 0.16), k * k) * (wlFire[i].w * k * k / (1.0 + d * d * 0.055) * facing);
  }
  return albedo * sum;
}
/** n: world normal; v: world direction to the camera; trans: light through thin leaves; ao: 0..1; soft: 1 for a wide, calm edge of the shade */
vec3 wlShade(vec3 albedo, vec3 n, vec3 v, float shadow, float trans, float ao, float rim, float soft) {
  float ndl = dot(n, wlLightDir);
  float lit = smoothstep(-0.04 - 0.1 * soft, 0.2 + 0.3 * soft, ndl) * 0.7 + smoothstep(0.38, 0.72, ndl) * 0.3;
  lit *= shadow;
  vec3 amb = mix(wlAmbGround, wlAmbSky, n.y * 0.5 + 0.5) * ao;
  vec3 c = albedo * (wlLightCol * lit + amb);
  float back = pow(max(dot(-v, wlLightDir), 0.0), 2.5);
  c += albedo * vec3(1.05, 1.15, 0.55) * wlLightCol * trans * (back * 0.75 + 0.12 * (1.0 - lit)) * (0.25 + 0.75 * shadow);
  float r = pow(1.0 - max(dot(n, v), 0.0), 3.5) * rim;
  c += (albedo * 0.6 + 0.12) * r * (wlLightCol * (0.25 + 0.75 * shadow) * smoothstep(-0.5, 0.5, ndl) * 0.55 + wlAmbSky * 0.45);
  return c;
}
`,n7=`
vec4 wlW = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  wlW = instanceMatrix * wlW;
#endif
wlW = modelMatrix * wlW;
#ifdef WL_LEAF
{
  float hgt = clamp(position.y * 0.22, 0.0, 1.3);
  float ph = dot(wlW.xz, vec2(0.13, 0.17));
  float gust = sin(wlTime * 1.1 + ph) * 0.5 + 0.5;
  wlW.xz += wlWind.xy * hgt * (0.03 + 0.07 * gust);
  wlW.xyz += vec3(sin(wlTime * 3.1 + wlW.y * 2.3 + ph * 9.0), sin(wlTime * 2.6 + wlW.x * 2.1), cos(wlTime * 2.9 + wlW.z * 2.2 + ph * 7.0))
    * 0.028 * wlWind.z * min(hgt * 3.0, 1.0);
}
#endif
#if defined(WL_FADE) && defined(USE_INSTANCING)
  vFade = aFade;
#endif
#ifdef WL_VWPOS
  vWPos = wlW.xyz;
#endif
#ifdef WL_MODEL
  vHaze = wlHaze(wlW.xyz);
#endif
#ifdef WL_ROCK
{
  // The regional colour relative to the model's own, so its painted light and dark stay. Moss (green) keeps its colour.
  vRockTint = mix(wlRockTone(wlW.xyz, normalize(wlNormalAt(wlW.xz).xyz)) / vec3(0.32, 0.283, 0.24), vec3(1.0), smoothstep(0.97, 1.08, vColor.g / max(vColor.r, 0.001)));
}
#endif
vec4 mvPosition = viewMatrix * wlW;
gl_Position = projectionMatrix * mvPosition;
`,r7=`
#ifdef WL_FADE
flat varying float vFade;
#endif
#ifdef WL_CLEAR
/** How much of a leaf to draw: none at the lens, and a thin veil in a cone from the camera to the player. */
float wlLeafKeep(vec3 wpos) {
  vec3 p = wpos - cameraPosition;
  float keep = smoothstep(0.9, 3.2, length(p));
  vec3 a = wlSubject.xyz - cameraPosition;
  float len = max(length(a), 0.01), t = dot(p, a) / len;
  float along = clamp(t / len, 0.0, 1.0);
  float inner = mix(0.4, 0.8, along);
  float side = smoothstep(inner, inner + 0.75, length(p - a * (t / len)));
  // Low plants around the player's own feet stay whole; branches at body height clear right up to the player.
  float low = mix(1.0, smoothstep(-0.9, -0.4, wpos.y - wlSubject.y), smoothstep(0.55, 0.85, along));
  float veil = (1.0 - side) * step(0.0, t) * (1.0 - smoothstep(len - 0.3, len + 0.15, t)) * low * wlSubject.w;
  return keep * (1.0 - 0.92 * veil);
}
#endif
void main() {
  #ifdef WL_FADE
  {
    float wlDots = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
    // The new level fills exactly the dots that the old one leaves.
    if (vFade > 0.0 ? wlDots >= vFade : wlDots < -vFade) discard;
    #ifdef WL_CLEAR
    if (wlDots >= wlLeafKeep(vWPos)) discard;
    #endif
  }
  #endif
`,i7=`
#if defined(USE_ENVMAP) || defined(DISTANCE) || defined(USE_SHADOWMAP) || defined(USE_TRANSMISSION) || NUM_SPOT_LIGHT_COORDS > 0
  vec4 worldPosition = wlW;
  #ifdef WL_TERRAIN
    // The 2 m folds of a cliff would shade each other in upright slashes, so shadows are looked up a little off the face.
    worldPosition.xyz += normalize(vec3(objectNormal.x, 0.15, objectNormal.z)) * 1.5 * smoothstep(0.7, 0.35, objectNormal.y);
  #endif
#endif
`,a7=`
vec3 wlN = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
vec3 wlV = normalize(cameraPosition - vWPos);
WL_ALBEDO_HOOK
float wlSh = wlShadow();
#ifdef WL_SKIN
  // Small features and hair would cut hard shapes into a face: their shadows stay lighter, and light bleeds warmly into the shade.
  wlSh = mix(0.22 * WL_SKIN, 1.0, wlSh);
  float wlLitSide = smoothstep(-0.1, 0.5, dot(wlN, wlLightDir)) * wlSh;
  vec3 wlBleed = diffuseColor.rgb * vec3(1.0, 0.64, 0.52) * WL_SKIN * (dot(wlAmbSky + wlAmbGround, vec3(0.1667)) * 0.5 * (1.0 - 0.7 * wlLitSide));
#else
  const vec3 wlBleed = vec3(0.0);
#endif
vec3 wlCol = wlShade(diffuseColor.rgb, wlN, wlV, wlSh, wlTrans, wlAo, wlRim, wlSoft) + wlBleed + wlFireLight(diffuseColor.rgb, wlN, vWPos);
#if NUM_POINT_LIGHTS > 0
{
  vec3 geometryPosition = -vViewPosition;
  IncidentLight pl;
  PointLight pointLight;
  #pragma unroll_loop_start
  for (int i = 0; i < NUM_POINT_LIGHTS; i++) {
    pointLight = pointLights[i];
    getPointLightInfo(pointLight, geometryPosition, pl);
    wlCol += diffuseColor.rgb * pl.color * RECIPROCAL_PI * (smoothstep(-0.1, 0.25, dot(normal, pl.direction)) * 0.75 + 0.1);
  }
  #pragma unroll_loop_end
}
#endif
#ifdef WL_GLOW
  #ifdef USE_COLOR
    totalEmissiveRadiance *= vColor.rgb;
  #endif
#endif
#ifdef WL_VHAZE
  vec3 outgoingLight = mix(wlCol + totalEmissiveRadiance, vHaze.rgb, vHaze.a);
#else
  vec3 outgoingLight = wlFog(wlCol + totalEmissiveRadiance, vWPos);
#endif
#ifdef WL_TERRAIN
  outgoingLight = wlDither(outgoingLight);
#endif
`;function o7(e,t){return e.fog=!1,e.onBeforeCompile=e=>{Object.assign(e.uniforms,Y,t.uniforms);let n=`#define WL_VWPOS
${t.leaf?`#define WL_LEAF
`:``}${t.glow?`#define WL_GLOW
`:``}${t.fade?`#define WL_FADE
`:``}${t.fade&&t.clear?`#define WL_CLEAR
`:``}${t.key===`terrain`?`#define WL_TERRAIN
`:``}${t.vertexHaze||t.key===`model`?`#define WL_VHAZE
`:``}${t.key===`model`?`#define WL_MODEL
`:``}${t.rock?`#define WL_ROCK
`:``}${t.skin?`#define WL_SKIN ${t.skin.toFixed(2)}
`:``}`;e.vertexShader=n+e.vertexShader.replace(`void main() {`,`${b5}${x5}${t.key===`model`?`${S5}varying vec4 vHaze;`:``}${t.rock?`${w5}varying vec3 vRockTint;`:``}${t.vertexPars??``}
varying vec3 vWPos;
#ifdef WL_FADE
attribute float aFade; flat varying float vFade;
#endif
void main() {`).replace(`#include <beginnormal_vertex>`,t.vertexNormal??`#include <beginnormal_vertex>`).replace(`#include <begin_vertex>`,t.vertexBegin??`#include <begin_vertex>`).replace(`#include <project_vertex>`,n7).replace(`#include <worldpos_vertex>`,i7),e.fragmentShader=n+e.fragmentShader.replace(`void main() {`,`varying vec3 vWPos;
${b5}${x5}${S5}${C5}${t7}${t.key===`model`?`varying vec4 vHaze;`:``}${w5}${t.rock?`varying vec3 vRockTint;`:``}${t.fragmentPars??``}
${r7}`).replace(`#include <normal_fragment_begin>`,t.leaf?`float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`:`#include <normal_fragment_begin>`).replace(/#include <lights_toon_fragment>[\s\S]*?vec3 outgoingLight = [^;]*;/,a7.replace(`WL_ALBEDO_HOOK`,`float wlTrans = ${t.leaf?`1.0`:`0.0`}; float wlAo = 1.0; float wlRim = ${t.leaf||t.skin?`0.5`:`1.0`}; float wlSoft = ${(t.skin??0).toFixed(2)};
${t.albedo??(t.rock?T5:t.stone?E5:``)}`))},e.customProgramCacheKey=()=>`wl-${t.key}-${+!!t.leaf}${+!!t.glow}${+!!t.fade}${+!!t.clear}${+!!t.rock}${+!!t.stone}${t.skin??0}`,e}function s7(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,Y,t.uniforms),e.vertexShader=(t.leaf?`#define WL_LEAF
`:``)+e.vertexShader.replace(`void main() {`,`${b5}${x5}${t.vertexPars??``}
void main() {`).replace(`#include <begin_vertex>`,t.vertexBegin??`#include <begin_vertex>`).replace(`#include <project_vertex>`,n7)},e.customProgramCacheKey=()=>`wld-${t.key}-${+!!t.leaf}`,e}function c7(e,t,n){let r=new Float32Array(t*t),i=n>>>0;for(let e=0;e<r.length;e++)i=Math.imul(i,1664525)+0x3c6ef35f>>>0,r[e]=(i>>>8)/0xffffff;let a=new Float32Array(e*e);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let o=i/e*t,s=n/e*t,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(e,n)=>r[n%t*t+e%t];a[n*e+i]=(f(c,l)*(1-u)+f(c+1,l)*u)*(1-d)+(f(c,l+1)*(1-u)+f(c+1,l+1)*u)*d}return a}function l7(e=256){let n=(t,n,r)=>{let i=new Float32Array(e*e),a=.5,o=0;for(let s=0,c=t;s<n&&c<=e/2;s++,c*=2,a*=.5){let t=c7(e,c,r+s*977);for(let e=0;e<i.length;e++)i[e]+=t[e]*a;o+=a}let s=1e9,c=-1e9;for(let e of i)s=Math.min(s,e),c=Math.max(c,e);for(let e=0;e<i.length;e++)i[e]=(i[e]-s)/(c-s);return i},r=n(4,5,11),i=n(8,5,71),a=n(48,2,5),o=[],c=99;for(let e=0;e<144;e++){let t=()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/2**32;o.push([(e%12+t())/12,(Math.floor(e/12)+t())/12])}let u=new Uint8Array(e*e*4);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let s=n/e,c=t/e,l=Math.floor(s*12),d=Math.floor(c*12),f=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=o[(d+e+12)%12*12+(l+t+12)%12],r=Math.abs(n[0]-s),i=Math.abs(n[1]-c);r=Math.min(r,1-r),i=Math.min(i,1-i),f=Math.min(f,Math.hypot(r,i))}let p=t*e+n;u.set([r[p]*255,i[p]*255,Math.min(1,f*12)*255,a[p]*255],p*4)}let d=new Sc(u,e,e,T);return d.wrapS=d.wrapT=t,d.magFilter=s,d.minFilter=l,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,d}function u7(e,t){let n=e.resolution,r=e.data,a=new Sc(r,n,n,O,g);a.magFilter=a.minFilter=i,a.needsUpdate=!0;let o=new Uint16Array(n*n*4),c=(e,t)=>r[Math.min(n-1,Math.max(0,t))*n+Math.min(n-1,Math.max(0,e))],l=xm.toHalfFloat,u=new W;for(let t=0;t<n;t++)for(let r=0;r<n;r++){u.set(c(r-1,t)-c(r+1,t),2*e.cell,c(r,t-1)-c(r,t+1)).normalize();let i=0;for(let[e,n]of[[5,0],[-5,0],[0,5],[0,-5],[3,3],[-3,3],[3,-3],[-3,-3]])i+=c(r+e,t+n);let a=(i/8-c(r,t))/(e.cell*5),s=(t*n+r)*4;o[s]=l(u.x),o[s+1]=l(u.y),o[s+2]=l(u.z),o[s+3]=l(Math.min(1.25,Math.max(.45,1-a*.7)))}let d=new Sc(o,n,n,T,_);d.magFilter=d.minFilter=s,d.needsUpdate=!0;let f=new Sc(t,n,n,T);f.magFilter=f.minFilter=s,f.needsUpdate=!0,Y.wlHeight.value=a,Y.wlNormal.value=d,Y.wlSplat.value=f}var d7=`wren elder_tamsin traveling_tinker mossling mossling_brute hollow_wisp hollow_warden gale_stalker
rabbit squirrel bird butterfly dragonfly fish
tree_oak_a tree_oak_b tree_pine_a tree_pine_b tree_birch_a bush_a fern_a flower_a flower_b reed_a rock_a rock_b rock_c cliff_a cliff_b log_a
ruin_wall ruin_arch ruin_pillar ruin_pillar_broken ruin_floor beacon skygate hut camp_tent palisade bridge windpost_vault wind_shrine wind_shrine_leaf wind_shrine_water wind_shrine_high
sword shield glider club chest campfire apple mushroom crate barrel signpost wind_chime lore_tablet field_note dispatch_board supply_basket rest_bunk hut_door courier_satchel mail_box vault_door vault_pedestal trial_pennant cooking_pot shrine_vane shrine_bell
bridgewright_corin keeper_maren watcher_oren watch_lamp bridge_wedge`.split(/\s+/),f7=new Set(`wren elder_tamsin mossling mossling_brute hollow_wisp hollow_warden sword beacon chest campfire skygate`.split(` `)),p7=[500,1e3,2e3];function m7(e){return e.replace(/\.\d+$/,``)}var h7=e=>e.name.startsWith(`M_Glow`),g7=e=>e.name.startsWith(`M_Leaf`),_7=e=>e.name.startsWith(`M_Stone`),v7=new Set([`M_Wren`,`M_ElderTamsin`,`M_TravelingTinker`,`M_BridgewrightCorin`,`M_KeeperMaren`,`M_WatcherOren`]),y7=e=>e.name.startsWith(`M_Skin`)?1:v7.has(e.name)?.5:0,b7=new Set([`hut`,`campfire`,`windpost_vault`,`vault_door`,`vault_pedestal`,`trial_pennant`,`cooking_pot`,`wind_shrine`,`wind_shrine_leaf`,`wind_shrine_water`,`wind_shrine_high`]),x7={wind_shrine:[65,450],wind_shrine_leaf:[65,450],wind_shrine_water:[80,450],wind_shrine_high:[70,450]};function S7(e,t=!1){if(Array.isArray(e)||h7(e)||g7(e)||t&&_7(e)||y7(e)||e.name.startsWith(`M_Berry`)||e.name===`M_ClothGlider`)return!1;let n=e;return n.vertexColors&&!n.map&&!n.emissiveMap&&!n.transparent&&!n.alphaTest&&n.color?.getHex()===0xffffff&&n.emissive?.getHex()===0}function C7(e,t,n=!1){let r=[];e.traverse(e=>{e.children.length>1&&r.push(e)});for(let e of r)for(let r of[0,2]){let i=e.children.filter(e=>e.isMesh&&t(e)&&S7(e.material,n)&&e.material.side===r),a=i[0];if(i.length<2||!a)continue;let o=e=>[`position`,`normal`,`color`,`skinIndex`,`skinWeight`].map(t=>{let n=e.getAttribute(t);return n?`${t} ${n.itemSize} ${n.normalized} ${n.array.constructor.name}`:``}).join()+!!e.index;if(i.some(e=>o(e.geometry)!==o(a.geometry)||Object.keys(e.geometry.morphAttributes).length))continue;for(let e of i)for(let t of Object.keys(e.geometry.attributes))/^(uv|tangent)/.test(t)&&e.geometry.deleteAttribute(t);let s=wb(i.map(e=>e.geometry));if(s){a.geometry=s;for(let e of i.slice(1))e.removeFromParent()}}}function w7(e){e.isMesh&&(e.onBeforeShadow=(e,t,n,r,i)=>{y5(r)||i.setDrawRange(0,-1)},e.onAfterShadow=(e,t,n,r,i)=>{i.setDrawRange(0,1/0)})}function T7(e){let t=0;return e.traverse(e=>{let n=e.geometry;n&&(t+=(n.index??n.getAttribute(`position`)).count/3)}),t}var E7=class{baseUrl;strict;wait;records=new Map;converted=new Map;depthMats=new Map;warned=new Set;loader=new n8;constructor(e,t=!0,n=e=>new Promise(t=>{setTimeout(t,e)})){this.baseUrl=e,this.strict=t,this.wait=n}async loadAll(e,t){let n=[...new Set(e)],r=n.length,i=[],a=0;await Promise.all(Array.from({length:6},async()=>{for(let e=n.shift();e;e=n.shift()){let o=await this.loadWithRetries(e);if(o!==null){if(this.strict&&f7.has(e))throw n.length=0,new o5(`The model ${e} could not be loaded: ${o}`);i.push(`${e} (${o})`)}t(++a,r)}})),i.length&&console.warn(`Models that could not be loaded, ${this.strict?`left out`:`using placeholders`}: ${i.sort().join(`, `)}`)}async loadWithRetries(e){for(let t=0;;t++){try{return await this.load(e,t>0),null}catch(e){if(!this.strict||t>=p7.length)return e instanceof Error?e.message:String(e)}await this.wait(p7[t])}}async load(e,t){let n=(await a5(`${this.baseUrl}${e}.glb`,t?{cache:`reload`}:void 0)).data.buffer,r=new DataView(n);if(n.byteLength<20||r.getUint32(0,!0)!==0x46546c67)throw Error(`not a model file`);if(r.getUint32(8,!0)!==n.byteLength)throw Error(`incomplete file`);let i=await this.loader.parseAsync(n,``);this.records.set(e,this.prepare(e,i.scene,i.animations,e=>i.parser.associations.get(e)?.nodes===void 0))}prepare(e,t,n,r){t.updateMatrixWorld(!0),C7(t,r,b7.has(e));let i=!1,a=!1,o=[],s=[],c=[],l=null;t.traverse(e=>{let t=/_LOD(\d)$/.exec(m7(e.name));if(e.name.startsWith(`COL_`)?(l??=e,o.push(e)):t&&t[1]!==`0`&&o.push(e),t){s[Number(t[1])]=e;let n=c[Number(t[1])]=[];e.traverse(e=>{let t=e;if(!t.isMesh||e.name.startsWith(`COL_`))return;t.material=Array.isArray(t.material)?t.material.map(e=>this.convert(e)):this.convert(t.material);let r=Array.isArray(t.material)?t.material[0]:t.material;n.push({geometry:t.geometry,material:r,matrix:t.matrixWorld.clone()})})}});let u=l?h5(l,null):null;for(let e of o)e.removeFromParent();let d=s.filter(Boolean);for(let e of[t,...d.slice(1)])e.traverse(e=>{let t=e;if(!t.isMesh)return;!Array.isArray(t.material)&&!this.isConverted(t.material)&&(t.material=this.convert(t.material));let n=t.material;a||=h7(n),t.castShadow=t.receiveShadow=!0,g7(n)&&(t.customDepthMaterial=this.depthFor(n)),t.isSkinnedMesh&&(i=!0,t.computeBoundingSphere(),t.boundingSphere.radius*=1.8)});let f=c.filter(Boolean);f.length||console.warn(`${e}.glb has no ${e}_LOD0 node`);let p=new ha().setFromObject(t).getBoundingSphere(new ho);if(d.length>1&&(i||!n.length&&T7(d[0])>8e3)){let t=c5(p.radius,d.length,`medium`),n=new ds;n.name=`${e}_LOD`,d[0].parent.add(n),d.forEach((r,i)=>{n.attach(r),n.levels.push({object:r,distance:i?x7[e]?.[i-1]??t[i-1]*2.5:0,hysteresis:.06}),r.visible=i===0})}return{name:e,root:t,clips:new Map(n.map(e=>[e.name,e])),lods:f,collider:u?new Cb(u):null,sphere:p,skinned:i,hasGlow:a,placeholder:!1}}isConverted(e){return e.userData.wl===!0}convert(e){if(this.isConverted(e))return e;let t=this.converted.get(e);return t||this.converted.set(e,t=this.make(e)),t}variants=new Map;fading(e){let t=this.variants.get(e);return t||this.variants.set(e,t=this.make(e,!0)),t}make(e,t=!1){let n=h7(e),r=g7(e),i=new od({name:e.name,color:e.color,map:e.map??null,vertexColors:e.vertexColors,side:e.side,transparent:e.transparent,opacity:e.opacity,alphaTest:e.alphaTest,emissiveMap:e.emissiveMap??null,emissive:e.emissive,emissiveIntensity:e.emissiveIntensity});return n&&i.emissive.getHex()===0&&i.emissive.set(0xffffff),i.alphaTest>0&&(i.alphaToCoverage=!0),i.userData.wl=!0,o7(i,{key:`model`,leaf:r,glow:n,rock:e.name.startsWith(`M_CliffRock`)&&e.vertexColors,stone:_7(e),skin:y7(e),fade:t,clear:t&&(r||e.name.startsWith(`M_Berry`))})}depthFor(e){let t=this.depthMats.get(e);if(!t){let n=e;t=s7(new sd({map:n.map,alphaTest:n.alphaTest,side:2}),{key:`model`,leaf:g7(e)}),this.depthMats.set(e,t)}return t}has(e){return this.records.has(e)}record(e){return(this.records.get(e)??this.records.get(`~${e}`))||null}fires=[];bodies=[];spawn(e){let t=this.record(e);if(!t){let t=new vi;return t.name=e,t.userData.asset=e,{root:t,clips:new Map,mixer:null}}let n=t.skinned?e8(t.root):t.root.clone(!0);if(n.name=e,n.userData.asset=e,t.collider&&(n.userData.collider=t.collider),e===`campfire`){let e=n.getObjectByName(`campfire_flame`)??null;e?.traverse(e=>{e.castShadow=!1}),this.fires.push({root:n,flame:e})}if(e===`windpost_vault`){let e=n.getObjectByName(`vault_lantern`);e&&this.fires.push({root:e,flame:null,yOffset:-.08})}if(e===`watch_lamp`){let e=n.getObjectByName(`lamp_flame`);e&&this.fires.push({root:e,flame:e,yOffset:0})}if((t.skinned||t.sphere.radius<1.8)&&n.traverse(w7),t.skinned&&this.bodies.push({root:n,feet:[`foot_L`,`foot_R`].map(e=>n.getObjectByName(e)).filter(e=>!!e),size:t.sphere.radius}),t.hasGlow){let e=new Map;n.traverse(t=>{let n=t;if(!n.isMesh||Array.isArray(n.material)||!h7(n.material))return;let r=e.get(n.material);r||e.set(n.material,r=this.make(n.material)),n.material=r})}return{root:n,clips:t.clips,mixer:t.clips.size?new sm(n):null}}dispose(){for(let e of this.records.values())for(let t of e.lods)for(let e of t)e.geometry.dispose();for(let e of this.converted.values())e.map?.dispose(),e.dispose();for(let e of this.depthMats.values())e.dispose();for(let e of this.variants.values())e.dispose()}};function e9(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var t9=e=>440*2**((e-69)/12),n9=e=>Math.min(1,Math.max(0,e)),X=(e,t,n)=>{let r=n9((e-t)/(n-t));return r*r*(3-2*r)},r9=(e,t)=>typeof e==`number`?e:e(t),Z=(e,t)=>n=>n<e?.5-.5*Math.cos(Math.PI*n/e):Math.exp(-(n-e)/t),Q=(e,t,n)=>r=>X(r,0,e)*(1-X(r,e+t,e+t+n)),$=(...e)=>t=>{let n=n9(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return e[r]*(e[r+1]/e[r])**(n-r)},i9=class{sr;a=0;b=0;g=0;k=1;d=1;constructor(e){this.sr=e}set(e,t){this.g=Math.tan(Math.PI*Math.min(.45,Math.max(10,e)/this.sr)),this.k=1/t,this.d=1/(1+this.g*(this.g+this.k))}run(e,t){let n=e-this.b,r=this.d*(this.a+this.g*n),i=this.b+this.g*r;return this.a=2*r-this.a,this.b=2*i-this.b,t===`lp`?i:t===`bp`?r*this.k:e-this.k*r-i}},a9=class{sr;r;d;constructor(e,t,n){this.sr=t,this.r=n,this.d=new Float32Array(Math.ceil(e*t))}get seconds(){return this.d.length/this.sr}rand(e,t){return e+(t-e)*this.r()}span(e,t,n){let r=Math.max(0,Math.round(e*this.sr)),i=Math.min(Math.round(t*this.sr),this.d.length-r),a=Math.min(i,Math.round(.004*this.sr));for(let e=0;e<i;e++)this.d[r+e]+=n(e,e/i,e/this.sr)*Math.min(1,(i-1-e)/a)}noise(e){let t=new i9(this.sr),n=e.q??.7,r=e.mode??`bp`;return this.span(e.t??0,e.len,(i,a,o)=>(i%16==0&&t.set(r9(e.f,a),n),t.run(this.r()*2-1,r)*e.env(o)*e.amp)),this}tone(e){let t=0,n=e.shape??`sine`;return this.span(e.t??0,e.len,(r,i,a)=>{let o=r9(e.f,i)*(1+(e.vibrato??0)*Math.sin(a*33))/this.sr;return t=(t+o)%1,(n===`sine`?Math.sin(t*2*Math.PI):n===`tri`?1-4*Math.abs(t-.5):o9(t,o))*e.env(a)*e.amp}),this}modes(e,t,n=1,r=.001){for(let[i,a,o]of t){let t=2*Math.PI*i/this.sr,s=6.9/o;if(i>this.sr*.45)continue;let c=this.r()*.6;this.span(e,o*1.05,(e,i,o)=>Math.sin(t*e+c)*Math.min(1,o/r)*Math.exp(-o*s)*a*n)}return this}voice(e){let t=e.formants.map(()=>new i9(this.sr)),n=0,r=0,i=1;return this.span(e.t??0,e.len,(a,o,s)=>{a%16==0&&(e.formants.forEach(([e,n],r)=>t[r].set(r9(e,o),n)),i+=(1+(this.r()-.5)*.12-i)*.06);let c=r9(e.f,o)*i/this.sr;n=(n+c)%1,r=(r+(e.rate??30)*i*i/this.sr)%1;let l=1-(e.rough??0)*(.5+.5*Math.cos(r*2*Math.PI))**2,u=o9(n,c)*l+(this.r()*2-1)*(e.breath??0),d=0;for(let n=0;n<t.length;n++)d+=t[n].run(u,`bp`)*e.formants[n][2];return d*e.env(s)*e.amp}),this}pluck(e,t,n,r,i=.5){let a=this.sr/t-.5,o=Math.floor(a),s=a-o,c=new Float32Array(o+1),l=0;for(let e=0;e<=o;e++)l+=(this.r()*2-1-l)*(.15+i*.75),c[e]=l;let u=0;for(let e of c)u+=e/(o+1);for(let e=0;e<=o;e++)c[e]-=u;let d=10**(-3/(t*n)),f=0,p=0;return this.span(e,n,(e,t,n)=>{let i=c[f],a=i+(c[(f+1)%(o+1)]-i)*(1-s);return c[f]=(a*.5+p*.5)*d,p=a,f=(f+1)%(o+1),a*r*Math.min(1,n/.0015)}),this}grains(e,t,n,r,i){for(let a=0;a<n;a++){let n=this.r()**r;i(e+n*t,n)}return this}bubble(e,t,n,r=.05){return this.tone({t:e,len:r,amp:n,f:$(t,t*1.6),env:Z(.004,r*.3)})}drive(e){for(let t=0;t<this.d.length;t++)this.d[t]=Math.tanh(this.d[t]*e)/e;return this}finish(e,t=30){let n=this.d,r=new i9(this.sr);r.set(t,.7);let i=Math.round(8e-4*this.sr),a=Math.min(n.length>>1,Math.round(.02*this.sr));for(let e=0;e<n.length;e++)n[e]=r.run(n[e],`hp`)*Math.min(1,e/i)*Math.min(1,(n.length-1-e)/a);return s9(n,this.sr,e)}};function o9(e,t){let n=2*e-1;if(e<t){let r=e/t;n-=r+r-r*r-1}else if(e>1-t){let r=(e-1)/t;n-=r*r+r+r+1}return n}function s9(e,t,n,r=.92){let i=l9(e,t);if(!Number.isFinite(i))return e;let a=10**((n-i)/20),o=r*.7,s=r-o;for(let t=0;t<e.length;t++){let n=e[t]*a,r=Math.abs(n);e[t]=r<=o?n:Math.sign(n)*(o+s*Math.tanh((r-o)/s))}return e}function c9(e,t){let n=new Float32Array(e.subarray(0,t)),r=Math.min(t,e.length-t);for(let i=0;i<r;i++){let a=i/r*Math.PI/2;n[i]=e[i]*Math.sin(a)+e[t+i]*Math.cos(a)}return n}function l9(e,t,n=.1){let r=d9(t),i=function(e){let t=Math.tan(Math.PI*38.1355/e),n=.50033,r=1+t/n+t*t;return u9(1,-2,1,2*(t*t-1)/r,(1-t/n+t*t)/r)}(t),a=Math.max(1,Math.round(n*t)),o=Math.max(1,a>>2),s=[],c=0;for(let t=0;t<e.length;t++){let n=i(r(e[t]));c+=n*n,((t+1)%o===0||t===e.length-1)&&(s.push(c),c=0)}let l=0;for(let e=0;e<s.length;e++)l=Math.max(l,s[e]+(s[e-1]??0)+(s[e-2]??0)+(s[e-3]??0));return l>0?-.691+10*Math.log10(l/a):-1/0}function u9(e,t,n,r,i){let a=0,o=0;return s=>{let c=e*s+a;return a=t*s-r*c+o,o=n*s-i*c,c}}function d9(e){let t=Math.tan(Math.PI*1681.974/e),n=.70718,r=10**.199992,i=r**.49967,a=1+t/n+t*t;return u9((r+i*t/n+t*t)/a,2*(t*t-r)/a,(r-i*t/n+t*t)/a,2*(t*t-1)/a,(1-t/n+t*t)/a)}var f9=e=>X(e,5,6.6)*(1-X(e,18.4,20));function p9(e,t){let n=X(e.altitude,30,150),r=1-f9(e.hour),i=1-e.rain,a=1-e.trees*.6,o=Math.min(2,Math.max(.4,e.gust));return t.wind_low=(.07+.15*n)*a*o,t.wind_high=(.17*n+.05*e.snow)*o,t.leaves=.17*e.trees*o*(1-.4*e.rain),t.lake=.17*(1-X(e.lake,3,45)),t.surf=.26*(1-X(e.sea,8,130))*(1-.6*n),t.rain=.2*e.rain*(1-.45*e.trees)*(1-.8*e.snow),t.rain_leaves=.22*e.rain*e.trees*(1-.8*e.snow),t.insects=.09*r*i*(1-e.snow)*(1-X(e.altitude,60,110))*(.55+.45*e.trees)*X(Math.min(e.sea,40),0,40),t.fire=.2*(1-X(e.fire,2,22))**1.5,t.hum=.17*(1-X(e.beacon,4,55))**1.5,t.rush=.3*X(e.airSpeed,5,26)+.09*X(e.airSpeed,3,9),t}function m9(e,t){let n=f9(e.hour),r=1+.9*X(e.hour,5,6.5)*(1-X(e.hour,8,10)),i=(1-e.snow)*(1-X(e.altitude,70,130))*(1-.9*e.rain),a=n*r*i*(.2+.8*e.trees);return t.bird_pair=9*a,t.bird_trill=6*a,t.bird_low=2.6*n*i*e.trees,t.owl=1.6*(1-n)*i*X(e.trees,.2,.7),t.frog=13*(1-n)*(1-e.snow)*(1-X(e.lake,6,50)),t.drip=22*e.rain*e.trees,t}var h9=()=>({wind_low:0,wind_high:0,leaves:0,lake:0,surf:0,rain:0,rain_leaves:0,insects:0,fire:0,rush:0,hum:0}),g9=()=>({bird_pair:0,bird_trill:0,bird_low:0,owl:0,frog:0,drip:0}),_9=()=>({altitude:15,trees:0,lake:999,sea:999,snow:0,hour:12,rain:0,gust:1,fire:999,beacon:999,airSpeed:0}),v9=/^tree_/,y9=/^(bridge|hut|crate|barrel|palisade|log)/;function b9(e,t,n,r,i){let a=999;for(let o of e){let e=Math.hypot(o[0]-t,o[1]-n,o[2]-r);e<a&&(a=e,i.x=o[0],i.z=o[2])}return a}var x9=class{lit=new Map;add(e,t){this.lit.set(e,t)}clear(){this.lit.clear()}get size(){return this.lit.size}near(e,t,n,r){return b9(this.lit.values(),e,t,n,r)}},S9=class{world;heights;splat;n;cell;lakeAt;seaAt;cover;fires;wood;boss;constructor(e,t,n){this.world=e,this.heights=t,this.splat=n;let{size:r,resolution:i}=e,a=this.n=Math.min(128,i-1);this.cell=r/a;let o=new Uint8Array(a*a),s=(i-1)/a;for(let n=0;n<a;n++)for(let r=0;r<a;r++)t[Math.round((n+.5)*s)*i+Math.round((r+.5)*s)]<e.waterLevel-.3&&(o[n*a+r]=1);let c=[],l=e=>{o[e]===1&&(o[e]=2,c.push(e))};for(let e=0;e<a;e++)l(e),l((a-1)*a+e),l(e*a),l(e*a+a-1);for(let e=c.pop();e!==void 0;e=c.pop()){let t=e%a;t>0&&l(e-1),t<a-1&&l(e+1),e>=a&&l(e-a),e<a*(a-1)&&l(e+a)}this.seaAt=this.nearest(o,2),this.lakeAt=this.nearest(o,1),this.cover=new Float32Array(a*a);let u=Math.ceil(24/this.cell);for(let t of e.placements){if(!v9.test(t.asset))continue;let e=Math.floor((t.p[0]+r/2)/this.cell),n=Math.floor((t.p[2]+r/2)/this.cell);for(let t=Math.max(0,n-u);t<=Math.min(a-1,n+u);t++)for(let r=Math.max(0,e-u);r<=Math.min(a-1,e+u);r++)this.cover[t*a+r]+=Math.max(0,1-Math.hypot(r-e,t-n)*this.cell/24)}for(let e=0;e<this.cover.length;e++)this.cover[e]=1-Math.exp(-this.cover[e]/3);this.fires=e.markers.filter(e=>e.type===`campfire`).map(e=>e.p),this.wood=e.placements.filter(e=>y9.test(e.asset)).map(e=>[e.p[0],e.p[2]]);let d=e.markers.find(e=>e.type===`boss`);this.boss=d?[d.p[0],d.p[2]]:null}nearest(e,t){let n=this.n,r=new Int32Array(n*n).fill(-1);for(let n=0;n<r.length;n++)e[n]===t&&(r[n]=n);let i=(e,t)=>(e%n-t%n)**2+(Math.floor(e/n)-Math.floor(t/n))**2,a=(e,t,a,o,s)=>{if(t+o<0||t+o>=n||a+s<0||a+s>=n)return;let c=r[(a+s)*n+t+o];c>=0&&(r[e]<0||i(e,c)<i(e,r[e]))&&(r[e]=c)};for(let e=0;e<n;e++){for(let t=0;t<n;t++){let r=e*n+t;a(r,t,e,-1,0),a(r,t,e,0,-1),a(r,t,e,-1,-1),a(r,t,e,1,-1)}for(let t=n-1;t>=0;t--)a(e*n+t,t,e,1,0)}for(let e=n-1;e>=0;e--){for(let t=n-1;t>=0;t--){let r=e*n+t;a(r,t,e,1,0),a(r,t,e,0,1),a(r,t,e,1,1),a(r,t,e,-1,1)}for(let t=0;t<n;t++)a(e*n+t,t,e,-1,0)}return r}index(e,t){let n=this.n,r=this.world.size/2,i=e=>Math.min(n-1,Math.max(0,Math.floor((e+r)/this.cell)));return i(t)*n+i(e)}water(e,t,n,r){let i=(e===`lake`?this.lakeAt:this.seaAt)[this.index(t,n)],a=this.world.size/2;return Math.abs(t)>a||Math.abs(n)>a?(r.x=t,r.z=n,e===`sea`?0:999):i<0?(r.x=t,r.z=n,999):(r.x=(i%this.n+.5)*this.cell-a,r.z=(Math.floor(i/this.n)+.5)*this.cell-a,Math.max(0,Math.hypot(r.x-t,r.z-n)-this.cell/2))}trees(e,t){return this.cover[this.index(e,t)]}fire(e,t,n,r){return b9(this.fires,e,t,n,r)}nearBoss(e,t){return!!this.boss&&Math.hypot(e-this.boss[0],t-this.boss[1])<60}sample(e,t){let n=this.world.resolution,r=this.world.size/2,i=e=>Math.min(n-1,Math.max(0,Math.round((e+r)/this.world.size*(n-1))));return i(t)*n+i(e)}height(e,t){return this.heights[this.sample(e,t)]}snow(e,t){return n9(this.splat[this.sample(e,t)*4+3]/200)}surface(e,t,n){if(t<this.world.waterLevel-.05)return`water`;if(t>this.height(e,n)+.7){for(let t of this.wood)if(Math.hypot(t[0]-e,t[1]-n)<9)return`wood`;return`rock`}let r=this.sample(e,n)*4,i=this.splat[r],a=this.splat[r+1],o=this.splat[r+2],s=this.splat[r+3];return s>100&&s>=o&&s>=a?`snow`:o>100&&o>=i&&o>=a?`rock`:a>90&&a>=i*.8||i+o+s<50?`dirt`:`grass`}};function C9(e,t){let n=Array.from({length:64},e);return e=>{let r=e*t,i=Math.floor(r),a=r-i,o=a*a*(3-2*a);return n[i%64]*(1-o)+n[(i+1)%64]*o}}var w9=1.5,T9={wind_low:{seconds:13,sr:22050,make:e=>{let t=C9(e.r,.55),n=C9(e.r,.3);e.noise({len:e.seconds,amp:1,f:n=>170+260*t(n*e.seconds),q:.7,env:e=>.35+.65*t(e)}),e.noise({len:e.seconds,amp:.7,f:t=>420+500*n(t*e.seconds),q:.8,env:e=>.1+.9*n(e)**2})}},wind_high:{seconds:14,sr:32e3,make:e=>{let t=C9(e.r,.4),n=C9(e.r,.7);e.noise({len:e.seconds,amp:1,f:n=>480+420*t(n*e.seconds),q:9,env:e=>.08+t(e)**2}),e.noise({len:e.seconds,amp:.55,f:t=>860+620*n(t*e.seconds),q:12,env:e=>.05+n(e)**3}),e.noise({len:e.seconds,amp:.16,f:2600,q:.6,env:e=>.3+.7*t(e)})}},leaves:{seconds:11,sr:32e3,make:e=>{let t=C9(e.r,.45),n=C9(e.r,9),r=C9(e.r,2.2);e.noise({len:e.seconds,amp:1,f:n=>2600+1800*t(n*e.seconds),q:.6,env:e=>(.12+.88*t(e)**1.5)*(.45+.35*n(e)+.2*r(e))}),e.noise({len:e.seconds,amp:.4,f:900,q:.7,env:e=>.2+.8*t(e)}),e.grains(0,e.seconds-.05,260,1,n=>e.noise({t:n,len:.03,amp:.5*e.r()*t(n),f:e.rand(3e3,8e3),q:2,env:Z(.003,.006)}))}},lake:{seconds:14,sr:32e3,make:e=>{let t=C9(e.r,.5);e.noise({len:e.seconds,amp:.1,f:520,q:.6,env:e=>.5+.5*t(e)});for(let t=.1;t<e.seconds-1.4;t+=e.rand(1.1,2.3)){let n=e.rand(.35,1);e.noise({t,len:1.2,amp:.55*n,f:$(330,e.rand(750,1100),480),q:.8,env:Q(.3,.05,.75)}),e.grains(t+.2,.7,Math.round(6*n),1,t=>e.bubble(t,e.rand(350,950),e.rand(.03,.13)*n,.06))}}},surf:{seconds:17,sr:32e3,make:e=>{e.noise({len:e.seconds,amp:.3,f:210,q:.5,env:()=>1});for(let[t,n]of[[.2,.9],[5.9,.65],[10.8,1]])e.noise({t,len:5.6,amp:.95*n,f:$(240,900,1500,1e3),q:.5,env:e=>X(e,0,2.1)**2*(1-X(e,2.2,5.5))}),e.noise({t:t+1.9,len:3.7,amp:.34*n,f:$(2600,5200,6500),q:.6,env:Q(.35,.3,2.9)})}},rain:{seconds:8,sr:32e3,make:e=>{let t=C9(e.r,.6);e.noise({len:e.seconds,amp:.5,f:3800,q:.4,env:e=>.8+.2*t(e)}),e.noise({len:e.seconds,amp:.22,f:700,q:.5,env:()=>1}),e.grains(0,e.seconds-.03,900,1,t=>e.noise({t,len:.012,amp:1.1*e.r()**3,f:e.rand(2200,7500),q:2.5,env:Z(6e-4,.002)}))}},rain_leaves:{seconds:9,sr:32e3,make:e=>{e.noise({len:e.seconds,amp:.2,f:1500,q:.5,env:()=>1}),e.grains(0,e.seconds-.04,620,1,t=>e.noise({t,len:.03,amp:1.5*e.r()**2.2,f:e.rand(650,2600),q:3,env:Z(8e-4,.005)})),e.grains(0,e.seconds-.1,60,1,t=>e.bubble(t,e.rand(500,1200),e.rand(.05,.25),.04))}},insects:{seconds:12,sr:32e3,make:e=>{for(let[t,n,r,i,a]of[[4150,.83,3,.5,.1],[4620,1.27,4,.32,.4],[3780,1.9,7,.22,.75]])for(let o=a;o<e.seconds-.4;o+=n*e.rand(.95,1.06))for(let n=0;n<r;n++)e.tone({t:o+n*.044,len:.036,amp:i*e.rand(.7,1),f:$(t,t*.985),env:Q(.008,.006,.02)});let t=C9(e.r,.4);e.noise({len:e.seconds,amp:.55,f:5300,q:14,env:e=>(.25+.4*t(e))*(.6+.4*Math.sin(e*2*Math.PI*17))})}},fire:{seconds:10,sr:32e3,make:e=>{let t=C9(e.r,5),n=C9(e.r,1.1);e.noise({len:e.seconds,amp:.8,f:210,q:.6,env:e=>.25+.5*t(e)*n(e)}),e.noise({len:e.seconds,amp:.1,f:2400,q:.5,env:e=>.3+.7*t(e)}),e.grains(0,e.seconds-.05,130,1,t=>e.noise({t,len:.025,amp:1.6*e.r()**3,f:e.rand(900,5200),q:1.8,env:Z(5e-4,e.rand(.001,.005))}))}},rush:{seconds:9,sr:22050,make:e=>{let t=C9(e.r,3.2),n=C9(e.r,.9);e.noise({len:e.seconds,amp:1,f:t=>520+420*n(t*e.seconds),q:.6,env:e=>.6+.25*n(e)+.15*t(e)}),e.noise({len:e.seconds,amp:.35,f:3e3,q:.5,env:e=>.4+.6*n(e)})}},hum:{seconds:8,sr:16e3,make:e=>{let t=e=>.55-.45*Math.cos((e-.8)*2*Math.PI/8);for(let[n,r]of[[146.875,1],[147.25,.7],[220.125,.6],[293.625,.3],[440.25,.14],[659.25,.05]])e.tone({len:e.seconds,amp:r*.4,f:n,env:t});e.noise({len:e.seconds,amp:.12,f:1700,q:2,env:e=>.3+.7*t(e)})}}},E9=Object.keys(T9);function eS(e){let t=T9[e],n=new a9(t.seconds+w9,t.sr,e9(101+E9.indexOf(e)*977));t.make(n);let r=new i9(t.sr);r.set(35,.7);for(let e=0;e<n.d.length;e++)n.d[e]=r.run(n.d[e],`hp`);let i=Math.round(.05*t.sr);return{data:s9(c9(n.d.subarray(i),Math.round(t.seconds*t.sr)),t.sr,-20),sr:t.sr}}var tS={bird_pair:{takes:4,seconds:.9,make:e=>{let t=e.rand(2700,3500);e.tone({len:.2,amp:.7,f:$(t*1.02,t*1.16,t),env:Q(.03,.06,.09)}),e.tone({t:e.rand(.24,.32),len:.3,amp:1,f:$(t*.8,t*.86,t*.77),env:Q(.04,.1,.14),vibrato:.006})}},bird_trill:{takes:4,seconds:1.3,make:e=>{let t=e.rand(3400,4400),n=Math.floor(e.rand(5,11)),r=0;for(let i=0;i<n;i++){let a=i/n;e.tone({t:r,len:.075,amp:Math.sin(Math.PI*n9(a+.15)),f:$(t*(1.12-a*.2),t*(.86-a*.12),t*(1-a*.2)),env:Q(.012,.012,.045)}),r+=e.rand(.085,.11)}}},bird_low:{takes:3,seconds:1.7,make:e=>{let t=e.rand(560,640);for(let[n,r,i]of[[0,.26,.6],[.38,.5,1],[1.02,.34,.65]])e.tone({t:n,len:r,amp:i,f:$(t*.94,t,t*.93),env:Q(.07,r-.24,.16)}),e.noise({t:n,len:r,amp:i*.15,f:t*1.6,q:3,env:Q(.07,r-.24,.16)})}},owl:{takes:2,seconds:2.4,make:e=>{let t=e.rand(325,370);for(let[n,r,i]of[[0,.2,.6],[.32,.17,.5],[.85,.95,1]])e.tone({t:n,len:r,amp:i,f:$(t*.95,t,t*.9),env:Q(.05,r*.35,r*.5),vibrato:.012}),e.tone({t:n,len:r,amp:i*.1,f:$(t*1.9,t*2,t*1.8),env:Q(.05,r*.35,r*.5)})}},frog:{takes:4,seconds:.7,make:e=>{let t=e.rand(.88,1.14);for(let n of[0,e.rand(.25,.33)])e.voice({t:n,len:.22,amp:1,f:$(88*t,120*t),breath:.05,rough:.4,rate:60,formants:[[$(560*t,800*t),8,1],[1650*t,9,.5]],env:Q(.03,.09,.09)})}},drip:{takes:3,seconds:.3,make:e=>{e.bubble(0,e.rand(700,1100),1,.09),e.bubble(e.rand(.06,.1),e.rand(1100,1500),.4,.05)}}},nS=Object.keys(tS),rS=32e3,iS=e=>tS[e].takes;function aS(e,t,n=rS){let r=tS[e],i=new a9(r.seconds,n,e9(5003+nS.indexOf(e)*389+t*7717));return r.make(i),i.finish(-26,80)}var oS=t9(50),sS=t9(57),cS=t9(62),lS=t9(66),uS=t9(67),dS=t9(69),fS=t9(74),pS=t9(76),mS=t9(81),hS=t9(86);function gS(e,t,n,r,i){e.modes(t,[[n*.5,.35,i*1.15],[n,1,i],[n*1.003,.4,i*.9],[n*2.01,.42,i*.55],[n*3.02,.2,i*.34],[n*4.17,.13,i*.2],[n*5.43,.07,i*.12]],r,.002)}var _S=(e,t,n,r,i)=>{e.voice({t,len:n,amp:i,f:$(r*1.15,r,r*.72),breath:.55,rough:.25,rate:45,formants:[[$(720,560),5,1],[$(1250,1050),7,.6],[2600,8,.25]],env:Z(.018,n*.32)})};function vS(e,t){let n=t?1.5:1;e.noise({len:.014,amp:1.1,f:3400,q:.6,env:Z(5e-4,.0022)}),e.noise({len:.16*n,amp:1.2,f:$(e.rand(2e3,2500),520/n),q:.7,env:Z(.0012,.024*n)}),e.tone({len:.24*n,amp:1,f:$(e.rand(175,200)/(t?1.2:1),58/(t?1.35:1)),env:Z(.0015,.05*n)});let r=e.rand(.92,1.08)*(t?.78:1);e.modes(.001,[[236*r,.4,.13*n],[418*r,.3,.09*n],[693*r,.18,.06*n]]),t&&e.grains(.012,.09,7,1.3,t=>e.noise({t,len:.03,amp:e.rand(.3,.8),f:e.rand(900,2600),q:1.5,env:Z(6e-4,.005)})),e.grains(.04,.32*n,t?26:15,1.7,(t,n)=>e.noise({t,len:.024,amp:e.rand(.05,.22)*(1-n*.7),f:e.rand(1700,5200),q:2,env:Z(.001,.005)})),e.drive(1.6)}function yS(e,t,n){let r=e.rand(.9,1.12),i=r*t,a=t**.45,o=r*t**.7;e.modes(0,[[930*o,.6,.07*n],[1610*o,.35,.05*n]]),e.modes(.075*n,[[1050*o,.6,.07*n],[1810*o,.35,.05*n]]),e.voice({t:.13*n,len:.13*n,amp:.8,f:$(190*i,260*i),rough:.55,rate:46*a,breath:.12,formants:[[680*a,4,1],[1450*a,6,.9],[2700*a,7,.35]],env:Q(.02,.05,.05)}),e.voice({t:.27*n,len:.33*n,amp:1.1,f:$(250*i,470*i,400*i),rough:.5,rate:40*a,breath:.15,formants:[[$(700*a,1050*a,820*a),4,1],[$(1350*a,2150*a,1700*a),6,1],[3100*a,7,.4]],env:Q(.03,.14*n,.15*n)})}function bS(e,t,n){let r=e.rand(.9,1.1),i=r*t,a=t**.45,o=r*a,s=.42*n;e.voice({len:.55*n,amp:1,f:$(390*i,240*i,80*i),rough:.6,rate:34*a,breath:.2,formants:[[$(900*a,420*a),4,1],[$(1800*a,950*a),6,.7],[2800*a,7,.2]],env:Q(.012,.2*n,.33*n)}),e.tone({t:s-.02,len:.25*n,amp:.55*n,f:$(110*a,50*a),env:Z(.004,.055*n)}),e.modes(s-.01,[[205*o,.3,.12*n],[377*o,.2,.08*n]]),e.noise({t:s,len:.75*n,amp:.3,f:$(700,3400),q:.8,env:Z(.07,.17*n)}),e.grains(s,.65*n,Math.round(26*n),1.3,(t,n)=>e.noise({t,len:.03,amp:e.rand(.04,.2)*(1-n),f:e.rand(2200,5800),q:2,env:Z(.002,.007)}))}function xS(e,t){e.tone({len:.3*t,amp:1,f:$(e.rand(88,100)/t**.4,42/t**.4),env:Z(.004,.045*t)}),e.noise({len:.2*t,amp:.7,f:$(520,170),q:.6,env:Z(.003,.03*t)}),e.grains(.02,.2*t,Math.round(12*t),1.5,(t,n)=>e.noise({t,len:.02,amp:e.rand(.08,.32)*(1-n),f:e.rand(700,2800),q:2.5,env:Z(.001,.004)})),t>1.5&&e.modes(.01,[[143,.4,.3],[277,.22,.2],[451,.1,.14]])}var SS=e=>({takes:6,lufs:-32,priority:1,max:3,gap:.07,range:30,wet:.03,detune:.05,...e}),CS={step_grass:SS({seconds:.24,make:e=>{e.noise({len:.09,amp:.9,f:190,mode:`lp`,env:Z(.004,.022)}),e.noise({t:.004,len:.16,amp:.34,f:$(e.rand(2600,3400),1700),q:.6,env:Z(.016,.034)});let t=e.rand(.06,.085);e.noise({t,len:.12,amp:.2,f:$(2100,e.rand(2800,3900)),q:.7,env:Z(.014,.024)}),e.grains(.01,.15,7,1,t=>e.noise({t,len:.018,amp:e.rand(.1,.4),f:e.rand(3e3,6500),q:2,env:Z(.001,.004)}))}}),step_dirt:SS({seconds:.22,make:e=>{e.tone({len:.1,amp:.55,f:$(e.rand(95,115),58),env:Z(.003,.024)}),e.noise({len:.09,amp:.5,f:$(900,420),q:.7,env:Z(.002,.02)}),e.grains(.012,.13,11,1.4,t=>e.noise({t,len:.014,amp:e.rand(.15,.55),f:e.rand(1300,3600),q:2.5,env:Z(7e-4,.0025)}))}}),step_rock:SS({seconds:.2,make:e=>{e.noise({len:.05,amp:.8,f:e.rand(1100,1500),q:1.4,env:Z(.001,.008)}),e.modes(0,[[e.rand(430,520),.3,.05],[e.rand(1050,1250),.16,.035],[2300,.06,.02]]),e.tone({len:.07,amp:.35,f:$(140,80),env:Z(.002,.014)}),e.noise({t:e.rand(.05,.07),len:.09,amp:.13,f:$(3600,2500),q:.9,env:Z(.012,.018)})}}),step_snow:SS({seconds:.3,make:e=>{e.noise({len:.16,amp:.55,f:260,mode:`lp`,env:Z(.012,.035)}),e.grains(.006,.2,46,1.2,(t,n)=>e.noise({t,len:.016,amp:e.rand(.1,.45)*(1-n*.6),f:e.rand(1100,3300)*(1-n*.25),q:2.2,env:Z(.0012,.0035)}))}}),step_wood:SS({seconds:.24,make:e=>{let t=e.rand(.94,1.07);e.modes(0,[[138*t,.7,.13],[312*t,.5,.1],[517*t,.26,.07],[866*t,.13,.045]],.8,.0015),e.noise({len:.03,amp:.4,f:1500,q:1,env:Z(.001,.005)})}}),step_water:SS({seconds:.42,lufs:-30,make:e=>{e.noise({len:.26,amp:.5,f:$(600,1900,1100),q:.6,env:Z(.012,.055)}),e.noise({t:.05,len:.24,amp:.1,f:4200,mode:`hp`,env:Z(.03,.05)}),e.grains(.02,.26,7,1,t=>e.bubble(t,e.rand(420,1100),e.rand(.06,.2),.05))}}),jump:{takes:4,seconds:.3,lufs:-30,priority:1,max:2,gap:.08,range:30,wet:.04,detune:.04,make:e=>{e.noise({len:.08,amp:.5,f:220,mode:`lp`,env:Z(.004,.02)}),e.noise({len:.24,amp:.32,f:$(900,e.rand(2300,2900),1500),q:.8,env:Q(.05,.01,.16)}),e.grains(.02,.14,5,1,t=>e.noise({t,len:.03,amp:.16,f:e.rand(1500,2600),q:1.5,env:Z(.004,.007)})),_S(e,.015,.14,e.rand(235,265),.12)}},land:{takes:5,seconds:.45,lufs:-25,priority:2,max:3,gap:.06,range:45,wet:.06,detune:.05,make:e=>{e.tone({len:.26,amp:.8,f:$(e.rand(98,112),46),env:Z(.003,.055)}),e.noise({len:.16,amp:.7,f:$(700,220),q:.6,env:Z(.002,.035)}),e.noise({t:.03,len:.22,amp:.16,f:$(1900,1200),q:.7,env:Z(.02,.05)}),e.grains(.02,.26,12,1.6,t=>e.noise({t,len:.016,amp:e.rand(.06,.26),f:e.rand(1400,3800),q:2,env:Z(8e-4,.003)})),e.modes(e.rand(.025,.05),[[e.rand(2350,2700),.05,.07],[e.rand(3500,3900),.035,.05]])}},slam:{takes:3,seconds:1.5,lufs:-16,priority:4,max:2,gap:.12,range:95,wet:.2,detune:.05,duck:[.55,.25],make:e=>{e.noise({len:.05,amp:.9,f:$(2600,700),q:.6,env:Z(8e-4,.01)}),e.tone({len:.8,amp:1.15,f:$(118,44,33),env:Z(.004,.17)}),e.noise({len:.5,amp:1,f:$(620,110),q:.6,env:Z(.003,.085)}),e.noise({t:.05,len:1.2,amp:.7,f:105,mode:`lp`,env:Z(.06,.26)}),e.grains(.07,.95,44,1.8,(t,n)=>e.noise({t,len:.05,amp:e.rand(.05,.34)*(1-n),f:e.rand(350,2400),q:3,env:Z(.001,.009)})),e.drive(1.5)}},swing:{takes:5,seconds:.36,lufs:-25,priority:3,max:3,gap:.05,range:35,wet:.05,detune:.05,make:(e,t)=>{let n=[2500,3e3,2100,2800,2300][t%5],r=e.rand(.055,.085);e.noise({len:.3,amp:.9,f:$(480,n,850),q:1.7,env:Q(r,.01,.2)}),e.noise({t:.015,len:.2,amp:.2,f:$(2600,6200,3300),q:1.1,env:Q(.055,0,.12)}),e.noise({len:.2,amp:.3,f:$(200,420),q:.8,env:Q(.06,0,.13)}),e.modes(.03,[[e.rand(2900,3100),.016,.16],[e.rand(4550,4800),.012,.11]],1,.03)}},swing_foe:{takes:4,seconds:.5,lufs:-23,priority:3,max:3,gap:.06,range:45,wet:.08,detune:.07,make:e=>{e.noise({len:.44,amp:1,f:$(170,e.rand(820,1050),260),q:1.5,env:Q(.11,.02,.27)}),e.noise({t:.03,len:.34,amp:.2,f:$(900,2300,900),q:1,env:Q(.1,0,.2)})}},hit:{takes:6,seconds:.5,lufs:-15.5,priority:4,max:4,gap:.03,range:45,wet:.07,detune:.05,duck:[.7,.09],make:e=>vS(e,!1)},hit_heavy:{takes:4,seconds:.8,lufs:-14,priority:4,max:2,gap:.03,range:60,wet:.14,detune:.04,duck:[.55,.16],make:e=>vS(e,!0)},hurt:{takes:4,seconds:.42,lufs:-16,priority:5,max:2,gap:.1,range:60,wet:.04,detune:.03,duck:[.45,.3],make:e=>{e.noise({len:.05,amp:.9,f:$(1500,500),q:.7,env:Z(8e-4,.011)}),e.tone({len:.3,amp:1,f:$(150,50),env:Z(.002,.06)}),e.modes(.002,[[331,.35,.1],[742,.2,.06]]),_S(e,.025,.26,e.rand(225,255),1.05),e.drive(1.3)}},block:{takes:4,seconds:.6,lufs:-17,priority:4,max:2,gap:.06,range:50,wet:.1,detune:.04,duck:[.65,.12],make:e=>{let t=e.rand(.95,1.05);e.noise({len:.02,amp:1,f:2300,q:.7,env:Z(6e-4,.004)}),e.modes(0,[[178*t,.9,.3],[326*t,.7,.22],[508*t,.45,.16],[797*t,.26,.1]]),e.modes(.001,[[1244*t,.13,.3],[2207*t,.1,.22],[3391*t,.05,.14]]),e.tone({len:.16,amp:.6,f:$(130,60),env:Z(.002,.035)}),e.drive(1.3)}},parry:{takes:3,seconds:1.5,lufs:-14.5,priority:5,max:2,gap:.12,range:70,wet:.3,detune:0,duck:[.35,.45],make:e=>{e.noise({len:.03,amp:1.2,f:5200,q:.6,env:Z(5e-4,.005)}),gS(e,0,hS,.5,1.25),e.modes(0,[[mS*2,.34,.9],[hS*2.76,.2,.5],[pS*4,.16,.6],[hS*5.4,.1,.2]]),e.noise({t:.004,len:.34,amp:.16,f:$(2400,8e3),q:2,env:Z(.02,.09)}),e.tone({len:.18,amp:.7,f:$(210,70),env:Z(.0015,.035)})}},pickup:{takes:3,seconds:.75,lufs:-24,priority:3,max:3,gap:.05,range:40,wet:.12,detune:0,make:(e,t)=>{let n=[hS,t9(88),t9(91)][t];e.noise({len:.12,amp:.13,f:$(1700,2700),q:.8,env:Z(.02,.025)});for(let[t,r,i]of[[.02,mS,.6],[.095,n,.8]])e.modes(t,[[r,1,.5],[r*3.98,.16,.09],[r*9.2,.05,.03]],i*.5,.0015),e.pluck(t,r/2,.5,i*.3,.4)}},chest:{takes:1,seconds:3.4,lufs:-20,priority:4,max:1,gap:.3,range:50,wet:.24,detune:0,duck:[.4,1.9],make:e=>{e.modes(0,[[1480,.3,.06],[2560,.22,.05],[610,.3,.05]],.7),e.voice({t:.1,len:.62,amp:.55,f:$(19,34,62,50),breath:.05,formants:[[$(430,560),9,1],[$(930,1210),12,.8],[1900,9,.35]],env:Q(.1,.32,.18)}),e.modes(.74,[[104,.9,.24],[221,.5,.16],[390,.22,.1]],.8,.002),[uS,fS,mS,hS].forEach((t,n)=>{gS(e,.86+n*.13,t,.2+n*.035,1.7),e.pluck(.86+n*.13,t,1.1,.3,.6)}),e.noise({t:.85,len:1.3,amp:.035,f:$(3e3,7500),q:1,env:Q(.4,.1,.8)})}},beacon:{takes:1,seconds:8,lufs:-16,priority:5,max:1,gap:1,range:420,wet:.35,detune:0,duck:[.12,6],make:e=>{e.noise({len:2.2,amp:.75,f:$(190,420,2600),q:1.1,env:e=>X(e,0,1.15)**2*(1-X(e,1.15,2.1))}),e.tone({len:1.35,amp:.3,f:$(t9(38),t9(50)),env:Q(1.1,0,.2)}),e.tone({t:1.15,len:1.6,amp:1,f:$(128,52,t9(26)),env:Z(.005,.32)}),e.noise({t:1.15,len:1.1,amp:.55,f:$(3600,500),q:.6,env:Z(.004,.17)});for(let[t,n]of[[t9(50),.13],[t9(57),.1],[cS,.09],[dS,.05],[pS,.022]])for(let r of[.9975,1.0025])e.tone({t:1.15,len:6.8,amp:n*.6,f:t*r,shape:`tri`,env:Q(.7,2.6,3.3)});[[1.5,pS,1],[1.86,fS,.9],[2.22,dS,1.1],[3.3,uS,.95],[3.95,fS,1.2]].forEach(([t,n,r])=>{gS(e,t,n,.3*r,3.6),gS(e,t,n*2,.07*r,2)}),e.grains(1.3,3.2,26,1.3,t=>e.modes(t,[[e.rand(3200,7e3),.022,.25]]))}},quest:{takes:1,seconds:2.6,lufs:-21,priority:4,max:1,gap:.5,range:60,wet:.25,detune:0,duck:[.5,1],make:e=>{[[0,uS,.8],[.2,fS,1],[.42,mS,.5]].forEach(([t,n,r])=>{e.pluck(t,n,1.5,.5*r,.55),gS(e,t,n,.18*r,1.6)})}},eat:{takes:3,seconds:.95,lufs:-26,priority:2,max:1,gap:.2,range:25,wet:.02,detune:.04,make:e=>{for(let[t,n]of[[0,1],[e.rand(.17,.21),.75],[e.rand(.38,.43),.55]])e.noise({t,len:.05,amp:.5*n,f:2100,q:.9,env:Z(.001,.007)}),e.grains(t,.09,14,1.5,t=>e.noise({t,len:.016,amp:e.rand(.2,.7)*n,f:e.rand(800,3e3),q:2.5,env:Z(7e-4,.003)})),e.tone({t,len:.06,amp:.25*n,f:$(240,150),env:Z(.003,.014)});e.modes(.6,[[dS,.12,.3],[fS,.1,.32]],1,.03)}},glide:{takes:3,seconds:1,lufs:-24,priority:2,max:1,gap:.2,range:40,wet:.05,detune:.05,make:e=>{for(let[t,n]of[[.02,1],[.13,.6],[.23,.35]])e.noise({t,len:.12,amp:n,f:$(1300,480),q:.8,env:Z(.002,.02)}),e.tone({t,len:.12,amp:n*.5,f:$(120,70),env:Z(.004,.025)});e.noise({t:.05,len:.93,amp:.5,f:$(420,950,700),q:.8,env:Q(.3,.12,.48)}),e.modes(.05,[[640,.1,.07],[1130,.07,.05]])}},splash:{takes:3,seconds:1.4,lufs:-20,priority:3,max:2,gap:.1,range:55,wet:.1,detune:.06,make:e=>{e.noise({len:.4,amp:1,f:$(1500,420),q:.5,env:Z(.003,.07)}),e.tone({len:.25,amp:.7,f:$(120,55),env:Z(.003,.06)}),e.noise({t:.03,len:1,amp:.34,f:$(3e3,5200,3800),q:.6,env:Z(.09,.19)}),e.grains(.08,.95,40,1.5,(t,n)=>e.bubble(t,e.rand(300,1300),e.rand(.05,.24)*(1-n*.6),e.rand(.03,.07)))}},stroke:{takes:4,seconds:.7,lufs:-28,priority:1,max:2,gap:.12,range:35,wet:.05,detune:.07,make:e=>{e.noise({len:.55,amp:.6,f:$(420,1300,700),q:.6,env:Q(.12,.04,.34)}),e.grains(.12,.45,10,1,t=>e.bubble(t,e.rand(380,1e3),e.rand(.05,.16)))}},enemy_alert:{takes:5,seconds:.62,lufs:-16,priority:5,max:2,gap:.12,range:75,wet:.12,detune:.06,duck:[.55,.3],make:e=>yS(e,1,1)},alert_brute:{takes:3,seconds:.95,sr:32e3,lufs:-15.5,priority:5,max:2,gap:.12,range:95,wet:.16,detune:.05,duck:[.5,.45],make:e=>yS(e,.42,1.5)},enemy_die:{takes:4,seconds:1.2,lufs:-18,priority:3,max:3,gap:.06,range:70,wet:.14,detune:.06,make:e=>bS(e,1,1)},die_brute:{takes:2,seconds:1.9,sr:32e3,lufs:-17,priority:4,max:2,gap:.06,range:90,wet:.2,detune:.05,duck:[.7,.3],make:e=>bS(e,.45,1.5)},windup_mossling:{takes:4,seconds:.52,sr:22050,lufs:-19,priority:5,max:3,gap:.08,range:45,wet:.06,detune:.05,duck:[.75,.2],make:e=>{let t=e.rand(.92,1.08);e.modes(0,[[1180*t,.4,.05],[1990*t,.2,.035]]),e.voice({len:.5,amp:.9,f:$(150*t,210*t,400*t),rough:.6,rate:38,breath:.2,formants:[[$(560,760,1150),4,1],[$(1200,1500,2300),6,.9],[3e3,7,.3]],env:Q(.12,.29,.07)})}},windup_brute:{takes:3,seconds:.98,sr:22050,lufs:-17,priority:5,max:2,gap:.1,range:65,wet:.1,detune:.05,duck:[.6,.4],make:e=>{let t=e.rand(.93,1.07);e.voice({len:.96,amp:1,f:$(62*t,78*t,100*t,175*t),rough:.7,rate:27,breath:.3,formants:[[$(330,400,760),4,1],[$(780,950,1500),5,.9],[2300,6,.35]],env:Q(.25,.58,.1)}),e.noise({t:.1,len:.8,amp:.16,f:$(700,1600),q:2,env:Q(.4,.2,.18)}),e.modes(.05,[[205,.3,.2],[377,.16,.14]])}},stagger:{takes:3,seconds:.7,sr:32e3,lufs:-19,priority:4,max:2,gap:.1,range:55,wet:.12,detune:.05,make:e=>{e.modes(0,[[390,.5,.16],[640,.35,.12],[1120,.2,.08]]),e.voice({t:.04,len:.6,amp:.9,f:$(420,270,330,180),rough:.4,rate:21,breath:.15,formants:[[$(900,650),4,1],[$(1900,1300),6,.8],[2900,7,.25]],env:Q(.03,.28,.28)})}},stagger_big:{takes:2,seconds:2,sr:32e3,lufs:-15.5,priority:5,max:1,gap:.3,range:120,wet:.3,detune:.03,duck:[.45,.8],make:e=>{e.noise({len:.3,amp:1.1,f:$(3800,500),q:.6,env:Z(8e-4,.035)}),e.tone({len:.6,amp:1,f:$(120,45),env:Z(.003,.12)}),e.grains(.03,.8,34,1.7,(t,n)=>e.noise({t,len:.04,amp:e.rand(.1,.4)*(1-n),f:e.rand(700,4200),q:3,env:Z(8e-4,.008)})),e.voice({t:.12,len:1.3,amp:.7,f:$(96,74,48),rough:.7,rate:22,breath:.35,formants:[[$(620,380),3,1],[$(1200,760),5,.7]],env:Q(.08,.5,.7)}),gS(e,.06,fS,.28,1.7),gS(e,.06,mS,.16,1.4),e.drive(1.3)}},step_brute:{takes:4,seconds:.4,sr:22050,lufs:-25,priority:2,max:3,gap:.1,range:40,wet:.05,detune:.07,make:e=>xS(e,1)},step_warden:{takes:4,seconds:.8,sr:22050,lufs:-20,priority:3,max:2,gap:.15,range:90,wet:.16,detune:.05,make:e=>xS(e,1.9)},roar:{takes:3,seconds:2.2,lufs:-14.5,priority:5,max:1,gap:.5,range:200,wet:.35,detune:.03,duck:[.35,1.5],make:e=>{for(let[t,n]of[[1,1],[1.49,.55],[.503,.6]])e.voice({len:2,amp:.8*n,f:$(64*t,104*t,92*t,52*t),rough:.75,rate:e.rand(24,31),breath:.35,formants:[[$(310,640,560,300),3,1],[$(820,1250,1050,700),5,.8],[$(2100,2700,2100),5,.4]],env:Q(.16,.95,.85)});e.noise({len:1.9,amp:.3,f:$(500,1700,500),q:.7,env:Q(.25,.7,.9)}),e.tone({len:1.7,amp:.45,f:$(38,58,36),env:Q(.2,.8,.7)}),e.modes(.02,[[277,.18,1.2],[451,.12,.8],[733,.08,.5]],1,.05),e.drive(1.6)}},growl:{takes:3,seconds:.95,lufs:-16,priority:5,max:1,gap:.3,range:120,wet:.2,detune:.05,duck:[.55,.4],make:e=>{for(let[t,n]of[[1,1],[1.51,.5]])e.voice({len:.85,amp:.9*n,f:$(58*t,72*t,118*t),rough:.7,rate:e.rand(27,34),breath:.3,formants:[[$(300,420,720),3,1],[$(800,1e3,1500),5,.8],[2500,5,.35]],env:Q(.07,.5,.26)});e.modes(0,[[277,.3,.25],[733,.2,.14]],1,.003),e.drive(1.5)}},fall_big:{takes:1,seconds:5.5,lufs:-15,priority:5,max:1,gap:1,range:300,wet:.35,detune:0,duck:[.2,3.5],make:e=>{for(let t of[1,1.5])e.voice({len:2.1,amp:.9/t,f:$(118*t,96*t,58*t,26*t),rough:.8,rate:25,breath:.4,formants:[[$(720,520,260),3,1],[$(1350,950,520),5,.7],[2300,5,.3]],env:Q(.05,.9,1.1)});for(let[t,n]of[[1.5,.7],[1.95,1]])e.tone({t,len:1.1,amp:1.1*n,f:$(105,40,30),env:Z(.005,.22)}),e.noise({t,len:.8,amp:.9*n,f:$(900,120),q:.6,env:Z(.003,.12)});e.grains(1.5,1.8,60,1.6,(t,n)=>e.noise({t,len:.05,amp:e.rand(.05,.3)*(1-n),f:e.rand(400,2600),q:3,env:Z(.001,.01)})),e.drive(1.4),gS(e,2.6,cS,.24,3.2),gS(e,2.95,dS,.2,2.8),gS(e,3.3,fS,.16,2.4),e.noise({t:2.3,len:3,amp:.1,f:$(500,2600),q:1,env:Q(1,.3,1.6)})}},dodge:{takes:4,seconds:.36,sr:32e3,lufs:-26,priority:2,max:2,gap:.1,range:30,wet:.04,detune:.05,make:e=>{e.noise({len:.3,amp:.8,f:$(600,e.rand(1700,2200),700),q:.9,env:Q(.05,.03,.2)}),e.noise({len:.09,amp:.7,f:$(1300,500),q:.7,env:Z(.003,.02)}),e.grains(.02,.2,9,1.2,t=>e.noise({t,len:.016,amp:e.rand(.1,.35),f:e.rand(1500,4e3),q:2,env:Z(.001,.003)})),e.noise({t:e.rand(.17,.2),len:.12,amp:.45,f:240,mode:`lp`,env:Z(.004,.025)})}},perfect_dodge:{takes:1,seconds:1.7,sr:32e3,lufs:-17,priority:5,max:1,gap:.2,range:70,wet:.35,detune:0,duck:[.3,.9],make:e=>{e.noise({len:.34,amp:.7,f:$(500,5200),q:1.4,env:e=>X(e,0,.27)**2*(1-X(e,.27,.33))}),e.modes(.27,[[mS,.5,1.2],[pS*2,.4,1],[mS*2.005,.18,.7]],.8,.012),e.tone({t:.27,len:1.2,amp:.7,f:$(150,62,48),env:Z(.02,.3)}),e.noise({t:.27,len:1.3,amp:.22,f:$(3e3,500),q:1.2,env:Z(.02,.35)})}},climb:{takes:5,seconds:.26,sr:32e3,lufs:-30,priority:1,max:2,gap:.1,range:25,wet:.04,detune:.06,make:e=>{e.noise({len:.04,amp:.7,f:e.rand(800,1050),q:.9,env:Z(.0015,.009)}),e.noise({t:e.rand(.035,.055),len:.17,amp:.3,f:$(1500,e.rand(2e3,2600)),q:1,env:Q(.03,.02,.1)}),e.grains(.03,.18,9,1,t=>e.noise({t,len:.012,amp:e.rand(.1,.45),f:e.rand(1800,4500),q:2.5,env:Z(7e-4,.0025)}))}},glide_close:{takes:3,seconds:.5,sr:32e3,lufs:-26,priority:2,max:1,gap:.1,range:35,wet:.04,detune:.05,make:e=>{e.noise({len:.24,amp:.55,f:$(1e3,420),q:.8,env:Q(.07,.03,.13)});for(let[t,n]of[[.1,.6],[.19,1]])e.noise({t,len:.1,amp:n,f:$(1100,500),q:.8,env:Z(.002,.016)});e.modes(.24,[[590,.3,.08],[1040,.2,.05]])}},exhausted:{takes:2,seconds:1.5,sr:32e3,lufs:-24,priority:4,max:1,gap:1,range:30,wet:.02,detune:.03,make:e=>{for(let[t,n]of[[0,1],[.72,.75]])e.noise({t,len:.24,amp:.4*n,f:$(1500,2300),q:1.6,env:Q(.12,.02,.1)}),_S(e,t+.29,.38,e.rand(205,225),.35*n),e.noise({t:t+.28,len:.42,amp:.8*n,f:$(1350,850),q:1.5,env:Q(.05,.05,.3)})}},death:{takes:1,seconds:4.4,sr:32e3,lufs:-18,priority:5,max:1,gap:1,range:100,wet:.35,detune:0,duck:[.12,4],make:e=>{e.tone({len:.5,amp:.9,f:$(130,42),env:Z(.003,.1)}),e.noise({len:.2,amp:.6,f:$(900,220),q:.6,env:Z(.002,.04)}),_S(e,.05,.5,215,.6),[[.55,pS,.5],[1,fS,.5],[1.5,dS,.6]].forEach(([t,n,r])=>{e.pluck(t,n/2,2.6,.75*r,.3),gS(e,t,n/2,.22*r,2.6)});for(let t of[.998,1.002])e.tone({t:.5,len:3.8,amp:.11,f:e=>oS*t*(1-.03*e),shape:`tri`,env:Q(.8,.8,2.1)});e.noise({t:.4,len:3.8,amp:.13,f:$(900,240),q:.9,env:Q(.8,.5,2.4)})}},gate:{takes:1,seconds:6.4,sr:22050,lufs:-16,priority:5,max:1,gap:1,range:300,wet:.35,detune:0,duck:[.22,4.6],make:e=>{e.modes(0,[[96,.9,.5],[173,.6,.35],[311,.35,.22],[742,.12,.15]],1,.002),e.noise({len:.2,amp:.7,f:$(1500,300),q:.6,env:Z(.0015,.03)});let t=Q(.5,2.9,.4),n=e=>.62+.23*Math.sin(e*9.1)+.15*Math.sin(e*23.7+1);e.noise({t:.25,len:3.8,amp:1,f:$(95,130,110),q:.7,env:e=>t(e)*(.7+.3*n(e))}),e.noise({t:.25,len:3.8,amp:.55,f:$(420,640,480),q:1.6,env:e=>t(e)*n(e)**2}),e.voice({t:.3,len:3.7,amp:.4,f:$(21,33,26),breath:.1,formants:[[$(240,330,260),7,1],[$(610,820,640),9,.6],[1500,8,.2]],env:t}),e.grains(.4,3.6,110,1,t=>e.noise({t,len:.05,amp:.45*e.r()**2,f:e.rand(400,3200),q:3,env:Z(.001,.009)}));for(let[t,n]of[[3.96,1],[4.07,.65]])e.tone({t,len:1.2,amp:1.3*n,f:$(96,38,30),env:Z(.004,.24)}),e.noise({t,len:.6,amp:.9*n,f:$(900,130),q:.6,env:Z(.002,.08)});e.grains(4.1,1.3,26,1.6,(t,n)=>e.noise({t,len:.04,amp:.25*(1-n)*e.r(),f:e.rand(700,3e3),q:3,env:Z(.001,.008)})),gS(e,4.15,oS,.22,2.1),gS(e,4.15,sS,.15,1.9)}},rest:{takes:1,seconds:4.2,sr:32e3,lufs:-23,priority:4,max:1,gap:1,range:40,wet:.28,detune:0,duck:[.35,3.2],make:e=>{[[0,oS,1],[.34,sS,.85],[.72,pS/2,.8],[1.2,dS,.6],[1.95,cS,.7]].forEach(([t,n,r])=>e.pluck(t,n,2.4,.6*r,.35));for(let t of[oS,sS])e.tone({t:.2,len:3.9,amp:.07,f:t,shape:`tri`,env:Q(1.3,.6,1.9)});e.noise({t:.2,len:3.6,amp:.05,f:$(500,900,400),q:.9,env:Q(1.4,.3,1.8)})}},victory:{takes:1,seconds:8.5,sr:32e3,lufs:-17.5,priority:5,max:1,gap:2,range:1e9,wet:.35,detune:0,duck:[.1,7.5],make:e=>{[[0,pS,.8],[.32,fS,.8],[.64,dS,.95],[1.6,uS,.85],[2.1,fS,1],[2.75,mS,.75],[3.4,hS,.9]].forEach(([t,n,r])=>{gS(e,t,n,.24*r,3),e.pluck(t,n,1.8,.4*r,.55)});for(let[t,n]of[[oS,.14],[sS,.11],[cS,.09],[lS,.075],[dS,.06]])for(let r of[.998,1.0022])e.tone({t:3.3,len:5.1,amp:n*.6,f:t*r,shape:`tri`,env:Q(.5,1.6,2.9)});for(let t of[oS,sS])e.tone({len:3.6,amp:.05,f:t,shape:`tri`,env:Q(.8,1.7,1)});e.tone({t:3.4,len:1.2,amp:.6,f:$(100,52),env:Z(.006,.25)}),e.grains(3.4,2.6,18,1.2,t=>e.modes(t,[[e.rand(3e3,6500),.018,.25]]))}},ui:{takes:3,seconds:.14,lufs:-32,priority:2,max:2,gap:.03,range:1e9,wet:.02,detune:0,make:e=>{e.modes(0,[[mS,.7,.09],[mS*2.7,.22,.045],[mS*5.1,.06,.02]],1,.0015),e.noise({len:.012,amp:e.rand(.1,.18),f:3e3,q:1,env:Z(6e-4,.002)})}},arrow:{takes:4,seconds:.5,lufs:-22,priority:2,max:4,gap:.04,range:60,wet:.06,detune:.05,make:e=>{e.noise({len:.02,amp:.7,f:2e3,q:.8,env:Z(7e-4,.004)}),e.pluck(0,e.rand(138,150),.22,.9,.7),e.noise({t:.01,len:.42,amp:.5,f:$(3600,2300,1e3),q:2.4,env:Z(.02,.1)})}},sling:{takes:3,seconds:.35,lufs:-16,priority:4,max:3,gap:.08,range:28,wet:.14,detune:.05,make:e=>{e.noise({len:.05,amp:.48,f:$(620,e.rand(2200,2700)),q:1.5,env:Q(.024,.004,.018)}),e.noise({t:.022,len:.022,amp:1.3,f:$(e.rand(4200,5200),1450),q:.85,env:Z(4e-4,.0036)}),e.tone({t:.022,len:.055,amp:.72,f:$(e.rand(640,760),210),env:Z(6e-4,.011)}),e.modes(.022,[[e.rand(920,1080),.34,.028],[e.rand(1780,2080),.22,.02]],.9,8e-4),e.noise({t:.026,len:.26,amp:.82,f:$(e.rand(3600,4300),e.rand(1950,2350),920),q:4.2,env:Z(.008,.068)}),e.tone({t:.028,len:.21,amp:.22,f:$(e.rand(2450,2850),e.rand(1550,1800),1080),vibrato:.012,env:Q(.014,.01,.16)}),e.noise({t:.036,len:.24,amp:.28,f:$(1800,620),q:1.1,env:Z(.012,.064)}),e.drive(1.25)}},wisp_cast:{takes:3,seconds:.75,lufs:-15,priority:4,max:3,gap:.15,range:36,wet:.25,detune:.04,duck:[.65,.22],make:e=>{let t=e.rand(.96,1.04);e.noise({len:.045,amp:.85,f:$(3200,950),q:.9,env:Z(.001,.01)}),e.tone({len:.34,amp:.95,f:$(e.rand(215,240),oS*.88,72),env:Z(.004,.075)}),e.modes(.002,[[cS*.98*t,.56,.38],[t9(68)*t,.42,.34],[fS*1.045*t,.28,.28],[t9(75)*t,.16,.22],[hS*1.06*t,.08,.15]],.95,.003),e.noise({t:.01,len:.54,amp:.95,f:$(460,e.rand(1750,2150),540),q:1.9,env:Q(.045,.05,.41)}),e.voice({t:.02,len:.46,amp:.48,f:$(cS*1.12*t,cS*.78*t),rough:.35,rate:28,breath:.72,formants:[[$(620,1180,580),5.5,1],[$(1450,2450,1300),7,.7],[3400,8,.25]],env:Q(.035,.06,.34)}),e.noise({t:.03,len:.56,amp:.26,f:$(3200,5600,2400),q:2.8,env:Q(.07,.04,.42)}),e.grains(.04,.34,6,1.4,(t,n)=>e.modes(t,[[e.rand(2200,4400),.065*(1-n*.65),.16],[e.rand(3300,5600),.035*(1-n*.7),.11]],1,.004)),e.drive(1.35)}},alert_wisp:{takes:3,seconds:.75,lufs:-16,priority:5,max:2,gap:.12,range:75,wet:.22,detune:.05,duck:[.55,.32],make:e=>{let t=e.rand(.95,1.05);e.noise({len:.018,amp:.75,f:e.rand(3600,4600),q:1.5,env:Z(6e-4,.004)}),e.modes(.001,[[fS*t,.56,.45],[t9(75)*1.012*t,.5,.41],[t9(80)*t,.44,.35],[hS*1.035*t,.34,.28],[t9(87)*1.02*t,.22,.2]],.92,.002),e.tone({t:.025,len:.56,amp:.62,f:$(fS*.92*t,t9(80)*t,t9(75)*t),vibrato:.018,env:Q(.06,.16,.31)}),e.tone({t:.035,len:.52,amp:.36,f:$(t9(80)*.96*t,hS*1.04*t,t9(80)*1.01*t),shape:`tri`,vibrato:.015,env:Q(.07,.12,.29)}),e.noise({t:.015,len:.58,amp:.56,f:$(680*t,1280*t,820*t),q:5.5,env:Q(.055,.14,.35)}),e.noise({t:.03,len:.52,amp:.26,f:$(2600,4200,2100),q:2.2,env:Q(.06,.08,.35)})}},windup_wisp:{takes:3,seconds:.85,lufs:-15,priority:5,max:3,gap:.1,range:65,wet:.18,detune:.04,duck:[.55,.42],make:e=>{let t=e.rand(.96,1.04);e.noise({len:.77,amp:.86,f:$(640,1550,3100,4800),q:3.6,env:e=>X(e,0,.65)**1.7*(1-X(e,.65,.75))}),e.tone({t:.02,len:.74,amp:.62,f:$(dS*.94*t,fS*t,t9(80)*t,mS*1.06*t),vibrato:.022,env:e=>X(e,0,.61)**1.5*(1-X(e,.63,.73))}),e.tone({t:.03,len:.73,amp:.58,f:$(fS*t,t9(80)*t,hS*1.02*t,t9(87)*1.12*t),shape:`tri`,vibrato:.018,env:e=>X(e,0,.59)**1.8*(1-X(e,.61,.71))}),e.modes(.01,[[fS*t,.26,.34],[t9(80)*t,.22,.29],[hS*1.03*t,.16,.22]],.85,.012),e.voice({t:.05,len:.7,amp:.3,f:$(240*t,420*t,720*t),rough:.42,rate:36,breath:.7,formants:[[$(820,1750,2700),5,1],[$(1650,3100,4400),6,.75]],env:e=>X(e,0,.57)**1.6*(1-X(e,.59,.68))}),e.modes(.62,[[hS*t,.52,.13],[t9(80)*2*t,.34,.11],[hS*2.02*t,.2,.08]],.98,.002)}},die_wisp:{takes:3,seconds:1.15,lufs:-16,priority:3,max:3,gap:.08,range:70,wet:.28,detune:.05,make:e=>{let t=e.rand(.95,1.05);e.noise({len:.032,amp:1.05,f:$(5200,1800),q:.9,env:Z(6e-4,.006)}),e.tone({len:.16,amp:.62,f:$(240*t,88*t),env:Z(.002,.036)}),e.modes(.002,[[t9(75)*t,.72,.62],[fS*.97*t,.66,.56],[t9(80)*t,.45,.48],[hS*1.05*t,.32,.36],[t9(87)*1.08*t,.18,.24]],.92,.0018),e.grains(.015,.42,12,1.5,(t,n)=>e.modes(t,[[e.rand(1800,4800),e.rand(.08,.22)*(1-n*.65),e.rand(.07,.16)],[e.rand(3600,6800),e.rand(.04,.12)*(1-n*.7),e.rand(.04,.1)]],1,.0015)),e.tone({t:.05,len:.88,amp:.48,f:$(t9(75)*t,fS*.94*t,dS*t,cS*.85*t),vibrato:.015,env:Q(.08,.12,.66)}),e.voice({t:.07,len:.86,amp:.42,f:$(340*t,210*t,115*t),rough:.28,rate:22,breath:.8,formants:[[$(1100,620,340),5,1],[$(2200,1200,680),6.5,.65],[3200,7,.2]],env:Q(.09,.14,.6)}),e.noise({t:.08,len:.94,amp:.44,f:$(2900,1400,420),q:1.4,env:Q(.11,.12,.68)})}},chime:{takes:3,seconds:3,lufs:-21,priority:4,max:2,gap:.18,range:75,wet:.3,detune:0,duck:[.65,1.2],make:(e,t)=>{let n=t9(79),r=[[fS,mS,pS,hS],[pS,fS,mS,hS],[fS,n,mS,hS]][t%3];e.noise({len:1.4,amp:.13,f:$(560,e.rand(1450,1750),720),q:1.3,env:Q(.22,.1,1.04)}),e.noise({t:.04,len:1.7,amp:.06,f:$(2400,e.rand(4600,5400),2600),q:1.8,env:Q(.28,.14,1.24)}),e.tone({t:.08,len:2,amp:.065,f:cS,shape:`tri`,env:Q(.22,.15,1.55)}),e.tone({t:.16,len:1.9,amp:.05,f:dS,shape:`tri`,env:Q(.24,.14,1.45)});let i=.06;r.forEach((t,n)=>{let r=[.76,.88,.84,1][n],a=(2-n*.11)*e.rand(.95,1.04);e.noise({t:i,len:.016,amp:.24*r,f:e.rand(2800,3800),q:1.6,env:Z(7e-4,.0032)}),e.modes(i,[[t*.5,.2,a*.7],[t,1,a],[t*e.rand(1.0018,1.0032),.36,a*.88],[t*2.005,.18,a*.48],[t*2.756,.34,a*.4],[t*5.404,.14,a*.18]],.38*r,.0022),i+=e.rand(.11,.145)});let a=[hS,pS*2,mS*2,n*2];e.grains(.6,.85,6,1.35,(t,n)=>{let r=a[Math.floor(e.r()*a.length)];e.modes(t,[[r,.055*(1-n*.65),.42],[r*2.756,.02*(1-n*.7),.15]],1,.004)}),e.noise({t:.28,len:2.35,amp:.036,f:$(3600,5800,2800),q:1.5,env:Q(.32,.14,1.8)})}},seal_break:{takes:3,seconds:1.45,lufs:-18,priority:4,max:2,gap:.2,range:60,wet:.38,detune:0,duck:[.55,.45],make:e=>{e.noise({len:.04,amp:1.05,f:e.rand(1800,2500),q:1.2,env:Z(.001,.012)}),e.tone({len:.22,amp:.8,f:$(155,62),env:Z(.002,.05)}),e.grains(.01,.18,12,1.4,(t,n)=>e.noise({t,len:.022,amp:e.rand(.18,.52)*(1-n*.6),f:e.rand(2400,5600),q:2.2,env:Z(8e-4,.005)})),gS(e,.05,fS,.58,.95),gS(e,.14,mS,.68,1.05),gS(e,.24,hS,.52,1.15),e.noise({t:.08,len:.72,amp:.14,f:$(1200,3800,1800),q:1.4,env:Q(.08,.12,.45)})}},door:{takes:3,seconds:.42,lufs:-22,priority:3,max:2,gap:.12,range:28,wet:.14,detune:.04,make:e=>{e.modes(0,[[e.rand(360,430),.75,.07],[e.rand(880,1020),.42,.045],[1950,.18,.03]],.9,.001),e.noise({len:.03,amp:.7,f:e.rand(1200,1700),q:1.4,env:Z(.001,.009)}),e.voice({t:.05,len:.24,amp:.35,f:$(e.rand(240,290),e.rand(320,380),e.rand(250,300)),rough:.45,rate:28,breath:.1,formants:[[540,6,1],[1180,7,.55]],env:Q(.03,.09,.11)}),e.tone({t:.02,len:.14,amp:.32,f:$(130,82),env:Z(.003,.035)})}},gust:{takes:3,seconds:6.2,sr:32e3,lufs:-25,priority:2,max:1,gap:2,range:1e9,wet:.12,detune:.05,make:e=>{let t=e.rand(.92,1.08),n=e.rand(3.1,3.6),r=e=>X(e,0,1.7)**1.6*(1-.35*Math.exp(-(((e-n)/.45)**2)))*(1-X(e,4.7,6.1));e.noise({len:6.15,amp:1,f:$(260*t,620*t,540*t,700*t,300*t),q:.8,env:r}),e.noise({len:6.15,amp:.34,f:$(700*t,1500*t,1250*t,1650*t,800*t),q:3.2,env:r}),e.noise({t:.5,len:5.4,amp:.1,f:$(2600,4200,3e3),q:1.2,env:Q(1.2,2,2)})}},slip:{takes:3,seconds:.7,lufs:-20,priority:4,max:1,gap:.3,range:30,wet:.08,detune:.05,make:e=>{e.noise({len:.46,amp:.9,f:$(e.rand(1500,1900),850,520),q:1.1,env:Q(.03,.18,.24)}),e.voice({t:.01,len:.16,amp:.3,f:$(e.rand(420,520),300),rough:.5,rate:70,breath:.5,formants:[[1250,6,1],[2500,7,.5]],env:Q(.02,.04,.09)}),e.grains(.04,.5,26,1.2,(t,n)=>e.noise({t,len:.02,amp:e.rand(.15,.5)*(1-n*.7),f:e.rand(1500,4800),q:2.4,env:Z(8e-4,.004)}));for(let t=0;t<4;t++)e.bubble(e.rand(.1,.45),e.rand(600,1300),.12)}},scrape:{takes:3,seconds:.55,lufs:-23,priority:4,max:1,gap:.3,range:30,wet:.06,detune:.05,make:e=>{for(let[t,n]of[[0,1],[.17,.8]])e.noise({t,len:.13,amp:.8*n,f:$(e.rand(1900,2300),1100),q:1.5,env:Q(.02,.03,.07)}),e.grains(t,.12,8,1,t=>e.noise({t,len:.016,amp:e.rand(.2,.55)*n,f:e.rand(2200,5200),q:2.4,env:Z(7e-4,.003)}));for(let t=0;t<3;t++)e.bubble(e.rand(.22,.44),e.rand(800,1500),.14,.04)}},charge:{takes:2,seconds:2.7,lufs:-18,priority:5,max:2,gap:.5,range:60,wet:.12,detune:0,duck:[.6,2.4],make:e=>{let t=e=>(.12+.88*X(e,0,2.5)**1.5)*X(e,0,.1)*(1-X(e,2.52,2.62));e.grains(.03,2.55,170,.6,(t,n)=>e.noise({t,len:.018,amp:e.rand(.25,.9)*(.3+.7*n),f:e.rand(2200,7200),q:2,env:Z(4e-4,.0022)})),e.noise({len:2.64,amp:.4,f:$(700,1600,4200),q:2.6,env:t});for(let[n,r]of[[cS,.3],[dS,.24],[fS,.12]])for(let i of[.997,1.003])e.tone({len:2.64,amp:r,f:$(n*i*.5,n*i),shape:`tri`,env:t})}},thunder:{takes:3,seconds:4.6,sr:32e3,lufs:-14.5,priority:5,max:2,gap:.5,range:400,wet:.35,detune:.05,duck:[.3,2.4],make:e=>{e.noise({len:.09,amp:1.2,f:$(6500,1800),q:.6,env:Z(8e-4,.018)}),e.grains(0,.32,40,1.6,(t,n)=>e.noise({t,len:.03,amp:e.rand(.4,1.1)*(1-n*.7),f:e.rand(900,5200),q:1.2,env:Z(6e-4,.006)})),e.tone({t:.03,len:.9,amp:1.2,f:$(110,40),env:Z(.004,.2)}),e.noise({t:.03,len:1.2,amp:1.3,f:$(700,160),q:.6,env:Z(.004,.24)}),wS(e,.25,4.2,.9),e.drive(1.5)}},thunder_far:{takes:3,seconds:5,sr:22050,lufs:-24,priority:3,max:2,gap:1,range:1e9,wet:.35,detune:.05,make:e=>{wS(e,0,4.9,1)}}};function wS(e,t,n,r){let i=[.12,.3,.46,.64].map((t,r)=>[(t+e.rand(-.04,.04))*n,(1-r*.2)*e.rand(.75,1)]),a=e=>{let t=.25*X(e,0,.3);for(let[n,r]of i)t+=r*Math.exp(-(((e-n)/.32)**2));return t*(1-X(e,n*.55,n*.985))*X(e,0,.12)};e.noise({t,len:n,amp:r,f:$(170,120,75),q:.7,env:a}),e.noise({t,len:n,amp:r*.4,f:$(420,260,130),q:.9,env:a})}var TS=Object.keys(CS),ES=e=>CS[e].sr??44100;function eC(e,t){let n=CS[e],r=7+t*7919;for(let t=0;t<e.length;t++)r=Math.imul(r,31)+e.charCodeAt(t);let i=new a9(n.seconds,ES(e),e9(r));return n.make(i,t),i.finish(n.lufs)}var tC=[`wren`,`mossling`,`mossling_brute`,`hollow_warden`,`hollow_wisp`],nC=[-7,-5,-2,0,2,5,7].map(e=>2**(e/12));function rC(e,t,n={}){let r=tC.includes(n.kind??``),i=r?n.kind:t.own?`wren`:t.nearBoss?`hollow_warden`:`mossling`,a=i===`wren`,o=i===`mossling_brute`,s=i===`hollow_warden`,c=i===`hollow_wisp`,l=n.power===void 0?void 0:Math.min(1,Math.max(0,n.power)),u=(e,t=1,n=1)=>({id:e,gain:t,rate:n}),d=l===void 0?1:.8+.4*l;switch(e){case`step`:return r&&s?u(`step_warden`,d):r&&o?u(`step_brute`,d):r&&!a?u(`step_${t.surface}`,.55*d,1.15):u(`step_${t.surface}`,l===void 0?.8+.5*X(t.speed,2,8):.7+.6*l);case`jump`:return a?u(`jump`,d):u(`swing_foe`,s?1.3:.8,r&&s?.7:1);case`land`:return(r?a:t.own&&!(t.nearBoss&&t.fall<1.2))?u(`land`,.55+1.1*(l??X(t.fall,4,22))):r&&(i===`mossling`||c)?u(`land`,.8):u(`slam`,(r?s?1:.65:t.nearBoss?1:.6)*d,r&&o?1.12:1);case`swing`:return a?(l??0)>=.7?u(`swing`,1.25,.84):u(`swing`,d):r?u(`swing_foe`,s?1.25:1,s?.68:o?.82:c?1.25:1):u(`swing_foe`);case`hit`:return(l??0)>=.7?u(`hit_heavy`):u(`hit`,d);case`hurt`:return u(`hurt`,d);case`block`:return u(`block`,d,(l??0)>=.7?.88:1);case`parry`:return u(n.kind===`perfect_dodge`?`perfect_dodge`:`parry`);case`dodge`:return u(n.kind===`perfect_dodge`?`perfect_dodge`:`dodge`);case`splash`:return l===void 0?t.own&&t.sinceSplash<2.5?u(`stroke`):u(`splash`):u(l<.35?`stroke`:`splash`,l<.35?1:.6+.6*l);case`enemy_alert`:return u(r?s?`growl`:o?`alert_brute`:c?`alert_wisp`:`enemy_alert`:t.nearBoss?t.sinceRoar<12?`growl`:`roar`:`enemy_alert`);case`enemy_die`:return u(s?`fall_big`:o?`die_brute`:c?`die_wisp`:`enemy_die`);case`windup`:return u(s?`growl`:o?`windup_brute`:c?`windup_wisp`:`windup_mossling`,d);case`stagger`:return u(s?`stagger_big`:`stagger`,1,o?.68:c?1.25:1);case`boss_roar`:return u(`roar`,l===void 0?1:.85+.25*l,l===void 0?1:1.06-.12*l);case`chime`:return u(`chime`,1,l===void 0?1:nC[Math.round(l*(nC.length-1))]);case`sling`:return u(`sling`,d);case`wisp_cast`:return u(`wisp_cast`,d);case`slip`:return u(l!==void 0&&l<.5?`scrape`:`slip`);case`thunder`:return l!==void 0&&l<.5?u(`thunder_far`,.5+l,.86+.28*l):u(`thunder`);default:return u(e)}}function iC(e,t,n,r,i,a,o){for(let a=1;a<=12&&a*t<7e3;a++){let s=a**-r*(a%2?1:i);e.tone({len:n,amp:s,f:e=>a*t*(1+.0045*Math.min(1,e*3)*Math.sin(e*n*2*Math.PI*4.7))*(1-.012*Math.exp(-e*n*22)),env:e=>Q(o*(1+a*.12),n*.55,n*.4)(e)})}e.noise({len:n,amp:a,f:t*2,q:1.4,env:e=>Math.exp(-e*9)+.25*Q(.1,n*.5,n*.35)(e)})}var aC={lyre:{zones:[50,57,64,71,78],seconds:2.6,make:(e,t)=>{e.pluck(0,t,2.5,1,.55),e.pluck(.004,t*1.0015,2.2,.5,.3),e.modes(0,[[178,.12,.12],[390,.07,.08]])}},pipe:{zones:[62,69,76],seconds:3,make:(e,t)=>iC(e,t,2.9,1.9,.45,.3,.07)},bell:{zones:[62,71,79],seconds:4.5,make:(e,t)=>gS(e,0,t,1,4)},pad:{zones:[45,57,69],seconds:4,loop:!0,make:(e,t)=>{let n=e=>Math.round(e*4)/4;for(let r=1;r<=8;r++)for(let[i,a]of[[.9972,.7],[1,1],[1.0031,.7]]){let o=2*Math.PI*n(t*r*i)/e.sr,s=e.r()*6.283,c=a*r**-1.75,l=2*Math.cos(o),u=Math.sin(s-o),d=Math.sin(s);for(let t=0;t<e.d.length;t++){e.d[t]+=d*c;let n=l*d-u;u=d,d=n}}}},string:{zones:[38,45],seconds:.7,make:(e,t)=>{let n=new i9(e.sr);e.tone({len:.65,amp:1,f:t,shape:`saw`,env:Z(.008,.16)}),e.tone({len:.65,amp:.6,f:t*1.004,shape:`saw`,env:Z(.01,.14)});for(let t=0;t<e.d.length;t++)t%16==0&&n.set(260+1100*Math.exp(-t/e.sr/.07),.9),e.d[t]=n.run(e.d[t],`lp`);e.noise({len:.05,amp:.2,f:1900,q:1,env:Z(.002,.01)})}},horn:{zones:[38,45,51],seconds:3.2,make:(e,t)=>{let n=new i9(e.sr);for(let n of[.997,1.0025])e.tone({len:3.1,amp:.7,f:e=>t*n*(1-.02*Math.exp(-e*60)),shape:`saw`,env:Q(.13,1.4,1.5)});for(let r=0;r<e.d.length;r++){let i=r/e.sr;r%16==0&&n.set(t*(1.6+5*Q(.3,.5,2)(i)),.8),e.d[r]=n.run(e.d[r],`lp`)}e.drive(1.2)}},drum_low:{zones:[0],seconds:.7,make:e=>{e.tone({len:.6,amp:1,f:$(118,78,72),env:Z(.002,.11)}),e.modes(0,[[158,.35,.22],[231,.2,.15]]),e.noise({len:.05,amp:.4,f:900,q:.7,env:Z(.001,.008)})}},drum_high:{zones:[0],seconds:.35,make:e=>{e.modes(0,[[312,.7,.14],[497,.5,.1],[742,.3,.07]]),e.noise({len:.1,amp:.8,f:2300,q:.7,env:Z(.001,.016)})}},shaker:{zones:[0],seconds:.16,make:e=>{e.noise({len:.14,amp:1,f:6200,q:.9,env:Q(.022,.004,.07)})}},great_drum:{zones:[0],seconds:1.8,make:e=>{e.tone({len:1.6,amp:1,f:$(92,47,42),env:Z(.003,.3)}),e.modes(0,[[87,.4,.8],[131,.25,.5],[203,.14,.3]]),e.noise({len:.2,amp:.7,f:$(1200,260),q:.6,env:Z(.0015,.03)}),e.drive(1.3)}},scrape:{zones:[0],seconds:2.2,make:e=>{e.noise({len:2.1,amp:.5,f:$(1400,2300,1700),q:11,env:Q(.7,.3,1.1)}),e.noise({len:2.1,amp:.4,f:$(2150,3400,2700),q:14,env:Q(.9,.2,1)}),e.modes(.2,[[623,.05,1.7],[881,.04,1.4]],1,.4)}}},oC=Object.keys(aC),sC=e=>aC[e].zones,cC=44100,lC=e=>!!aC[e].loop;function uC(e,t){let n=aC[e].zones;if(n.length===1&&n[0]===0)return{zone:0,rate:1};let r=0;for(let e=1;e<n.length;e++)Math.abs(n[e]-t)<Math.abs(n[r]-t)&&(r=e);return{zone:r,rate:t9(t)/t9(n[r])}}function dC(e,t){let n=aC[e],r=cC,i=new a9(n.seconds,r,e9(9001+oC.indexOf(e)*613+t*97));return n.make(i,t9(n.zones[t])),n.loop?s9(i.d,r,-18):i.finish(-18)}var fC=e=>Array.from({length:e},(e,t)=>t),pC=[`ui`,`step_grass`,`step_dirt`,`jump`,`land`,`swing`,`hit`,`hurt`],mC=()=>{let e=e=>`sfx:${e}:0`,t=e=>CS[e].seconds>3;return[...new Set([...pC.map(e),...pC.flatMap(e=>fC(CS[e].takes).slice(0,3).map(t=>`sfx:${e}:${t}`)),...TS.filter(e=>!t(e)).map(e),`bed:wind_low:0`,`bed:leaves:0`,`note:pad:0`,`note:pad:1`,`note:lyre:0`,`note:lyre:1`,`note:lyre:2`,`note:lyre:3`,...E9.map(e=>`bed:${e}:0`),...oC.flatMap(e=>fC(sC(e).length).map(t=>`note:${e}:${t}`)),...TS.flatMap(e=>fC(CS[e].takes).map(t=>`sfx:${e}:${t}`)),...nS.flatMap(e=>fC(iS(e)).map(t=>`call:${e}:${t}`))])]};function hC(e){let[t,n,r]=e.split(`:`),i=Number(r);switch(t){case`sfx`:return{key:e,data:eC(n,i),sr:ES(n)};case`bed`:return{key:e,...eS(n)};case`note`:return{key:e,data:dC(n,i),sr:cC};case`call`:return{key:e,data:aS(n,i),sr:rS};default:throw Error(`Unknown sound ${e}`)}}var gC={explore:72,night:54,combat:132,boss:144},_C=e=>60/gC[e],vC={explore:!1,night:!1,combat:!0,boss:!0},yC=[[0,76,.5],[.5,74,.5],[1,69,2],[4,67,1],[5,74,3]],bC=[[0,51,.5],[.5,50,.5],[1,45,3],[4,44,1],[5,50,3]],xC=[[50,57,64],[43,50,59],[47,54,62],[45,52,62]],SC=[[47,54,61],[43,50,57],[40,52,59],[45,52,59]],CC=[38,38,34,36],wC=[62,64,66,69,71,74,76,78,81],TC=class{mood;bar=0;left;silent;step=4;r;constructor(e,t,n=0){this.mood=e,this.r=e9(t),this.silent=n>0&&!vC[e],this.left=this.silent?n:this.passage()}passage(){return this.mood===`explore`?this.r()<.5?8:12:6+2*Math.floor(this.r()*2)}rest(){return this.mood===`explore`?9+Math.floor(this.r()*9):7+Math.floor(this.r()*6)}next(){return vC[this.mood]?this.mood===`combat`?this.combat(this.bar++):this.boss(this.bar++):(this.left===0&&(this.silent=!this.silent,this.left=this.silent?this.rest():this.passage(),this.bar=0),this.left--,this.silent?[]:this.mood===`explore`?this.explore(this.bar++,this.left):this.night(this.bar++,this.left))}pad(e,t,n,r){t.forEach((t,i)=>e.push({beat:i*.12,inst:`pad`,midi:t,vel:n,len:r*4,pan:(i-1)*.35}))}call(e,t,n,r,i,a=1){for(let[o,s,c]of yC){let l=o*a-t*4;l>=0&&l<4&&e.push({beat:l,inst:n,midi:s+r,vel:i,len:c*a,pan:.1})}}explore(e,t){let n=[],r=this.r,i=xC[(e>>1)%4];if(e%2==0&&t>0&&this.pad(n,i,.15,2),e===2||e===3)this.call(n,e===2?0:1,`pipe`,0,.3);else if(t>0){e%2==0&&n.push({beat:0,inst:`lyre`,midi:i[0]+12,vel:.3,len:3,pan:-.25});for(let e=.5;e<4;e+=.5)r()>(e%1?.13:.34)||(this.step=Math.min(wC.length-1,Math.max(0,this.step+Math.round((r()-.5)*4.4))),n.push({beat:e+r()*.03,inst:`lyre`,midi:wC[this.step],vel:.2+r()*.12,len:3,pan:-.25+r()*.2}))}else n.push({beat:0,inst:`lyre`,midi:62,vel:.28,len:4,pan:-.2},{beat:.06,inst:`lyre`,midi:69,vel:.22,len:4,pan:-.1});return n}night(e,t){let n=[],r=this.r,i=SC[(e>>1)%4];if(e%2==0&&t>0&&this.pad(n,i,.15,2),e===1)this.call(n,0,`bell`,0,.17,1.6);else if(t>0&&r()<.6){let e=Math.floor(r()*3);n.push({beat:1+Math.floor(r()*3),inst:`bell`,midi:i[e]+24,vel:.1+r()*.05,len:4,pan:r()*.8-.4})}return n}combat(e){let t=[],n=this.r,r=CC[(e>>1)%4],i=e%8==7,a=(e,r,i,a=0)=>t.push({beat:e,inst:r,midi:0,vel:i*(.88+n()*.24),len:1,pan:a});for(let[e,n,a]of[[0,0,.36],[1,0,.27],[1.5,7,.27],[2.5,5,.26],[3,0,.32]])(!i||e<1.5)&&t.push({beat:e,inst:`string`,midi:r+n,vel:a,len:.7,pan:-.12});a(0,`drum_low`,.46),i||(a(1.5,`drum_low`,.3),a(3,`drum_low`,.38),a(2,`drum_high`,.24,.2),n()<.5&&a(3.5,`drum_high`,.14,.3));for(let e=.5;e<4;e+=.5)(!i||e>2)&&a(e,`shaker`,e%1?.13:.08,-.3);if(e%4==0&&this.pad(t,[r+12,r+19,r+24],.1,2),e%8==4&&t.push({beat:0,inst:`horn`,midi:r+12,vel:.2,len:3,pan:.2}),i)for(let[e,n]of[[2.5,65],[3,64],[3.5,62]])t.push({beat:e,inst:`lyre`,midi:n,vel:.24,len:1,pan:.25});return t}boss(e){let t=[],n=this.r,r=e%16>=14,i=e%8>=6?39:38,a=(e,r,i,a=0)=>t.push({beat:e,inst:r,midi:0,vel:i*(.9+n()*.2),len:1,pan:a});if(a(0,`great_drum`,.5),!r){a(1.5,`great_drum`,.36),a(3,`great_drum`,.42);for(let e=0;e<4;e+=.5){let n=e===0||e===1.5||e===3;t.push({beat:e,inst:`string`,midi:i+(e===2.5?6:+(e===3.5)),vel:n?.34:.2,len:.6,pan:-.15}),n||a(e,`drum_high`,.11+e%1*.05,.25)}}e%2==0&&e%4==0&&this.pad(t,[i,i+7,i+13],.12,4);let o=e%8;if(o===2||o===3)for(let[e,n,r]of bC){let i=e-(o-2)*4;i>=0&&i<4&&t.push({beat:i,inst:`horn`,midi:n,vel:.36,len:r+.5,pan:.1})}return e%8==7&&t.push({beat:0,inst:`scrape`,midi:0,vel:.13,len:4,pan:.45}),t}},EC=class{current=null;wanted=null;due=1/0;origin=0;get pending(){return this.wanted}request(e,t){if(e===this.current){this.wanted=null,this.due=1/0;return}if(e===this.wanted)return;if(this.wanted=e,!this.current){this.due=t+.1;return}let n=_C(this.current)*(vC[e]?1:4);this.due=this.origin+Math.ceil((t+.06-this.origin)/n)*n}poll(e){if(!this.wanted||this.due>e)return null;let t=this.current,n=this.wanted,r=this.due;this.current=n,this.wanted=null,this.due=1/0,this.origin=r;let i=vC[n];return{from:t,to:n,at:r,fadeOut:i?.5:t&&vC[t]?2.5:4,fadeIn:i?.05:2,rest:i?0:t&&vC[t]?3:t?2:1}}},ew=class{limit;live=[];last=new Map;constructor(e){this.limit=e}admit(e,t,n,r,i){if(i-(this.last.get(e)??-1e9)<r)return{ok:!1,steal:null};let a=0,o=null,s=null;for(let t of this.live)t.id===e&&(a++,!o||t.start<o.start)&&(o=t),(!s||t.priority<s.priority||t.priority===s.priority&&t.start<s.start)&&(s=t);return a>=n?{ok:!0,steal:o}:this.live.length<this.limit?{ok:!0,steal:null}:s&&s.priority<=t?{ok:!0,steal:s}:{ok:!1,steal:null}}add(e){this.live.push(e),this.last.set(e.id,e.start)}remove(e){let t=this.live.indexOf(e);t>=0&&this.live.splice(t,1)}},tw=class{level=1;until=-1;push(e,t,n){let r=e<this.until,i=r?Math.min(this.level,t):t,a=r?Math.max(this.until,e+n):e+n;return r&&i===this.level&&a-this.until<.02?!1:(this.level=i,this.until=a,!0)}release(e){this.level=1,this.until=e}};function nw(e,t,n){if(t<2)return 0;let r=Math.min(t-2,Math.floor(n*(t-1)));return e>=0&&r>=e?r+1:e<0?Math.min(t-1,Math.floor(n*t)):r}function rw(e,t){return e<=6?1:e>=t?0:(1-(e-6)/(t-6))**.5/(1+((e-6)/Math.max(10,t*.17))**1.4)}var iw=class{store=new Map;total;worker=null;timer=0;done;whenReady=new Promise(e=>{this.done=e});bytes=0;arrived=new Map;constructor(){let e=mC();this.total=e.length;try{this.worker=new Worker(new URL(new URL(`render.worker-CVMHRJbw.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.worker.onmessage=e=>this.add(e.data),this.worker.onerror=t=>{console.warn(`Sounds are rendered on the main thread.`,t.message),this.fallback(e)},this.worker.postMessage(e)}catch{this.fallback(e)}}get ready(){return this.store.size===this.total}add(e){let t=new AudioBuffer({length:e.data.length,sampleRate:e.sr,numberOfChannels:1});t.copyToChannel(e.data,0),this.store.set(e.key,t),this.bytes+=e.data.byteLength,this.arrived.set(e.key,performance.now()),this.ready&&(this.worker?.terminate(),this.worker=null,this.done())}fallback(e){this.worker?.terminate(),this.worker=null,clearTimeout(this.timer);let t=e.filter(e=>!this.store.has(e)),n=()=>{let e=t.shift();e&&(this.add(hC(e)),this.timer=window.setTimeout(n,20))};this.timer=window.setTimeout(n,20)}sfx(e,t){return this.store.get(`sfx:${e}:${t}`)??this.store.get(`sfx:${e}:0`)??null}bed(e){return this.store.get(`bed:${e}:0`)??null}call(e,t){return this.store.get(`call:${e}:${t}`)??null}note(e,t){return this.store.get(`note:${e}:${t}`)??null}dispose(){clearTimeout(this.timer),this.worker?.terminate(),this.worker=null,this.store.clear()}},aw=.35,ow=1.6,sw=1.3,cw=class{ac;bank;ambience;music;effects;director=new EC;pool=new ew(20);output;volumeNode;duckNode;reverb;ducker=new tw;beds=new Map;levels=h9();rates=g9();takes=new Map;r;deck=null;seed;nextAmbience=0;lastCalls=0;musicVoices=0;constructor(e,t,n=Math.random()*2**31|0){this.ac=e,this.bank=t,this.seed=n,this.r=e9(n);let r=t=>{let n=e.createGain();return n.gain.value=t,n};this.volumeNode=r(1);let i=e.createDynamicsCompressor();i.threshold.value=-6,i.knee.value=4,i.ratio.value=14,i.attack.value=.002,i.release.value=.14;let a=r(.36),o=e.createWaveShaper(),s=new Float32Array(4097);for(let e=0;e<s.length;e++){let t=(e/2048-1)*2,n=Math.abs(t);s[e]=n<.8?t:Math.sign(t)*(.8+.17499999999999993*Math.tanh((n-.8)/.17499999999999993))}o.curve=s,this.output=r(1),this.volumeNode.connect(i).connect(a).connect(o).connect(this.output).connect(e.destination),this.effects=r(1),this.effects.connect(this.volumeNode),this.duckNode=r(1),this.duckNode.connect(this.volumeNode),this.ambience=r(ow),this.ambience.connect(this.duckNode),this.music=r(sw),this.music.connect(this.duckNode),this.reverb=e.createConvolver(),this.reverb.normalize=!1,this.reverb.buffer=this.openAir(),this.reverb.connect(this.volumeNode);let c=r(.3);this.music.connect(c).connect(this.reverb)}openAir(){let e=this.ac.sampleRate,t=Math.round(e*2.2),n=this.ac.createBuffer(2,t,e),r=e9(77);for(let i=0;i<2;i++){let a=n.getChannelData(i),o=0,s=0;for(let n=0;n<t;n++){let i=n/e,s=.55*Math.exp(-i*2.2)+.05;o+=(r()*2-1-o)*s,a[n]=o*Math.min(1,i/.04)*Math.exp(-i*3.1)*Math.min(1,(t-n)/2e3)}for(let t of[.019,.031,.047,.068])a[Math.round((t+i*.004)*e)]+=1.6*(1-t*8);for(let e=0;e<t;e++)s+=a[e]**2;let c=1/Math.sqrt(s);for(let e=0;e<t;e++)a[e]*=c}return n}setVolume(e){this.volumeNode.gain.setTargetAtTime(e,this.ac.currentTime,.04)}play(e,t={}){let n=this.ac,r=CS[e],i=n.currentTime,a=t.distance??0,o=rw(a,r.range);if(o<.004)return!1;let s=t.take??nw(this.takes.get(e)??-1,r.takes,this.r()),c=this.bank.sfx(e,s);if(!c)return!1;let l=this.pool.admit(e,r.priority,r.max,r.gap,i);if(!l.ok)return!1;l.steal&&this.cut(l.steal),this.takes.set(e,s);let u=n.createBufferSource(),d=n.createGain();u.buffer=c;let f=(t.rate??1)*(1+(this.r()*2-1)*r.detune);u.playbackRate.value=f;let p=(t.gain??1)*o*(r.detune?.88+this.r()*.24:1);d.gain.value=p;let m=u,h=null,g=null;a>14&&(h=n.createBiquadFilter(),h.type=`lowpass`,h.Q.value=.3,h.frequency.value=Math.max(900,16e3/(1+(a-14)/18)),m=m.connect(h)),m=m.connect(d),t.pan&&(g=n.createStereoPanner(),g.pan.value=t.pan,d.gain.value=p*1.41/(1+.41*Math.abs(t.pan)),m=m.connect(g)),m.connect(this.effects);let _=n.createGain();_.gain.value=r.wet*(1+Math.min(1.5,a/30)),m.connect(_).connect(this.reverb);let v={id:e,priority:r.priority,start:i,end:i+c.duration/f,src:u,gain:d};return this.pool.add(v),u.onended=()=>{this.pool.remove(v),u.disconnect(),d.disconnect(),_.disconnect(),h?.disconnect(),g?.disconnect()},u.start(i),r.duck&&o>.25&&this.duck(1-(1-r.duck[0])*o,r.duck[1]),!0}cut(e){let t=this.ac.currentTime;e.gain.gain.setTargetAtTime(0,t,.006),e.src.stop(t+.04),this.pool.remove(e)}hush(e){let t=this.ac.currentTime,n=!1;for(let r of this.pool.live)r.id===e&&(n=!0,r.gain.gain.setTargetAtTime(0,t,.09),r.src.stop(t+.5));n&&CS[e].duck&&!this.pool.live.some(t=>t.id!==e&&CS[t.id].duck)&&(this.ducker.release(t),this.duckNode.gain.cancelScheduledValues(t),this.duckNode.gain.setTargetAtTime(1,t,.22))}duck(e,t){let n=this.ac.currentTime;if(!this.ducker.push(n,e,t))return;let r=this.duckNode.gain;r.cancelScheduledValues(n),r.setTargetAtTime(this.ducker.level,n,.012),r.setTargetAtTime(1,this.ducker.until,.22)}bedNodes(e){let t=this.beds.get(e);if(t)return t;let n=this.bank.bed(e);if(!n)return null;let r=this.ac,i=r.createGain(),a=r.createStereoPanner(),o=r.createChannelMerger(2);i.gain.value=0;let s=[0,1].map(e=>{let t=r.createBufferSource();return t.buffer=n,t.loop=!0,t.connect(o,0,e),t.start(r.currentTime,n.duration*(e?.55:.02)),t});return o.connect(i).connect(a).connect(this.ambience),this.beds.set(e,t={gain:i,pan:a,sources:s,level:0,panAt:0}),t}setBed(e,t,n=0,r=.8){let i=this.ac.currentTime,a=this.beds.get(e);if(t<.002){if(!a)return;this.beds.delete(e),a.gain.gain.setTargetAtTime(0,i,r*.5);for(let e of a.sources)e.stop(i+r*4);a.sources[0].onended=()=>{a.gain.disconnect(),a.pan.disconnect();for(let e of a.sources)e.disconnect()};return}let o=this.bedNodes(e);o&&(Math.abs(o.level-t)>t*.02&&(o.level=t,o.gain.gain.setTargetAtTime(t,i,r)),Math.abs(o.panAt-n)>.03&&(o.panAt=n,o.pan.pan.setTargetAtTime(n,i,.15)))}playCall(e,t=1,n=this.r()*1.6-.8){let r=this.ac,i=r.createBufferSource(),a=r.createGain(),o=r.createStereoPanner(),s=r.createGain(),c=`call:${e}`,l=nw(this.takes.get(c)??-1,iS(e),this.r());i.buffer=this.bank.call(e,l),i.buffer&&(this.takes.set(c,l),i.playbackRate.value=.94+this.r()*.12,a.gain.value=t,o.pan.value=n,s.gain.value=.35,i.connect(a).connect(o).connect(this.ambience),o.connect(s).connect(this.reverb),i.onended=()=>{i.disconnect(),a.disconnect(),o.disconnect(),s.disconnect()},i.start())}land(e,t){let n=this.ac.currentTime;if(n<this.nextAmbience)return;this.nextAmbience=n+.1,p9(e,this.levels);for(let e of E9)this.setBed(e,this.levels[e],e===`lake`?t.lake:e===`surf`?t.surf:e===`fire`?t.fire:e===`hum`?t.hum:0,e===`rush`?.18:.8);let r=Math.min(.5,n-this.lastCalls);this.lastCalls=n,m9(e,this.rates);for(let e of nS)this.r()<this.rates[e]*r/60&&this.playCall(e,.25+.65*this.r()**1.5)}silenceLand(){for(let e of E9)this.setBed(e,0)}setMood(e){this.director.request(e,this.ac.currentTime)}runMusic(){let e=this.ac,t=e.currentTime,n=t+aw,r=this.director.poll(n);if(r){this.endDeck(r.at,r.fadeOut);let n=Math.max(t,r.at),i=e.createGain();i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(1,n+r.fadeIn),i.connect(this.music),this.deck={mood:r.to,gain:i,composer:new TC(r.to,this.seed++,r.rest),nextBar:n,notes:[],spb:_C(r.to)}}let i=this.deck;if(!i)return;let a=4*i.spb;for(i.nextBar<t-.2&&(i.nextBar+=Math.ceil((t-i.nextBar)/a)*a,i.notes.length=0);i.nextBar<n;){for(let e of i.composer.next())i.notes.push({at:i.nextBar+e.beat*i.spb,n:e});i.nextBar+=a}for(let e=i.notes.length-1;e>=0;e--){let r=i.notes[e];r.at>n||(i.notes.splice(e,1),r.at>t-.1&&this.note(i,r.n,Math.max(t,r.at)))}}endDeck(e,t){let n=this.deck;if(!n)return;this.deck=null;let r=Math.max(e,this.ac.currentTime);n.gain.gain.setTargetAtTime(0,r,t/3);let i=this.ac.createConstantSource();i.onended=()=>n.gain.disconnect(),i.start(r),i.stop(r+t*3)}stopMusic(e=.6){this.endDeck(this.ac.currentTime,e),this.director.current=null}note(e,t,n){let r=this.ac,i=r.createBufferSource(),a=r.createGain(),o=r.createStereoPanner(),{zone:s,rate:c}=uC(t.inst,t.midi),l=t.len*e.spb,u=lC(t.inst),d;if(i.buffer=this.bank.note(t.inst,s),i.buffer){if(i.playbackRate.value=c,o.pan.value=t.pan,i.connect(a).connect(o).connect(e.gain),u){i.loop=!0;let e=Math.min(2.4,l*.4);a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(t.vel,n+e),a.gain.setTargetAtTime(0,n+l*.85,l*.12),d=n+l*1.6}else{let e=i.buffer.duration/c;a.gain.setValueAtTime(t.vel,n);let r=Math.max(l,.12);r<e&&a.gain.setTargetAtTime(0,n+r,t.inst===`pipe`||t.inst===`horn`?.09:.3),d=n+Math.min(e,r+1.8)}this.musicVoices++,i.onended=()=>{this.musicVoices--,i.disconnect(),a.disconnect(),o.disconnect()},i.start(n,u?this.r()*3:0),i.stop(d)}}setCalm(e){let t=this.ac.currentTime;this.ambience.gain.setTargetAtTime(e?.35*ow:ow,t,.25),this.music.gain.setTargetAtTime(e?.6*sw:sw,t,.25)}get playingMood(){return this.deck?.mood??null}dispose(){for(let e of this.pool.live)e.src.onended=null;this.pool.live.length=0;for(let e of this.beds.values())for(let t of e.sources)t.stop();this.beds.clear(),this.volumeNode.disconnect(),this.output.disconnect(),this.reverb.disconnect()}},lw=class{ac=null;mixer=null;bank=new iw;volume=.7;mood=`explore`;calm=!1;startedAt=0;abort=new AbortController;ear=new W;right=new W(1,0,0);map=null;world=null;here=_9();pans={lake:0,surf:0,fire:0,hum:0};lit=new x9;unlisten=()=>{};spot={x:0,z:0};moment={own:!0,nearBoss:!1,surface:`grass`,sinceSplash:99,sinceRoar:99,speed:0,fall:0};lastSplash=-99;lastRoar=-99;was=new W;wasAt=0;speed=0;fall=0;nextLook=0;constructor(){for(let e of[`pointerdown`,`keydown`,`touchend`])addEventListener(e,()=>this.start(),{signal:this.abort.signal,capture:!0});document.addEventListener(`visibilitychange`,()=>{this.ac&&this.ac.state!==`closed`&&(document.hidden?this.ac.suspend():this.ac.resume()).catch(()=>{})},{signal:this.abort.signal})}get masterVolume(){return this.volume}set masterVolume(e){this.volume=Math.min(1,Math.max(0,e)),this.mixer?.setVolume(this.volume**1.6)}setWorld(e,t){if(this.world=e,this.unlisten(),!t)return;let n=t=>{let n=e.markers.find(e=>e.id===t);n&&this.lit.add(t,n.p)},r=[t.on(`beacon:lit`,e=>n(e.id)),t.on(`beacons:restored`,e=>{this.lit.clear(),e.ids.forEach(n)})];this.unlisten=()=>r.forEach(e=>e())}start(){if(this.ac)this.ac.state!==`running`&&this.ac.state!==`closed`&&this.ac.resume().catch(()=>{});else{try{this.ac=new AudioContext({latencyHint:`interactive`}),this.mixer=new cw(this.ac,this.bank)}catch(e){console.warn(`Audio is unavailable`,e),this.abort.abort();return}this.startedAt=performance.now(),this.mixer.setVolume(this.volume**1.6),this.mixer.setMood(this.mood)}}setMusic(e){this.mood=e,this.mixer?.setMood(e)}get live(){return!!this.ac&&(this.ac.state===`running`||this.ac.state===`suspended`&&!document.hidden&&performance.now()-this.startedAt<600)}readWorld(){let e=Y.wlHeight.value?.image,t=Y.wlSplat.value?.image;this.world&&e?.data&&t?.data&&(this.map=new S9(this.world,e.data,t.data))}side(e,t){let n=e-this.ear.x,r=t-this.ear.z,i=Math.hypot(n,r);return i<.5?0:Math.max(-.85,Math.min(.85,(n*this.right.x+r*this.right.z)/i))}update(e,t,n,r){let{mixer:i,ac:a}=this;if(!i||!a||a.state!==`running`)return;this.ear.setFromMatrixPosition(e.matrixWorld),this.right.setFromMatrixColumn(e.matrixWorld,0),r!==this.calm&&(this.calm=r,i.setCalm(r));let o=a.currentTime,s=Y.wlFocus.value;if(o>=this.nextLook){this.nextLook=o+.1,this.map||this.readWorld();let e=Math.max(.02,o-this.wasAt),r=(s.y-this.was.y)/e,i=Math.hypot(s.x-this.was.x,s.z-this.was.z)/e;this.wasAt=o,this.was.copy(s);let a=i<25&&Math.abs(r)<45;this.speed=a?i:0,this.fall=a?Math.max(-r,this.fall*.45):0,this.look(s,t,n,a?Math.hypot(i,r):0)}i.land(this.here,this.pans),i.runMusic()}look(e,t,n,r){let i=this.here,a=this.map;i.altitude=e.y-Y.wlWorld.value.z,i.gust=t,i.rain=n;let o=Y.wlSunDir.value;i.hour=(Math.atan2(o.y/.92,o.x)/(2*Math.PI)*24+30)%24,a&&(i.airSpeed=i.altitude>.5&&e.y>a.height(e.x,e.z)+1.6?r:0,i.trees=a.trees(e.x,e.z),i.snow=a.snow(e.x,e.z),i.lake=a.water(`lake`,e.x,e.z,this.spot),this.pans.lake=this.side(this.spot.x,this.spot.z)*Math.min(1,i.lake/12),i.sea=a.water(`sea`,e.x,e.z,this.spot),this.pans.surf=this.side(this.spot.x,this.spot.z)*Math.min(1,i.sea/25),i.fire=a.fire(e.x,e.y,e.z,this.spot),this.pans.fire=this.side(this.spot.x,this.spot.z)*.8,i.beacon=this.lit.near(e.x,e.y,e.z,this.spot),this.pans.hum=this.side(this.spot.x,this.spot.z)*.7*Math.min(1,i.beacon/8))}play(e,t,n){if(!this.live)return;let r=this.mixer,i=Y.wlFocus.value,a=this.moment,o=this.ac.currentTime;a.own=!t||Math.hypot(t.x-i.x,t.z-i.z)<.75,a.nearBoss=!!t&&!!this.map?.nearBoss(t.x,t.z),a.speed=this.speed,a.fall=this.fall,a.sinceSplash=o-this.lastSplash,a.sinceRoar=o-this.lastRoar,e===`step`&&(a.surface=this.map&&t?this.map.surface(t.x,t.y,t.z):`grass`),e===`splash`&&(this.lastSplash=o);let{id:s,gain:c,rate:l}=rC(e,a,n);if(s===`roar`&&(this.lastRoar=o),!t){r.play(s,{gain:c,rate:l});return}let u=Math.min(t.distanceTo(this.ear),t.distanceTo(i)+3);r.play(s,{gain:c,rate:l,distance:u,pan:a.own?0:this.side(t.x,t.z)})}hush(e){this.mixer?.hush(e)}dispose(){this.abort.abort(),this.unlisten(),this.mixer?.dispose(),this.mixer=null,this.bank.dispose(),this.ac?.close().catch(()=>{}),this.ac=null}},uw=75;function dw(e,t){return 1+.07*Math.sin(e*7.3+t)+.05*Math.sin(e*12.7+t*2.3)+.035*Math.sin(e*23.1+t*4.1)+.05*Math.sin(e*2.1+t)}var fw=class{at=new W;dist=Y.wlFire.value.map(()=>1/0);update(e,t,n,r,i){let a=Y.wlFire.value,o=this.dist.fill(1/0);for(let e of a)e.w=0;let s=0;for(let c of e){if(s+=2.4,!mw(c,t))continue;this.at.setFromMatrixPosition(c.root.matrixWorld);let e=this.at.distanceTo(n);if(e>=uw)continue;let l=o.length;for(;l>0&&e<o[l-1];)l--;if(l===o.length)continue;for(let e=o.length-1;e>l;e--)a[e].copy(a[e-1]),o[e]=o[e-1];o[l]=e;let u=(.12+.88*i)*Math.min(1,(uw-e)/25)*dw(r,s);a[l].set(this.at.x+Math.sin(r*5.1+s)*.05,this.at.y+(c.yOffset??.9)+Math.sin(r*8.3+s)*.05,this.at.z+Math.cos(r*6.2+s)*.05,pw*u)}}},pw=2.7;function mw(e,t){if(e.flame&&!e.flame.visible)return!1;for(let n=e.root;n;n=n.parent){if(n===t)return!0;if(!n.visible)return!1}return!1}var hw=96,gw=42,_w=new W(0,-1,0);function vw(e,t){let n=Math.min(1,Math.max(0,1-Math.max(0,e)/t));return n*n}var yw=class{physics;mesh;alpha;at=new W;foot=new W;old=new W;n=new W;q=new xn;scale=new W;m=new K;count=0;constructor(e){this.physics=e;let t=new _u(2,2);t.rotateX(-Math.PI/2),this.alpha=new Ec(new Float32Array(hw),1),this.alpha.setUsage(St),t.setAttribute(`aAlpha`,this.alpha),this.mesh=new sl(t,new nd({uniforms:Y,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:5,blendSrc:200,blendDst:202,vertexShader:`attribute float aAlpha; varying vec2 vU; varying float vA;
      void main() { vU = position.xz; vA = aAlpha; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vU; varying float vA;
      void main() {
        float k = max(0.0, 1.0 - dot(vU, vU));
        gl_FragColor = vec4(mix(vec3(1.0), vec3(0.2, 0.23, 0.32), k * k * vA), 1.0);
      }`}),hw),this.mesh.instanceMatrix.setUsage(St),this.mesh.name=`Contact`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.count=0}update(e,t,n,r,i=0){this.count=0;for(let r of e){let{root:e}=r,i=e.position.distanceTo(n);if(i>gw||!xw(e,t))continue;this.old.setFromMatrixPosition(e.matrixWorld),this.at.copy(e.position);let a=this.physics.raycast(this.foot.copy(this.at).setY(this.at.y+.6),_w,3);if(!a||a.point.y<Y.wlWorld.value.z)continue;let o=a.point.y,s=Math.min(1,(gw-i)/12);this.n.copy(a.normal),this.n.y<.35&&this.n.set(0,1,0);let c=r.size,l=this.at.x,u=this.at.z,d=(e,t)=>o-(this.n.x*(e-l)+this.n.z*(t-u))/this.n.y;this.spot(l,o,u,c*.68,c*.68,e.rotation.y,.72*s*vw(this.at.y-o,1.8));for(let t of r.feet){if(this.foot.setFromMatrixPosition(t.matrixWorld).sub(this.old),this.foot.lengthSq()>c*c*4)continue;let n=l+this.foot.x,r=u+this.foot.z,i=d(n,r);this.spot(n+Math.sin(e.rotation.y)*c*.07,i,r+Math.cos(e.rotation.y)*c*.07,c*.19,c*.28,e.rotation.y,.95*s*vw(this.at.y+this.foot.y-i-c*.12,c*.35))}}if(r&&i>0)for(let e=0;e<i;e++){let t=r[e],i=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z);if(i>gw)continue;let a=Math.min(1,(gw-i)/12);this.n.set(t.nx,t.ny,t.nz),this.n.y<.35&&this.n.set(0,1,0),this.spot(t.x,t.y,t.z,t.radius,t.radius,0,t.strength*a)}let{mesh:a,alpha:o}=this;a.count=this.count,a.visible=this.count>0;for(let e of[a.instanceMatrix,o])e.clearUpdateRanges(),e.addUpdateRange(0,this.count*e.itemSize),e.needsUpdate=!0}spot(e,t,n,r,i,a,o){o<.02||this.count>=hw||(this.q.setFromUnitVectors(_i.DEFAULT_UP,this.n).multiply(bw.setFromAxisAngle(_i.DEFAULT_UP,a)),this.place.set(e,t,n).addScaledVector(this.n,.012),this.mesh.setMatrixAt(this.count,this.m.compose(this.place,this.q,this.scale.set(r,1,i))),this.alpha.array[this.count++]=o)}place=new W;dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}},bw=new xn;function xw(e,t){for(;e;e=e.parent){if(e===t)return!0;if(!e.visible)return!1}return!1}var Sw=.02,Cw=bn.smoothstep,ww=40,Tw=170,Ew=.3,eT=.7,tT=.1,nT={zenDay:new q(.055,.24,.66),zenDusk:new q(.13,.17,.4),zenNight:new q(.008,.018,.055),horDay:new q(.42,.68,.86),horDusk:new q(.98,.47,.24),horNight:new q(.035,.065,.14),sunDay:new q(1.55,1.34,1),sunDusk:new q(1.5,.68,.28),moon:new q(.17,.25,.43),ambDay:new q(.25,.345,.52),ambDusk:new q(.27,.22,.33),ambNight:new q(.065,.1,.2),gndDay:new q(.16,.175,.15),gndDusk:new q(.17,.12,.12),gndNight:new q(.03,.04,.07),grey:new q(.42,.48,.54),bolt:new q(.72,.78,1),zenDayRestored:new q(.042,.295,.76),horDayRestored:new q(.5,.78,.9),horDuskRestored:new q(1.08,.57,.31),ambSkyRestored:new q(.31,.43,.58),gndDayRestored:new q(.185,.205,.16)},rT=`
varying vec3 vDir;
void main() { vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }`,iT=`
varying vec3 vDir;
${b5}
${S5}${e7}
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float cloud(vec2 uv) {
  float a = texture2D(wlNoise, uv).r, b = texture2D(wlNoise, uv * 3.1 + 0.2).g, c = texture2D(wlNoise, uv * 9.0 - 0.1).g;
  return a * 0.62 + b * 0.27 + c * 0.11;
}
void main() {
  vec3 d = normalize(vDir);
  vec3 c = wlSkyBase(d);
  float night = wlAir.w;
  if (night > 0.01 && d.y > 0.0) {
    vec3 q = d * 160.0, id = floor(q);
    float h = hash(id);
    float r = length(fract(q) - 0.5);
    float star = step(0.986, h) * smoothstep(0.42, 0.0, r) * (0.55 + 0.45 * sin(wlTime * (1.0 + h * 3.0) + h * 900.0));
    c += vec3(0.8, 0.9, 1.0) * star * night * smoothstep(0.0, 0.25, d.y) * 1.3;
    float band = exp(-pow(dot(d, normalize(vec3(0.5, 0.35, -0.75))) * 3.2, 2.0));
    c += vec3(0.05, 0.07, 0.13) * band * night * texture2D(wlNoise, d.xz * 0.8).g;
  }
  float s = dot(d, wlSunDir);
  c += wlSunGlow * smoothstep(0.99935, 0.9996, s) * 9.0;
  float m = dot(d, wlMoonDir);
  if (m > 0.99) {
    vec3 mx = normalize(cross(wlMoonDir, vec3(0.0, 1.0, 0.0))), my = cross(mx, wlMoonDir);
    vec2 uv = vec2(dot(d, mx), dot(d, my)) / 0.034;
    float disc = smoothstep(1.0, 0.96, length(uv));
    float shade = smoothstep(1.0, 0.86, length(uv - vec2(0.62, 0.3)));
    float crater = texture2D(wlNoise, uv * 0.13 + 0.4).r;
    c = mix(c, vec3(0.95, 0.97, 0.86) * (0.72 + 0.4 * crater) * (1.0 - 0.82 * shade) * 1.25, disc * night);
    c += vec3(0.2, 0.28, 0.45) * exp(-max(length(uv) - 1.0, 0.0) * 1.6) * 0.25 * night;
  }
  if (d.y > 0.015) {
    vec2 uv = d.xz / (d.y + 0.13) * 0.055 + wlWind.xy * wlTime * 0.00035;
    float cover = wlAir.z;
    float dens = cloud(uv);
    float a = smoothstep(1.0 - cover, 1.0 - cover + 0.13, dens);
    // Lighting from the density towards the sun, in two soft steps.
    vec2 toSun = normalize(wlLightDir.xz + 1e-4) * 0.012;
    float lit = smoothstep(-0.05, 0.06, dens - cloud(uv + toSun)) * 0.55 + smoothstep(0.2, 0.0, dens - (1.0 - cover)) * 0.45;
    vec3 shadowC = mix(wlHorizon, wlZenith, 0.35) * 0.82 + wlAmbSky * 0.12;
    vec3 lightC = wlHorizon * 0.35 + wlLightCol * 0.62;
    vec3 cc = mix(shadowC, lightC, clamp(lit, 0.0, 1.0));
    cc += wlSunGlow * pow(max(s, 0.0), 14.0) * (1.0 - a * 0.6) * 0.8;
    c = mix(c, cc, a * smoothstep(0.015, 0.16, d.y) * 0.94);
  }
  gl_FragColor = vec4(wlDither(c), 1.0);
}`,aT=class{scene;timeOfDay=8.2;weather=`clear`;wind=new W(3,0,1.2);gust=0;clouds=0;storm=0;flash=0;group=new vi;near=new fp(0xffffff,1);far=new fp(0xffffff,0);hemi=new bf(0xffffff,4478276,1);sky;rain=0;restored=0;targetRestored=0;unlisten=()=>{};farAge=1e9;farDue=!1;farCentre=new W(1e9,0,0);farDir=new W;nearAnchor=new W(1e9,0,0);nearUp=new W(0,1,0);farUp=new W(0,1,0);farAnchor=new W(1e9,0,0);fogColor=new q;q=new xn;m=new K;p=new W;look=new K;frustum=new dl;eye=new W;axisX=new W;axisY=new W;darkness=0;get isNight(){return this.timeOfDay<5.6||this.timeOfDay>18.6}constructor(e){this.scene=e,this.group.name=`Environment`,this.sky=new cc(new yu(1,48,24),new nd({vertexShader:rT,fragmentShader:iT,uniforms:Y,side:1,depthWrite:!1,toneMapped:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=5;for(let[e,t]of[[this.near,ww],[this.far,Tw]]){e.castShadow=!0;let n=e.shadow.camera;n.left=n.bottom=-t,n.right=n.top=t,n.near=1,n.far=700,e.shadow.mapSize.set(2048,2048),e.shadow.bias=t===ww?-5e-5:-7e-4,e.shadow.normalBias=t===ww?.035:.5,e.shadow.radius=t===ww?2.2:1.6,this.group.add(e,e.target)}this.far.shadow.autoUpdate=!1,this.group.add(this.hemi,this.sky),e.fog=new Ei(0xffffff,.0012)}setShadowSize(e){for(let t of[this.near,this.far])t.shadow.mapSize.x!==e&&(t.shadow.mapSize.set(e,e),t.shadow.map?.dispose(),t.shadow.map=null,t.shadow.needsUpdate=!0)}get restoredFactor(){return this.restored}snapWeather(){this.rain=+(this.weather===`rain`),this.rain||(this.clouds=this.gust=this.flash=0)}setEvents(e){this.unlisten(),this.unlisten=()=>{},e&&(this.unlisten=e.on(`valley:restored`,e=>{this.targetRestored=+!!e.restored,e.instant&&(this.restored=this.targetRestored)}))}update(e,t,n,r=e){this.timeOfDay=((this.timeOfDay+e*Sw)%24+24)%24,this.rain+=Math.sign(+(this.weather===`rain`)-this.rain)*Math.min(e/6,Math.abs(+(this.weather===`rain`)-this.rain)),this.restored+=Math.sign(this.targetRestored-this.restored)*Math.min(e/6,Math.abs(this.targetRestored-this.restored));let i=this.rain,a=this.restored,o=(this.timeOfDay-6)/24*Math.PI*2,s=Y.wlSunDir.value.set(Math.cos(o),Math.sin(o)*.92,.42).normalize(),c=Y.wlMoonDir.value.set(-s.x,-s.y+.12,-s.z*.6).normalize(),l=s.y,u=Cw(l,-.06,.32),d=1-Cw(l,-.2,.02),f=Math.exp(-(((l-.02)/.17)**2)),p=(e,t,n,r,i)=>e.copy(t).lerp(n,u).lerp(r,f*i);p(Y.wlZenith.value,nT.zenNight,nT.zenDay,nT.zenDusk,.7),p(Y.wlHorizon.value,nT.horNight,nT.horDay,nT.horDusk,.72),p(Y.wlAmbSky.value,nT.ambNight,nT.ambDay,nT.ambDusk,.6),p(Y.wlAmbGround.value,nT.gndNight,nT.gndDay,nT.gndDusk,.6),a>0&&(Y.wlZenith.value.lerp(nT.zenDayRestored,a*u*.72),Y.wlHorizon.value.lerp(nT.horDayRestored,a*u*.65),Y.wlHorizon.value.lerp(nT.horDuskRestored,a*f*.55),Y.wlAmbSky.value.lerp(nT.ambSkyRestored,a*(1-d*.75)*.45),Y.wlAmbGround.value.lerp(nT.gndDayRestored,a*u*.55)),this.darkness=1-Cw(l,-.12,.3)*(1-i*.2);let m=l>-.015,h=this.storm*Math.max(i,this.weather===`rain`?0:this.clouds*.5),g=Math.max(i,this.clouds*.6),_=(m?Cw(l,-.015,.12):Cw(-l,.015,.14))*(1-g*.72)*(1-h*.4);if(Y.wlLightCol.value.copy(m?nT.sunDusk:nT.moon),m&&Y.wlLightCol.value.lerp(nT.sunDay,Cw(l,.05,.42)),Y.wlLightCol.value.multiplyScalar(_*(1+a*(m?.08*u*(1-i*.5):.08*(1-i*.5)))),Y.wlSunGlow.value.copy(nT.sunDusk).lerp(nT.sunDay,Cw(l,.05,.5)).multiplyScalar(.42*Cw(l,-.16,.05)*(1-g*.9)*(1+a*.22*(1-i*.7))),g>0){let e=(.25+.75*u)*(1-h*.6),t=this.fogColor.copy(nT.grey).multiplyScalar(e*(1-d*.75));Y.wlZenith.value.lerp(t,g*.8+h*.12),Y.wlHorizon.value.lerp(t,g*.75+h*.12),Y.wlAmbSky.value.multiplyScalar(1-h*.24)}this.flash>0&&(Y.wlZenith.value.lerp(nT.bolt,this.flash*.34),Y.wlHorizon.value.lerp(nT.bolt,this.flash*.3),Y.wlAmbSky.value.lerp(nT.bolt,this.flash*.3)),Y.wlAir.value.set(.00125*(1-a*.24)+i*.0022+f*5e-4,.011,.5-a*.1+g*.36,d*(1-g)),Y.wlWet.value=i;let v=(1+.35*Math.sin(Y.wlTime.value*.21)+i*.7)*(1+a*.22);this.wind.set(3*v,0,1.2*v),Y.wlWind.value.set(this.wind.x/3.2,this.wind.z/3.2,Math.min(2.6,v+this.gust*1.1));let y=Y.wlLightDir.value.copy(m?s:c);y.y=Math.max(y.y,.16),y.normalize(),this.near.color.copy(Y.wlLightCol.value),this.near.intensity=3.1,this.hemi.color.copy(Y.wlAmbSky.value),this.hemi.groundColor.copy(Y.wlAmbGround.value),this.hemi.intensity=3.1;let b=this.scene.fog;b.color.copy(Y.wlHorizon.value),b.density=Y.wlAir.value.x*.8;let{x,z:S}=t.getWorldDirection(this.p);this.place(this.near,ww,n.x+x*ww*.45,n.y,n.z+S*ww*.45,y,this.nearAnchor,this.nearUp),this.axisX.setFromMatrixColumn(this.look,0),this.axisY.setFromMatrixColumn(this.look,1),this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.eye.copy(t.position),this.farAge+=r;let C=n.x+x*Tw*.35,w=n.z+S*Tw*.35,T=this.farDir.dot(y),E=T<.99995,D=Math.hypot(this.farCentre.x-C,this.farCentre.z-w)>16||T<.9998;this.farDue=this.farAge>eT||D&&this.farAge>tT,this.farDue&&(this.farAge=0,this.farCentre.set(C,n.y,w),E&&(this.farDir.copy(y),this.farUp.copy(this.nearUp)),this.place(this.far,Tw,C,n.y,w,this.farDir,this.farAnchor,this.farUp),this.far.shadow.needsUpdate=!0)}inNearColumn(e,t,n,r,i,a){return this.inColumn(this.near,41.5,e,t,n,r,i,a)}inColumn(e,t,n,r,i,a,o,s){let c=e.target.position,l=this.axisX,u=this.axisY,d=n-c.x,f=r-c.y,p=i-c.z;return Math.abs(d*l.x+f*l.y+p*l.z)<t+a*Math.abs(l.x)+o*Math.abs(l.y)+s*Math.abs(l.z)&&Math.abs(d*u.x+f*u.y+p*u.z)<t+a*Math.abs(u.x)+o*Math.abs(u.y)+s*Math.abs(u.z)}castsNear(e,t,n,r){return this.inColumn(this.near,ww,e,t,n,r+1.5,r+1.5,r+1.5)&&this.shadeSeen(e,t,n,r+1.5,0)}castsFar(e,t,n,r){return this.inColumn(this.far,Tw,e,t,n,r,r,r)&&this.shadeSeen(e,t,n,r,Ew)}shadeSeen(e,t,n,r,i){let a=Y.wlLightDir.value,o=this.eye,s=Math.max(0,t+r-Y.wlWorld.value.z+4)/a.y,c=e-a.x*s,l=t-a.y*s,u=n-a.z*s,d=r+i*Math.hypot(e-o.x,t-o.y,n-o.z),f=r+i*Math.hypot(c-o.x,l-o.y,u-o.z);for(let{normal:r,constant:i}of this.frustum.planes)if(r.x*e+r.y*t+r.z*n+i<-d&&r.x*c+r.y*l+r.z*u+i<-f)return!1;return!0}place(e,t,n,r,i,a,o,s){Math.hypot(n-o.x,r-o.y,i-o.z)>t*.8&&o.set(n,r,i),s.addScaledVector(a,-s.dot(a)),s.lengthSq()<.05&&s.set(0,0,1).addScaledVector(a,-a.z),e.shadow.camera.up.copy(s.normalize()),this.look.lookAt(a,this.p.set(0,0,0),s),this.q.setFromRotationMatrix(this.look);let c=t*2/e.shadow.mapSize.x,l=this.p.set(n,r,i).sub(o).applyQuaternion(this.q.invert());l.x=Math.round(l.x/c)*c,l.y=Math.round(l.y/c)*c,l.applyQuaternion(this.q.invert()).add(o),e.target.position.copy(l),e.position.copy(l).addScaledVector(a,340),e.updateMatrixWorld(),e.target.updateMatrixWorld()}dispose(){this.unlisten(),this.sky.geometry.dispose(),this.sky.material.dispose();for(let e of[this.near,this.far])e.dispose()}};function oT(){let e=new Map;return{on(t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n)}},emit(t,n){let r=e.get(t);if(r)for(let e of[...r])try{e(n)}catch(e){console.error(`Event handler for ${t} failed`,e)}}}}var sT=class{scale=1;refresh=1e3/60;avg=0;hold=1;min=.6;before=0;useless=0;setMin(e){this.min=e,this.scale=1,this.hold=1,this.before=0,this.useless=0}calibrate(e){let t=e.filter(e=>e>3&&e<60).sort((e,t)=>e-t);t.length>=8&&(this.refresh=t[Math.floor(t.length*.25)])}get frameMs(){return this.avg}update(e){if(e>250||(this.avg=this.avg?this.avg+(e-this.avg)*.06:e,this.hold-=e/1e3,this.hold>0))return this.scale;let t=Math.max(1e3/60,this.refresh),n=this.avg>t*1.16;return n&&this.scale>this.min?(this.before||=this.avg,this.scale=Math.max(this.min,this.scale-.08),this.hold=1.2):n&&this.before?(this.avg>this.before*.93&&(this.scale=1,this.hold=30*2**Math.min(this.useless++,4)),this.before=0):n||(this.before=0,this.avg<t*1.05&&this.scale<1&&(this.scale=Math.min(1,this.scale+.04),this.hold=2.5)),this.scale}},cT=[{patch:6,blades:2e3,segs:2,from:0,to:21,width:.056,height:.56},{patch:12,blades:2100,segs:1,from:15,to:72,width:.115,height:.6},{patch:24,blades:1500,segs:1,from:66,to:155,width:.37,height:.64}],lT=118,uT=122;function dT(e,t){let n=e.resolution,r=e.size/(n-1),i=new Float32Array(n*n);for(let t of e.placements){if(!t.asset.startsWith(`tree_`))continue;let a=(t.asset.includes(`pine`)?4:6.5)*t.s,o=(t.p[0]+e.size/2)/r,s=(t.p[2]+e.size/2)/r,c=Math.ceil(a/r);for(let e=-c;e<=c;e++)for(let t=-c;t<=c;t++){let c=Math.round(o)+t,l=Math.round(s)+e;if(c<0||l<0||c>=n||l>=n)continue;let u=1-Math.hypot(c-o,l-s)*r/a;u>0&&(i[l*n+c]=Math.min(1,i[l*n+c]+u*1.6))}}for(let e=0;e<i.length;e++){let n=t[e*4];n>lT&&(t[e*4]=Math.round(n+(lT-n)*i[e]))}let a=new xn,o=new W;for(let i of e.placements){if(i.asset!==`hut`)continue;a.set(i.r[0],i.r[1],i.r[2],i.r[3]).normalize().invert();let s=2.35*i.s+r*.9,c=2.3*i.s+r*.9,l=Math.hypot(s,c),u=(i.p[0]+e.size/2)/r,d=(i.p[2]+e.size/2)/r,f=Math.ceil(l/r);for(let l=-f;l<=f;l++)for(let p=-f;p<=f;p++){let f=Math.round(u)+p,m=Math.round(d)+l;if(f<0||m<0||f>=n||m>=n)continue;let h=f*r-e.size/2,g=m*r-e.size/2;if(o.set(h-i.p[0],0,g-i.p[2]).applyQuaternion(a),Math.abs(o.x)<=s&&Math.abs(o.z)<=c){let e=(m*n+f)*4,r=t[e];r>0&&(t[e]=0,t[e+1]=Math.min(255,t[e+1]+r))}}}if(e.size>=512)for(let[i,s,c,l,u]of[[232,322,-1.35,2.95,3.35],[12,124,0,11.6,17.2],[-194,-5,Math.PI*5/12,12.4,13.6],[270,-162,0,11.6,17.2]]){a.setFromAxisAngle(new W(0,1,0),-c);let d=l+r*.9,f=u+r*.9,p=Math.hypot(d,f),m=(i+e.size/2)/r,h=(s+e.size/2)/r,g=Math.ceil(p/r);for(let c=-g;c<=g;c++)for(let l=-g;l<=g;l++){let u=Math.round(m)+l,p=Math.round(h)+c;if(u<0||p<0||u>=n||p>=n)continue;let g=u*r-e.size/2,_=p*r-e.size/2;if(o.set(g-i,0,_-s).applyQuaternion(a),Math.abs(o.x)<=d&&Math.abs(o.z)<=f){let e=(p*n+u)*4,r=t[e];r>0&&(t[e]=0,t[e+1]=Math.min(255,t[e+1]+r))}}}}var fT={low:.35,medium:.75,high:1};function pT(e,t){let n=t,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/2**32,i=e.segs*2+1,a=new Float32Array(e.blades*i*3),o=new Float32Array(e.blades*i*4),s=[];for(let t=0;t<e.blades;t++){let n=r()*e.patch,c=r()*e.patch,l=r()*Math.PI*2,u=(t+r())/e.blades;for(let r=0;r<i;r++){let s=t*i+r,d=r===i-1?1:Math.floor(r/2)/e.segs;a[s*3]=r===i-1?0:(r%2?1:-1)*(1-d*.45),a[s*3+1]=d,o.set([n,c,l,u],s*4)}for(let n=0;n<e.segs-1;n++){let e=t*i+n*2;s.push(e,e+1,e+2,e+2,e+1,e+3)}let d=t*i+(e.segs-1)*2;s.push(d,d+1,d+2)}let c=new mp;return c.setAttribute(`position`,new so(a,3)),c.setAttribute(`normal`,new so(new Float32Array(a.length),3)),c.setAttribute(`aRoot`,new so(o,4)),c.setIndex(s),c}var mT=`
attribute vec4 aRoot; attribute vec4 aPatch;
uniform vec4 uRing; uniform vec4 uBlade;
varying float vT; varying vec3 vCol; varying float vKeep; varying float vGust; varying vec4 vHaze;
vec3 wlBlade; vec3 wlBladeN;
void wlGrass() {
  vec2 r = aRoot.xy - uBlade.z * 0.5;
  float rot = aPatch.z;
  r = mat2(cos(rot), sin(rot), -sin(rot), cos(rot)) * r;
  vec2 xz = aPatch.xy + r;
  float h = wlHeightAt(xz);
  vec4 nt = wlNormalAt(xz);
  vec3 up = normalize(nt.xyz);
  float g = textureLod(wlSplat, wlMapUv(xz), 0.0).r;
  vec2 big = textureLod(wlNoise, xz * 0.012, 0.0).rg;
  // Quality draws only the first blades, so their range is stretched back to 0..1.
  float keep = aRoot.w / uRing.z;
  float d = distance(vec3(xz.x, h, xz.y), cameraPosition);
  // Cross-fade between rings by dropping blades one at a time.
  float fadeIn = uRing.x <= 0.0 ? 1.0 : smoothstep(uRing.x, uRing.x + 6.0 + uRing.x * 0.12, d);
  float fadeOut = 1.0 - smoothstep(uRing.y * 0.72, uRing.y, d);
  float want = smoothstep(0.22, 0.75, g) * smoothstep(0.78, 0.88, up.y) * step(wlWorld.z + 1.35, h) * min(fadeIn, fadeOut);
  float s = smoothstep(keep - 0.02, keep + 0.1, want);
  // On a slope the camera sits among the blades: those right in front of it would fill the picture.
  s *= smoothstep(0.7, 2.1, d);
  s *= step(max(abs(xz.x), abs(xz.y)), wlWorld.x * 0.5 - 1.0);
  if (s <= 0.0) {
    // Nothing grows here: every corner in one point, and none of the work below.
    wlBlade = vec3(xz.x, h - 1.0, xz.y); wlBladeN = up;
    vT = 0.0; vCol = vec3(0.0); vKeep = 0.0; vGust = 0.0; vHaze = vec4(0.0);
    return;
  }
  float tall = mix(0.55, 1.25, smoothstep(0.3, 0.75, big.x)) * (0.72 + 0.56 * fract(keep * 57.0));
  float H = uBlade.y * tall * s;
  float t = position.y;

  vec2 wd = normalize(wlWind.xy + 1e-4);
  float gust = textureLod(wlNoise, xz * 0.013 - wd * wlTime * 0.055, 0.0).r;
  gust = smoothstep(0.35, 0.85, gust) * wlWind.z;
  float flutter = sin(wlTime * 4.2 + aRoot.z * 7.0 + xz.x * 0.8) * 0.06;
  vec2 lean = vec2(cos(aRoot.z), sin(aRoot.z)) * (0.16 + 0.2 * fract(keep * 91.0)) + wd * (gust * 0.62 + flutter + 0.06);

  vec2 away = xz - wlFocus.xz;
  float pd = length(away);
  float press = (1.0 - smoothstep(0.15, 0.95, pd)) * (1.0 - smoothstep(0.6, 1.4, abs(wlFocus.y - h)));
  lean += away / max(pd, 0.05) * press * 1.25;
  H *= 1.0 - press * 0.45;

  // Blades turn partly to the camera, so none is seen as a bare edge.
  vec2 toCam = normalize(cameraPosition.xz - xz + 1e-4);
  vec2 side = normalize(mix(vec2(cos(aRoot.z), sin(aRoot.z)), vec2(-toCam.y, toCam.x), 0.6) + 1e-4);
  float wide = uBlade.x * (1.0 + smoothstep(8.0, uRing.y, d) * 0.6) * min(1.0, s * 2.0);
  vec2 bend = lean * t * t * H;
  wlBlade = vec3(xz.x, h - 0.04, xz.y) + vec3(side.x, 0.0, side.y) * position.x * wide * 0.5
    + vec3(bend.x, t * H * (1.0 - 0.28 * min(dot(lean, lean), 1.2) * t), bend.y);
  wlBladeN = normalize(up + vec3(lean.x, 0.0, lean.y) * 0.35 * t);
  // One colour per blade, and haze that hardly changes along it: cheaper here than for every covered pixel.
  vT = t; vCol = wlGrassCol(xz) * (1.0 - 0.45 * press); vKeep = keep; vGust = gust; vHaze = wlHaze(wlBlade);
}
`,hT=`
{
  float dist = length(vWPos - cameraPosition);
  float far = smoothstep(9.0, 62.0, dist);
  vec3 c = vCol * mix(mix(0.36, 1.18, vT), 1.0, far * 0.92);
  c = mix(c, c * vec3(1.25, 1.12, 0.75), vT * smoothstep(0.7, 1.0, vKeep) * 0.6);
  c += vec3(0.10, 0.12, 0.03) * vGust * vT * vT * (1.0 - far * 0.5);
  diffuseColor.rgb = c;
  wlN = normalize(vBladeN);
  wlTrans = 0.5 * mix(vT, 0.6, far);
  wlAo = mix(0.55 + 0.5 * vT, 1.0, far);
  wlRim = 0.0;
}
`,gT=class{field;group=new vi;rings=[];count=[0,0];frustum=new dl;m=new K;sphere=new ho;presence;presenceN;constructor(e,t){this.field=e,this.group.name=`Grass`;let n=e.resolution,r=this.presenceN=Math.ceil(e.size/8);this.presence=new Uint8Array(r*r);for(let i=0;i<n;i++)for(let a=0;a<n;a++){let o=t[(i*n+a)*4];if(o<56)continue;let s=Math.min(r-1,Math.floor(a*e.cell/8)),c=Math.min(r-1,Math.floor(i*e.cell/8));this.presence[c*r+s]=Math.max(this.presence[c*r+s],o)}cT.forEach((e,t)=>{let n=pT(e,101+t*37),r=Math.ceil((e.to*2/e.patch+2)**2),i={value:new dr(e.from,e.to,1,0)},a=o7(new od({side:2}),{key:`grass`,uniforms:{uRing:i,uBlade:{value:new dr(e.width,e.height,e.patch,0)}},vertexPars:`${S5}${C5}${mT}
varying vec3 vBladeN;`,vertexHaze:!0,fragmentPars:`varying float vT; varying vec3 vCol; varying float vKeep; varying float vGust; varying vec3 vBladeN; varying vec4 vHaze;`,vertexNormal:`wlGrass(); vBladeN = wlBladeN; vec3 objectNormal = wlBladeN;`,vertexBegin:`vec3 transformed = wlBlade;`,albedo:hT});a.userData.ring=i;let o=[0,1].map(()=>{let e=new mp;e.setIndex(n.index);for(let t of[`position`,`normal`,`aRoot`])e.setAttribute(t,n.getAttribute(t));let t=new Ec(new Float32Array(r*4),4);t.setUsage(St),e.setAttribute(`aPatch`,t);let i=new cc(e,a);return i.frustumCulled=!1,i.receiveShadow=!0,i.renderOrder=-1,this.group.add(i),i});this.rings.push({ring:e,meshes:o,cap:r,attrs:o.map(e=>e.geometry.getAttribute(`aPatch`))})})}weight(e,t,n){let r=0,i=this.presenceN,a=this.field.size/2,o=Math.max(0,Math.floor((e-n*.7+a)/8)),s=Math.min(i-1,Math.floor((e+n*.7+a)/8)),c=Math.max(0,Math.floor((t-n*.7+a)/8)),l=Math.min(i-1,Math.floor((t+n*.7+a)/8));for(let e=c;e<=l;e++)for(let t=o;t<=s;t++)r=Math.max(r,this.presence[e*i+t]);return r}update(e,t){this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let{ring:n,meshes:r,cap:i,attrs:a}of this.rings){let o=n.patch,s=n.to*(t===`low`?.7:1),c=Math.floor(e.position.x/o),l=Math.floor(e.position.z/o),u=Math.ceil(s/o),d=this.count.fill(0);for(let t=-u;t<=u;t++)for(let r=-u;r<=u;r++){let u=c+r,f=l+t,p=(u+.5)*o,m=(f+.5)*o,h=Math.hypot(p-e.position.x,m-e.position.z);if(h-o*.75>s||h+o*.75<n.from)continue;let g=this.weight(p,m,o);if(!g||(this.sphere.center.set(p,this.field.heightAt(p,m),m),this.sphere.radius=o*1.1+1.5,!this.frustum.intersectsSphere(this.sphere)))continue;let _=+(g<=uT||h-o*.71>s*.86);if(d[_]>=i)continue;let v=(Math.imul(u,73856093)^Math.imul(f,19349663))>>>3&3;a[_].setXYZW(d[_]++,p,m,v*Math.PI/2,0)}let f=(n.segs*2-1)*3;for(let e=0;e<r.length;e++){let i=r[e],o=a[e],s=d[e];o.clearUpdateRanges(),o.addUpdateRange(0,s*4),o.needsUpdate=!0,i.geometry.instanceCount=s,i.visible=s>0,i.geometry.setDrawRange(0,Math.floor(n.blades*fT[t]*(e?.52:1))*f)}r[0].material.userData.ring.value.z=fT[t]}}dispose(){for(let{meshes:e}of this.rings){for(let t of e)t.geometry.dispose();e[0].material.dispose()}}},_T={Space:`jump`,ShiftLeft:`sprint`,ShiftRight:`sprint`,KeyQ:`lockOn`,KeyC:`dodge`,KeyX:`walk`,KeyE:`interact`,KeyF:`eat`,KeyR:`sling`,KeyK:`photo`,Tab:`inventory`,KeyM:`map`,Escape:`pause`,KeyP:`pause`},vT={0:[`attack`],1:[`lockOn`],2:[`block`,`aim`]},yT={0:[`jump`],1:[`dodge`],2:[`attack`],3:[`interact`],4:[`block`],5:[`eat`],6:[`aim`,`sling`],7:[`attack`],8:[`map`],9:[`pause`],10:[`sprint`],11:[`lockOn`],12:[`inventory`]},bT=e=>e>=12&&e<=15,xT=1300,ST=1500,CT=2.4,wT=new Set([`pause`,`inventory`,`map`,`photo`]),TT=class{waiting=new Set;active=new Set;add(e){this.waiting.add(e)}begin(){[this.active,this.waiting]=[this.waiting,this.active],this.waiting.clear()}end(){this.active.clear()}has(e){return this.active.has(e)}clear(){this.waiting.clear(),this.active.clear()}};function ET(e,t,n){let r=Math.hypot(e,t),i=r<.15?0:Math.min(1,(r-.15)/.8);return n.set(r?e/r*i:0,r?t/r*i:0)}var eE=class{el;settings;move=new U;look=new U;zoom=0;enabled=!0;cursor=!1;counts=new Map;keys=new Set;padDown=new Set;padSent=new Set;padMove=new U;edges={fixed:{down:new TT,up:new TT},frame:{down:new TT,up:new TT}};phase=`frame`;rawLook=new U;rawZoom=0;touchOn=!1;touchDown=new Set;touchCurve=new U;touch;lockFailed=!1;lockPending=!1;lockByClick=!1;releasing=!1;escapedAt=-1/0;retry;firstRefusal=0;lastPause=0;buttons=new Set;abort=new AbortController;constructor(e,t){this.el=e,this.settings=t;let n=this;this.touch={get active(){return n.touchOn},set active(e){n.setTouch(e)},move:new U,look(e,t){n.cursor||(n.rawLook.x+=e*CT,n.rawLook.y+=t*CT)},zoom(e){n.cursor||(n.rawZoom+=e)},press(e){n.touchDown.has(e)||(n.touchDown.add(e),n.down(e))},release(e){n.touchDown.delete(e)&&n.up(e)}};let r={signal:this.abort.signal};addEventListener(`keydown`,e=>{if(e.target?.matches?.(`input[type=text],textarea`)||(e.code===`Tab`&&this.enabled&&e.preventDefault(),e.code===`Space`&&this.enabled&&e.preventDefault(),e.repeat||this.keys.has(e.code)))return;this.keys.add(e.code);let t=_T[e.code];t&&this.down(t)},r),addEventListener(`keyup`,e=>{if(!this.keys.delete(e.code))return;let t=_T[e.code];t&&this.up(t)},r),addEventListener(`blur`,()=>this.releaseAll(),r),e.addEventListener(`contextmenu`,e=>e.preventDefault(),r),e.addEventListener(`mousedown`,e=>{if(!(this.cursor||this.touchOn)&&!(!this.locked&&(this.requestLock(!0),!this.lockFailed))){this.buttons.add(e.button);for(let t of vT[e.button]??[])this.down(t);e.button===1&&e.preventDefault()}},r),addEventListener(`mouseup`,e=>{if(this.buttons.delete(e.button))for(let t of vT[e.button]??[])this.up(t)},r),addEventListener(`mousemove`,e=>{!this.touchOn&&this.mouseCaptured&&(Math.abs(e.movementX)>400||Math.abs(e.movementY)>400||(this.rawLook.x+=e.movementX,this.rawLook.y+=e.movementY))},r),e.addEventListener(`wheel`,e=>{this.rawZoom+=Math.sign(e.deltaY)*Math.min(1,Math.abs(e.deltaY)/60)},{...r,passive:!0}),document.addEventListener(`pointerlockchange`,()=>{this.locked?(this.lockFailed=this.lockPending=!1,this.firstRefusal=0,clearTimeout(this.retry),this.cursor&&this.releaseLock()):this.releasing?(this.releasing=!1,this.cursor||this.requestLock(!1)):(this.releaseAll(),this.cursor||(this.escapedAt=performance.now(),performance.now()-this.lastPause>250&&(this.down(`pause`),this.up(`pause`))))},r),document.addEventListener(`pointerlockerror`,()=>this.lockRefused(),r)}get locked(){return document.pointerLockElement===this.el}get mouseCaptured(){return!this.cursor&&(this.locked||this.lockFailed||this.touchOn)}get cursorFree(){return this.cursor}set cursorFree(e){e!==this.cursor&&(this.cursor=e,clearTimeout(this.retry),this.rawLook.set(0,0),e?this.locked&&this.releaseLock():this.locked||this.requestLock(!1))}releaseLock(){this.releasing=!0,document.exitPointerLock()}setTouch(e){if(e!==this.touchOn){if(this.touchOn=e,clearTimeout(this.retry),this.touch.move.set(0,0),e)this.releaseAll(),this.locked&&this.releaseLock();else{for(let e of this.touchDown)this.up(e);this.touchDown.clear()}}}requestLock(e){if(clearTimeout(this.retry),!this.touchOn){this.lockPending=!0,this.lockByClick=e;try{this.el.requestPointerLock()?.catch?.(()=>this.lockRefused())}catch{this.lockRefused()}}}lockRefused(){if(!this.lockPending)return;this.lockPending=!1;let e=performance.now(),t=this.escapedAt+xT-e;t>0&&(clearTimeout(this.retry),this.retry=setTimeout(()=>{!this.cursor&&!this.locked&&navigator.userActivation?.isActive&&this.requestLock(!1)},t)),this.lockByClick&&(this.firstRefusal?e-this.firstRefusal>ST&&(this.lockFailed=!0):this.firstRefusal=e)}get gameplayEnabled(){return this.enabled}set gameplayEnabled(e){if(e!==this.enabled){if(this.enabled=e,e)for(let e of[this.edges.fixed,this.edges.frame])e.down.clear(),e.up.clear();else this.move.set(0,0),this.look.set(0,0)}}down(e){e===`pause`&&(this.lastPause=performance.now());let t=this.counts.get(e)??0;this.counts.set(e,t+1),t===0&&(this.edges.fixed.down.add(e),this.edges.frame.down.add(e))}up(e){let t=this.counts.get(e)??0;t!==0&&(this.counts.set(e,t-1),t===1&&(this.edges.fixed.up.add(e),this.edges.frame.up.add(e)))}releaseAll(){for(let[e,t]of this.counts)t>0&&(this.counts.set(e,1),this.up(e));this.keys.clear(),this.buttons.clear(),this.touchDown.clear(),this.padSent.clear()}active(e){return this.enabled||wT.has(e)}held(e){return this.active(e)&&(this.counts.get(e)??0)>0}pressed(e){return this.active(e)&&this.edges[this.phase].down.has(e)}released(e){return this.active(e)&&this.edges[this.phase].up.has(e)}poll(e){let t=.0023*this.settings.sensitivity;this.look.set(this.rawLook.x*t,-this.rawLook.y*t*(this.settings.invertY?-1:1)),this.rawLook.set(0,0),this.zoom=this.enabled?this.rawZoom:0,this.rawZoom=0,this.pollPad(e);let n=this.keys,r=(n.has(`KeyD`)||n.has(`ArrowRight`)?1:0)-(n.has(`KeyA`)||n.has(`ArrowLeft`)?1:0),i=(n.has(`KeyW`)||n.has(`ArrowUp`)?1:0)-(n.has(`KeyS`)||n.has(`ArrowDown`)?1:0),a=this.touch.move;this.move.set(r,i).add(this.padMove).add(ET(a.x,a.y,this.touchCurve)),this.move.lengthSq()>1&&this.move.normalize(),this.enabled||(this.move.set(0,0),this.look.set(0,0))}padLook=new U;pollPad(e){this.padMove.set(0,0);let t=navigator.getGamepads?.().find(e=>e?.connected&&e.mapping===`standard`);if(!t)return;ET(t.axes[0]??0,-(t.axes[1]??0),this.padMove);let n=ET(t.axes[2]??0,t.axes[3]??0,this.padLook),r=2.8*this.settings.sensitivity*e;this.look.x+=n.x*Math.abs(n.x)*r,this.look.y+=n.y*Math.abs(n.y)*r*(this.settings.padUpLooksUp?1:-1),t.buttons.forEach((e,t)=>{let n=this.padDown.has(t);if(e.pressed!==n){if(e.pressed){if(this.padDown.add(t),!this.enabled&&bT(t))return;this.padSent.add(t);for(let e of yT[t]??[])this.down(e)}else if(this.padDown.delete(t),this.padSent.delete(t))for(let e of yT[t]??[])this.up(e)}})}begin(e){this.phase=e,this.edges[e].down.begin(),this.edges[e].up.begin()}end(e){this.edges[e].down.end(),this.edges[e].up.end(),this.phase=`frame`}dropFixedEdges(){this.edges.fixed.down.clear(),this.edges.fixed.up.clear()}dispose(){this.abort.abort(),clearTimeout(this.retry),this.locked&&document.exitPointerLock()}},tE=1/60,nE=class{maxFrame;acc=0;constructor(e=.1){this.maxFrame=e}clamp(e){return Math.min(Math.max(e,0),this.maxFrame)}advance(e){this.acc+=e;let t=Math.floor(this.acc/tE+1e-6);return this.acc=Math.max(0,this.acc-t*tE),t}get alpha(){return Math.min(1,this.acc/tE)}},rE=`varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,iE={format:w,type:S},aE=class{r;hdr;mips=[];quad;scene=new ea;cam=new up(-1,1,1,-1,0,1);down;up;grade;w=1;h=1;scale=1;constructor(e,t){this.r=e,this.hdr=new pr(1,1,{...iE,samples:t,resolveDepthBuffer:!1});let n=(e,t,n={})=>new nd({vertexShader:rE,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...n});this.down=n(`
      varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform vec2 uvScale; uniform float first;
      vec3 s(vec2 o) { return min(texture2D(t, clamp(vUv * uvScale + o * px, vec2(0.0), uvScale - px)).rgb, vec3(12.0)); }
      void main() {
        vec3 c = s(vec2(0.0)) * 4.0 + s(vec2(-1.0)) + s(vec2(1.0)) + s(vec2(1.0, -1.0)) + s(vec2(-1.0, 1.0));
        c /= 8.0;
        if (first > 0.5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.25, 2.9, l); }
        gl_FragColor = vec4(c, 1.0);
      }`,{t:{value:null},px:{value:new U},uvScale:{value:new U(1,1)},first:{value:0}}),this.up=n(`
      varying vec2 vUv; uniform sampler2D t; uniform vec2 px;
      void main() {
        vec3 c = texture2D(t, vUv).rgb * 4.0;
        c += (texture2D(t, vUv + vec2(px.x, 0.0)).rgb + texture2D(t, vUv - vec2(px.x, 0.0)).rgb + texture2D(t, vUv + vec2(0.0, px.y)).rgb + texture2D(t, vUv - vec2(0.0, px.y)).rgb) * 2.0;
        c += texture2D(t, vUv + px).rgb + texture2D(t, vUv - px).rgb + texture2D(t, vUv + px * vec2(1.0, -1.0)).rgb + texture2D(t, vUv + px * vec2(-1.0, 1.0)).rgb;
        gl_FragColor = vec4(c / 16.0, 1.0);
      }`,{t:{value:null},px:{value:new U}},{blending:2,transparent:!0}),this.grade=n(`
      varying vec2 vUv; uniform sampler2D t; uniform sampler2D b; uniform vec2 uvScale; uniform vec2 px; uniform float bloom; uniform float sharpen; uniform float wlN;
      vec3 curve(vec3 x) {
        x *= 0.8;
        return (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
      }
      void main() {
        vec2 uv = min(vUv * uvScale, uvScale - px * 0.5);
        vec3 c = texture2D(t, uv).rgb;
        if (sharpen > 0.0) {
          vec3 n = texture2D(t, uv + vec2(px.x, 0.0)).rgb + texture2D(t, uv - vec2(px.x, 0.0)).rgb + texture2D(t, uv + vec2(0.0, px.y)).rgb + texture2D(t, uv - vec2(0.0, px.y)).rgb;
          c = max(c + clamp((c - n * 0.25) * sharpen, -0.12, 0.12), 0.0);
        }
        c += texture2D(b, vUv).rgb * bloom;
        c = curve(c);
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        // Night vision: colour fades towards blue in the dark parts.
        c = mix(vec3(l), c, 1.08 - 0.22 * wlN * (1.0 - smoothstep(0.1, 0.5, l)));
        c = mix(c, vec3(0.5, 0.85, 1.75) * l, 0.38 * wlN * (1.0 - smoothstep(0.1, 0.5, l)));
        c = mix(c * vec3(0.95, 1.0, 1.06), c * vec3(1.03, 1.0, 0.955), smoothstep(0.05, 0.6, l));
        vec2 q = vUv - 0.5;
        c *= 1.0 - dot(q, q) * 0.26;
        c = clamp(c, 0.0, 1.0);
        c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
        float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
        gl_FragColor = vec4(c + dither / 255.0, 1.0);
      }`,{t:{value:null},b:{value:null},uvScale:{value:new U(1,1)},px:{value:new U},bloom:{value:.16},sharpen:{value:0},wlN:{value:0}});let r=new To;r.setAttribute(`position`,new so(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new cc(r,this.down),this.quad.frustumCulled=!1,this.scene.add(this.quad)}setSize(e,t){if(e=Math.max(2,Math.floor(e)),t=Math.max(2,Math.floor(t)),e!==this.w||t!==this.h){this.w=e,this.h=t,this.hdr.setSize(e,t);for(let e of this.mips)e.dispose();this.mips=[];for(let n=0,r=e>>1,i=t>>1;n<5&&r>8&&i>8;n++,r>>=1,i>>=1)this.mips.push(new pr(r,i,{...iE,depthBuffer:!1}))}}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}render(e,t,n=0){let r=this.r,i=Math.max(1,Math.round(this.w*this.scale)),a=Math.max(1,Math.round(this.h*this.scale));this.hdr.viewport.set(0,0,i,a),this.hdr.scissor.set(0,0,i,a),this.hdr.scissorTest=i!==this.w,r.autoClear=!0,r.setRenderTarget(this.hdr),r.render(e,t);let o=r.info.autoReset,s=r.shadowMap.enabled;r.info.autoReset=!1,r.shadowMap.enabled=!1,r.autoClear=!1;let c=i/this.w,l=a/this.h,u=this.hdr;this.mips.forEach((e,t)=>{let n=this.down.uniforms;n.t.value=u.texture,n.px.value.set(1/u.width,1/u.height),n.uvScale.value.set(t?1:c,t?1:l),n.first.value=+!t,this.pass(this.down,e),u=e});for(let e=this.mips.length-1;e>0;e--)this.up.uniforms.t.value=this.mips[e].texture,this.up.uniforms.px.value.set(1/this.mips[e].width,1/this.mips[e].height),this.pass(this.up,this.mips[e-1]);let d=this.grade.uniforms;d.t.value=this.hdr.texture,d.b.value=this.mips[0]?.texture??null,d.uvScale.value.set(c,l),d.px.value.set(1/this.w,1/this.h),d.wlN.value=n,d.sharpen.value=.12+(1-this.scale)*.8,this.pass(this.grade,null),r.info.autoReset=o,r.shadowMap.enabled=s,r.autoClear=!0}dispose(){this.hdr.dispose();for(let e of this.mips)e.dispose();this.quad.geometry.dispose();for(let e of[this.down,this.up,this.grade])e.dispose()}},oE=62,sE=20,cE=12;function lE(e,t){for(let n=1;n<e.length;n++){let r=e[n],i=t[r],a=n;for(;a>0&&t[e[a-1]]>i;)e[a]=e[a-1],a--;e[a]=r}}var uE=new ha;function dE(e){let t=e.geometry;return t.boundingBox||t.computeBoundingBox(),t.boundingBox?(uE.copy(t.boundingBox).applyMatrix4(e.matrix),Math.hypot(uE.max.x-uE.min.x,uE.max.z-uE.min.z)):0}function fE(e){let t=0,n=0;for(let r of e)r.material.name===`M_LeafCore`?t=Math.max(t,dE(r)):r.material.alphaTest>0&&r.material.name.startsWith(`M_Leaf`)&&(n=Math.max(n,dE(r)));return t>0&&n>0&&t/n>=.6}function pE(e,t){return!t||!fE(e)?e:e.filter(e=>!(e.material.alphaTest>0&&e.material.name.startsWith(`M_Leaf`)))}function mE(e){let t=e[e.length-1];return!t||!fE(t)?[...e]:[...e,[...pE(t,!0)]]}var hE=class{group=new vi;groups=[];frustum=new dl;m=new K;lastCam=new K;lastFocus=new W(1e9,0,0);lastLight=new W;lastQ=``;lastEye=new W(1e9,0,0);fading=!1;first=!0;sphere=new ho;constructor(e,t,n,r){this.group.name=`Scatter`;let i=new Map;for(let t of e.placements){let e=i.get(t.asset);e?e.push(t):i.set(t.asset,[t])}for(let[e,a]of i){let i=t.record(e);if(!i)continue;let o=a.map(e=>new K().compose(new W(...e.p),new xn(...e.r).normalize(),new W(e.s,e.s,e.s)));if(i.collider)for(let e of o)n.addInstance(i.collider,e);if(e!==`skygate`||r){if(i.clips.size||i.hasGlow)for(let n of o){let{root:r}=t.spawn(e);r.applyMatrix4(n),this.group.add(r)}else this.groups.push(this.build(e,i,a,o,t))}}}build(e,t,n,r,i){let a=new Float32Array(n.length*7),o=new W;r.forEach((e,r)=>{o.copy(t.sphere.center).applyMatrix4(e),a.set([o.x,o.y,o.z,t.sphere.radius*n[r].s,...n[r].p],r*7)});let s=e=>e.geometry.clone().applyMatrix4(e.matrix),c=(e,t,r)=>{let i=new sl(e,t,n.length);return i.instanceMatrix.setUsage(St),i.count=0,i.name=r,i.frustumCulled=!1,this.group.add(i),i},l=mE(t.lods),u=l.map(()=>{let e=new Ec(new Float32Array(n.length),1);return e.setUsage(St),e}),d=(t,n,r)=>t.map(t=>{let a=c(s(t),r?i.fading(t.material):t.material,`${e}_LOD${n}${r?`_soft`:``}`);return r&&a.geometry.setAttribute(`aFade`,u[n]),a.receiveShadow=!0,a.renderOrder=t.material.alphaTest>0?-2:-2.5,a}),f=l.map((e,t)=>d(e,t,!1)),p=l.map((e,t)=>d(e,t,!0)),m=(n,r,a,o=!1)=>t.sphere.radius<a?[]:pE(t.lods[n],o).map(t=>{let n=c(s(t),t.material,`${e}_shadow`);return n.castShadow=!0,t.material.name.startsWith(`M_Leaf`)&&(n.customDepthMaterial=i.depthFor(t.material)),n.userData.n=0,n.onBeforeShadow=(e,t,i,a)=>{n.count=y5(a)===r?n.userData.n:0},n.onAfterShadow=()=>{n.count=0},n}),h=t.lods.length-1;return{n:n.length,matrices:r,data:a,order:Uint16Array.from(n,(e,t)=>t),dist:new Float32Array(n.length),meshes:f,soft:p,fades:new d5(n.length),blends:u,size:t.sphere.radius,ends:[],triangles:t.lods[0].reduce((e,t)=>e+(t.geometry.index?.count??t.geometry.getAttribute(`position`).count)/3,0),shadowNear:m(Math.min(1,h),!0,.45),shadowMid:m(h,!0,2.4,!0),shadowFar:m(h,!1,2.4,!0)}}update(e,t,n,r,i){if(i.farDue&&this.fillFar(i),this.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),!this.fading&&this.m.equals(this.lastCam)&&this.lastFocus.equals(t)&&this.lastQ===n&&this.lastLight.dot(Y.wlLightDir.value)>.9999)return;this.lastLight.copy(Y.wlLightDir.value),this.lastCam.copy(this.m),this.lastFocus.copy(t);let a=this.lastQ!==n;this.lastQ=n,this.frustum.setFromProjectionMatrix(this.m);let o=e.position,s=a||o.distanceTo(this.lastEye)>cE;this.lastEye.copy(o),this.fading=!1;for(let e of this.groups){a&&(e.ends=c5(e.size,e.meshes.length,n,e.triangles));let c=e.meshes.length,{ends:l,fades:u,blends:d}=e,f=0,p=0;for(let t of[e.meshes,e.soft])for(let e of t)for(let t of e)t.count=0;let m=e.data,{dist:h,order:g}=e;for(let t=0;t<e.n;t++)h[t]=Math.hypot(m[t*7+4]-o.x,m[t*7+5]-o.y,m[t*7+6]-o.z);lE(g,h),u.active=!1;for(let n=0;n<e.n;n++){let a=g[n],d=a*7,_=m[d],v=m[d+1],y=m[d+2],b=m[d+3],x=e.matrices[a],S=Math.abs(_-t.x),C=Math.abs(y-t.z);if(e.shadowNear.length&&S<oE+b&&C<oE+b&&i.castsNear(_,v,y,b)){if(e.shadowMid.length&&Math.hypot(S,C)>sE+b){for(let t of e.shadowMid)t.setMatrixAt(p,x);p++}else{for(let t of e.shadowNear)t.setMatrixAt(f,x);f++}}this.sphere.center.set(_,v,y),this.sphere.radius=b;let w=this.frustum.intersectsSphere(this.sphere);if(u.update(a,h[a],l,r,w&&!s),!w)continue;let T=u.level[a],E=u.blend[a];if(E===1&&!this.veils(_,v,y,b,o)){if(T<c)for(let t of e.meshes[T])t.setMatrixAt(t.count++,x)}else T<c&&this.soften(e,T,x,Math.max(E,.001)),E<1&&u.from[a]<c&&this.soften(e,u.from[a],x,-Math.max(E,.001))}this.fading||=u.active,e.meshes.forEach((t,n)=>{for(let e of t)this.upload(e,e.count);for(let t of e.soft[n])this.upload(t,t.count);this.send(d[n],e.soft[n][0]?.count??0)});for(let t of e.shadowNear)t.userData.n=f,this.upload(t,f);for(let t of e.shadowMid)t.userData.n=p,this.upload(t,p)}this.fading||=this.first,this.first=!1}veils(e,t,n,r,i){let a=Y.wlSubject.value,o=a.x-i.x,s=a.y-i.y,c=a.z-i.z,l=e-i.x,u=t-i.y,d=n-i.z,f=a.w>0?Math.min(1,Math.max(0,(l*o+u*s+d*c)/Math.max(.01,o*o+s*s+c*c))):0;return Math.hypot(l-o*f,u-s*f,d-c*f)<r+3.6}soften(e,t,n,r){let i=e.soft[t],a=i[0]?.count??0;e.blends[t].array[a]=r;for(let e of i)e.setMatrixAt(e.count++,n)}fillFar(e){for(let t of this.groups){if(!t.shadowFar.length)continue;let n=t.data,r=0;for(let i=0;i<t.n;i++){let a=i*7;if(e.castsFar(n[a],n[a+1],n[a+2],n[a+3])){for(let e of t.shadowFar)e.setMatrixAt(r,t.matrices[i]);r++}}for(let e of t.shadowFar)e.userData.n=r,this.upload(e,r)}}upload(e,t){e.visible=t>0||this.first,t&&this.send(e.instanceMatrix,t)}send(e,t){t&&(e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0)}dispose(){for(let e of this.groups)for(let t of[...e.meshes.flat(),...e.soft.flat(),...e.shadowNear,...e.shadowMid,...e.shadowFar])t.geometry.dispose(),t.dispose()}},gE=32,_E=[{step:.5,to:22},{step:1,to:84},{step:2,to:190},{step:4,to:400},{step:8,to:1/0},{step:16,to:1/0}],vE={low:{to0:0,to1:0,minLod:2,fade:[0,0,0,0]},medium:{to0:16,to1:48,minLod:0,fade:[7,14,20,42]},high:{to0:22,to1:84,minLod:0,fade:[9,19,44,78]}};function yE(e,t,n,r=!1,i=!1){let a=vE[n],o=r||!t?2:a.minLod;for(;o<4&&!(e<(o===0?a.to0:o===1?a.to1:r&&o===2?100:_E[o].to));)o++;return i&&o===4?5:o}function bE(e){let t=gE/e,n=t+3,r=new Float32Array(n*n*3),i=new Float32Array(n*n),a=Math.max(e*3,.6);for(let o=0;o<n;o++)for(let s=0;s<n;s++){let c=Math.min(t,Math.max(0,s-1)),l=Math.min(t,Math.max(0,o-1)),u=o*n+s;r[u*3]=c*e,r[u*3+2]=l*e,i[u]=s===0||o===0||s===n-1||o===n-1?a:0}let o=[];for(let e=0;e<n-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t,i=r+1,a=r+n,s=a+1;o.push(r,a,i,i,a,s)}let s=new To;return s.setAttribute(`position`,new so(r,3)),s.setAttribute(`normal`,new so(new Float32Array(n*n*3),3)),s.setAttribute(`aSkirt`,new so(i,1)),s.setIndex(o),s}var xE=`attribute float aSkirt; attribute vec2 aOffset; uniform vec3 uTerrainEye; uniform vec4 uTerrainRange;
float wlCatmull(float p0, float p1, float p2, float p3, float t) {
  float t2 = t * t, t3 = t2 * t;
  return 0.5 * ((2.0 * p1) + (-p0 + p2) * t + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t2 + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * t3);
}
float wlHeightCubic(vec2 xz) {
  float halfSize = wlWorld.x * 0.5;
  vec2 c = clamp(xz, vec2(-halfSize), vec2(halfSize));
  vec2 g = (c / wlWorld.x + 0.5) * (wlWorld.y - 1.0);
  ivec2 i = ivec2(floor(g));
  vec2 f = g - vec2(i);
  int hi = int(wlWorld.y) - 1;
  float r0 = wlCatmull(wlTexel(ivec2(clamp(i.x - 1, 0, hi), clamp(i.y - 1, 0, hi))), wlTexel(ivec2(clamp(i.x, 0, hi), clamp(i.y - 1, 0, hi))), wlTexel(ivec2(clamp(i.x + 1, 0, hi), clamp(i.y - 1, 0, hi))), wlTexel(ivec2(clamp(i.x + 2, 0, hi), clamp(i.y - 1, 0, hi))), f.x);
  float r1 = wlCatmull(wlTexel(ivec2(clamp(i.x - 1, 0, hi), clamp(i.y,     0, hi))), wlTexel(ivec2(clamp(i.x, 0, hi), clamp(i.y,     0, hi))), wlTexel(ivec2(clamp(i.x + 1, 0, hi), clamp(i.y,     0, hi))), wlTexel(ivec2(clamp(i.x + 2, 0, hi), clamp(i.y,     0, hi))), f.x);
  float r2 = wlCatmull(wlTexel(ivec2(clamp(i.x - 1, 0, hi), clamp(i.y + 1, 0, hi))), wlTexel(ivec2(clamp(i.x, 0, hi), clamp(i.y + 1, 0, hi))), wlTexel(ivec2(clamp(i.x + 1, 0, hi), clamp(i.y + 1, 0, hi))), wlTexel(ivec2(clamp(i.x + 2, 0, hi), clamp(i.y + 1, 0, hi))), f.x);
  float r3 = wlCatmull(wlTexel(ivec2(clamp(i.x - 1, 0, hi), clamp(i.y + 2, 0, hi))), wlTexel(ivec2(clamp(i.x, 0, hi), clamp(i.y + 2, 0, hi))), wlTexel(ivec2(clamp(i.x + 1, 0, hi), clamp(i.y + 2, 0, hi))), wlTexel(ivec2(clamp(i.x + 2, 0, hi), clamp(i.y + 2, 0, hi))), f.x);
  float h = wlCatmull(r0, r1, r2, r3, f.y);
  float o = length(max(abs(xz) - halfSize, 0.0));
  return mix(h, -14.0, smoothstep(0.0, 90.0, o));
}`,SE=`vec3 transformed = vec3(position.x + aOffset.x, 0.0, position.z + aOffset.y);
float baseY = wlHeightAt(transformed.xz);
transformed.y = baseY;
if (uTerrainRange.w > 0.0) {
  // Smooth cubic ridge interpolation and bounded rock micro-relief on unwalkable cliffs (> 53°) only.
  // Every walkable slope (including snow and trails) stays at exact Heightfield height so feet and camera never drift.
  float vd = length(transformed - uTerrainEye);
  float near1 = 1.0 - smoothstep(uTerrainRange.z, uTerrainRange.w, vd);
  if (near1 > 0.001) {
    vec2 vuv = wlMapUv(transformed.xz);
    vec3 vn = normalize(textureLod(wlNormal, vuv, 0.0).xyz);
    float vCliff = smoothstep(${.6.toFixed(2)}, ${.42.toFixed(2)}, vn.y);
    if (vCliff > 0.001) {
      float near0 = uTerrainRange.y > 0.0 ? 1.0 - smoothstep(uTerrainRange.x, uTerrainRange.y, vd) : 0.0;
      transformed.y += clamp(wlHeightCubic(transformed.xz) - baseY, -0.18, 0.18) * vCliff * near1;
      float vFold = (textureLod(wlNoise, transformed.xz * 0.0065, 0.0).r - 0.5) * 16.0;
      float vBh = transformed.y + vFold;
      float vStrata = sin(vBh * 1.15 + textureLod(wlNoise, vec2(0.37, vBh * 0.0113), 0.0).r * 6.0);
      float vCrag = textureLod(wlNoise, vec2((transformed.x + transformed.z) * 0.075, transformed.y * 0.06), 0.0).r - 0.52;
      float vFine = textureLod(wlNoise, vec2((transformed.x - transformed.z) * 0.28, transformed.y * 0.24), 0.0).b - 0.55;
      float disp = (vStrata * 0.045 + vCrag * 0.08) * near1 + vFine * 0.045 * near0;
      vec3 horiz = normalize(vec3(vn.x, 0.0, vn.z) + vec3(1e-4, 0.0, 0.0));
      transformed += mix(vn, horiz, 0.65) * clamp(disp - 0.01 * near1, -0.09, 0.045) * vCliff;
    }
  }
}
transformed.y -= aSkirt;`,CE=`
{
  vec2 xz = vWPos.xz;
  // On a cliff one 2 m cell spans many metres of height, which shows as upright stripes. Averaging around the point
  // and bending the lookup with height dissolves them.
  vec4 nt = texture2D(wlNormal, wlMapUv(xz));
  float cliff = smoothstep(0.86, 0.6, nt.y);
  if (cliff > 0.01) {
    vec2 o = (texture2D(wlNoise, vec2(vWPos.y * 0.031, (xz.x + xz.y) * 0.017)).rg - 0.5) * 3.4;
    vec4 avg = texture2D(wlNormal, wlMapUv(xz + o + vec2(2.6, 0.9))) + texture2D(wlNormal, wlMapUv(xz + o + vec2(-0.9, 2.6)))
      + texture2D(wlNormal, wlMapUv(xz + o - vec2(2.6, 0.9))) + texture2D(wlNormal, wlMapUv(xz + o - vec2(-0.9, 2.6)));
    nt = mix(nt, avg * 0.25, cliff * 0.85);
  }
  vec3 n = normalize(nt.xyz);
  vec4 sp = texture2D(wlSplat, wlMapUv(xz));
  float dist = length(vWPos - cameraPosition);
  float detail = 1.0 - smoothstep(60.0, 260.0, dist);
  float near = 1.0 - smoothstep(8.0, 48.0, dist);
  vec4 n1 = texture2D(wlNoise, xz * 0.043);
  vec4 n2 = texture2D(wlNoise, xz * 0.19 + 0.3);
  vec4 n3 = texture2D(wlNoise, xz * 0.0065);

  float edge = (n1.g - 0.5) * 0.55 + (n2.g - 0.5) * 0.35 * detail;
  float steep = smoothstep(0.80, 0.66, n.y + edge * 0.16);
  float wDirt = smoothstep(0.38, 0.56, sp.g + edge * 0.6);
  float wRock = max(smoothstep(0.42, 0.6, sp.b + edge * 0.5), steep);
  float wSnow = smoothstep(0.4, 0.55, sp.a + edge * 0.5) * smoothstep(0.36, 0.56, n.y + edge * 0.25);
  float shore = vWPos.y - wlWorld.z + edge * 1.2;
  float wSand = (1.0 - smoothstep(0.9, 1.7, shore)) * (1.0 - steep);
  float extraAo = 1.0;

  // Rock takes most of the texture reads, and most of the land has none. Mip levels are undefined where neighbouring
  // pixels disagree about a branch, which happens only where the weight, and with it any error, is close to zero.
  vec3 rock = vec3(0.0), bump = vec3(0.0);
  float rockSnowBreak = 1.0;
  if (wRock > 0.0) {
  // Cliffs, projected from the sides and from above, at unrelated scales and angles.
  vec3 w = wlTriWeights(n);
  vec4 r0 = wlRockWide(vWPos, w), r1 = wlRockMid(vWPos, w), r2 = wlTri(vWPos, w, mat2(1.0), 0.067), rf = wlTri(vWPos, w, WL_R1, 0.227);
  // Beds of different thickness and tone, set by height in the world and gently folded.
  float fold = (n3.r - 0.5) * 16.0 + (r1.r - 0.5) * 5.0 + (r2.g - 0.5) * 1.1;
  float bh = vWPos.y + fold;
  vec4 bedA = texture2D(wlNoise, vec2(0.37, bh * 0.0113)), bedB = texture2D(wlNoise, vec2(0.81, bh * 0.047));
  float bed = bedA.g * 0.6 + bedB.r * 0.4;
  float ledge = abs(fract(bh * 0.19 + bedA.r * 3.0) - 0.5) * 2.0;
  float seam = smoothstep(0.86, 1.0, ledge) * smoothstep(0.35, 0.6, r1.g);
  float warm = wlRockWarm(vWPos, r0.g);
  vec3 rockA = wlRockDark(warm);
  vec3 rockB = wlRockLight(warm);
  rock = mix(rockA, rockB, smoothstep(0.22, 0.78, bed * 0.55 + r0.r * 0.3 + r1.g * 0.25 - 0.05));
  // Rust and lichen in large, irregular fields.
  rock = wlRockRust(rock, r0, r1);
  rock = mix(rock, vec3(0.31, 0.34, 0.2), smoothstep(0.6, 0.8, r1.g * 0.6 + r2.r * 0.4) * 0.35 * smoothstep(0.1, 0.5, n.y));
  // Dark water streaks run down from the ledges.
  float streak = texture2D(wlNoise, vec2((abs(n.x) > abs(n.z) ? xz.y : xz.x) * 0.083, vWPos.y * 0.0053)).g;
  rock *= 1.0 - 0.26 * smoothstep(0.58, 0.8, streak) * steepness(n.y);
  rock *= 1.0 - seam * 0.34;
  rock *= mix(1.0, 0.7, smoothstep(0.66, 0.95, rf.b) * detail);
  rock *= 0.8 + 0.22 * r2.g + 0.2 * mix(0.5, rf.g, detail);
  // Chisel the rock a little.
  bump = (vec3(rf.r, rf.g, rf.a) - 0.5) * 0.3 * wRock * detail + (vec3(r1.g, 0.5, r1.r) - 0.5) * 0.75 * wRock * steep
    + (vec3(r2.r, r2.g, r2.a) - 0.5) * 0.4 * wRock;
  // A ledge catches light on top and shades the bed below it.
  bump.y += (ledge - 0.5) * 0.28 * wRock * steep;

  // Close-range climbing detail: fractured handhold blocks, fine strata lips and mineral grain.
  float rockCrevice = 0.0;
  float fineLedge = 0.5;
  float rockFace = 0.5;
  if (near > 0.001) {
    vec4 rc = wlTri(vWPos, w, WL_R2, 0.56);
    vec4 rm = wlTri(vWPos, w, WL_R1, 1.48);
    rockFace = rc.r * 0.65 + rm.g * 0.35;
    fineLedge = abs(fract(bh * 0.62 + r2.r * 1.4 + (rc.r - 0.5) * 0.45) - 0.5) * 2.0;
    float fineSeam = smoothstep(0.82, 1.0, fineLedge) * smoothstep(0.28, 0.62, rc.g);
    float crack = max(smoothstep(0.72, 0.95, rc.b) * 0.78, smoothstep(0.75, 0.96, rm.b) * 0.58);
    rockCrevice = max(crack, fineSeam * 0.8);
    // Faceted block tone + dark fissures + fine stone grain read crisply even on shadowed walls.
    rock *= mix(1.0, (1.0 - rockCrevice * 0.42) * (0.82 + 0.36 * rockFace) * (0.88 + 0.24 * rm.a), near);
    // Weathered catch-light along upper shelf lips.
    rock += vec3(0.065, 0.062, 0.056) * smoothstep(0.52, 0.84, fineLedge) * (1.0 - fineSeam) * steep * near;
    bump += ((vec3(rc.r, rc.g, rc.a) - 0.5) * 0.52 + (vec3(rm.g, rm.a, rm.r) - 0.5) * 0.42) * wRock * near;
    bump.y += ((fineLedge - 0.5) * 0.52 + (rc.r - rc.g) * 0.35) * wRock * steep * near;
  }
  // On steep snowy mountain flanks, broken alpine granite ribs emerge between wind-packed snow shelves,
  // staying readable in both daylight and dim moonlight.
  float alpineSteep = smoothstep(0.80, 0.46, n.y);
  if (sp.a > 0.06 && alpineSteep > 0.01) {
    float shelfSignal = ledge * 0.42 + fineLedge * 0.24 * near + r1.g * 0.26 + r2.g * 0.28 + (rockFace - 0.5) * 0.5 * near - rockCrevice * 0.5 - seam * 0.45;
    float shelf = smoothstep(0.48, 0.67, shelfSignal);
    rockSnowBreak = mix(1.0, shelf, alpineSteep * 0.94);
    // Crisp frost dusting along upward-facing rock ledges and edges.
    float frost = smoothstep(0.46, 0.75, ledge * 0.5 + fineLedge * 0.22 * near + r1.g * 0.32 + n.y * 0.35) * smoothstep(0.08, 0.35, sp.a) * (1.0 - rockCrevice * 0.72);
    rock = mix(rock, wlSnowCol(rf.g * 0.5 + 0.44), frost * 0.58);
  }
  extraAo *= 1.0 - (seam * 0.22 + rockCrevice * 0.30 * near) * wRock;
  // Where the light only grazes a face, a slight bump decides between lit and dark: the noise would tear the edge of the
  // shade into blotches. There the relief gives way, and the shade falls off over a wider angle.
  bump *= mix(mix(0.12, 0.26, near), 1.0, smoothstep(0.3, 0.75, abs(dot(n, wlLightDir) - 0.08)));
  wlSoft = wRock * steep * mix(1.0, 0.58, near);
  }
  wSnow *= rockSnowBreak;

  vec3 grass = wlGrassCol(xz);
  grass *= mix(1.0, 0.8 + 0.36 * n2.g, detail);
  // Under the blades the soil is in shade.
  grass *= mix(0.62, 1.0, smoothstep(12.0, 90.0, dist));
  // Where hardly any grass is painted, none may show in the gap between two other layers that both fade out there.
  float bare = smoothstep(0.35, 0.12, sp.r / max(sp.r + sp.g + sp.b + sp.a, 0.01)) * step(0.05, sp.g + sp.a);
  vec3 dirt = vec3(0.0);
  if (wDirt > 0.0 || bare > 0.0) {
  dirt = wlDirtCol(n1.g * 0.6 + n2.a * 0.4);
  dirt *= mix(1.0, 0.82 + 0.3 * n2.r, detail);
  float pathNear = 1.0 - smoothstep(8.0, 45.0, dist);
  vec4 n4 = texture2D(wlNoise, xz * 0.61);
  vec4 n5 = texture2D(wlNoise, xz * 0.27 + 0.61);
  // Small stones pressed into the path.
  float peb = smoothstep(0.26, 0.2, n5.b) * smoothstep(0.6, 0.64, n1.g);
  dirt = mix(dirt, mix(vec3(0.27, 0.22, 0.17), vec3(0.45, 0.39, 0.3), smoothstep(0.24, 0.05, n5.b)), peb * pathNear * 0.7);
  dirt *= mix(1.0, 0.78 + 0.44 * n4.a, pathNear);
  }
  vec3 snow = vec3(0.0);
  if (wSnow > 0.0 || bare > 0.0) {
    // Drifts: long, soft waves across the wind with finer ripples on them. Their slope is read off the noise itself.
    vec2 q = mat2(0.8, 0.6, -0.6, 0.8) * xz * vec2(0.021, 0.05), e = vec2(0.012, 0.0);
    vec4 d0 = texture2D(wlNoise, q), d1 = texture2D(wlNoise, xz * vec2(0.13, 0.21) + d0.r);
    vec2 driftSlope = vec2(d0.r - texture2D(wlNoise, q + e.xy).r, d0.r - texture2D(wlNoise, q + e.yx).r) * 5.5
      + (vec2(d1.g, d1.r) - 0.5) * 0.22 * detail;
    float snowGrain = mix(d0.r, d0.r * 0.6 + d1.g * 0.4, detail);
    float flatSnow = smoothstep(0.48, 0.82, n.y);
    vec3 snowBump = vec3(driftSlope.x, 0.0, driftSlope.y) * mix(0.35, 1.0, flatSnow);
    // Close-range wind-carved sastrugi (projected smoothly without stretching on steep flanks) and fine powder crust.
    if (near > 0.001) {
      vec2 q2 = mat2(0.8, 0.6, -0.6, 0.8) * xz * vec2(0.14, 0.36);
      vec4 d2 = texture2D(wlNoise, q2);
      float d2x = texture2D(wlNoise, q2 + vec2(0.025, 0.0)).g;
      float d2y = texture2D(wlNoise, q2 + vec2(0.0, 0.025)).g;
      vec2 sastrugi = vec2(d2.g - d2x, d2.g - d2y) * 2.1 * flatSnow;
      vec3 sw = wlTriWeights(n);
      vec4 sCrust = wlTri(vWPos, sw, WL_R2, 0.45);
      vec4 sPowder = wlTri(vWPos, sw, WL_R1, 1.45);
      // Upward/downward crust relief keeps wind-carved ridges readable even on shaded mountain faces.
      float crustTilt = (mix(sCrust.g, d2.g, flatSnow) - 0.5) * 0.36;
      snowBump += (vec3(sastrugi.x, crustTilt, sastrugi.y) + (vec3(sPowder.r, sPowder.g, sPowder.a) - 0.5) * 0.16) * near;
      snowGrain = mix(snowGrain, snowGrain * 0.58 + mix(sCrust.g, d2.g, flatSnow) * 0.26 + sPowder.a * 0.16, near);
      extraAo *= 1.0 - smoothstep(0.68, 0.94, sCrust.b) * 0.12 * near * wSnow;
    }
    snow = wlSnowCol(snowGrain);
    // Full sun lights every gentle slope alike, so the side of a broad drift that faces away is tinted by hand.
    float away = clamp(-dot(driftSlope, wlLightDir.xz) * 1.5, -0.22, 0.85);
    snow *= mix(vec3(1.0), vec3(0.66, 0.77, 0.94), away * (0.4 + 0.55 * detail) * mix(0.45, 1.0, flatSnow));
    if (near > 0.001) {
      // Subtle sun sparkle on crisp snow crystals as the camera orbits.
      vec3 spP = vWPos * 3.8 + wlV * 0.55;
      float g1 = texture2D(wlNoise, spP.xz * 0.47 + spP.y * 0.19).a;
      float g2 = texture2D(wlNoise, spP.xy * 0.53 - spP.z * 0.23).a;
      float glint = smoothstep(0.77, 0.94, g1 * g2 * 1.48) * smoothstep(0.15, 0.5, dot(n, wlLightDir)) * near * (1.0 - wlWet);
      snow += wlLightCol * vec3(0.55, 0.62, 0.72) * glint * 0.5;
    }
    // From afar the mountain has to read as white; close by the same white would lose its shape.
    snow *= mix(1.0, 1.4, smoothstep(50.0, 260.0, dist));
    bump = mix(bump, snowBump, wSnow);
    wlSoft = max(wlSoft, wSnow * mix(1.0, 0.72, near));
  }
  vec3 sand = mix(vec3(0.6, 0.47, 0.28), vec3(0.76, 0.63, 0.42), n1.g);

  vec3 c = mix(grass, (dirt * sp.g + snow * sp.a) / max(sp.g + sp.a, 0.01), bare);
  c = mix(c, dirt, wDirt);
  c = mix(c, sand, wSand);
  c = mix(c, rock, wRock);
  c = mix(c, snow, wSnow);
  // Damp band at the waterline and in rain.
  float wet = max(1.0 - smoothstep(0.05, 0.5, shore), wlWet * 0.6 * (1.0 - wSnow));
  c *= mix(1.0, 0.62, wet);
  diffuseColor.rgb = c;

  wlN = normalize(n + bump);
  wlAo = clamp(nt.a * extraAo, 0.38, 1.1);
  wlRim = mix(0.12, 0.72, max(wRock, wSnow));
}
`,wE=class{group=new vi;meshes=[];wide=[];chunks=[];frustum=new dl;m=new K;eye={value:new W};range={value:new dr(...vE.high.fade)};mat;depth;constructor(e){this.group.name=`Terrain`;let t={uTerrainEye:this.eye,uTerrainRange:this.range};this.mat=o7(new od,{key:`terrain`,vertexPars:xE,vertexBegin:SE,uniforms:t,fragmentPars:`float steepness(float y) { return smoothstep(0.7, 0.4, y); }`,vertexNormal:`vec3 objectNormal = wlNormalAt(position.xz + aOffset).xyz;`,albedo:CE}),this.depth=s7(new sd({side:2}),{key:`terrain`,vertexPars:xE,vertexBegin:SE,uniforms:t});let n=Math.ceil(e.size/gE),r=-e.size/2,i=(n+8)**2;for(let t=-4;t<n+4;t++)for(let i=-4;i<n+4;i++){let n=r+i*gE,a=r+t*gE,o=1/0,s=-1/0;for(let t=0;t<=gE;t+=e.cell)for(let r=0;r<=gE;r+=e.cell){let i=e.heightAt(n+r,a+t);o=Math.min(o,i),s=Math.max(s,i)}let c=n>=r&&n<r+e.size&&a>=r&&a<r+e.size;this.chunks.push({x:n,z:a,box:new ha(new W(n-.2,o-24,a-.2),new W(n+gE+.2,s+.4,a+gE+.2)),detailed:c&&s>1&&s-o>4,seabed:s<-1})}for(let e of _E){let t=bE(e.step),n=()=>{let e=new mp;e.setIndex(t.index);for(let n of[`position`,`normal`,`aSkirt`])e.setAttribute(n,t.getAttribute(n));let n=new Ec(new Float32Array(i*2),2);n.setUsage(St),e.setAttribute(`aOffset`,n),e.instanceCount=0;let r=new cc(e,this.mat);return r.frustumCulled=!1,r.castShadow=!0,r.customDepthMaterial=this.depth,this.group.add(r),r},r=n(),a=n(),o=r.geometry;r.receiveShadow=!0;let s=0;r.onBeforeShadow=(e,t,n,i)=>{s=o.instanceCount,o.instanceCount=y5(i)?r.userData.near:0},r.onAfterShadow=()=>{o.instanceCount=s},a.onBeforeShadow=(e,t,n,r)=>{a.geometry.instanceCount=y5(r)?0:a.userData.n},a.onAfterShadow=()=>{a.geometry.instanceCount=0},this.meshes.push(r),this.wide.push(a)}}counts=_E.map(()=>0);update(e,t,n){this.eye.value.copy(e.position);let r=vE[n].fade;this.range.value.set(r[0],r[1],r[2],r[3]),this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let{counts:i,meshes:a}=this;i.fill(0);for(let r=0;r<2;r++){for(let i of this.chunks){let o=i.box,s=(o.max.y-o.min.y)/2;t.inNearColumn(i.x+gE/2,o.min.y+s,i.z+gE/2,gE/2,s,gE/2)===(r===0)&&(r!==1||this.frustum.intersectsBox(o))&&this.put(a,i,e,n,!1)}if(r===0)for(let e=0;e<a.length;e++)a[e].userData.near=i[e]}if(this.finish(a,(e,t)=>{e.instanceCount=t}),t.farDue){i.fill(0);for(let r of this.chunks){let i=r.box,a=(i.max.y-i.min.y)/2;t.castsFar(r.x+gE/2,i.min.y+a,r.z+gE/2,Math.hypot(gE/2,gE/2,a))&&this.put(this.wide,r,e,n,!0)}this.finish(this.wide,(e,t,n)=>{n.userData.n=t})}}put(e,t,n,r,i){let a=Math.max(t.x-n.position.x,0,n.position.x-t.x-gE),o=Math.max(t.z-n.position.z,0,n.position.z-t.z-gE),s=yE(Math.hypot(a,o),t.detailed,r,i,t.seabed);e[s].geometry.getAttribute(`aOffset`).setXY(this.counts[s]++,t.x,t.z)}finish(e,t){e.forEach((e,n)=>{t(e.geometry,this.counts[n],e),e.visible=this.counts[n]>0,e.geometry.getAttribute(`aOffset`).needsUpdate=!0})}dispose(){for(let e of[...this.meshes,...this.wide])e.geometry.dispose();this.mat.dispose(),this.depth.dispose()}},TE=.4,EE=300,eD=-1e5,tD=16,nD=`
uniform highp sampler2D wlCover;
/** How much of the sky's rain reaches a point: none under a roof, a little under leaves. */
float wlUnderSky(vec3 p) {
  ivec2 i = ivec2(floor(p.xz / ${TE.toFixed(1)}));
  vec2 c = texelFetch(wlCover, ((i % 64) + 64) % 64, 0).rg;
  return step(c.r, p.y) * mix(0.25, 1.0, step(c.g, p.y));
}
`;function rD(e){let t=[],n=[],r=new W;for(let i of e){if(!i.material.name.startsWith(`M_Leaf`))continue;let e=i.geometry.getAttribute(`position`);for(let a=0;a<e.count;a++)r.fromBufferAttribute(e,a).applyMatrix4(i.matrix),t.push(Math.hypot(r.x,r.z)),n.push(r.y)}if(!t.length)return null;let i=(e,t)=>e.sort((e,t)=>e-t)[Math.floor((e.length-1)*t)],a=i(n,.35);return a>2?{r:i(t,.85),y:a}:null}var iD=class{roofAt;texture;data=new Float32Array(8192).fill(eD);ix=new Int32Array(4096).fill(0x7fffffff);iz=new Int32Array(4096).fill(0x7fffffff);crowns=new Map;x=0x7fffffff;z=0x7fffffff;next=0;constructor(e,t,n){this.roofAt=n,this.texture=new Sc(this.data,64,64,A,g),this.texture.needsUpdate=!0;let r=new Map;for(let n of e.placements){let e=r.get(n.asset);if(e===void 0&&(e=rD(t(n.asset)?.at(-1)??[]),r.set(n.asset,e)),!e)continue;let i={x:n.p[0],y:n.p[1]+e.y*n.s,z:n.p[2],r:e.r*n.s},a=e=>Math.floor(e/tD);for(let e=a(i.x-i.r);e<=a(i.x+i.r);e++)for(let t=a(i.z-i.r);t<=a(i.z+i.r);t++){let n=e*65536+t,r=this.crowns.get(n);r?r.push(i):this.crowns.set(n,[i])}}}leavesAt(e,t){let n=eD,r=this.crowns.get(Math.floor(e/tD)*65536+Math.floor(t/tD));if(r)for(let i of r)i.y>n&&(i.x-e)**2+(i.z-t)**2<i.r*i.r&&(n=i.y);return n}update(e){let t=Math.floor(e.x/TE)-32,n=Math.floor(e.z/TE)-32;if((t!==this.x||n!==this.z)&&(this.x=t,this.z=n,this.next=0),this.next>=4096)return;let r=EE;for(;this.next<4096&&r>0;this.next++){let e=this.next%64,i=(this.next-e)/64,a=t+((e-t)%64+64)%64,o=n+((i-n)%64+64)%64;if(this.ix[this.next]===a&&this.iz[this.next]===o)continue;this.ix[this.next]=a,this.iz[this.next]=o;let s=(a+.5)*TE,c=(o+.5)*TE;this.data[this.next*2]=Math.max(eD,this.roofAt(s,c)),this.data[this.next*2+1]=this.leavesAt(s,c),r--}r<EE&&(this.texture.needsUpdate=!0)}dispose(){this.texture.dispose()}};function aD(e){return bn.smoothstep(e,82,98)}function oD(e,t,n=!1){let r=t<=0?.25:.25+.75*Math.min(1,Math.max(0,e/t));return n?Math.max(r,1)+.22:r}function sD(e){return .72+.55*e}function cD(e){return .65+.65*e}var lD=48,uD=60,dD=14,fD=140,pD=175;function mD(e){let t=new Float32Array((e+1)*2*3),n=[];for(let r=0;r<=e;r++){let i=r/e,a=r*2;t[a*3]=i,t[a*3+1]=-1,t[(a+1)*3]=i,t[(a+1)*3+1]=1,r<e&&n.push(a,a+1,a+2,a+2,a+1,a+3)}let r=new mp;return r.setAttribute(`position`,new so(t,3)),r.setIndex(n),r}var hD=`attribute vec3 aSeed; uniform vec2 uWindDrift; uniform float uGust; varying vec2 vU; varying float vA; ${b5}${x5}${nD}
float wlSnowfall(float y) { return smoothstep(${82 .toFixed(1)}, ${98 .toFixed(1)}, y); }
/** Keeps a drifting point in a box around the camera. */
vec3 wlWrap(vec3 p, vec3 box) { return mod(p - cameraPosition + box * 0.5, box) - box * 0.5 + cameraPosition; }
/** Nothing falls through the ground or into the water. */
float wlOpenAir(vec3 p) { return step(max(wlHeightAt(p.xz), wlWorld.z), p.y); }
`,gD=class{cover;group=new vi;rain;splash;snow;ribbons;petals;first=!0;motes;uWindPower={value:oD(0,3)};uRestored={value:0};uRibbonDrift={value:0};uPetalDrift={value:0};uWindDrift={value:new U};uGust={value:0};targetWind=oD(0,3);targetRestored=0;totalBeacons=3;litBeacons=new Set;unlisten=()=>{};constructor(e){this.cover=e;let t=e=>Float32Array.from({length:e*3},()=>Math.random()),n={uniforms:{...Y,wlCover:{value:e.texture},uWindPower:this.uWindPower,uRestored:this.uRestored,uRibbonDrift:this.uRibbonDrift,uPetalDrift:this.uPetalDrift,uWindDrift:this.uWindDrift,uGust:this.uGust},transparent:!0,depthWrite:!1},r=(e,r,i)=>{let a=new mp;return a.setAttribute(`position`,new so(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute(`aSeed`,new Ec(t(e),3)),a.instanceCount=e,new cc(a,new nd({...n,side:2,vertexShader:hD+r,fragmentShader:`varying vec2 vU; varying float vA; ${b5}${i}`}))};this.rain=r(3600,`
      void main() {
        vec3 vel = vec3(wlWind.x * (2.2 + 3.0 * uGust), -17.0, wlWind.y * (2.2 + 3.0 * uGust)) * (0.85 + 0.3 * aSeed.x);
        vec3 way = vec3(uWindDrift.x * 2.2, -17.0 * wlTime, uWindDrift.y * 2.2) * (0.85 + 0.3 * aSeed.x);
        vec3 p = wlWrap(aSeed * vec3(22.0, 14.0, 22.0) + way, vec3(22.0, 14.0, 22.0));
        float d = distance(p, cameraPosition);
        vec3 along = normalize(vel), side = normalize(cross(along, p - cameraPosition));
        // Never thinner than about a pixel, or distant streaks would flicker.
        float w = max(0.0055, d * 0.0008);
        vU = position.xy;
        vA = wlWet * (1.0 - wlSnowfall(p.y)) * smoothstep(11.0, 6.0, d) * smoothstep(0.7, 2.0, d) * wlOpenAir(p) * wlUnderSky(p) * min(1.0, 0.0065 / w + 0.35);
        p += side * position.x * w + along * position.y * 0.27;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,`
      void main() {
        // Fades towards the tail; as bright as the sky it refracts.
        float a = (1.0 - vU.x * vU.x) * smoothstep(-1.0, 0.7, vU.y) * smoothstep(1.0, 0.85, vU.y);
        gl_FragColor = vec4(wlHorizon * 0.95 + wlAmbSky * 0.55 + 0.03, a * vA * 0.48);
      }`),this.splash=r(700,`
      void main() {
        float t = wlTime * 2.6 + aSeed.z * 7.0, turn = floor(t), k = fract(t);
        vec2 at = fract(aSeed.xy + vec2(0.7549, 0.5698) * turn);
        vec3 p = wlWrap(vec3(at.x * 18.0, 0.0, at.y * 18.0), vec3(18.0, 1e4, 18.0));
        float h = wlHeightAt(p.xz);
        vec3 n = h > wlWorld.z ? normalize(wlNormalAt(p.xz).xyz) : vec3(0.0, 1.0, 0.0);
        p.y = max(h, wlWorld.z) + 0.02;
        vU = position.xy;
        vA = wlWet * (1.0 - wlSnowfall(p.y)) * (1.0 - k) * smoothstep(9.0, 5.0, distance(p, cameraPosition)) * smoothstep(0.6, 0.8, n.y) * wlUnderSky(p)
          * (h > wlWorld.z ? 1.0 - smoothstep(0.1, 0.4, textureLod(wlSplat, wlMapUv(p.xz), 0.0).r) : 1.0);
        float r = 0.015 + 0.055 * sqrt(k);
        vec3 x = normalize(cross(n, vec3(0.0, 0.0, 1.0)));
        p += (x * position.x + cross(x, n) * position.y) * r;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,`
      void main() {
        float r = length(vU);
        gl_FragColor = vec4(wlHorizon * 0.9 + wlAmbSky * 0.5, smoothstep(0.45, 0.8, r) * smoothstep(1.0, 0.85, r) * vA * 0.55);
      }`),this.snow=r(2400,`
      void main() {
        vec3 box = vec3(26.0, 15.0, 26.0);
        vec3 p = aSeed * box + vec3(uWindDrift.x * 0.75, (-1.15 - 0.5 * aSeed.x) * wlTime, uWindDrift.y * 0.75);
        // Each flake swings on its way down.
        p += vec3(sin(wlTime * 1.3 + aSeed.z * 40.0), 0.0, cos(wlTime * 1.1 + aSeed.x * 40.0)) * 0.3;
        p = wlWrap(p, box);
        float d = distance(p, cameraPosition);
        vU = position.xy;
        vA = wlWet * wlSnowfall(p.y) * smoothstep(12.5, 6.0, d) * smoothstep(0.7, 1.8, d) * wlOpenAir(p) * wlUnderSky(p);
        vec4 mv = viewMatrix * vec4(p, 1.0);
        mv.xy += position.xy * max(0.016 + 0.017 * aSeed.y, d * 0.0013);
        gl_Position = projectionMatrix * mv;
      }`,`
      void main() { gl_FragColor = vec4(wlHorizon * 0.7 + wlAmbSky * 0.8 + wlLightCol * 0.35 + 0.03, smoothstep(1.0, 0.25, length(vU)) * vA * 0.9); }`);let i=new To;i.setAttribute(`position`,new so(t(420),3)),this.motes=new ou(i,new nd({...n,blending:2,vertexShader:`uniform vec2 uWindDrift; varying float vA; ${b5}
      void main() {
        vec3 box = vec3(30.0, 12.0, 30.0);
        vec3 p = position * box + vec3(uWindDrift.x, 0.0, uWindDrift.y) * 0.55;
        p += vec3(sin(wlTime * 0.7 + position.z * 40.0), sin(wlTime * 0.5 + position.x * 50.0) * 0.8, cos(wlTime * 0.6 + position.y * 40.0)) * 0.7;
        p = mod(p - cameraPosition + box * 0.5, box) - box * 0.5 + cameraPosition;
        float d = distance(p, cameraPosition);
        vA = smoothstep(1.0, 3.0, d) * smoothstep(15.0, 7.0, d) * (0.5 + 0.5 * sin(wlTime * 1.7 + position.x * 90.0)) * (1.0 - wlWet);
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(46.0 / -mv.z, 1.5, 9.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying float vA; uniform float uRestored; ${b5}
      void main() {
        float a = smoothstep(0.5, 0.05, length(gl_PointCoord - 0.5));
        vec3 dayC = mix(wlLightCol * vec3(0.32, 0.3, 0.2), wlLightCol * vec3(0.45, 0.42, 0.26) + vec3(0.08, 0.12, 0.07), uRestored);
        vec3 c = mix(dayC, vec3(0.6, 1.0, 0.45), wlAir.w);
        gl_FragColor = vec4(c, a * vA * (0.5 + 0.16 * uRestored));
      }`}));let a=mD(dD);a.setAttribute(`aSeed`,new Ec(t(uD),3)),a.instanceCount=Math.round(lD*this.targetWind),this.ribbons=new cc(a,new nd({...n,side:2,vertexShader:hD+`
      uniform float uWindPower;
      uniform float uRibbonDrift;
      void main() {
        vec3 box = vec3(64.0, 20.0, 64.0);
        vec2 wdir = normalize(wlWind.xy + vec2(1e-4, 0.0));
        vec2 wperp = vec2(-wdir.y, wdir.x);
        float drift = (3.4 + 2.6 * aSeed.x) * uRibbonDrift;
        vec3 base = aSeed * box + vec3(wdir.x * drift, 0.0, wdir.y * drift);
        base = wlWrap(base, box);
        float gnd = max(wlHeightAt(base.xz), wlWorld.z);
        float hOff = 1.6 + aSeed.y * 14.0;
        base.y = max(base.y, gnd + hOff * 0.45);

        float u = position.x;
        float len = (4.6 + 4.4 * aSeed.z) * (0.8 + 0.35 * uWindPower + 0.7 * uGust);
        float phase = wlTime * (1.8 + aSeed.x) + aSeed.z * 31.4;
        // Flowing sinusoidal ribbon with a gentle curl near the head.
        float wave = sin(u * 5.2 - phase) * (0.32 + 0.25 * aSeed.y);
        float lift = cos(u * 4.0 - phase * 0.85) * 0.24 + u * u * 0.35 * sin(phase * 0.45 + aSeed.x * 12.0);
        vec3 center = base + vec3(wdir.x, 0.0, wdir.y) * ((u - 0.5) * len)
          + vec3(wperp.x * wave, lift, wperp.y * wave);

        float d = distance(center, cameraPosition);
        // Ribbon width tapers smoothly to fine points at both ends.
        float taper = sin(u * 3.14159265);
        float halfW = (0.055 + 0.065 * aSeed.y) * taper * (0.82 + 0.36 * uWindPower);
        vec3 tang = normalize(vec3(wdir.x, cos(u * 4.0 - phase * 0.85) * 0.16, wdir.y));
        vec3 side = normalize(cross(tang, normalize(center - cameraPosition) + vec3(0.0, 1e-4, 0.0)));
        vec3 p = center + side * (position.y * halfW);

        // Soft pulsing life cycle + vertical wrap fade so rising/falling never pops ribbons at box edges.
        float cycle = 0.5 + 0.5 * sin(wlTime * (0.45 + 0.35 * aSeed.x) + aSeed.y * 43.0 + aSeed.z * 17.0);
        float vis = max(smoothstep(0.18, 0.72, cycle), uGust * 0.85);
        float distFade = smoothstep(3.5, 9.0, d) * smoothstep(32.0, 18.0, d);
        float vertFade = smoothstep(9.5, 5.5, abs(center.y - cameraPosition.y));
        vU = vec2(u, position.y);
        vA = vis * distFade * vertFade * wlOpenAir(center) * wlUnderSky(center) * (1.0 - wlWet * 0.55 * (1.0 - uGust)) * max(0.28 + 0.72 * uWindPower, uGust * 1.5);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`varying vec2 vU; varying float vA; uniform float uRestored; ${b5}
      void main() {
        float across = smoothstep(1.0, 0.15, abs(vU.y));
        float along = smoothstep(0.0, 0.22, vU.x) * smoothstep(1.0, 0.72, vU.x);
        vec3 dayCol = mix(wlHorizon * 0.65 + vec3(0.45, 0.56, 0.54), vec3(0.92, 0.99, 0.98), 0.62);
        dayCol = mix(dayCol, vec3(0.96, 1.0, 0.91), uRestored * 0.38);
        vec3 nightCol = wlAmbSky * 1.15 + vec3(0.08, 0.15, 0.17);
        vec3 col = mix(dayCol, nightCol, wlAir.w);
        float nightDim = mix(1.0, 0.42, wlAir.w);
        gl_FragColor = vec4(col, across * along * vA * (0.58 + 0.08 * uRestored) * nightDim);
      }`})),this.petals=r(pD,`
      uniform float uWindPower;
      uniform float uPetalDrift;
      void main() {
        vec3 box = vec3(36.0, 14.0, 36.0);
        vec2 wdir = normalize(wlWind.xy + vec2(1e-4, 0.0));
        float drift = (1.35 + 1.15 * aSeed.x) * uPetalDrift;
        vec3 p = aSeed * box + vec3(wdir.x * drift, (-0.22 - 0.18 * aSeed.y) * wlTime, wdir.y * drift);
        float ph = wlTime * (2.2 + 1.5 * aSeed.z) + aSeed.x * 57.0;
        p += vec3(sin(ph) * 0.45, sin(ph * 1.3 + aSeed.y * 19.0) * 0.35, cos(ph * 0.9) * 0.45);
        p = wlWrap(p, box);
        float d = distance(p, cameraPosition);
        // Tumbling 3D quad orientation so each petal catches light and turns in the breeze.
        float spin = wlTime * (2.6 + 2.4 * aSeed.y) + aSeed.z * 37.0;
        float tilt = sin(spin * 0.7 + aSeed.x * 23.0);
        vec3 ax = vec3(cos(spin), tilt * 0.6, sin(spin));
        vec3 ay = normalize(cross(ax, vec3(0.2, 1.0, -0.15)));
        ax = normalize(cross(ay, normalize(ax + vec3(0.0, 0.01, 0.0))));
        float sz = 0.055 + 0.045 * aSeed.z;
        vec3 wpos = p + (ax * position.x * 1.35 + ay * position.y * 0.72) * sz;
        vU = vec2(position.x, position.y);
        float vertFade = smoothstep(6.5, 3.8, abs(p.y - cameraPosition.y));
        vA = smoothstep(1.6, 4.2, d) * smoothstep(18.0, 9.5, d) * vertFade * wlOpenAir(p) * wlUnderSky(p) * (1.0 - wlWet * 0.85) * (0.45 + 0.55 * uWindPower);
        gl_Position = projectionMatrix * viewMatrix * vec4(wpos, 1.0);
      }`,`
      uniform float uRestored;
      void main() {
        // Tapered oval leaf/petal silhouette.
        float shape = length(vec2(vU.x * 0.9, vU.y * (1.25 + 0.35 * vU.x)));
        float a = smoothstep(0.95, 0.45, shape) * vA * 0.82;
        vec3 petal = mix(vec3(0.96, 0.93, 0.78), vec3(0.68, 0.88, 0.52), smoothstep(-0.6, 0.6, vU.x));
        petal = mix(petal, vec3(1.0, 0.95, 0.76), uRestored * 0.28);
        vec3 lit = petal * (wlAmbSky * 0.85 + wlLightCol * 0.65 + vec3(0.16, 0.19, 0.17) * (1.0 - wlAir.w * 0.75));
        gl_FragColor = vec4(lit, a);
      }`),this.petals.geometry.instanceCount=Math.round(fD*this.targetWind);for(let e of[this.rain,this.splash,this.snow,this.ribbons,this.petals,this.motes])e.frustumCulled=!1,e.renderOrder=20,this.group.add(e)}setWorld(e,t){if(this.unlisten(),this.totalBeacons=e.markers.filter(e=>e.type===`beacon`).length,this.litBeacons.clear(),this.targetRestored=0,this.uRestored.value=0,this.targetWind=oD(0,this.totalBeacons,!1),this.uWindPower.value=this.targetWind,!t)return;let n=e=>{this.targetWind=oD(this.litBeacons.size,this.totalBeacons,this.targetRestored>.5),e&&(this.uWindPower.value=this.targetWind,this.uRestored.value=this.targetRestored)},r=[t.on(`beacon:lit`,e=>{this.litBeacons.add(e.id),n(!1)}),t.on(`beacons:restored`,e=>{this.litBeacons.clear(),e.ids.forEach(e=>this.litBeacons.add(e)),n(!0)}),t.on(`valley:restored`,e=>{this.targetRestored=+!!e.restored,n(!!e.instant)})];this.unlisten=()=>r.forEach(e=>e())}get windPower(){return this.uWindPower.value}get restoredPower(){return this.uRestored.value}get ribbonDrift(){return this.uRibbonDrift.value}get petalDrift(){return this.uPetalDrift.value}update(e,t=0,n=0){if(this.uGust.value=n,t>0){let e=1-Math.exp(-t*1.4);this.uWindPower.value+=(this.targetWind-this.uWindPower.value)*e,this.uRestored.value+=(this.targetRestored-this.uRestored.value)*(1-Math.exp(-t*.8)),this.uRibbonDrift.value+=(sD(this.uWindPower.value)+n*2.6)*t,this.uPetalDrift.value+=(cD(this.uWindPower.value)+n*5)*t;let r=Y.wlWind.value,i=1+n*1.36;this.uWindDrift.value.x+=r.x*i*t,this.uWindDrift.value.y+=r.y*i*t}if(this.ribbons.geometry.instanceCount=Math.min(uD,Math.max(1,Math.round(lD*Math.max(this.uWindPower.value,n*1.25)))),this.petals.geometry.instanceCount=Math.min(pD,Math.max(1,Math.round(fD*Math.max(this.uWindPower.value,n)))),this.first){this.first=!1;return}let r=Y.wlWet.value>.01,i=e.position.y;r&&this.cover.update(e.position),this.rain.visible=this.splash.visible=r&&aD(i-7)<1,this.snow.visible=r&&aD(i+8)>0,this.ribbons.visible=Y.wlWet.value<.99||n>.01,this.petals.visible=Y.wlWet.value<.95,this.motes.visible=Y.wlWet.value<.99}dispose(){this.unlisten(),this.cover.dispose();for(let e of[this.rain,this.splash,this.snow,this.ribbons,this.petals,this.motes])e.geometry.dispose(),e.material.dispose()}},_D=44,vD=14,yD=11.5,bD=.13,xD=16,SD=1.65;function CD(e,t,n,r,i,a,o){return e<t-.2?`none`:a>.32?`snow`:e<=t+2.3&&i<.62||r>.28&&o>.25&&n<.55?`mud`:`none`}function wD(e){return e>=82}var TD=`
attribute vec3 aPos;
attribute vec3 aNormal;
attribute vec4 aMeta; // x: yaw, y: alpha, z: kind (0 snow, 1 mud), w: side (-1/+1)
varying vec2 vUv;
varying float vAlpha;
varying float vKind;
varying vec3 vW;
void main() {
  vec3 n = normalize(aNormal);
  vec3 fwd = vec3(sin(aMeta.x), 0.0, cos(aMeta.x));
  vec3 right = normalize(cross(n, fwd));
  fwd = normalize(cross(right, n));
  vec3 wpos = aPos + n * 0.036 + right * (position.x * 0.115 * aMeta.w) + fwd * (position.y * 0.175);
  vUv = vec2(position.x, position.y);
  vAlpha = aMeta.y;
  vKind = aMeta.z;
  vW = wpos;
  gl_Position = projectionMatrix * viewMatrix * vec4(wpos, 1.0);
}`,ED=`
varying vec2 vUv;
varying float vAlpha;
varying float vKind;
varying vec3 vW;
${b5}${S5}
void main() {
  float arch = mix(0.68, 0.98, smoothstep(-0.35, 0.35, vUv.y)) - 0.16 * exp(-pow((vUv.y + 0.12) * 3.8, 2.0));
  float xSkew = vUv.x + 0.08 * smoothstep(-0.2, 0.6, vUv.y);
  float d = length(vec2(xSkew / max(arch, 0.25), vUv.y));
  float heelGap = 1.0 - 0.28 * exp(-pow((vUv.y + 0.22) * 7.0, 2.0));
  float mask = smoothstep(0.96, 0.58, d) * heelGap;
  if (mask < 0.02) discard;

  vec3 snowCol = (wlAmbSky * 0.34 + vec3(0.05, 0.09, 0.16)) * mix(0.9, 0.45, wlAir.w);
  vec3 mudCol = vec3(0.10, 0.068, 0.045) * (0.45 + 0.55 * (1.0 - wlAir.w));
  vec3 col = mix(snowCol, mudCol, vKind);
  float strength = mix(0.66, 0.76, vKind);
  float distFade = 1.0 - smoothstep(26.0, 48.0, distance(vW, cameraPosition));
  gl_FragColor = vec4(wlFog(col, vW), mask * vAlpha * strength * distFade);
}`,eO=`
attribute vec3 aPos;
attribute vec3 aMeta; // x: age01, y: size, z: seed
varying vec2 vUv;
varying float vAge;
varying float vSeed;
varying vec3 vW;
void main() {
  vec4 mv = viewMatrix * vec4(aPos, 1.0);
  float spin = aMeta.z * 6.2831 + aMeta.x * 0.9;
  float c = cos(spin), s = sin(spin);
  vec2 rot = vec2(position.x * c - position.y * s, position.x * s + position.y * c);
  mv.xy += rot * aMeta.y;
  vUv = position.xy;
  vAge = aMeta.x;
  vSeed = aMeta.z;
  vW = aPos;
  gl_Position = projectionMatrix * mv;
}`,tO=`
varying vec2 vUv;
varying float vAge;
varying float vSeed;
varying vec3 vW;
${b5}${S5}
void main() {
  float r = length(vUv);
  float n = texture2D(wlNoise, vUv * 0.35 + vec2(vSeed, vAge * 0.25)).r;
  float cloud = smoothstep(0.95, 0.16, r + (n - 0.5) * 0.35);
  float env = smoothstep(0.0, 0.16, vAge) * smoothstep(1.0, 0.25, vAge);
  float a = cloud * env * 0.46;
  if (a < 0.01) discard;
  vec3 col = mix(wlAmbSky * 0.85 + wlLightCol * 0.35 + vec3(0.36), vec3(0.96, 0.98, 1.0), 0.62);
  col *= mix(1.0, 0.45, wlAir.w);
  gl_FragColor = vec4(wlFog(col, vW), a);
}`,nO=new W,rO=new W,iO=new W,aO=class{field;splat;resolution;waterLevel;bodies;group=new vi;printMesh;breathMesh;prints;breaths;printCursor=0;breathCursor=0;livePrints=0;liveBreaths=0;printPos=new Float32Array(132);printNrm=new Float32Array(132);printMeta=new Float32Array(176);breathPos=new Float32Array(48);breathMeta=new Float32Array(48);prevFocus=new W;hasPrev=!1;facingYaw=0;breathTimer=.8;seed=1337;unlisten=()=>{};cachedHead=null;cachedRoot=null;constructor(e,t,n,r,i,a){this.field=e,this.splat=t,this.resolution=n,this.waterLevel=r,this.bodies=a,this.group.name=`SurfaceFx`,this.prints=Array.from({length:_D},()=>({live:!1,x:0,y:0,z:0,nx:0,ny:1,nz:0,yaw:0,age:0,life:1,kind:0,side:-1})),this.breaths=Array.from({length:xD},()=>({live:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,seed:0})),i&&(this.unlisten=i.on(`player:step`,e=>{this.recordStep(e.x,e.y,e.z,e.yaw,e.foot)}));let o=new mp;o.setAttribute(`position`,new so(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute(`aPos`,new Ec(this.printPos,3).setUsage(St)),o.setAttribute(`aNormal`,new Ec(this.printNrm,3).setUsage(St)),o.setAttribute(`aMeta`,new Ec(this.printMeta,4).setUsage(St)),o.instanceCount=0,this.printMesh=new cc(o,new nd({uniforms:Y,vertexShader:TD,fragmentShader:ED,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),this.printMesh.name=`Footprints`,this.printMesh.frustumCulled=!1,this.printMesh.visible=!1,this.printMesh.renderOrder=6;let s=new mp;s.setAttribute(`position`,new so(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute(`aPos`,new Ec(this.breathPos,3).setUsage(St)),s.setAttribute(`aMeta`,new Ec(this.breathMeta,3).setUsage(St)),s.instanceCount=0,this.breathMesh=new cc(s,new nd({uniforms:Y,vertexShader:eO,fragmentShader:tO,transparent:!0,depthWrite:!1})),this.breathMesh.name=`ColdBreath`,this.breathMesh.frustumCulled=!1,this.breathMesh.visible=!1,this.breathMesh.renderOrder=21,this.group.add(this.printMesh,this.breathMesh)}get activeFootprints(){return this.livePrints}get activeBreathPuffs(){return this.liveBreaths}inspectPrints(){let e=[];for(let t of this.prints)t.live&&e.push({x:t.x,y:t.y,z:t.z,yaw:t.yaw,side:t.side,kind:t.kind});return e}inspectBreaths(){let e=[];for(let t of this.breaths)t.live&&e.push({x:t.x,y:t.y,z:t.z});return e}nextRand(){return this.seed=Math.imul(this.seed,1664525)+0x3c6ef35f>>>0,(this.seed>>>8)/0xffffff}sampleSurface(e,t,n){let r=this.field.heightAt(e,t),i=this.resolution,a=Math.max(0,Math.min(i-1,Math.round((e/this.field.size+.5)*(i-1)))),o=(Math.max(0,Math.min(i-1,Math.round((t/this.field.size+.5)*(i-1))))*i+a)*4;return CD(r,this.waterLevel,this.splat[o]/255,this.splat[o+1]/255,this.splat[o+2]/255,this.splat[o+3]/255,n)}recordStep(e,t,n,r,i){this.facingYaw=r;let a=this.field.heightAt(e,n);if(Math.abs(t-a)>.65)return;let o=this.sampleSurface(e,n,Y.wlWet.value);if(o===`none`)return;let s=e+Math.cos(r)*bD*-i,c=n-Math.sin(r)*bD*-i,l=this.field.heightAt(s,c);if(this.field.normalAt(s,c,nO),nO.y<.56)return;let u=this.prints[this.printCursor];this.printCursor=(this.printCursor+1)%_D,u.live=!0,u.x=s,u.y=l,u.z=c,u.nx=nO.x,u.ny=nO.y,u.nz=nO.z,u.yaw=r,u.age=0,u.life=o===`snow`?vD:yD,u.kind=o===`snow`?0:1,u.side=i}resolveWrenHead(e){if(this.bodies){if(!this.cachedRoot||!this.cachedRoot.parent){this.cachedRoot=null,this.cachedHead=null;for(let t of this.bodies)if(t.root.position.distanceToSquared(e)<1&&t.size<1){this.cachedRoot=t.root,this.cachedHead=t.root.getObjectByName(`head`)??null;break}}if(this.cachedRoot&&this.cachedRoot.visible&&this.cachedRoot.position.distanceToSquared(e)<2.25){if(rO.set(0,0,1).applyQuaternion(this.cachedRoot.quaternion),rO.y=0,rO.lengthSq()>1e-4?(rO.normalize(),this.facingYaw=Math.atan2(rO.x,rO.z)):rO.set(Math.sin(this.facingYaw),0,Math.cos(this.facingYaw)),this.cachedHead){this.cachedHead.getWorldPosition(iO);return}iO.set(e.x,e.y+1.43,e.z);return}}rO.set(Math.sin(this.facingYaw),0,Math.cos(this.facingYaw)),iO.set(e.x,e.y+1.43,e.z)}spawnBreath(e,t){this.resolveWrenHead(e);let n=rO.x,r=rO.z,i=Y.wlWind.value.x*.22,a=Y.wlWind.value.y*.22,o=e.distanceToSquared(t.position)<900?2:1;for(let e=0;e<o;e++){let t=this.breaths[this.breathCursor];this.breathCursor=(this.breathCursor+1)%xD;let o=(this.nextRand()-.5)*.06;t.live=!0,t.x=iO.x+n*(.2+e*.06)+o,t.y=iO.y-.04+e*.025,t.z=iO.z+r*(.2+e*.06)-o,t.vx=n*(.26+.08*e)+i+(this.nextRand()-.5)*.1,t.vy=.34+this.nextRand()*.12,t.vz=r*(.26+.08*e)+a+(this.nextRand()-.5)*.1,t.age=e*.08,t.life=SD+this.nextRand()*.35,t.seed=this.nextRand()}}update(e,t,n,r=Y.wlSubject.value.w>.05){let i=Math.max(0,Math.min(n,.25)),a=0;if(r){if(!this.hasPrev)this.prevFocus.copy(e),this.hasPrev=!0;else{let t=Math.hypot(e.x-this.prevFocus.x,e.z-this.prevFocus.z);t<=4.5&&i>1e-4&&(a=t/i),this.prevFocus.copy(e)}wD(e.y)&&i>0&&(this.breathTimer-=i*(a>4.2?1.55:1),this.breathTimer<=0&&(this.spawnBreath(e,t),this.breathTimer=2.2+this.nextRand()*.9))}else this.hasPrev=!1;let o=0;for(let e=0;e<_D;e++){let t=this.prints[e];if(!t.live)continue;if(t.age+=i,t.age>=t.life){t.live=!1;continue}let n=t.age/t.life,r=n<.2?1:1-((n-.2)/.8)**1.4;this.printPos[o*3]=t.x,this.printPos[o*3+1]=t.y,this.printPos[o*3+2]=t.z,this.printNrm[o*3]=t.nx,this.printNrm[o*3+1]=t.ny,this.printNrm[o*3+2]=t.nz,this.printMeta[o*4]=t.yaw,this.printMeta[o*4+1]=Math.max(0,Math.min(1,r)),this.printMeta[o*4+2]=t.kind,this.printMeta[o*4+3]=t.side,o++}if(this.livePrints=o,this.printMesh.visible=o>0,o>0){let e=this.printMesh.geometry;e.instanceCount=o,e.getAttribute(`aPos`).needsUpdate=!0,e.getAttribute(`aNormal`).needsUpdate=!0,e.getAttribute(`aMeta`).needsUpdate=!0}let s=0,c=Math.exp(-1.25*i);for(let e=0;e<xD;e++){let t=this.breaths[e];if(!t.live)continue;if(t.age+=i,t.age>=t.life){t.live=!1;continue}t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i,t.vx*=c,t.vz*=c;let n=Math.max(0,Math.min(1,t.age/t.life));this.breathPos[s*3]=t.x,this.breathPos[s*3+1]=t.y,this.breathPos[s*3+2]=t.z,this.breathMeta[s*3]=n,this.breathMeta[s*3+1]=.09+.3*Math.sqrt(n),this.breathMeta[s*3+2]=t.seed,s++}if(this.liveBreaths=s,this.breathMesh.visible=s>0,s>0){let e=this.breathMesh.geometry;e.instanceCount=s,e.getAttribute(`aPos`).needsUpdate=!0,e.getAttribute(`aMeta`).needsUpdate=!0}}dispose(){this.unlisten(),this.printMesh.geometry.dispose(),this.printMesh.material.dispose(),this.breathMesh.geometry.dispose(),this.breathMesh.material.dispose()}},oO=1400,sO=4,cO=28,lO=.26,uO=1.15,dO=e=>({n:8,life:[.3,.6],size:[.1,.2],grow:0,speed:[1,2],up:0,gravity:0,drag:2,colors:[0xffffff],alpha:1,shape:0,add:0,cone:1,radius:.05,...e}),fO={dust:[dO({n:5,life:[.35,.7],size:[.16,.34],grow:.7,speed:[.3,1],up:.5,drag:3,colors:[0xd9c9a4,0xc9b88f],alpha:.42,radius:.18})],hit:[dO({n:12,life:[.14,.3],size:[.06,.12],speed:[5,10],drag:5,colors:[0xfff3c4,0xffc56b],shape:2,add:1}),dO({n:1,life:[.13,.15],size:[.9,1.1],grow:2,speed:[0,0],colors:[0xfff6d8],shape:1,add:1}),dO({n:5,life:[.3,.5],size:[.18,.3],grow:.8,speed:[.6,1.8],colors:[0xe8dcc0],alpha:.4})],parry:[dO({n:1,life:[.28,.3],size:[.4,.45],grow:9,speed:[0,0],colors:[0x9ff5e6],shape:3,add:1}),dO({n:1,life:[.2,.22],size:[1.6,1.7],grow:2,speed:[0,0],colors:[0xffffff],shape:1,add:1}),dO({n:22,life:[.25,.55],size:[.06,.12],speed:[5,12],gravity:-9,drag:2.5,colors:[0xffffff,0x9ff5e6,0xffe6a3],shape:2,add:1})],slash:[dO({n:7,life:[.12,.22],size:[.05,.08],speed:[4,7],drag:6,colors:[0xe9fbff,0xc9f0ee],shape:2,add:1,cone:.35,alpha:.8})],sparkle:[dO({n:14,life:[.5,1.1],size:[.09,.2],grow:-.1,speed:[.5,1.8],up:1.1,drag:1.6,colors:[0xfff0b0,0xffffff,0xaef3e2],shape:1,add:1,radius:.3})],smoke_puff:[dO({n:16,life:[.5,1.1],size:[.35,.8],grow:1,speed:[.8,3],up:.9,drag:2.6,colors:[5913431,8079976,3484221],alpha:.72,radius:.35}),dO({n:10,life:[.5,1],size:[.05,.1],speed:[1,4],up:1.2,colors:[0xff6b9c],shape:1,add:1,radius:.3})],beacon_light:[dO({n:26,life:[1,2.2],size:[.1,.24],speed:[.2,1.4],up:4.2,drag:.4,colors:[6283464,0xc8fff2],shape:1,add:1,radius:1.1}),dO({n:2,life:[.7,.9],size:[1.2,1.4],grow:8,speed:[0,0],colors:[6283464],shape:3,add:1})],splash:[dO({n:20,life:[.4,.8],size:[.05,.12],speed:[.8,2.6],up:3.6,gravity:-11,drag:.6,colors:[0xe8fbff,0xaee3ea],alpha:.85,radius:.25}),dO({n:4,life:[.4,.7],size:[.3,.55],grow:1.6,speed:[.3,.9],up:.6,colors:[0xe4f7fa],alpha:.4,radius:.2})],heal:[dO({n:16,life:[.8,1.4],size:[.09,.17],speed:[.1,.5],up:1.4,drag:.8,colors:[0xff9f9f,0xffe1a8,0xb9f5a5],shape:4,add:.5,radius:.5})],telegraph:[dO({n:1,life:[.34,.38],size:[.32,.36],grow:3.4,speed:[0,0],colors:[0xff2e44],shape:3,add:1,alpha:1,radius:0}),dO({n:1,life:[.3,.34],size:[1.05,1.18],grow:.9,speed:[0,0],colors:[0xff4d5a],shape:1,add:1,alpha:1,radius:0}),dO({n:1,life:[.22,.26],size:[.55,.65],grow:.4,speed:[0,0],colors:[0xffd98e],shape:1,add:1,alpha:1,radius:0})],wisp_bolt:[dO({n:2,life:[.16,.26],size:[.28,.44],grow:-.35,speed:[.2,.7],drag:3.2,colors:[0xffd6e4,0xff4b7d],shape:1,add:1,radius:.08}),dO({n:7,life:[.22,.48],size:[.05,.11],grow:-.08,speed:[1.4,3.8],up:.45,drag:3,colors:[0xff4b7d,0xb0305c,0xffd6e4],shape:2,add:1,cone:.85,radius:.1}),dO({n:4,life:[.28,.55],size:[.12,.22],grow:.2,speed:[.4,1.4],up:.5,drag:2.2,colors:[0xb0305c,0xff4b7d],alpha:.72,shape:0,add:1,radius:.12})],wind_gust:[dO({n:1,life:[.2,.25],size:[.22,.28],grow:4.8,speed:[0,0],colors:[0x9ff5e6,0xffffff],shape:3,add:1,alpha:.9,radius:0}),dO({n:10,life:[.16,.3],size:[.045,.09],speed:[4.5,9],drag:5.5,colors:[0xffffff,0x9ff5e6,6283464],shape:2,add:1,cone:.35,alpha:.92,radius:.08}),dO({n:2,life:[.12,.18],size:[.35,.48],grow:.8,speed:[.8,2],drag:4.5,colors:[0xffffff,0x9ff5e6],shape:1,add:1,cone:.3,radius:.06})]},pO=`
attribute vec4 sOrigin;
attribute vec4 sAngles;
attribute vec4 sMeta;
attribute vec4 sBody;
attribute vec4 sEdge;

varying vec2 vUv;
varying float vArcU;
varying float vProg;
varying float vInt;
varying float vCore;
varying vec3 vBody;
varying vec3 vEdge;

void main() {
  float u = position.x;
  float v = position.y;
  float prog = clamp(sMeta.y, 0.0, 1.0);

  // Leading edge whips cleanly from 0 -> 1 over the first ~45% of duration.
  float headT = clamp(prog / 0.45, 0.0, 1.0);
  float ih = 1.0 - headT;
  float headU = 1.0 - ih * ih * (0.65 + 0.35 * ih);
  // Tail follows and tapers cleanly to 1 over the remainder.
  float tailT = clamp((prog - 0.10) / 0.90, 0.0, 1.0);
  float tailU = tailT * tailT * (0.45 + 0.55 * tailT);
  float arcU = mix(tailU, headU, u);

  float angle = mix(sAngles.y, sAngles.z, arcU);
  float outerR = sOrigin.w;
  float tailTaper = smoothstep(0.0, 0.58, u);
  float leadTaper = 0.42 + 0.58 * smoothstep(1.0, 0.78, u);
  float timeThin = 1.0 - 0.38 * smoothstep(0.35, 1.0, prog);
  float localW = sMeta.x * tailTaper * leadTaper * timeThin;
  float bulge = sin(u * 3.14159265) * 0.06 * sMeta.x;
  float r = mix(max(0.08, outerR - localW), outerR + bulge, v);

  // Local arc (+Z forward at yaw 0), rolled around local +Z by tilt.
  float lx = sin(angle) * r;
  float lz = cos(angle) * r;
  float ct = cos(sAngles.w);
  float st = sin(sAngles.w);
  float rx = lx * ct;
  float ry = lx * st;

  // World yaw rotation around +Y: local +Z -> (sin(yaw), 0, cos(yaw)).
  float cy = cos(sAngles.x);
  float sy = sin(sAngles.x);
  vec3 worldPos = sOrigin.xyz + vec3(
    rx * cy + lz * sy,
    ry,
    -rx * sy + lz * cy
  );

  vUv = vec2(u, v);
  vArcU = arcU;
  vProg = prog;
  vInt = sMeta.z;
  vCore = sMeta.w;
  vBody = sBody.rgb;
  vEdge = sEdge.rgb;

  gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
}`,mO=`
varying vec2 vUv;
varying float vArcU;
varying float vProg;
varying float vInt;
varying float vCore;
varying vec3 vBody;
varying vec3 vEdge;
${b5}

void main() {
  float u = vUv.x;
  float v = vUv.y;

  // Painterly streaks anchored in world-arc space.
  vec2 nUv = vec2(vArcU * 2.4 - vProg * 0.22, v * 1.6);
  float n1 = texture2D(wlNoise, nUv).g;
  float n2 = texture2D(wlNoise, nUv * vec2(2.3, 1.1) + vec2(0.17, 0.41)).r;
  float streak = mix(n1, n2, 0.45);

  float outerCut = smoothstep(1.0, 0.90, v);
  float innerFade = smoothstep(0.0, 0.40 + streak * 0.28, v);
  float radial = outerCut * innerFade;

  float tailFade = smoothstep(0.0, 0.34 + streak * 0.22, u);
  float headCut = smoothstep(1.0, 0.955, u);

  float breakup = mix(1.0, smoothstep(0.18, 0.72, streak + (1.0 - vProg) * 0.35 + v * 0.28), smoothstep(0.32, 0.95, vProg));
  float env = smoothstep(0.0, 0.055, vProg) * (1.0 - smoothstep(0.36, 1.0, vProg));

  float sweepHot = 1.0 - smoothstep(0.36, 0.76, vProg);
  float leadEdge = smoothstep(0.58, 0.97, u) * headCut * sweepHot;
  float outerRim = smoothstep(0.64, 0.95, v) * outerCut;
  float glint = clamp(leadEdge * 0.95 + outerRim * (0.55 + 0.35 * sweepHot), 0.0, 1.0);

  float coreBand = smoothstep(0.42, 0.88, v) * smoothstep(1.0, 0.82, v) * smoothstep(0.25, 0.85, u);
  float core = coreBand * (0.28 + vCore * 0.75) * (0.45 + 0.55 * sweepHot);

  float alpha = radial * tailFade * headCut * breakup * env;
  if (alpha < 0.004) discard;

  vec3 col = mix(vBody, vEdge, glint);
  col += (vEdge * 0.75 + vec3(0.25)) * (core + leadEdge * outerRim * 0.65);

  float nightBoost = 1.0 + 0.18 * wlAir.w;
  vec3 outCol = col * vInt * nightBoost * (0.85 + 0.45 * glint);

  // Premultiplied body keeps painterly contrast in daylight while leading glint blooms additively.
  float bodyOpacity = 0.28 * (1.0 - glint * 0.85);
  gl_FragColor = vec4(outCol * alpha, alpha * bodyOpacity);
}`,hO=(e,t)=>e+Math.random()*(t-e),gO=class{mesh;slashMesh;pos=new Float32Array(oO*3);vel=new Float32Array(oO*3);life=new Float32Array(oO);span=new Float32Array(oO);phys=new Float32Array(oO*3);size=new Float32Array(oO);a1;a2;a3;cursor=0;live=0;first=!0;c=new q;c2=new q;d=new W;alpha0=new Float32Array(oO);kind=new Float32Array(oO);rgb=new Float32Array(oO*3);slashes;slashLive=0;sOrigin;sAngles;sMeta;sBody;sEdge;slashAttrs;constructor(){let e=new mp;e.setAttribute(`position`,new so(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let t=(e,t,n)=>{let r=new Ec(new Float32Array(n*4),4);return r.setUsage(St),e.setAttribute(t,r),r};this.a1=t(e,`a1`,oO),this.a2=t(e,`a2`,oO),this.a3=t(e,`a3`,oO),e.instanceCount=0,this.mesh=new cc(e,new nd({uniforms:Y,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 a1; attribute vec4 a2; attribute vec4 a3; varying vec2 vU; varying vec4 vC; flat varying float vK; varying float vAdd;
      void main() {
        vU = position.xy; vC = a2; vK = floor(a3.w); vAdd = (a3.w - vK) * 2.0;
        vec4 mv = viewMatrix * vec4(a1.xyz, 1.0);
        vec2 ax = vec2(1.0, 0.0); float len = 1.0;
        if (vK == 2.0) { vec3 v = mat3(viewMatrix) * a3.xyz; float l = length(v.xy); if (l > 0.01) ax = v.xy / l; len = 1.0 + min(l * 0.55, 7.0); }
        else { float r = a3.x + a3.z; ax = vec2(cos(r), sin(r)); if (vK == 1.0 || vK == 3.0) ax = vec2(1.0, 0.0); }
        mv.xy += (ax * position.x * len + vec2(-ax.y, ax.x) * position.y) * a1.w * 0.5;
        mv.z += 0.12;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying vec2 vU; varying vec4 vC; flat varying float vK; varying float vAdd; ${b5}
      void main() {
        float r = length(vU), a;
        if (vK == 1.0) { vec2 q = abs(vU); a = smoothstep(0.16, 0.0, q.x * q.y * 4.0 + r * r * 0.16) * smoothstep(1.0, 0.6, r); }
        else if (vK == 2.0) a = smoothstep(1.0, 0.0, abs(vU.y)) * smoothstep(1.0, 0.3, abs(vU.x));
        else if (vK == 3.0) a = smoothstep(0.7, 0.88, r) * smoothstep(1.0, 0.92, r);
        else if (vK == 4.0) a = smoothstep(1.0, 0.8, r + abs(vU.y) * 0.8);
        else { float n = texture2D(wlNoise, vU * 0.11 + vC.a * 0.3).g; a = smoothstep(1.0, 0.45, r + (n - 0.5) * 0.7); }
        a *= vC.a;
        // Subtle night lift keeps additive telegraphs and flares unmistakable against dark foliage/sky.
        vec3 lit = vC.rgb * mix(wlAmbSky * 1.4 + wlLightCol * 0.55, vec3(1.9 + 0.45 * wlAir.w), vAdd);
        gl_FragColor = vec4(lit * a, a * (1.0 - vAdd));
      }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=30,this.mesh.name=`Vfx`;let n=new mp,r=new Float32Array(174),i=new Uint16Array(168);for(let e=0;e<=cO;e++){let t=e/cO,n=e*6;r[n]=t,r[n+1]=0,r[n+2]=0,r[n+3]=t,r[n+4]=1,r[n+5]=0}for(let e=0;e<cO;e++){let t=e*2,n=e*6;i[n]=t,i[n+1]=t+1,i[n+2]=t+2,i[n+3]=t+1,i[n+4]=t+3,i[n+5]=t+2}n.setAttribute(`position`,new so(r,3)),n.setIndex(new so(i,1)),this.sOrigin=t(n,`sOrigin`,sO),this.sAngles=t(n,`sAngles`,sO),this.sMeta=t(n,`sMeta`,sO),this.sBody=t(n,`sBody`,sO),this.sEdge=t(n,`sEdge`,sO),this.slashAttrs=[this.sOrigin,this.sAngles,this.sMeta,this.sBody,this.sEdge],n.instanceCount=0,this.slashMesh=new cc(n,new nd({uniforms:Y,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,vertexShader:pO,fragmentShader:mO})),this.slashMesh.frustumCulled=!1,this.slashMesh.renderOrder=31,this.slashMesh.visible=!1,this.slashMesh.name=`VfxSlash`,this.slashes=Array.from({length:sO},()=>({active:!1,ox:0,oy:0,oz:0,radius:1,yaw:0,from:0,to:0,tilt:0,width:.4,age:0,duration:lO,intensity:uO,core:0,bodyR:1,bodyG:1,bodyB:1,edgeR:1,edgeG:1,edgeB:1,heavy:0,slipstream:0}))}emit(e,t,n){let r=n?.scale??1;for(let i of fO[e])for(let e=0;e<i.n;e++){let e=this.cursor;this.cursor=(this.cursor+1)%oO;let a=Math.random()*2-1,o=Math.random()*Math.PI*2,s=Math.sqrt(1-a*a);this.d.set(s*Math.cos(o),a,s*Math.sin(o));let c=i.radius*r*Math.sqrt(Math.random());this.pos.set([t.x+this.d.x*c,t.y+this.d.y*c*.5,t.z+this.d.z*c],e*3),n?.dir&&this.d.multiplyScalar(i.cone*.7).add(n.dir).normalize();let l=hO(...i.speed)*Math.sqrt(r);this.vel.set([this.d.x*l,this.d.y*l+i.up*hO(.6,1.2),this.d.z*l],e*3),this.span[e]=this.life[e]=hO(...i.life),this.size[e]=hO(...i.size)*r,this.phys.set([i.gravity,i.drag,i.grow*r],e*3),this.c.setHex(n?.color??i.colors[Math.floor(Math.random()*i.colors.length)]),this.rgb.set([this.c.r,this.c.g,this.c.b],e*3),this.alpha0[e]=i.alpha,this.kind[e]=i.shape+i.add*.499}this.live=1}slash(e){let t,n=this.slashes[0],r=-1;for(let e=0;e<sO;e++){let i=this.slashes[e];if(!i.active){t=i;break}let a=i.age/i.duration;a>r&&(r=a,n=i)}t||=n;let i=Math.max(0,Math.floor(e.upgrade??0)),a=.4,o=uO,s=1,c=0,l=0xe2f6f8,u=0xf4fdff;i===1?(a=.5,o=uO*1.12,s=1.08,c=.28,l=9630436,u=0xffffff):i>=2&&(a=.6,o=uO*1.25,s=1.15,c=.65,l=6283464,u=0xfff0b5),e.heavy&&(a*=1.25,o*=1.12),this.c.setHex(l),this.c2.setHex(u),e.slipstream&&(this.c.setHex(0xa8fff0),this.c2.setHex(0xffe599),o*=1.15,c+=.25),t.active=!0,t.ox=e.origin.x,t.oy=e.origin.y,t.oz=e.origin.z,t.radius=Math.max(.15,e.radius),t.yaw=e.yaw,t.from=e.from,t.to=e.to,t.tilt=e.tilt??0,t.width=a,t.age=0,t.duration=Math.max(.04,(e.duration??lO)*s),t.intensity=o,t.core=c,t.bodyR=this.c.r,t.bodyG=this.c.g,t.bodyB=this.c.b,t.edgeR=this.c2.r,t.edgeG=this.c2.g,t.edgeB=this.c2.b,t.heavy=+!!e.heavy,t.slipstream=+!!e.slipstream,this.syncSlashes()}syncSlashes(){let e=0;for(let t=0;t<sO;t++){let n=this.slashes[t];n.active&&(this.sOrigin.setXYZW(e,n.ox,n.oy,n.oz,n.radius),this.sAngles.setXYZW(e,n.yaw,n.from,n.to,n.tilt),this.sMeta.setXYZW(e,n.width,Math.min(1,n.age/n.duration),n.intensity,n.core),this.sBody.setXYZW(e,n.bodyR,n.bodyG,n.bodyB,n.heavy),this.sEdge.setXYZW(e,n.edgeR,n.edgeG,n.edgeB,n.slipstream),e++)}if(this.slashLive=e,this.slashMesh.geometry.instanceCount=e,this.slashMesh.visible=e>0,e>0){let t=e*4;for(let e=0;e<this.slashAttrs.length;e++){let n=this.slashAttrs[e];n.clearUpdateRanges(),n.addUpdateRange(0,t),n.needsUpdate=!0}}}updateParticles(e){if(!this.live){this.mesh.visible=this.first,this.first=!1;return}let{pos:t,vel:n,a1:r,a2:i,a3:a}=this,o=0;for(let s=0;s<oO;s++){if(this.life[s]<=0||(this.life[s]-=e,this.life[s]<=0))continue;let c=s*3,l=Math.exp(-this.phys[c+1]*e);n[c]*=l,n[c+1]=n[c+1]*l+this.phys[c]*e,n[c+2]*=l,t[c]+=n[c]*e,t[c+1]+=n[c+1]*e,t[c+2]+=n[c+2]*e;let u=this.life[s]/this.span[s];this.size[s]=Math.max(0,this.size[s]+this.phys[c+2]*e),r.setXYZW(o,t[c],t[c+1],t[c+2],this.size[s]),i.setXYZW(o,this.rgb[c],this.rgb[c+1],this.rgb[c+2],this.alpha0[s]*Math.min(1,u*2)*Math.min(1,(1-u)*8+.3)),a.setXYZW(o,n[c],n[c+1],n[c+2],this.kind[s]),o++}this.live=o,this.mesh.geometry.instanceCount=o,this.mesh.visible=o>0;for(let e of[r,i,a])e.clearUpdateRanges(),e.addUpdateRange(0,o*4),e.needsUpdate=!0}updateSlashes(e){if(this.slashLive){if(e>0)for(let t=0;t<sO;t++){let n=this.slashes[t];n.active&&(n.age+=e,n.age>=n.duration&&(n.active=!1))}this.syncSlashes()}}update(e){this.updateParticles(e),this.updateSlashes(e)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.slashMesh.geometry.dispose(),this.slashMesh.material.dispose()}},_O=[`reed_`,`flower_`,`bush_`,`fern_`,`grass_`];function vO(e,t,n,r,i,a,o,s,c,l,u,d){let f=Math.min(o,c)-u,p=Math.max(o,c)+u,m=Math.min(s,l)-u,h=Math.max(s,l)+u,g=Math.max(0,Math.floor((f-n)/i*t)),_=Math.min(t-1,Math.ceil((p-n)/i*t)),v=Math.max(0,Math.floor((m-r)/a*t)),y=Math.min(t-1,Math.ceil((h-r)/a*t)),b=c-o,x=l-s,S=b*b+x*x,C=S>1e-10?1/S:0,w=u*u,T=1/Math.max(u,1e-4),E=i/t,D=a/t;for(let i=v;i<=y;i++){let a=r+(i+.5)*D,c=i*t;for(let t=g;t<=_;t++){let r=n+(t+.5)*E,i=C>0?((r-o)*b+(a-s)*x)*C:0;i<0?i=0:i>1&&(i=1);let l=r-(o+b*i),u=a-(s+x*i),f=l*l+u*u;if(f>=w)continue;let p=1-Math.sqrt(f)*T,m=Math.round(p*p*(3-2*p)*d*255);m>e[c+t]&&(e[c+t]=m)}}}function yO(e,t,n,r,i){let a=0;for(let o=0;o<t;o++){let s=e[o],c=e[(o+1)%t],l=r?s.y-n:n-s.y,u=r?c.y-n:n-c.y,d=l>=0,f=u>=0;if(d&&i[a++].copy(s),d!==f){let e=l-u,t=Math.abs(e)>1e-6?l/e:.5;i[a++].lerpVectors(s,c,t)}}return a}function bO(e,t,r=256,i=.62){let a=e.waterLevel,o=.35,c=e.size*.5,l=new Map,d=e=>{let n=l.get(e);if(n!==void 0)return n;if(_O.some(t=>e.startsWith(t)))return l.set(e,null),null;let r=t(e)?.[0];if(!r?.length)return l.set(e,null),null;let i=r.filter(e=>!e.material.name.startsWith(`M_Leaf`));if(!i.length)return l.set(e,null),null;let a=new ha,o=new W;for(let e of i){let t=e.geometry.getAttribute(`position`);if(t)for(let n=0;n<t.count;n++)o.fromBufferAttribute(t,n).applyMatrix4(e.matrix),a.expandByPoint(o)}let s=a.isEmpty()?null:{box:a,parts:i};return l.set(e,s),s},f=new K,p=new K,m=new W,h=new xn,g=new W,_=new ha,v=new W,y=new W,b=new W,x=[new W,new W,new W],S=Array.from({length:8},()=>new W),C=Array.from({length:8},()=>new W),w=Array.from({length:8},()=>new W),T=[],E=[],D=[],k=[],A=[],j=1/0,M=-1/0,N=1/0,P=-1/0,F=(e,t,n,r,i)=>{T.push(e),E.push(t),D.push(n),k.push(r),A.push(i),e<j&&(j=e),e>M&&(M=e),n<j&&(j=n),n>M&&(M=n),t<N&&(N=t),t>P&&(P=t),r<N&&(N=r),r>P&&(P=r)};for(let t of e.placements){if(Math.abs(t.p[0])>c||Math.abs(t.p[2])>c)continue;let e=d(t.asset);if(e&&(m.fromArray(t.p),h.fromArray(t.r),g.setScalar(t.s),f.compose(m,h,g),_.copy(e.box).applyMatrix4(f),!(_.min.y>a+o||_.max.y<a-o)))for(let t of e.parts){let e=t.geometry.getAttribute(`position`);if(!e)continue;p.multiplyMatrices(f,t.matrix);let n=t.geometry.getIndex(),r=Math.floor(n?n.count/3:e.count/3);for(let t=0;t<r;t++){let r=n?n.getX(t*3):t*3,i=n?n.getX(t*3+1):t*3+1,s=n?n.getX(t*3+2):t*3+2;v.fromBufferAttribute(e,r).applyMatrix4(p),y.fromBufferAttribute(e,i).applyMatrix4(p),b.fromBufferAttribute(e,s).applyMatrix4(p);let c=Math.min(v.y,y.y,b.y),l=Math.max(v.y,y.y,b.y);if(c>a+o||l<a-o)continue;let u=0,d=[[v,y],[y,b],[b,v]];for(let[e,t]of d){let n=e.y-a,r=t.y-a;if(n<=0&&r>=0||n>=0&&r<=0){let i=r-n,a=Math.abs(i)>1e-5?-n/i:.5;if(x[u++].lerpVectors(e,t,a),u===3)break}}if(u>=2){if(Math.abs(v.y-a)<.001&&Math.abs(y.y-a)<.001&&Math.abs(b.y-a)<.001)F(v.x,v.z,y.x,y.z,1),F(y.x,y.z,b.x,b.z,1),F(b.x,b.z,v.x,v.z,1);else{let e=x[0],t=x[1];u===3&&e.distanceToSquared(t)<1e-8&&(t=x[2]),F(e.x,e.z,t.x,t.z,1)}}else{S[0].copy(v),S[1].copy(y),S[2].copy(b);let e=yO(S,3,a-o,!0,C);if(e<2)continue;let t=yO(C,e,a+o,!1,w);if(t<2)continue;for(let e=0;e<t;e++){let n=w[e],r=w[(e+1)%t],i=Math.abs((n.y+r.y)*.5-a),s=1-bn.smoothstep(i,.22,o);s>.02&&F(n.x,n.z,r.x,r.z,s)}}}}}if(!T.length){let e=new Uint8Array(1),t=new Sc(e,1,1,O,u);return t.needsUpdate=!0,{texture:t,data:e,resolution:1,bounds:new dr(0,0,0,0)}}let I=i+1.5;j-=I,M+=I,N-=I,P+=I;let ee=Math.max(4,M-j),te=Math.max(4,P-N),ne=new Uint8Array(r*r);for(let e=0;e<T.length;e++)vO(ne,r,j,N,ee,te,T[e],E[e],D[e],k[e],i,A[e]);let re=new Sc(ne,r,r,O,u);return re.magFilter=s,re.minFilter=s,re.wrapS=n,re.wrapT=n,re.needsUpdate=!0,{texture:re,data:ne,resolution:r,bounds:new dr(j,N,1/ee,1/te)}}function xO(){let e=new Uint8Array(1),t=new Sc(e,1,1,O,u);return t.needsUpdate=!0,{texture:t,data:e,resolution:1,bounds:new dr(0,0,0,0)}}var SO=`
varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,CO=`
varying vec3 vW;
uniform highp sampler2D uObstacleFoam;
uniform vec4 uObsBounds; // minX, minZ, invSpanX, invSpanZ
${b5}${x5}${S5}${e7}
// Each layer is turned by a different angle, so no two repeat along the same lines.
vec2 turn(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
void main() {
  vec2 xz = vW.xz;
  float depth = wlWorld.z - wlHeightAt(xz);
  if (depth < -0.6) discard;
  vec3 toCam = cameraPosition - vW;
  float dist = length(toCam);
  vec3 v = toCam / dist;
  float t = wlTime;
  vec2 wd = wlWind.xy;
  float calm = 1.0 - smoothstep(40.0, 420.0, dist);
  // Slow, wide bends keep the texture from lining up with itself.
  vec2 warp = (texture2D(wlNoise, turn(xz, 0.4) * 0.0037).rg - 0.5) * 26.0;
  vec2 q = xz + warp;
  vec4 a = texture2D(wlNoise, turn(q, 0.63) * 0.031 + wd * t * 0.012);
  vec4 b = texture2D(wlNoise, turn(q, 2.17) * 0.0817 - wd.yx * t * 0.017);
  vec4 c4 = texture2D(wlNoise, turn(xz, 1.31) * 0.229 + vec2(-0.03, 0.02) * t);
  vec4 wide = texture2D(wlNoise, turn(q, 1.02) * 0.0071 + wd * t * 0.002);
  float ripples = 1.0 - smoothstep(35.0, 330.0, dist), swell = 1.0 - smoothstep(180.0, 1000.0, dist);
  vec2 s = ((a.rg - 0.5) * 0.5 + (b.rg - 0.5) * 0.35) * ripples + (c4.rg - 0.5) * 0.22 * calm + (wide.rg - 0.5) * 0.34 * swell;
  vec3 n = normalize(vec3(s.x, 1.55 + dist * 0.004, s.y));
  float fres = 0.03 + 0.97 * pow(1.0 - max(dot(n, v), 0.0), 4.2);

  vec3 shallow = vec3(0.12, 0.52, 0.48), mid = vec3(0.035, 0.29, 0.37), deep = vec3(0.012, 0.115, 0.215);
  vec3 body = mix(shallow, mid, smoothstep(0.2, 3.2, depth));
  body = mix(body, deep, smoothstep(2.5, 12.0, depth));
  float lum = dot(wlAmbSky, vec3(0.33)) * 0.75 + dot(wlLightCol, vec3(0.33)) * 0.36;
  body *= lum * 1.9;

  // Wind lanes: the only variation left far out.
  float lane = texture2D(wlNoise, turn(xz, 0.9) * vec2(0.0011, 0.0029) + 0.13).r * 0.6 + texture2D(wlNoise, turn(xz, 2.6) * vec2(0.00043, 0.0013)).g * 0.4;
  body *= 0.86 + 0.3 * smoothstep(0.3, 0.7, lane);

  vec3 r = reflect(-v, n);
  r.y = abs(r.y);
  vec3 sky = wlSkyBase(normalize(r));
  vec3 col = mix(body, sky, fres * 0.86);

  // Stylised glitter: a few bright, crisp dabs under the sun.
  vec4 g1 = texture2D(wlNoise, xz * vec2(0.9, 0.5) + vec2(0.05, 0.03) * t);
  vec4 g2 = texture2D(wlNoise, xz * vec2(0.6, 1.1) - vec2(0.03, 0.06) * t);
  float sp = pow(max(dot(normalize(r + vec3(g1.r - 0.5, 0.0, g2.r - 0.5) * 0.25), wlLightDir), 0.0), 60.0);
  col += wlLightCol * smoothstep(0.62, 0.7, g1.g * g2.g * 1.5 + sp * 0.42) * smoothstep(0.08, 0.3, sp) * 1.5 * (0.35 + 0.65 * calm);
  // Drawn wave crests: thin light lines that thin out with distance.
  float crest = smoothstep(0.045, 0.0, abs(b.r * 0.6 + c4.g * 0.4 - 0.52)) * smoothstep(0.5, 0.62, a.g);
  col += (wlAmbSky * 0.35 + wlLightCol * 0.1) * crest * calm * 0.55;

  // Shoreline foam: a lapping edge and a broken line outside it.
  float wob = b.g * 0.55 + c4.g * 0.25;
  float lap = sin(t * 0.9 + a.r * 9.0) * 0.12;
  float edge = 1.0 - smoothstep(0.02, 0.3, depth + lap - wob * 0.35);
  float line = smoothstep(0.06, 0.0, abs(depth - 0.75 - lap * 1.6 + (wob - 0.4) * 0.8) - 0.03) * step(0.42, c4.r);
  float foam = clamp(edge + line * 0.55, 0.0, 1.0) * (0.35 + 0.65 * calm);

  // Narrow, broken obstacle collar around individual bridge pilings (high-res local mask).
  if (uObsBounds.z > 0.0) {
    vec2 obsUv = (xz - uObsBounds.xy) * uObsBounds.zw;
    if (obsUv.x > 0.0 && obsUv.x < 1.0 && obsUv.y > 0.0 && obsUv.y < 1.0) {
      float obs = texture2D(uObstacleFoam, obsUv).r;
      if (obs > 0.05) {
        // Tight broken collar clinging right against each piling, leaving clean water between piers.
        float obsCollar = smoothstep(0.58, 0.88, obs + (wob - 0.42) * 0.26 - lap * 0.35) * smoothstep(0.22, 0.48, c4.r + obs * 0.35);
        float obsWave = smoothstep(0.07, 0.0, abs(obs - 0.36 + lap * 0.35 + (wob - 0.4) * 0.16) - 0.02) * step(0.46, c4.r);
        float obsFoam = clamp(obsCollar * 0.82 + obsWave * 0.55, 0.0, 1.0) * (0.35 + 0.65 * calm);
        foam = max(foam, obsFoam);
      }
    }
  }

  // Ring around the player.
  float pd = distance(xz, wlFocus.xz);
  float swim = 1.0 - smoothstep(0.2, 0.6, abs(wlFocus.y + 1.0 - wlWorld.z) - 0.6);
  foam = max(foam, swim * smoothstep(0.1, 0.03, abs(fract(pd * 0.8 - t * 0.7) - 0.5) - 0.02) * (1.0 - smoothstep(0.5, 2.2, pd)) * 0.5);
  col = mix(col, (wlAmbSky * 1.1 + wlLightCol * 0.55), foam * 0.85);

  float alpha = mix(0.35, 0.965, smoothstep(0.0, 3.2, depth));
  alpha = max(max(alpha, fres), foam * 0.9) * smoothstep(-0.05, 0.1, depth + lap * 0.4 + 0.05);
  gl_FragColor = vec4(wlDither(wlFog(col, vW)), alpha);
}`,wO=class{level;mesh;obstacleMask;ownsMask;constructor(e,t){this.level=e,this.ownsMask=!t,this.obstacleMask=t??xO();let n=new _u(6e3,6e3,1,1);n.rotateX(-Math.PI/2),this.mesh=new cc(n,new nd({vertexShader:SO,fragmentShader:CO,uniforms:{...Y,uObstacleFoam:{value:this.obstacleMask.texture},uObsBounds:{value:this.obstacleMask.bounds}},transparent:!0,depthWrite:!1,side:2})),this.mesh.name=`Water`,this.mesh.renderOrder=10,this.mesh.frustumCulled=!1,this.mesh.position.y=e}update(e){this.mesh.position.set(e.position.x,this.level,e.position.z)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.ownsMask&&this.obstacleMask.texture.dispose()}};function TO(e){return e>6?19:e>2.5?11.5:5.5}function EO(e){return e>6?16:e>2.5?9.5:4.5}function ek(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var tk={hut:4.1,camp_tent:2.6,skygate:6.2,beacon:2.2,palisade:1.7,cliff_a:4.2,cliff_b:4.2,rock_a:2,rock_b:1.7,rock_c:1.9,ruin_wall:2.2,ruin_arch:2.4,ruin_pillar:1.4,ruin_pillar_broken:1.4,log_a:1.4,crate:1.15,barrel:1,chest:1.1,campfire:1.4,signpost:.7,tree_oak_a:.85,tree_oak_b:.8,tree_pine_a:.72,tree_pine_b:.72,tree_birch_a:.52,wind_shrine:18.8,wind_shrine_leaf:13.5,wind_shrine_high:18.8},nk=[[`wind_shrine`,12,124],[`wind_shrine_leaf`,-194,-5],[`wind_shrine_high`,270,-162]].map(([e,t,n])=>({asset:e,p:[t,0,n],r:[0,0,0,1],s:1})),rk=16,ik=class{cells=new Map;constructor(e){if(e)for(let t of e){let e=tk[t.asset];if(!e)continue;let n=e*Math.max(.5,t.s),r={x:t.p[0],z:t.p[2],r:n},i=Math.floor((r.x-n)/rk),a=Math.floor((r.x+n)/rk),o=Math.floor((r.z-n)/rk),s=Math.floor((r.z+n)/rk);for(let e=i;e<=a;e++)for(let t=o;t<=s;t++){let n=e*65536+t,i=this.cells.get(n);i?i.push(r):this.cells.set(n,[r])}}}blocked(e,t,n=.45,r=1e9,i=1e9){let a=this.cells.get(Math.floor(e/rk)*65536+Math.floor(t/rk));if(!a)return!1;for(let o=0;o<a.length;o++){let s=a[o];if((s.x-r)**2+(s.z-i)**2<1)continue;let c=s.r+n,l=e-s.x,u=t-s.z;if(l*l+u*u<c*c)return!0}return!1}steerAway(e,t,n,r,i=1e9,a=1e9){r.set(0,0);let o=this.cells.get(Math.floor(e/rk)*65536+Math.floor(t/rk));if(!o)return!1;let s=!1;for(let c=0;c<o.length;c++){let l=o[c];if((l.x-i)**2+(l.z-a)**2<1)continue;let u=e-l.x,d=t-l.z,f=l.r+n,p=u*u+d*d;if(p<f*f){let e=Math.sqrt(p),t=(f-e)/f;r.x+=(e>1e-4?u/e:1)*t,r.y+=(e>1e-4?d/e:0)*t,s=!0}}return s}},ak=new W(0,1,0),ok=new xn;function sk(e,t,n){return n.setFromUnitVectors(ak,e),ok.setFromAxisAngle(ak,t),n.multiply(ok)}function ck(e){let t=e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function lk(){let e=new To;return e.setAttribute(`position`,new so(new Float32Array([0,0,.2,-.1,.1,-.1,.1,.1,-.1]),3)),e.setAttribute(`normal`,new so(new Float32Array([0,1,0,0,1,0,0,1,0]),3)),e.setAttribute(`color`,new so(new Float32Array([1,1,1,1,1,1,1,1,1]),3)),e.setAttribute(`uv`,new so(new Float32Array([0,0,.4,1,.6,1]),2)),e.setIndex([0,1,2]),e}function uk(e){let t=e.lodsOf?.(e.asset)?.[0]?.[0],n=t?t.geometry.clone():lk();t&&!t.matrix.equals(new K)&&n.applyMatrix4(t.matrix),n.getAttribute(`uv`)||n.setAttribute(`uv`,new so(new Float32Array(n.getAttribute(`position`).count*2),2));let r=new Ec(new Float32Array(e.maxCount*4),4).setUsage(St),i=new Ec(new Float32Array(e.maxCount).fill(1),1).setUsage(St),a;n.setAttribute(`aAnim`,r),n.setAttribute(`aFade`,i),e.tint&&(a=new Ec(new Float32Array(e.maxCount*3).fill(1),3).setUsage(St),n.setAttribute(`aTint`,a));let o=o7(new od({vertexColors:!0,side:e.doubleSide?2:0,transparent:e.transparent??!1,depthWrite:e.depthWrite??!0,depthTest:e.depthTest??!0}),{key:`wl-${e.asset}`,fade:e.fade??!0,vertexPars:e.vertexPars,vertexNormal:e.vertexNormal,vertexBegin:e.vertexBegin,fragmentPars:e.fragmentPars,albedo:e.albedo}),s=new sl(n,o,e.maxCount);s.instanceMatrix.setUsage(St),s.name=e.name,s.frustumCulled=!1,s.visible=!1,s.count=0,s.receiveShadow=e.receiveShadow??!0,s.castShadow=e.castShadow??!1,e.renderOrder!==void 0&&(s.renderOrder=e.renderOrder);let c=null;return s.castShadow&&(c=s7(new sd({depthPacking:ht,side:e.doubleSide?2:0}),{key:`wl-${e.asset}`,vertexPars:e.vertexPars,vertexBegin:e.vertexBegin}),s.customDepthMaterial=c,function(e){e.onBeforeShadow=(e,t,n,r,i)=>{y5(r)||i.setDrawRange(0,-1)},e.onAfterShadow=(e,t,n,r,i)=>{i.setDrawRange(0,1/0)}}(s)),{mesh:s,anim:r,fade:i,tint:a,dispose(){n.dispose(),o.dispose(),c?.dispose(),s.dispose()}}}var dk=30,fk=102,pk=11.2,mk=8.8,hk=1.75,gk=[{id:`sunrest_meadow`,x:-20,z:170,perch:!0},{id:`sunrest_ridge`,x:52,z:192,perch:!1},{id:`lake_shore`,x:136,z:95,perch:!0},{id:`bridge_gorge`,x:12,z:-92,perch:!1},{id:`woods_glade`,x:-210,z:-25,perch:!0}],_k=`
attribute vec4 aAnim; // x: flapPhase, y: flapAmp, z: wingFold (0 open, 1 neatly folded perched), w: peckPhase
attribute vec3 aTint;
varying vec3 vBirdTint;
vec2 wlRot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
`,vk=`
vec3 transformed = vec3(position);
vBirdTint = aTint;
float part = uv.x * 5.0;
float w = 1.0 - uv.y;
float flap = sin(aAnim.x) * aAnim.y;
float fold = aAnim.z;

// Perched head look & gentle pecking bob.
if (part > 0.5 && part < 1.5 && fold > 0.2) {
  float peck = pow(max(0.0, sin(aAnim.w)), 6.0) * 0.45 * fold;
  vec2 hp = transformed.yz - vec2(0.14, 0.04);
  transformed.yz = vec2(0.14, 0.04) + wlRot2(hp, peck);
}

// Sculpted 3D wings: fold neatly flush against flanks when perched, beat gracefully in flight!
if (part > 1.5 && part < 3.5) {
  float side = part < 2.5 ? -1.0 : 1.0;
  vec3 sh = vec3(side * 0.052, 0.135, 0.022);
  vec3 rel = transformed - sh;
  // Flying beat around shoulder Z axis.
  float beat = side * flap * 0.68 * (1.0 - fold);
  rel.xy = wlRot2(rel.xy, beat);
  // Perched fold: sweep wing tip smoothly backward along -Z and tuck snug against the flanks/rump.
  if (fold > 0.01) {
    rel.xz = wlRot2(rel.xz, -side * fold * 1.55);
    rel.xy = wlRot2(rel.xy, -side * fold * 0.34);
    rel.x *= mix(1.0, 0.22, fold);
    rel.z *= mix(1.0, 0.58, fold);
    rel.x -= side * fold * 0.018 * w;
    rel.y -= fold * 0.028 * w;
  }
  transformed = sh + rel;
}

// Tuck legs slightly under belly in flight.
if (part > 4.5 && fold < 0.8) {
  float tuck = 1.0 - fold;
  transformed.y += tuck * 0.055;
  transformed.z -= tuck * 0.04;
}
`,yk=new W,bk=new K,xk=new W,Sk=new xn,Ck=new Tr(0,0,0,`YXZ`),wk=new W,Tk=class{field;waterLevel;bundle;flocks=[];constructor(e,t,n,r){this.field=e,this.waterLevel=t,this.bundle=uk({name:`WildlifeBirds`,asset:`bird`,maxCount:dk,lodsOf:r,vertexPars:_k,vertexBegin:vk,fragmentPars:`varying vec3 vBirdTint;`,albedo:`diffuseColor.rgb *= vBirdTint;`,castShadow:!0,receiveShadow:!0,tint:!0,fade:!0});for(let e of gk){let r=Math.max(this.field.heightAt(e.x,e.z),t+.5),i=[];for(let a=0;a<6;a++){let o=a/6*Math.PI*2+n()*.6,s=1.1+n()*2.4,c=Math.cos(o)*s,l=Math.sin(o)*s,u=this.field.heightAt(e.x+c,e.z+l);u<=t+.35&&(c*=.2,l*=.2,u=Math.max(this.field.heightAt(e.x+c,e.z+l),t+.4));let d=9+n()*7.5,f=10+n()*7.5,p=e.perch?e.x+c:e.x+Math.cos(o)*d,m=e.perch?e.z+l:e.z+Math.sin(o)*d,h=e.perch?u:r+f,g=n()*Math.PI*2,_=e.perch?0:6.8;i.push({x:p,y:h,z:m,vx:Math.sin(g)*_,vy:0,vz:Math.cos(g)*_,yaw:g,pitch:0,roll:0,perchDx:c,perchDz:l,orbitAngle:o,orbitR:d,orbitYOff:f,flapPhase:n()*Math.PI*2,flapAmp:e.perch?0:.65,wingFold:+!!e.perch,peckPhase:n()*Math.PI*2,scale:.95+n()*.25,tint:n()})}this.flocks.push({id:e.id,homeX:e.x,homeY:r,homeZ:e.z,prefersPerch:e.perch,state:e.perch?`perched`:`circling`,timer:0,birds:i})}}get mesh(){return this.bundle.mesh}flockState(e){return this.flocks.find(t=>t.id===e)?.state}allBirds(){let e=[];for(let t of this.flocks)e.push(...t.birds);return e}update(e,t,n,r,i,a,o,s){let c=(1-bn.smoothstep(o,.55,.8))*(1-bn.smoothstep(s,.45,.7)),l=TO(r),u=this.waterLevel,d=0;for(let o of this.flocks){let s=n.x-o.homeX,f=n.y-o.homeY,p=n.z-o.homeZ,m=Math.hypot(s,f,p);if(o.state===`perched`){if(m<l&&c>.05){o.state=`scatter`,o.timer=5.5;let e=Math.atan2(-s,-p);for(let t of o.birds){let n=e+(t.tint-.5)*.85,r=6.5+t.tint*2;t.vx=Math.sin(n)*r,t.vz=Math.cos(n)*r,t.vy=3.8+t.tint*1.4;let i=Math.hypot(t.vx,t.vy,t.vz);if(i>11.2){let e=pk/i;t.vx*=e,t.vy*=e,t.vz*=e}t.yaw=n}}}else o.state===`scatter`?(o.timer-=i,o.timer<=0&&(o.state=`circling`,o.timer=16)):o.prefersPerch&&(r>6&&m<l?o.timer=Math.max(o.timer,8):(o.timer-=i,o.timer<=0&&m>28&&(o.state=`perched`)));let h=(o.homeX-e.position.x)**2+(o.homeZ-e.position.z)**2,g=c>.01&&h<157**2;for(let n of o.birds){if(i>0){if(o.state===`perched`){let e=o.homeX+n.perchDx,t=o.homeZ+n.perchDz,r=Math.max(this.field.heightAt(e,t),u+.35),a=e-n.x,s=r-n.y,c=t-n.z,l=Math.hypot(a,s,c);if(l>.25){let e=Math.hypot(a,c),t=ck((e>1e-4?Math.atan2(a,c):n.yaw)-n.yaw);n.yaw=ck(n.yaw+Math.sign(t)*Math.min(Math.abs(t),hk*i));let o=.45+.55*Math.max(0,Math.cos(t)),s=Math.min(mk,Math.max(.3,e*1.2)*o),l=Math.min(s,e/Math.max(i,.001));n.vx=Math.sin(n.yaw)*l,n.vz=Math.cos(n.yaw)*l,n.vy=bn.clamp((r-n.y)*1.6,-4,4);let u=Math.hypot(n.vx,n.vy,n.vz);if(u>8.8){let e=mk/u;n.vx*=e,n.vy*=e,n.vz*=e}n.x+=n.vx*i,n.y=Math.max(this.field.heightAt(n.x,n.z),n.y+n.vy*i),n.z+=n.vz*i,n.pitch=-Math.atan2(n.vy,Math.max(1,Math.hypot(n.vx,n.vz)))*.5,n.roll=bn.clamp(-t*.5,-.4,.4),n.wingFold+=(0-n.wingFold)*Math.min(1,i*6),n.flapAmp+=(.55-n.flapAmp)*Math.min(1,i*5),n.flapPhase+=i*10.5}else{if(l>.015){let e=Math.min(l,Math.max(.45,l*4)*i)/l;n.x+=a*e,n.y+=s*e,n.z+=c*e}else n.x=e,n.y=r,n.z=t;n.vx=n.vy=n.vz=0,n.pitch*=Math.exp(-i*8),n.roll*=Math.exp(-i*8),n.wingFold+=(1-n.wingFold)*Math.min(1,i*7),n.flapAmp+=(0-n.flapAmp)*Math.min(1,i*8),n.peckPhase+=i*(1.2+n.tint*.8)}}else if(o.state===`scatter`){let e=Math.max(this.field.heightAt(n.x,n.z),u),t=n.y<e+2.5?4.2:2;n.vy+=(t-n.vy)*Math.min(1,i*3.2);let r=Math.hypot(n.vx,n.vy,n.vz);if(r>11.2){let e=pk/r;n.vx*=e,n.vy*=e,n.vz*=e}n.x+=n.vx*i,n.y+=n.vy*i,n.z+=n.vz*i;let o=this.field.heightAt(n.x,n.z)+.05;n.y<o&&(n.y=o,n.vy<1.5&&(n.vy=1.5)),n.yaw=Math.atan2(n.vx,n.vz),n.pitch=-Math.atan2(n.vy,Math.max(1,Math.hypot(n.vx,n.vz)))*.65,n.roll=Math.sin(a*2.2+n.tint*6)*.3,n.wingFold+=(0-n.wingFold)*Math.min(1,i*12),n.flapAmp+=(1-n.flapAmp)*Math.min(1,i*10),n.flapPhase+=i*16}else{n.orbitAngle+=(.36+n.tint*.14)*i;let e=o.homeX+Math.cos(n.orbitAngle)*n.orbitR,t=o.homeZ+Math.sin(n.orbitAngle)*n.orbitR,r=Math.max(this.field.heightAt(n.x,n.z),u),s=r+2.5,c=Math.max(o.homeY,r)+n.orbitYOff+Math.sin(n.orbitAngle*2+n.tint*5)*1.2,l=ck(Math.atan2(e-n.x,t-n.z)-n.yaw),d=hk*i,f=Math.sign(l)*Math.min(Math.abs(l),d);n.yaw=ck(n.yaw+f);let p=6.8+n.tint*1.6,m=Math.hypot(n.vx,n.vz),h=bn.clamp(m+(p-m)*Math.min(1,i*2.5),4.5,mk);n.vx=Math.sin(n.yaw)*h,n.vz=Math.cos(n.yaw)*h;let g=n.y<s?bn.clamp((s+1.5-n.y)*1.6,1.5,4.2):bn.clamp((c-n.y)*.9,-3.2,3.2);n.vy+=(g-n.vy)*Math.min(1,i*4);let _=Math.hypot(n.vx,n.vy,n.vz);if(_>8.8){let e=mk/_;n.vx*=e,n.vy*=e,n.vz*=e}n.x+=n.vx*i,n.y+=n.vy*i,n.z+=n.vz*i;let v=this.field.heightAt(n.x,n.z)+.05;n.y<v&&(n.y=v,n.vy<1.5&&(n.vy=1.5)),n.pitch=-Math.atan2(n.vy,Math.max(1,Math.hypot(n.vx,n.vz)))*.55;let y=bn.clamp(-l*.55,-.45,.45);n.roll+=(y-n.roll)*Math.min(1,i*4),n.wingFold+=(0-n.wingFold)*Math.min(1,i*8);let b=Math.sin(a*.9+n.tint*12)>.15?.72:.12;n.flapAmp+=(b-n.flapAmp)*Math.min(1,i*3.5),n.flapPhase+=i*(b>.4?10:2)}}if(!g||d>=dk)continue;let r=Math.hypot(n.x-e.position.x,n.y-e.position.y,n.z-e.position.z);if(r>fk||(yk.set(n.x,n.y+.15,n.z),!t.containsPoint(yk)))continue;let s=c*(1-bn.smoothstep(r,fk*.75,fk));if(s<.03)continue;xk.set(n.x,n.y,n.z),Ck.set(n.pitch,n.yaw,n.roll,`YXZ`),Sk.setFromEuler(Ck),wk.setScalar(n.scale),bk.compose(xk,Sk,wk),this.bundle.mesh.setMatrixAt(d,bk);let l=this.bundle.anim.array;l[d*4]=n.flapPhase,l[d*4+1]=n.flapAmp,l[d*4+2]=n.wingFold,l[d*4+3]=n.peckPhase;let f=this.bundle.tint.array;f[d*3]=.88+n.tint*.24,f[d*3+1]=.92+n.tint*.14,f[d*3+2]=1.06-n.tint*.22,this.bundle.fade.array[d]=s,d++}}let f=this.bundle.mesh;f.count=d,f.visible=d>0,d>0&&(f.instanceMatrix.needsUpdate=!0,this.bundle.anim.needsUpdate=!0,this.bundle.tint.needsUpdate=!0,this.bundle.fade.needsUpdate=!0)}dispose(){this.bundle.dispose()}},Ek=72,eA=88,tA=[[-235,-35],[-275,-15],[-310,15],[-215,12],[-258,-62],[-192,-32]],nA=`
attribute vec3 aPos;
attribute vec3 aMeta; // x: size, y: glow01, z: hueShift
varying vec2 vUv;
varying float vGlow;
varying float vHue;
varying vec3 vW;
void main() {
  vec4 mv = viewMatrix * vec4(aPos, 1.0);
  mv.xy += position.xy * aMeta.x;
  vUv = position.xy;
  vGlow = aMeta.y;
  vHue = aMeta.z;
  vW = aPos;
  gl_Position = projectionMatrix * mv;
}`,rA=`
varying vec2 vUv;
varying float vGlow;
varying float vHue;
varying vec3 vW;
${b5}${S5}
void main() {
  float r = length(vUv);
  float core = smoothstep(0.45, 0.0, r);
  float halo = smoothstep(1.0, 0.12, r) * 0.52;
  float a = (core + halo) * vGlow;
  if (a < 0.01) discard;
  vec3 warm = mix(vec3(1.0, 0.80, 0.24), vec3(1.0, 0.58, 0.14), vHue);
  vec3 col = mix(warm, vec3(1.0, 0.96, 0.76), core * 0.72) * 1.45;
  gl_FragColor = vec4(col * a, a);
}`,iA=new W,aA=class{mesh;fireflies=[];posBuf=new Float32Array(216);metaBuf=new Float32Array(216);constructor(e,t,n){for(let[r,i]of tA)for(let a=0;a<12;a++){let a=n()*Math.PI*2,o=1.2+n()*9.5,s=r+Math.cos(a)*o,c=i+Math.sin(a)*o,l=Math.max(e.heightAt(s,c),t)+.75+n()*3.1;this.fireflies.push({clusterX:r,clusterZ:i,baseX:s,baseY:l,baseZ:c,phase:n()*Math.PI*2,blinkRate:.8+n()*1.1,blinkOff:n()*Math.PI*2,hue:n(),size:.22+n()*.13})}let r=new mp;r.setAttribute(`position`,new so(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute(`aPos`,new Ec(this.posBuf,3).setUsage(St)),r.setAttribute(`aMeta`,new Ec(this.metaBuf,3).setUsage(St)),r.instanceCount=0,this.mesh=new cc(r,new nd({uniforms:Y,vertexShader:nA,fragmentShader:rA,transparent:!0,depthWrite:!1,blending:2})),this.mesh.name=`WildlifeFireflies`,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=19}update(e,t,n,r,i){let a=bn.smoothstep(r,.14,.55)*(1-i*.72);if(a<.01){this.mesh.visible=!1;return}let o=0;for(let r of this.fireflies){let i=r.clusterX-e.position.x,s=r.clusterZ-e.position.z;if(i*i+s*s>102**2)continue;let c=r.baseX+Math.sin(n*.65+r.phase)*.85,l=r.baseY+Math.sin(n*.92+r.phase*1.3)*.45,u=r.baseZ+Math.cos(n*.58+r.phase*.9)*.85,d=Math.hypot(c-e.position.x,l-e.position.y,u-e.position.z);if(d>eA||o>=Ek||(iA.set(c,l,u),!t.containsPoint(iA)))continue;let f=.25+.75*(.5+.5*Math.sin(n*r.blinkRate+r.blinkOff))**2,p=1-bn.smoothstep(d,eA*.68,eA),m=a*f*p;m<.02||(this.posBuf[o*3]=c,this.posBuf[o*3+1]=l,this.posBuf[o*3+2]=u,this.metaBuf[o*3]=r.size*(.8+.35*f),this.metaBuf[o*3+1]=m,this.metaBuf[o*3+2]=r.hue,o++)}if(this.mesh.visible=o>0,o>0){let e=this.mesh.geometry;e.instanceCount=o,e.getAttribute(`aPos`).needsUpdate=!0,e.getAttribute(`aMeta`).needsUpdate=!0}}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},oA=26,sA=70,cA={time:.9,height:.85,from:6,to:48,wait:[2.5,7],rush:3.2},lA=`
attribute vec4 aAnim; // x: swimPhase, y: swimAmp, z: unused, w: unused
attribute float aFade;
varying float vFishFade;
`,uA=`
vec3 transformed = vec3(position);
vFishFade = aFade;
float t = 1.0 - uv.y;
transformed.x += sin(aAnim.x - t * 5.0) * (0.065 * t * t) * aAnim.y;
`,dA=`
varying float vFishFade;
`,fA=`
float subDepth = max(0.0, wlWorld.z - vWPos.y);
float backMask = smoothstep(-0.1, 0.65, wlN.y);
float flankMask = 1.0 - smoothstep(0.15, 0.72, abs(wlN.y));
// Blend sculpted fish vertex color with a dark indigo-slate dorsal back and subtle silver-gold flank shimmer.
vec3 dorsal = vec3(0.025, 0.068, 0.135);
vec3 baseCol = mix(diffuseColor.rgb * 0.78, dorsal, backMask * 0.65);
float glint = pow(max(dot(reflect(-wlV, wlN), wlLightDir), 0.0), 6.0);
baseCol += vec3(0.56, 0.52, 0.38) * flankMask * (0.16 + 0.42 * glint);
// Tint with the lake's deep teal-blue water column so fish read authentically submerged from 3 m to 15+ m.
vec3 lakeTint = vec3(0.032, 0.25, 0.34);
float tintAmt = clamp(0.22 + subDepth * 0.40, 0.22, 0.52);
diffuseColor.rgb = mix(baseCol, lakeTint * (0.52 + 0.48 * dot(baseCol, vec3(0.333))), tintAmt);
wlRim = 0.20;
// Depth-attenuated translucency (~0.55..0.74) with grazing-angle Fresnel fade so steep/overlook views stay crisp
// while flat swimming angles fade gently behind water reflections, plus distance/dusk fade via aFade.
float depthAlpha = mix(0.74, 0.55, smoothstep(0.18, 0.65, subDepth));
float viewAngle = mix(0.3, 1.0, smoothstep(0.12, 0.58, max(wlV.y, 0.0)));
diffuseColor.a = depthAlpha * viewAngle * vFishFade;
// Out of the water there is nothing in between: solid, in its own colours and wet.
float inAir = smoothstep(0.0, 0.08, vWPos.y - wlWorld.z);
diffuseColor.rgb = mix(diffuseColor.rgb, baseCol * 1.25 + vec3(0.10) * flankMask, inAir);
diffuseColor.a = mix(diffuseColor.a, vFishFade, inAir);
`,pA=new W,mA=new K,hA=new W,gA=new xn,_A=new W,vA=new W(0,1,0),yA=new W(1,0,0),bA=new xn,xA=class{field;waterLevel;rand;bundle;fishes=[];leaper=null;leapTime=0;wait=cA.wait[0];onSplash=null;constructor(e,t,n,r){this.field=e,this.waterLevel=t,this.rand=n,this.bundle=uk({name:`WildlifeFish`,asset:`fish`,maxCount:oA,lodsOf:r,vertexPars:lA,vertexBegin:uA,fragmentPars:dA,albedo:fA,castShadow:!1,receiveShadow:!1,fade:!1,transparent:!0,depthWrite:!1,depthTest:!0,renderOrder:11});let i=[];for(let e=0;e<360&&i.length<18;e++){let e=148+n()*140,r=25+n()*135;this.field.heightAt(e,r)<=t-1.35&&i.push([e,r,3+n()*3.5,2.5+n()*3])}for(let[e,r]of[[12,-92],[18,-90],[2,-91],[-18,-88],[-45,-96],[42,-88],[68,-78],[108,-56]]){if(i.length>=oA)break;this.field.heightAt(e,r)<=t-1.2&&i.push([e,r,2.2+n()*2,1.4+n()*1.6])}for(let[e,r,a,o]of i){let i=this.field.heightAt(e,r),s=.22+n()*.24;this.fishes.push({homeX:e,homeZ:r,x:e,y:Math.min(t-.22,Math.max(i+.28,t-s)),z:r,angle:n()*Math.PI*2,orbitRx:a,orbitRz:o,speed:.45+n()*.42,dir:n()<.5?1:-1,swimPhase:n()*Math.PI*2,scale:1.15+n()*.55,depthOff:s})}}get mesh(){return this.bundle.mesh}positions(){return this.fishes}update(e,t,n,r,i=0){let a=this.waterLevel,o=1-bn.smoothstep(i,.45,.85)*.65,s=0;this.leap(e,t,n,i);for(let i of this.fishes){let c=i.homeX-e.position.x,l=i.homeZ-e.position.z;if(c*c+l*l>6400)continue;if(n>0){let e=1+.65*Math.max(0,Math.sin(r*.75+i.homeX*.3))**4;i.angle+=i.dir*i.speed*e*(i===this.leaper?cA.rush:1)*n,i.swimPhase+=n*(6.2+4.5*e);let t=i.homeX+Math.cos(i.angle)*i.orbitRx,o=i.homeZ+Math.sin(i.angle)*i.orbitRz,s=this.field.heightAt(t,o);s<=a-.9?(i.x=t,i.z=o,i.y=Math.min(a-.22,Math.max(s+.28,a-i.depthOff))):i.dir=-i.dir}let u=Math.hypot(i.x-e.position.x,i.y-e.position.y,i.z-e.position.z);if(u>sA||s>=oA||(pA.set(i.x,i.y,i.z),!t.containsPoint(pA)))continue;let d=o*(1-bn.smoothstep(u,sA*.72,sA));if(d<.03)continue;let f=-Math.sin(i.angle)*i.orbitRx*i.dir,p=Math.cos(i.angle)*i.orbitRz*i.dir,m=Math.atan2(f,p);if(hA.set(i.x,i.y,i.z),gA.setFromAxisAngle(vA,m),i===this.leaper){let e=this.leapTime/cA.time;hA.y+=(cA.height+a-i.y)*4*e*(1-e),gA.multiply(bA.setFromAxisAngle(yA,-.95*Math.cos(Math.PI*e)))}_A.setScalar(i.scale),mA.compose(hA,gA,_A),this.bundle.mesh.setMatrixAt(s,mA);let h=this.bundle.anim.array;h[s*4]=i.swimPhase,h[s*4+1]=1,h[s*4+2]=0,h[s*4+3]=0,this.bundle.fade.array[s]=d,s++}let c=this.bundle.mesh;c.count=s,c.visible=s>0,s>0&&(c.instanceMatrix.needsUpdate=!0,this.bundle.anim.needsUpdate=!0,this.bundle.fade.needsUpdate=!0)}leap(e,t,n,r){if(this.leaper){if(this.leapTime+=n,this.leapTime<cA.time)return;this.onSplash?.(this.leaper.x,this.waterLevel,this.leaper.z),this.leaper=null,this.wait=cA.wait[0]+this.rand()*(cA.wait[1]-cA.wait[0]);return}if(this.wait-=n,this.wait>0||n<=0||r>.6)return;let i=this.fishes.length,a=Math.floor(this.rand()*i);for(let n=0;n<i;n++){let r=this.fishes[(a+n)%i],o=Math.hypot(r.x-e.position.x,r.y-e.position.y,r.z-e.position.z);if(!(o<cA.from||o>cA.to||!t.containsPoint(pA.set(r.x,r.y,r.z)))){this.leaper=r,this.leapTime=0,this.onSplash?.(r.x,this.waterLevel,r.z);return}}this.wait=.5}dispose(){this.bundle.dispose()}},SA=28,CA=22,wA=62,TA=`
attribute vec4 aAnim; // x: flapPhase, y: flapAmp, z: unused, w: unused
attribute vec3 aTint;
varying vec3 vInsTint;
`,EA=`
vec3 transformed = vec3(position);
vInsTint = aTint;
float part = uv.x * 5.0;
if (part > 1.5 && part < 3.5) {
  float side = part < 2.5 ? -1.0 : 1.0;
  float ang = sin(aAnim.x) * aAnim.y;
  float c = cos(ang), s = sin(ang);
  float ax = abs(transformed.x);
  float dy = transformed.y - 0.041;
  transformed.x = side * (ax * c - dy * s);
  transformed.y = 0.041 + (ax * s + dy * c);
}
`,ej=new W,tj=new K,nj=new W,rj=new xn,ij=new W,aj=new W(0,1,0),oj=class{field;waterLevel;butterflyBundle;dragonflyBundle;butterflies=[];dragonflies=[];constructor(e,t,n,r){this.field=e,this.waterLevel=t,this.butterflyBundle=uk({name:`WildlifeButterflies`,asset:`butterfly`,maxCount:SA,lodsOf:r,vertexPars:TA,vertexBegin:EA,fragmentPars:`varying vec3 vInsTint;`,albedo:`diffuseColor.rgb *= vInsTint;`,doubleSide:!0,castShadow:!1,receiveShadow:!0,tint:!0,fade:!0,renderOrder:14}),this.dragonflyBundle=uk({name:`WildlifeDragonflies`,asset:`dragonfly`,maxCount:CA,lodsOf:r,vertexPars:TA,vertexBegin:EA,fragmentPars:`varying vec3 vInsTint;`,albedo:`diffuseColor.rgb *= vInsTint;`,doubleSide:!0,castShadow:!1,receiveShadow:!0,tint:!0,fade:!0,renderOrder:14});let i=[[1,.98,.9],[1.04,.88,.56],[.72,.9,1.06],[1.02,.82,.72]];for(let e=0;e<SA;e++){let r=-62+n()*134,a=132+n()*98,o=Math.max(this.field.heightAt(r,a),t)+.8+n()*1.4,s=i[e%i.length];this.butterflies.push({homeX:r,homeZ:a,x:r,y:o,z:a,yaw:n()*Math.PI*2,phase:n()*Math.PI*2,speed:1.1+n()*.7,hoverTimer:0,dartDir:n()*Math.PI*2,radius:2.2+n()*3.4,altOff:.65+n()*1.4,scale:.95+n()*.35,r:s[0],g:s[1],b:s[2]})}let a=[[.95,1.02,1],[.86,.96,1.1],[1,1.06,.9]];for(let e=0;e<240&&this.dragonflies.length<CA;e++){let e=128+n()*165,r=10+n()*165,i=this.field.heightAt(e,r);if(i>t+1.6||i<t-6)continue;let o=a[this.dragonflies.length%a.length];this.dragonflies.push({homeX:e,homeZ:r,x:e,y:Math.max(i,t)+.6+n()*.9,z:r,yaw:n()*Math.PI*2,phase:n()*Math.PI*2,speed:2.6+n()*1.4,hoverTimer:.4+n()*1.2,dartDir:n()*Math.PI*2,radius:2.8+n()*4.2,altOff:.45+n()*1,scale:.95+n()*.3,r:o[0],g:o[1],b:o[2]})}}get butterflyMesh(){return this.butterflyBundle.mesh}get dragonflyMesh(){return this.dragonflyBundle.mesh}update(e,t,n,r,i,a){let o=(1-bn.smoothstep(i,.22,.45))*(1-bn.smoothstep(a,.12,.35));o<.01?(this.butterflyBundle.mesh.visible=!1,this.dragonflyBundle.mesh.visible=!1):(this.stepGroup(this.butterflies,this.butterflyBundle,!0,e,t,n,r,o),this.stepGroup(this.dragonflies,this.dragonflyBundle,!1,e,t,n,r,o))}stepGroup(e,t,n,r,i,a,o,s){let c=this.waterLevel,l=0;for(let u of e){let e=u.homeX-r.position.x,d=u.homeZ-r.position.z;if(e*e+d*d>(wA+u.radius+4)**2)continue;if(a>0){if(u.phase+=a*(n?14.5:30),n){let e=o*u.speed*.48+u.phase*.01,t=u.homeX+Math.sin(e)*u.radius+Math.cos(e*2.1)*.65,n=u.homeZ+Math.sin(e*1.45+1.2)*u.radius,r=Math.max(this.field.heightAt(t,n),c)+u.altOff+Math.sin(e*3.1)*.42;u.yaw=Math.atan2(t-u.x,n-u.z),u.x=t,u.y=r,u.z=n}else{if(u.hoverTimer-=a,u.hoverTimer<=0&&(u.dartDir+=1.4+Math.sin(o*3.1+u.homeX)*1.2,u.hoverTimer=.75+Math.abs(Math.sin(u.dartDir))*1.1),u.hoverTimer<.38){let e=u.x+Math.sin(u.dartDir)*u.speed*a,t=u.z+Math.cos(u.dartDir)*u.speed*a,n=e-u.homeX,r=t-u.homeZ,i=Math.hypot(n,r);i>u.radius&&(u.dartDir=Math.atan2(-n,-r),e=u.homeX+n/i*u.radius,t=u.homeZ+r/i*u.radius),u.yaw=u.dartDir,u.x=e,u.z=t}u.y=Math.max(this.field.heightAt(u.x,u.z),c)+u.altOff+Math.sin(o*4.5+u.homeX)*.14}}let f=Math.hypot(u.x-r.position.x,u.y-r.position.y,u.z-r.position.z);if(f>wA||(ej.set(u.x,u.y,u.z),!i.containsPoint(ej)))continue;let p=s*(1-bn.smoothstep(f,wA*.72,wA));if(p<.03)continue;nj.set(u.x,u.y,u.z),rj.setFromAxisAngle(aj,u.yaw),ij.setScalar(u.scale),tj.compose(nj,rj,ij),t.mesh.setMatrixAt(l,tj);let m=t.anim.array;m[l*4]=u.phase,m[l*4+1]=n?.92:.38,m[l*4+2]=0,m[l*4+3]=0;let h=t.tint.array;h[l*3]=u.r,h[l*3+1]=u.g,h[l*3+2]=u.b,t.fade.array[l]=p,l++}let u=t.mesh;u.count=l,u.visible=l>0,l>0&&(u.instanceMatrix.needsUpdate=!0,t.anim.needsUpdate=!0,t.tint.needsUpdate=!0,t.fade.needsUpdate=!0)}dispose(){this.butterflyBundle.dispose(),this.dragonflyBundle.dispose()}},sj=14,cj=65,lj=[{id:`sunrest_start_w`,x:-10,z:214,coat:.18},{id:`sunrest_start_e`,x:16,z:202,coat:.42},{id:`sunrest_camp_n`,x:-34,z:184,coat:.12},{id:`sunrest_camp_w`,x:-42,z:162,coat:.36},{id:`sunrest_meadow_e`,x:30,z:170,coat:.25},{id:`sunrest_meadow_n`,x:-16,z:148,coat:.48},{id:`lake_meadow_w`,x:120,z:108,coat:.22},{id:`lake_meadow_nw`,x:132,z:74,coat:.45},{id:`lake_meadow_n`,x:118,z:44,coat:.15},{id:`lake_meadow_s`,x:144,z:156,coat:.32},{id:`woods_edge_e`,x:-166,z:36,coat:.58},{id:`woods_camp_e`,x:-178,z:-18,coat:.28},{id:`gorge_south`,x:-124,z:-58,coat:.72},{id:`frost_foothill`,x:-158,z:-170,coat:.95}],uj=`
attribute vec4 aAnim; // x: stridePhase, y: hopAmp, z: posture (-1 graze, +1 alert), w: flickPhase
attribute vec3 aTint;
varying vec3 vRabTint;
vec2 wlRabRot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
`,dj=`
vec3 transformed = vec3(position);
vRabTint = aTint;
float part = uv.x * 5.0;
float w = uv.y;
float stride = aAnim.x;
float hop = aAnim.y;
float posture = aAnim.z;
float flick = aAnim.w;

// Grazing head nod or alert head perk (pivoted at shoulders).
if (abs(posture) > 0.01 && part > 0.5 && part < 2.5) {
  float nibble = posture < 0.0 ? sin(flick * 5.2) * 0.12 * (-posture) : 0.0;
  float tilt = -posture * 0.34 + nibble;
  vec2 h = transformed.yz - vec2(0.18, 0.10);
  transformed.yz = vec2(0.18, 0.10) + wlRabRot2(h, tilt);
}

// Ear fold back during fast bounds & subtle independent idle twitch.
if (part > 1.5 && part < 2.5) {
  float fold = -hop * 0.42 * w;
  float twitch = sin(flick * 3.8 + sign(transformed.x) * 1.4) * 0.10 * w * (1.0 - hop * 0.7);
  vec2 e = transformed.yz - vec2(0.28, 0.13);
  transformed.yz = vec2(0.28, 0.13) + wlRabRot2(e, fold + twitch);
}

// Cottontail bob.
if (part > 2.5 && part < 3.5) {
  transformed.y += sin(stride * 2.0) * 0.015 * hop + sin(flick * 3.0) * 0.006;
}

// Bounding hop stride & hind-leg kick.
if (hop > 0.01) {
  float s = sin(stride);
  float c = cos(stride);
  if (part > 3.5 && part < 4.5) {
    transformed.z -= max(0.0, c) * 0.09 * hop;
    transformed.y += max(0.0, s) * 0.035 * hop;
  } else if (part > 4.5) {
    transformed.z += max(0.0, -c) * 0.07 * hop;
    transformed.y += max(0.0, s) * 0.045 * hop;
  }
  transformed.z *= 1.0 + max(0.0, s) * 0.11 * hop;
  transformed.y *= 1.0 - max(0.0, s) * 0.05 * hop;
  float boundPitch = -c * 0.25 * hop;
  vec2 bp = transformed.yz - vec2(0.12, 0.0);
  transformed.yz = vec2(0.12, 0.0) + wlRabRot2(bp, boundPitch);
}
`,fj=`
float notEye = smoothstep(0.05, 0.12, dot(diffuseColor.rgb, vec3(0.333)));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vRabTint, notEye);
`,pj=new W,mj=new W,hj=new U,gj=new K,_j=new W,vj=new xn,yj=new W,bj=[0,.52,-.52,1.05,-1.05,1.57,-1.57,2.15,-2.15,Math.PI],xj=[0,1.1,2.3,3.8],Sj=class{field;waterLevel;keepOuts;bundle;rabbits=[];constructor(e,t,n,r,i){this.field=e,this.waterLevel=t,this.keepOuts=n,this.bundle=uk({name:`WildlifeRabbits`,asset:`rabbit`,maxCount:sj,lodsOf:i,vertexPars:uj,vertexBegin:dj,fragmentPars:`varying vec3 vRabTint;`,albedo:fj,castShadow:!0,receiveShadow:!0,tint:!0,fade:!0});for(let e of lj){let i=e.x,a=e.z;if(n.steerAway(i,a,.6,hj)){let e=hj.length()||1;i+=hj.x/e*2,a+=hj.y/e*2}let o=this.field.heightAt(i,a);if(o<t+.5)continue;this.field.normalAt(i,a,mj);let s=r()*Math.PI*2;this.rabbits.push({id:e.id,homeX:i,homeZ:a,x:i,y:o,z:a,yaw:s,targetYaw:s,state:r()<.65?`graze`:`hop`,timer:1.4+r()*3.2,stridePhase:r()*Math.PI*2,hopAmp:0,posture:-.7,flickPhase:r()*Math.PI*2,scale:.98+r()*.18,coatTint:e.coat,nx:mj.x,ny:mj.y,nz:mj.z})}}get mesh(){return this.bundle.mesh}info(e){return this.rabbits.find(t=>t.id===e)}all(){return this.rabbits}isWalkable(e,t){return this.field.heightAt(e,t)<=this.waterLevel+.45||(this.field.normalAt(e,t,mj),mj.y<=.65)?!1:!this.keepOuts.blocked(e,t,.42)}bestEscapeYaw(e,t,n,r){xj[0]=r;let i=-1e9,a=null,o=e.x-n.x,s=e.z-n.z,c=Math.hypot(o,s)||1,l=o/c,u=s/c;for(let n=0;n<bj.length;n++){let o=ck(t+bj[n]),s=Math.sin(o),c=Math.cos(o),d=0;for(let t=0;t<xj.length;t++){let n=xj[t];if(this.isWalkable(e.x+s*n,e.z+c*n))d=n;else break}if(d<r)continue;let f=s*l+c*u,p=Math.abs(ck(o-e.yaw))*.35,m=d*2.2+f*1.4-p;m>i&&(i=m,a=o)}return a}update(e,t,n,r,i,a,o,s,c,l){let u=(1-bn.smoothstep(o,.55,.78))*(1-bn.smoothstep(s,.35,.58));if(u<.02)return this.bundle.mesh.visible=!1,l;let d=EO(r),f=d+4.5,p=0,m=l;for(let r of this.rabbits){let o=r.x-n.x,s=r.y-n.y,l=r.z-n.z,h=Math.hypot(o,s,l);if(i>0){if(r.flickPhase+=i*(r.state===`alert`?2.4:1.3),r.timer-=i,h<d){r.state=`flee`,r.timer=Math.max(r.timer,2.2);let e=Math.hypot(o,l)||.1,t=o/e,i=l/e,a=r.homeX-r.x,s=r.homeZ-r.z,c=Math.hypot(a,s);c>20&&(t+=a/c*.35,i+=s/c*.35),this.keepOuts.steerAway(r.x,r.z,1.4,hj)&&(t+=hj.x*1.8,i+=hj.y*1.8);let u=Math.atan2(t,i),d=Math.sin(u),f=Math.cos(u);r.targetYaw=!this.isWalkable(r.x+d*.8,r.z+f*.8)||!this.isWalkable(r.x+d*1.8,r.z+f*1.8)?this.bestEscapeYaw(r,u,n,.35)??u:u}else if(h<f&&r.state!==`flee`)r.state=`alert`,r.targetYaw=Math.atan2(-o,-l),r.timer=1.2;else if(r.timer<=0){if(r.state===`flee`&&h>d+6)r.state=`alert`,r.timer=1.4;else if(r.state===`graze`||r.state===`alert`){r.state=`hop`,r.timer=1.6+Math.abs(Math.sin(a*1.7+r.homeX))*1.8;let e=r.homeX-r.x,t=r.homeZ-r.z;r.targetYaw=e*e+t*t>81?Math.atan2(e,t)+Math.sin(a+r.homeZ)*.6:r.yaw+Math.sin(a*2.3+r.homeX)*2}else r.state=`graze`,r.timer=2.4+Math.abs(Math.cos(a*1.1+r.homeZ))*3}let e=ck(r.targetYaw-r.yaw);r.yaw=ck(r.yaw+e*Math.min(1,i*(r.state===`flee`?12:5.5)));let t=0,s=0,c=0;if(r.state===`flee`?(t=10.2,s=1,r.stridePhase+=i*15.5):r.state===`hop`?(t=1.9,s=.65,r.stridePhase+=i*8):c=r.state===`graze`?-.85:.85,r.hopAmp+=(s-r.hopAmp)*Math.min(1,i*10),r.posture+=(c-r.posture)*Math.min(1,i*7),t>0){let e=.65+.5*Math.max(0,Math.sin(r.stridePhase)),a=t*e*i,o=r.x+Math.sin(r.yaw)*a,s=r.z+Math.cos(r.yaw)*a;if(this.isWalkable(o,s))r.x=o,r.z=s,r.y=this.field.heightAt(o,s),this.field.normalAt(o,s,mj),r.nx=mj.x,r.ny=mj.y,r.nz=mj.z;else{let e=this.bestEscapeYaw(r,r.yaw,n,a);if(e!==null){let t=r.x+Math.sin(e)*a,n=r.z+Math.cos(e)*a;r.x=t,r.z=n,r.y=this.field.heightAt(t,n),this.field.normalAt(t,n,mj),r.nx=mj.x,r.ny=mj.y,r.nz=mj.z,r.targetYaw=e,r.yaw=e}else r.targetYaw=ck(r.targetYaw+Math.PI*.85)}}else r.y=this.field.heightAt(r.x,r.z),this.field.normalAt(r.x,r.z,mj),r.nx=mj.x,r.ny=mj.y,r.nz=mj.z}let g=Math.hypot(r.x-e.position.x,r.y-e.position.y,r.z-e.position.z);if(g>cj||p>=sj||(pj.set(r.x,r.y+.22,r.z),!t.containsPoint(pj)))continue;let _=u*(1-bn.smoothstep(g,54,cj));if(_<.03)continue;let v=Math.max(0,Math.sin(r.stridePhase))*(r.state===`flee`?.36:.16)*r.hopAmp;mj.set(r.nx,r.ny,r.nz),_j.set(r.x,r.y+v,r.z),sk(mj,r.yaw,vj),yj.setScalar(r.scale),gj.compose(_j,vj,yj),this.bundle.mesh.setMatrixAt(p,gj);let y=this.bundle.anim.array;y[p*4]=r.stridePhase,y[p*4+1]=r.hopAmp,y[p*4+2]=r.posture,y[p*4+3]=r.flickPhase;let b=this.bundle.tint.array;if(r.coatTint<.5){let e=r.coatTint*2;b[p*3]=1+.1*e,b[p*3+1]=1+.04*e,b[p*3+2]=1-.06*e}else{let e=(r.coatTint-.5)*2;b[p*3]=1.1+.18*e,b[p*3+1]=1.04+.26*e,b[p*3+2]=.94+.44*e}if(this.bundle.fade.array[p]=_,p++,m<c.length){let e=c[m++];e.x=r.x,e.y=r.y,e.z=r.z,e.radius=.24*r.scale,e.strength=.65*_*Math.max(.25,1-v*1.8),e.nx=r.nx,e.ny=r.ny,e.nz=r.nz}}let h=this.bundle.mesh;return h.count=p,h.visible=p>0,p>0&&(h.instanceMatrix.needsUpdate=!0,this.bundle.anim.needsUpdate=!0,this.bundle.tint.needsUpdate=!0,this.bundle.fade.needsUpdate=!0),m}dispose(){this.bundle.dispose()}},Cj=.25,wj=14*Cj;function Tj(e){let t=new Float32Array(e.xzMm.length);for(let n=0;n<e.xzMm.length;n++)t[n]=e.xzMm[n]*.001;let n=new Float32Array(e.centersMm.length);for(let t=0;t<e.centersMm.length;t++)n[t]=e.centersMm[t]*.001;return{xz:t,centers:n,maxContinuousH:e.maxContinuousH}}function Ej(e){if(!e?.length)return null;let t=e.filter(e=>!e.material.name.startsWith(`M_Leaf`));if(!t.length)return null;let n=[],r=new W,i=new W,a=new W;for(let e of t){let t=e.geometry.getAttribute(`position`);if(!t)continue;let o=e.geometry.getIndex(),s=Math.floor(o?o.count/3:t.count/3);for(let c=0;c<s;c++){let s=o?o.getX(c*3):c*3,l=o?o.getX(c*3+1):c*3+1,u=o?o.getX(c*3+2):c*3+2;r.fromBufferAttribute(t,s).applyMatrix4(e.matrix),i.fromBufferAttribute(t,l).applyMatrix4(e.matrix),a.fromBufferAttribute(t,u).applyMatrix4(e.matrix),Math.max(r.y,i.y,a.y)<-.2||Math.min(r.y,i.y,a.y)>4||n.push(r.x,r.y,r.z,i.x,i.y,i.z,a.x,a.y,a.z)}}if(!n.length)return null;let o=new Float32Array(720),s=new Float32Array(30),c=0,l=0,u=2.9,d=!1,f=[],p=[],m=[],h=[],g=[],_=[],v=[],y=[0,0,0],b=[0,0,0];for(let e=0;e<15;e++){let t=e*Cj;f.length=p.length=m.length=h.length=g.length=_.length=v.length=0;for(let e=0;e<n.length;e+=9){let r=n[e],i=n[e+1],a=n[e+2],o=n[e+3],s=n[e+4],c=n[e+5],l=n[e+6],u=n[e+7],d=n[e+8],v=0,x=(e,n,r,i,a,o)=>{let s=n-t,c=a-t;if(s<=0&&c>0||s>0&&c<=0){let t=-s/(c-s);y[v]=e+(i-e)*t,b[v]=r+(o-r)*t,v++}};x(r,i,a,o,s,c),x(o,s,c,l,u,d),x(l,u,d,r,i,a),v===2&&(f.push(y[0]),p.push(b[0]),m.push(y[1]),h.push(b[1]),g.push((y[0]+y[1])*.5),_.push((b[0]+b[1])*.5))}let r=t<.6?1.5:.75;for(let e=0;e<g.length;e++)Math.hypot(g[e]-c,_[e]-l)<r&&v.push(e);let i=c,a=l;if(v.length>0){let e=0,t=0;for(let n=0;n<v.length;n++)e+=g[v[n]],t+=_[v[n]];i=e/v.length,a=t/v.length}!d&&e>4&&(g.length>v.length+6||g.length>36)&&(d=!0,u=(e-1)*Cj),c=i,l=a,s[e*2]=i,s[e*2+1]=a;for(let t=0;t<24;t++){let n=t/24*Math.PI*2,r=Math.sin(n),c=Math.cos(n),l=1/0;for(let e=0;e<v.length;e++){let t=v[e],n=f[t],o=p[t],s=m[t]-n,u=h[t]-o,d=r*u-c*s;if(Math.abs(d)<1e-8)continue;let g=n-i,_=o-a,y=(g*u-_*s)/d,b=(g*c-_*r)/d;y>.02&&b>=-1e-4&&b<=1.0001&&y<l&&(l=y)}let u=l<1/0?l:e>0?Math.hypot(o[((e-1)*24+t)*2]-s[(e-1)*2],o[((e-1)*24+t)*2+1]-s[(e-1)*2+1]):.35;o[(e*24+t)*2]=i+r*u,o[(e*24+t)*2+1]=a+c*u}}return{xz:o,centers:s,maxContinuousH:u}}function eM(e,t,n,r){let i=Math.max(0,Math.min(wj,t)),a=i/Cj,o=Math.min(13,Math.floor(a)),s=o+1,c=a-o,l=n%(Math.PI*2);l<0&&(l+=Math.PI*2);let u=l/(Math.PI*2)*24,d=Math.floor(u)%24,f=(d+1)%24,p=u-Math.floor(u),m=e.xz,h=(o*24+d)*2,g=(o*24+f)*2,_=(s*24+d)*2,v=(s*24+f)*2,y=m[h]*(1-p)+m[g]*p,b=m[_]*(1-p)+m[v]*p,x=m[h+1]*(1-p)+m[g+1]*p,S=m[_+1]*(1-p)+m[v+1]*p;return r.set(y+(b-y)*c,i,x+(S-x)*c)}var tM=new W,nM=new W,rM=new W,iM=new W,aM=new W,oM=new W;function sM(e,t,n,r,i){let a=Math.max(0,Math.min(wj,t));eM(e,a,n,r);let o=Math.PI*2/48,s=.08;eM(e,a,n-o,tM),eM(e,a,n+o,nM),aM.subVectors(nM,tM);let c=Math.max(0,a-s),l=Math.min(wj,a+s);eM(e,c,n,rM),eM(e,l,n,iM),oM.subVectors(iM,rM),i.crossVectors(aM,oM);let u=a/Cj,d=Math.min(13,Math.floor(u)),f=u-d,p=e.centers[d*2]*(1-f)+e.centers[(d+1)*2]*f,m=e.centers[d*2+1]*(1-f)+e.centers[(d+1)*2+1]*f;i.x*(r.x-p)+i.z*(r.z-m)<0&&i.negate(),i.lengthSq()<1e-8?i.set(Math.sin(n),0,Math.cos(n)):i.normalize()}var cM={tree_oak_a:{maxContinuousH:2.75,centersMm:[-18,-12,45,-26,51,-39,90,-40,116,-40,89,-51,71,-50,33,-59,-46,-71,-101,-83,-150,-92,-165,-97,-195,-79,-143,-18,-44,-12],xzMm:[-18,1016,219,874,418,744,714,721,912,525,777,201,832,-12,954,-273,882,-532,695,-725,389,-717,197,-815,-18,-1001,-299,-1061,-568,-965,-584,-577,-706,-409,-1032,-284,-1129,-12,-1152,292,-798,438,-592,561,-538,888,-310,1078,45,826,241,705,419,621,651,580,724,366,686,146,751,-26,806,-229,739,-426,589,-570,391,-624,226,-700,45,-809,-175,-849,-411,-816,-494,-565,-577,-385,-796,-251,-890,-26,-900,228,-675,390,-496,515,-399,745,-191,858,51,695,230,626,388,544,570,479,682,325,676,128,709,-39,731,-221,672,-397,530,-518,362,-576,214,-646,51,-718,-131,-719,-313,-671,-393,-484,-478,-345,-639,-224,-698,-39,-704,163,-542,304,-414,427,-320,604,-145,694,90,594,248,549,394,486,546,416,654,285,667,114,677,-40,697,-203,646,-361,528,-478,376,-535,239,-596,90,-657,-70,-637,-227,-590,-317,-448,-395,-320,-512,-201,-551,-40,-555,133,-428,259,-324,375,-233,521,-78,589,116,518,257,488,394,441,523,367,614,247,649,103,659,-40,662,-186,617,-329,523,-447,383,-503,255,-558,116,-620,-31,-587,-170,-536,-268,-424,-344,-306,-421,-184,-448,-40,-449,111,-346,227,-258,334,-172,459,-32,511,89,465,223,451,359,417,471,332,569,226,619,91,621,-51,616,-192,573,-330,475,-436,344,-493,221,-545,89,-586,-44,-546,-162,-485,-260,-400,-329,-292,-381,-177,-402,-51,-409,83,-323,187,-247,285,-167,393,-47,456,71,426,194,411,319,379,421,300,508,202,560,81,567,-50,559,-181,515,-307,439,-418,316,-475,197,-520,71,-571,-59,-534,-180,-485,-283,-403,-354,-295,-405,-177,-422,-50,-415,80,-338,186,-258,279,-176,378,-55,418,33,390,149,375,264,343,358,266,435,173,491,64,497,-59,488,-181,446,-297,378,-404,266,-462,153,-508,33,-549,-93,-528,-212,-483,-312,-404,-394,-305,-444,-186,-453,-59,-445,69,-372,175,-289,263,-206,355,-85,381,-46,369,66,345,180,320,276,250,351,158,404,49,421,-71,409,-193,357,-304,289,-406,184,-470,71,-506,-46,-539,-165,-516,-278,-473,-368,-394,-441,-300,-495,-192,-498,-71,-486,46,-430,151,-352,235,-266,311,-159,352,-101,350,7,319,114,289,205,223,276,135,321,30,335,-83,333,-199,280,-302,214,-397,120,-465,11,-499,-101,-523,-215,-510,-323,-468,-406,-388,-480,-302,-535,-199,-528,-83,-520,30,-475,133,-396,212,-312,283,-210,327,-150,336,-46,295,53,260,151,209,215,118,248,14,272,-92,274,-206,208,-299,146,-389,66,-467,-42,-494,-150,-506,-259,-500,-366,-466,-440,-382,-508,-299,-574,-206,-564,-92,-546,14,-513,117,-443,200,-350,254,-255,301,-165,325,-64,280,29,239,121,190,180,102,207,3,228,-97,237,-205,173,-292,112,-374,40,-453,-62,-482,-165,-488,-269,-485,-372,-455,-441,-372,-505,-293,-568,-205,-560,-97,-542,4,-514,104,-451,189,-360,240,-268,285,-195,178,-116,213,-9,243,70,185,114,99,81,-5,58,-79,39,-142,20,-203,92,-366,21,-452,-137,-294,-195,-311,-262,-331,-355,-356,-451,-336,-510,-261,-567,-179,-545,-79,-453,-10,-382,29,-316,42,-288,82,-244,107,-143,278,-60,291,18,260,93,218,179,168,119,52,55,-18,16,-61,-41,-78,-87,-74,-112,-73,-129,-71,-143,-70,-157,-69,-172,-68,-192,-67,-204,-54,-202,-34,-201,-18,-200,-3,-198,13,-196,35,-193,68,-186,143,-44,304,34,280,108,252,173,206,243,154,276,74,296,-12,302,-104,279,-198,225,-281,150,-348,62,-406,-44,-419,-151,-412,-259,-383,-338,-306,-401,-217,-440,-118,-426,-12,-396,83,-360,171,-277,222,-202,261,-124,285]},tree_oak_b:{maxContinuousH:2.25,centersMm:[18,30,-50,16,-139,-1,-223,-26,-242,-43,-245,-43,-229,-33,-219,-27,-141,-9,-82,-15,-42,-22,42,-42,163,-33,384,1,475,84],xzMm:[18,673,235,841,539,933,620,632,701,424,768,231,900,30,1239,-297,787,-414,529,-481,399,-631,241,-803,18,-988,-209,-818,-344,-597,-519,-507,-685,-376,-873,-209,-782,30,-653,210,-656,419,-589,637,-451,843,-168,724,-50,542,117,639,356,719,443,509,514,342,595,189,665,16,864,-229,606,-363,395,-429,265,-530,127,-643,-50,-761,-222,-625,-346,-496,-494,-428,-620,-313,-740,-169,-682,16,-612,167,-583,324,-506,472,-400,623,-199,574,-139,448,-3,506,187,564,266,404,337,274,420,149,469,-1,543,-183,392,-307,256,-395,132,-471,9,-553,-139,-644,-284,-540,-396,-446,-526,-388,-624,-281,-703,-152,-675,-1,-627,130,-581,255,-511,371,-425,494,-266,473,-223,387,-105,414,52,450,127,324,194,215,274,107,305,-26,325,-172,234,-289,128,-376,17,-441,-94,-507,-223,-581,-345,-484,-448,-415,-560,-363,-637,-265,-692,-152,-682,-26,-655,90,-604,195,-542,293,-466,395,-339,407,-242,349,-133,363,-14,352,55,254,115,163,182,70,193,-43,192,-159,140,-264,63,-348,-33,-406,-130,-461,-242,-526,-354,-461,-447,-399,-548,-349,-622,-263,-668,-157,-673,-43,-657,68,-601,164,-541,256,-467,346,-351,362,-245,333,-144,337,-38,315,28,230,85,147,145,61,146,-43,137,-146,98,-242,32,-321,-55,-374,-144,-421,-245,-476,-347,-425,-435,-372,-527,-325,-595,-245,-634,-148,-646,-43,-638,62,-583,151,-524,235,-454,317,-348,340,-229,327,-133,328,-35,304,29,225,85,148,142,67,135,-33,123,-127,90,-218,28,-291,-52,-340,-136,-383,-229,-429,-324,-386,-408,-343,-494,-298,-558,-223,-592,-130,-605,-33,-604,67,-549,151,-492,229,-424,305,-327,330,-219,324,-125,324,-23,314,42,234,101,158,161,75,149,-27,131,-121,100,-212,27,-274,-51,-318,-131,-356,-219,-380,-304,-341,-380,-304,-457,-265,-512,-196,-539,-113,-553,-27,-563,65,-513,142,-461,214,-398,283,-314,325,-141,318,-53,318,32,291,88,220,140,153,195,81,185,-9,167,-92,143,-173,90,-240,14,-277,-59,-313,-141,-353,-225,-324,-302,-288,-382,-250,-445,-185,-470,-97,-489,-9,-495,86,-436,161,-382,232,-320,302,-229,320,-82,301,1,298,89,281,144,211,195,145,248,74,239,-15,220,-96,197,-176,141,-238,67,-274,-4,-307,-82,-342,-161,-308,-232,-274,-306,-239,-368,-180,-390,-97,-408,-15,-425,77,-366,149,-311,214,-252,280,-168,304,-42,128,-3,120,29,101,45,65,58,35,70,8,83,-22,71,-52,51,-76,34,-97,15,-120,-8,-148,-42,-168,-82,-172,-131,-177,-204,-185,-261,-149,-303,-92,-317,-22,-323,53,-256,102,-198,134,-141,150,-84,138,42,245,86,123,141,129,223,140,355,139,405,56,434,-42,380,-132,272,-175,202,-202,140,-212,122,-340,42,-317,-25,-291,-82,-257,-140,-224,-168,-163,-156,-95,-129,-42,-152,10,-178,85,-138,138,-89,184,-32,234,163,213,178,22,198,28,233,37,326,62,368,22,407,-33,406,-98,484,-218,417,-287,334,-329,246,-342,163,-334,89,-308,31,-260,-23,-219,-55,-159,-70,-95,-71,-33,-69,29,-38,83,1,130,51,161,100,201,384,123,420,134,467,144,506,122,546,94,573,52,589,1,607,-58,596,-121,544,-158,495,-191,400,-57,384,-82,345,-145,281,-177,231,-152,196,-107,180,-53,218,1,244,39,265,70,291,95,325,105,354,114,475,150,491,143,505,136,520,129,539,121,524,97,515,84,508,75,503,68,499,61,493,53,486,43,475,26,380,-272,283,-248,242,-149,265,-37,318,42,218,84,312,128,365,148,399,160,426,169,455,160]},tree_birch_a:{maxContinuousH:2.9,centersMm:[5,-2,18,-9,39,-10,61,-11,82,-13,95,-14,100,-18,94,-23,77,-31,50,-42,21,-53,-6,-63,-30,-71,-45,-77,-43,-91],xzMm:[5,404,87,305,137,226,192,185,274,153,381,98,337,-2,290,-79,251,-145,214,-211,163,-276,92,-327,5,-401,-78,-313,-130,-237,-184,-192,-255,-153,-345,-96,-335,-2,-326,86,-267,155,-201,204,-141,251,-78,310,18,329,88,252,136,196,187,161,256,129,318,72,288,-9,262,-74,229,-131,196,-187,150,-238,90,-278,18,-326,-50,-262,-100,-212,-148,-174,-207,-138,-276,-87,-268,-9,-261,66,-215,126,-162,171,-111,215,-55,263,39,273,101,221,146,176,191,142,245,109,294,58,275,-10,257,-69,227,-119,197,-168,154,-210,100,-241,39,-275,-20,-229,-65,-190,-108,-157,-158,-124,-212,-78,-206,-10,-200,54,-163,106,-118,147,-74,185,-24,223,61,233,116,194,160,159,200,127,245,95,283,49,270,-11,258,-64,232,-109,204,-154,165,-190,116,-215,61,-240,9,-205,-33,-174,-72,-145,-114,-112,-157,-70,-153,-11,-148,45,-116,91,-79,129,-39,163,6,194,82,203,132,171,173,145,210,115,247,83,278,40,269,-13,261,-60,238,-102,212,-142,177,-176,132,-196,82,-217,35,-189,-5,-164,-41,-136,-78,-105,-114,-65,-111,-13,-107,38,-79,81,-46,116,-9,147,33,172,95,178,140,155,179,132,213,104,245,72,272,33,267,-14,261,-59,240,-98,216,-136,182,-166,140,-183,95,-201,51,-178,13,-156,-21,-130,-53,-100,-83,-62,-81,-14,-78,32,-53,71,-23,103,11,131,50,153,100,158,142,138,179,120,211,94,239,63,263,26,259,-18,256,-59,236,-97,214,-132,182,-160,142,-175,100,-190,59,-170,22,-152,-10,-127,-39,-98,-64,-62,-62,-18,-60,25,-37,61,-10,92,21,118,58,137,94,140,133,123,169,107,199,82,224,52,246,18,244,-23,242,-63,224,-98,202,-131,171,-158,133,-171,94,-184,55,-167,19,-152,-11,-127,-37,-99,-60,-64,-58,-23,-56,17,-34,51,-10,80,20,105,55,121,77,122,113,107,148,92,176,69,199,40,220,7,219,-31,218,-69,201,-103,179,-134,150,-159,114,-171,77,-183,40,-169,5,-155,-24,-132,-49,-104,-69,-70,-67,-31,-65,7,-44,39,-22,67,6,90,40,105,50,103,85,90,118,76,145,54,167,26,187,-5,187,-42,187,-78,169,-111,148,-140,120,-163,85,-174,50,-185,15,-173,-19,-161,-47,-138,-70,-111,-88,-79,-86,-42,-84,-6,-65,25,-44,52,-17,75,15,88,21,85,54,73,85,60,112,39,133,12,152,-17,153,-53,153,-88,136,-119,114,-146,87,-168,54,-179,21,-189,-13,-178,-46,-168,-73,-146,-94,-119,-110,-88,-108,-53,-106,-18,-89,11,-70,38,-44,60,-13,72,-6,69,26,57,55,44,81,24,101,-1,119,-29,120,-63,120,-96,103,-126,83,-152,57,-173,26,-183,-6,-194,-39,-184,-71,-174,-96,-153,-116,-126,-131,-96,-130,-63,-129,-30,-113,-1,-94,25,-69,46,-39,57,-30,54,1,43,30,32,54,13,74,-11,92,-38,91,-71,91,-103,75,-132,55,-156,31,-176,1,-187,-30,-198,-61,-188,-92,-178,-116,-157,-134,-131,-148,-103,-148,-71,-147,-40,-132,-12,-115,14,-91,35,-60,44,-45,43,-16,33,12,22,36,4,55,-19,72,-46,71,-77,70,-108,55,-135,36,-158,13,-178,-16,-188,-45,-199,-75,-190,-105,-180,-128,-160,-145,-135,-159,-107,-159,-77,-159,-47,-145,-20,-128,5,-104,25,-75,34,-43,32,-13,22,-19,-49,-10,-58,-1,-67,10,-77,25,-91,30,-111,27,-132,23,-158,-5,-157,-28,-148,-43,-141,-55,-136,-66,-131,-78,-126,-139,-146,-156,-121,-161,-91,-162,-60,-152,-29,-133,-2,-107,19,-75,28]}},lM=new Map;function uM(e){let t=e in cM?e:`tree_oak_a`,n=lM.get(t);return n||(n=Tj(cM[t]),lM.set(t,n)),n}var dM=14,fM=60,pM=[{id:`sq_sunrest_road`,x:-15,z:188},{id:`sq_sunrest_camp1`,x:-64,z:220},{id:`sq_sunrest_camp2`,x:-70,z:231},{id:`sq_sunrest_east`,x:35,z:130},{id:`sq_lake_1`,x:108,z:70},{id:`sq_lake_2`,x:123,z:82},{id:`sq_lake_3`,x:130,z:54},{id:`sq_lake_4`,x:132,z:29},{id:`sq_woods_1`,x:-195,z:-28},{id:`sq_woods_2`,x:-218,z:-12},{id:`sq_woods_3`,x:-236,z:-34},{id:`sq_woods_4`,x:-253,z:-30},{id:`sq_woods_5`,x:-268,z:-9},{id:`sq_woods_6`,x:-251,z:46}],mM=`
attribute vec4 aAnim; // x: stridePhase, y: hopAmp, z: sitPosture (0..1), w: flickPhase
attribute vec3 aTint;
varying vec3 vSqTint;
vec2 wlSqRot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
`,hM=`
vec3 transformed = vec3(position);
vSqTint = aTint;
float part = uv.x * 5.0;
float w = uv.y;
float stride = aAnim.x;
float hop = aAnim.y;
float posture = aAnim.z;
float flick = aAnim.w;

// Expressive bushy S-plume tail wave & quick double-flicks.
if (part > 2.5 && part < 3.5) {
  float wave = sin(flick * 4.4) * 0.16 + pow(max(0.0, sin(flick * 1.6)), 6.0) * 0.36;
  float runWave = sin(stride) * 0.22 * hop;
  vec2 pivot = vec2(0.11, -0.13);
  transformed.yz = pivot + wlSqRot2(transformed.yz - pivot, (wave + runWave) * w);
  transformed.x += sin(flick * 2.6 + w * 2.0) * 0.022 * w;
}

// Upright sitting posture: rotate torso, head, ears, tail AND front paws (everything except hind legs part 4!) together!
if (posture > 0.01 && (part < 3.5 || part > 4.5)) {
  float sit = -posture * 0.34;
  vec2 hip = vec2(0.082, -0.085);
  transformed.yz = hip + wlSqRot2(transformed.yz - hip, sit);
  // Subtle nibbling bob of front paws held near chin.
  if (part > 4.5) {
    transformed.y += sin(flick * 7.0) * 0.008 * posture;
  }
}

// Energetic ground/bark scurry bound.
if (hop > 0.01) {
  float s = sin(stride);
  float c = cos(stride);
  if (part > 3.5 && part < 4.5) {
    transformed.z -= max(0.0, c) * 0.05 * hop;
    transformed.y += max(0.0, s) * 0.022 * hop;
  } else if (part > 4.5) {
    transformed.z += max(0.0, -c) * 0.045 * hop;
    transformed.y += max(0.0, s) * 0.026 * hop;
  }
  transformed.z *= 1.0 + max(0.0, s) * 0.08 * hop;
  float boundPitch = -c * 0.14 * hop;
  vec2 bp = transformed.yz - vec2(0.09, 0.0);
  transformed.yz = vec2(0.09, 0.0) + wlSqRot2(bp, boundPitch);
}
`,gM=`
float notEye = smoothstep(0.05, 0.12, dot(diffuseColor.rgb, vec3(0.333)));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vSqTint, notEye);
`,_M=new W,vM=new W,yM=new U,bM=new K,xM=new W,SM=new xn,CM=new W,wM=new K,TM=new W,EM=new W,eN=new W,tN=new W,nN=new W,rN=new W,iN=new W,aN=new W,oN=new W,sN=new W;function cN(e,t,n,r,i){EM.set(e,t,n),EM.lengthSq()<1e-8?EM.set(0,0,1):EM.normalize(),tN.set(-EM.x*EM.y,1-EM.y*EM.y,-EM.z*EM.y),tN.lengthSq()<1e-6?tN.set(0,0,1):tN.normalize(),nN.crossVectors(tN,EM).normalize();let a=Math.cos(r),o=Math.sin(r);return eN.copy(tN).multiplyScalar(a).addScaledVector(nN,o).normalize(),TM.crossVectors(EM,eN).normalize(),wM.makeBasis(TM,EM,eN),i.setFromRotationMatrix(wM)}function lN(e,t,n,r,i){let a=Math.max(0,Math.min(e.profile.maxContinuousH,t));sM(e.profile,a,n,rN,iN),r.copy(rN).multiplyScalar(e.treeScale).applyQuaternion(e.treeQuat),r.x+=e.treeX,r.y+=e.treeOriginY,r.z+=e.treeZ,i.copy(iN).applyQuaternion(e.treeQuat).normalize()}function uN(e,t){return aN.set(Math.sin(t),0,Math.cos(t)).applyQuaternion(e.treeQuatInv),Math.atan2(aN.x,aN.z)}function dN(e,t){return aN.set(Math.sin(t),0,Math.cos(t)).applyQuaternion(e.treeQuat),Math.atan2(aN.x,aN.z)}var fN=class{field;waterLevel;keepOuts;bundle;squirrels=[];constructor(e,t,n,r,i,a){this.field=e,this.waterLevel=t,this.keepOuts=n,this.bundle=uk({name:`WildlifeSquirrels`,asset:`squirrel`,maxCount:dM,lodsOf:a,vertexPars:mM,vertexBegin:hM,fragmentPars:`varying vec3 vSqTint;`,albedo:gM,castShadow:!0,receiveShadow:!0,tint:!0,fade:!0});let o=(i??[]).filter(e=>e.asset===`tree_oak_a`||e.asset===`tree_oak_b`||e.asset===`tree_birch_a`),s=new Set,c=new Map,l=e=>{let t=c.get(e);return t||(t=Ej(a?.(e)?.[0])??uM(e),c.set(e,t)),t};for(let e of pM){let n=`tree_oak_a`,i=e.x,a=e.z,c=null,u=1,d=.46,f=new xn;if(o.length>0){let t=-1,r=1/0;for(let n=0;n<o.length;n++){if(s.has(n))continue;let i=o[n],a=(i.p[0]-e.x)**2+(i.p[2]-e.z)**2;a<r&&a<2025&&(r=a,t=n)}if(t>=0){s.add(t);let e=o[t];n=e.asset,i=e.p[0],c=e.p[1],a=e.p[2],u=e.s,f.set(e.r[0],e.r[1],e.r[2],e.r[3]).normalize(),d=e.asset===`tree_birch_a`?.19:e.asset===`tree_oak_b`?.43:.46}}let p=this.field.heightAt(i,a);if(p<t+.5)continue;let m=c??p,h=l(n),g=Math.min(2.9,h.maxContinuousH-.05),_=Math.min(g-.12,Math.max(2.05,g-.48)),v=_+r()*Math.max(.05,g-_),y=Math.max(0,p-m),b=Math.max(1.85,v*u-y),x=r()*Math.PI*2,S=2+r()*2.4,C=i+Math.cos(x)*S,w=a+Math.sin(x)*S,T=this.field.heightAt(C,w);this.field.normalAt(C,w,vM);let E=f.clone().invert();this.squirrels.push({id:e.id,treeAsset:n,treeX:i,treeY:p,treeZ:a,treeOriginY:m,treeScale:u,treeQuat:f,treeQuatInv:E,profile:h,baseY:p,trunkR:d*u,climbTarget:b,climbY:0,barkAngle:x,barkHeading:0,x:C,y:T,z:w,yaw:x+Math.PI*.5,targetX:C,targetZ:w,state:`forage`,timer:1+r()*2.2,stridePhase:r()*Math.PI*2,hopAmp:0,posture:.6,flickPhase:r()*Math.PI*2,scale:.64+r()*.12,coatTint:r(),nx:vM.x,ny:vM.y,nz:vM.z})}}get mesh(){return this.bundle.mesh}info(e){return this.squirrels.find(t=>t.id===e)}all(){return this.squirrels}update(e,t,n,r,i,a,o,s,c,l){let u=(1-bn.smoothstep(o,.5,.72))*(1-bn.smoothstep(s,.3,.52));if(u<.02)return this.bundle.mesh.visible=!1,l;let d=EO(r),f=this.waterLevel,p=0,m=l;for(let r of this.squirrels){let o=Math.hypot(r.x-n.x,r.y-n.y,r.z-n.z),s=Math.hypot(r.treeX-n.x,r.treeY-n.y,r.treeZ-n.z);if(i>0){if(r.flickPhase+=i*(r.state===`perched_tree`?3.2:1.9),r.timer-=i,r.state===`forage`&&o<d){r.state=`flee_tree`;let e=Math.atan2(r.x-r.treeX,r.z-r.treeZ),t=Math.atan2(n.x-r.treeX,n.z-r.treeZ);r.barkAngle=uN(r,Math.abs(ck(e-t))<.7?ck(t+Math.PI*.75):e)}let e=0,t=0;if(r.state===`forage`){let n=r.targetX-r.x,o=r.targetZ-r.z,s=Math.hypot(n,o);if(s>.25){let t=Math.min(s,3.2*i),a=n/s,c=o/s;if(this.keepOuts.steerAway(r.x,r.z,.85,yM,r.treeX,r.treeZ)){a+=yM.x*1.4,c+=yM.y*1.4;let e=Math.hypot(a,c)||1;a/=e,c/=e}let l=r.x+a*t,u=r.z+c*t,d=this.field.heightAt(l,u);d>f+.45&&!this.keepOuts.blocked(l,u,.35,r.treeX,r.treeZ)?(r.x=l,r.z=u,r.y=d,r.yaw=Math.atan2(a,c),e=.85,r.stridePhase+=i*15):(r.targetX=r.x,r.targetZ=r.z)}else if(t=.9,r.y=this.field.heightAt(r.x,r.z),r.timer<=0){r.timer=1.4+Math.abs(Math.sin(a*1.9+r.treeX))*2.4;let e=a*1.3+r.treeZ,t=1.5+Math.abs(Math.cos(a*.9+r.treeX))*3.4,n=r.treeX+Math.cos(e)*t,i=r.treeZ+Math.sin(e)*t;this.keepOuts.blocked(n,i,.45,r.treeX,r.treeZ)||(r.targetX=n,r.targetZ=i)}this.field.normalAt(r.x,r.z,vM),r.nx=vM.x,r.ny=vM.y,r.nz=vM.z}else if(r.state===`flee_tree`){lN(r,Math.max(.05,(r.treeY-r.treeOriginY)/r.treeScale),r.barkAngle,oN,sN);let t=oN.x,a=oN.z,o=t-r.x,s=a-r.z,c=Math.hypot(o,s);if(c<.38)r.baseY=this.field.heightAt(t,a),r.climbY=0,lN(r,Math.max(.02,(r.baseY-r.treeOriginY)/r.treeScale),r.barkAngle,oN,sN),r.x=oN.x,r.y=oN.y,r.z=oN.z,r.nx=sN.x,r.ny=sN.y,r.nz=sN.z,r.barkHeading=0,r.state=`climbing`;else{let t=o/c,a=s/c,l=r.x-n.x,u=r.z-n.z,d=Math.hypot(l,u);if(d<2.2){let e=(2.2-d)/2.2,n=d>.001?l/d:1,r=d>.001?u/d:0,i=t*-r+a*n>=0?1:-1;t+=(n*1.4+-r*i*1.6)*e,a+=(r*1.4+n*i*1.6)*e}this.keepOuts.steerAway(r.x,r.z,.85,yM,r.treeX,r.treeZ)&&(t+=yM.x*1.6,a+=yM.y*1.6);let f=Math.hypot(t,a)||1;t/=f,a/=f;let p=Math.min(c,6.4*i);r.x+=t*p,r.z+=a*p,r.y=this.field.heightAt(r.x,r.z),r.yaw=Math.atan2(t,a),this.field.normalAt(r.x,r.z,vM),r.nx=vM.x,r.ny=vM.y,r.nz=vM.z,e=1,r.stridePhase+=i*19}}else if(r.state===`climbing`)r.climbY=Math.min(r.climbTarget,r.climbY+4.6*i),lN(r,Math.max(0,(r.baseY+r.climbY-r.treeOriginY)/r.treeScale),r.barkAngle,oN,sN),r.x=oN.x,r.y=oN.y,r.z=oN.z,r.nx=sN.x,r.ny=sN.y,r.nz=sN.z,r.barkHeading=0,e=.9,r.stridePhase+=i*18,r.climbY>=r.climbTarget-.05&&(r.state=`turn_tree`,r.timer=.35);else if(r.state===`turn_tree`)lN(r,Math.max(0,(r.baseY+r.climbY-r.treeOriginY)/r.treeScale),r.barkAngle,oN,sN),r.x=oN.x,r.y=oN.y,r.z=oN.z,r.nx=sN.x,r.ny=sN.y,r.nz=sN.z,r.barkHeading=Math.min(Math.PI,r.barkHeading+Math.PI/.35*i),e=.35,r.stridePhase+=i*10,r.barkHeading>=Math.PI-.02&&(r.barkHeading=Math.PI,r.state=`perched_tree`,r.timer=4.5);else if(r.state===`perched_tree`)lN(r,Math.max(0,(r.baseY+r.climbY-r.treeOriginY)/r.treeScale),r.barkAngle,oN,sN),r.x=oN.x,r.y=oN.y,r.z=oN.z,r.nx=sN.x,r.ny=sN.y,r.nz=sN.z,r.barkHeading=Math.PI,t=0,r.timer<=0&&s>20&&(r.state=`descend_tree`);else if(r.climbY=Math.max(0,r.climbY-3.8*i),lN(r,Math.max(0,(r.baseY+r.climbY-r.treeOriginY)/r.treeScale),r.barkAngle,oN,sN),r.x=oN.x,r.y=oN.y,r.z=oN.z,r.nx=sN.x,r.ny=sN.y,r.nz=sN.z,r.barkHeading=Math.PI,e=.75,r.stridePhase+=i*15,r.climbY<=.05){r.climbY=0,r.state=`forage`,r.timer=1.6;let e=dN(r,r.barkAngle);r.targetX=r.treeX+Math.sin(e)*2.6,r.targetZ=r.treeZ+Math.cos(e)*2.6}r.hopAmp+=(e-r.hopAmp)*Math.min(1,i*12),r.posture+=(t-r.posture)*Math.min(1,i*8)}let l=Math.hypot(r.x-e.position.x,r.y-e.position.y,r.z-e.position.z);if(l>fM||p>=dM||(_M.set(r.x,r.y+.2,r.z),!t.containsPoint(_M)))continue;let h=u*(1-bn.smoothstep(l,50,fM));if(h<.03)continue;let g=r.state===`climbing`||r.state===`turn_tree`||r.state===`perched_tree`||r.state===`descend_tree`,_=g?0:Math.max(0,Math.sin(r.stridePhase))*.14*r.hopAmp*r.scale;xM.set(r.x,r.y+_,r.z),g?cN(r.nx,r.ny,r.nz,r.barkHeading,SM):(vM.set(r.nx,r.ny,r.nz),sk(vM,r.yaw,SM)),CM.setScalar(r.scale),bM.compose(xM,SM,CM),this.bundle.mesh.setMatrixAt(p,bM);let v=this.bundle.anim.array;v[p*4]=r.stridePhase,v[p*4+1]=r.hopAmp,v[p*4+2]=r.posture,v[p*4+3]=r.flickPhase;let y=this.bundle.tint.array;if(y[p*3]=.9+r.coatTint*.18,y[p*3+1]=.86+r.coatTint*.16,y[p*3+2]=.84+r.coatTint*.14,this.bundle.fade.array[p]=h,p++,!g&&m<c.length){let e=c[m++];e.x=r.x,e.y=r.y,e.z=r.z,e.radius=.19*r.scale,e.strength=.62*h*Math.max(.25,1-_*2.2),e.nx=r.nx,e.ny=r.ny,e.nz=r.nz}}let h=this.bundle.mesh;return h.count=p,h.visible=p>0,p>0&&(h.instanceMatrix.needsUpdate=!0,this.bundle.anim.needsUpdate=!0,this.bundle.tint.needsUpdate=!0,this.bundle.fade.needsUpdate=!0),m}dispose(){this.bundle.dispose()}},pN=new dl,mN=new K,hN=32,gN=class{group=new vi;contactSpots;contactSpotCount=0;birds;insects;fireflies;fish;rabbits;squirrels;prevFocus=new W;hasFocus=!1;focusSpeed=0;clock=0;constructor(e,t,n){this.group.name=`Wildlife`;let r=ek(42071),i=new ik([...t.placements??[],...nk]);this.contactSpots=Array.from({length:hN},()=>({x:0,y:0,z:0,radius:.2,strength:0,nx:0,ny:1,nz:0})),this.birds=new Tk(e,t.waterLevel,r,n),this.insects=new oj(e,t.waterLevel,r,n),this.fireflies=new aA(e,t.waterLevel,r),this.fish=new xA(e,t.waterLevel,r,n),this.rabbits=new Sj(e,t.waterLevel,i,r,n),this.squirrels=new fN(e,t.waterLevel,i,r,t.placements,n),this.group.add(this.birds.mesh,this.insects.butterflyMesh,this.insects.dragonflyMesh,this.fireflies.mesh,this.fish.mesh,this.rabbits.mesh,this.squirrels.mesh)}get birdMesh(){return this.birds.mesh}get butterflyMesh(){return this.insects.butterflyMesh}get dragonflyMesh(){return this.insects.dragonflyMesh}get fireflyMesh(){return this.fireflies.mesh}set onSplash(e){this.fish.onSplash=e}get fishMesh(){return this.fish.mesh}get rabbitMesh(){return this.rabbits.mesh}get squirrelMesh(){return this.squirrels.mesh}flockState(e){return this.birds.flockState(e)}allBirds(){return this.birds.allBirds()}fishPositions(){return this.fish.positions()}rabbitState(e){return this.rabbits.info(e)?.state}rabbitInfo(e){return this.rabbits.info(e)}allRabbits(){return this.rabbits.all()}squirrelInfo(e){return this.squirrels.info(e)}allSquirrels(){return this.squirrels.all()}update(e,t,n){let r=Math.max(0,Math.min(n,.1));if(this.clock+=r,!this.hasFocus)this.prevFocus.copy(t),this.hasFocus=!0,this.focusSpeed=0;else if(r>1e-4){let e=Math.hypot(t.x-this.prevFocus.x,t.z-this.prevFocus.z),n=e>4.5?0:e/r;this.focusSpeed+=(n-this.focusSpeed)*Math.min(1,r*8),this.prevFocus.copy(t)}e.updateMatrixWorld(),mN.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),pN.setFromProjectionMatrix(mN);let i=Y.wlAir.value.w,a=Y.wlWet.value;this.birds.update(e,pN,t,this.focusSpeed,r,this.clock,i,a),this.insects.update(e,pN,r,this.clock,i,a),this.fireflies.update(e,pN,this.clock,i,a),this.fish.update(e,pN,r,this.clock,i);let o=0;o=this.rabbits.update(e,pN,t,this.focusSpeed,r,this.clock,i,a,this.contactSpots,o),o=this.squirrels.update(e,pN,t,this.focusSpeed,r,this.clock,i,a,this.contactSpots,o),this.contactSpotCount=o}dispose(){this.birds.dispose(),this.insects.dispose(),this.fireflies.dispose(),this.fish.dispose(),this.rabbits.dispose(),this.squirrels.dispose()}},_N=[[-194,-5,14.5]],vN=e=>e.filter(e=>!e.asset.startsWith(`tree_`)||!_N.some(([t,n,r])=>Math.hypot(e.p[0]-t,e.p[2]-n)<r));async function yN(e){for(let t=0;;t++)try{let{data:n,type:r}=await a5(e,t?{cache:`reload`}:void 0);if(r.includes(`text/html`))throw Error(`missing`);return n.buffer}catch(n){if(t>=p7.length)throw Error(`${e}: ${n instanceof Error?n.message:n}`,{cause:n});await new Promise(e=>{setTimeout(e,p7[t])})}}async function bN(e,t=!0){try{let[t,n,r]=await Promise.all([yN(`${e}world.json`).then(e=>JSON.parse(new TextDecoder().decode(e))),yN(`${e}terrain.bin`),yN(`${e}terrain_splat.bin`)]),i=t.resolution;if(n.byteLength!==i*i*4)throw Error(`terrain.bin has ${n.byteLength} bytes, expected ${i*i*4}`);if(r.byteLength!==i*i*4)throw Error(`terrain_splat.bin has ${r.byteLength} bytes, expected ${i*i*4}`);return t.placements=vN(t.placements??[]),t.markers??=[],{data:t,field:new v5(t.size,i,new Float32Array(n)),splat:new Uint8Array(r),fallback:!1}}catch(e){throw new o5(`The world could not be loaded: ${e instanceof Error?e.message:e}`,{cause:e})}}var xN={low:{pixelRatio:1,shadow:1024,minScale:.55},medium:{pixelRatio:1.25,shadow:2048,minScale:.65},high:{pixelRatio:1.6,shadow:2048,minScale:.6}};function SN(e){return new Promise(t=>{let n=[],r=0,i=setTimeout(()=>t(n),1200),a=o=>{r&&n.push(o-r),r=o,n.length>=e?(clearTimeout(i),t(n)):requestAnimationFrame(a)};requestAnimationFrame(a)})}async function CN(e,t=()=>{}){let n=new ay({antialias:!1,powerPreference:`high-performance`,stencil:!1});n.shadowMap.enabled=!0,n.shadowMap.type=1,n.info.autoReset=!1,n.debug.checkShaderErrors=!1;let r=n.domElement;r.tabIndex=0;let i=document.createElement(`div`);i.id=`ui`,i.style.cssText=`position:absolute;inset:0;z-index:10;pointer-events:none`,e.append(r,i),t(.03,`Reading the land`);let a=`./assets/`,o=await bN(`${a}world/`),s=o.data.waterLevel;Y.wlWorld.value.set(o.data.size,o.data.resolution,s),Y.wlNoise.value=l7(),dT(o.data,o.splat),u7(o.field,o.splat);let c={quality:`medium`,volume:.7,sensitivity:1,invertY:!1,padUpLooksUp:!0},l=new ea,u=new ap(55,1,.1,3500);l.add(u);let d=new _5(o.field),f=new E7(`${a}models/`);await f.loadAll([...d7,...o.data.placements.map(e=>e.asset)],(e,n)=>t(.08+.8*e/n,`Growing the woods`)),t(.9,`Raising the hills`);let p=new aT(l),m=new wE(o.field),h=new gT(o.field,o.splat),g=new hE(o.data,f,d,!1),_=bO(o.data,e=>f.record(e)?.lods),v=new wO(s,_),y=new gN(o.field,o.data,e=>f.record(e)?.lods),b=new W;y.onSplash=(e,t,n)=>S.emit(`splash`,b.set(e,t,n),{scale:.45});let x=new gD(new iD(o.data,e=>f.record(e)?.lods,(e,t)=>d.roofAt(e,t))),S=new gO,C=new fw;for(let e of o.data.placements){if(e.asset!==`hut`)continue;let t=new _i;t.position.set(e.p[0],e.p[1]+1.5*e.s,e.p[2]),l.add(t),f.fires.push({root:t,flame:null})}let w=new yw(d),T=oT(),E=new aO(o.field,o.splat,o.data.resolution,s,T,f.bodies);l.add(p.group,m.group,h.group,g.group,v.mesh,E.group,y.group,x.group,S.mesh,S.slashMesh,w.mesh);let D=new eE(r,c),O=new lw,k=new aE(n,4),A=new nE,j=0,M={scene:l,camera:u,renderer:n,world:o.data,physics:d,assets:f,input:D,audio:O,vfx:S,env:p,settings:c,events:T,uiRoot:i,get time(){return j},paused:!1,timeScale:1,focus:new W,renderNow:()=>{re||(u.updateMatrixWorld(),Y.wlFocus.value.copy(M.focus),p.update(0,u,M.focus,0),m.update(u,p,c.quality),h.update(u,c.quality),g.update(u,M.focus,c.quality,0,p),v.update(u),x.update(u,0),k.render(l,u,Y.wlAir.value.w))}};O.setWorld(o.data,M.events),p.setEvents(M.events),x.setWorld(o.data,M.events);let N=await SN(24),P=[],F=new AbortController,I={fps:0,cpuMs:0,drawCalls:0,triangles:0,scale:1,programs:0},ee=``,te=!1,ne=0,re=!1,ie=new Set;function ae(){let t=Math.max(1,e.clientWidth),r=Math.max(1,e.clientHeight),i=Math.min(devicePixelRatio||1,xN[c.quality].pixelRatio);n.setPixelRatio(i),n.setSize(t,r,!1),k.setSize(t*i,r*i),u.aspect=t/r,u.updateProjectionMatrix()}function oe(){ee=c.quality,p.setShadowSize(xN[c.quality].shadow),fe.setMin(xN[c.quality].minScale),k.scale=1,ae()}let se=new ResizeObserver(ae);se.observe(e),r.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),re=!0},{signal:F.signal}),r.addEventListener(`webglcontextrestored`,()=>{re=!1,p.setShadowSize(xN[c.quality].shadow)},{signal:F.signal}),document.addEventListener(`visibilitychange`,()=>{ne=0},{signal:F.signal});let ce=new Set;function le(e,t){ie.add(e);let n=`${e.name}: ${t instanceof Error?t.message:t}`;ce.has(n)||(ce.add(n),console.error(`System ${e.name} failed`,t))}function ue(e){let t=0;if(M.paused)D.dropFixedEdges();else{t=e*Math.min(4,Math.max(0,M.timeScale));let n=A.advance(t);for(let e=0;e<n&&!M.paused;e++){D.begin(`fixed`);for(let e of P)try{e.fixedUpdate?.(tE)}catch(t){le(e,t)}D.end(`fixed`),j+=tE}}return t}function de(e){let t=performance.now();ee!==c.quality&&oe(),D.poll(e);let r=ue(e);D.begin(`frame`);for(let e of P)try{e.update?.(r,A.alpha)}catch(t){le(e,t)}D.end(`frame`),u.updateMatrixWorld(),Y.wlTime.value+=r,Y.wlFocus.value.copy(M.focus);let i=Math.hypot(u.position.x-M.focus.x,u.position.y-M.focus.y-1.1,u.position.z-M.focus.z);Y.wlSubject.value.set(M.focus.x,M.focus.y+1.1,M.focus.z,Math.min(1,Math.max(0,(18-i)/4))),p.update(r,u,M.focus,e),C.update(f.fires,l,M.focus,j,p.darkness),m.update(u,p,c.quality),h.update(u,c.quality),g.update(u,M.focus,c.quality,e,p),v.update(u),E.update(M.focus,u,r),y.update(u,M.focus,r),w.update(f.bodies,l,u.position,y.contactSpots,y.contactSpotCount),x.update(u,r,p.gust),S.update(r),O.update(u,Y.wlWind.value.z,Y.wlWet.value,M.paused),n.info.reset(),re||k.render(l,u,Y.wlAir.value.w),I.drawCalls=n.info.render.calls,I.triangles=n.info.render.triangles,I.programs=n.info.programs?.length??0,I.cpuMs+=(performance.now()-t-I.cpuMs)*.05}let fe=new sT;fe.calibrate(N);function pe(e){let t=ne?(e-ne)/1e3:tE;ne=e,function(e){k.scale=fe.update(e*1e3),I.scale=k.scale,fe.frameMs&&(I.fps=1e3/fe.frameMs)}(t),de(A.clamp(t))}let me={ctx:M,async addSystem(e){await e.init?.(M),P.push(e)},start(){te||(te=!0,oe(),u.updateMatrixWorld(),p.update(0,u,M.focus),n.setAnimationLoop(pe),r.focus())},dispose(){n.setAnimationLoop(null),te=!1;for(let e of[...P].reverse())e.dispose?.();P.length=0,F.abort(),se.disconnect(),D.dispose(),O.dispose(),S.dispose(),x.dispose(),y.dispose(),E.dispose(),w.dispose(),v.dispose(),_.texture.dispose(),g.dispose(),h.dispose(),m.dispose(),p.dispose(),f.dispose(),k.dispose();for(let e of[Y.wlHeight,Y.wlNormal,Y.wlSplat,Y.wlNoise])e.value?.dispose(),e.value=null;n.dispose(),r.remove(),i.remove()}};return t(1,`Ready`),me}var wN=new Set([`Escape`,`Shift`,`Control`,`Alt`,`Meta`,`CapsLock`,`Dead`,`Unidentified`]),TN=e=>!e.ctrlKey&&!e.metaKey&&!e.altKey&&!wN.has(e.key)&&!/^F\d+$/.test(e.key),EN=()=>(navigator.getGamepads?.()??[]).reduce((e,t)=>e+(t?.connected?t.buttons.filter(e=>e.pressed).length:0),0),eP=()=>EN()>0;function tP(e=window,t=eP){return new Promise(n=>{let r=new AbortController,i={signal:r.signal,capture:!0},a=t(),o=setInterval(()=>{let e=t();e&&!a&&s(),a=e},50),s=()=>{clearInterval(o),r.abort(),n()},c=e=>{e.preventDefault(),e.stopImmediatePropagation(),s()};e.addEventListener(`pointerdown`,t=>{c(t),function(e){let t=new AbortController,n={signal:t.signal,capture:!0};e.addEventListener(`click`,e=>{e.detail&&(e.preventDefault(),e.stopImmediatePropagation(),t.abort())},n),e.addEventListener(`pointerdown`,()=>t.abort(),n)}(e)},i),e.addEventListener(`keydown`,e=>{TN(e)?e.repeat||c(e):e.stopImmediatePropagation()},i)})}function nP(e,t,n,r=window,i=EN){r.addEventListener(`keydown`,n=>{let r=n;e()&&(r.key===`Escape`||TN(r))&&(r.preventDefault(),r.repeat||t())},{signal:n,capture:!0});let a=1/0;return()=>{if(!e()){a=1/0;return}let n=i();n>a&&t(),a=n}}var rP=[`Walk up behind a creature that has not noticed you. A sneak attack does double damage.`,`Raise your shield at the last moment to parry a blow, then strike while the creature reels.`,`Dodge just before a blow lands, and the world slows down for a moment.`,`Attack while falling from high up to plunge down on whatever is below.`,`Rest at a campfire to heal and save your journey. You also wake there after a defeat.`,`Almost any cliff can be climbed if your stamina lasts. Look for a ledge where you can catch your breath.`,`Leap from a height and open your glider to cross the valley.`,`An apple restores half a seal of health, a mushroom a whole one.`,`Look for chests off the road. Some hold what makes you stronger for good.`,`Tired in the water? Stay still and float. It costs no stamina.`,`Elder Tamsin waits by the fire on the Sunrest Plateau. She knows where the beacons stand.`],iP=function(e=Math.random,t=rP){let n=[],r=``;return()=>(n.length||(n=t.filter(e=>e!==r)),r=n.splice(Math.floor(e()*n.length),1)[0])}(),aP=`modulepreload`,oP=function(e,t){return new URL(e,t).href},sP={},cP={},lP=function(e){return e.pathname.endsWith(`.css`)},uP=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},dP=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=oP(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=lP(i);return uP(sP,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?cP[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:aP,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete cP[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(cP[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},fP=document.getElementById(`loading`),pP=fP.querySelector(`.bar i`),mP=fP.querySelector(`.pct`),hP=fP.querySelector(`.step`),gP=fP.querySelector(`.tip`);function _P(){gP.textContent=iP();let e=0,t=setInterval(()=>{gP.classList.add(`off`),e=window.setTimeout(()=>{gP.textContent=iP(),gP.classList.remove(`off`)},300)},6e3);return()=>{clearInterval(t),clearTimeout(e)}}(async function(){let e=_P(),t=await CN(document.getElementById(`game`),(e,t)=>{pP.style.transform=`translateX(${(e-1)*100}%)`,mP.textContent=`${Math.round(e*100)}%`,hP.textContent=t}),n=[];{let e=Object.assign({"./gameplay/index.ts":()=>dP(()=>import(`./gameplay-kICPi8OR.js`),[],import.meta.url)})[`./gameplay/index.ts`];if(e)n=(await e()).createGameplay(t.ctx);else throw Error(`The gameplay module is missing from this build`)}for(let e of n)await t.addSystem(e);hP.textContent=matchMedia(`(pointer: coarse)`).matches?`Tap to begin`:`Click or press any key`,fP.classList.add(`ready`),await tP(),e(),t.start(),fP.classList.add(`done`),setTimeout(()=>fP.remove(),1e3)})().catch(function(e){console.error(e),fP.remove(),document.getElementById(`fatal`)?.remove();let t=document.createElement(`div`);t.id=`fatal`,t.setAttribute(`role`,`alert`);let{title:n,text:r}=function(e){let t=e instanceof Error?e.message:String(e);return e instanceof o5||/failed to fetch|dynamically imported module|importing a module script|networkerror|load failed/i.test(t)?{title:`Wildlands could not finish loading`,text:`Part of the game did not download. Check your connection, then reload. Your saved journey is safe.`}:/webgl/i.test(t)?{title:`Wildlands could not start`,text:`The game needs WebGL 2. Check that hardware acceleration is on in your browser, then reload.`}:{title:`Wildlands could not start`,text:`Something went wrong while starting. Reload to try again. Your saved journey is safe.`}}(e),i=document.createElement(`div`);i.className=`sheet`;let a=document.createElement(`h1`);a.textContent=n;let o=document.createElement(`p`);o.textContent=r;let s=document.createElement(`button`);s.textContent=`Reload`,s.onclick=()=>location.reload();let c=document.createElement(`pre`);c.textContent=e instanceof Error?e.stack??e.message:String(e),i.append(a,o,s,c),t.append(i),document.body.append(t),s.focus()});export{vu as A,K as C,ou as D,gu as E,U as F,W as I,dr as L,ho as M,yu as N,xn as O,bu as P,L as S,_s as T,vi as _,lm as a,s as b,To as c,mu as d,Sc as f,dl as g,uo as h,sm as i,nd as j,t as k,pu as l,Tr as m,nP as n,fu as o,St as p,of as r,so as s,iP as t,q as u,Ec as v,cc as w,at as x,mp as y};