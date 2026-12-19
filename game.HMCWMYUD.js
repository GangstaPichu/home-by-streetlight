var jd=0,Kc=1,Qd=2;var Ls=1,tf=2,Lr=3,ps=0,ei=1,zi=2,zs=0,zr=1,xn=2,jc=3,Qc=4,Cl=5;var ks=100,ef=101,nf=102,sf=103,Il=104,rf=200,Fa=201,af=202,of=203,tu=204,eu=205,lf=206,hf=207,cf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,tl=0,el=1,il=2,Mr=3,nl=4,sl=5,rl=6,al=7,iu=0,xf=1,yf=2,yn=0,nu=1,su=2,ru=3,au=4,ou=5,lu=6,hu=7;var cu=300,Ds=301,kr=302,Pl=303,Ll=304,br=1e3,pn=1001,ol=1002,Ke=1003,vf=1004;var Ua=1005;var He=1006,zl=1007;var sn=1008;var di=1009,uu=1010,du=1011,Dr=1012,kl=1013,Xi=1014,ui=1015,rn=1016,Dl=1017,Nl=1018,Ns=1020,fu=35902,Oa=35899,pu=1021,Ba=1022,vi=1023,On=1026,Wn=1027,Nr=1028,Ha=1029,vn=1030,Fl=1031;var Ul=1033,Ga=33776,Va=33777,Wa=33778,Xa=33779,Ol=35840,Bl=35841,Hl=35842,Gl=35843,Vl=36196,Wl=37492,Xl=37496,$l=37488,ql=37489,$a=37490,Yl=37491,Zl=37808,Jl=37809,Kl=37810,jl=37811,Ql=37812,th=37813,eh=37814,ih=37815,nh=37816,sh=37817,rh=37818,ah=37819,oh=37820,lh=37821,hh=36492,ch=36494,uh=36495,dh=36283,fh=36284,qa=36285,ph=36286;var ca=2300,ll=2301,jo=2302,Hc=2303,Gc=2400,Vc=2401,Wc=2402;var _f=3200;var mh=0,Mf=1,Xn="",yi="srgb",ua="srgb-linear",da="linear",de="srgb";var Qo=7680;var bf=519,wf=512,Sf=513,Ef=514,mu=515,Tf=516,Af=517,gu=518,xu=519,yu=35044;var Ya="300 es",Gi=2e3,wr=2001;function vm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function _m(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function fa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rf(){let s=fa("canvas");return s.style.display="block",s}var _d={},Sr=null;function pa(...s){let t="THREE."+s.shift();Sr?Sr("log",t,...s):console.log(t,...s)}function Cf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ut(...s){s=Cf(s);let t="THREE."+s.shift();if(Sr)Sr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Bt(...s){s=Cf(s);let t="THREE."+s.shift();if(Sr)Sr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ha(...s){let t=s.join(" ");t in _d||(_d[t]=!0,Ut(...s))}function If(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Pf={[tl]:tl,[il]:rl,[nl]:nl,[Mr]:sl,[el]:el,[rl]:il,[al]:al,[sl]:Mr},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pc=Math.PI/180,hl=180/Math.PI;function Fs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[s&255]+li[s>>8&255]+li[s>>16&255]+li[s>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Mm(s,t){return(s%t+t)%t}function mc(s,t,e){return(1-e)*s+e*t}function Lf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(s,t){if(t.constructor===Float32Array)return s;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function kf(s,t){if(t.constructor===Float32Array)return s;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},be=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==d||h!==f||c!==g){let p=l*d+h*f+c*g+u*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,l=l*m+d*o,h=h*m+f*o,c=c*m+g*o,u=u*m+v*o}else{l=l*m+d*o,h=h*m+f*o,c=c*m+g*o,u=u*m+v*o;let _=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=_,h*=_,c*=_,u*=_}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+c*u+l*f-h*d,t[e+1]=l*g+c*d+h*u-o*f,t[e+2]=h*g+c*f+o*d-l*u,t[e+3]=c*g-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+h)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-h)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+n*h-r*l,this._y=n*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),c=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=n+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gc.copy(this).projectOnVector(t),this.sub(gc)}reflect(t){return this.sub(gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new P,Md=new be,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h)}set(t,e,i,n,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=n[0],p=n[3],m=n[6],_=n[1],w=n[4],M=n[7],R=n[2],C=n[5],y=n[8];return r[0]=a*v+o*_+l*R,r[3]=a*p+o*w+l*C,r[6]=a*m+o*M+l*y,r[1]=h*v+c*_+u*R,r[4]=h*p+c*w+u*C,r[7]=h*m+c*M+u*y,r[2]=d*v+f*_+g*R,r[5]=d*p+f*w+g*C,r[8]=d*m+f*M+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*r*c+i*o*l+n*r*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*r,f=h*r-a*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(n*h-c*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(c*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-h*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return ha("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(t,e)),this}rotate(t){return ha("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return ha("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new Ht,bd=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bm(){let s={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(n.r=Un(n.r),n.g=Un(n.g),n.b=Un(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(n.r=_r(n.r),n.g=_r(n.g),n.b=_r(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xn?da:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ua]:{primaries:t,whitePoint:i,transfer:da,toXYZ:bd,fromXYZ:wd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:t,whitePoint:i,transfer:de,toXYZ:bd,fromXYZ:wd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),s}var Qt=bm();function Un(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ir,cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ir===void 0&&(ir=fa("canvas")),ir.width=t.width,ir.height=t.height;let n=ir.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ir}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Un(e[i]/255)*255):e[i]=Un(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wm=0,Er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(yc(n[a].image)):r.push(yc(n[a]))}else r=yc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function yc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?cl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Sm=0,vc=new P,_i=class s extends mn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=pn,n=pn,r=He,a=sn,o=vi,l=di,h=s.DEFAULT_ANISOTROPY,c=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Fs(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case br:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case br:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=cu;_i.DEFAULT_ANISOTROPY=1;var Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,M=(f+1)/2,R=(m+1)/2,C=(c+d)/4,y=(u+v)/4,E=(g+p)/4;return w>M&&w>R?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=C/i,r=y/i):M>R?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=C/n,r=E/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=y/r,n=E/r),this.set(i,n,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(d-c)/_,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends mn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new _i({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},De=class extends ul{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ma=class extends _i{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends _i{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,h,c,u,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h,c,u,d,f,g,v,p)}set(t,e,i,n,r,a,o,l,h,c,u,d,f,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),a=1/nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*c,f=a*u,g=o*c,v=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=d-v*h,e[9]=-o*l,e[2]=v-d*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,g=h*c,v=h*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,g=h*c,v=h*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*c,e[9]=v-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,f=a*u,g=o*c,v=o*u;e[0]=l*c,e[4]=g*h-f,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=f*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*h,g=o*l,v=o*h;e[0]=l*c,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*h,g=o*l,v=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=a*c,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Em,t,Tm)}lookAt(t,e,i){let n=this.elements;return Ni.subVectors(t,e),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),rs.crossVectors(i,Ni),rs.lengthSq()===0&&(Math.abs(i.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),rs.crossVectors(i,Ni)),rs.normalize(),So.crossVectors(Ni,rs),n[0]=rs.x,n[4]=So.x,n[8]=Ni.x,n[1]=rs.y,n[5]=So.y,n[9]=Ni.y,n[2]=rs.z,n[6]=So.z,n[10]=Ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],_=i[3],w=i[7],M=i[11],R=i[15],C=n[0],y=n[4],E=n[8],L=n[12],I=n[1],D=n[5],O=n[9],X=n[13],N=n[2],V=n[6],$=n[10],Z=n[14],ot=n[3],j=n[7],et=n[11],nt=n[15];return r[0]=a*C+o*I+l*N+h*ot,r[4]=a*y+o*D+l*V+h*j,r[8]=a*E+o*O+l*$+h*et,r[12]=a*L+o*X+l*Z+h*nt,r[1]=c*C+u*I+d*N+f*ot,r[5]=c*y+u*D+d*V+f*j,r[9]=c*E+u*O+d*$+f*et,r[13]=c*L+u*X+d*Z+f*nt,r[2]=g*C+v*I+p*N+m*ot,r[6]=g*y+v*D+p*V+m*j,r[10]=g*E+v*O+p*$+m*et,r[14]=g*L+v*X+p*Z+m*nt,r[3]=_*C+w*I+M*N+R*ot,r[7]=_*y+w*D+M*V+R*j,r[11]=_*E+w*O+M*$+R*et,r[15]=_*L+w*X+M*Z+R*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15],_=l*f-h*d,w=o*f-h*u,M=o*d-l*u,R=a*f-h*c,C=a*d-l*c,y=a*u-o*c;return e*(v*_-p*w+m*M)-i*(g*_-p*R+m*C)+n*(g*w-v*R+m*y)-r*(g*M-v*C+p*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-i*(r*c-o*l)+n*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],_=e*o-i*a,w=e*l-n*a,M=e*h-r*a,R=i*l-n*o,C=i*h-r*o,y=n*h-r*l,E=c*v-u*g,L=c*p-d*g,I=c*m-f*g,D=u*p-d*v,O=u*m-f*v,X=d*m-f*p,N=_*X-w*O+M*D+R*I-C*L+y*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/N;return t[0]=(o*X-l*O+h*D)*V,t[1]=(n*O-i*X-r*D)*V,t[2]=(v*y-p*C+m*R)*V,t[3]=(d*C-u*y-f*R)*V,t[4]=(l*I-a*X-h*L)*V,t[5]=(e*X-n*I+r*L)*V,t[6]=(p*M-g*y-m*w)*V,t[7]=(c*y-d*M+f*w)*V,t[8]=(a*O-o*I+h*E)*V,t[9]=(i*I-e*O-r*E)*V,t[10]=(g*C-v*M+m*_)*V,t[11]=(u*M-c*C-f*_)*V,t[12]=(o*L-a*D-l*E)*V,t[13]=(e*D-i*L+n*E)*V,t[14]=(v*w-g*R-p*_)*V,t[15]=(c*R-u*w+d*_)*V,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,d=r*h,f=r*c,g=r*u,v=a*c,p=a*u,m=o*u,_=l*h,w=l*c,M=l*u,R=i.x,C=i.y,y=i.z;return n[0]=(1-(v+m))*R,n[1]=(f+M)*R,n[2]=(g-w)*R,n[3]=0,n[4]=(f-M)*C,n[5]=(1-(d+m))*C,n[6]=(p+_)*C,n[7]=0,n[8]=(g+w)*y,n[9]=(p-_)*y,n[10]=(1-(d+v))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=nr.set(n[0],n[1],n[2]).length(),o=nr.set(n[4],n[5],n[6]).length(),l=nr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ji.copy(this);let h=1/a,c=1/o,u=1/l;return Ji.elements[0]*=h,Ji.elements[1]*=h,Ji.elements[2]*=h,Ji.elements[4]*=c,Ji.elements[5]*=c,Ji.elements[6]*=c,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,e.setFromRotationMatrix(Ji),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Gi,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Gi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===wr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Gi,l=!1){let h=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Gi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===wr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},nr=new P,Ji=new $t,Em=new P(0,0,0),Tm=new P(1,1,1),rs=new P,So=new P,Ni=new P,Sd=new $t,Ed=new be,Li=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-te(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Am=0,Td=new P,sr=new be,Ln=new $t,Eo=new P,ta=new P,Rm=new P,Cm=new be,Ad=new P(1,0,0),Rd=new P(0,1,0),Cd=new P(0,0,1),Id={type:"added"},Im={type:"removed"},rr={type:"childadded",child:null},_c={type:"childremoved",child:null},je=class s extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Li,i=new be,n=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new $t},normalMatrix:{value:new Ht}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Ad,t)}rotateY(t){return this.rotateOnAxis(Rd,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return Td.copy(t).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ad,t)}translateY(t){return this.translateOnAxis(Rd,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Eo.copy(t):Eo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ta,Eo,this.up):Ln.lookAt(Eo,ta,this.up),this.quaternion.setFromRotationMatrix(Ln),n&&(Ln.extractRotation(n.matrixWorld),sr.setFromRotationMatrix(Ln),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Id),rr.child=t,this.dispatchEvent(rr),rr.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Im),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Id),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,t,Rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,Cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new P(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var le=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pm={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),m=this._getHandJoint(h,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},To={h:0,s:0,l:0};function Mc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Qt.workingColorSpace){if(t=Mm(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Mc(a,r,t+1/3),this.g=Mc(a,r,t),this.b=Mc(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,n),this}setStyle(t,e=yi){function i(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yi){let i=Df[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yi){return Qt.workingToColorSpace(hi.copy(this),t),Math.round(te(hi.r*255,0,255))*65536+Math.round(te(hi.g*255,0,255))*256+Math.round(te(hi.b*255,0,255))}getHexString(t=yi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(hi.copy(this),e);let i=hi.r,n=hi.g,r=hi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=yi){Qt.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,n=hi.b;return t!==yi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(To);let i=mc(as.h,To.h,e),n=mc(as.s,To.s,e),r=mc(as.l,To.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new wt;wt.NAMES=Df;var xa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wi=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ki=new P,zn=new P,bc=new P,kn=new P,ar=new P,or=new P,Pd=new P,wc=new P,Sc=new P,Ec=new P,Tc=new Re,Ac=new Re,Rc=new Re,Fn=class s{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ki.subVectors(t,e),n.cross(Ki);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ki.subVectors(n,e),zn.subVectors(i,e),bc.subVectors(t,e);let a=Ki.dot(Ki),o=Ki.dot(zn),l=Ki.dot(bc),h=zn.dot(zn),c=zn.dot(bc),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-o*c)*d,g=(a*c-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Tc.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,i),Rc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Ac,r.y),a.addScaledVector(Rc,r.z),a}static isFrontFacing(t,e,i,n){return Ki.subVectors(i,e),zn.subVectors(t,e),Ki.cross(zn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Ki.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ar.subVectors(n,i),or.subVectors(r,i),wc.subVectors(t,i);let l=ar.dot(wc),h=or.dot(wc);if(l<=0&&h<=0)return e.copy(i);Sc.subVectors(t,n);let c=ar.dot(Sc),u=or.dot(Sc);if(c>=0&&u<=c)return e.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(i).addScaledVector(ar,a);Ec.subVectors(t,r);let f=ar.dot(Ec),g=or.dot(Ec);if(g>=0&&f<=g)return e.copy(r);let v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(i).addScaledVector(or,o);let p=c*g-f*u;if(p<=0&&u-c>=0&&f-g>=0)return Pd.subVectors(r,n),o=(u-c)/(u-c+(f-g)),e.copy(n).addScaledVector(Pd,o);let m=1/(p+v+d);return a=v*m,o=d*m,e.copy(i).addScaledVector(ar,a).addScaledVector(or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ji):ji.fromBufferAttribute(r,a),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ao.copy(i.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ea),Ro.subVectors(this.max,ea),lr.subVectors(t.a,ea),hr.subVectors(t.b,ea),cr.subVectors(t.c,ea),os.subVectors(hr,lr),ls.subVectors(cr,hr),ws.subVectors(lr,cr);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-ws.z,ws.y,os.z,0,-os.x,ls.z,0,-ls.x,ws.z,0,-ws.x,-os.y,os.x,0,-ls.y,ls.x,0,-ws.y,ws.x,0];return!Cc(e,lr,hr,cr,Ro)||(e=[1,0,0,0,1,0,0,0,1],!Cc(e,lr,hr,cr,Ro))?!1:(Co.crossVectors(os,ls),e=[Co.x,Co.y,Co.z],Cc(e,lr,hr,cr,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Dn=[new P,new P,new P,new P,new P,new P,new P,new P],ji=new P,Ao=new Pi,lr=new P,hr=new P,cr=new P,os=new P,ls=new P,ws=new P,ea=new P,Ro=new P,Co=new P,Ss=new P;function Cc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Ss.fromArray(s,r);let o=n.x*Math.abs(Ss.x)+n.y*Math.abs(Ss.y)+n.z*Math.abs(Ss.z),l=t.dot(Ss),h=e.dot(Ss),c=i.dot(Ss);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Be=new P,Io=new Ft,Lm=0,fe=class extends mn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yu,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=t!==void 0?gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kf(t,this.array)}};var ya=class extends fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var va=class extends fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},zm=new Pi,ia=new P,Ic=new P,ti=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zm.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);let e=ia.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ia,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(Ic)),this.expandByPoint(ia.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},km=0,Hi=new $t,Pc=new je,ur=new P,Fi=new Pi,na=new Pi,Je=new P,ue=class s extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vm(t)?va:ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hi.makeRotationFromQuaternion(t),this.applyMatrix4(Hi),this}rotateX(t){return Hi.makeRotationX(t),this.applyMatrix4(Hi),this}rotateY(t){return Hi.makeRotationY(t),this.applyMatrix4(Hi),this}rotateZ(t){return Hi.makeRotationZ(t),this.applyMatrix4(Hi),this}translate(t,e,i){return Hi.makeTranslation(t,e,i),this.applyMatrix4(Hi),this}scale(t,e,i){return Hi.makeScale(t,e,i),this.applyMatrix4(Hi),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(Fi.min,na.min),Fi.expandByPoint(Je),Je.addVectors(Fi.max,na.max),Fi.expandByPoint(Je)):(Fi.expandByPoint(na.min),Fi.expandByPoint(na.max))}Fi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Je.fromBufferAttribute(o,h),l&&(ur.fromBufferAttribute(t,h),Je.add(ur)),n=Math.max(n,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new P,l[L]=new P;let c=new P,u=new P,d=new P,f=new Ft,g=new Ft,v=new Ft,p=new P,m=new P;function _(L,I,D){h[L]=h[I]=h[D]=1,c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,D),u.sub(c),d.sub(c),g.sub(f),v.sub(f);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(O),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(O),o[L].add(p),o[I].add(p),o[D].add(p),l[L].add(m),l[I].add(m),l[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,I=w.length;L<I;++L){let D=w[L],O=D.start,X=D.count;for(let N=O,V=O+X;N<V;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new P,R=new P,C=new P,y=new P;function E(L){C.fromBufferAttribute(n,L),y.copy(C);let I=o[L];M.copy(I),M.sub(C.multiplyScalar(C.dot(I))).normalize(),R.crossVectors(y,I);let O=R.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,O)}for(let L=0,I=i.count;L<I;++L)h[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new P,r=new P,a=new P,o=new P,l=new P,h=new P,c=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let m=0;m<c;m++)d[g++]=h[f++]}return new fe(d,c,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(n[l]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ld(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Fs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var xi=new P,Ar=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?gh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix4(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.applyNormalMatrix(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.transformDirection(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kf(t,this.data.array)}},Lc=new P,Dm=new P,Nm=new Ht,Qi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Lc.subVectors(i,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Lc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Nm.getNormalMatrix(t),n=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fm=0,gn=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=zr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=eu,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ft().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},cs=class extends gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dr,sa=new P,fr=new P,pr=new P,mr=new Ft,ra=new Ft,Nf=new $t,Po=new P,aa=new P,Lo=new P,zd=new Ft,zc=new Ft,kd=new Ft,Rs=class extends je{constructor(t=new cs){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _a(e,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Ar(i,3,0,!1)),dr.setAttribute("uv",new Ar(i,2,3,!1))}this.geometry=dr,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-pr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;zo(Po.set(-.5,-.5,0),pr,a,fr,n,r),zo(aa.set(.5,-.5,0),pr,a,fr,n,r),zo(Lo.set(.5,.5,0),pr,a,fr,n,r),zd.set(0,0),zc.set(1,0),kd.set(1,1);let o=t.ray.intersectTriangle(Po,aa,Lo,!1,sa);if(o===null&&(zo(aa.set(-.5,.5,0),pr,a,fr,n,r),zc.set(0,1),o=t.ray.intersectTriangle(Po,Lo,aa,!1,sa),o===null))return;let l=t.ray.origin.distanceTo(sa);l<t.near||l>t.far||e.push({distance:l,point:sa.clone(),uv:Fn.getInterpolation(sa,Po,aa,Lo,zd,zc,kd,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function zo(s,t,e,i,n,r){mr.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(ra.x=r*mr.x-n*mr.y,ra.y=n*mr.x+r*mr.y):ra.copy(mr),s.copy(t),s.x+=ra.x,s.y+=ra.y,s.applyMatrix4(Nf)}var Nn=new P,kc=new P,ko=new P,Do=new P,Ma=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){kc.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Do.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ko),o=Do.dot(this.direction),l=-Do.dot(ko),h=Do.lengthSq(),c=Math.abs(1-a*a),u,d,f,g;if(c>0)if(u=a*l-o,d=a*o-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let v=1/c;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(kc).addScaledVector(ko,d),f}intersectSphere(t,e){if(t.radius<0)return null;Nn.subVectors(t.center,this.origin);let i=Nn.dot(this.direction),n=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=i.x-a.x,_=i.y-a.y,w=i.z-a.z,M=Math.abs(l),R=Math.abs(h),C=Math.abs(c),y,E,L,I,D,O,X,N,V,$,Z,ot;if(M>=R&&M>=C?(L=l,O=u,V=g,ot=m,l>=0?(y=h,E=c,I=d,D=f,X=v,N=p,$=_,Z=w):(y=c,E=h,I=f,D=d,X=p,N=v,$=w,Z=_)):R>=C?(L=h,O=d,V=v,ot=_,h>=0?(y=c,E=l,I=f,D=u,X=p,N=g,$=w,Z=m):(y=l,E=c,I=u,D=f,X=g,N=p,$=m,Z=w)):(L=c,O=f,V=p,ot=w,c>=0?(y=l,E=h,I=u,D=d,X=g,N=v,$=m,Z=_):(y=h,E=l,I=d,D=u,X=v,N=g,$=_,Z=m)),L===0)return null;let j=y/L,et=E/L,nt=1/L,Et=I-j*O,Gt=D-et*O,tt=X-j*V,xt=N-et*V,bt=$-j*ot,Nt=Z-et*ot,yt=bt*xt-Nt*tt,Wt=Et*Nt-Gt*bt,_e=tt*Gt-xt*Et;if(n){if(yt<0||Wt<0||_e<0)return null}else if((yt<0||Wt<0||_e<0)&&(yt>0||Wt>0||_e>0))return null;let Pt=yt+Wt+_e;if(Pt===0)return null;let he=nt*(yt*O+Wt*V+_e*ot);return(Pt>0?he<0:he>0)?null:this.at(he/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dd=new $t,Es=new Ma,No=new ti,Nd=new P,Fo=new P,Uo=new P,Oo=new P,Dc=new P,Bo=new P,Fd=new P,Ho=new P,re=class extends je{constructor(t=new ue,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Bo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(Dc.fromBufferAttribute(u,t),a?Bo.addScaledVector(Dc,c):Bo.addScaledVector(Dc.sub(e),c))}e.add(Bo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(No.containsPoint(Es.origin)===!1&&(Es.intersectSphere(No,Nd)===null||Es.origin.distanceToSquared(Nd)>(t.far-t.near)**2))&&(Dd.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Dd),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,R=w;M<R;M+=3){let C=o.getX(M),y=o.getX(M+1),E=o.getX(M+2);n=Go(this,m,t,i,h,c,u,C,y,E),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let _=o.getX(p),w=o.getX(p+1),M=o.getX(p+2);n=Go(this,a,t,i,h,c,u,_,w,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,R=w;M<R;M+=3){let C=M,y=M+1,E=M+2;n=Go(this,m,t,i,h,c,u,C,y,E),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let _=p,w=p+1,M=p+2;n=Go(this,a,t,i,h,c,u,_,w,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Um(s,t,e,i,n,r,a,o){let l;if(t.side===ei?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===ps,o),l===null)return null;Ho.copy(o),Ho.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Ho);return h<e.near||h>e.far?null:{distance:h,point:Ho.clone(),object:s}}function Go(s,t,e,i,n,r,a,o,l,h){s.getVertexPosition(o,Fo),s.getVertexPosition(l,Uo),s.getVertexPosition(h,Oo);let c=Um(s,t,e,i,Fo,Uo,Oo,Fd);if(c){let u=new P;Fn.getBarycoord(Fd,Fo,Uo,Oo,u),n&&(c.uv=Fn.getInterpolatedAttribute(n,o,l,h,u,new Ft)),r&&(c.uv1=Fn.getInterpolatedAttribute(r,o,l,h,u,new Ft)),a&&(c.normal=Fn.getInterpolatedAttribute(a,o,l,h,u,new P),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new P,materialIndex:0};Fn.getNormal(Fo,Uo,Oo,d.normal),c.face=d,c.barycoord=u}return c}var Vi=class extends _i{constructor(t=null,e=1,i=1,n,r,a,o,l,h=Ke,c=Ke,u,d){super(null,a,o,l,h,c,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class extends fe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new $t,Ud=new $t,Vo=[],Od=new Pi,Om=new $t,oa=new re,la=new ti,tn=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Om)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),Od.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),la.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(la)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),t.ray.intersectsSphere(la)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,gr),Ud.multiplyMatrices(i,gr),oa.matrixWorld=Ud,oa.raycast(t,Vo);for(let a=0,o=Vo.length;a<o;a++){let l=Vo[a];l.instanceId=r,l.object=this,e.push(l)}Vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(n*this.count),n,this.count,Nr,ui));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ts=new ti,Bm=new Ft(.5,.5),Wo=new P,en=class{constructor(t=new Qi,e=new Qi,i=new Qi,n=new Qi,r=new Qi,a=new Qi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],w=r[13],M=r[14],R=r[15];if(n[0].setComponents(h-a,f-c,m-g,R-_).normalize(),n[1].setComponents(h+a,f+c,m+g,R+_).normalize(),n[2].setComponents(h+o,f+u,m+v,R+w).normalize(),n[3].setComponents(h-o,f-u,m-v,R-w).normalize(),i)n[4].setComponents(l,d,p,M).normalize(),n[5].setComponents(h-l,f-d,m-p,R-M).normalize();else if(n[4].setComponents(h-l,f-d,m-p,R-M).normalize(),e===Gi)n[5].setComponents(h+l,f+d,m+p,R+M).normalize();else if(e===wr)n[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=Bm.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Wo.x=n.normal.x>0?t.max.x:t.min.x,Wo.y=n.normal.y>0?t.max.y:t.min.y,Wo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bd=new $t,ba=class s{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new en),i[n].setFromProjectionMatrix(Bd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new en),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};function Nc(s,t){return s-t}function Hm(s,t){return s.z-t.z}function Gm(s,t){return t.z-s.z}var Xc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Ii=new $t,Vm=new wt(1,1,1),Wm=new en,Xm=new ba,Xo=new Pi,As=new ti,Fc=new P,Hd=new P,Gd=new P,$m=new P,Uc=new Xc,ci=new re,$o=[];function qm(s,t,e=0){let i=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let n=s.count;for(let r=0;r<n;r++)for(let a=0;a<i;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*i);t.needsUpdate=!0}function dn(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let i=0;i<e;i++)t[i]=s[i]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var wa=class extends re{constructor(t,e,i=e*2,n){super(new ue,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),i=new Vi(e,t,t,vi,ui);this._matricesTexture=i}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),i=new Vi(e,t,t,Ha,Xi);this._indirectTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),i=new Vi(e,t,t,vi,ui);i.colorSpace=Qt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){let e=this.geometry,i=this._maxVertexCount,n=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:h}=a,c=new o.constructor(i*l),u=new fe(c,l,h);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=i>65535?new Uint32Array(n):new Uint16Array(n);e.setIndex(new fe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let n=t.getAttribute(i),r=e.getAttribute(i);if(n.itemSize!==r.itemSize||n.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Ii),this.getBoundingBoxAt(r,Xo).applyMatrix4(Ii),t.union(Xo)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Ii),this.getBoundingSphereAt(r,As).applyMatrix4(Ii),t.union(As)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:t},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Nc),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=i):(n=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Ii.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Vm.toArray(a.image.data,n*4),a.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);let n={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;n.vertexStart=this._nextVertexStart,n.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(n.indexStart=this._nextIndexStart,n.reservedIndexCount=i===-1?a.count:i),n.indexStart!==-1&&n.indexStart+n.reservedIndexCount>this._maxIndexCount||n.vertexStart+n.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Nc),l=this._availableGeometryIds.shift(),r[l]=n):(l=this._geometryCount,this._geometryCount++,r.push(n)),this.setGeometryAt(l,t),this._nextIndexStart=n.indexStart+n.reservedIndexCount,this._nextVertexStart=n.vertexStart+n.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let i=this.geometry,n=i.getIndex()!==null,r=i.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(n&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,h=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let c in i.attributes){let u=e.getAttribute(c),d=i.getAttribute(c);qm(u,d,l);let f=u.itemSize;for(let g=u.count,v=h;g<v;g++){let p=l+g;for(let m=0;m<f;m++)d.setComponent(p,m,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,h*f)}if(n){let c=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let d=0;d<a.count;d++)r.setX(c+d,l+a.getX(d));for(let d=a.count,f=u;d<f;d++)r.setX(c+d,l);r.needsUpdate=!0,r.addUpdateRange(c,o.reservedIndexCount)}return o.start=n?o.indexStart:o.vertexStart,o.count=n?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let i=this._instanceInfo;for(let n=0,r=i.length;n<r;n++)i[n].active&&i[n].geometryIndex===t&&this.deleteInstance(n);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,i=this._geometryInfo,n=i.map((a,o)=>o).sort((a,o)=>i[a].vertexStart-i[o].vertexStart),r=this.geometry;for(let a=0,o=i.length;a<o;a++){let l=n[a],h=i[l];if(h.active!==!1){if(r.index!==null){if(h.indexStart!==e){let{indexStart:c,vertexStart:u,reservedIndexCount:d}=h,f=r.index,g=f.array,v=t-u;for(let p=c;p<c+d;p++)g[p]=g[p]+v;f.array.copyWithin(e,c,c+d),f.addUpdateRange(e,d),f.needsUpdate=!0,h.indexStart=e}e+=h.reservedIndexCount}if(h.vertexStart!==t){let{vertexStart:c,reservedVertexCount:u}=h,d=r.attributes;for(let f in d){let g=d[f],{array:v,itemSize:p}=g;v.copyWithin(t*p,c*p,(c+u)*p),g.addUpdateRange(t*p,u*p),g.needsUpdate=!0}h.vertexStart=t}t+=h.reservedVertexCount,h.start=r.index?h.indexStart:h.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingBox===null){let r=new Pi,a=i.index,o=i.attributes.position;for(let l=n.start,h=n.start+n.count;l<h;l++){let c=l;a&&(c=a.getX(c)),r.expandByPoint(Fc.fromBufferAttribute(o,c))}n.boundingBox=r}return e.copy(n.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingSphere===null){let r=new ti;this.getBoundingBoxAt(t,Xo),Xo.getCenter(r.center);let a=i.index,o=i.attributes.position,l=0;for(let h=n.start,c=n.start+n.count;h<c;h++){let u=h;a&&(u=a.getX(u)),Fc.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Fc))}r.radius=Math.sqrt(l),n.boundingSphere=r}return e.copy(n.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let i=this._matricesTexture,n=this._matricesTexture.image.data;return e.toArray(n,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){let e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(Nc);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let n=new Int32Array(t),r=new Int32Array(t);dn(this._multiDrawCounts,n),dn(this._multiDrawStarts,r),this._multiDrawCounts=n,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);dn(this._mergedDrawCounts,a),dn(this._mergedDrawStarts,o),dn(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let h=this._indirectTexture,c=this._matricesTexture,u=this._colorsTexture;h.dispose(),this._initIndirectTexture(),dn(h.image.data,this._indirectTexture.image.data),c.dispose(),this._initMatricesTexture(),dn(c.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),dn(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let i=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...i.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ue,this._initializeGeometry(r));let a=this.geometry;r.index&&dn(r.index.array,a.index.array);for(let o in r.attributes)dn(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let i=this._instanceInfo,n=this._geometryInfo,r=this.matrixWorld,a=this.geometry;ci.material=this.material,ci.geometry.index=a.index,ci.geometry.attributes=a.attributes,ci.geometry.boundingBox===null&&(ci.geometry.boundingBox=new Pi),ci.geometry.boundingSphere===null&&(ci.geometry.boundingSphere=new ti);for(let o=0,l=i.length;o<l;o++){if(!i[o].visible||!i[o].active)continue;let h=i[o].geometryIndex,c=n[h];ci.geometry.setDrawRange(c.start,c.count),this.getMatrixAt(o,ci.matrixWorld).premultiply(r),this.getBoundingBoxAt(h,ci.geometry.boundingBox),this.getBoundingSphereAt(h,ci.geometry.boundingSphere),ci.raycast(t,$o);for(let u=0,d=$o.length;u<d;u++){let f=$o[u];f.object=this,f.batchId=o,e.push(f)}$o.length=0}ci.material=null,ci.geometry.index=null,ci.geometry.attributes={},ci.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(t,e,i,n="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=e.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,o=1;i.wireframe&&(o=2,a=e.attributes.position.count>65535?4:2);let l=this._instanceInfo,h=this._multiDrawStarts,c=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,g=this._geometryInfo,v=this.perObjectFrustumCulled,p=this._indirectTexture,m=p.image.data,_=t.isArrayCamera?Xm:Wm;v&&(t.isArrayCamera?_.setFromArrayCamera(t):(Ii.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Ii,t.coordinateSystem,t.reversedDepth)));let w=0,M=0;if(this.sortObjects){Ii.copy(this.matrixWorld).invert(),Hd.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Ii),Gd.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Ii);for(let y=0,E=l.length;y<E;y++)if(l[y].visible&&l[y].active){let L=l[y].geometryIndex;this.getMatrixAt(y,Ii),this.getBoundingSphereAt(L,As).applyMatrix4(Ii);let I=!1;if(v&&(I=!_.intersectsSphere(As)),!I){let D=g[L],O=$m.subVectors(As.center,Hd).dot(Gd);Uc.push(D.start,D.count,O,y)}}let R=Uc.list,C=this.customSort;C===null?R.sort(i.transparent?Gm:Hm):C.call(this,R,t);for(let y=0,E=R.length;y<E;y++){let L=R[y],I=L.start*a*o,D=L.count*o;n==="merged"?M>0&&u[M-1]===I&&d[M-1]===D?f[M-1]++:(u[M]=I,d[M]=D,f[M]=1,M++):(h[w]=I,c[w]=D),m[w]=L.index,w++}Uc.reset()}else for(let R=0,C=l.length;R<C;R++)if(l[R].visible&&l[R].active){let y=l[R].geometryIndex,E=!1;if(v&&(this.getMatrixAt(R,Ii),this.getBoundingSphereAt(y,As).applyMatrix4(Ii),E=!_.intersectsSphere(As)),!E){let L=g[y],I=L.start*a*o,D=L.count*o;n==="merged"?M>0&&u[M-1]===I&&d[M-1]===D?f[M-1]++:(u[M]=I,d[M]=D,f[M]=1,M++):(h[w]=I,c[w]=D),m[w]=R,w++}}p.needsUpdate=!0,this._multiDrawCount=w,this._mergedDrawCount=M,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,i,n,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,n,r)}onBeforeShadow(t,e,i,n,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(n,r,a)}};var fl=class extends gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vd=new $t,$c=new Ma,qo=new ti,Yo=new P,Rr=class extends je{constructor(t=new ue,e=new fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(n),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;Vd.copy(n).invert(),$c.copy(t.ray).applyMatrix4(Vd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let p=h.getX(g);Yo.fromBufferAttribute(u,p),Wd(Yo,p,l,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Yo.fromBufferAttribute(u,g),Wd(Yo,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wd(s,t,e,i,n,r,a){let o=$c.distanceSqToPoint(s);if(o<e){let l=new P;$c.closestPointToPoint(s,l),l.applyMatrix4(i);let h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Sa=class extends _i{constructor(t=[],e=Ds,i,n,r,a,o,l,h,c){super(t,e,i,n,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ea=class extends _i{constructor(t,e,i,n,r,a,o,l,h){super(t,e,i,n,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gn=class extends _i{constructor(t,e,i=Xi,n,r,a,o=Ke,l=Ke,h,c=On,u=1){if(c!==On&&c!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ta=class extends Gn{constructor(t,e=Xi,i=Ds,n,r,a=Ke,o=Ke,l,h=On){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class s extends ue{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(u,2));function g(v,p,m,_,w,M,R,C,y,E,L){let I=M/y,D=R/E,O=M/2,X=R/2,N=C/2,V=y+1,$=E+1,Z=0,ot=0,j=new P;for(let et=0;et<$;et++){let nt=et*D-X;for(let Et=0;Et<V;Et++){let Gt=Et*I-O;j[v]=Gt*_,j[p]=nt*w,j[m]=N,h.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[m]=C>0?1:-1,c.push(j.x,j.y,j.z),u.push(Et/y),u.push(1-et/E),Z+=1}}for(let et=0;et<E;et++)for(let nt=0;nt<y;nt++){let Et=d+nt+V*et,Gt=d+nt+V*(et+1),tt=d+(nt+1)+V*(et+1),xt=d+(nt+1)+V*et;l.push(Et,Gt,xt),l.push(Gt,tt,xt),ot+=6}o.addGroup(f,ot,L),f+=ot,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mi=class s extends ue{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let c=[],u=[],d=[],f=[],g=0,v=[],p=i/2,m=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function _(){let M=new P,R=new P,C=0,y=(e-t)/i;for(let E=0;E<=r;E++){let L=[],I=E/r,D=I*(e-t)+t;for(let O=0;O<=n;O++){let X=O/n,N=X*l+o,V=Math.sin(N),$=Math.cos(N);R.x=D*V,R.y=-I*i+p,R.z=D*$,u.push(R.x,R.y,R.z),M.set(V,y,$).normalize(),d.push(M.x,M.y,M.z),f.push(X,1-I),L.push(g++)}v.push(L)}for(let E=0;E<n;E++)for(let L=0;L<r;L++){let I=v[L][E],D=v[L+1][E],O=v[L+1][E+1],X=v[L][E+1];(t>0||L!==0)&&(c.push(I,D,X),C+=3),(e>0||L!==r-1)&&(c.push(D,O,X),C+=3)}h.addGroup(m,C,0),m+=C}function w(M){let R=g,C=new Ft,y=new P,E=0,L=M===!0?t:e,I=M===!0?1:-1;for(let O=1;O<=n;O++)u.push(0,p*I,0),d.push(0,I,0),f.push(.5,.5),g++;let D=g;for(let O=0;O<=n;O++){let N=O/n*l+o,V=Math.cos(N),$=Math.sin(N);y.x=L*$,y.y=p*I,y.z=L*V,u.push(y.x,y.y,y.z),d.push(0,I,0),C.x=V*.5+.5,C.y=$*.5*I+.5,f.push(C.x,C.y),g++}for(let O=0;O<n;O++){let X=R+O,N=D+O;M===!0?c.push(N,N+1,X):c.push(N+1,N,X),E+=3}h.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pl=class s extends ue{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),h(i),c(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new P,M=new P,R=new P;for(let C=0;C<e.length;C+=3)f(e[C+0],w),f(e[C+1],M),f(e[C+2],R),l(w,M,R,_)}function l(_,w,M,R){let C=R+1,y=[];for(let E=0;E<=C;E++){y[E]=[];let L=_.clone().lerp(M,E/C),I=w.clone().lerp(M,E/C),D=C-E;for(let O=0;O<=D;O++)O===0&&E===C?y[E][O]=L:y[E][O]=L.clone().lerp(I,O/D)}for(let E=0;E<C;E++)for(let L=0;L<2*(C-E)-1;L++){let I=Math.floor(L/2);L%2===0?(d(y[E][I+1]),d(y[E+1][I]),d(y[E][I])):(d(y[E][I+1]),d(y[E+1][I+1]),d(y[E+1][I]))}}function h(_){let w=new P;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(_),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function c(){let _=new P;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let M=p(_)/2/Math.PI+.5,R=m(_)/Math.PI+.5;a.push(M,1-R)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let w=a[_+0],M=a[_+2],R=a[_+4],C=Math.max(w,M,R),y=Math.min(w,M,R);C>.9&&y<.1&&(w<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,w){let M=_*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){let _=new P,w=new P,M=new P,R=new P,C=new Ft,y=new Ft,E=new Ft;for(let L=0,I=0;L<r.length;L+=9,I+=6){_.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),C.set(a[I+0],a[I+1]),y.set(a[I+2],a[I+3]),E.set(a[I+4],a[I+5]),R.copy(_).add(w).add(M).divideScalar(3);let D=p(R);v(C,I+0,_,D),v(y,I+2,w,D),v(E,I+4,M,D)}}function v(_,w,M,R){R<0&&_.x===1&&(a[w]=_.x-1),M.x===0&&M.z===0&&(a[w]=R/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var ml=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),h=i[n]-a,h<0)o=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let c=i[n],d=i[n+1]-c,f=(a-c)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new Ft:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,n=[],r=[],a=[],o=new P,l=new $t;for(let f=0;f<=t;f++){let g=f/t;n[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(te(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Ym(s,t){let e=1-s;return e*e*e*t}function Zm(s,t){let e=1-s;return 3*e*e*s*t}function Jm(s,t){return 3*(1-s)*s*s*t}function Km(s,t){return s*s*s*t}function Oc(s,t,e,i,n){return Ym(s,t)+Zm(s,e)+Jm(s,i)+Km(s,n)}var Ra=class extends ml{constructor(t=new P,e=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Oc(t,n.x,r.x,a.x,o.x),Oc(t,n.y,r.y,a.y,o.y),Oc(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}};var Ca=class s extends pl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ia=class s extends ue{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,d=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<c;m++){let _=m*d-a;for(let w=0;w<h;w++){let M=w*u-r;g.push(M,-_,0),v.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let w=_+h*m,M=_+h*(m+1),R=_+1+h*(m+1),C=_+1+h*m;f.push(w,M,C),f.push(M,R,C)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Cs=class s extends ue{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new P,d=new P,f=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let _=[],w=m/i,M=a+w*o,R=t*Math.cos(M),C=Math.sqrt(t*t-R*R),y=0;m===0&&a===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let L=E/e,I=n+L*r;u.x=-C*Math.cos(I),u.y=R,u.z=C*Math.sin(I),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(L+y,1-w),_.push(h++)}c.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let w=c[m][_+1],M=c[m][_],R=c[m+1][_],C=c[m+1][_+1];(m!==0||a>0)&&f.push(w,M,C),(m!==i-1||l<Math.PI)&&f.push(M,R,C)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pa=class s extends ue{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],h=[],c=[],u=[],d=new P,f=new P,g=new P;for(let v=0;v<=i;v++){let p=a+v/i*o;for(let m=0;m<=n;m++){let _=m/n*r;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),h.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(f,d).normalize(),c.push(g.x,g.y,g.z),u.push(m/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=n;p++){let m=(n+1)*v+p-1,_=(n+1)*(v-1)+p-1,w=(n+1)*(v-1)+p,M=(n+1)*v+p;l.push(m,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Us(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Xd(n))n.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Xd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function fi(s){let t={};for(let e=0;e<s.length;e++){let i=Us(s[e]);for(let n in i)t[n]=i[n]}return t}function Xd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function jm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Ff={clone:Us,merge:fi},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new wt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"v3":this.uniforms[i].value=new P().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Re().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cr=class extends bi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wi=class extends gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gl=class extends gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Zo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var us=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends us{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,o=2*e-i;break;case Wc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:a=t,l=2*i-e;break;case Wc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,_=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,w=(-1-f)*p+(1.5+f)*v+.5*g,M=f*p-f*v;for(let R=0;R!==o;++R)r[R]=m*a[c+R]+_*a[h+R]+w*a[l+R]+M*a[u+R];return r}},vl=class extends us{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},_l=class extends us{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ml=class extends us{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(i-e)/(n-e),v=1-g;for(let p=0;p!==o;++p)r[p]=a[h+p]*v+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let v=a[h+g],p=a[l+g],m=f*d+g*2,_=u[m],w=u[m+1],M=t*d+g*2,R=c[M],C=c[M+1],y=ig(i,e,_,R,n);r[g]=Uf(y,v,w,C,p)}return r}};function Uf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function eg(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function ig(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Uf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=eg(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ui=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Zo(t.settings)&&(i.settings={inTangents:xr(t.settings.inTangents,Array),outTangents:xr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ml(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ca:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break;case Hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ut("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Zo(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Zo(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&_m(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){Bt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Zo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function $d(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function qd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=ll;var ds=class extends Ui{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ca;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};bl.prototype.ValueTypeName="color";var wl=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};wl.prototype.ValueTypeName="number";var Sl=class extends us{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let c=h+o;h!==c;h+=4)be.slerpFlat(r,0,a,h-o,a,h,l);return r}},La=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Ui{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ca;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};El.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&n.onStart!==void 0&&n.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new Tl,Al=class{constructor(t){this.manager=t!==void 0?t:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Is=class extends Ir{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bc=new $t,Yd=new P,Zd=new P,za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new en,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yd),Zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,h=n?n.y/r.y:0;t.coordinateSystem===wr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jo=new P,Ko=new be,fn=new P,Vn=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,Ko,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Ko,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Jo,Ko,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Ko,fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new P,Jd=new Ft,Kd=new Ft,We=class extends Vn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Jd,Kd),e.subVectors(Kd,Jd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qc=class extends za{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0}},ka=class extends Ir{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Da=class extends Vn{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yc=class extends za{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Na=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var yr=-90,vr=1,Pr=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new We(yr,vr,t,e);n.layers=this.layers,this.add(n);let r=new We(yr,vr,t,e);r.layers=this.layers,this.add(r);let a=new We(yr,vr,t,e);a.layers=this.layers,this.add(a);let o=new We(yr,vr,t,e);o.layers=this.layers,this.add(o);let l=new We(yr,vr,t,e);l.layers=this.layers,this.add(l);let h=new We(yr,vr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Rl=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _u="\\[\\]\\.:\\/",ng=new RegExp("["+_u+"]","g"),Mu="[^"+_u+"]",sg="[^"+_u.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",Mu),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),hg=new RegExp("^"+rg+ag+og+lg+"$"),cg=["material","materials","bones","map"],Zc=class{constructor(t,e,i){let n=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(t){let e=hg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);cg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Zc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var Jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function bu(s,t,e,i){let n=ug(i);switch(e){case pu:return s*t;case Nr:return s*t/n.components*n.byteLength;case Ha:return s*t/n.components*n.byteLength;case vn:return s*t*2/n.components*n.byteLength;case Fl:return s*t*2/n.components*n.byteLength;case Ba:return s*t*3/n.components*n.byteLength;case vi:return s*t*4/n.components*n.byteLength;case Ul:return s*t*4/n.components*n.byteLength;case Ga:case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:case Gl:return Math.max(s,16)*Math.max(t,8)/4;case Ol:case Hl:return Math.max(s,8)*Math.max(t,8)/2;case Vl:case Wl:case $l:case ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xl:case $a:case Yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case th:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case eh:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ih:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case nh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case sh:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case rh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ah:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case oh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case lh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case hh:case ch:case uh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case dh:case fh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case qa:case ph:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ug(s){switch(s){case di:case uu:return{byteLength:1,components:1};case Dr:case du:case rn:return{byteLength:2,components:1};case Dl:case Nl:return{byteLength:2,components:4};case Xi:case kl:case ui:return{byteLength:4,components:1};case fu:case Oa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function op(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function xg(s){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){let c=l.array,u=l.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];s.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:r,update:a}}var yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hg=`#define PI 3.141592653589793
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
} // validated`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`uniform sampler2D dfgLUT;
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
}`,g0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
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
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ix=`float getShadowMask() {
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
}`,nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform float backgroundBlurriness;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`#include <common>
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
}`,Sx=`#if DEPTH_PACKING == 3200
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
}`,Ex=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,Dx=`#define MATCAP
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
}`,Nx=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Wx=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:yg,alphahash_pars_fragment:vg,alphamap_fragment:_g,alphamap_pars_fragment:Mg,alphatest_fragment:bg,alphatest_pars_fragment:wg,aomap_fragment:Sg,aomap_pars_fragment:Eg,batching_pars_vertex:Tg,batching_vertex:Ag,begin_vertex:Rg,beginnormal_vertex:Cg,bsdfs:Ig,iridescence_fragment:Pg,bumpmap_pars_fragment:Lg,clipping_planes_fragment:zg,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Ng,color_fragment:Fg,color_pars_fragment:Ug,color_pars_vertex:Og,color_vertex:Bg,common:Hg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:$g,colorspace_fragment:qg,colorspace_pars_fragment:Yg,envmap_fragment:Zg,envmap_common_pars_fragment:Jg,envmap_pars_fragment:Kg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:h0,envmap_vertex:Qg,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:i0,fog_pars_fragment:n0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:o0,lights_pars_begin:l0,lights_toon_fragment:c0,lights_toon_pars_fragment:u0,lights_phong_fragment:d0,lights_phong_pars_fragment:f0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:y0,lightprobes_pars_fragment:v0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:w0,map_fragment:S0,map_pars_fragment:E0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:I0,morphcolor_vertex:P0,morphnormal_vertex:L0,morphtarget_pars_vertex:z0,morphtarget_vertex:k0,normal_fragment_begin:D0,normal_fragment_maps:N0,normal_pars_fragment:F0,normal_pars_vertex:U0,normal_vertex:O0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:$0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:J0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:tx,shadowmap_vertex:ex,shadowmask_pars_fragment:ix,skinbase_vertex:nx,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ax,specularmap_fragment:ox,specularmap_pars_fragment:lx,tonemapping_fragment:hx,tonemapping_pars_fragment:cx,transmission_fragment:ux,transmission_pars_fragment:dx,uv_pars_fragment:fx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:xx,background_frag:yx,backgroundCube_vert:vx,backgroundCube_frag:_x,cube_vert:Mx,cube_frag:bx,depth_vert:wx,depth_frag:Sx,distance_vert:Ex,distance_frag:Tx,equirect_vert:Ax,equirect_frag:Rx,linedashed_vert:Cx,linedashed_frag:Ix,meshbasic_vert:Px,meshbasic_frag:Lx,meshlambert_vert:zx,meshlambert_frag:kx,meshmatcap_vert:Dx,meshmatcap_frag:Nx,meshnormal_vert:Fx,meshnormal_frag:Ux,meshphong_vert:Ox,meshphong_frag:Bx,meshphysical_vert:Hx,meshphysical_frag:Gx,meshtoon_vert:Vx,meshtoon_frag:Wx,points_vert:Xx,points_frag:$x,shadow_vert:qx,shadow_frag:Yx,sprite_vert:Zx,sprite_frag:Jx},_t={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Mn={basic:{uniforms:fi([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:fi([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:fi([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:fi([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:fi([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new wt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:fi([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:fi([_t.points,_t.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:fi([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:fi([_t.common,_t.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:fi([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:fi([_t.sprite,_t.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:fi([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:fi([_t.lights,_t.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Mn.physical={uniforms:fi([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var xh={r:0,b:0,g:0},Kx=new $t,lp=new Ht;lp.set(-1,0,0,0,1,0,0,0,1);function jx(s,t,e,i,n,r){let a=new wt(0),o=n===!0?0:1,l,h,c=null,u=0,d=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let M=_.backgroundBlurriness>0;w=t.get(w,M)}return w}function g(_){let w=!1,M=f(_);M===null?p(a,o):M&&M.isColor&&(p(M,1),w=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(_,w){let M=f(w);M&&M.isCubeTexture?(h===void 0&&(h=new re(new nn(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Us(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(lp),h.material.toneMapped=Qt.getTransfer(M.colorSpace)!==de,(c!==M||u!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,c=M,u=M.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new re(new Ia(2,2),new bi({name:"BackgroundMaterial",uniforms:Us(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(M.colorSpace)!==de,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,c=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,w){_.getRGB(xh,vu(s)),e.buffers.color.setClear(xh.r,xh.g,xh.b,w,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:g,addToRenderList:v,dispose:m}}function Qx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(D,O,X,N,V){let $=!1,Z=u(D,N,X,O);r!==Z&&(r=Z,h(r.object)),$=f(D,N,X,V),$&&g(D,N,X,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(D,O,X,N),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function h(D){return s.bindVertexArray(D)}function c(D){return s.deleteVertexArray(D)}function u(D,O,X,N){let V=N.wireframe===!0,$=i[O.id];$===void 0&&($={},i[O.id]=$);let Z=D.isInstancedMesh===!0?D.id:0,ot=$[Z];ot===void 0&&(ot={},$[Z]=ot);let j=ot[X.id];j===void 0&&(j={},ot[X.id]=j);let et=j[V];return et===void 0&&(et=d(l()),j[V]=et),et}function d(D){let O=[],X=[],N=[];for(let V=0;V<e;V++)O[V]=0,X[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:N,object:D,attributes:{},index:null}}function f(D,O,X,N){let V=r.attributes,$=O.attributes,Z=0,ot=X.getAttributes();for(let j in ot)if(ot[j].location>=0){let nt=V[j],Et=$[j];if(Et===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Et=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Et=D.instanceColor)),nt===void 0||nt.attribute!==Et||Et&&nt.data!==Et.data)return!0;Z++}return r.attributesNum!==Z||r.index!==N}function g(D,O,X,N){let V={},$=O.attributes,Z=0,ot=X.getAttributes();for(let j in ot)if(ot[j].location>=0){let nt=$[j];nt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor));let Et={};Et.attribute=nt,nt&&nt.data&&(Et.data=nt.data),V[j]=Et,Z++}r.attributes=V,r.attributesNum=Z,r.index=N}function v(){let D=r.newAttributes;for(let O=0,X=D.length;O<X;O++)D[O]=0}function p(D){m(D,0)}function m(D,O){let X=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;X[D]=1,N[D]===0&&(s.enableVertexAttribArray(D),N[D]=1),V[D]!==O&&(s.vertexAttribDivisor(D,O),V[D]=O)}function _(){let D=r.newAttributes,O=r.enabledAttributes;for(let X=0,N=O.length;X<N;X++)O[X]!==D[X]&&(s.disableVertexAttribArray(X),O[X]=0)}function w(D,O,X,N,V,$,Z){Z===!0?s.vertexAttribIPointer(D,O,X,V,$):s.vertexAttribPointer(D,O,X,N,V,$)}function M(D,O,X,N){v();let V=N.attributes,$=X.getAttributes(),Z=O.defaultAttributeValues;for(let ot in $){let j=$[ot];if(j.location>=0){let et=V[ot];if(et===void 0&&(ot==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),ot==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let nt=et.normalized,Et=et.itemSize,Gt=t.get(et);if(Gt===void 0)continue;let tt=Gt.buffer,xt=Gt.type,bt=Gt.bytesPerElement,Nt=xt===s.INT||xt===s.UNSIGNED_INT||et.gpuType===kl;if(et.isInterleavedBufferAttribute){let yt=et.data,Wt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,_e=et.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Pt=0;Pt<j.locationSize;Pt++)m(j.location+Pt,yt.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Pt=0;Pt<j.locationSize;Pt++)p(j.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let Pt=0;Pt<j.locationSize;Pt++)w(j.location+Pt,Et/j.locationSize,xt,nt,Wt*bt,(_e+Et/j.locationSize*Pt)*bt,Nt)}else{if(et.isInstancedBufferAttribute){for(let yt=0;yt<j.locationSize;yt++)m(j.location+yt,et.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let yt=0;yt<j.locationSize;yt++)p(j.location+yt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let yt=0;yt<j.locationSize;yt++)w(j.location+yt,Et/j.locationSize,xt,nt,Et*bt,Et/j.locationSize*yt*bt,Nt)}}else if(Z!==void 0){let nt=Z[ot];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(j.location,nt);break;case 3:s.vertexAttrib3fv(j.location,nt);break;case 4:s.vertexAttrib4fv(j.location,nt);break;default:s.vertexAttrib1fv(j.location,nt)}}}}_()}function R(){L();for(let D in i){let O=i[D];for(let X in O){let N=O[X];for(let V in N){let $=N[V];for(let Z in $)c($[Z].object),delete $[Z];delete N[V]}}delete i[D]}}function C(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let X in O){let N=O[X];for(let V in N){let $=N[V];for(let Z in $)c($[Z].object),delete $[Z];delete N[V]}}delete i[D.id]}function y(D){for(let O in i){let X=i[O];for(let N in X){let V=X[N];if(V[D.id]===void 0)continue;let $=V[D.id];for(let Z in $)c($[Z].object),delete $[Z];delete V[D.id]}}}function E(D){for(let O in i){let X=i[O],N=D.isInstancedMesh===!0?D.id:0,V=X[N];if(V!==void 0){for(let $ in V){let Z=V[$];for(let ot in Z)c(Z[ot].object),delete Z[ot];delete V[$]}delete X[N],Object.keys(X).length===0&&delete i[O]}}}function L(){I(),a=!0,r!==n&&(r=n,h(r.object))}function I(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function ty(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,c){c!==0&&(s.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ey(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==vi&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==di&&y!==ui&&!E&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Ut("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:C}}function iy(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Qi,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!n||g===null||g.length===0||r&&!p)r?c(null):h();else{let _=r?0:i,w=_*4,M=m.clippingState||null;l.value=M,M=c(g,d,w,f);for(let R=0;R!==w;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,M=f;w!==v;++w,M+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Ka=class extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Sa(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new nn(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:zs});r.uniforms.tEquirect.value=e;let a=new re(n,r),o=e.minFilter;return e.minFilter===sn&&(e.minFilter=He),new Pr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Bf=256,ny=3,sy=20,hp=256,cp=16,ry=3,ay=new P,oy=new wt,Ur=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new re(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=ay}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(oy));let p=new Pr(i,n,c);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,Lf(t))}_fromTexture(t,e){t.mapping===Ds||t.mapping===kr?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Hf(t,!1,!1),i=Math.log2(t)-ny;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ds||t.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ly(),this._integrationMaterial=hy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cp);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-ry)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cy());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Hf(s,t,e){return new Ka(s,{minFilter:sn,generateMipmaps:t,type:rn,colorSpace:ua,depthBuffer:e})}function ja(s,t,e){return new bi({name:s,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:ei,blending:zs,depthTest:!1,depthWrite:!1})}function ly(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function hy(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function cy(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sy}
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
	`)}function Gf(){return ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vf(){return ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uy(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Pl||f===Ll)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Ka(g.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",h),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Pl||f===Ll,v=f===Ds||f===kr;if(g||v){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ur(s)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return g&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Ur(s)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function o(d,f){return f===Pl?d.mapping=Ds:f===Ll&&(d.mapping=kr),d}function l(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function dy(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ha("WebGLRenderer: "+i+" extension not supported."),n}}}function fy(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function h(g,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function c(g){let v=g.attributes;for(let p in v)t.update(v[p],s.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,w=p.count>=65535?va:ya,M=new w(Math.ceil(_/3)*6,1),R=M.array;if(v!==null){let y=v.array;m=v.version;for(let E=0,L=0;E<_;E+=3){let I=y[E+0],D=y[E+1],O=y[E+2];R[L++]=I,R[L++]=D,R[L++]=D,R[L++]=O,R[L++]=O,R[L++]=I}}else{m=p.version;for(let y=0,E=0;y<_;y+=3){let L=y+0,I=y+1,D=y+2;R[E++]=L,R[E++]=I,R[E++]=I,R[E++]=D,R[E++]=D,R[E++]=L}}M.version=m;let C=r.get(g);C&&t.remove(C),r.set(g,M)}function d(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in n){let v=n[g].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function py(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function h(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function my(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function gy(s,t,e){let i=new WeakMap,n=new Re;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*R*4*u),y=new ma(C,M,R,u);y.type=ui,y.needsUpdate=!0;let E=w*4;for(let I=0;I<u;I++){let D=p[I],O=m[I],X=_[I],N=M*R*4*I;for(let V=0;V<D.count;V++){let $=V*E;f===!0&&(n.fromBufferAttribute(D,V),C[N+$+0]=n.x,C[N+$+1]=n.y,C[N+$+2]=n.z,C[N+$+3]=0),g===!0&&(n.fromBufferAttribute(O,V),C[N+$+4]=n.x,C[N+$+5]=n.y,C[N+$+6]=n.z,C[N+$+7]=0),v===!0&&(n.fromBufferAttribute(X,V),C[N+$+8]=n.x,C[N+$+9]=n.y,C[N+$+10]=n.z,C[N+$+11]=X.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new Ft(M,R)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function xy(s,t,e,i,n){let r=new WeakMap;function a(h){let c=n.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var yy={[nu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[au]:"ACES_FILMIC_TONE_MAPPING",[lu]:"AGX_TONE_MAPPING",[hu]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function vy(s,t,e,i,n,r){let a=new De(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new ue;c.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new Cr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new re(c,u),f=new Da(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,_=null,w=[],M=!1;this.setSize=function(R,C){a.setSize(R,C),o!==null&&o.setSize(R,C),l!==null&&l.setSize(R,C);for(let y=0;y<w.length;y++){let E=w[y];E.setSize&&E.setSize(R,C)}},this.setEffects=function(R){w=R,M=w.length>0&&w[0].isRenderPass===!0;let C=a.width,y=a.height;w.length>0&&o===null&&(o=new De(C,y,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new De(C,y,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let E=n===!0&&w.some(L=>L.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&h===null&&(h=new Gn(C,y),r===!0&&(h.format=Wn,h.type=Ns)),a.dispose(),a.depthTexture=E?h:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let L=0;L<w.length;L++){let I=w[L];I.setSize&&I.setSize(C,y),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(R,C){if(p||R.toneMapping===yn&&w.length===0)return!1;if(_=C,C!==null){let y=C.width,E=C.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return M===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=yn,!0},this.hasRenderPass=function(){return M},this.end=function(R,C){R.toneMapping=m,p=!0;let y=a,E=o;for(let L=0;L<w.length;L++){let I=w[L];I.enabled!==!1&&(I.render(R,E,y,C),I.needsSwap!==!1&&(y=E,E=E===o?l:o))}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,u.defines={},Qt.getTransfer(g)===de&&(u.defines.SRGB_TRANSFER="");let L=yy[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(_),R.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var up=new _i,dp=new Gn(1,1),fp=new Ta(1),pp=new ma,mp=new dl,gp=new Sa,Wf=[],Xf=[],$f=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function Or(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Wf[n];if(r===void 0&&(r=new Float32Array(n),Wf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function $e(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function _h(s,t){let e=Xf[t];e===void 0&&(e=new Int32Array(t),Xf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function _y(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function My(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),$e(e,t)}}function by(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),$e(e,t)}}function wy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),$e(e,t)}}function Sy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,i))return;Yf.set(i),s.uniformMatrix2fv(this.addr,!1,Yf),$e(e,i)}}function Ey(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,i))return;qf.set(i),s.uniformMatrix3fv(this.addr,!1,qf),$e(e,i)}}function Ty(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,i))return;$f.set(i),s.uniformMatrix4fv(this.addr,!1,$f),$e(e,i)}}function Ay(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ry(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),$e(e,t)}}function Cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),$e(e,t)}}function Iy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),$e(e,t)}}function Py(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ly(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),$e(e,t)}}function zy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),$e(e,t)}}function ky(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),$e(e,t)}}function Mh(s){return s.version===0&&(s.compareFunction=xu,s.needsUpdate=!0),s}function Dy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Mh(dp):r=up,e.setTexture2D(t||r,n)}function Ny(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||mp,n)}function Fy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Mh(fp):r=gp,e.setTextureCube(t||r,n)}function Uy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||pp,n)}function Oy(s){switch(s){case 5126:return _y;case 35664:return My;case 35665:return by;case 35666:return wy;case 35674:return Sy;case 35675:return Ey;case 35676:return Ty;case 5124:case 35670:return Ay;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Iy;case 5125:return Py;case 36294:return Ly;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Uy}}function By(s,t){s.uniform1fv(this.addr,t)}function Hy(s,t){let e=Or(t,this.size,2);s.uniform2fv(this.addr,e)}function Gy(s,t){let e=Or(t,this.size,3);s.uniform3fv(this.addr,e)}function Vy(s,t){let e=Or(t,this.size,4);s.uniform4fv(this.addr,e)}function Wy(s,t){let e=Or(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Xy(s,t){let e=Or(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function $y(s,t){let e=Or(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qy(s,t){s.uniform1iv(this.addr,t)}function Yy(s,t){s.uniform2iv(this.addr,t)}function Zy(s,t){s.uniform3iv(this.addr,t)}function Jy(s,t){s.uniform4iv(this.addr,t)}function Ky(s,t){s.uniform1uiv(this.addr,t)}function jy(s,t){s.uniform2uiv(this.addr,t)}function Qy(s,t){s.uniform3uiv(this.addr,t)}function tv(s,t){s.uniform4uiv(this.addr,t)}function ev(s,t,e){let i=this.cache,n=t.length,r=_h(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),$e(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Mh(dp):a=up;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function iv(s,t,e){let i=this.cache,n=t.length,r=_h(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||mp,r[a])}function nv(s,t,e){let i=this.cache,n=t.length,r=_h(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),$e(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Mh(fp):a=gp;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function sv(s,t,e){let i=this.cache,n=t.length,r=_h(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||pp,r[a])}function rv(s){switch(s){case 5126:return By;case 35664:return Hy;case 35665:return Gy;case 35666:return Vy;case 35674:return Wy;case 35675:return Xy;case 35676:return $y;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return Jy;case 5125:return Ky;case 36294:return jy;case 36295:return Qy;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return sv}}var Eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Oy(e.type)}},Tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rv(e.type)}},Au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},wu=/(\w+)(\])?(\[|\.)?/g;function Zf(s,t){s.seq.push(t),s.map[t.id]=t}function av(s,t,e){let i=s.name,n=i.length;for(wu.lastIndex=0;;){let r=wu.exec(i),a=wu.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){Zf(e,h===void 0?new Eu(o,s,t):new Tu(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Au(o),Zf(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);av(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Jf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var ov=37297,lv=0;function hv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Kf=new Ht;function cv(s){Qt._getMatrix(Kf,Qt.workingColorSpace,s);let t=`mat3( ${Kf.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case da:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function jf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+hv(s.getShaderSource(t),o)}else return r}function uv(s,t){let e=cv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dv={[nu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[au]:"ACESFilmic",[lu]:"AgX",[hu]:"Neutral",[ou]:"Custom"};function fv(s,t){let e=dv[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yh=new P;function pv(){Qt.getLuminanceCoefficients(yh);let s=yh.x.toFixed(4),t=yh.y.toFixed(4),e=yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function gv(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xv(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ja(s){return s!==""}function Qf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(s){return s.replace(yv,vv)}function vv(s,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ru(e)}var _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(s){return s.replace(_v,Mv)}function Mv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ip(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var bv={[Ls]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function wv(s){return bv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[kr]:"ENVMAP_MODE_REFRACTION"};function Ev(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tv={[iu]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function Av(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Tv[s.combine]||"ENVMAP_BLENDING_NONE"}function Rv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wv(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Ev(e),u=Av(e),d=mv(e),f=gv(r),g=n.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ja).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ja).join(`
`),p.length>0&&(p+=`
`)):(v=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),p=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==yn?fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,uv("linearToOutputTexel",e.outputColorSpace),pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ja).join(`
`)),a=Ru(a),a=Qf(a,e),a=tp(a,e),o=Ru(o),o=Qf(o,e),o=tp(o,e),a=ep(a),o=ep(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+a,w=m+p+o,M=Jf(n,n.VERTEX_SHADER,_),R=Jf(n,n.FRAGMENT_SHADER,w);n.attachShader(g,M),n.attachShader(g,R),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function C(I){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(g)||"",O=n.getShaderInfoLog(M)||"",X=n.getShaderInfoLog(R)||"",N=D.trim(),V=O.trim(),$=X.trim(),Z=!0,ot=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,M,R);else{let j=jf(n,M,"vertex"),et=jf(n,R,"fragment");Bt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+j+`
`+et)}else N!==""?Ut("WebGLProgram: Program Info Log:",N):(V===""||$==="")&&(ot=!1);ot&&(I.diagnostics={runnable:Z,programLog:N,vertexShader:{log:V,prefix:v},fragmentShader:{log:$,prefix:p}})}n.deleteShader(M),n.deleteShader(R),y=new Fr(n,g),E=xv(n,g)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(g,ov)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}var Cv=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Iu(t),e.set(t,i)),i}},Iu=class{constructor(t){this.id=Cv++,this.code=t,this.usedTimes=0}};function Iv(s){return s===vn||s===$a||s===qa}function Pv(s,t,e,i,n,r){let a=new ga,o=new Cu,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,E,L,I,D,O){let X=I.fog,N=D.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Z=t.get(y.envMap||V,$),ot=d[y.type],j=i.precision;y.precision!==null&&(j=i.getMaxPrecision(y.precision),j!==y.precision&&Ut("WebGLProgram.getParameters:",y.precision,"not supported, using",j,"instead."));let et=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=et!==void 0?et.length:0,Et=0;N.morphAttributes.position!==void 0&&(Et=1),N.morphAttributes.normal!==void 0&&(Et=2),N.morphAttributes.color!==void 0&&(Et=3);let Gt,tt,xt,bt;if(ot){let vt=Mn[ot];Gt=vt.vertexShader,tt=vt.fragmentShader}else{Gt=y.vertexShader,tt=y.fragmentShader;let vt=o.getVertexShaderStage(y),ge=o.getFragmentShaderStage(y);o.update(y,vt,ge),xt=vt.id,bt=ge.id}let Nt=s.getRenderTarget(),yt=s.state.buffers.depth.getReversed(),Wt=D.isInstancedMesh===!0,_e=D.isBatchedMesh===!0,Pt=!!y.map,he=!!y.matcap,se=!!Z,qt=se&&Z.isPMREMTexture===!0,Ve=!!y.aoMap,ke=!!y.lightMap,ni=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,Ri=!!y.displacementMap,Ne=!!y.emissiveMap,Ci=!!y.metalnessMap,mi=!!y.roughnessMap,si=y.anisotropy>0,U=y.clearcoat>0,ri=y.diffuseRoughness>0,we=y.dispersion>0,ye=y.retroreflectivity>0,ft=y.iridescence>0,Ae=y.sheen>0,zt=y.transmission>0,Ot=si&&!!y.anisotropyMap,S=U&&!!y.clearcoatMap,b=U&&!!y.clearcoatNormalMap,k=U&&!!y.clearcoatRoughnessMap,W=ri&&!!y.diffuseRoughnessMap,H=ft&&!!y.iridescenceMap,it=ft&&!!y.iridescenceThicknessMap,lt=Ae&&!!y.sheenColorMap,K=Ae&&!!y.sheenRoughnessMap,Y=!!y.specularMap,at=!!y.specularColorMap,z=!!y.specularIntensityMap,Q=zt&&!!y.transmissionMap,J=zt&&!!y.thicknessMap,ct=!!y.gradientMap,ut=!!y.alphaMap,dt=y.alphaTest>0,Lt=!!y.alphaHash,Jt=!!y.extensions,ht=yn;y.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ht=s.toneMapping);let Dt=qt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Yt={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:Gt,fragmentShader:tt,defines:y.defines,customVertexShaderID:xt,customFragmentShaderID:bt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:j,batching:_e,batchingColor:_e&&D._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&D.instanceColor!==null,instancingMorph:Wt&&D.morphTexture!==null,outputColorSpace:Nt===null?s.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Pt,matcap:he,envMap:se,envMapMode:se&&Z.mapping,envMapPMREM:qt,envMapMaxLod:qt?Dt.length-1:null,envMapSize:qt?Dt[0].width:null,aoMap:Ve,lightMap:ke,bumpMap:ni,normalMap:xe,displacementMap:Ri,emissiveMap:Ne,normalMapObjectSpace:xe&&y.normalMapType===Mf,normalMapTangentSpace:xe&&y.normalMapType===mh,packedNormalMap:xe&&y.normalMapType===mh&&Iv(y.normalMap.format),metalnessMap:Ci,roughnessMap:mi,anisotropy:si,anisotropyMap:Ot,clearcoat:U,clearcoatMap:S,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:ri,diffuseRoughnessMap:W,dispersion:we,retroreflection:ye,iridescence:ft,iridescenceMap:H,iridescenceThicknessMap:it,sheen:Ae,sheenColorMap:lt,sheenRoughnessMap:K,specularMap:Y,specularColorMap:at,specularIntensityMap:z,transmission:zt,transmissionMap:Q,thicknessMap:J,gradientMap:ct,opaque:y.transparent===!1&&y.blending===zr&&y.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:Lt,combine:y.combine,mapUv:Pt&&f(y.map.channel),aoMapUv:Ve&&f(y.aoMap.channel),lightMapUv:ke&&f(y.lightMap.channel),bumpMapUv:ni&&f(y.bumpMap.channel),normalMapUv:xe&&f(y.normalMap.channel),displacementMapUv:Ri&&f(y.displacementMap.channel),emissiveMapUv:Ne&&f(y.emissiveMap.channel),metalnessMapUv:Ci&&f(y.metalnessMap.channel),roughnessMapUv:mi&&f(y.roughnessMap.channel),anisotropyMapUv:Ot&&f(y.anisotropyMap.channel),clearcoatMapUv:S&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:H&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(y.sheenRoughnessMap.channel),specularMapUv:Y&&f(y.specularMap.channel),specularColorMapUv:at&&f(y.specularColorMap.channel),specularIntensityMapUv:z&&f(y.specularIntensityMap.channel),transmissionMapUv:Q&&f(y.transmissionMap.channel),thicknessMapUv:J&&f(y.thicknessMap.channel),alphaMapUv:ut&&f(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xe||si),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Pt||ut),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Et,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,decodeVideoTexture:Pt&&y.map.isVideoTexture===!0&&Qt.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:Ne&&y.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zi,flipSided:y.side===ei,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Jt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&y.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function v(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)E.push(L),E.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(p(E,y),m(E,y),E.push(s.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function p(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function m(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let E=d[y.type],L;if(E){let I=Mn[E];L=Ff.clone(I.uniforms)}else L=y.uniforms;return L}function w(y,E){let L=c.get(E);return L!==void 0?++L.usedTimes:(L=new Rv(s,E,y,n),h.push(L),c.set(E,L)),L}function M(y){if(--y.usedTimes===0){let E=h.indexOf(y);h[E]=h[h.length-1],h.pop(),c.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function C(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:h,dispose:C}}function Lv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function zv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function np(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function sp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,p,m){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},s[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=p,_.group=m),t++,_}function l(d,f,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);let w=o(d,f,g,v,p,m);g.transmission>0?i.push(w):g.transparent===!0?n.push(w):e.push(w)}function h(d,f,g,v,p,m){let _=o(d,f,g,v,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?n.unshift(_):e.unshift(_)}function c(d,f){e.length>1&&e.sort(d||zv),i.length>1&&i.sort(f||np),n.length>1&&n.sort(f||np)}function u(){for(let d=t,f=s.length;d<f;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:h,finish:u,sort:c}}function kv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new sp,s.set(i,[a])):n>=r.length?(a=new sp,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Dv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new wt};break;case"SpotLight":e={position:new P,direction:new P,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Nv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Fv=0;function Uv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ov(s){let t=new Dv,e=Nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new P);let n=new P,r=new $t,a=new $t;function o(h){let c=0,u=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,_=0,w=0,M=0,R=0,C=0,y=0,E=0,L=0,I=0;h.sort(Uv);for(let O=0,X=h.length;O<X;O++){let N=h[O],V=N.color,$=N.intensity,Z=N.distance,ot=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===vn?ot=N.shadow.map.texture:ot=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=V.r*$,u+=V.g*$,d+=V.b*$;else if(N.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(N.sh.coefficients[j],$);I++}else if(N.isSunLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let et=N.shadow,nt=e.get(N);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),i.sunShadow[g]=nt,i.sunShadowMap[g]=ot;let Et=et.getViewportCount();for(let Gt=0;Gt<Et;Gt++)i.sunShadowMatrix[v+Gt]=et.getMatrix(Gt),i.sunShadowCascade[v+Gt]=et._cascadeData[Gt];v+=Et,g++}i.sun[f]=j,f++}else if(N.isDirectionalLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let et=N.shadow,nt=e.get(N);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,i.directionalShadow[p]=nt,i.directionalShadowMap[p]=ot,i.directionalShadowMatrix[p]=N.shadow.matrix,R++}i.directional[p]=j,p++}else if(N.isSpotLight){let j=t.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(V).multiplyScalar($),j.distance=Z,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,i.spot[_]=j;let et=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,et.updateMatrices(N),N.castShadow&&L++),i.spotLightMatrix[_]=et.matrix,N.castShadow){let nt=e.get(N);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,i.spotShadow[_]=nt,i.spotShadowMap[_]=ot,y++}_++}else if(N.isRectAreaLight){let j=t.get(N);j.color.copy(V).multiplyScalar($),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=j,w++}else if(N.isPointLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let et=N.shadow,nt=e.get(N);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,nt.shadowCameraNear=et.camera.near,nt.shadowCameraFar=et.camera.far,i.pointShadow[m]=nt,i.pointShadowMap[m]=ot,i.pointShadowMatrix[m]=N.shadow.matrix,C++}i.point[m]=j,m++}else if(N.isHemisphereLight){let j=t.get(N);j.skyColor.copy(N.color).multiplyScalar($),j.groundColor.copy(N.groundColor).multiplyScalar($),i.hemi[M]=j,M++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==w||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==R||D.numPointShadows!==C||D.numSpotShadows!==y||D.numSpotMaps!==E||D.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=w,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=I,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=_,D.rectAreaLength=w,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=R,D.numPointShadows=C,D.numSpotShadows=y,D.numSpotMaps=E,D.numLightProbes=I,i.version=Fv++)}function l(h,c){let u=0,d=0,f=0,g=0,v=0,p=0,m=c.matrixWorldInverse;for(let _=0,w=h.length;_<w;_++){let M=h[_];if(M.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(m),d++}else if(M.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function rp(s){let t=new Ov(s),e=[],i=[],n=[];function r(u){c.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Bv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new rp(s),t.set(n,[o])):r>=a.length?(o=new rp(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`,Vv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Wv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ap=new $t,Za=new P,Su=new P;function Xv(s,t,e){let i=new en,n=new Ft,r=new Ft,a=new Re,o=new gl,l=new xl,h={},c=e.maxTextureSize,u={[ps]:ei,[ei]:ps,[zi]:zi},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Hv,fragmentShader:Gv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ue;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new re(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let m=this.type;this.render=function(C,y,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===tf&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ls);let L=s.getRenderTarget(),I=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending(zs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=m!==this.type;X&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=C.length;N<V;N++){let $=C[N],Z=$.shadow;if(Z===void 0){Ut("WebGLShadowMap:",$,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;n.copy(Z.mapSize);let ot=Z.getFrameExtents();n.multiply(ot),r.copy(Z.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/ot.x),n.x=r.x*ot.x,Z.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/ot.y),n.y=r.y*ot.y,Z.mapSize.y=r.y));let j=s.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=j,Z.map===null||X===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Lr){if($.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new De(n.x,n.y,{format:vn,type:rn,minFilter:He,magFilter:He,generateMipmaps:!1}),Z.map.texture.name=$.name+".shadowMap",Z.map.depthTexture=new Gn(n.x,n.y,ui),Z.map.depthTexture.name=$.name+".shadowMapDepth",Z.map.depthTexture.format=On,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ke,Z.map.depthTexture.magFilter=Ke}else $.isPointLight?(Z.map=new Ka(n.x),Z.map.depthTexture=new Ta(n.x,Xi)):(Z.map=new De(n.x,n.y),Z.map.depthTexture=new Gn(n.x,n.y,Xi)),Z.map.depthTexture.name=$.name+".shadowMap",Z.map.depthTexture.format=On,this.type===Ls?(Z.map.depthTexture.compareFunction=j?gu:mu,Z.map.depthTexture.minFilter=He,Z.map.depthTexture.magFilter=He):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ke,Z.map.depthTexture.magFilter=Ke);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==n.x||Z.map.height!==n.y)&&Z.map.setSize(n.x,n.y);let et=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();$.isPointLight!==!0&&Z.updateMatrices($,E);let nt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:E.layers;for(let Et=0;Et<et;Et++){let Gt=Z.getCamera(Et);if($.isPointLight){let tt=Z.camera,xt=Z.matrix,bt=$.distance||tt.far;bt!==tt.far&&(tt.far=bt,tt.updateProjectionMatrix()),Za.setFromMatrixPosition($.matrixWorld),tt.position.copy(Za),Su.copy(tt.position),Su.add(Vv[Et]),tt.up.copy(Wv[Et]),tt.lookAt(Su),tt.updateMatrixWorld(),xt.makeTranslation(-Za.x,-Za.y,-Za.z),ap.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(ap,tt.coordinateSystem,tt.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)s.setRenderTarget(Z.map,Et),s.clear();else{Et===0&&(s.setRenderTarget(Z.map),s.clear());let tt=Z.getViewport(Et);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),O.viewport(a)}i=Z.getFrustum(Et),M(y,E,Gt,$,nt,this.type)}Z.isPointLightShadow!==!0&&this.type===Lr&&_(Z,E),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(L,I,D)};function _(C,y){let E=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new De(n.x,n.y,{format:vn,type:rn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(y,null,E,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(y,null,E,f,v,null)}function w(C,y,E,L){let I=null,D=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)I=D;else if(I=E.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=I.uuid,X=y.uuid,N=h[O];N===void 0&&(N={},h[O]=N);let V=N[X];V===void 0&&(V=I.clone(),N[X]=V,y.addEventListener("dispose",R)),I=V}if(I.visible=y.visible,I.wireframe=y.wireframe,L===Lr?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:u[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let O=s.properties.get(I);O.light=E}return I}function M(C,y,E,L,I,D){if(C.visible===!1)return;if(C.layers.test(I)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&D===Lr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);let N=t.update(C),V=C.material;if(Array.isArray(V)){let $=N.groups;for(let Z=0,ot=$.length;Z<ot;Z++){let j=$[Z],et=V[j.materialIndex];if(et&&et.visible){let nt=w(C,et,L,D);C.onBeforeShadow(s,C,y,E,N,nt,j),s.renderBufferDirect(E,null,N,nt,C,j),C.onAfterShadow(s,C,y,E,N,nt,j)}}}else if(V.visible){let $=w(C,V,L,D);C.onBeforeShadow(s,C,y,E,N,$,null),s.renderBufferDirect(E,null,N,$,C,null),C.onAfterShadow(s,C,y,E,N,$,null)}}let X=C.children;for(let N=0,V=X.length;N<V;N++)M(X[N],y,E,L,I,D)}function R(C){C.target.removeEventListener("dispose",R);for(let E in h){let L=h[E],I=C.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function $v(s,t){function e(){let z=!1,Q=new Re,J=null,ct=new Re(0,0,0,0);return{setMask:function(ut){J!==ut&&!z&&(s.colorMask(ut,ut,ut,ut),J=ut)},setLocked:function(ut){z=ut},setClear:function(ut,dt,Lt,Jt,ht){ht===!0&&(ut*=Jt,dt*=Jt,Lt*=Jt),Q.set(ut,dt,Lt,Jt),ct.equals(Q)===!1&&(s.clearColor(ut,dt,Lt,Jt),ct.copy(Q))},reset:function(){z=!1,J=null,ct.set(-1,0,0,0)}}}function i(){let z=!1,Q=!1,J=null,ct=null,ut=null;return{setReversed:function(dt){if(Q!==dt){let Lt=t.get("EXT_clip_control");dt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),Q=dt;let Jt=ut;ut=null,this.setClear(Jt)}},getReversed:function(){return Q},setTest:function(dt){dt?yt(s.DEPTH_TEST):Wt(s.DEPTH_TEST)},setMask:function(dt){J!==dt&&!z&&(s.depthMask(dt),J=dt)},setFunc:function(dt){if(Q&&(dt=Pf[dt]),ct!==dt){switch(dt){case tl:s.depthFunc(s.NEVER);break;case el:s.depthFunc(s.ALWAYS);break;case il:s.depthFunc(s.LESS);break;case Mr:s.depthFunc(s.LEQUAL);break;case nl:s.depthFunc(s.EQUAL);break;case sl:s.depthFunc(s.GEQUAL);break;case rl:s.depthFunc(s.GREATER);break;case al:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=dt}},setLocked:function(dt){z=dt},setClear:function(dt){ut!==dt&&(ut=dt,Q&&(dt=1-dt),s.clearDepth(dt))},reset:function(){z=!1,J=null,ct=null,ut=null,Q=!1}}}function n(){let z=!1,Q=null,J=null,ct=null,ut=null,dt=null,Lt=null,Jt=null,ht=null;return{setTest:function(Dt){z||(Dt?yt(s.STENCIL_TEST):Wt(s.STENCIL_TEST))},setMask:function(Dt){Q!==Dt&&!z&&(s.stencilMask(Dt),Q=Dt)},setFunc:function(Dt,Yt,vt){(J!==Dt||ct!==Yt||ut!==vt)&&(s.stencilFunc(Dt,Yt,vt),J=Dt,ct=Yt,ut=vt)},setOp:function(Dt,Yt,vt){(dt!==Dt||Lt!==Yt||Jt!==vt)&&(s.stencilOp(Dt,Yt,vt),dt=Dt,Lt=Yt,Jt=vt)},setLocked:function(Dt){z=Dt},setClear:function(Dt){ht!==Dt&&(s.clearStencil(Dt),ht=Dt)},reset:function(){z=!1,Q=null,J=null,ct=null,ut=null,dt=null,Lt=null,Jt=null,ht=null}}}let r=new e,a=new i,o=new n,l={},h=new WeakMap,c={},u={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,_=null,w=null,M=null,R=null,C=null,y=null,E=new wt(0,0,0),L=0,I=!1,D=null,O=null,X=null,N=null,V=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ot=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=ot>=2);let et=null,nt={},Et=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),tt=new Re().fromArray(Et),xt=new Re().fromArray(Gt);function bt(z,Q,J,ct){let ut=new Uint8Array(4),dt=s.createTexture();s.bindTexture(z,dt),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<J;Lt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(Q+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return dt}let Nt={};Nt[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),Nt[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Nt[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(s.DEPTH_TEST),a.setFunc(Mr),ni(!1),xe(Kc),yt(s.CULL_FACE),Ve(zs);function yt(z){c[z]!==!0&&(s.enable(z),c[z]=!0)}function Wt(z){c[z]!==!1&&(s.disable(z),c[z]=!1)}function _e(z,Q){return d[z]!==Q?(s.bindFramebuffer(z,Q),d[z]=Q,z===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Q),z===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Pt(z,Q){let J=g,ct=!1;if(z){J=f.get(Q),J===void 0&&(J=[],f.set(Q,J));let ut=z.textures;if(J.length!==ut.length||J[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Lt=ut.length;dt<Lt;dt++)J[dt]=s.COLOR_ATTACHMENT0+dt;J.length=ut.length,ct=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,ct=!0);ct&&s.drawBuffers(J)}function he(z){return v!==z?(s.useProgram(z),v=z,!0):!1}let se={[ks]:s.FUNC_ADD,[ef]:s.FUNC_SUBTRACT,[nf]:s.FUNC_REVERSE_SUBTRACT};se[sf]=s.MIN,se[Il]=s.MAX;let qt={[rf]:s.ZERO,[Fa]:s.ONE,[af]:s.SRC_COLOR,[tu]:s.SRC_ALPHA,[df]:s.SRC_ALPHA_SATURATE,[cf]:s.DST_COLOR,[lf]:s.DST_ALPHA,[of]:s.ONE_MINUS_SRC_COLOR,[eu]:s.ONE_MINUS_SRC_ALPHA,[uf]:s.ONE_MINUS_DST_COLOR,[hf]:s.ONE_MINUS_DST_ALPHA,[ff]:s.CONSTANT_COLOR,[pf]:s.ONE_MINUS_CONSTANT_COLOR,[mf]:s.CONSTANT_ALPHA,[gf]:s.ONE_MINUS_CONSTANT_ALPHA};function Ve(z,Q,J,ct,ut,dt,Lt,Jt,ht,Dt){if(z===zs){p===!0&&(Wt(s.BLEND),p=!1);return}if(p===!1&&(yt(s.BLEND),p=!0),z!==Cl){if(z!==m||Dt!==I){if((_!==ks||R!==ks)&&(s.blendEquation(s.FUNC_ADD),_=ks,R=ks),Dt)switch(z){case zr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xn:s.blendFunc(s.ONE,s.ONE);break;case jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Bt("WebGLState: Invalid blending: ",z);break}else switch(z){case zr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jc:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",z);break}w=null,M=null,C=null,y=null,E.set(0,0,0),L=0,m=z,I=Dt}return}ut=ut||Q,dt=dt||J,Lt=Lt||ct,(Q!==_||ut!==R)&&(s.blendEquationSeparate(se[Q],se[ut]),_=Q,R=ut),(J!==w||ct!==M||dt!==C||Lt!==y)&&(s.blendFuncSeparate(qt[J],qt[ct],qt[dt],qt[Lt]),w=J,M=ct,C=dt,y=Lt),(Jt.equals(E)===!1||ht!==L)&&(s.blendColor(Jt.r,Jt.g,Jt.b,ht),E.copy(Jt),L=ht),m=z,I=!1}function ke(z,Q){z.side===zi?Wt(s.CULL_FACE):yt(s.CULL_FACE);let J=z.side===ei;Q&&(J=!J),ni(J),z.blending===zr&&z.transparent===!1?Ve(zs):Ve(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ct=z.stencilWrite;o.setTest(ct),ct&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ne(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?yt(s.SAMPLE_ALPHA_TO_COVERAGE):Wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ni(z){D!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),D=z)}function xe(z){z!==jd?(yt(s.CULL_FACE),z!==O&&(z===Kc?s.cullFace(s.BACK):z===Qd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Wt(s.CULL_FACE),O=z}function Ri(z){z!==X&&(Z&&s.lineWidth(z),X=z)}function Ne(z,Q,J){z?(yt(s.POLYGON_OFFSET_FILL),(N!==Q||V!==J)&&(N=Q,V=J,a.getReversed()&&(Q=-Q,J=-J),s.polygonOffset(Q,J))):Wt(s.POLYGON_OFFSET_FILL)}function Ci(z){z?yt(s.SCISSOR_TEST):Wt(s.SCISSOR_TEST)}function mi(z){z===void 0&&(z=s.TEXTURE0+$-1),et!==z&&(s.activeTexture(z),et=z)}function si(z,Q,J){J===void 0&&(et===null?J=s.TEXTURE0+$-1:J=et);let ct=nt[J];ct===void 0&&(ct={type:void 0,texture:void 0},nt[J]=ct),(ct.type!==z||ct.texture!==Q)&&(et!==J&&(s.activeTexture(J),et=J),s.bindTexture(z,Q||Nt[z]),ct.type=z,ct.texture=Q)}function U(){let z=nt[et];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ri(){try{s.compressedTexImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function we(){try{s.compressedTexImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function ye(){try{s.texSubImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function ft(){try{s.texSubImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function Ae(){try{s.compressedTexSubImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function zt(){try{s.compressedTexSubImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function Ot(){try{s.texStorage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function S(){try{s.texStorage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function b(){try{s.texImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function k(){try{s.texImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function W(z){return u[z]!==void 0?u[z]:s.getParameter(z)}function H(z,Q){u[z]!==Q&&(s.pixelStorei(z,Q),u[z]=Q)}function it(z){tt.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),tt.copy(z))}function lt(z){xt.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),xt.copy(z))}function K(z,Q){let J=h.get(Q);J===void 0&&(J=new WeakMap,h.set(Q,J));let ct=J.get(z);ct===void 0&&(ct=s.getUniformBlockIndex(Q,z.name),s.uniformBlockBinding(Q,ct,ct),J.set(z,ct))}function Y(z,Q,J){let ut=h.get(Q).get(z);l[ut]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,ut,J),l[ut]=J)}function at(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},et=null,nt={},d={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,_=null,w=null,M=null,R=null,C=null,y=null,E=new wt(0,0,0),L=0,I=!1,D=null,O=null,X=null,N=null,V=null,tt.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Wt,bindFramebuffer:_e,drawBuffers:Pt,useProgram:he,setBlending:Ve,setMaterial:ke,setFlipSided:ni,setCullFace:xe,setLineWidth:Ri,setPolygonOffset:Ne,setScissorTest:Ci,activeTexture:mi,bindTexture:si,unbindTexture:U,compressedTexImage2D:ri,compressedTexImage3D:we,texImage2D:b,texImage3D:k,pixelStorei:H,getParameter:W,updateUBOMapping:K,uniformBlockBinding:Y,texStorage2D:Ot,texStorage3D:S,texSubImage2D:ye,texSubImage3D:ft,compressedTexSubImage2D:Ae,compressedTexSubImage3D:zt,scissor:it,viewport:lt,reset:at}}function qv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ft,c=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(S=>g.delete(S)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,b){return p?new OffscreenCanvas(S,b):fa("canvas")}function _(S,b,k){let W=1,H=Ot(S);if((H.width>k||H.height>k)&&(W=k/Math.max(H.width,H.height)),W<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let it=Math.floor(W*H.width),lt=Math.floor(W*H.height);d===void 0&&(d=m(it,lt));let K=b?m(it,lt):d;return K.width=it,K.height=lt,K.getContext("2d").drawImage(S,0,0,it,lt),Ut("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+it+"x"+lt+")."),K}else return"data"in S&&Ut("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),S;return S}function w(S){return S.generateMipmaps}function M(S){s.generateMipmap(S)}function R(S){return S.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?s.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(S,b,k,W,H,it=!1){if(S!==null){if(s[S]!==void 0)return s[S];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let lt;W&&(lt=t.get("EXT_texture_norm16"),lt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8),k===s.UNSIGNED_SHORT&&lt&&(K=lt.R16_EXT),k===s.SHORT&&lt&&(K=lt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),b===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8),k===s.UNSIGNED_SHORT&&lt&&(K=lt.RG16_EXT),k===s.SHORT&&lt&&(K=lt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),b===s.RGB&&(k===s.UNSIGNED_SHORT&&lt&&(K=lt.RGB16_EXT),k===s.SHORT&&lt&&(K=lt.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),b===s.RGBA){let Y=it?da:Qt.getTransfer(H);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=Y===de?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&lt&&(K=lt.RGBA16_EXT),k===s.SHORT&&lt&&(K=lt.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(S,b){let k;return S?b===null||b===Xi||b===Ns?k=s.DEPTH24_STENCIL8:b===ui?k=s.DEPTH32F_STENCIL8:b===Dr&&(k=s.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xi||b===Ns?k=s.DEPTH_COMPONENT24:b===ui?k=s.DEPTH_COMPONENT32F:b===Dr&&(k=s.DEPTH_COMPONENT16),k}function E(S,b){return w(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ke&&S.minFilter!==He?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function L(S){let b=new WeakRef(S);i.get(S).__ref=b,g.add(b),v.register(S,b,b)}function I(S){let b=i.get(S).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function D(S){X(S.target)}function O(S){N(S.target)}function X(S){S.removeEventListener("dispose",D),I(S),$(S),S.isVideoTexture&&c.delete(S),S.isHTMLTexture&&u.delete(S)}function N(S){S.removeEventListener("dispose",O),I(S),ot(S)}function V(){for(let S of g){let b=S.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):X(b))}g.clear(),u.clear()}function $(S){let b=i.get(S);if(b.__webglInit===void 0)return;let k=S.source,W=f.get(k);if(W){let H=W[b.__cacheKey];H.usedTimes--,H.usedTimes===0&&Z(S),Object.keys(W).length===0&&f.delete(k)}i.remove(S)}function Z(S){let b=i.get(S);s.deleteTexture(b.__webglTexture);let k=S.source,W=f.get(k);delete W[b.__cacheKey],a.memory.textures--}function ot(S){let b=i.get(S);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=S.depthTexture;if(k&&k.renderTarget===S&&X(k),S.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(b.__webglFramebuffer[H]))for(let it=0;it<b.__webglFramebuffer[H].length;it++)s.deleteFramebuffer(b.__webglFramebuffer[H][it]);else s.deleteFramebuffer(b.__webglFramebuffer[H]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[H])}else{if(Array.isArray(b.__webglFramebuffer))for(let H=0;H<b.__webglFramebuffer.length;H++)s.deleteFramebuffer(b.__webglFramebuffer[H]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let H=0;H<b.__webglColorRenderbuffer.length;H++)b.__webglColorRenderbuffer[H]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[H]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=S.textures;for(let H=0,it=W.length;H<it;H++){let lt=i.get(W[H]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(W[H])}i.remove(S)}let j=0;function et(){j=0}function nt(){return j}function Et(S){j=S}function Gt(){let S=j;return S>=n.maxTextures&&Ut("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+n.maxTextures),j+=1,S}function tt(S){let b=[];return b.push(S.wrapS),b.push(S.wrapT),b.push(S.wrapR||0),b.push(S.magFilter),b.push(S.minFilter),b.push(S.anisotropy),b.push(S.internalFormat),b.push(S.format),b.push(S.type),b.push(S.generateMipmaps),b.push(S.mipmapsAutoUpdate),b.push(S.premultiplyAlpha),b.push(S.flipY),b.push(S.unpackAlignment),b.push(S.colorSpace),b.join()}function xt(S,b){let k=i.get(S);if(S.isVideoTexture&&Ae(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&k.__version!==S.version){let W=S.image;if(W===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(k,S,b);return}}else S.isExternalTexture&&(k.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+b)}function bt(S,b){let k=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&k.__version!==S.version){ke(k,S,b);return}else S.isExternalTexture&&(k.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+b)}function Nt(S,b){let k=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&k.__version!==S.version){ke(k,S,b);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+b)}function yt(S,b){let k=i.get(S);if(S.version>0&&k.__version!==S.version){ni(k,S,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+b)}let Wt={[br]:s.REPEAT,[pn]:s.CLAMP_TO_EDGE,[ol]:s.MIRRORED_REPEAT},_e={[Ke]:s.NEAREST,[vf]:s.NEAREST_MIPMAP_NEAREST,[Ua]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[zl]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},Pt={[wf]:s.NEVER,[xu]:s.ALWAYS,[Sf]:s.LESS,[mu]:s.LEQUAL,[Ef]:s.EQUAL,[gu]:s.GEQUAL,[Tf]:s.GREATER,[Af]:s.NOTEQUAL};function he(S,b){if(b.type===ui&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===He||b.magFilter===zl||b.magFilter===Ua||b.magFilter===sn||b.minFilter===He||b.minFilter===zl||b.minFilter===Ua||b.minFilter===sn)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(S,s.TEXTURE_WRAP_S,Wt[b.wrapS]),s.texParameteri(S,s.TEXTURE_WRAP_T,Wt[b.wrapT]),(S===s.TEXTURE_3D||S===s.TEXTURE_2D_ARRAY)&&s.texParameteri(S,s.TEXTURE_WRAP_R,Wt[b.wrapR]),s.texParameteri(S,s.TEXTURE_MAG_FILTER,_e[b.magFilter]),s.texParameteri(S,s.TEXTURE_MIN_FILTER,_e[b.minFilter]),b.compareFunction&&(s.texParameteri(S,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(S,s.TEXTURE_COMPARE_FUNC,Pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ke||b.minFilter!==Ua&&b.minFilter!==sn||b.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(S,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function se(S,b){let k=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",D),L(b));let W=b.source,H=f.get(W);H===void 0&&(H={},f.set(W,H));let it=tt(b);if(it!==S.__cacheKey){H[it]===void 0&&(H[it]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),H[it].usedTimes++;let lt=H[S.__cacheKey];lt!==void 0&&(H[S.__cacheKey].usedTimes--,lt.usedTimes===0&&Z(b)),S.__cacheKey=it,S.__webglTexture=H[it].texture}return k}function qt(S,b,k){return Math.floor(Math.floor(S/k)/b)}function Ve(S,b,k,W){let it=S.updateRanges;if(it.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,k,W,b.data);else{it.sort((z,Q)=>z.start-Q.start);let lt=0;for(let z=1;z<it.length;z++){let Q=it[lt],J=it[z],ct=Q.start+Q.count,ut=qt(J.start,b.width,4),dt=qt(Q.start,b.width,4);J.start<=ct+1&&ut===dt&&qt(J.start+J.count-1,b.width,4)===ut?Q.count=Math.max(Q.count,J.start+J.count-Q.start):(++lt,it[lt]=J)}it.length=lt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Y=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let z=0,Q=it.length;z<Q;z++){let J=it[z],ct=Math.floor(J.start/4),ut=Math.ceil(J.count/4),dt=ct%b.width,Lt=Math.floor(ct/b.width),Jt=ut,ht=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(s.TEXTURE_2D,0,dt,Lt,Jt,ht,k,W,b.data)}S.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function ke(S,b,k){let W=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=s.TEXTURE_3D);let H=se(S,b),it=b.source;e.bindTexture(W,S.__webglTexture,s.TEXTURE0+k);let lt=i.get(it);if(it.version!==lt.__version||H===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ht=Qt.getPrimaries(Qt.workingColorSpace),Dt=b.colorSpace===Xn?null:Qt.getPrimaries(b.colorSpace),Yt=b.colorSpace===Xn||ht===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let Y=_(b.image,!1,n.maxTextureSize);Y=zt(b,Y);let at=r.convert(b.format,b.colorSpace),z=r.convert(b.type),Q=C(b.internalFormat,at,z,b.normalized,b.colorSpace,b.isVideoTexture);he(W,b);let J,ct=b.mipmaps,ut=b.isVideoTexture!==!0,dt=lt.__version===void 0||H===!0,Lt=it.dataReady,Jt=E(b,Y);if(b.isDepthTexture)Q=y(b.format===Wn,b.type),dt&&(ut?e.texStorage2D(s.TEXTURE_2D,1,Q,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,Q,Y.width,Y.height,0,at,z,null));else if(b.isDataTexture)if(ct.length>0){ut&&dt&&e.texStorage2D(s.TEXTURE_2D,Jt,Q,ct[0].width,ct[0].height);for(let ht=0,Dt=ct.length;ht<Dt;ht++)J=ct[ht],ut?Lt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,J.width,J.height,at,z,J.data):e.texImage2D(s.TEXTURE_2D,ht,Q,J.width,J.height,0,at,z,J.data);b.generateMipmaps=!1}else ut?(dt&&e.texStorage2D(s.TEXTURE_2D,Jt,Q,Y.width,Y.height),Lt&&Ve(b,Y,at,z)):e.texImage2D(s.TEXTURE_2D,0,Q,Y.width,Y.height,0,at,z,Y.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ut&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,Q,ct[0].width,ct[0].height,Y.depth);for(let ht=0,Dt=ct.length;ht<Dt;ht++)if(J=ct[ht],b.format!==vi)if(at!==null)if(ut){if(Lt)if(b.layerUpdates.size>0){let Yt=bu(J.width,J.height,b.format,b.type);for(let vt of b.layerUpdates){let ge=J.data.subarray(vt*Yt/J.data.BYTES_PER_ELEMENT,(vt+1)*Yt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,vt,J.width,J.height,1,at,ge)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,Y.depth,at,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,Q,J.width,J.height,Y.depth,0,J.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,Y.depth,at,z,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,Q,J.width,J.height,Y.depth,0,at,z,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ut&&dt&&e.texStorage2D(s.TEXTURE_2D,Jt,Q,ct[0].width,ct[0].height);for(let ht=0,Dt=ct.length;ht<Dt;ht++)J=ct[ht],b.format!==vi?at!==null?ut?Lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,J.width,J.height,at,J.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,Q,J.width,J.height,0,J.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Lt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,J.width,J.height,at,z,J.data):e.texImage2D(s.TEXTURE_2D,ht,Q,J.width,J.height,0,at,z,J.data)}else if(b.isDataArrayTexture)if(ut){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,Q,Y.width,Y.height,Y.depth),Lt)if(b.layerUpdates.size>0){let ht=bu(Y.width,Y.height,b.format,b.type);for(let Dt of b.layerUpdates){let Yt=Y.data.subarray(Dt*ht/Y.data.BYTES_PER_ELEMENT,(Dt+1)*ht/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Dt,Y.width,Y.height,1,at,z,Yt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,at,z,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,Y.width,Y.height,Y.depth,0,at,z,Y.data);else if(b.isData3DTexture)ut?(dt&&e.texStorage3D(s.TEXTURE_3D,Jt,Q,Y.width,Y.height,Y.depth),Lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,at,z,Y.data)):e.texImage3D(s.TEXTURE_3D,0,Q,Y.width,Y.height,Y.depth,0,at,z,Y.data);else if(b.isFramebufferTexture){if(dt)if(ut)e.texStorage2D(s.TEXTURE_2D,Jt,Q,Y.width,Y.height);else{let ht=Y.width,Dt=Y.height;for(let Yt=0;Yt<Jt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,Q,ht,Dt,0,at,z,null),ht>>=1,Dt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let ht=s.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),Y.parentNode!==ht){ht.appendChild(Y),u.add(b),ht.onpaint=Dt=>{let Yt=Dt.changedElements;for(let vt of u)Yt.includes(vt.image)&&(vt.needsUpdate=!0)},ht.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Y);else{let Yt=s.RGBA,vt=s.RGBA,ge=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Yt,vt,ge,Y)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ut&&dt){let ht=Ot(ct[0]);e.texStorage2D(s.TEXTURE_2D,Jt,Q,ht.width,ht.height)}for(let ht=0,Dt=ct.length;ht<Dt;ht++)J=ct[ht],ut?Lt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,at,z,J):e.texImage2D(s.TEXTURE_2D,ht,Q,at,z,J);b.generateMipmaps=!1}else if(ut){if(dt){let ht=Ot(Y);e.texStorage2D(s.TEXTURE_2D,Jt,Q,ht.width,ht.height)}Lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,z,Y)}else e.texImage2D(s.TEXTURE_2D,0,Q,at,z,Y);w(b)&&b.mipmapsAutoUpdate===!0&&M(W),lt.__version=it.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function ni(S,b,k){if(b.image.length!==6)return;let W=se(S,b),H=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,S.__webglTexture,s.TEXTURE0+k);let it=i.get(H);if(H.version!==it.__version||W===!0){e.activeTexture(s.TEXTURE0+k);let lt=Qt.getPrimaries(Qt.workingColorSpace),K=b.colorSpace===Xn?null:Qt.getPrimaries(b.colorSpace),Y=b.colorSpace===Xn||lt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let at=b.isCompressedTexture||b.image[0].isCompressedTexture,z=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let vt=0;vt<6;vt++)!at&&!z?Q[vt]=_(b.image[vt],!0,n.maxCubemapSize):Q[vt]=z?b.image[vt].image:b.image[vt],Q[vt]=zt(b,Q[vt]);let J=Q[0],ct=r.convert(b.format,b.colorSpace),ut=r.convert(b.type),dt=C(b.internalFormat,ct,ut,b.normalized,b.colorSpace),Lt=b.isVideoTexture!==!0,Jt=it.__version===void 0||W===!0,ht=H.dataReady,Dt=E(b,J);he(s.TEXTURE_CUBE_MAP,b);let Yt;if(b.isDepthTexture){if(dt=y(b.format===Wn,b.type),Jt)if(Lt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,dt,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,J.width,J.height,0,ct,ut,null)}else if(at){Lt&&Jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,dt,J.width,J.height);for(let vt=0;vt<6;vt++){Yt=Q[vt].mipmaps;for(let ge=0;ge<Yt.length;ge++){let Ye=Yt[ge];b.format!==vi?ct!==null?Lt?ht&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,0,0,Ye.width,Ye.height,ct,Ye.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,dt,Ye.width,Ye.height,0,Ye.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,0,0,Ye.width,Ye.height,ct,ut,Ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,dt,Ye.width,Ye.height,0,ct,ut,Ye.data)}}}else{if(Yt=b.mipmaps,Lt&&Jt){Yt.length>0&&Dt++;let vt=Ot(Q[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,dt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(z){Lt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Q[vt].width,Q[vt].height,ct,ut,Q[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,Q[vt].width,Q[vt].height,0,ct,ut,Q[vt].data);for(let ge=0;ge<Yt.length;ge++){let ns=Yt[ge].image[vt].image;Lt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,0,0,ns.width,ns.height,ct,ut,ns.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,dt,ns.width,ns.height,0,ct,ut,ns.data)}}else{Lt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ct,ut,Q[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,ct,ut,Q[vt]);for(let ge=0;ge<Yt.length;ge++){let Ye=Yt[ge];Lt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,0,0,ct,ut,Ye.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,dt,ct,ut,Ye.image[vt])}}}w(b)&&b.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),it.__version=H.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function xe(S,b,k,W,H,it){let lt=r.convert(k.format,k.colorSpace),K=r.convert(k.type),Y=C(k.internalFormat,lt,K,k.normalized,k.colorSpace),at=i.get(b),z=i.get(k);if(z.__renderTarget=b,!at.__hasExternalTextures){let Q=Math.max(1,b.width>>it),J=Math.max(1,b.height>>it);H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?e.texImage3D(H,it,Y,Q,J,b.depth,0,lt,K,null):e.texImage2D(H,it,Y,Q,J,0,lt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,S),ft(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,H,z.__webglTexture,0,ye(b)):(H===s.TEXTURE_2D||H>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,H,z.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ri(S,b,k){if(s.bindRenderbuffer(s.RENDERBUFFER,S),b.depthBuffer){let W=b.depthTexture,H=W&&W.isDepthTexture?W.type:null,it=y(b.stencilBuffer,H),lt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(b),it,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(b),it,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,it,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,S)}else{let W=b.textures;for(let H=0;H<W.length;H++){let it=W[H],lt=r.convert(it.format,it.colorSpace),K=r.convert(it.type),Y=C(it.internalFormat,lt,K,it.normalized,it.colorSpace);ft(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(b),Y,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(b),Y,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Y,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(S,b,k){let W=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,S),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=i.get(b.depthTexture);H.__renderTarget=b;let it=W?b.depthTexture.image[0]:b.depthTexture.image;(!H.__webglTexture||it.width!==b.width||it.height!==b.height)&&(it.width=b.width,it.height=b.height,b.depthTexture.needsUpdate=!0),W?yt(b.depthTexture,0):xt(b.depthTexture,0);let lt=H.__webglTexture,K=ye(b),Y=W?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,at=b.depthTexture.format===Wn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===On)ft(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Y,lt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,at,Y,lt,0);else if(b.depthTexture.format===Wn)ft(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Y,lt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,at,Y,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ci(S){let b=i.get(S),k=S.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==S.depthTexture){let W=S.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),W){let H=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,W.removeEventListener("dispose",H)};W.addEventListener("dispose",H),b.__depthDisposeCallback=H}b.__boundDepthTexture=W}if(S.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let W=0;W<6;W++)Ne(b.__webglFramebuffer[W],S,W);else S.texture.mipmaps.length>0?Ne(b.__webglFramebuffer[0],S,0):Ne(b.__webglFramebuffer,S,0);else if(k){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]===void 0)b.__webglDepthbuffer[W]=s.createRenderbuffer(),Ri(b.__webglDepthbuffer[W],S,!1);else{let H=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,H,s.RENDERBUFFER,it)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ri(b.__webglDepthbuffer,S,!1);else{let H=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,H,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function mi(S,b,k){let W=i.get(S);b!==void 0&&xe(W.__webglFramebuffer,S,S.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ci(S)}function si(S){let b=S.texture,k=i.get(S),W=i.get(b);S.addEventListener("dispose",O),L(S);let H=S.textures,it=S.isWebGLCubeRenderTarget===!0,lt=H.length>1;if(lt||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=b.version,a.memory.textures++),it){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let Y=0;Y<b.mipmaps.length;Y++)k.__webglFramebuffer[K][Y]=s.createFramebuffer()}else k.__webglFramebuffer[K]=s.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[K]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(lt)for(let K=0,Y=H.length;K<Y;K++){let at=i.get(H[K]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(S.samples>0&&ft(S)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<H.length;K++){let Y=H[K];k.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let at=r.convert(Y.format,Y.colorSpace),z=r.convert(Y.type),Q=C(Y.internalFormat,at,z,Y.normalized,Y.colorSpace,S.isXRRenderTarget===!0),J=ye(S);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,Q,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,k.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),S.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Ri(k.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),he(s.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)xe(k.__webglFramebuffer[K][Y],S,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Y);else xe(k.__webglFramebuffer[K],S,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(b)?M(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let K=0,Y=H.length;K<Y;K++){let at=H[K],z=i.get(at),Q=s.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Q=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,z.__webglTexture),he(Q,at),xe(k.__webglFramebuffer,S,at,s.COLOR_ATTACHMENT0+K,Q,0),w(at)&&M(Q)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(K=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,W.__webglTexture),he(K,b),b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)xe(k.__webglFramebuffer[Y],S,b,s.COLOR_ATTACHMENT0,K,Y);else xe(k.__webglFramebuffer,S,b,s.COLOR_ATTACHMENT0,K,0);w(b)?M(K):b.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&Ci(S)}function U(S){let b=S.textures;for(let k=0,W=b.length;k<W;k++){let H=b[k];if(w(H)&&H.mipmapsAutoUpdate===!0){let it=R(S),lt=i.get(H).__webglTexture;e.bindTexture(it,lt),M(it),e.unbindTexture()}}}let ri=[];function we(S){if(S.samples>0){if(ft(S)===!1){let b=S.textures,k=S.width,W=S.height,H=s.COLOR_BUFFER_BIT,it=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=i.get(S),K=b.length>1;if(K)for(let at=0;at<b.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<b.length;at++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(H|=s.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(H|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let z=i.get(b[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,z,0)}s.blitFramebuffer(0,0,k,W,0,0,k,W,H,s.NEAREST),l===!0&&(ri.length=0,ri.push(s.COLOR_ATTACHMENT0+at),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&ri.push(it),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ri))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let at=0;at<b.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let z=i.get(b[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,z,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let b=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ye(S){return Math.min(n.maxSamples,S.samples)}function ft(S){let b=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(S){let b=a.render.frame;c.get(S)!==b&&(c.set(S,b),S.update())}function zt(S,b){let k=S.colorSpace,W=S.format,H=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||k!==ua&&k!==Xn&&(Qt.getTransfer(k)===de?(W!==vi||H!==di)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",k)),b}function Ot(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=Gt,this.resetTextureUnits=et,this.getTextureUnits=nt,this.setTextureUnits=Et,this.setTexture2D=xt,this.setTexture2DArray=bt,this.setTexture3D=Nt,this.setTextureCube=yt,this.rebindTextures=mi,this.setupRenderTarget=si,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Ci,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ft,this.dispose=V}function Yv(s,t){function e(i,n=Xn){let r,a=Qt.getTransfer(n);if(i===di)return s.UNSIGNED_BYTE;if(i===Dl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===fu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Oa)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===uu)return s.BYTE;if(i===du)return s.SHORT;if(i===Dr)return s.UNSIGNED_SHORT;if(i===kl)return s.INT;if(i===Xi)return s.UNSIGNED_INT;if(i===ui)return s.FLOAT;if(i===rn)return s.HALF_FLOAT;if(i===pu)return s.ALPHA;if(i===Ba)return s.RGB;if(i===vi)return s.RGBA;if(i===On)return s.DEPTH_COMPONENT;if(i===Wn)return s.DEPTH_STENCIL;if(i===Nr)return s.RED;if(i===Ha)return s.RED_INTEGER;if(i===vn)return s.RG;if(i===Fl)return s.RG_INTEGER;if(i===Ul)return s.RGBA_INTEGER;if(i===Ga||i===Va||i===Wa||i===Xa)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===Bl||i===Hl||i===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===Wl||i===Xl||i===$l||i===ql||i===$a||i===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vl||i===Wl)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$l)return r.COMPRESSED_R11_EAC;if(i===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$a)return r.COMPRESSED_RG11_EAC;if(i===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===th||i===eh||i===ih||i===nh||i===sh||i===rh||i===ah||i===oh||i===lh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ql)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eh)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ih)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nh)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sh)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rh)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ah)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oh)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lh)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hh||i===ch||i===uh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hh)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dh||i===fh||i===qa||i===ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bi({vertexShader:Zv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Ia(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends mn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new Pu,m={},_=e.getContextAttributes(),w=null,M=null,R=[],C=[],y=new Ft,E=null,L=null,I=new We;I.viewport=new Re;let D=new We;D.viewport=new Re;let O=[I,D],X=new Rl,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let xt=R[tt];return xt===void 0&&(xt=new Tr,R[tt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(tt){let xt=R[tt];return xt===void 0&&(xt=new Tr,R[tt]=xt),xt.getGripSpace()},this.getHand=function(tt){let xt=R[tt];return xt===void 0&&(xt=new Tr,R[tt]=xt),xt.getHandSpace()};function $(tt){let xt=C.indexOf(tt.inputSource);if(xt===-1)return;let bt=R[xt];bt!==void 0&&(bt.update(tt.inputSource,tt.frame,h||a),bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Z(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",Z),n.removeEventListener("inputsourceschange",ot);for(let tt=0;tt<R.length;tt++){let xt=C[tt];xt!==null&&(C[tt]=null,R[tt].disconnect(xt))}N=null,V=null,p.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(w),f=null,d=null,u=null,n=null,M=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),L!==null){let tt=L.camera;tt.fov=L.fov,tt.zoom=L.zoom,tt.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(tt){if(n=tt,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",Z),n.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Nt=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=_.stencil?Wn:On,Nt=_.stencil?Ns:Xi);let Wt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Wt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new De(d.textureWidth,d.textureHeight,{format:vi,type:di,depthTexture:new Gn(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,bt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new De(f.framebufferWidth,f.framebufferHeight,{format:vi,type:di,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),Gt.setContext(n),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot(tt){for(let xt=0;xt<tt.removed.length;xt++){let bt=tt.removed[xt],Nt=C.indexOf(bt);Nt>=0&&(C[Nt]=null,R[Nt].disconnect(bt))}for(let xt=0;xt<tt.added.length;xt++){let bt=tt.added[xt],Nt=C.indexOf(bt);if(Nt===-1){for(let Wt=0;Wt<R.length;Wt++)if(Wt>=C.length){C.push(bt),Nt=Wt;break}else if(C[Wt]===null){C[Wt]=bt,Nt=Wt;break}if(Nt===-1)break}let yt=R[Nt];yt&&yt.connect(bt)}}function j(tt,xt){xt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(xt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(n===null)return;let xt=tt.near,bt=tt.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),X.near=D.near=I.near=xt,X.far=D.far=I.far=bt,(N!==X.near||V!==X.far)&&(n.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,V=X.far),X.layers.mask=tt.layers.mask|6,I.layers.mask=X.layers.mask&-5,D.layers.mask=X.layers.mask&-3;let Nt=tt.parent,yt=X.cameras;j(X,Nt);for(let Wt=0;Wt<yt.length;Wt++)j(yt[Wt],Nt);X.projectionMatrix.copy(I.projectionMatrix),X.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&tt.isPerspectiveCamera&&(L={camera:tt,fov:tt.fov,zoom:tt.zoom}),et(tt,X,Nt)};function et(tt,xt,bt){bt===null?tt.matrix.copy(xt.matrixWorld):(tt.matrix.copy(bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(xt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(xt.projectionMatrix),tt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=hl*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(tt){return m[tt]};let nt=null;function Et(tt,xt){if(c=xt.getViewerPose(h||a),g=xt,c!==null){let bt=c.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Nt=!1;bt.length!==X.cameras.length&&(X.cameras.length=0,Nt=!0);for(let Pt=0;Pt<bt.length;Pt++){let he=bt[Pt],se=null;if(f!==null)se=f.getViewport(he);else{let Ve=u.getViewSubImage(d,he);se=Ve.viewport,Pt===0&&(t.setRenderTargetTextures(M,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(M))}let qt=O[Pt];qt===void 0&&(qt=new We,qt.layers.enable(Pt),qt.viewport=new Re,O[Pt]=qt),qt.matrix.fromArray(he.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(he.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(se.x,se.y,se.width,se.height),Pt===0&&(X.matrix.copy(qt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Nt===!0&&X.cameras.push(qt)}let yt=n.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Pt=u.getDepthInformation(bt[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,n.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Pt=0;Pt<bt.length;Pt++){let he=bt[Pt].camera;if(he){let se=m[he];se||(se=new Aa,m[he]=se);let qt=u.getCameraImage(he);se.sourceTexture=qt}}}}for(let bt=0;bt<R.length;bt++){let Nt=C[bt],yt=R[bt];Nt!==null&&yt!==void 0&&yt.update(Nt,xt,h||a)}nt&&nt(tt,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Gt=new op;Gt.setAnimationLoop(Et),this.setAnimationLoop=function(tt){nt=tt},this.dispose=function(){}}},Kv=new $t,xp=new Ht;xp.set(-1,0,0,0,1,0,0,0,1);function jv(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,vu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,_,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,w):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ei&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ei&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),w=_.envMap,M=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Qv(s,t,e,i){let n={},r={};function a(_,w){let M=w.program;i.uniformBlockBinding(_,M,n[_.id])}function o(_,w){let M=n[_.id];M===void 0&&(g(_),M=l(_),n[_.id]=M,_.addEventListener("dispose",p));let R=w.program;i.updateUBOMapping(_,R);let C=t.render.frame;r[_.id]!==C&&(h(_),r[_.id]=C)}function l(_){let w=s.createBuffer(),M=_.__size,R=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,M,R),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function h(_){let w=n[_.id],M=_.uniforms,R=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let C=0,y=M.length;C<y;C++){let E=M[C];if(Array.isArray(E))for(let L=0,I=E.length;L<I;L++)c(E[L],C,L,R);else c(E,C,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(_,w,M,R){if(d(_,w,M,R)===!0){let C=_.__offset,y=_.value;if(Array.isArray(y)){let E=0;for(let L=0;L<y.length;L++){let I=y[L],D=v(I,!0);u(I,_.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,_.__data)}}function u(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function d(_,w,M,R){let C=_.value,y=w+"_"+M;if(Array.isArray(C)){R[y]===void 0&&(R[y]=[]);let E=R[y],L=!1;for(let I=0;I<C.length;I++)f(C[I],E,I)===!0&&(L=!0);return L}return f(C,R,y)}function f(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let R=w[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function g(_){let w=_.uniforms,M=0,R=16;for(let y=0,E=w.length;y<E;y++){let L=Array.isArray(w[y])?w[y]:[w[y]];for(let I=0,D=L.length;I<D;I++){let O=L[I],X=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(w[y])||Array.isArray(O.value),V=M;for(let Z=0,ot=X.length;Z<ot;Z++){let j=X[Z],et=v(j,N),nt=M%R,Et=nt%et.boundary,Gt=nt+Et;M+=Et,Gt!==0&&R-Gt<et.storage&&(M+=R-Gt),Z===0&&(V=M),M+=et.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((M-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let C=M%R;return C>0&&(M+=R-C),_.__size=M,_.__cache={},this}function v(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let w=_.target;w.removeEventListener("dispose",p),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function m(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:m}}var t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_n=null;function e_(){return _n===null&&(_n=new Vi(t_,16,16,vn,rn),_n.name="DFG_LUT",_n.minFilter=He,_n.magFilter=He,_n.wrapS=pn,_n.wrapT=pn,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}var vh=class{constructor(t={}){let{canvas:e=Rf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=di}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=f,p=new Set([Ul,Fl,Ha]),m=new Set([di,Xi,Dr,Ns,Dl,Nl]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,C=null,y=[],E=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,O=null,X=null,N=null,V=null;this._outputColorSpace=yi;let $=0,Z=0,ot=null,j=-1,et=null,nt=new Re,Et=new Re,Gt=null,tt=new wt(0),xt=0,bt=e.width,Nt=e.height,yt=1,Wt=null,_e=null,Pt=new Re(0,0,bt,Nt),he=new Re(0,0,bt,Nt),se=!1,qt=new en,Ve=new ba,ke=!1,ni=!1,xe=new $t,Ri=new P,Ne=new Re,Ci={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mi=!1;function si(){return ot===null?yt:1}let U=i;function ri(A,F){return e.getContext(A,F)}let we,ye,ft,Ae,zt,Ot,S,b,k,W,H,it,lt,K,Y,at,z,Q,J,ct,ut,dt,Lt;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),U===null){let F="webgl2";if(U=ri(F,A),U===null)throw ri(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(A){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Bt("WebGLRenderer: "+A.message),A}function Jt(){we=new dy(U),we.init(),ut=new Yv(U,we),ye=new ey(U,we,t,ut),ft=new $v(U,we),ye.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),X=U.createFramebuffer(),N=U.createFramebuffer(),V=U.createFramebuffer(),Ae=new my(U),zt=new Lv,Ot=new qv(U,we,ft,zt,ye,ut,Ae),S=new uy(I),b=new xg(U),dt=new Qx(U,b),k=new fy(U,b,Ae,dt),W=new xy(U,k,b,dt,Ae),Q=new gy(U,ye,Ot),Y=new iy(zt),H=new Pv(I,S,we,ye,dt,Y),it=new jv(I,zt),lt=new kv,K=new Bv(we),z=new jx(I,S,ft,W,g,l),at=new Xv(I,W,ye),Lt=new Qv(U,Ae,ye,ft),J=new ty(U,we,Ae),ct=new py(U,we,Ae),Ae.programs=H.programs,I.capabilities=ye,I.extensions=we,I.properties=zt,I.renderLists=lt,I.shadowMap=at,I.state=ft,I.info=Ae}v!==di&&(L=new vy(v,e.width,e.height,o,n,r));let ht=new Lu(I,U);this.xr=ht,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=we.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=we.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(A){A!==void 0&&(yt=A,this.setSize(bt,Nt,!1))},this.getSize=function(A){return A.set(bt,Nt)},this.setSize=function(A,F,q=!0){if(ht.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=A,Nt=F,e.width=Math.floor(A*yt),e.height=Math.floor(F*yt),q===!0&&(e.style.width=A+"px",e.style.height=F+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(bt*yt,Nt*yt).floor()},this.setDrawingBufferSize=function(A,F,q){bt=A,Nt=F,yt=q,e.width=Math.floor(A*q),e.height=Math.floor(F*q),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(v===di){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(nt)},this.getViewport=function(A){return A.copy(Pt)},this.setViewport=function(A,F,q,B){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,F,q,B),ft.viewport(nt.copy(Pt).multiplyScalar(si()).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,F,q,B){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,F,q,B),ft.scissor(Et.copy(he).multiplyScalar(si()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(A){ft.setScissorTest(se=A)},this.setOpaqueSort=function(A){Wt=A},this.setTransparentSort=function(A){_e=A},this.getClearColor=function(A){return A.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,q=!0){let B=0;if(A){let G=!1;if(ot!==null){let mt=ot.texture.format;G=p.has(mt)}if(G){let mt=ot.texture.type,St=m.has(mt),pt=z.getClearColor(),Mt=z.getClearAlpha(),Rt=pt.r,Xt=pt.g,ee=pt.b;St?(_[0]=Rt,_[1]=Xt,_[2]=ee,_[3]=Mt,U.clearBufferuiv(U.COLOR,0,_)):(w[0]=Rt,w[1]=Xt,w[2]=ee,w[3]=Mt,U.clearBufferiv(U.COLOR,0,w))}else B|=U.COLOR_BUFFER_BIT}F&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),z.dispose(),lt.dispose(),K.dispose(),Ot.dispose(),zt.dispose(),S.dispose(),W.dispose(),k.dispose(),dt.dispose(),Lt.dispose(),H.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",cd),ht.removeEventListener("sessionend",ud),_s.stop()};function Dt(A){A.preventDefault(),pa("WebGLRenderer: Context Lost."),D=!0}function Yt(){pa("WebGLRenderer: Context Restored."),D=!1;let A=Ae.autoReset,F=at.enabled,q=at.autoUpdate,B=at.needsUpdate,G=at.type;Jt(),Ae.autoReset=A,at.enabled=F,at.autoUpdate=q,at.needsUpdate=B,at.type=G}function vt(A){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){let F=A.target;F.removeEventListener("dispose",ge),Ye(F)}function Ye(A){ns(A),zt.remove(A)}function ns(A){let F=zt.get(A).programs;F!==void 0&&(F.forEach(function(q){H.releaseProgram(q)}),A.isShaderMaterial&&H.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,q,B,G,mt){F===null&&(F=Ci);let St=G.isMesh&&G.matrixWorld.determinantAffine()<0,pt=gm(A,F,q,B,G);ft.setMaterial(B,St);let Mt=q.index,Rt=1;if(B.wireframe===!0){if(Mt=k.getWireframeAttribute(q),Mt===void 0)return;Rt=2}let Xt=q.drawRange,ee=q.attributes.position,Tt=Xt.start*Rt,ie=(Xt.start+Xt.count)*Rt;mt!==null&&(Tt=Math.max(Tt,mt.start*Rt),ie=Math.min(ie,(mt.start+mt.count)*Rt)),Mt!==null?(Tt=Math.max(Tt,0),ie=Math.min(ie,Mt.count)):ee!=null&&(Tt=Math.max(Tt,0),ie=Math.min(ie,ee.count));let Oe=ie-Tt;if(Oe<0||Oe===1/0)return;dt.setup(G,B,pt,q,Mt);let Se,Me=J;if(Mt!==null&&(Se=b.get(Mt),Me=ct,Me.setIndex(Se)),G.isMesh)B.wireframe===!0?(ft.setLineWidth(B.wireframeLinewidth*si()),Me.setMode(U.LINES)):Me.setMode(U.TRIANGLES);else if(G.isLine){let ai=B.linewidth;ai===void 0&&(ai=1),ft.setLineWidth(ai*si()),G.isLineSegments?Me.setMode(U.LINES):G.isLineLoop?Me.setMode(U.LINE_LOOP):Me.setMode(U.LINE_STRIP)}else G.isPoints?Me.setMode(U.POINTS):G.isSprite&&Me.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Me.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ai=G._multiDrawStarts,At=G._multiDrawCounts,gi=G._multiDrawCount,ce=Mt?b.get(Mt).bytesPerElement:1,Ms=zt.get(B).currentProgram.getUniforms();for(let oi=0;oi<gi;oi++)Ms.setValue(U,"_gl_DrawID",oi),Me.render(ai[oi]/ce,At[oi])}else if(G.isInstancedMesh)Me.renderInstances(Tt,Oe,G.count);else if(q.isInstancedBufferGeometry){let ai=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,At=Math.min(q.instanceCount,ai);Me.renderInstances(Tt,Oe,At)}else Me.render(Tt,Oe)};function hd(A,F,q,B){O!==null&&A.isNodeMaterial&&O.setObject(B,A),ke===!0&&Y.setState(A,q,!1),A.transparent===!0&&A.side===zi&&A.forceSinglePass===!1?(A.side=ei,A.needsUpdate=!0,Qr(A,F,B),A.side=ps,A.needsUpdate=!0,Qr(A,F,B),A.side=zi):Qr(A,F,B)}this.compile=function(A,F,q=null){q===null&&(q=A),O!==null&&O.renderStart(A,F,q),C=K.get(q),C.init(F),E.push(C),q.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(C.pushLight(G),G.castShadow&&C.pushShadow(G))}),A!==q&&A.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(C.pushLight(G),G.castShadow&&C.pushShadow(G))}),C.setupLights(),O!==null&&O.updateLights(C.state.lightsArray),ni=this.localClippingEnabled,ke=Y.init(this.clippingPlanes,ni),ke===!0&&Y.setGlobalState(this.clippingPlanes,F),O!==null&&at.render(C.state.shadowsArray,q,F);let B=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let St=0;St<mt.length;St++){let pt=mt[St];hd(pt,q,F,G),B.add(pt)}else hd(mt,q,F,G),B.add(mt)}),C=E.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(A,F,q=null){let B=this.compile(A,F,q);return new Promise(G=>{function mt(){if(B.forEach(function(St){let Mt=zt.get(St).currentProgram;(Mt===void 0||Mt.isReady())&&B.delete(St)}),B.size===0){G(A);return}setTimeout(mt,10)}we.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let dc=null;function pm(A){dc&&dc(A)}function cd(){_s.stop()}function ud(){_s.start()}let _s=new op;_s.setAnimationLoop(pm),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(A){dc=A,ht.setAnimationLoop(A),A===null?_s.stop():_s.start()},ht.addEventListener("sessionstart",cd),ht.addEventListener("sessionend",ud),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,F);let q=ht.enabled===!0&&ht.isPresenting===!0,B=L!==null&&(ot===null||q)&&L.begin(I,ot);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,F,ot),C=K.get(A,E.length),C.init(F),C.state.textureUnits=Ot.getTextureUnits(),E.push(C),xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ve.setFromArrayCamera(F):qt.setFromProjectionMatrix(xe,Gi,F.reversedDepth),ni=this.localClippingEnabled,ke=Y.init(this.clippingPlanes,ni),R=lt.get(A,y.length),R.init(),y.push(R),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let St=I.xr.getDepthSensingMesh();St!==null&&fc(St,F,-1/0,I.sortObjects)}fc(A,F,0,I.sortObjects),R.finish(),O!==null&&O.updateLights(C.state.lightsArray),I.sortObjects===!0&&R.sort(Wt,_e),mi=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,mi&&z.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Y.beginShadows();let G=C.state.shadowsArray;if(at.render(G,A,F),ke===!0&&Y.endShadows(),(B&&L.hasRenderPass())===!1){let St=R.opaque,pt=R.transmissive;if(C.setupLights(),F.isArrayCamera){let Mt=F.cameras;if(pt.length>0)for(let Rt=0,Xt=Mt.length;Rt<Xt;Rt++){let ee=Mt[Rt];fd(St,pt,A,ee)}mi&&z.render(A);for(let Rt=0,Xt=Mt.length;Rt<Xt;Rt++){let ee=Mt[Rt];dd(R,A,ee,ee.viewport)}}else pt.length>0&&fd(St,pt,A,F),mi&&z.render(A),dd(R,A,F)}ot!==null&&Z===0&&(Ot.updateMultisampleRenderTarget(ot),Ot.updateRenderTargetMipmap(ot)),B&&L.end(I),A.isScene===!0&&A.onAfterRender(I,A,F),dt.resetDefaultState(),j=-1,et=null,E.pop(),E.length>0?(C=E[E.length-1],Ot.setTextureUnits(C.state.textureUnits),ke===!0&&Y.setGlobalState(I.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,O!==null&&O.renderEnd()};function fc(A,F,q,B){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)C.pushLight(A),A.castShadow&&C.pushShadow(A);else if(A.isSprite){let St=F.isArrayCamera?Ve:qt;if(!A.frustumCulled||A.intersectsFrustum(St)){B&&Ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xe);let pt=W.update(A),Mt=A.material;Mt.visible&&R.push(A,pt,Mt,q,Ne.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let St=F.isArrayCamera?Ve:qt;if(!A.frustumCulled||A.intersectsFrustum(St)){let pt=W.update(A),Mt=A.material;if(B&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ne.copy(A.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ne.copy(pt.boundingSphere.center)),Ne.applyMatrix4(A.matrixWorld).applyMatrix4(xe)),Array.isArray(Mt)){let Rt=pt.groups;for(let Xt=0,ee=Rt.length;Xt<ee;Xt++){let Tt=Rt[Xt],ie=Mt[Tt.materialIndex];ie&&ie.visible&&R.push(A,pt,ie,q,Ne.z,Tt,F)}}else Mt.visible&&R.push(A,pt,Mt,q,Ne.z,null,F)}}}let mt=A.children;for(let St=0,pt=mt.length;St<pt;St++)fc(mt[St],F,q,B)}function dd(A,F,q,B){let{opaque:G,transmissive:mt,transparent:St}=A;C.setupLightsView(q),ke===!0&&Y.setGlobalState(I.clippingPlanes,q),B&&ft.viewport(nt.copy(B)),G.length>0&&bo(G,F,q),mt.length>0&&bo(mt,F,q),St.length>0&&bo(St,F,q),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function fd(A,F,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[B.id]===void 0){let Tt=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[B.id]=new De(1,1,{generateMipmaps:!0,type:Tt?rn:di,minFilter:sn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let mt=C.state.transmissionRenderTarget[B.id],St=B.viewport||nt;mt.setSize(St.z*I.transmissionResolutionScale,St.w*I.transmissionResolutionScale);let pt=I.getRenderTarget(),Mt=I.getActiveCubeFace(),Rt=I.getActiveMipmapLevel();I.setRenderTarget(mt),I.getClearColor(tt),xt=I.getClearAlpha(),xt<1&&I.setClearColor(16777215,.5),I.clear(),mi&&z.render(q);let Xt=I.toneMapping;I.toneMapping=yn;let ee=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),C.setupLightsView(B),ke===!0&&Y.setGlobalState(I.clippingPlanes,B),bo(A,q,B),Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt),we.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ie=0,Oe=F.length;ie<Oe;ie++){let Se=F[ie],{object:Me,geometry:ai,material:At,group:gi}=Se;if(At.side===zi&&Me.layers.test(B.layers)){let ce=At.side;At.side=ei,At.needsUpdate=!0,pd(Me,q,B,ai,At,gi),At.side=ce,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt))}I.setRenderTarget(pt,Mt,Rt),I.setClearColor(tt,xt),ee!==void 0&&(B.viewport=ee),I.toneMapping=Xt}function bo(A,F,q){let B=F.isScene===!0?F.overrideMaterial:null;for(let G=0,mt=A.length;G<mt;G++){let St=A[G],{object:pt,geometry:Mt,group:Rt}=St,Xt=St.material;Xt.allowOverride===!0&&B!==null&&(Xt=B),pt.layers.test(q.layers)&&pd(pt,F,q,Mt,Xt,Rt)}}function pd(A,F,q,B,G,mt){O!==null&&G.isNodeMaterial&&O.setObject(A,G),A.onBeforeRender(I,F,q,B,G,mt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(I,F,q,B,A,mt),G.transparent===!0&&G.side===zi&&G.forceSinglePass===!1?(G.side=ei,G.needsUpdate=!0,I.renderBufferDirect(q,F,B,G,A,mt),G.side=ps,G.needsUpdate=!0,I.renderBufferDirect(q,F,B,G,A,mt),G.side=zi):I.renderBufferDirect(q,F,B,G,A,mt),A.onAfterRender(I,F,q,B,G,mt)}function md(A){let F=0;for(let q of A)q.texture!==null&&F++;return F}function Qr(A,F,q){F.isScene!==!0&&(F=Ci);let B=zt.get(A),G=C.state.lights,mt=C.state.shadowsArray,St=G.state.version,pt=H.getParameters(A,G.state,mt,F,q,C.state.lightProbeGridArray),Mt=H.getProgramCacheKey(pt),Rt=B.programs;B.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,B.fog=F.fog;let Xt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;B.envMap=S.get(A.envMap||B.environment,Xt),B.envMapRotation=B.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Rt===void 0&&(A.addEventListener("dispose",ge),Rt=new Map,B.programs=Rt,B.programVariants=new Map);let ee=Rt.get(Mt);if(ee!==void 0){if(B.currentProgram===ee&&B.lightsStateVersion===St)return xd(A,pt),ee}else pt.uniforms=H.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,q,pt),A.onBeforeCompile(pt,I),ee=H.acquireProgram(pt,Mt),Rt.set(Mt,ee),B.uniforms=pt.uniforms;let Tt=B.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Tt.clippingPlanes=Y.uniform),xd(A,pt),B.needsLights=ym(A),B.lightsStateVersion=St,B.needsLights&&(Tt.ambientLightColor.value=G.state.ambient,Tt.lightProbe.value=G.state.probe,Tt.sunLights.value=G.state.sun,Tt.sunLightShadows.value=G.state.sunShadow,Tt.directionalLights.value=G.state.directional,Tt.directionalLightShadows.value=G.state.directionalShadow,Tt.spotLights.value=G.state.spot,Tt.spotLightShadows.value=G.state.spotShadow,Tt.rectAreaLights.value=G.state.rectArea,Tt.ltc_1.value=G.state.rectAreaLTC1,Tt.ltc_2.value=G.state.rectAreaLTC2,Tt.pointLights.value=G.state.point,Tt.pointLightShadows.value=G.state.pointShadow,Tt.hemisphereLights.value=G.state.hemi,Tt.sunShadowMatrix.value=G.state.sunShadowMatrix,Tt.sunShadowCascade.value=G.state.sunShadowCascade,Tt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Tt.spotLightMatrix.value=G.state.spotLightMatrix,Tt.spotLightMap.value=G.state.spotLightMap,Tt.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=md(C.state.lightProbeGridArray),B.currentProgram=ee,B.uniformsList=null,ee}function mm(A,F,q,B,G){let mt=zt.get(A),St=mt.currentProgram.id+","+B+","+G,pt=mt.programVariants.get(St);return pt===void 0?(pt=Qr(A,F,q),mt.programVariants.set(St,pt)):(mt.currentProgram=pt,mt.uniformsList=null,mt.outputColorSpace=B,mt.toneMapping=G),pt}function gd(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Fr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function xd(A,F){let q=zt.get(A);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function gm(A,F,q,B,G){F.isScene!==!0&&(F=Ci),Ot.resetTextureUnits();let mt=F.fog,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?F.environment:null,pt=ot===null?I.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Qt.workingColorSpace,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Rt=S.get(B.envMap||St,Mt),Xt=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ee=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Tt=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,Oe=!!q.morphAttributes.color,Se=yn;B.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Se=I.toneMapping);let Me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ai=Me!==void 0?Me.length:0,At=zt.get(B),gi=C.state.lights;if(ke===!0&&(ni===!0||A!==et)){let Pe=A===et&&B.id===j;Y.setState(B,A,Pe)}let ce=!1,Ms=!1;B.version===At.__version?At.needsLights&&At.lightsStateVersion!==gi.state.version||G.isBatchedMesh&&At.batching===!1||!G.isBatchedMesh&&At.batching===!0||G.isBatchedMesh&&At.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&At.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&At.instancing===!1||!G.isInstancedMesh&&At.instancing===!0||G.isSkinnedMesh&&At.skinning===!1||!G.isSkinnedMesh&&At.skinning===!0||G.isInstancedMesh&&At.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&At.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&At.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&At.instancingMorph===!1&&G.morphTexture!==null||At.envMap!==Rt||B.fog===!0&&At.fog!==mt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Y.numPlanes||At.numIntersection!==Y.numIntersection)||At.vertexAlphas!==Xt||At.vertexTangents!==ee||At.morphTargets!==Tt||At.morphNormals!==ie||At.morphColors!==Oe||At.morphTargetsCount!==ai||At.numLightProbeGrids!==md(C.state.lightProbeGridArray)?ce=!0:(At.outputColorSpace!==pt||At.toneMapping!==Se)&&(Ms=!0):(ce=!0,At.__version=B.version);let oi=At.currentProgram;(ce===!0||Ms===!0)&&(oi=Ms===!0?mm(B,F,G,pt,Se):Qr(B,F,G),O&&B.isNodeMaterial&&O.onUpdateProgram(B,oi,At));let wo=!1,ss=!1,bs=!1,oe=oi.getUniforms(),Qe=At.uniforms;if(ft.useProgram(oi.program)&&(wo=!0,ss=!0,bs=!0),B.id!==j&&(j=B.id,ss=!0),wo||et!==A){ft.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),oe.setValue(U,"projectionMatrix",A.projectionMatrix),oe.setValue(U,"viewMatrix",A.matrixWorldInverse);let Ze=oe.map.cameraPosition;Ze!==void 0&&Ze.setValue(U,Ri.setFromMatrixPosition(A.matrixWorld)),ye.logarithmicDepthBuffer&&oe.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&oe.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,ss=!0,bs=!0)}if(At.needsLights&&(gi.state.sunShadowMap.length>0&&oe.setValue(U,"sunShadowMap",gi.state.sunShadowMap,Ot),gi.state.directionalShadowMap.length>0&&oe.setValue(U,"directionalShadowMap",gi.state.directionalShadowMap,Ot),gi.state.spotShadowMap.length>0&&oe.setValue(U,"spotShadowMap",gi.state.spotShadowMap,Ot),gi.state.pointShadowMap.length>0&&oe.setValue(U,"pointShadowMap",gi.state.pointShadowMap,Ot)),G.isSkinnedMesh){oe.setOptional(U,G,"bindMatrix"),oe.setOptional(U,G,"bindMatrixInverse");let Pe=G.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),oe.setValue(U,"boneTexture",Pe.boneTexture,Ot))}G.isBatchedMesh&&(oe.setOptional(U,G,"batchingTexture"),oe.setValue(U,"batchingTexture",G._matricesTexture,Ot),oe.setOptional(U,G,"batchingIdTexture"),oe.setValue(U,"batchingIdTexture",G._indirectTexture,Ot),oe.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&oe.setValue(U,"batchingColorTexture",G._colorsTexture,Ot));let Zi=q.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&Q.update(G,q,oi),(ss||At.receiveShadow!==G.receiveShadow)&&(At.receiveShadow=G.receiveShadow,oe.setValue(U,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&F.environment!==null&&(Qe.envMapIntensity.value=F.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=e_()),ss){if(oe.setValue(U,"toneMappingExposure",I.toneMappingExposure),At.needsLights&&xm(Qe,bs),mt&&B.fog===!0&&it.refreshFogUniforms(Qe,mt),it.refreshMaterialUniforms(Qe,B,yt,Nt,C.state.transmissionRenderTarget[A.id]),At.needsLights&&At.numLightProbeGrids>0){let Pe=M,Ze=0;for(let Pn of C.state.lightProbeGridArray)Pn.texture!==null&&(Pe.textures[Ze]=Pn.texture,Pe.min[Ze]=Pn.boundingBox.min,Pe.max[Ze]=Pn.boundingBox.max,Pe.resolution[Ze]=Pn.resolution,Ze++);for(let Pn in Pe)Pe[Pn].length=Ze;Qe.probesSH.value=Pe.textures,Qe.probesMin.value=Pe.min,Qe.probesMax.value=Pe.max,Qe.probesResolution.value=Pe.resolution}Fr.upload(U,gd(At),Qe,Ot)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Fr.upload(U,gd(At),Qe,Ot),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&oe.setValue(U,"center",G.center),oe.setValue(U,"modelViewMatrix",G.modelViewMatrix),oe.setValue(U,"normalMatrix",G.normalMatrix),oe.setValue(U,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let Pe=B.uniformsGroups;for(let Ze=0,Pn=Pe.length;Ze<Pn;Ze++){let vd=Pe[Ze];Lt.update(vd,oi),Lt.bind(vd,oi)}}return oi}function xm(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function ym(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(A,F,q){let B=zt.get(A);B.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=F,zt.get(A.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let q=zt.get(A);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,q=0){ot=A,$=F,Z=q;let B=null,G=!1,mt=!1;if(A){let pt=zt.get(A);if(pt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(U.FRAMEBUFFER,pt.__webglFramebuffer),nt.copy(A.viewport),Et.copy(A.scissor),Gt=A.scissorTest,ft.viewport(nt),ft.scissor(Et),ft.setScissorTest(Gt),j=-1;return}else if(pt.__webglFramebuffer===void 0)Ot.setupRenderTarget(A);else if(pt.__hasExternalTextures)Ot.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xt=A.depthTexture;if(pt.__boundDepthTexture!==Xt){if(Xt!==null&&zt.has(Xt)&&(A.width!==Xt.image.width||A.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(A)}}let Mt=A.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);let Rt=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Rt[F])?B=Rt[F][q]:B=Rt[F],G=!0):A.samples>0&&Ot.useMultisampledRTT(A)===!1?B=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(Rt)?B=Rt[q]:B=Rt,nt.copy(A.viewport),Et.copy(A.scissor),Gt=A.scissorTest}else nt.copy(Pt).multiplyScalar(yt).floor(),Et.copy(he).multiplyScalar(yt).floor(),Gt=se;if(q!==0&&(B=X),ft.bindFramebuffer(U.FRAMEBUFFER,B)&&ft.drawBuffers(A,B),ft.viewport(nt),ft.scissor(Et),ft.setScissorTest(Gt),G){let pt=zt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,q)}else if(mt){let pt=F;for(let Mt=0;Mt<A.textures.length;Mt++){let Rt=zt.get(A.textures[Mt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Mt,Rt.__webglTexture,q,pt)}}else if(A!==null&&q!==0){let pt=zt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,q)}j=-1};function yd(A){let F=zt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=ye.textureFormatReadable(A.format),F.__typeReadable=ye.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,q,B,G,mt,St,pt=0){if(!(A&&A.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){ft.bindFramebuffer(U.FRAMEBUFFER,Mt);try{let Rt=A.textures[pt],Xt=Rt.format,ee=Rt.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let Tt=yd(Rt);if(Tt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-B&&q>=0&&q<=A.height-G&&U.readPixels(F,q,B,G,ut.convert(Xt),ut.convert(ee),mt)}finally{let Rt=ot!==null?zt.get(ot).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(A,F,q,B,G,mt,St,pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(F>=0&&F<=A.width-B&&q>=0&&q<=A.height-G){ft.bindFramebuffer(U.FRAMEBUFFER,Mt);let Rt=A.textures[pt],Xt=Rt.format,ee=Rt.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let Tt=yd(Rt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(F,q,B,G,ut.convert(Xt),ut.convert(ee),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Oe=ot!==null?zt.get(ot).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,Oe);let Se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await If(U,Se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ie),U.deleteSync(Se),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,q=0){let B=Math.pow(2,-q),G=Math.floor(A.image.width*B),mt=Math.floor(A.image.height*B),St=F!==null?F.x:0,pt=F!==null?F.y:0;Ot.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,St,pt,G,mt),ft.unbindTexture()},this.copyTextureToTexture=function(A,F,q=null,B=null,G=0,mt=0){let St,pt,Mt,Rt,Xt,ee,Tt,ie,Oe,Se=A.isCompressedTexture?A.mipmaps[mt]:A.image;if(q!==null)St=q.max.x-q.min.x,pt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,Rt=q.min.x,Xt=q.min.y,ee=q.isBox3?q.min.z:0;else{let oe=Math.pow(2,-G);St=Math.floor(Se.width*oe),pt=Math.floor(Se.height*oe),A.isDataArrayTexture?Mt=Se.depth:A.isData3DTexture?Mt=Math.floor(Se.depth*oe):Mt=1,Rt=0,Xt=0,ee=0}B!==null?(Tt=B.x,ie=B.y,Oe=B.z):(Tt=0,ie=0,Oe=0);let Me=ut.convert(F.format),ai=ut.convert(F.type),At;F.isData3DTexture?(Ot.setTexture3D(F,0),At=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ot.setTexture2DArray(F,0),At=U.TEXTURE_2D_ARRAY):(Ot.setTexture2D(F,0),At=U.TEXTURE_2D),ft.activeTexture(U.TEXTURE0),ft.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),ft.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ft.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let gi=ft.getParameter(U.UNPACK_ROW_LENGTH),ce=ft.getParameter(U.UNPACK_IMAGE_HEIGHT),Ms=ft.getParameter(U.UNPACK_SKIP_PIXELS),oi=ft.getParameter(U.UNPACK_SKIP_ROWS),wo=ft.getParameter(U.UNPACK_SKIP_IMAGES);ft.pixelStorei(U.UNPACK_ROW_LENGTH,Se.width),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se.height),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),ft.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,ee);let ss=A.isDataArrayTexture||A.isData3DTexture,bs=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let oe=zt.get(A),Qe=zt.get(F),Zi=zt.get(oe.__renderTarget),Pe=zt.get(Qe.__renderTarget);ft.bindFramebuffer(U.READ_FRAMEBUFFER,Zi.__webglFramebuffer),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ze=0;Ze<Mt;Ze++)ss&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,G,ee+Ze),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(F).__webglTexture,mt,Oe+Ze)),U.blitFramebuffer(Rt,Xt,Rt+St,Xt+pt,Tt,ie,Tt+St,ie+pt,U.DEPTH_BUFFER_BIT,U.NEAREST);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||zt.has(A)){let oe=zt.get(A),Qe=zt.get(F);ft.bindFramebuffer(U.READ_FRAMEBUFFER,N),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Zi=0;Zi<Mt;Zi++)ss?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oe.__webglTexture,G,ee+Zi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,oe.__webglTexture,G),bs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.__webglTexture,mt,Oe+Zi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qe.__webglTexture,mt),G!==0?U.blitFramebuffer(Rt,Xt,Rt+St,Xt+pt,Tt,ie,Tt+St,ie+pt,U.COLOR_BUFFER_BIT,U.NEAREST):bs?U.copyTexSubImage3D(At,mt,Tt,ie,Oe+Zi,Rt,Xt,St,pt):U.copyTexSubImage2D(At,mt,Tt,ie,Rt,Xt,St,pt);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bs?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(At,mt,Tt,ie,Oe,St,pt,Mt,Me,ai,Se.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(At,mt,Tt,ie,Oe,St,pt,Mt,Me,Se.data):U.texSubImage3D(At,mt,Tt,ie,Oe,St,pt,Mt,Me,ai,Se):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,Tt,ie,St,pt,Me,ai,Se.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,Tt,ie,Se.width,Se.height,Me,Se.data):U.texSubImage2D(U.TEXTURE_2D,mt,Tt,ie,St,pt,Me,ai,Se);ft.pixelStorei(U.UNPACK_ROW_LENGTH,gi),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,Ms),ft.pixelStorei(U.UNPACK_SKIP_ROWS,oi),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,wo),mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(At),ft.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&Ot.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ot.setTextureCube(A,0):A.isData3DTexture?Ot.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ot.setTexture2DArray(A,0):Ot.setTexture2D(A,0),ft.unbindTexture()},this.resetState=function(){$=0,Z=0,ot=null,ft.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var yp="streetlight.v1",Br={look:{jacket:0,hat:0,skin:0,hair:0,cap:0,hd:1},len:30,quality:"auto",vol:{master:.8,music:.6,sfx:.9},sens:1,invert:!1,shake:!0,run:"hold",fov:56,camDist:1,hints:!0,text:1,clock:12,fps:!1,cap:0,res:1,shadows:!0,glow:!0,best:{},days:0,stars:0,ribbons:[]},rt=(()=>{try{let s=JSON.parse(localStorage.getItem(yp)||"{}");return s.len={9:20,14:30,22:45}[s.len]||s.len,[20,30,45].includes(s.len)||delete s.len,{...Br,...s,look:{...Br.look,...s.look},vol:{...Br.vol,...s.vol},best:{...s.best}}}catch{return structuredClone(Br)}})(),vp=()=>{for(let s of["quality","sens","invert","shake","run","fov","camDist","hints","text","clock","fps","cap","res","shadows","glow"])rt[s]=Br[s];rt.vol={...Br.vol}},Ei=()=>{try{localStorage.setItem(yp,JSON.stringify(rt))}catch{}},x={on:!1,paused:!1,min:480,people:[],balls:[],snowmen:[],items:[],ui:null,sfx:null},zu=()=>({bag:{},tops:{marsh:0,cane:0,cinnamon:0},sleds:["tray"],sled:"tray",cups:0,cap:4,warmth:100,ammo:0,refillAt:0,done:{},friend:{},traded:{},stats:{hits:0,taken:0,thrown:0,air:0,topSpeed:0,run:0,gates:0,steps:0,cups:0,found:0,trades:0,roll:0,pets:0,angels:0,snowmen:0,dug:0,flakes:0},photos:[],ribbon:null,match:null,race:null});var Nu,Du,Os,$n;async function _p(s,t){let e=await fetch(s);if(!e.ok)throw new Error("models "+e.status);let i=+e.headers.get("content-length")||32e5,n=e.body.getReader(),r=[],a=0;for(;;){let{done:c,value:u}=await n.read();if(c)break;r.push(u),a+=u.length,t?.(Math.min(1,a/i))}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;Os=o.buffer;let h=new DataView(Os).getUint32(0,!0);({models:Nu,far:Du}=JSON.parse(new TextDecoder().decode(o.subarray(4,4+h)))),$n=4+h}var i_={gloss:[.28,0,0,0],metal:[.34,.55,0,0],ice:[.12,0,0,0],window:[.22,0,.5,0],glow:[.5,0,1,0],glowwhite:[.4,0,1,0],bulb:[.3,0,.25,0],snow:[.9,0,0,1],fur:[1,0,0,0],skin:[.62,0,0,0],cheek:[.62,0,0,0],nose:[.6,0,0,0],hair:[.55,0,0,0]},ku=new Map,bh=new wt;function bn(s,t={},e,i=0){let n=s+JSON.stringify(t)+(e||"")+(i?"~"+i:"");if(ku.has(n))return ku.get(n);let r=Nu[s];if(!r)throw new Error("no model "+s);let a=r.filter(m=>m[0]!==e).map(m=>i?[m[0],m[1],m[6+i*2],m[3],m[4],m[5],m[6],m[7+i*2]]:m),o=0,l=0;for(let m of a)o+=m[1],l+=m[2];let h=new Float32Array(o*3),c=new Int8Array(o*4),u=new Uint8Array(o*4),d=new Uint8Array(o*4),f=o>65535?new Uint32Array(l):new Uint16Array(l),g=0,v=0;for(let[m,_,w,M,R,C,y,E]of a){let L=new Int16Array(Os.slice($n+R,$n+R+_*6)),I=new Int8Array(Os,$n+C,_*3),D=new Uint8Array(Os,$n+y,_*3),O=_>65535?new Uint32Array(Os.slice($n+E,$n+E+w*4)):new Uint16Array(Os.slice($n+E,$n+E+w*2));bh.set(t[m]||"#ffffff");let X=[Math.sqrt(bh.r),Math.sqrt(bh.g),Math.sqrt(bh.b)],N=i_[m]||[.82,0,0,0];for(let V=0;V<_;V++){for(let $=0;$<3;$++)h[(g+V)*3+$]=L[V*3+$]/32767*M,c[(g+V)*4+$]=I[V*3+$],u[(g+V)*4+$]=D[V*3+$]*X[$];u[(g+V)*4+3]=255;for(let $=0;$<4;$++)d[(g+V)*4+$]=N[$]*255}for(let V=0;V<w;V++)f[v+V]=O[V]+g;g+=_,v+=w}let p=i?n_(h,c,u,d,f):Sh(h,c,u,d,f);return ku.set(n,p),p}var Mp=s=>Nu[s]?.[0]?.length>8,bp=s=>Du[s]&&Du[s].map((t,e)=>Math.max([20,60,130][e],t*720));function n_(s,t,e,i,n){let r=new Int32Array(s.length/3).fill(-1),a=0;for(let h of n)r[h]<0&&(r[h]=a++);let o=new Float32Array(a*3),l=[t,e,i].map(h=>new h.constructor(a*4));return r.forEach((h,c)=>{if(!(h<0)){for(let u=0;u<3;u++)o[h*3+u]=s[c*3+u];[t,e,i].forEach((u,d)=>{for(let f=0;f<4;f++)l[d][h*4+f]=u[c*4+f]})}}),Sh(o,...l,n.map(h=>r[h]))}var wh={value:(()=>{let t=new Uint8Array(65536),e=1234567;for(let n=0;n<t.length;n++)e=Math.imul(e^e>>>15,1|e)+1831565813|0,t[n]=(e^e>>>13)>>>8;let i=new Vi(t,256,256,Nr);return i.wrapS=i.wrapT=br,i.minFilter=i.magFilter=He,i.needsUpdate=!0,i})()};function Sh(s,t,e,i,n){let r=new ue;return r.setAttribute("position",new fe(s,3)),r.setAttribute("normal",new fe(t,4,!0)),r.setAttribute("color",new fe(e,4,!0)),r.setAttribute("aM",new fe(i,4,!0)),r.setIndex(new fe(n,1)),r.computeBoundingSphere(),r}function Fu(s){let t=0,e=0;for(let[d]of s)t+=d.attributes.position.count,e+=d.index.count;let i=new Float32Array(t*3),n=new Int8Array(t*4),r=new Uint8Array(t*4),a=new Uint8Array(t*4),o=t>65535?new Uint32Array(e):new Uint16Array(e),l=new P,h=new Ht,c=0,u=0;for(let[d,f]of s){let g=d.attributes,v=g.position.count;r.set(g.color.array,c*4),a.set(g.aM.array,c*4),f&&h.getNormalMatrix(f);for(let m=0;m<v;m++)l.fromArray(g.position.array,m*3),f&&l.applyMatrix4(f),l.toArray(i,(c+m)*3),l.set(g.normal.array[m*4],g.normal.array[m*4+1],g.normal.array[m*4+2]),f&&l.applyMatrix3(h),l.normalize(),n[(c+m)*4]=l.x*127,n[(c+m)*4+1]=l.y*127,n[(c+m)*4+2]=l.z*127;let p=d.index.array;for(let m=0;m<p.length;m++)o[u+m]=p[m]+c;c+=v,u+=p.length}return Sh(i,n,r,a,o)}var qn={uWin:{value:0},uFresh:{value:0},uSunV:{value:new P(0,1,0)},uSpark:{value:1}};function s_(s={}){let t=new wi({vertexColors:!0,roughness:1,metalness:1,...s});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,qn),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aM; varying vec4 vM; varying vec3 vWp;`).replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb *= vColor.rgb; vM = aM;
#ifdef USE_INSTANCING_COLOR
vColor.rgb = color.rgb*color.rgb*instanceColor.rgb;
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
 vec4 wpp = vec4(transformed,1.);
#ifdef USE_BATCHING
wpp = batchingMatrix*wpp;
#endif
#ifdef USE_INSTANCING
wpp = instanceMatrix*wpp;
#endif
vWp = (modelMatrix*wpp).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vM; varying vec3 vWp; uniform float uWin,uSpark; float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float isWin = step(.4,vM.z)*step(vM.z,.6);
diffuseColor.rgb *= 1.-.1*step(.5,vM.w);
diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.05,.085,.13), diffuseColor.rgb*.5, uWin), isWin);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(vM.x,.1,isWin);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vM.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += vColor.rgb*(isWin*uWin*1.7 + step(.8,vM.z)*.9);
        float sd = length(vViewPosition); if(vM.w>.5 && sd<22.){ float s = h13(floor(vWp*70.)+floor(cameraPosition*3.)*.0); vec3 vd=normalize(cameraPosition-vWp); float tw=fract(s*57.+dot(vd,vec3(9.1,7.3,8.7))); totalEmissiveRadiance += uSpark*step(.993,s)*smoothstep(.9,1.,tw)*(1.-sd/22.)*1.5; }`)},t.customProgramCacheKey=()=>"shared"+(s.flatShading?"f":""),t}var Yn=s_(),ve=(s,t,e={})=>{let i=new re(typeof s=="string"?bn(s,t,e.skip):s,Yn);return i.castShadow=e.cast!==!1,i.receiveShadow=!0,i};function ms(s=1,t=4){let e=new Ca(1,t),i=e.attributes.position,n=i.count,r=new Map,a=[],o=[],l=new P,h=(v,p,m)=>Math.sin(v*3.1+s)*Math.sin(p*2.7+s*2)*Math.sin(m*3.4+s*3)*.05+Math.sin(v*8+s*5)*Math.sin(p*9)*Math.sin(m*8.5+s)*.018;for(let v=0;v<n;v++){l.fromBufferAttribute(i,v);let p=l.toArray().map(m=>Math.round(m*1e4)).join();r.has(p)||(r.set(p,a.length/3),l.multiplyScalar(1+h(l.x,l.y,l.z)),a.push(l.x,l.y,l.z)),o.push(r.get(p))}let c=new ue;c.setAttribute("position",new ne(a,3)),c.setIndex(o),c.computeVertexNormals();let u=a.length/3,d=new Int8Array(u*4),f=new Uint8Array(u*4),g=new Uint8Array(u*4);for(let v=0;v<u;v++){for(let p=0;p<3;p++)d[v*4+p]=c.attributes.normal.array[v*3+p]*127;f.set([247,250,255,255],v*4),g.set([230,0,0,255],v*4)}return Sh(new Float32Array(a),d,f,g,new Uint16Array(o))}function wp(s,t){let i=new De(112,112,{samples:4,colorSpace:yi}),n=new Wi,r=new We(24,1,.01,50),a={},o=new Uint8Array(12544*4),l=document.createElement("canvas");l.width=l.height=112;let h=l.getContext("2d");n.add(new Is("#ffffff","#b9a7c9",2.1));let c=new Ps("#fff3df",2.6);c.position.set(-2,3,3),n.add(c);let u={c:s.getClearColor(new wt),a:s.getClearAlpha()};s.setClearColor(0,0);for(let[d,f,g=-.5,v=.35,p]of t){let m=ve(f,p),_=m.geometry;_.computeBoundingBox();let w=_.boundingBox.getCenter(new P),M=_.boundingBox.getSize(new P).length()/2;m.position.copy(w).negate();let R=new le;R.add(m),R.rotation.set(v,g,0),n.add(R),r.position.set(0,0,M/Math.sin(.2)*.92),r.lookAt(0,0,0),s.setRenderTarget(i),s.clear(),s.render(n,r),s.readRenderTargetPixels(i,0,0,112,112,o),n.remove(R);let C=h.createImageData(112,112);for(let y=0;y<112;y++)for(let E=0;E<112;E++){let L=((111-y)*112+E)*4,I=(y*112+E)*4,D=o[L+3]||1;for(let O=0;O<3;O++)C.data[I+O]=Math.min(255,255*Math.pow(o[L+O]/D,1/2.2));C.data[I+3]=o[L+3]}h.putImageData(C,0,0),a[d]=l.toDataURL()}return s.setRenderTarget(null),s.setClearColor(u.c,u.a),i.dispose(),a}var Qa=Math.PI*2,st=(s,t=0,e=1)=>s<t?t:s>e?e:s,gt=(s,t,e)=>s+(t-s)*e,ae=(s,t,e)=>{let i=st((e-s)/(t-s));return i*i*(3-2*i)},jt=(s,t,e,i)=>gt(s,t,1-Math.exp(-e*i)),Gr=s=>Math.atan2(Math.sin(s),Math.cos(s)),Ge=(s,t,e,i)=>s+Gr(t-s)*(1-Math.exp(-e*i)),Vt=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z);function wn(s){let t=s>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+(n-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)],e.shuffle=i=>{i=[...i];for(let n=i.length-1;n>0;n--){let r=Math.floor(e()*(n+1));[i[n],i[r]]=[i[r],i[n]]}return i},e}var Eh=(s,t)=>{let e=Math.imul(s,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Hr(s,t){let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,a=n*n*(3-2*n),o=r*r*(3-2*r);return gt(gt(Eh(e,i),Eh(e+1,i),a),gt(Eh(e,i+1),Eh(e+1,i+1),a),o)*2-1}var Sp=(s,t)=>Hr(s,t)*.6+Hr(s*2.1+9,t*2.1)*.28+Hr(s*4.3,t*4.3+5)*.12;var pi={x0:-130,z0:-225,nx:261,nz:331},Ai={x0:-112,z0:-208,w:224,l:296},Oi={x0:-103,x1:103,z0:-199,z1:76},pe={z:30,half:3.5,x0:-100,cx:56,cz:30,r:13},Ct={x:62,z:-28,r:17},Th={top:-186,foot:-58,h:34},It={x:32,z0:-62,z1:-184},ki={x:12,z:-25,half:12};var Sn=(s,t,e,i,n=9)=>({x0:Math.min(s,e),z0:Math.min(t,i),x1:Math.max(s,e),z1:Math.max(t,i),h:n}),r_={house_a:{solid:[[-3.8,-4.2,3.8,4.2]],porch:[-3.65,4.2,3.65,6.5],step:[0,6.5,7.25]},house_b:{solid:[[-4.6,-3.7,4.6,3.7],[4.6,-3.5,9.4,2.5]],porch:[-1.6,3.7,.9,5.3],step:[-.35,5.3,6.05],garage:[7,2.5]},house_c:{solid:[[-3.2,-4.1,3.2,4.1],[3.2,-3.8,8,1.8]],porch:[3.2,1.8,7.8,3.5],step:[5.5,3.5,4.25]}},Fe=[{id:"home",who:"You, Mom and Waffles",m:"house_a",x:0,z:47,rot:Math.PI,wall:"#e2b65c",accent:"#2f6f73"},{id:"theo",who:"Theo",m:"house_c",x:24,z:47,rot:Math.PI,wall:"#a9c3a0",accent:"#7c3f3a"},{id:"priya",who:"Priya",m:"house_b",x:-24,z:47,rot:Math.PI,wall:"#8fb0cc",accent:"#c65b3c"},{id:"june",who:"June",m:"house_a",x:-50,z:47,rot:Math.PI,wall:"#d98f7a",accent:"#f3ead6"},{id:"lind",who:"Ms. Lindqvist",m:"house_c",x:-76,z:47,rot:Math.PI,wall:"#cfc4dd",accent:"#54497a"},{id:"bea",who:"Bea",m:"house_b",x:21,z:13,rot:0,wall:"#efe2cc",accent:"#8a4a7c"},{id:"oskar",who:"Oskar",m:"house_a",x:-24,z:13,rot:0,wall:"#7fa3a0",accent:"#d8a13c"},{id:"alder",who:"Mr. Alder",m:"house_b",x:-51,z:13,rot:0,wall:"#b5564c",accent:"#2c3f57"},{id:"okafor",who:"The Okafors",m:"house_c",x:-78,z:13,rot:0,wall:"#f0d9a8",accent:"#3f6b4c"},{id:"marcus",who:"Marcus",m:"house_a",x:60,z:5,rot:0,wall:"#6f8fb5",accent:"#f0c565"},{id:"santos",who:"The Santos family",m:"house_b",x:83,z:33,rot:-Math.PI/2,wall:"#c9d6b6",accent:"#a5483c"},{id:"wren",who:"Grandma Wren",m:"house_a",x:58,z:55,rot:Math.PI,wall:"#e8c7c0",accent:"#5a7d8f"}],xs=(s,t,e)=>{let i=Math.round(Math.cos(s.rot)),n=Math.round(Math.sin(s.rot));return[s.x+t*i+e*n,s.z-t*n+e*i]},to=(s,t,e)=>{let[i,n]=xs(s,t[0],t[1]),[r,a]=xs(s,t[2],t[3]);return Sn(i,n,r,a,e)},Ti=[],Ih=[],Xr=[],so=[],$i=[],qr=[],ii=(s,t,e,i=3)=>Ti.push({x:s,z:t,r:e,h:i}),qe=(s,t,e,i=0,n={})=>{let r={m:s,x:t,z:e,rot:i,s:1,...n};return so.push(r),r},Zn=(s,t)=>Math.min(Math.max(Math.abs(t-pe.z)-pe.half,s-pe.cx,pe.x0-s),Math.hypot(s-pe.cx,t-pe.cz)-pe.r),a_=(s,t,e)=>{let i=s.x1-s.x0,n=s.z1-s.z0,r=st(((t-s.x0)*i+(e-s.z0)*n)/(i*i+n*n||1));return Math.hypot(t-s.x0-i*r,e-s.z0-n*r)-s.w},ro=(s,t)=>Xr.reduce((e,i)=>Math.min(e,a_(i,s,t)),99);for(let s of Fe){let t=r_[s.m];for(let u of t.solid){let d=to(s,u,9);Ti.push(d),qr.push(d)}let e=to(s,t.porch,.46);Ih.push(e),s.porch=e,Ih.push(to(s,[t.step[0]-.75,t.step[1],t.step[0]+.75,t.step[1]+.38],.3),to(s,[t.step[0]-.75,t.step[1]+.38,t.step[0]+.75,t.step[2]],.15));for(let[u,d]of[[t.porch[0],t.step[0]-.95],[t.step[0]+.95,t.porch[2]]])d-u>.3&&Ti.push(to(s,[u,t.porch[3]-.22,d,t.porch[3]-.06],1.4));let[i,n]=xs(s,t.step[0],t.step[2]);s.step={x:i,z:n};let[r,a]=xs(s,s.m==="house_c"?4.4:t.step[0],t.porch[1]+.5);s.door={x:r,z:a};let o=s.rot===0||s.rot===Math.PI?i:i-9,l=s.rot===Math.PI?pe.z+pe.half:s.rot===0?pe.z-pe.half:n,h=l;if(s.id==="marcus"&&(h=17.5),s.id==="wren"&&(h=42.5),Xr.push({x0:i,z0:n,x1:s.rot===-Math.PI/2?68:o,z1:h,w:.85,id:s.id}),t.garage){let[u,d]=xs(s,...t.garage),f={x0:u,z0:d,x1:u,z1:l,w:1.75,id:s.id,drive:!0};s.rot===-Math.PI/2&&(f.x1=66,f.z1=d),Xr.push(f),s.drive=f}let c=s.rot===Math.PI?1:-1;if(s.rot!==-Math.PI/2){let u=i+1.9,d=h+c*1.5;qe("mailbox",u,d,s.rot+Math.PI,{tint:{accent:s.accent}}),ii(u,d,.25,1.5),s.mail={x:u,z:d}}else qe("mailbox",70.6,n-2,Math.PI/2,{tint:{accent:s.accent}}),ii(70.6,n-2,.25,1.5),s.mail={x:70.6,z:n-2}}var Uu=s=>Fe.find(t=>t.id===s),ao=Uu("alder").drive;Xr.push({x0:0,z0:26,x1:0,z1:-6,w:1.3},{x0:0,z0:-6,x1:-20,z1:-12,w:.9},{x0:0,z0:-6,x1:12,z1:-15,w:.9},{x0:0,z0:-6,x1:6,z1:-54,w:1.1},{x0:12,z0:-8,x1:43,z1:-24,w:.9},{x0:6,z0:-54,x1:31,z1:-60,w:.9});var Ie=s=>{let t=st((-s-62)/122);return 13*Math.sin(t*Math.PI*2.3)*ae(0,.12,t)*(1-ae(.92,1,t))},Jn=Array.from({length:9},(s,t)=>{let e=-171+t*12.5;return{z:e,x:Ie(e),w:3.1}}),Ou=[{z:-116},{z:-74,off:13,h:.95}].map(s=>({x:Ie(s.z)+(s.off||0),z:s.z,w:1.5,len:3,h:s.h||.8,rot:s.off?0:Math.atan2(Ie(s.z+2)-Ie(s.z-2),4)}));function o_(s,t){let e=ae(-4,4,t),i=Zn(s,t),n=ae(-62,-50,t),r=Sp(s*.045,t*.045)*gt(gt(1.5,.5,n),.12,e),a=st((Th.foot-t)/(Th.foot-Th.top)),o=Ie(t),l=Math.abs(s),h=1-.62*ae(58,100,l),c=Th.h*(a*a*(3-2*a)*.62+.38*Math.pow(a,1.25));r+=c*h;let u=ae(.03,.12,a)*(1-ae(.95,1,a));r-=1.5*Math.exp(-(((s-o)/5.6)**2))*u,r+=.2*Math.sin(t*.42)*Math.exp(-(((s-o)/4)**2))*u,r+=5.5*ae(105,125,l)+5*ae(79,98,t)+5*ae(202,218,-t);let d=Math.hypot(s-Ct.x,t-Ct.z);if(r=gt(r,-.4,1-ae(Ct.r,Ct.r+5,d)),r=gt(r,r*.25,1-ae(13,19,Math.hypot(s-ki.x,t-ki.z))),i<5){let f=st(ro(s,t)/1.2);r=gt(-.1,r,ae(-.4,1.6,i)),r+=.34*Math.exp(-(((i-1.1)/.7)**2))*f*(.75+.25*Hr(s*.7,t*.7))}if(t>-10){let f=qr.reduce((g,v)=>Math.min(g,Math.max(v.x0-s,s-v.x1,v.z0-t,t-v.z1)),9);r*=ae(0,3,f)*.9+.1}return r}var an=new Float32Array(pi.nx*pi.nz);for(let s=0;s<pi.nz;s++)for(let t=0;t<pi.nx;t++)an[s*pi.nx+t]=o_(pi.x0+t,pi.z0+s);function kt(s,t){let e=st(s-pi.x0,0,pi.nx-1.001),i=st(t-pi.z0,0,pi.nz-1.001),n=e|0,r=i|0,a=e-n,o=i-r,l=r*pi.nx+n;return(an[l]*(1-a)+an[l+1]*a)*(1-o)+(an[l+pi.nx]*(1-a)+an[l+pi.nx+1]*a)*o}var Kn=(s,t,e=.7)=>[(kt(s+e,t)-kt(s-e,t))/(2*e),(kt(s,t+e)-kt(s,t-e))/(2*e)],l_=(s,t)=>{for(let e of Ou){let i=Math.sin(e.rot),n=Math.cos(e.rot),r=s-e.x,a=t-e.z,o=(r*i+a*n)/e.len+.5,l=e.len/2;if(o>=0&&o<=1&&Math.abs(r*n-a*i)<e.w)return .02+e.h*Math.pow(o,1.7)+kt(e.x-i*l,e.z-n*l)*(1-o)+kt(e.x+i*l,e.z+n*l)*o}return-99};function me(s,t){let e=kt(s,t);if(t<-60)e=Math.max(e,l_(s,t));else for(let i of Ih)s>i.x0&&s<i.x1&&t>i.z0&&t<i.z1&&i.h>e&&(e=i.h);return e}var En=(s,t)=>Math.hypot(s-Ct.x,t-Ct.z)<Ct.r-.3,oo=[];for(let[s,t,e]of[[-92,25,0],[-64,35,1],[-37,25,0],[-12,35.2,1],[7,25,0],[34,35,1],[42.5,17,0],[67,44.5,1],[71,21.5,0],[2.4,4,0],[-9,-13,1],[17,-7,0]])oo.push({x:s,z:t,rot:e?Math.PI/2:-Math.PI/2}),ii(s,t,.22,5);for(let[s,t,e,i]of[[-27.4,40.2,0,"#3f7f8c"],[14.2,36.6,1.6,"#b4453c"],[44,39.8,2.4,"#e0b13f"],[-70,25.2,1.56,"#6d7fa8"]]){let n=qe("car",s,t,e,{tint:{accent:i}}),r=Math.abs(Math.cos(e)),a=Math.abs(Math.sin(e)),o=.9*r+2.05*a,l=.9*a+2.05*r;Ti.push(Sn(s-o,t-l,s+o,t+l,1.5)),n.car=1}var Hs=(s,t,e,i,n,r)=>{qe(s,t,e,i,r),ii(t,e,n,r?.top??3)},Tn=(s,t,e,i,n,r,a,o)=>{qe(s,t,e,i,o);let l=Math.abs(Math.cos(i)),h=Math.abs(Math.sin(i)),c=n*l+r*h,u=n*h+r*l;Ti.push(Sn(t-c,e-u,t+c,e+u,a))};Hs("hydrant",-17,35,0,.2,{top:.7});Hs("hydrant",38,24.6,0,.2,{top:.7});Hs("stopsign",-97,35,Math.PI/2,.1);for(let[s,t]of[[31.5,43],[-13.6,47],[-62.5,49],[13.8,18],[-34,17],[66.5,9]])Hs("trashcan",s,t,s,.34,{top:1});Tn("bench",-5,-2.5,Math.PI/2,.95,.35,.6);Tn("bench",43.5,-15,.65,.95,.35,.6);Tn("bench",-30.5,-8,Math.PI,.95,.35,.6);Hs("hoop",31.2,18.6,0,.25);so.at(-1).rot=-Math.PI/2+.6;Tn("wood",-42,5,0,.95,.55,1);Tn("wood",88,45,Math.PI/2,.95,.55,1);Tn("shed",9.5,61,Math.PI,1.35,1.15,5,{tint:{wall:"#c8a76b",accent:"#6b4a35"}});Tn("shed",-42.5,62,Math.PI,1.35,1.15,5,{tint:{wall:"#9fb3b0",accent:"#7c3f3a"}});for(let[s,t]of[[-14,8],[34,9],[-63,8.5],[10.5,43.5],[-39,42],[67,-1]])Hs("birdhouse",s,t,s,.12);for(let[s,t,e,i]of[[-7,41,1,0],[-57,41.5,1,0],[-17.2,19,1,0],[53,12.4,1,0],[66.2,12.4,1,0]])Tn("hedge",s,t,i,1,.36,1);var on=(s,t,e,i)=>{let n=Math.round(Math.hypot(e-s,i-t)/2),r=-Math.atan2(i-t,e-s);for(let a=0;a<n;a++){let o=(a+.5)/n;qe("fence",gt(s,e,o),gt(t,i,o),r)}Ti.push(Sn(Math.min(s,e)-.04,Math.min(t,i)-.04,Math.max(s,e)+.04,Math.max(t,i)+.04,.85))};on(3.2,37,9.2,37);on(-9.6,37,-3.6,37);on(-54.5,37,-60.5,37);on(-47,37,-41,37);on(-27.5,23,-33.5,23);on(-20.5,23,-14.5,23);on(12.5,46,12.5,58);on(-11.5,48,-11.5,60);on(-37.2,48,-37.2,60);on(-37.4,0,-37.4,12);on(-64.5,2,-64.5,14);var Tp=[[-25.2,-21],[-23.2,-21]].map(([s,t])=>({x:s,z:t,y:2.5}));qe("swings",-24.2,-21,0);for(let s of[-26.2,-22.2])for(let t of[-21.9,-20.1])ii(s,t,.1,2);var Bs={x:-16,z:-19,rot:0};qe("slide",Bs.x,Bs.z,0);Ti.push(Sn(-16.5,-20.6,-15.5,-19.5,2));Ti.push(Sn(-16.42,-19.5,-15.58,-17.3,1));var Bu=[];for(let s of[-1,1])for(let[t,e]of[[0,0],[-4.6,1.4],[4.6,1.4]]){let i=ki.x+s*(ki.half-4-e*.6),n=ki.z+t;Bu.push({x:i,z:n,side:s}),qe("fort",i,n,Math.PI/2),Ti.push(Sn(i-.3,n-1.22,i+.3,n+1.22,1.05))}var Ee={x:30,z:-8,h:.95};Ti.push(Sn(Ee.x-.72,Ee.z-.14,Ee.x+.72,Ee.z+.14,Ee.h));var io={x:-8,z:-30};qe("banner",io.x,io.z-5,0,{tint:{accent:"#c9503f"}});ii(-11,-35,.15,3);ii(-5,-35,.15,3);Tn("table",-14.5,-32.5,.15,.9,.5,.8);Tn("table",5.3,38.4,0,.9,.5,.8);var Ep={x:45.6,z:-24};qe("dock",Ep.x,Ep.z,Math.PI/2);Ih.push(Sn(43.8,-25,47.6,-23,.42));qe("goal",62,-42.2,0,{y:-.4});qe("goal",62,-13.8,Math.PI,{y:-.4});for(let s of[-42.2,-13.8])for(let t of[61.1,62.9])ii(t,s,.08,1.2);for(let s of Ou)qe("ramp",s.x,s.z,s.rot,{ramp:s});Jn.forEach((s,t)=>{for(let e of[-1,1])qe("flag",s.x+e*s.w,s.z,0,{tint:{accent:t%2?"#3d78c2":"#d8413a"},flag:1})});qe("banner",Ie(-60),-58.5,0,{tint:{accent:"#2f6f73"}});for(let s of[-3,3])ii(Ie(-60)+s,-58.5,.15,3);for(let s=It.z0;s>=It.z1;s-=24.4)qe("tow_post",It.x,s,0),ii(It.x,s,.2,3);for(let[s,t,e]of[[-52,-22,1.1],[-71,-44,1.4],[44,-52,1.2],[83,-38,1.3],[-34,-70,1.2],[53,-110,1.6],[-48,-140,1.5]])Hs("rock",s,t,s,.75*e,{s:e,top:.8});for(let[s,t,e]of[[-58,-35,.4],[-66,-18,1.9],[80,-18,.9],[-40,-50,.2]]){let i=qe("log",s,t,e);Ti.push(Sn(s-1.1,t-.5,s+1.1,t+.5,.5)),i.log=1}var Gs={ground:[[-8,59],[17.5,56],[-30,58],[-57,57],[32,8],[-18,6],[-45,3.5],[-71,5],[73,12],[74,52],[50,63],[-62,-27],[-76,-33],[-55,-48],[-84,-18],[-69,-52],[80,-24],[47,-42],[76,-46],[-31,-34],[-36,-12],[27,-44],[-10,-192],[22,-188],[-40,-90],[45,-80],[46,-20.5],[-19,-26],[92,24],[-90,41]],up:[[-38,-24],[26,-36],[-49,-8],[-7,68],[39,-5],[-80,59],[85,3]],dig:[[4,60],[-20,60],[-12,-14],[-34,-24],[20,-12],[38,-34],[-48,-30],[10,-45],[-60,-14],[30,0]]};for(let[s,t]of Gs.up)$i.push({m:"bare_b",x:s,z:t,s:1.05,rot:s,item:!0}),ii(s,t,.28,5);var eo=wn(77),h_=(s,t,e)=>{if(Zn(s,t)<2.5+e||ro(s,t)<1.2+e||Math.hypot(s-Ct.x,t-Ct.z)<Ct.r+2.5||t<-50&&(Math.abs(s-Ie(t))<11||Math.abs(s-It.x)<4.5)||t<=-176&&Math.abs(s)<36||t>-56&&t<0&&s>-40&&s<42)return!1;for(let i of Ou)if(Math.abs(s-i.x)<6&&t>i.z-14&&t<i.z+14)return!1;for(let i of Ti)if(i.r?Math.hypot(i.x-s,i.z-t)<i.r+1.6:s>i.x0-2&&s<i.x1+2&&t>i.z0-2&&t<i.z1+2)return!1;for(let i of["ground","dig"])for(let n of Gs[i])if(Math.hypot(n[0]-s,n[1]-t)<1.9)return!1;for(let i of Fe)if(Math.hypot(i.step.x-s,i.step.z-t)<5)return!1;return!0},An=(s,t,e,i,n,r,a,o=1,l)=>{for(let h=0,c=0;h<s&&c<s*14;c++){let u=eo.range(t,i),d=eo.range(e,n);if(l&&!l(u,d)||!h_(u,d,r*.2)||$i.some(g=>Math.abs(g.x-u)<r&&Math.abs(g.z-d)<r&&Math.hypot(g.x-u,g.z-d)<r))continue;let f=eo.pick(a);$i.push({m:f,x:u,z:d,s:o*eo.range(.8,1.25),rot:eo.range(0,6.28)}),h++,f!=="bush"&&Math.abs(u)<106&&d>-202&&d<79&&ii(u,d,f[0]==="p"?.34:.28,6)}},Vs=["pine_a","pine_a","pine_b","pine_c"],Hu=["pine_a","pine_b","bare_a","bare_b"];for(let[s,t,e]of[[-13.5,-8,"bare_a"],[-37,-32,"pine_c"],[32,-13,"bare_a"],[-31,-44,"pine_a"],[37,-45,"pine_c"],[-6.5,-44,"bare_b"],[23,-3.5,"pine_b"],[-11,40.4,"bare_a"],[33,39.8,"bare_b"],[-42,20.5,"bare_a"],[-67,40.6,"bare_b"],[-1.5,60,"pine_a"]])$i.push({m:e,x:s,z:t,s:1.05,rot:s}),ii(s,t,.32,6);An(95,-103,-62,-43,-2,3.7,Vs);An(46,-106,57,106,80,4.5,Hu);An(60,-126,78,126,100,4.6,Vs,1.15);An(48,-126,-222,-102,78,5.2,Vs,1.2);An(52,100,-222,126,78,5.2,Vs,1.2);An(46,-100,-224,100,-202,4.6,Vs,1.1);An(105,-101,-198,101,-62,5.2,Vs,1,(s,t)=>Math.abs(s)>17+12*Hr(t*.05,3));An(16,34,-56,101,0,5,Hu);An(12,66,4,102,72,5,Hu);An(44,-101,-200,101,76,3,["bush"],1);var Le={x:-86,z:-127,r:6,rot:2.2,out:{x:-127,z:-134}};{let s=Le,t=wn(91),e=(o,l)=>{let h=s.out.x-s.x,c=s.out.z-s.z,u=st(((o-s.x)*h+(l-s.z)*c)/(h*h+c*c),0,1);return Math.hypot(o-s.x-h*u,l-s.z-c*u)},i=o=>Math.hypot(o.x-s.x,o.z-s.z)<s.r+.8||e(o.x,o.z)<1.7;for(let o=$i.length;o--;)if(i($i[o])){let l=$i[o];$i.splice(o,1);let h=Ti.findIndex(c=>c.r&&c.x===l.x&&c.z===l.z);h>=0&&Ti.splice(h,1)}let n=(o,l,h,c,u,d,f,g)=>{for(let v=0,p=0;v<o&&p<o*30;p++){let m=t.range(l,c),_=t.range(h,u);if(i({x:m,z:_})||g&&!g(m,_)||$i.some(M=>Math.abs(M.x-m)<d&&Math.abs(M.z-_)<d&&Math.hypot(M.x-m,M.z-_)<d))continue;let w=t.pick(Vs);$i.push({m:w,x:m,z:_,s:f*t.range(.85,1.3),rot:t.range(0,6.28)}),v++,m>Oi.x0-3&&ii(m,_,.34,6)}};n(46,-103,-152,-62,-102,3.1,1.15,(o,l)=>Math.hypot(o-s.x,l-s.z)<25),n(60,-132,-156,-103.5,-108,2.5,1.3),qe("sleigh_wreck",s.x+.6,s.z+.4,s.rot,{lie:.07}),ii(s.x+.6,s.z+.4,1.05,2);let r=Math.sin(s.rot),a=Math.cos(s.rot);ii(s.x+.6+r*.9,s.z+.4+a*.9,.7,2),ii(s.x+.6-r*.9,s.z+.4-a*.9,.8,2)}var Wr=8,Ah=new Map,Ap=(s,t)=>s*1e3+t;for(let s of Ti){let t=s.r?s.x-s.r:s.x0,e=s.r?s.x+s.r:s.x1,i=s.r?s.z-s.r:s.z0,n=s.r?s.z+s.r:s.z1;for(let r=Math.floor((t-1)/Wr);r<=Math.floor((e+1)/Wr);r++)for(let a=Math.floor((i-1)/Wr);a<=Math.floor((n+1)/Wr);a++){let o=Ap(r,a);Ah.has(o)||Ah.set(o,[]),Ah.get(o).push(s)}}var c_=[],Ph=(s,t)=>Ah.get(Ap(Math.floor(s/Wr),Math.floor(t/Wr)))||c_;function ln(s,t,e=0){let i=null;for(let n=0;n<2;n++)for(let r of Ph(s.x,s.z)){if(e>r.h-.12)continue;if(r.r){let f=s.x-r.x,g=s.z-r.z,v=Math.hypot(f,g),p=r.r+t;if(v<p){let m=v>1e-4?p/v:0;s.x=r.x+(m?f*m:p),s.z=r.z+g*m,i=r}continue}let a=st(s.x,r.x0,r.x1),o=st(s.z,r.z0,r.z1),l=s.x-a,h=s.z-o,c=Math.hypot(l,h);if(c>=t)continue;if(i=r,c>1e-5){s.x=a+l/c*t,s.z=o+h/c*t;continue}let u=[s.x-r.x0,r.x1-s.x,s.z-r.z0,r.z1-s.z],d=u.indexOf(Math.min(...u));d===0?s.x=r.x0-t:d===1?s.x=r.x1+t:d===2?s.z=r.z0-t:s.z=r.z1+t}return s.x=st(s.x,Oi.x0,Oi.x1),s.z=st(s.z,Oi.z0,Oi.z1),i}function Lh(s,t,e=.4){for(let i of Ph(s,t))if(i.r?Math.hypot(s-i.x,t-i.z)<i.r+e:s>i.x0-e&&s<i.x1+e&&t>i.z0-e&&t<i.z1+e)return i;return null}var $r=1.5,Ce=Math.ceil((Oi.x1-Oi.x0)/$r),gs=Math.ceil((Oi.z1-Oi.z0)/$r),Vr=new Uint8Array(Ce*gs),Rh=s=>Oi.x0+(s+.5)*$r,Ch=s=>Oi.z0+(s+.5)*$r,Rp=new Float32Array(Ce*gs);for(let s=0;s<gs;s++)for(let t=0;t<Ce;t++)Vr[s*Ce+t]=Lh(Rh(t),Ch(s),.42)?0:1,Rp[s*Ce+t]=ro(Rh(t),Ch(s))<0||Zn(Rh(t),Ch(s))<0?.75:1;var no=(s,t)=>{let e=Math.hypot(t.x-s.x,t.z-s.z),i=Math.ceil(e/.5);for(let n=1;n<i;n++){let r=n/i;if(Lh(gt(s.x,t.x,r),gt(s.z,t.z,r),.36))return!1}return!0};function Gu(s,t){if(Math.hypot(s.x-t.x,s.z-t.z)<40&&no(s,t))return[{x:t.x,z:t.z}];let e=p=>{let m=st(Math.floor((p.x-Oi.x0)/$r),0,Ce-1),_=st(Math.floor((p.z-Oi.z0)/$r),0,gs-1);if(Vr[_*Ce+m])return _*Ce+m;for(let w=1;w<6;w++)for(let M=-w;M<=w;M++)for(let R=-w;R<=w;R++){let C=m+R,y=_+M;if(C>=0&&y>=0&&C<Ce&&y<gs&&Vr[y*Ce+C])return y*Ce+C}return _*Ce+m},i=e(s),n=e(t),r=new Float32Array(Ce*gs).fill(1e9),a=new Int32Array(Ce*gs).fill(-1),o=n%Ce,l=n/Ce|0,h=[[0,i]];r[i]=0;let c=p=>{h.push(p);let m=h.length-1;for(;m;){let _=m-1>>1;if(h[_][0]<=h[m][0])break;[h[_],h[m]]=[h[m],h[_]],m=_}},u=()=>{let p=h[0],m=h.pop();if(h.length){h[0]=m;let _=0;for(;;){let w=_,M=2*_+1;if(M<h.length&&h[M][0]<h[w][0]&&(w=M),M++,M<h.length&&h[M][0]<h[w][0]&&(w=M),w===_)break;[h[w],h[_]]=[h[_],h[w]],_=w}}return p},d=!1;for(;h.length;){let p=u()[1];if(p===n){d=!0;break}let m=p%Ce,_=p/Ce|0;for(let w=-1;w<=1;w++)for(let M=-1;M<=1;M++){let R=m+M,C=_+w,y=C*Ce+R;if(!M&&!w||R<0||C<0||R>=Ce||C>=gs||!Vr[y]||M&&w&&(!Vr[_*Ce+R]||!Vr[C*Ce+m]))continue;let E=r[p]+(M&&w?1.414:1)*Rp[y];E<r[y]-1e-4&&(r[y]=E,a[y]=p,c([E+.75*Math.hypot(R-o,C-l),y]))}}if(!d)return null;let f=[];for(let p=n;p!==i&&p>=0;p=a[p])f.push({x:Rh(p%Ce),z:Ch(p/Ce|0)});f.push({x:s.x,z:s.z}),f.reverse(),f.push({x:t.x,z:t.z});let g=[],v=0;for(;v<f.length-1;){let p=Math.min(f.length-1,v+16);for(;p>v+1&&!no(f[v],f[p]);)p--;g.push(f[p]),v=p}return g}var Vu=384,Wu=0,Rn=1,hn=2,lo=3,zh=class{constructor(t,e,i){this.r=t,this.queue=[];let n=Math.min(i.trail,t.capabilities.maxTextureSize);this.rt=new De(n,n,{format:vn,type:di,depthBuffer:!1,generateMipmaps:!0,minFilter:sn,magFilter:He,anisotropy:4}),this.rt.texture.generateMipmaps=!1,this.rt.texture.minFilter=He;let r=new Na;r.setAttribute("position",new ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),this.a=new Hn(new Float32Array(Vu*4),4),this.b=new Hn(new Float32Array(Vu*4),4),r.setAttribute("aA",this.a),r.setAttribute("aB",this.b),this.geo=r;let a=new Cr({glslVersion:Ya,depthTest:!1,depthWrite:!1,side:zi,transparent:!0,blending:Cl,blendEquation:Il,blendSrc:Fa,blendDst:Fa,vertexShader:`precision highp float; in vec3 position; in vec4 aA,aB; out vec2 p; out vec4 vB; out vec2 sz;
        void main(){ float m=1.+.22/min(aA.z,aA.w); p=position.xy*m; vB=aB; sz=aA.zw; float c=cos(aB.x),s=sin(aB.x); vec2 q=p*aA.zw; vec2 w=aA.xy+vec2(q.x*c+q.y*s,-q.x*s+q.y*c);
        gl_Position=vec4((w-vec2(${Ai.x0}.,${Ai.z0}.))/vec2(${Ai.w}.,${Ai.l}.)*2.-1.,0.,1.);}`,fragmentShader:`precision highp float; in vec2 p; in vec4 vB; in vec2 sz; out vec4 o;
        void main(){ int k=int(vB.w+.5); float d; float mn=min(sz.x,sz.y);
          if(k==0){ vec2 q=p; q.x*=1.+.28*smoothstep(-.1,.4,.3-abs(q.y+.15)); d=(length(q)-1.)*mn; if(abs(q.y+.22)<.07) d+=.03; }
          else if(k==2){ vec2 q=(abs(p)-1.)*sz; d=max(q.x,q.y); } else d=(length(p)-1.)*mn;
          float e=k==3?mn*.9:k==0?.035:.07; float dep=vB.y*(k==3?smoothstep(0.,-e,d):smoothstep(.02,-e,d)); float rim=vB.z*smoothstep(.2,.05,d)*smoothstep(-.05,.04,d);
          o=vec4(dep,rim,0.,1.); }`});this.stampMesh=new re(r,a),this.stampMesh.frustumCulled=!1,this.stampScene=new Wi,this.stampScene.add(this.stampMesh),this.cam=new Vn,this.buildGround(e,i),this.clear()}clear(){let t=this.r,e=t.getClearColor(new wt),i=t.getClearAlpha();t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(),t.setRenderTarget(null),t.setClearColor(e,i),this.queue.length=0;for(let n of Xr){if(n.drive&&n.id==="alder")continue;let r=Math.hypot(n.x1-n.x0,n.z1-n.z0),a=Math.atan2(n.x1-n.x0,n.z1-n.z0),o=Math.ceil(r/1.1);for(let l=0;l<o;l++){let h=(l+.5)/o,c=n.w*(.94+.1*Math.sin(l*2.3+n.x0));this.stamp(n.x0+(n.x1-n.x0)*h+.06*Math.sin(l*1.7),n.z0+(n.z1-n.z0)*h,c,r/o*.5+.12,a,.82,.9,hn)}}for(let n of Fe)this.stamp(n.step.x,n.step.z,.9,.7,n.rot,.8,.6,hn)}stamp(t,e,i,n,r=0,a=1,o=.6,l=Rn){this.queue.push(t,e,i,n,r,a,o,l)}flush(){let t=this.r,e=this.queue;if(!e.length)return;let i=t.autoClear,n=t.shadowMap.autoUpdate;t.autoClear=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt);let r=0,a=e.length/8,o=Math.min(Vu,a);for(let l=0;l<o;l++,r+=8)this.a.setXYZW(l,e[r],e[r+1],e[r+2],e[r+3]),this.b.setXYZW(l,e[r+4],e[r+5],e[r+6],e[r+7]);this.a.needsUpdate=this.b.needsUpdate=!0,this.geo.instanceCount=o,t.render(this.stampScene,this.cam),e.splice(0,o*8),t.setRenderTarget(null),t.autoClear=i,t.shadowMap.autoUpdate=n}buildGround(t,e){let{nx:i,nz:n,x0:r,z0:a}=pi,o=new Float32Array(i*n*4);for(let f=0;f<n;f++)for(let g=0;g<i;g++){let v=f*i+g,p=an[f*i+Math.max(0,g-1)],m=an[f*i+Math.min(i-1,g+1)],_=an[Math.max(0,f-1)*i+g],w=an[Math.min(n-1,f+1)*i+g];o[v*4]=an[v],o[v*4+1]=(m-p)/2,o[v*4+2]=(w-_)/2}this.ht=new Vi(o,i,n,vi,ui),this.ht.needsUpdate=!0,this.uBox={value:new P(0,0,0)};let l={uH:{value:this.ht},uTrail:{value:this.rt.texture},uBox:this.uBox,uPx:{value:new Ft(Ai.w/this.rt.width,Ai.l/this.rt.height)},uSpark:qn.uSpark,uSunW:qn.uSunV,uFresh:qn.uFresh,uNoise:wh},h=f=>{let g=new wi({color:"#ffffff",roughness:.9,metalness:0});return g.defines={...g.defines,...f?{FINE:1}:{}},g.customProgramCacheKey=()=>"ground"+f,g.onBeforeCompile=v=>{Object.assign(v.uniforms,l),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
          uniform highp sampler2D uH; uniform sampler2D uTrail; uniform vec3 uBox; varying vec3 vW; varying vec2 vG;
          vec4 tap(vec2 w){ vec2 p=w-vec2(${r}.,${a}.); ivec2 i=ivec2(floor(p)); vec2 f=p-vec2(i); ivec2 m=ivec2(${i-1},${n-1});
            return mix(mix(texelFetch(uH,clamp(i,ivec2(0),m),0),texelFetch(uH,clamp(i+ivec2(1,0),ivec2(0),m),0),f.x),mix(texelFetch(uH,clamp(i+ivec2(0,1),ivec2(0),m),0),texelFetch(uH,clamp(i+ivec2(1,1),ivec2(0),m),0),f.x),f.y); }`).replace("#include <beginnormal_vertex>","vec2 wxz=(modelMatrix*vec4(position,1.)).xz; vec4 ht=tap(wxz); vG=ht.yz; vec3 objectNormal=normalize(vec3(-ht.y,1.,-ht.z));").replace("#include <begin_vertex>",`vec3 transformed=vec3(position.x,ht.x,position.z);
            #ifdef FINE
            vec2 t=texture2D(uTrail,(wxz-vec2(${Ai.x0}.,${Ai.z0}.))/vec2(${Ai.w}.,${Ai.l}.)).rg; vec2 e=abs(wxz-uBox.xy); float k=1.-smoothstep(uBox.z-3.,uBox.z-.6,max(e.x,e.y)); transformed.y+=k*(t.g*.075*(1.-t.r)-t.r*.13);
            #endif
            vW=vec3(wxz.x,transformed.y,wxz.y);`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
          uniform sampler2D uTrail,uNoise; uniform vec3 uBox; uniform vec2 uPx; uniform float uSpark,uFresh; varying vec3 vW; varying vec2 vG;
          float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
          float vn(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return textureLod(uNoise,(i+f+.5)/256.,0.).r; }
          vec2 trail(vec2 w){ return texture2D(uTrail,(w-vec2(${Ai.x0}.,${Ai.z0}.))/vec2(${Ai.w}.,${Ai.l}.)).rg; }
          float th(vec2 w){ vec2 t=trail(w); return t.g*.09*(1.-t.r)-t.r*.16; }
          float road(vec2 p){ return min(max(abs(p.y-${pe.z}.)-${pe.half},max(p.x-${pe.cx}.,${pe.x0}.-p.x)),length(p-vec2(${pe.cx}.,${pe.cz}.))-${pe.r}.); }
          float gIce,gRoad,gWet; vec2 gT;`).replace("#include <color_fragment>",`
            #ifndef FINE
            vec2 eb=abs(vW.xz-uBox.xy); if(max(eb.x,eb.y)<uBox.z-.01) discard;
            #endif
            vec2 w=vW.xz; gT=trail(w); float n1=vn(w*.35)*.6+vn(w*1.7)*.4, n2=vn(w*7.);
            vec3 snow=mix(vec3(.80,.855,.95),vec3(.905,.925,.965),n1); snow*=1.-.13*gT.r; snow=mix(snow,vec3(.62,.72,.88),gT.r*.34); snow+=gT.g*.03;
            float rd=road(w)+ (n1-.5)*.5; gRoad=1.-smoothstep(-.55,.25,rd);
            float tracks=0.; if(gRoad>.002){ float lane=abs(abs(w.y-${pe.z}.)-1.75); tracks=smoothstep(.62,.2,abs(lane-.78)+ (n2-.5)*.25)*step(w.x,${pe.cx-9}.);
            vec2 rc=w-vec2(${pe.cx}.,${pe.cz}.); float rr=length(rc); tracks=max(tracks,smoothstep(.6,.2,min(abs(rr-9.6),abs(rr-7.9))+(n2-.5)*.25)*step(${pe.cx-9}.,w.x)); }
            if(gRoad>.002){ vec3 pave=mix(vec3(.56,.62,.72),vec3(.74,.79,.87),n1*.8+n2*.2); pave=mix(pave,vec3(.105,.115,.145),tracks*(.45+.4*vn(w*2.3))); snow=mix(snow,pave,gRoad*(1.-.35*uFresh)); }
            float pd=length(w-vec2(${Ct.x}.,${Ct.z}.)); gIce=0.; if(pd<${Ct.r+1}.){ pd+=(vn(w*.8)-.5)*1.6; gIce=1.-smoothstep(${Ct.r-1}.,${Ct.r-.1},pd); }
            if(gIce>0.){ float cr=abs(vn(w*.55+3.)-.5); float crack=smoothstep(.012,.0,cr)*.6+smoothstep(.01,.0,abs(vn(w*1.3+9.)-.5))*.25; vec3 ice=mix(vec3(.20,.40,.54),vec3(.42,.63,.74),vn(w*.22)); ice=mix(ice,vec3(.85,.93,1.),crack*.7+smoothstep(.55,.8,vn(w*.5+20.))*.45+gT.r*.45); snow=mix(snow,ice,gIce); }
            diffuseColor.rgb=snow;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.92,mix(.16,.5,gT.r),gIce); roughnessFactor=mix(roughnessFactor,.6,gRoad*.7);").replace("#include <normal_fragment_maps>",`{ vec2 w=vW.xz; float fd=length(vViewPosition), k=1.-smoothstep(30.,90.,fd); vec2 g=vec2(0.),b=vec2(0.); if(k>0.){ g=vec2(th(w+vec2(uPx.x,0.))-th(w-vec2(uPx.x,0.)),th(w+vec2(0.,uPx.y))-th(w-vec2(0.,uPx.y)))/(2.*uPx)*(1.-gIce*.8);
            float e=.12; b=vec2(vn((w+vec2(e,0.))*2.2)-vn((w-vec2(e,0.))*2.2),vn((w+vec2(0.,e))*2.2)-vn((w-vec2(0.,e))*2.2))*.42*(1.-gIce*.9)*(1.-gRoad*.5); if(fd<16.){ float e2=.03; b+=vec2(vn((w+vec2(e2,0.))*14.)-vn((w-vec2(e2,0.))*14.),vn((w+vec2(0.,e2))*14.)-vn((w-vec2(0.,e2))*14.))*.2*(1.-gIce)*(1.-smoothstep(4.,16.,fd)); } }
            vec3 nw=normalize(vec3(-vG.x,1.,-vG.y)-vec3(clamp(g.x,-1.6,1.6),0.,clamp(g.y,-1.6,1.6))*k-vec3(b.x,0.,b.y)*k); normal=normalize((viewMatrix*vec4(nw,0.)).xyz); }`).replace("#include <emissivemap_fragment>","{ float sd=length(vViewPosition); if(sd<26.&&gIce<.4){ vec2 c=floor(vW.xz*64.); float s=h12(c); vec3 vd=normalize(cameraPosition-vW); float tw=fract(s*61.+dot(vd,vec3(13.1,5.3,11.7))); totalEmissiveRadiance+=uSpark*step(.991,s)*smoothstep(.88,1.,tw)*(1.-sd/26.)*(1.-gRoad)*2.2; } }")},g};this.coarse=h(!1),this.fine=h(!0);let c=65,u=55;for(let f=0;f*c<i-1;f++)for(let g=0;g*u<n-1;g++){let v=Math.min(c,i-1-f*c),p=Math.min(u,n-1-g*u),m=Cp(v,p,1),_=new re(m,this.coarse);_.position.set(r+f*c,0,a+g*u),_.receiveShadow=!0,_.updateMatrix(),_.matrixAutoUpdate=!1;let w=kt(_.position.x+v/2,_.position.z+p/2);m.boundingSphere=new ti(new P(v/2,w,p/2),48),_.renderOrder=1,t.add(_)}this.half=17;let d=e.patch;this.patch=new re(Cp(this.half*2/d,this.half*2/d,d),this.fine),this.patch.frustumCulled=!1,this.patch.receiveShadow=!0,this.patch.renderOrder=1,t.add(this.patch)}follow(t,e){let n=Math.round(t/2)*2,r=Math.round(e/2)*2;this.patch.position.set(n-this.half,0,r-this.half),this.uBox.value.set(n,r,this.half)}};function Cp(s,t,e){s=Math.round(s),t=Math.round(t);let i=new Float32Array((s+1)*(t+1)*3),n=new Uint32Array(s*t*6),r=0;for(let o=0;o<=t;o++)for(let l=0;l<=s;l++)i[r++]=l*e,i[r++]=0,i[r++]=o*e;r=0;for(let o=0;o<t;o++)for(let l=0;l<s;l++){let h=o*(s+1)+l,c=h+s+1;l+o&1?(n[r++]=h,n[r++]=c,n[r++]=h+1,n[r++]=h+1,n[r++]=c,n[r++]=c+1):(n[r++]=h,n[r++]=c,n[r++]=c+1,n[r++]=h,n[r++]=c+1,n[r++]=h+1)}let a=new ue;return a.setAttribute("position",new fe(i,3)),a.setIndex(new fe(n,1)),a}var Bi=480,ze=995,Xu=1040,ho=[[480,"#ffb27a",2.5,"#4f7fc4","#ffd9b8","#8fb2ea","#c9b8d6",1.25,.0062,1.13],[570,"#ffdcb0",3.1,"#3f86d8","#dcebf8","#9dc2f2","#d6dcec",1.15,.0038,.88],[720,"#ffeccb",3.4,"#2f7fdd","#cbe4fa","#94bdf4","#d3dcee",1.1,.0031,.82],[840,"#ffeacb",3.1,"#5d95d2","#dbe5f0","#a9c4e8","#dbe0ec",1.2,.0056,.88],[920,"#ffcf94",3,"#5b8fd0","#ffe2bd","#9db6e6","#dccbd6",1.15,.0036,.94],[975,"#ff9f57",2.8,"#5775bd","#ffbd86","#8795d8","#cfa6bd",1.1,.0034,1.02],[1e3,"#ff7440",1.7,"#45539c","#ff9b7c","#7179c4","#a583b0",1,.0038,1.12],[1020,"#e0557a",.55,"#2c3778","#c97a9e","#5d68b8","#6f659e",.95,.0064,1.2],[1045,"#7f8fe0",.42,"#151d4c","#4c4f8c","#4a5aa8","#4b4f86",.92,.007,1.28]],Ip=ho.map(s=>[1,3,4,5,6].map(t=>new wt(s[t]))),kh=class{constructor(t,e){this.scene=t,this.sunDir=new P(0,1,0),this.lightDir=new P(0,1,0),this.sun=new Ps("#fff",3),this.sun.castShadow=!0;let i=this.sun.shadow;i.mapSize.set(e.shadow,e.shadow),this.ext=e.shadow>2048?46:34;let n=i.camera;n.left=n.bottom=-this.ext,n.right=n.top=this.ext,n.near=1,n.far=190,i.normalBias=.05,i.bias=-3e-4,i.radius=3.2,t.add(this.sun,this.sun.target),this.hemi=new Is("#fff","#fff",1),t.add(this.hemi),t.fog=new xa("#cfe6fa",.004),this.mat=new bi({side:ei,depthWrite:!1,fog:!1,uniforms:{top:{value:new wt},hor:{value:new wt},sunC:{value:new wt},sun:{value:this.sunDir},t:{value:0},night:{value:0},cover:{value:.4},uNoise:wh},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 top,hor,sunC,sun; uniform float t,night,cover; uniform sampler2D uNoise;
        float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} float n(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(uNoise,(i+f+.5)/256.,0.).r;}
        float f(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
        void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(hor,top,1.-exp(-y*3.4)); float sd=max(dot(v,sun),0.);
          c+=sunC*(pow(sd,1100.)*6.*(1.-night)+pow(sd,60.)*.28+pow(sd,7.)*.2)*(1.-night*.6);
          float far=length(v.xz)/max(.06,v.y); vec2 p=v.xz/max(.1,v.y+.06); float cl=f(p*.75+t*.006), b=f(p*.75+t*.006+sun.xz*.12); float m=smoothstep(1.-cover,1.-cover+.38,cl)*smoothstep(.015,.16,v.y);
          vec3 lit=mix(hor*1.02+sunC*.12,vec3(1.),.35*(1.-night)); vec3 cc=mix(lit+sunC*pow(sd,4.)*.35,mix(hor,top,.55)*.92,clamp((cl-b)*4.+.35,0.,1.)); c=mix(c,cc,m*.82);
          if(night>.02){ vec2 g=floor(p*46.); float s=h(g); vec2 o=fract(p*46.)-.5; c+=night*step(.982,s)*smoothstep(.24,.0,length(o))*(.6+.4*sin(t*2.+s*90.))*smoothstep(.05,.3,v.y)*(1.-m); vec3 md=normalize(vec3(.55,.42,-.5)); float q=dot(v,md); c+=night*(smoothstep(.99935,.9995,q)*vec3(1.,.96,.86)*1.3+pow(max(q,0.),220.)*.22*vec3(.8,.85,1.)); }
          gl_FragColor=vec4(c,1.); }`});let r=new re(new Cs(400,40,24),this.mat);r.frustumCulled=!1,r.renderOrder=10,t.add(r),this.dome=r,this.ridge=[];for(let[a,o,l]of[[330,26,.62],[250,15,.42]]){let h=[],c=[],f=wn(a)()*9;for(let p=0;p<=200;p++){let m=p/200*Math.PI*2,_=o*(1+.45*Math.sin(m*3+f)+.3*Math.sin(m*7+f*2)+.12*Math.sin(m*19)+.06*(p%2));h.push(Math.cos(m)*a,-14,Math.sin(m)*a-70,Math.cos(m)*a,_,Math.sin(m)*a-70),p<200&&c.push(p*2,p*2+1,p*2+2,p*2+2,p*2+1,p*2+3)}let g=new ue;g.setAttribute("position",new ne(h,3)),g.setIndex(c);let v=new re(g,new Bn({side:zi,fog:!1}));v.frustumCulled=!1,v.userData.dark=l,t.add(v),this.ridge.push(v)}this.flakes(t,e.flakes),this.c={sun:new wt,top:new wt,hor:new wt,as:new wt,ag:new wt},this.snowing=0,this.time=0}flakes(t,e){let i=new Float32Array(e*3),n=wn(4);for(let a=0;a<e*3;a++)i[a]=n();let r=new ue;r.setAttribute("position",new fe(i,3)),this.fm=new bi({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},c:{value:new P},a:{value:0},col:{value:new wt("#fff")},px:{value:1}},vertexShader:"uniform float t,px; uniform vec3 c; varying float o; void main(){ vec3 b=vec3(38.,20.,38.); vec3 p=position*b; float s=.6+fract(position.x*91.)*.9; p.y-=t*s*1.15; p.x+=sin(t*.7*s+position.z*40.)*.7+t*.5; p.z+=cos(t*.6*s+position.x*40.)*.6; p=mod(p-c,b)-b*.5+c; vec4 m=viewMatrix*vec4(p,1.); o=smoothstep(19.,12.,-m.z)*smoothstep(.4,2.,-m.z); gl_PointSize=clamp(px*(.020+.022*fract(position.y*71.))/max(.8,-m.z),1.5,26.); gl_Position=projectionMatrix*m; }",fragmentShader:"uniform float a; uniform vec3 col; varying float o; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,a*o*smoothstep(.5,.15,d)); }"}),this.fl=new Rr(r,this.fm),this.fl.frustumCulled=!1,this.fl.renderOrder=5,t.add(this.fl)}set(t,e,i,n){this.time+=e;let r=0;for(;r<ho.length-2&&t>ho[r+1][0];)r++;let a=ho[r],o=ho[r+1],l=st((t-a[0])/(o[0]-a[0])),h=Ip[r],c=Ip[r+1],u=this.c;u.sun.lerpColors(h[0],c[0],l),u.top.lerpColors(h[1],c[1],l),u.hor.lerpColors(h[2],c[2],l),u.as.lerpColors(h[3],c[3],l),u.ag.lerpColors(h[4],c[4],l);let d=gt(a[2],o[2],l),f=(t-450)/564,g=Math.sin(st(f,-.1,1.15)*Math.PI)*.56-.01,v=gt(-1.15,1.2,f);this.sunDir.set(-Math.sin(v)*Math.cos(g),Math.sin(g),Math.cos(v)*Math.cos(g)).normalize();let p=ae(1008,1042,t);this.night=p,this.lightDir.copy(this.sunDir),this.lightDir.y<.1&&(this.lightDir.y=.1),t>1019&&this.lightDir.set(.55,.5,-.5),this.lightDir.normalize();let m=1-.92*Math.exp(-(((t-1019)/5)**2));this.sun.color.copy(u.sun),this.sun.intensity=d*m*(1-.35*this.snowing),this.hemi.color.copy(u.as),this.hemi.groundColor.copy(u.ag),this.hemi.intensity=gt(a[7],o[7],l)*1.25,this.scene.fog.color.copy(u.hor).lerp(u.top,.22),this.scene.fog.density=gt(a[8],o[8],l)*(1+this.snowing*.9),this.exposure=gt(a[9],o[9],l);let _=this.mat.uniforms;_.top.value.copy(u.top),_.hor.value.copy(u.hor),_.sunC.value.copy(u.sun),_.t.value=this.time,_.night.value=p,_.cover.value=gt(.46,.8,this.snowing);for(let I of this.ridge)I.material.color.copy(u.hor).lerp(u.top,I.userData.dark).multiplyScalar(.93);let w=this.ext,M=w*2/this.sun.shadow.mapSize.x,R=this.tmp||=new P,C=this.t2||=new P,y=this.t3||=new P;n.getWorldDirection(R),R.y=0,R.normalize().multiplyScalar(w*.45).add(i),C.set(0,1,0).cross(this.lightDir).normalize(),y.copy(this.lightDir).cross(C);let E=Math.round(R.dot(C)/M)*M-R.dot(C),L=Math.round(R.dot(y)/M)*M-R.dot(y);R.addScaledVector(C,E).addScaledVector(y,L),this.sun.target.position.copy(R),this.sun.position.copy(R).addScaledVector(this.lightDir,95),this.dome.position.copy(n.position),qn.uSunV.value.copy(this.lightDir),qn.uSpark.value=st(d/3)*m,qn.uWin.value=ae(950,1012,t)*.95+.12*(1-ae(480,540,t)),this.fm.uniforms.t.value=this.time,this.fm.uniforms.c.value.copy(n.position),this.fm.uniforms.a.value=Math.max(this.snowing*.95,0),this.fm.uniforms.col.value.copy(u.hor).lerp(new wt("#fff"),.6*(1-p)),this.fl.visible=this.snowing>.02}envMap(t){let e=new Ur(t),i=new Wi,n=new re(this.dome.geometry,this.mat);i.add(n);let r=e.fromScene(i,0,.1,900).texture;return e.dispose(),r}},Dh=class{constructor(t,e=900){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*4),this.s=new Float32Array(e*2),this.life=new Float32Array(e),this.max=new Float32Array(e).fill(1),this.g=new Float32Array(e),this.base=new Float32Array(e*2);let i=this.geo=new ue;i.setAttribute("position",new fe(this.p,3).setUsage(35048)),i.setAttribute("aC",new fe(this.c,4).setUsage(35048)),i.setAttribute("aS",new fe(this.s,2).setUsage(35048)),this.m=new bi({transparent:!0,depthWrite:!1,uniforms:{px:{value:800},amb:{value:new wt("#fff")}},vertexShader:"attribute vec4 aC; attribute vec2 aS; uniform float px; varying vec4 c; varying float h; void main(){ c=aC; h=aS.y; vec4 m=viewMatrix*vec4(position,1.); gl_PointSize=min(220.,px*aS.x/max(.2,-m.z)); gl_Position=projectionMatrix*m; }",fragmentShader:"uniform vec3 amb; varying vec4 c; varying float h; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q); float a=mix(smoothstep(.5,.0,d),smoothstep(.5,.36,d),h); vec3 k=c.rgb*amb*(1.+.16*(-q.y)); gl_FragColor=vec4(k,c.a*a); }"}),this.o=new Rr(i,this.m),this.o.frustumCulled=!1,this.o.renderOrder=6,t.add(this.o)}add(t,e,i,n,r,a,o,l,{col:h=[1,1,1],a:c=.9,g:u=6,hard:d=0,grow:f=.4}={}){let g=this.i=(this.i+1)%this.n,v=g*3;this.p[v]=t,this.p[v+1]=e,this.p[v+2]=i,this.v[v]=n,this.v[v+1]=r,this.v[v+2]=a,this.c.set([...h,c],g*4),this.s[g*2]=o,this.s[g*2+1]=d,this.life[g]=this.max[g]=l,this.g[g]=u,this.base[g*2]=c,this.base[g*2+1]=f}burst(t,e,i,n,r,a={}){for(let o=0;o<n;o++){let l=Math.random()*6.28,h=Math.random(),c=r*(.3+Math.random()*.7);this.add(t,e,i,Math.cos(l)*c*(1-h*.5)+(a.vx||0),c*h*1.2+(a.vy||0),Math.sin(l)*c*(1-h*.5)+(a.vz||0),(a.size||.12)*(.32+Math.random()*.62),(a.life||.7)*(.6+Math.random()*.6),a)}}update(t,e){this.m.uniforms.amb.value.copy(e);let i=0;for(let r=0;r<this.n;r++){if(this.life[r]<=0){this.s[r*2]=0;continue}i++;let a=r*3;this.life[r]-=t,this.v[a+1]-=this.g[r]*t;let o=1-t*1.6;this.v[a]*=o,this.v[a+2]*=o,this.p[a]+=this.v[a]*t,this.p[a+1]+=this.v[a+1]*t,this.p[a+2]+=this.v[a+2]*t;let l=st(this.life[r]/this.max[r]);this.c[r*4+3]=this.base[r*2]*Math.min(1,l*2),this.s[r*2]*=1+this.base[r*2+1]*t}if(this.o.visible=i>0,!i)return;let n=this.geo.attributes;n.position.needsUpdate=n.aC.needsUpdate=n.aS.needsUpdate=!0}},d_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",co=class{constructor(t,e){this.r=t,this.on=e.bloom,this.q=e;let i=(n,r)=>new bi({vertexShader:d_,fragmentShader:"varying vec2 u;"+n,uniforms:r,depthTest:!1,depthWrite:!1});this.tri=new re(new ue().setAttribute("position",new ne([-1,-1,0,3,-1,0,-1,3,0],3))),this.tri.frustumCulled=!1,this.s=new Wi,this.s.add(this.tri),this.cam=new Vn,this.down=i("uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec4 c=texture2D(t,u)*4.; c+=texture2D(t,u+px*vec2(1,1))+texture2D(t,u+px*vec2(-1,1))+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,-1)); c/=8.; if(first>.5){ c.rgb=min(c.rgb,vec3(8.)); float l=max(c.r,max(c.g,c.b)); c.rgb*=smoothstep(1.25,2.4,l); } gl_FragColor=c; }",{t:{value:null},px:{value:new Ft},first:{value:0}}),this.up=i("uniform sampler2D t; uniform vec2 px; void main(){ vec4 c=vec4(0.); c+=texture2D(t,u+px*vec2(-1,0))*2.+texture2D(t,u+px*vec2(1,0))*2.+texture2D(t,u+px*vec2(0,1))*2.+texture2D(t,u+px*vec2(0,-1))*2.; c+=texture2D(t,u+px*vec2(1,1))+texture2D(t,u+px*vec2(-1,1))+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,-1)); gl_FragColor=c/12.; }",{t:{value:null},px:{value:new Ft}}),this.up.blending=xn,this.up.transparent=!0,this.fin=i(`uniform sampler2D t,b; uniform float ex,bl,cold,warm,fade,asp; uniform vec2 px;
      vec3 S(vec2 o){ return texture2D(t,u+o*px).rgb; } float L(vec3 c){ c*=ex*1.55; return dot(c/(1.+c),vec3(.299,.587,.114)); }
      // smooth what is left of the stair-steps: find the edge through this pixel and blend along it
      vec3 aa(){ vec3 m=S(vec2(0.)); float a=L(S(vec2(-.5,-.5))),b2=L(S(vec2(.5,-.5))),c=L(S(vec2(-.5,.5))),d=L(S(vec2(.5,.5))),lm=L(m); float lo=min(lm,min(min(a,b2),min(c,d))),hi=max(lm,max(max(a,b2),max(c,d))); if(hi-lo<max(.02,hi*.1)) return m;
        vec2 dir=vec2(-((a+b2)-(c+d)),(a+c)-(b2+d)); float rd=max((a+b2+c+d)*.03125,.0078); dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+rd),-6.,6.); vec3 A=.5*(S(dir*-.1667)+S(dir*.1667)); vec3 B=A*.5+.25*(S(dir*-.5)+S(dir*.5)); float lb=L(B); return (lb<lo||lb>hi)?A:B; }
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      vec3 tone(vec3 x){ vec3 a=x*(x*.22+.03)+.002; vec3 d=x*(x*.22+.3)+.06; vec3 w=(a/d-.0333); return w/.665; }
      void main(){ vec3 c=aa()+texture2D(b,u).rgb*bl; c*=ex; vec3 m=tone(c*1.55); float l=dot(m,vec3(.2126,.7152,.0722)); m=mix(vec3(l),m,1.16); m*=mix(vec3(1.),vec3(1.05,.995,.93),warm); m=mix(m*vec3(.97,.985,1.05),m,smoothstep(.0,.55,l));
        vec2 q=(u-.5)*vec2(min(asp,1.6),1.); float v=length(q); m*=1.-.2*smoothstep(.45,1.05,v);
        if(cold>.01){ float f=n(u*vec2(asp,1.)*9.)*.5+n(u*vec2(asp,1.)*31.)*.3+n(u*vec2(asp,1.)*70.)*.2; float e=smoothstep(.95-cold*.45,1.1,v*1.1+f*.42); m=mix(m,vec3(.86,.93,1.),e*.75*cold); }
        m=pow(clamp(m,0.,1.),vec3(1./2.2)); m+=(h(gl_FragCoord.xy)-.5)/255.; gl_FragColor=vec4(mix(m,vec3(.98,.965,.93),fade),1.); }`,{t:{value:null},b:{value:null},ex:{value:1},bl:{value:.35},cold:{value:0},warm:{value:0},fade:{value:0},asp:{value:1},px:{value:new Ft}}),this.lv=[]}size(t,e){this.w=t,this.h=e;let i={type:Oa,format:Ba},n={...i,depthBuffer:!1};this.main?.dispose(),this.lv.forEach(o=>o.dispose()),this.main=new De(t,e,{...i,samples:this.q.msaa}),this.fin.uniforms.px.value.set(1/t,1/e),this.lv=[];let r=t>>1,a=e>>1;for(let o=0;o<5;o++)this.lv.push(new De(Math.max(2,r),Math.max(2,a),n)),r>>=1,a>>=1;this.fin.uniforms.asp.value=t/e}go(t,e){this.tri.material=t,this.r.setRenderTarget(e),this.r.render(this.s,this.cam)}render(t,e,i,n=null){let r=this.r;r.setRenderTarget(this.main),r.clear(),r.render(t,e);let a=r.autoClear,o=r.shadowMap.autoUpdate;r.autoClear=!1,r.shadowMap.autoUpdate=!1;let l=this.on&&this.glow!==!1;if(l){let c=this.main;this.lv.forEach((u,d)=>{let f=this.down.uniforms;f.t.value=c.texture,f.px.value.set(1/c.width,1/c.height),f.first.value=d?0:1,this.go(this.down,u),c=u});for(let u=this.lv.length-1;u>0;u--){let d=this.up.uniforms;d.t.value=this.lv[u].texture,d.px.value.set(1/this.lv[u].width,1/this.lv[u].height),this.go(this.up,this.lv[u-1])}}let h=this.fin.uniforms;h.t.value=this.main.texture,h.b.value=this.lv[0].texture,h.bl.value=l?.2:0,h.ex.value=i.ex,h.cold.value=i.cold,h.warm.value=i.warm,h.fade.value=i.fade,this.go(this.fin,n),r.setRenderTarget(null),r.autoClear=a,r.shadowMap.autoUpdate=o}};function uo(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ue;l.morphTargetsRelative=o;let h=0;for(let c=0;c<s.length;++c){let u=s[c],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,g,c),h+=g}}if(e){let c=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+c);c+=s[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=Pp(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[c].length;++v)f.push(a[c][v][d]);let g=Pp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function Pp(s){let t,e,i,n=-1,r=0;for(let h=0;h<s.length;++h){let c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new fe(a,e,i),l=0;for(let h=0;h<s.length;++h){let c=s[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=c.count;d<f;d++)for(let g=0;g<e;g++){let v=c.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(c.array,l);l+=c.count*e}return n!==void 0&&(o.gpuType=n),o}var Yr=new $t,Ws=new be,Cn=new P,Nh=new P,Xs=new P(0,1,0),$u=new Li,f_=new P(0,0,1),p_=new be().setFromEuler(new Li(-1.45,Math.PI/2-.12,0,"YXZ")),m_={house_a:[2.2,-1.6,9.6],house_b:[-3.4,-1.2,7.5],house_c:[-1.8,-2,6.8]},Oh=(()=>{let s;return()=>{if(s)return s;let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);for(let n=0;n<=10;n++){let r=n/10;i.addColorStop(r,`rgba(255,255,255,${Math.pow(1-r,2.4)})`)}return e.fillStyle=i,e.fillRect(0,0,128,128),s=new Ea(t)}})(),Uh=class{constructor(t,e){this.scene=t,this.q=e;let i=wn(5),n=[],r=(p,m,_,w)=>n.push({name:p,tint:_,skip:w,m:m.clone()});for(let p of Fe){r(p.m,Yr.compose(Cn.set(p.x,0,p.z),Ws.setFromAxisAngle(Xs,p.rot),Nh.setScalar(1)),{wall:p.wall,accent:p.accent});let m=m_[p.m],[_,w]=xs(p,m[0],m[1]);p.chim={x:_,y:m[2],z:w,t:i()*2}}for(let p of $i)p.y=kt(p.x,p.z)-.06,Yr.compose(Cn.set(p.x,p.y,p.z),Ws.setFromAxisAngle(Xs,p.rot),Nh.setScalar(p.s)),r(p.m,Yr);this.ramps=[];for(let p of so){let m=p.y??kt(p.x,p.z)-.02;if($u.set(0,p.rot,0),p.ramp){let _=Math.sin(p.ramp.rot)*1.5,w=Math.cos(p.ramp.rot)*1.5,M=kt(p.x-_,p.z-w),R=kt(p.x+_,p.z+w);m=(M+R)/2,$u.set(Math.atan((M-R)/3),p.rot,0,"YXZ")}if((p.m==="fence"||p.m==="hedge"||p.m==="bench")&&(m-=.04),p.lie){let w=(kt(p.x+1.6,p.z)-kt(p.x-1.6,p.z))/3.2,M=(kt(p.x,p.z+1.6)-kt(p.x,p.z-1.6))/(2*1.6);Ws.setFromUnitVectors(Xs,new P(-w,1,-M).normalize()).multiply(new be().setFromAxisAngle(Xs,p.rot)),m-=p.lie}else Ws.setFromEuler($u);Yr.compose(Cn.set(p.x,m,p.z),Ws,Nh.setScalar(p.s)),r(p.m,Yr,p.tint),p.mat=n.at(-1).m}this.lamps=oo.map((p,m)=>{let _=kt(p.x,p.z)-.03,w=p.x+Math.cos(p.rot)*.72,M=p.z-Math.sin(p.rot)*.72;r("streetlight",Yr.compose(Cn.set(p.x,_,p.z),Ws.setFromAxisAngle(Xs,p.rot),Nh.setScalar(1)),{},"bulb");let R=new re(new Cs(.125,14,10),new Bn({color:"#8f9aa6"}));R.position.set(w,_+4.14,M),t.add(R);let C=new Rs(new cs({map:Oh(),color:"#ffb765",transparent:!0,opacity:0,blending:xn,depthWrite:!1,fog:!1}));C.scale.setScalar(3.4),C.position.copy(R.position),t.add(C);let y=new re(Fp(w,M,7.5),Np("#ffa34d"));return y.renderOrder=2,t.add(y),{...p,b:R,s:C,d:y,on:0,at:ze+(m===3?0:1.5+m*1.55),x:w,z:M,y:_+4.1}}),this.porch=Fe.map(p=>{let[m,_]=xs(p,p.m==="house_b"?-.35:p.m==="house_c"?5.5:0,p.m==="house_c"?7:9),w=new re(Fp(m,_,5),Np("#ff9c4a"));return w.renderOrder=2,t.add(w),w}),this.pool=Array.from({length:e.lights},()=>{let p=new ka("#ffae5e",0,15,1.7);return t.add(p),p});let a=new wi({color:"#3b332d",roughness:.9}),o=2.62,l=cn,h=[],c=(p,m,_,w)=>{p.translate(m,_,w),h.push(p.index?p.toNonIndexed():p)},u=this.ropeY=p=>{let m=st((It.z0-p)/$s,0,fo),_=Math.min(fo-1,Math.floor(m)),w=m-_;return gt(kt(It.x,It.z0-_*$s),kt(It.x,It.z0-(_+1)*$s),w)+o};for(let p=0;p<=fo;p++){let m=It.z0-p*$s,_=u(m),w=p===0||p===fo;if(p<fo)for(let M of[-l,l]){let R=new P(It.x+M,_,m),C=new P(It.x+M,u(m-$s),m-$s),y=new Mi(.02,.02,R.distanceTo(C),5);y.applyQuaternion(new be().setFromUnitVectors(Xs,C.clone().sub(R).normalize())),c(y,(R.x+C.x)/2,(R.y+C.y)/2,(R.z+C.z)/2)}if(w){let M=new Mi(l-.02,l-.02,.07,22);c(M,It.x,_,m),c(new Mi(.045,.045,.34,8),It.x,_+.14,m);let R=new Pa(l,.02,5,18,Math.PI);R.rotateX(Math.PI/2),p&&R.rotateY(Math.PI),c(R,It.x,_,m)}else for(let M of[-l,l]){let R=new Mi(.085,.085,.05,12);R.rotateZ(Math.PI/2),c(R,It.x+M,_+.105,m),c(new nn(.03,.16,.03),It.x+M+.045,_+.14,m)}}let d=new re(uo(h),a);d.castShadow=!0,t.add(d);let f=new Mi(.024,.024,.5,6);f.rotateZ(Math.PI/2);let g=new Mi(.01,.01,1,4);g.translate(0,.5,0);let v=20;this.bars=new tn(f,new wi({color:"#d8413a",roughness:.6}),v),this.cords=new tn(g,a,v);for(let p of[this.bars,this.cords])p.frustumCulled=!1,t.add(p);this.tow=0,this.hn=v,this.towV=zp,this.seats=Tp.map(p=>{let m=ve("swing_seat"),_=new le;return _.position.set(p.x,kt(-24.2,-21)+p.y-.02,p.z),_.add(m),t.add(_),{...p,g:_,y:_.position.y,a:0,t:i()*6,rider:null}}),this.build(n),this.flock(i)}build(t){let e=new Map,i=0,n=0;for(let l of t){let h=l.name+JSON.stringify(l.tint||0);if(!e.has(h)){let c=bp(l.name),u=[0,1,2,3].slice(0,c?c.length+1:1).map(d=>bn(l.name,l.tint,l.skip,d));u.forEach(d=>{i+=d.attributes.position.count,n+=d.index.count}),e.set(h,{g:u,at:c||[]})}l.k=e.get(h)}let r=this.batch=new wa(t.length,i,n,Yn);for(let l of e.values())l.id=l.g.map(h=>r.addGeometry(h));this.bits=[];for(let l of t){let h=r.addInstance(l.k.id[0]);r.setMatrixAt(h,l.m),l.k.at.length&&this.bits.push({i:h,x:l.m.elements[12],y:l.m.elements[13],z:l.m.elements[14],k:l.k,l:0})}r.sortObjects=!1;let a=r._instanceInfo,o=r.onBeforeShadow;a&&(r.onBeforeShadow=(...l)=>{let h=this.bits,c=r.sortObjects;for(let u of h)a[u.i].geometryIndex=u.k.id[u.l?Math.min(u.l+1,u.k.id.length-1):0];r.sortObjects=!1,o.apply(r,l),r.sortObjects=c;for(let u of h)a[u.i].geometryIndex=u.k.id[u.l]}),r.castShadow=r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.frustumCulled=!1,this.scene.add(r),this.near=this.q.near,this.turn=0}detail(t,e){let i=t.position,n=this.bits,r=this.near;for(let a=e?0:this.turn;a<n.length;a+=e?1:3){let o=n[a],l=Math.hypot(o.x-i.x,o.y-i.y,o.z-i.z)/r,h=o.k.at,c=o.l,u=0;for(;u<h.length&&l>h[u]*(c>u?.95:1.05);)u++;u!==c&&(o.l=u,this.batch.setGeometryIdAt(o.i,o.k.id[u]))}this.turn=(this.turn+1)%3}flock(t){let e=new Map,i=n=>{if(e.has(n))return e.get(n);let r=bn(n),a=r.attributes.position.array,o=r.index.array,l=(u,d)=>{let f=-99;for(let g=0;g<o.length;g+=3){let v=o[g]*3,p=o[g+1]*3,m=o[g+2]*3,_=a[v]-u,w=a[v+2]-d,M=a[p]-u,R=a[p+2]-d,C=a[m]-u,y=a[m+2]-d;if(_>0&&M>0&&C>0||_<0&&M<0&&C<0||w>0&&R>0&&y>0||w<0&&R<0&&y<0)continue;let E=M*y-R*C,L=C*w-y*_,I=_*R-w*M,D=E+L+I;Math.abs(D)<1e-12||E*D<0||L*D<0||I*D<0||(f=Math.max(f,(E*a[v+1]+L*a[p+1]+I*a[m+1])/D))}return f},h=[];for(let u=-11;u<=11;u++)for(let d=-9;d<=9;d++)h.push({x:u*.04,y:l(u*.04,d*.035),z:d*.035});let c=h.sort((u,d)=>d.y-u.y).slice(0,60).find(u=>u.y>0&&[[1,0],[-1,0],[0,1],[0,-1]].every(([d,f])=>Math.abs(l(u.x+d*.018,u.z+f*.018)-u.y)<.03));return e.set(n,c),c};this.perch=[];for(let[n,r,a]of[["fence",-5,37],["fence",5.2,37],["fence",8.2,37],["fence",-51,37],["fence",-44,37],["fence",-30,23],["fence",-17,23],["bench",-5,-2.5],["bench",43.5,-15],["bench",-30.5,-8],["birdhouse",-14,8],["birdhouse",34,9],["birdhouse",10.5,43.5],["birdhouse",-39,42],["goal",62,-42.2],["goal",62,-13.8],["wood",-42,5],["banner",-8,-35]]){let o=so.filter(h=>h.m===n).sort((h,c)=>Vt(h,{x:r,z:a})-Vt(c,{x:r,z:a}))[0],l=o&&i(n);l&&(Cn.set(l.x,l.y,l.z).applyMatrix4(o.mat),this.perch.push({x:Cn.x,y:Cn.y-.004,z:Cn.z,by:null}))}this.birds=t.shuffle(this.perch).slice(0,8).map(n=>{let r=new le,a=new le,o=[1,-1].map(h=>{let c=new le,u=ve("bird_wing");return c.scale.x=h,c.position.set(h*.036,.092,.012),c.add(u),a.add(c),u});a.add(ve("bird")),r.add(a),r.scale.setScalar(1.35),r.rotation.y=t()*Qa,r.position.copy(n),this.scene.add(r);let l={o:r,tilt:a,w:o,at:n,t:t()*3,look:r.rotation.y,fly:null,open:0,ph:0};return n.by=l,l})}bird(t,e,i,n){let r=t.o,a=r.position,o=0,l=0;if(!t.fly){let h=Math.hypot(a.x-i.x,a.z-i.z);if(h<4.2||h<14&&Math.random()<e*.012){let c=this.perch.filter(u=>!u.by&&Math.hypot(u.x-i.x,u.z-i.z)>14).map(u=>[u,Math.hypot(u.x-a.x,u.z-a.z)+Math.random()*25+(Lp(a,u)?70:0)-18*((u.x-a.x)*(a.x-i.x)+(u.z-a.z)*(a.z-i.z))/(Math.hypot(u.x-a.x,u.z-a.z)*h+.1)]).sort((u,d)=>u[1]-d[1])[0]?.[0];if(c){t.at.by=null,t.at=c,c.by=t;let u=a.clone(),d=new P(c.x,c.y,c.z),f=u.distanceTo(d),g=Lp(u,d)?16:2.6+f*.12,v=(d.x-u.x)/f,p=(d.z-u.z)/f;t.fly={c:new Ra(u,new P(u.x+v*f*.22,u.y+g*1.25,u.z+p*f*.22),new P(d.x-v*f*.25,d.y+g,d.z-p*f*.25),d),t:0,d:1+f/8.5},h<30&&n?.("flutter",a)}}else t.t-=e,t.t<0&&(t.t=.6+Math.random()*3,t.look+=(Math.random()-.5)*1.6,t.hop=.16),r.rotation.y=jt(r.rotation.y,t.look,12,e),t.hop=Math.max(0,(t.hop||0)-e),a.y=t.at.y+Math.sin(t.hop/.16*Math.PI)*.03,t.tilt.rotation.x=jt(t.tilt.rotation.x,Math.max(0,Math.sin(t.t*9))*.12,20,e)}if(t.fly){let h=t.fly;h.t=Math.min(1,h.t+e/h.d);let c=gt(h.t,ae(0,1,h.t),.55),u=h.c.getTangent(Math.min(.999,c)),d=Math.hypot(u.x,u.z);h.c.getPoint(c,a);let f=Math.atan2(u.x,u.z),g=ae(.86,1,h.t);d>.04&&(r.rotation.y+=Math.atan2(Math.sin(f-r.rotation.y),Math.cos(f-r.rotation.y))*Math.min(1,e*9)),t.tilt.rotation.x=jt(t.tilt.rotation.x,-Math.asin(st(u.y,-1,1))*.55*(1-g)-g*.5,8,e),l=1;let v=u.y<-.12&&g<.1?ae(-.12,-.3,u.y)*.75:0;t.ph+=e*gt(46,20,v),o=Math.sin(t.ph)*gt(1.05,.16,v)+.18,h.t>=1&&(t.fly=null,t.look=r.rotation.y,t.t=1,a.set(t.at.x,t.at.y,t.at.z))}t.open=jt(t.open,l,l?22:9,e);for(let h of t.w)h.quaternion.copy(p_).slerp(Ws.setFromAxisAngle(f_,o),t.open)}handle(t){let e=It.z0-It.z1,i=Math.PI*cn,n=(t*qu/this.hn+this.tow)%qu,r=this.hd||={},a,o,l=0;if(n<e)a=It.x-cn,o=It.z0-n;else if(n<e+i){let h=(n-e)/cn;a=It.x-Math.cos(h)*cn,o=It.z1-Math.sin(h)*cn,l=-h}else if(n<2*e+i)a=It.x+cn,o=It.z1+(n-e-i),l=Math.PI;else{let h=(n-2*e-i)/cn;a=It.x+Math.cos(h)*cn,o=It.z0+Math.sin(h)*cn,l=Math.PI-h}return r.x=a,r.z=o,r.a=l,r.up=n<e,r.top=this.ropeY(o),r.y=Math.min(r.top-.3,kt(a,st(o+.34,It.z1,It.z0))+.86),r}grab(t){let e=0,i=1e9;for(let n=0;n<this.hn;n++){let r=this.handle(n);if(!r.up)continue;let a=t-r.z,o=a>=-1?a:-a*2.2;o<i&&(i=o,e=n)}return e}update(t,e,i,n,r){let a=0;for(let c of this.lamps){let u=e>c.at?1:0;u&&c.on===0&&(r?.("lamp",c),a++),u?c.on=Math.min(1,c.on+t*1.6):c.on=0;let d=c.on<1&&c.on>0?Math.sin(c.on*47)>-.2?c.on:.12:c.on;c.f=d,c.b.material.color.setRGB(gt(.35,2.3,d),gt(.38,1.6,d),gt(.42,.85,d)),c.s.material.opacity=d*.34,c.d.material.opacity=d*.42,c.d.visible=c.s.visible=d>0}let o=st((e-985)/30);for(let c of this.porch)c.visible=o>0,c.material.opacity=o*.34;let l=this.lamps.filter(c=>c.on>0).sort((c,u)=>Vt(c,i)-Vt(u,i)),h=l.length>0;this.pool.forEach((c,u)=>{c.visible=h;let d=l[u];d?(c.position.set(d.x,d.y-.3,d.z),c.intensity=d.f*26*st((40-Vt(d,i))/12)):c.intensity=0}),this.tow=(this.tow+t*zp)%qu;for(let c=0;c<this.hn;c++){let u=this.handle(c);Fh.compose(Cn.set(u.x,u.y,u.z),kp.setFromAxisAngle(Xs,u.a),Dp.set(1,1,1)),this.bars.setMatrixAt(c,Fh),Fh.compose(Cn,kp,Dp.set(1,Math.max(.1,u.top-u.y),1)),this.cords.setMatrixAt(c,Fh)}this.bars.instanceMatrix.needsUpdate=this.cords.instanceMatrix.needsUpdate=!0;for(let c of this.seats)c.t+=t,c.rider||(c.a+=(Math.sin(c.t*1.7)*.05-c.a)*Math.min(1,t*2)),c.g.rotation.x=c.a;for(let c of Fe){let u=c.chim;Vt(u,i)>90||(u.t-=t,u.t<0&&(u.t=.34,n.add(u.x,u.y,u.z,.25+Math.random()*.2,.75,.1,.7,5.5,{col:[.86,.88,.93],a:.34,g:-.06,grow:.34})))}for(let c of this.birds)this.bird(c,t,i,r)}},Lp=(s,t)=>{for(let e=1;e<24;e++){let i=gt(s.x,t.x,e/24),n=gt(s.z,t.z,e/24);if(qr.some(r=>i>r.x0-.7&&i<r.x1+.7&&n>r.z0-1&&n<r.z1+1))return!0}return!1},cn=.5,$s=24.4,fo=Math.round((It.z0-It.z1)/$s),qu=2*(It.z0-It.z1)+2*Math.PI*cn,zp=6.5,Fh=new $t,kp=new be,Dp=new P,Np=s=>new Bn({map:Oh(),color:s,transparent:!0,opacity:0,blending:xn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});function Fp(s,t,e,i=16){let n=[],r=[],a=[];for(let l=0;l<=i;l++)for(let h=0;h<=i;h++){let c=s+(h/i*2-1)*e,u=t+(l/i*2-1)*e;if(n.push(c,kt(c,u)+.05,u),r.push(h/i,l/i),h<i&&l<i){let d=l*(i+1)+h;a.push(d,d+i+1,d+1,d+1,d+i+1,d+i+2)}}let o=new ue;return o.setAttribute("position",new ne(n,3)),o.setAttribute("uv",new ne(r,2)),o.setIndex(a),o}var g_={KeyE:"use",Enter:"use",KeyR:"roll",KeyF:"sled",KeyX:"angel",KeyC:"drink",Tab:"bag",KeyB:"bag",Space:"jump",KeyV:"scoop",Escape:"pause",KeyP:"pause",Digit1:"n1",Digit2:"n2",Digit3:"n3",Digit4:"n4",Digit5:"n5",KeyH:"help"},Bh=class{constructor(t,e){this.cv=t,this.keys=new Set,this.hit=new Set,this.fire=!1,this.fireQ=!1,this.lx=this.ly=0,this.locked=!1,this.want=!1,this.asking=!1,this.noLock=!1,this.playing=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.stick=null,this.sx=this.sy=0,this.pad={},this.drag=null,this.last="keys",addEventListener("keydown",r=>{if(/INPUT|SELECT|TEXTAREA/.test(r.target.tagName)||r.ctrlKey||r.metaKey||r.altKey)return;let a=g_[r.code];(a==="bag"||a==="jump"||a?.[0]==="n"||/^Arrow/.test(r.code))&&(this.playing||a==="bag")&&r.preventDefault(),!r.repeat&&(this.last="keys",this.keys.add(r.code),a&&!(r.target.tagName==="BUTTON"&&(r.code==="Enter"||r.code==="Space"))&&this.hit.add(a),r.code==="KeyQ"&&this.playing&&(this.fireQ=!0))}),addEventListener("keyup",r=>{this.keys.delete(r.code),r.code==="KeyQ"&&(this.fireQ=!1)}),addEventListener("blur",()=>{this.keys.clear(),this.fire=this.fireQ=!1}),document.addEventListener("pointerlockchange",()=>{let r=document.pointerLockElement===t,a=this.locked;this.locked=r,this.asking=!1,this.fire=!1,r&&(this.fails=0,this.ever=!0),r&&!this.want?document.exitPointerLock():a&&!r&&this.want&&(this.freeing?(this.freeing=!1,this.sync()):(this.want=!1,this.playing&&this.hit.add("pause"))),r||(this.freeing=!1)}),document.addEventListener("pointerlockerror",()=>this.refused()),t.addEventListener("mousedown",r=>{if(!(this.touch||!this.playing)){if(this.locked){r.button===0&&(this.fire=!0);return}this.noLock?(this.drag={x:r.clientX,y:r.clientY},r.button===0&&r.shiftKey&&(this.fire=!0)):this.grab()}}),addEventListener("mouseup",()=>{this.fire=!1,this.drag=null}),t.addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("mousemove",r=>{this.locked?this.look(st(r.movementX,-160,160),st(r.movementY,-160,160)):this.drag&&(this.look(r.clientX-this.drag.x,r.clientY-this.drag.y),this.drag={x:r.clientX,y:r.clientY})}),this.wheel=0,t.addEventListener("wheel",r=>{this.wheel+=Math.sign(r.deltaY),r.preventDefault()},{passive:!1}),addEventListener("touchstart",()=>{this.touch||(this.touch=!0,e.classList.add("touch"))},{once:!0,passive:!0});let i=new Map;t.addEventListener("touchstart",r=>{for(let a of r.changedTouches)a.clientX<innerWidth*.42&&!this.stick&&this.playing?(this.stick={id:a.identifier,x:a.clientX,y:a.clientY},this.onstick?.(this.stick,0,0)):i.set(a.identifier,{x:a.clientX,y:a.clientY});r.preventDefault()},{passive:!1}),t.addEventListener("touchmove",r=>{for(let a of r.changedTouches)if(this.stick?.id===a.identifier){let o=(a.clientX-this.stick.x)/52,l=(a.clientY-this.stick.y)/52,h=Math.hypot(o,l);h>1&&(o/=h,l/=h),this.sx=o,this.sy=l,this.onstick?.(this.stick,o,l)}else{let o=i.get(a.identifier);o&&(this.look((a.clientX-o.x)*2.1,(a.clientY-o.y)*2.1),o.x=a.clientX,o.y=a.clientY)}r.preventDefault()},{passive:!1});let n=r=>{for(let a of r.changedTouches)this.stick?.id===a.identifier&&(this.stick=null,this.sx=this.sy=0,this.onstick?.(null)),i.delete(a.identifier)};t.addEventListener("touchend",n),t.addEventListener("touchcancel",n)}look(t,e){let i=.0023*rt.sens;this.lx+=t*i,this.ly+=e*i*(rt.invert?-1:1)}grab(){this.touch||this.noLock||(this.want=!0,queueMicrotask(()=>this.sync()))}free(){this.want=!1,this.sync(),this.fire=this.fireQ=!1,this.drag=null,this.keys.clear()}sync(){let t=document.pointerLockElement===this.cv;if(!this.want){t&&(this.freeing=!0,document.exitPointerLock());return}if(!(t||this.asking||this.freeing||this.noLock)){if(!this.cv.requestPointerLock){this.noLock=!0;return}this.asking=!0,this.asked=performance.now();try{this.cv.requestPointerLock()?.catch?.(()=>this.refused())}catch{this.refused()}}}refused(){if(this.asking){if(this.asking=!1,this.fails=(this.fails||0)+1,this.fails>5&&!this.ever){this.noLock=!0;return}this.fails<4&&setTimeout(()=>this.sync(),450*this.fails)}}get loose(){return this.playing&&!this.touch&&!this.noLock&&!this.locked&&this.last!=="pad"&&performance.now()-(this.asked||0)>900}press(t){this.hit.add(t)}took(t){let e=this.hit.has(t);return this.hit.delete(t),e}poll(){this.locked&&!this.want&&!this.freeing&&this.sync();let t=c=>this.keys.has(c)?1:0,e=t("KeyD")+t("ArrowRight")-t("KeyA")-t("ArrowLeft"),i=t("KeyW")+t("ArrowUp")-t("KeyS")-t("ArrowDown"),n=t("ShiftLeft")||t("ShiftRight"),r=n;rt.run==="always"?r=n?0:1:rt.run==="tap"&&(n&&!this.shWas&&(this.runOn=!this.runOn),!e&&!i&&(this.runOn=!1),r=this.runOn?1:0),this.shWas=n,this.stick&&(e=this.sx,i=-this.sy,r=Math.hypot(e,i)>.93?1:0);let a=!1,o=navigator.getGamepads?.()?.[0];if(o&&o.connected){let c=g=>Math.abs(g)<.18?0:g,u=c(o.axes[0]||0),d=c(o.axes[1]||0);(u||d)&&(e=u,i=-d,this.last="pad"),this.lx+=c(o.axes[2]||0)*.045*rt.sens,this.ly+=c(o.axes[3]||0)*.03*rt.sens*(rt.invert?-1:1);let f={0:"use",1:"sled",2:"roll",3:"bag",4:"drink",5:"scoop",8:"bag",9:"pause",12:"angel"};o.buttons.forEach((g,v)=>{g.pressed&&!this.pad[v]&&(this.last="pad",f[v]&&this.hit.add(f[v])),this.pad[v]=g.pressed}),o.buttons[10]?.pressed&&(r=1),a=(o.buttons[7]?.value||0)>.3,o.buttons[6]?.pressed&&!this.pj&&this.hit.add("jump"),this.pj=o.buttons[6]?.pressed}let l=Math.hypot(e,i);l>1&&(e/=l,i/=l),this.mx=e,this.my=i,this.run=!!r,this.trigger=this.fire||this.fireQ||a;let h={lx:this.lx,ly:this.ly,wheel:this.wheel};return this.lx=this.ly=this.wheel=0,h}clear(){this.hit.clear()}};var Up=(s,t,e)=>"#"+new wt(s).lerp(new wt(t),e).getHexString(),x_=s=>({jacket:s.jacket,trim:s.trim||"#fff1d6",pants:s.pants,mitten:s.mitten,hat:s.hat,hair:s.hair,skin:s.skin,scarf:s.scarf,boot:s.boot||"#6d4b3a",nose:Up(s.skin,"#e0584a",.34),cheek:Up(s.skin,"#ef6f62",.42)}),Zu={hy:0,lean:0,twist:0,tilt:0,hx:0,hz:0,hr:0,aRx:0,aRz:0,eR:-.25,aLx:0,aLz:0,eL:-.25,tR:0,kR:0,tL:0,kL:0,sR:0,sL:0,lay:0,roll:0,by:0},y_=Object.keys(Zu),Yu,Zr=class{constructor(t,e){this.o=new le,this.body=new le,this.spine=new le,this.o.add(this.body),this.body.add(this.spine),this.j={...Zu},this.ph=0,this.t=Math.random()*9,this.act="idle",this.at=0,this.k=0,this.face="smile",this.blink=2,this.scale=t.tall||1,this.o.scale.setScalar(this.scale),this.adult=this.scale>1.2,this.splats=[],this.dress(t),e?.add(this.o)}dress(t){this.look=t;let e=x_(t),i=(h,c,u,d,f)=>(h.position.set(u,d,f),c.add(h),h);for(let h of[this.body,this.spine])for(let c of[...h.children])c!==this.spine&&h.remove(c);let n=h=>new le;this.parts=[],this.lv=0;let r=h=>{let c=ve(h(0));return c.userData.g=[c.geometry],c.userData.f=h,this.parts.push(c),c},a=new $t().makeTranslation(0,.375,0);i(r(h=>Fu([[bn(this.adult?"adult_torso":"kid_torso",e,void 0,h)],[bn("scarf_ring",e,void 0,h),a]])),this.spine,0,.03,0);let o=["kid_head","kid_brows","kid_cheeks",t.hd,t.cap,...t.x||[]].filter(Boolean);this.head=i(new le,this.spine,0,.4,0),this.head.add(r(h=>Fu(o.map(c=>[bn(c,e,void 0,Mp(c)?h:0)])))),this.eyes=ve("kid_eyes",e,{cast:!1}),this.smile=ve("kid_smile",e,{cast:!1}),this.open=ve("kid_open",e,{cast:!1}),this.head.add(this.eyes,this.smile,this.open),this.tail=i(ve("scarf_tail",e),this.spine,.06,.39,.17);let l=(h,c,u,d,f,g)=>{let v=i(n(),u,d,f,0);v.add(r(m=>bn(h,e,void 0,m)));let p=i(n(),v,0,-g,0);return p.add(r(m=>bn(c,e,void 0,m))),[v,p]};[this.aR,this.fR]=l("kid_upperarm","kid_forearm",this.spine,-.2,.3,.18),[this.aL,this.fL]=l("kid_upperarm","kid_forearm",this.spine,.2,.3,.18),[this.tR,this.kR]=l("kid_thigh","kid_shin",this.body,-.095,-.02,.21),[this.tL,this.kL]=l("kid_thigh","kid_shin",this.body,.095,-.02,.21),this.handR=i(n(),this.fR,0,-.22,.03),this.handL=i(n(),this.fL,0,-.22,.03),Yu||=ms(7,2),this.held=ve(Yu),this.held.scale.setScalar(.075),this.held.position.set(0,-.03,.03),this.held.visible=!1,this.handR.add(this.held),this.splats.forEach(h=>this.spine.add(h.m))}detail(t){if(t!==this.lv){this.lv=t;for(let e of this.parts)e.geometry=e.userData.g[t]||=e.userData.f(t)}}far(t){this.isFar===t&&this.farOf===this.head||(this.isFar=t,this.farOf=this.head,this.o.traverse(e=>{e.isMesh&&(e.userData.cast??=e.castShadow,e.castShadow=e.userData.cast&&!t)}),this.eyes.layers.mask=this.open.layers.mask=this.smile.layers.mask=this.tail.layers.mask=t?0:1)}do(t,e=0){this.act!==t&&(this.act=t,this.at=0),this.k=e}splat(t=!0){let e=ve(Yu);e.scale.set(.1+Math.random()*.05,.1+Math.random()*.05,.035),e.position.set((Math.random()-.5)*.2,.12+Math.random()*.2,t?.2:-.2),this.spine.add(e),this.splats.push({m:e,t:14}),this.splats.length>5&&this.spine.remove(this.splats.shift().m)}update(t,e=0,i={}){this.t+=t,this.at+=t;let n=this.t,r=this.at,a={...Zu},o=this.act,l=ae(2.6,5.5,e),h=12,c=()=>{this.ph+=e*t*gt(3.9,2.75,l);let v=Math.sin(this.ph),p=Math.cos(this.ph),m=st(e/2.4)*gt(.55,.95,l);a.tR=-v*m,a.tL=v*m,a.kR=Math.max(0,p)*m*1.25+.08,a.kL=Math.max(0,-p)*m*1.25+.08,a.aRx=v*m*.95,a.aLx=-v*m*.95,a.eR=a.eL=-.3-l*.85,a.aRz=-.16-l*.1,a.aLz=.16+l*.1,a.hy=-.015+Math.abs(p)*.035*m,a.lean=.05+l*.16,a.twist=v*.12*m,a.tilt=v*.03,a.hx=-l*.08};switch(e>.15&&!["sled","tow","angel","tumble","swing","sit","stop","slide","air"].includes(o)?(c(),h=22):(a.hy=Math.sin(n*1.9)*.006,a.aRz=-.15+Math.sin(n*1.9)*.015,a.aLz=.15-Math.sin(n*1.9)*.015,a.hz=Math.sin(n*.6)*.12,a.hr=Math.sin(n*.43)*.04,a.lean=.02),o){case"push":a.lean=.42,a.aRx=a.aLx=-1.5+Math.sin(this.ph)*.06,a.eR=a.eL=-.1,a.aRz=.08,a.aLz=-.08,a.hx=-.25;break;case"charge":{let v=this.k;a.twist=-.55*v,a.aRx=gt(-.4,1.05,v),a.aRz=-.75*v-.1,a.eR=-1.25,a.aLx=-1.25*v,a.aLz=.12,a.lean+=-.1*v,a.hz=.4*v;break}case"throw":{let v=st(r/.2);a.twist=gt(-.5,.5,v),a.aRx=gt(-2.6,-.7,v),a.aRz=-.2,a.eR=gt(-.8,-.05,v),a.aLx=.4,a.lean=.1+.2*v,h=34,r>.32&&this.do("idle");break}case"scoop":{let v=Math.sin(st(r/.55)*Math.PI);a.lean=.95*v,a.hy=-.15*v,a.tR=a.tL=-.75*v,a.kR=a.kL=1.3*v,a.aRx=a.aLx=-1.1*v,a.eR=a.eL=-.3,a.aRz=.1,a.aLz=-.1,h=20,r>.55&&this.do("idle");break}case"sled":a.by=-.2,a.tR=a.tL=-1.48,a.sR=-.1,a.sL=.1,a.kR=a.kL=.3,a.lean=-.12+this.k*.25,a.roll=-(i.turn||0)*.28,a.aRx=a.aLx=-.95,a.eR=a.eL=-.25,a.aRz=-.06,a.aLz=.06,a.hx=.05;break;case"air":a.by=-.2,a.tR=a.tL=-1.2,a.kR=a.kL=.5,a.lean=-.2,a.aRx=a.aLx=-2.7+Math.sin(n*9)*.12,a.aRz=-.5,a.aLz=.5,a.eR=a.eL=-.1;break;case"slide":a.by=-.2,a.tR=a.tL=-1.3,a.kR=a.kL=.1,a.lean=-.35,a.aRx=a.aLx=-2.8,a.aRz=-.45,a.aLz=.45,a.eR=a.eL=0;break;case"tow":a.lean=-.14,a.aRx=a.aLx=-1.45,a.eR=a.eL=-.2,a.aRz=.12,a.aLz=-.12,a.tR=a.tL=-.18,a.kR=a.kL=.12,a.hy=Math.sin(n*7)*.008;break;case"swing":a.by=-.04,a.tR=a.tL=-1.45+this.k*.25,a.kR=a.kL=.8-this.k*.9,a.lean=-this.k*.3,a.aRx=a.aLx=-1.7,a.aRz=-.1,a.aLz=.1,a.eR=a.eL=-1;break;case"sit":a.by=-.04,a.tR=a.tL=-1.45,a.kR=1.3+Math.sin(n*2)*.12,a.kL=1.3-Math.sin(n*2)*.12,a.aRx=a.aLx=-.5,a.eR=a.eL=-.6;break;case"angel":{let v=Math.sin(r*5.2)*.5+.5,p=ae(0,.35,r);a.lay=p,a.aRz=-.3-v*1.35*p,a.aLz=.3+v*1.35*p,a.sR=-.05-v*.38*p,a.sL=.05+v*.38*p,a.eR=a.eL=0,a.hx=-.1,h=18;break}case"tumble":{let v=ae(0,.16,r)*(1-ae(1.15,1.6,r));a.lay=v,a.aRz=-1.3*v,a.aLz=1.2*v,a.tR=-.35*v,a.kR=.5*v,a.sL=.3*v,a.hy=-.04,h=26,r>1.65&&this.do("idle");break}case"spin":{a.lay=.95,a.aRz=-1.4,a.aLz=1.4;break}case"shovel":{let v=Math.sin(this.ph*.9+r*6)*.5+.5;a.lean=.42,a.aRx=-1.05-v*.25,a.aLx=-.75-v*.25,a.aRz=.2,a.aLz=-.25,a.eR=-.35,a.eL=-.5,a.twist=.15;break}case"wave":a.aRx=-2.75,a.aRz=-.35,a.eR=-.3+Math.sin(n*11)*.45,a.hr=.1;break;case"cheer":a.aRx=a.aLx=-2.8,a.aRz=-.3+Math.sin(n*12)*.12,a.aLz=.3-Math.sin(n*12)*.12,a.eR=a.eL=-.2,a.hy=Math.abs(Math.sin(n*8))*.13,a.tR=a.tL=-.1;break;case"laugh":a.lean=.3+Math.sin(n*14)*.05,a.aRx=a.aLx=-.75,a.aRz=.35,a.aLz=-.35,a.eR=a.eL=-1.5,a.hx=-.2;break;case"talk":a.aRx=-.6+Math.sin(n*5)*.25,a.eR=-1.1+Math.sin(n*4.1)*.25,a.aRz=-.25,a.hx=Math.sin(n*6)*.05,a.hr=Math.sin(n*2.3)*.07;break;case"build":a.lean=.45+Math.sin(n*5)*.06,a.aRx=-1.2+Math.sin(n*5)*.3,a.aLx=-1.2-Math.sin(n*5)*.3,a.eR=a.eL=-.5,a.tR=a.tL=-.25,a.kR=a.kL=.45,a.hy=-.04;break;case"duck":a.hy=-.15,a.tR=-1.25,a.kR=1.7,a.tL=-.55,a.kL=1.9,a.lean=.5,a.aRx=-.8,a.aLx=-.6,a.hx=-.3;break;case"drink":{let v=ae(0,.3,r)*(1-ae(1.3,1.6,r));a.aRx=gt(0,-1.35,v),a.eR=gt(-.25,-1.65,v),a.aRz=.3*v,a.hx=-.22*v,r>1.65&&this.do("idle");break}case"shiver":a.aRx=a.aLx=-.75,a.aRz=.45,a.aLz=-.45,a.eR=a.eL=-1.7,a.tilt=Math.sin(n*45)*.018,a.lean=.14;break;case"stop":a.lean=-.1;break;case"hockey":a.lean=.34,a.twist=-.75*this.k,a.aRx=-.8,a.aLx=-1+this.k*.3,a.aRz=.28,a.aLz=-.4,a.eR=-.3,a.eL=-.5,a.tR-=.22,a.tL-=.22,a.kR=Math.max(a.kR,.5),a.kL=Math.max(a.kL,.5),a.hy=-.05,a.hx=-.22,h=16;break}i.jump&&(a.tR=-.7,a.kR=1.1,a.tL=.15,a.kL=.5,a.aRz=-.8,a.aLz=.8,a.aRx=-.4,a.aLx=-.4),i.look!==void 0&&(a.hz=st(i.look,-.9,.9)),i.up&&(a.hx=-.6,a.aRz=-.35,a.aLz=.35);let u=this.j,d=1-Math.exp(-h*t);for(let v of y_)u[v]+=(a[v]-u[v])*d;this.body.position.set(0,.47+u.hy+u.by-u.lay*.3,0),this.body.rotation.set(-u.lay*1.5,0,u.roll),this.spine.rotation.set(u.lean,u.twist,u.tilt),this.head.rotation.set(u.hx-u.lean*.55,u.hz-u.twist*.6,u.hr),this.aR.rotation.set(u.aRx,0,u.aRz),this.aL.rotation.set(u.aLx,0,u.aLz),this.fR.rotation.x=u.eR,this.fL.rotation.x=u.eL,this.tR.rotation.set(u.tR,0,u.sR),this.tL.rotation.set(u.tL,0,u.sL),this.kR.rotation.x=u.kR,this.kL.rotation.x=u.kL,this.tail.rotation.set(-u.lean*.8-st(e*.05,0,.35)*(.7+.3*Math.sin(n*9)),0,Math.sin(n*2.2)*.07+u.twist*.3),this.blink-=t,this.blink<0&&(this.blink=1.5+Math.random()*4);let f=this.blink<.12?.12:1;this.eyes.scale.y=f,this.eyes.position.y=.227*(1-f);let g=this.face==="open"||i.up||this.face==="talk"&&Math.sin(n*17)+Math.sin(n*11.3)>.1||["cheer","air","slide","laugh","tumble","angel"].includes(o);this.open.visible=g,this.smile.visible=!g;for(let v=this.splats.length-1;v>=0;v--){let p=this.splats[v];p.t-=t,p.t<3&&p.m.scale.multiplyScalar(1-t*.6),p.t<=0&&(this.spine.remove(p.m),this.splats.splice(v,1))}return Math.sin(this.ph)}},Hh=class{constructor(t){this.o=new le,this.b=new le,this.b.position.y=.33,this.o.add(this.b);let e=(i,n,r,a,o)=>{let l=new le;return l.position.set(r,a,o),l.add(ve(i)),n.add(l),l};e("dog_body",this.b,0,0,0),this.h=e("dog_head",this.b,0,.16,.27),this.e=[-1,1].map(i=>e("dog_ear",this.h,i*.1,.13,.02)),this.l=[[-.07,.15],[.07,.15],[-.07,-.16],[.07,-.16]].map(([i,n])=>e("dog_leg",this.b,i,-.1,n)),this.tl=e("dog_tail",this.b,0,.07,-.2),this.o.scale.setScalar(1.15),this.ph=0,this.t=0,this.mode="",t.add(this.o),this.dy=0}update(t,e){this.t+=t,this.ph+=e*t*4.2;let i=this.t,n=Math.sin(this.ph),r=st(e/2.5)*.75,a=ae(3.5,6,e),o=Math.sin(this.ph+gt(Math.PI,.7,a));this.l[0].rotation.x=n*r,this.l[1].rotation.x=o*r,this.l[2].rotation.x=gt(o,-n,a)*r,this.l[3].rotation.x=gt(n,-o,a)*r;let l=this.mode==="sit"?1:0,h=this.mode==="dig"?1:0;this.dy+=((l?-.06:0)+Math.abs(n)*.05*r-this.dy)*Math.min(1,t*14),this.b.position.y=.33+this.dy,this.b.rotation.x+=((l?-.5:h?.42:0)+n*.09*a-this.b.rotation.x)*Math.min(1,t*10),l&&(this.l[2].rotation.x=this.l[3].rotation.x=-1,this.l[0].rotation.x=this.l[1].rotation.x=.5),h&&(this.l[0].rotation.x=Math.sin(i*22)*.8,this.l[1].rotation.x=-Math.sin(i*22)*.8),this.h.rotation.set(l*.42+h*.5-a*.15+Math.sin(i*2)*.04,Math.sin(i*.8)*.25*(1-h),Math.sin(i*.5)*.08),this.tl.rotation.z=Math.sin(i*(e>1||l?15:8))*.5,this.e.forEach((c,u)=>{c.rotation.z=(u?1:-1)*(.12+Math.abs(n)*r*.5)})}};var Gh=["hat","eyes","nose","mouth","neck","buttons","arms"],Ue={bucket:{n:"Tin bucket",slot:["hat"],set:"classic"},tophat:{n:"Top hat",slot:["hat"],set:"gent"},sunhat:{n:"Straw sun hat",slot:["hat"],set:"beach"},crown:{n:"Dress-up crown",slot:["hat"],set:"jester"},beanie:{n:"Team beanie",slot:["hat"],set:"captain"},cowboy:{n:"Cowboy hat",slot:["hat"],set:"west"},coal:{n:"Lumps of coal",slot:["eyes","mouth","buttons"],set:"classic"},button:{n:"Big buttons",slot:["eyes","buttons"],set:"west"},sunglasses:{n:"Sunglasses",slot:["eyes"],set:"beach"},goggles:{n:"Ski goggles",slot:["eyes"],set:"captain"},carrot:{n:"Carrot",slot:["nose"],set:"classic"},bulb:{n:"Red light bulb",slot:["nose"],set:"jester"},pinecone:{n:"Pinecone",slot:["nose"],set:"west"},pebbles:{n:"Creek pebbles",slot:["mouth"],set:"west"},licorice:{n:"Licorice rope",slot:["mouth"],set:"jester"},harmonica:{n:"Harmonica",slot:["mouth"],set:"gent"},scarf:{n:"Striped scarf",slot:["neck"],set:"classic"},bowtie:{n:"Bow tie",slot:["neck"],set:"gent"},lei:{n:"Paper flower lei",slot:["neck"],set:"beach"},medal:{n:"Gold medal",slot:["neck"],set:"captain"},brass:{n:"Brass buttons",slot:["buttons"],set:"gent"},peppermint:{n:"Peppermints",slot:["buttons"],set:"jester"},sticks:{n:"Two good sticks",slot:["arms"],set:"classic"},rackets:{n:"Badminton rackets",slot:["arms"],set:"beach"},hockey:{n:"Hockey sticks",slot:["arms"],set:"captain"}},In={classic:"Storybook Classic",gent:"Distinguished Gentleman",beach:"Beach Day",jester:"Court Jester",captain:"Team Captain",west:"Old West"},v_=s=>Object.values(Ue).filter(t=>t.set===s).length,ys={marsh:{n:"Marshmallows"},cane:{n:"Candy cane"},cinnamon:{n:"Cinnamon"}},jn={tray:{n:"Lunch tray",pull:1,grip:1.5,drag:.052},saucer:{n:"Flying saucer",pull:1.08,grip:.95,drag:.036},runner:{n:"Runner sled",pull:1.12,grip:2.9,drag:.026}},Op=["sticks","sticks","sticks","coal","coal","coal","carrot","carrot","carrot","pebbles","pebbles","pinecone","pinecone","bucket","scarf","cane","cane","cane","marsh","marsh","cinnamon"],Bp=["sunhat","button","licorice"],Hp=["crown","rackets","bulb","beanie","lei"],Gp=["brass","cowboy","bowtie","cinnamon","harmonica","peppermint","coal"];function Vp(s,t){let e=s.reduce((u,d)=>u+d*2*.86,0),i=Math.round(Math.min(32,e*13)),n=Object.entries(t).filter(([,u])=>u),r=n.length*7,a={};for(let[,u]of n)a[Ue[u].set]=(a[Ue[u].set]||0)+1;let o=null,l=0;for(let[u,d]of Object.entries(a)){let f=v_(u),g=d>=Math.min(f,4)?30:d===3?12:0;g>l&&(l=g,o=d>=Math.min(f,4)?u:o)}let h=s.length>=3?8:s.length===2?3:0,c=i+r+l+h;return{total:c,size:i,dress:r,bonus:l,stack:h,set:o,stars:c>=96?3:c>=66?2:c>=34?1:0}}var Jr=(s,t)=>({look:s,...t}),qs={theo:Jr({jacket:"#3f8f6b",pants:"#4a4a63",trim:"#f2ead6",mitten:"#e0a33c",skin:"#c98e63",hair:"#33221c",hat:"#e0a33c",scarf:"#c9503f",cap:"hat_flap",hd:"hair_short",x:["specs"]},{n:"Theo",fav:"marsh",voice:1,offers:{harmonica:4,cowboy:5,marsh:2,hockey:6},hi:["No school! I checked the radio twice, just to be sure.","I have been keeping a list of every good stick I see. This block is full of them.","If you roll a snowball on fresh snow it grows faster. I tested it."],noon:["My glasses keep fogging up. I can see you, mostly.","Waffles digs where the good stuff is. Follow that dog."],late:["The light is going all orange. That means an hour, maybe less.","Best day. I mean it. Top three, at least."],love:"Marshmallows! The tiny ones! You remembered.",hit:["Hey! My glasses!","Okay. Okay! It is ON."]}),priya:Jr({jacket:"#e07a3f",pants:"#394b6b",trim:"#ffe9c9",mitten:"#3a7d8c",skin:"#a56a45",hair:"#1f1719",hat:"#3a7d8c",scarf:"#f0c565",cap:"hat_muffs",hd:"hair_pony"},{n:"Priya",fav:"cinnamon",voice:1.08,offers:{saucer:7,brass:4,goggles:5,cinnamon:2},hi:["I waxed a flying saucer with a birthday candle. It is frighteningly fast.","Less drag, more speed. That is the whole secret of sledding.","Lean early, not late. The hill does the rest."],noon:["Scoop, pack, throw a little high. Gravity is on your side.",'I am calculating the perfect ramp angle. It is "steeper".'],late:["One more run? There is always time for one more run.","If the sun is behind the trees, we have about twenty minutes."],love:"Cinnamon. You are a person of science.",hit:["Noted. Returning fire.","Direct hit! Good arc, honestly."]}),marcus:Jr({jacket:"#3d63b0",pants:"#2c3350",trim:"#f4f1ea",mitten:"#d8413a",skin:"#7d4c33",hair:"#1c1416",hat:"#d8413a",scarf:"#f4f1ea",cap:"hat_stripe",hd:"hair_short"},{n:"Marcus",fav:"cane",voice:.92,offers:{beanie:4,hockey:5,coal:2,medal:9},hi:["Snow forts at noon. Everybody is coming. You are coming.","We built both forts before breakfast. They are PERFECT.","Aim for the hat. Nobody guards the hat."],noon:["Duck behind the wall, then pop up and throw. Never stand still.","Ready for a rematch whenever you are."],late:["Great arm today. I will need it on my team next time.","We should leave one fort standing. For history."],love:"A candy cane stirrer? Okay, that is classy.",hit:["You have made a powerful enemy!","Ha! Finally, somebody who throws back!"]}),june:Jr({jacket:"#f0c64a",pants:"#6b4a6e",trim:"#fffaf0",mitten:"#7a5bb0",skin:"#f2c6a0",hair:"#b0562f",hat:"#7a5bb0",scarf:"#ef8fa0",cap:"hat_pom",hd:"hair_braids"},{n:"June",fav:"marsh",voice:1.2,offers:{button:3,bowtie:4,lei:4,pebbles:2,peppermint:4},hi:["I trade for buttons. I have forty-one buttons. Do you want to see all of them?","Something shiny is stuck up in a tree. I threw my hat at it. Now my hat knows the tree.","Snow angels work best if you fall down like you mean it."],noon:["If you see anything sparkly, it was mine first. Unless you want to trade.","I put a button on every snowman on our street. They know me."],late:["Look, our tracks go everywhere now. You can see the whole day.","I do not want it to get dark. Do you?"],love:"It has MARSHMALLOWS in it. I am never moving away.",hit:["Rude! Very good throw, but rude!","Eep!"]}),oskar:Jr({jacket:"#8a3f4d",pants:"#33424a",trim:"#f0dfc0",mitten:"#f0dfc0",skin:"#f0c09c",hair:"#d8a75a",hat:"#8a3f4d",scarf:"#3f7f8c",cap:"hat_hood",hd:null},{n:"Oskar",fav:"cinnamon",voice:.86,offers:{runner:10,rackets:4,scarf:2,pinecone:2},hi:["That is my hill. Well. It is everybody's hill. But I know it best.","The rope tow is by the trees at the bottom. Grab on and it takes you up.","Stay in the groove through the flags. The groove is fast."],noon:["I race at two o'clock. Or whenever somebody is brave.","My runner sled was my grandpa's. It does not lose."],late:["Last run of the day is always the best one.","You can hear the whole street from up top when it gets quiet."],love:"Cinnamon, like at my grandma's. Thank you.",hit:["Hmm. I will remember that.","Big mistake! Fun mistake, but big!"]}),bea:Jr({jacket:"#7c5aa6",pants:"#3a3550",trim:"#ffd9e3",mitten:"#ffd9e3",skin:"#8e5a3c",hair:"#2a1b1c",hat:"#ef8fa0",scarf:"#ffd9e3",cap:"hat_muffs",hd:"hair_curly"},{n:"Bea",fav:"cane",voice:1.14,offers:{sunglasses:4,peppermint:3,licorice:3,sunhat:4},hi:["Mr. Alder judges the snowmen at four. I have won twice. No pressure.","An outfit should go together. A crown with rackets? Please.","Three balls, biggest at the bottom. Do not let anyone tell you two is enough."],noon:["Do not look at mine yet. It is not finished. Okay, you can look a little.","A good snowman has a name. What is yours called?"],late:["May the best snowman win. Which is mine. Probably.","I will be sad when they melt. But that is what makes them fancy."],love:"A candy cane! You have taste after all.",hit:["This jacket is NEW!","You threw that at an ARTIST!"]})},Wp={mom:{n:"Mom",voice:1.02,look:{jacket:"#4d7d8f",pants:"#3a3f55",trim:"#f2ead6",mitten:"#c9503f",skin:"#eab78f",hair:"#5a3826",hat:"#f2ead6",scarf:"#c9503f",cap:null,hd:"hair_bob",tall:1.32}},alder:{n:"Mr. Alder",voice:.72,look:{jacket:"#5a5f4a",pants:"#3b3a3a",trim:"#a98a5a",mitten:"#5a3826",skin:"#e3b08c",hair:"#d9d6d0",hat:"#7a5a42",scarf:"#8a3f3a",cap:"hat_flatcap",hd:"hair_short",x:["beard"],tall:1.36}}},Ys={jacket:["#d8483e","#e8a03a","#3f8fb0","#4f9a6b","#8a5bb0","#ef8fa0","#33424a"],hat:["#2f7f86","#d8483e","#f0c64a","#3d63b0","#f4f1ea","#7c3f5d"],skin:["#f4cdab","#e8b48a","#c98e63","#a0683f","#7a4a32","#54332a"],hair:["#5a3826","#1f1719","#b0562f","#d8a75a","#8c8c94","#3f6fb0"],cap:["hat_pom","hat_stripe","hat_flap","hat_muffs","hat_hood"],hd:["hair_short","hair_bob","hair_curly","hair_braids","hair_pony"]},Qn=[{id:"snowman",t:"Build a snowman and dress it up",h:"Press R on open snow to start a ball, then push it."},{id:"outfit",t:"Put a whole themed outfit on one snowman",h:"Four parts that go together. The bag shows which set each one is from."},{id:"hits",t:"Land 20 snowballs on your friends",h:"Hold to throw further. Friends will throw back."},{id:"fort",t:"Win the battle of the snow forts",h:"Talk to Marcus at the park any time from noon."},{id:"hill",t:"Sled the whole hill through 6 flags",h:"Ride the rope tow up, then press F on top."},{id:"race",t:"Beat Oskar down the hill",h:"Find Oskar at the bottom of the rope tow from 2 o'clock."},{id:"air",t:"Get big air off a ramp",h:"A full second off the ground counts as big."},{id:"trade",t:"Trade cocoa with four friends",h:"Fill your thermos on your porch, then talk to people."},{id:"shovel",t:"Shovel Mr. Alder's driveway",h:"The red house across the street, two down."},{id:"giant",t:"Let a giant snowball loose on the hill",h:"Push a ball near the top, then let go."},{id:"angel",t:"Make a snow angel",h:"Press X on clean snow and wave."},{id:"puck",t:"Win a game of pond hockey",h:"Priya picks teams at the pond from 10 o'clock."},{id:"cans",t:"Knock all six cans off the plank",h:"Between the park and the pond. Snowballs only."},{id:"flakes",t:"Catch 10 snowflakes on your tongue",h:"When it snows around midday, stand still and look up."},{id:"find",t:"Find 20 things around the neighborhood",h:"Look for the sparkle. More turns up after the midday snow."},{id:"doors",t:"Say hello at all four neighbors' doors",h:"Knock at the houses where no kids are playing outside."},{id:"dig",t:"Follow Waffles to three buried things",h:"When Waffles barks and runs off, go and see."},{id:"play",t:"Ride a swing and go down the slide",h:"Both are in the park, past the forts."},{id:"three",t:"Leave three snowmen standing",h:"Two balls stacked is enough to count."},{id:"ribbon",t:"Win a ribbon at the snowman contest",h:"Mr. Alder judges in the park from 4 o'clock."},{id:"home",t:"Be home by streetlight",h:"When they come on, go to your porch."}],Ju=["Sir Frosty Pants","Gerald","Big Chill","Professor Flurry","Snowrenzo","Duchess Drift","Captain Cold Nose","Melty McGee","Old Crumbly","Brrrnard","Lady Icicle","Mister Scoops","Winter Steve","Puddle Junior"];var Xp=70,Vh=new $t,Wh=new be,Xh=new P,Ku=new P,$h=10.5,qh=class{constructor(t){let e=ms(3,2);this.im=new tn(e,Yn,Xp),this.im.castShadow=!0,this.im.frustumCulled=!1,t.add(this.im),this.l=[],this.im.count=0,this.sm=new tn(e,Yn,90),this.sm.count=0,this.sm.frustumCulled=!1,this.sm.receiveShadow=!0,t.add(this.sm),this.si=0}throw(t,e,i,n,r,a,o){this.l.length>=Xp&&this.l.shift(),this.l.push({x:t,y:e,z:i,vx:n,vy:r,vz:a,who:o,t:0,r:.085})}splat(t,e,i,n,r,a=0){let o=this.si++%90;Wh.setFromUnitVectors(Xh.set(0,0,1),Ku.set(n,a,r).normalize()),Vh.compose(Xh.set(t,e,i),Wh,Ku.set(.16+Math.random()*.08,.15+Math.random()*.08,.03)),this.sm.setMatrixAt(o,Vh),this.sm.count=Math.min(90,this.si),this.sm.instanceMatrix.needsUpdate=!0}update(t){let e=Math.max(1,Math.ceil(t/.012)),i=t/e;for(let n=this.l.length-1;n>=0;n--){let r=this.l[n],a=!1;r.t+=t;for(let o=0;o<e&&!a;o++)r.vy-=$h*i,r.x+=r.vx*i,r.y+=r.vy*i,r.z+=r.vz*i,a=this.test(r);if(a||r.t>6){this.l.splice(n,1);continue}Math.random()<t*22&&x.puffs.add(r.x,r.y,r.z,0,0,0,.09,.35,{a:.5,g:1})}this.im.count=this.l.length,this.l.forEach((n,r)=>{Wh.setFromAxisAngle(Xh.set(.6,.5,.62),n.t*14),Vh.compose(Xh.set(n.x,n.y,n.z),Wh,Ku.setScalar(n.r)),this.im.setMatrixAt(r,Vh)}),this.im.instanceMatrix.needsUpdate=!0}puff(t,e=12){x.puffs.burst(t.x,t.y,t.z,e,1.7,{size:.17,life:.6,g:6,vx:-t.vx*.12*.4,vy:.6,vz:-t.vz*.12*.4}),x.sfx?.play("splat",t,st(Math.hypot(t.vx,t.vy,t.vz)/20))}test(t){for(let n of[x.player,...x.people]){if(n===t.who&&t.t<.5||n.hidden)continue;let r=n.kid.scale,a=n.mode==="sled"||n.duck>.5?.85:1.32;if(!(Math.abs(t.x-n.x)>.5*r||Math.abs(t.z-n.z)>.5*r||t.y<n.y||t.y>n.y+a*r)&&Math.hypot(t.x-n.x,t.z-n.z)<.36*r)return this.puff(t,16),n.struck(t),!0}let e=x.dog;if(e&&Math.hypot(t.x-e.x,t.z-e.z)<.4&&t.y<e.y+.8)return this.puff(t),e.bark(),!0;if(x.cans?.hit(t))return this.puff(t,8),!0;for(let n of x.items)if(n.up&&Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z)<.72)return this.puff(t),n.drop(),!0;for(let n of x.snowmen)if(Math.hypot(t.x-n.x,t.z-n.z)<n.radii[0]*.85&&t.y<n.g.position.y+n.height())return this.puff(t),n.wob=1,!0;for(let n of Ph(t.x,t.z)){if(t.y>kt(t.x,t.z)+n.h||(n.r?Math.hypot(t.x-n.x,t.z-n.z)>n.r+.06:t.x<n.x0||t.x>n.x1||t.z<n.z0||t.z>n.z1))continue;let r=t.x-t.vx*.02,a=t.z-t.vz*.02,o=-t.vx,l=-t.vz;return n.r?n.h>5&&x.puffs.burst(n.x,kt(n.x,n.z)+3.2,n.z,16,1.2,{size:.4,life:1.5,g:3.5}):(r<n.x0?[o,l]=[-1,0]:r>n.x1?[o,l]=[1,0]:a<n.z0?[o,l]=[0,-1]:[o,l]=[0,1],this.splat(n.x0>r?n.x0:n.x1<r?n.x1:t.x,t.y,n.z0>a?n.z0:n.z1<a?n.z1:t.z,o,l)),this.puff(t),!0}let i=me(t.x,t.z);return t.y<i+.04?(t.y=i+.06,this.puff(t,9),!En(t.x,t.z)&&i-kt(t.x,t.z)<.1&&x.snow.stamp(t.x,t.z,.12,.12,0,.8,.9,Rn),!0):!1}};function Kr(s,t,e){let i=t.x-s.x,n=t.z-s.z,r=t.y-s.y,a=Math.hypot(i,n)||.001,o=e*e,l=o*o-$h*($h*a*a+2*r*o);if(l<0)return null;let h=Math.atan((o-Math.sqrt(l))/($h*a)),c=Math.cos(h)*e;return[i/a*c,Math.sin(h)*e,n/a*c]}var ts=(s,t,e)=>e-kt(s,t)>.1?"wood":En(s,t)?"ice":Zn(s,t)<0||ro(s,t)<0?"packed":"snow";function ju(s,t,e,i=1){let n=t>0?1:-1;if(e<.5){s._sg=n;return}if(n===s._sg)return;s._sg=n;let r=n*.1*s.kid.scale,a=Math.cos(s.yaw),o=Math.sin(s.yaw),l=s.x+a*r+o*.05,h=s.z-o*r+a*.05,c=ts(l,h,s.y);(c==="snow"||c==="packed")&&x.snow.stamp(l,h,.066*s.kid.scale,.125*s.kid.scale,s.yaw+n*.12,c==="snow"?.95:.75,c==="snow"?.55:.2,Wu),c==="snow"&&e>4&&Vt(s,x.player)<25&&x.puffs.burst(l,s.y+.04,h,3,.9,{size:.12,life:.45,a:.6}),x.sfx?.step(c,s,e,i)}function Qu(s,t,e){if(s.air){if(s.vy-=9.8*e,s.y+=s.vy*e,s.airT+=e,s.y<=t){let a=s.airT;return s.air=!1,s.y=t,s.landV=s.vy,s.gv=Math.max(-12,s.vy),s.vy=0,a}return 0}let i=(t-s.y)/Math.max(e,.001),n=s.gv||0,r=s.y+n*e-4.9*e*e;return r>t+.03&&n>-9?(s.air=!0,s.airT=0,s.vy=n,s.y=r):(s.y=t,s.gv=gt(n,st(i,-14,9),.55)),0}var $p={theo:[[480,6,35.8,"idle"],[560,-23.2,-20.8,"swing",0],[690,3,-16,"idle"],[800,0,0,"skate"],[900,-10,-24,"build"],[950,-11.5,-27,"idle"]],priya:[[480,-19,37.4,"idle"],[525,0,0,"ride"],[598,0,0,"skate"],[690,12,-14,"idle"],[800,0,0,"ride"],[950,-4.4,-27,"idle"]],marcus:[[480,17,-25,"toss"],[850,28.4,21.4,"toss"],[950,-12.4,-30,"idle"]],june:[[480,-53.5,39.6,"build"],[585,-56,-29,"search"],[690,4,-33,"idle"],[800,-25.2,-20.8,"swing",1],[950,-3.4,-30,"idle"]],oskar:[[480,0,0,"ride"],[690,19,-17,"idle"],[790,29,-57.5,"idle"],[950,-13,-33,"idle"]],bea:[[480,27.1,22.4,"build"],[690,20,-33,"idle"],[790,27.1,22.4,"build"],[950,-6.2,-26,"idle"]],alder:[[480,0,0,"porch"],[950,__(),-32.4,"idle"]],mom:[[480,0,0,"porch"]]};function __(){return-8}var M_={marcus:()=>x.min<850?{x:6.2,y:1.2,z:-25}:{x:31.2,y:2.9,z:18.6}},Jh=class{constructor(t){let e=this.d=qs[t]||Wp[t];this.id=t,this.name=e.n,this.kid=new Zr(e.look,x.scene),this.x=this.z=this.y=0,this.yaw=0,this.v=0,this.path=null,this.stage=-1,this.cd=Math.random()*3,this.duck=0,this.mode="plan",this.safe=0,this.mad=0,this.home=Uu(t==="mom"?"home":t),this.hiCd=0,this.shots=0,this.say=null,this.adult=!qs[t];let i=$p[t][0];i[3]==="porch"?this.porch():i[3]==="ride"?this.startRide(!0):this.put(i[1],i[2]),this.kid.o.position.set(this.x,this.y,this.z)}porch(){let t=this.home;this.put(t.door.x+(this.id==="mom"?-1.5:.6),t.door.z),this.yaw=t.rot,this.path=null}put(t,e){this.x=t,this.z=e,this.y=me(t,e),this.path=null,this.air=!1,this.gv=0}go(t,e){let i=Gu(this,{x:t,z:e});if(!i){this.put(t,e);return}this.path=i}face(t,e,i=7){this.yaw=Ge(this.yaw,Math.atan2(t.x-this.x,t.z-this.z),i,e)}walk(t,e){if(!this.path)return this.v=jt(this.v,0,10,t),!0;let i=this.path[0],n=Math.hypot(i.x-this.x,i.z-this.z);if(n<(this.path.length>1?.5:.22))return this.path.shift(),this.path.length?!1:(this.path=null,!0);this.v=jt(this.v,Math.min(e,this.path.length>1?e:n*3+.6),6,t);let r=(i.x-this.x)/n,a=(i.z-this.z)/n;for(let u of[x.player,...x.people]){if(u===this||u.hidden)continue;let d=Vt(u,this);if(d<1.1&&d>.01){let f=(1.1-d)*1.1;r+=(this.x-u.x)/d*f,a+=(this.z-u.z)/d*f}}let o=Math.hypot(r,a)||1,l=this.x,h=this.z;this.x+=r/o*this.v*t,this.z+=a/o*this.v*t,ln(this,.3,0),this.yaw=Ge(this.yaw,Math.atan2(r,a),9,t);let c=Math.hypot(this.x-l,this.z-h);if(c<this.v*t*.5&&(this.v=Math.min(this.v,c/Math.max(t,.001)*1.5+.4)),this.stuck=c<e*t*.2?(this.stuck||0)+t:0,this.stuck>.9){this.stuck=0;let u=this.path[this.path.length-1];Vt(this,x.player)>26?this.put(u.x,u.z):(this.x+=(Math.random()-.5)*.8,this.z+=(Math.random()-.5)*.8,this.go(u.x,u.z))}return!1}startRide(t){this.ride={s:t?"down":"walk",lane:this.id==="priya"?1.7:-1.5,w:Math.random()*3},t?(this.put(Ie(-120)+this.ride.lane,-120-Math.random()*50),this.rv=7):this.go(It.x-.5,It.z0+1.2)}doRide(t){let e=this.ride;if(e.s==="walk")return this.walk(t,3.6)&&(e.s="up",e.h=void 0),"idle";if(e.s==="up"){let i=x.world,n=this.z;e.h??=i.grab(this.z);let r=i.handle(e.h);return this.z=Math.min(this.z,Math.max(r.z+.34-i.towV*t,this.z-13*t)),this.x=jt(this.x,It.x-.5,7,t),this.y=me(this.x,this.z),this.yaw=Ge(this.yaw,Math.PI,8,t),this.v=0,this.track(.05,n-this.z),(!r.up||this.z<It.z1+.5)&&(e.h=void 0,e.s="set",this.go(Ie(-183)+e.lane*1.6,-184.5)),"tow"}return e.s==="set"?(this.walk(t,2.8)&&(e.w-=t,this.face({x:Ie(-170),z:-170},t),e.w<0&&(e.s="down",this.rv=2.2,e.w=1+Math.random()*3,this.rail=0)),"idle"):(this.slide(t,1),(this.z>-50||this.rv<.6&&this.z>-66)&&(e.s="walk",this.sledOff(),this.go(It.x-.5,It.z0+1.2)),this.air?"air":"sled")}slide(t,e){let i=this.ride?.lane||0,n=-Kn(Ie(this.z),this.z)[1];this.rv=Math.max(this.z<-64?2:0,this.rv+(this.air?-.2:7.2*n*e-.3-.03*this.rv-.0042*this.rv*this.rv)*t),this.z>-60&&(this.rv-=3.2*t);let r=this.z,a=this.x;this.z+=this.rv*t*.965,this.x=jt(this.x,Ie(this.z+2)+i,2.6,t),Qu(this,me(this.x,this.z),t),this.yaw=Ge(this.yaw,Math.atan2(this.x-a,this.z-r),8,t),this.sledOn(),this.track(.2,Math.hypot(this.x-a,this.z-r)),!this.air&&this.rv>7&&Vt(this,x.player)<45&&Math.random()<t*24&&x.puffs.add(this.x,this.y+.08,this.z,(Math.random()-.5)*2,1.2,(Math.random()-.5)*2,.3,.6,{a:.6})}track(t,e){this.td=(this.td||0)+e,this.td>.3&&!this.air&&(x.snow.stamp(this.x,this.z,t,this.td*.7,this.yaw,.7,.5,hn),this.td=0)}sledOn(){this.sled||(this.sled=ve(this.id==="oskar"?"sled_runner":this.id==="priya"?"sled_saucer":"sled_tray"),x.scene.add(this.sled)),this.sled.visible=!0;let[t,e]=Kn(this.x,this.z);jh(this.sled,this,t,e)}sledOff(){this.sled&&(this.sled.visible=!1),this.rv=0,this.air=!1}bark(t,e=2.8){x.ui?.bark(this,t,e),x.sfx?.voice(this,t.length),this.kid.face="talk",this.faceT=Math.min(e,.6+t.length*.045)}struck(t){if(this.kid.splat(Math.cos(Math.atan2(t.vx,t.vz)-this.yaw)<0),this.safe>0)return;let e=t.who===x.player;if(x.day.match){x.day.match.hit(this,t.who);return}e&&(x.day.landed(this),!this.adult&&this.mode!=="race"&&!x.day.hockey?.in(this)?(this.shots<=0&&(this.bark(this.d.hit[Math.floor(Math.random()*2)]),this.mode="fight",this.sled?.visible&&(this.x+=Math.cos(this.yaw)*.55,this.z-=Math.sin(this.yaw)*.55,this.air=!1,this.rv=0)),this.shots=Math.min(5,this.shots+2),this.cd=.7,this.kid.do("laugh")):this.adult&&this.bark(this.id==="mom"?"Hey! I just washed this coat! ...Nice arm, though.":"Ho! In my day we packed them round."))}bowl(t,e){this.down>0||(this.down=1.7,this.kid.do("tumble"),this.kid.at=0,this.vx=t*.35,this.vz=e*.35,this.sledOff(),this.ride&&(this.ride.s="walk",this.ride.h=void 0,this.go(It.x-.5,It.z0+1.2)),x.sfx?.play("whoop",this,.8),x.puffs.burst(this.x,this.y+.4,this.z,14,2,{size:.3}))}hurl(t,e=13.5,i=.05){let n={x:this.x+Math.sin(this.yaw-.5)*.28,y:this.y+1.18*this.kid.scale,z:this.z+Math.cos(this.yaw-.5)*.28},r=Math.hypot(t.x-n.x,t.z-n.z),a=r/e*.7,o={x:t.x+(t.vx||0)*a,y:t.y,z:t.z+(t.vz||0)*a},l=Kr(n,o,e)||Kr(n,o,e*1.4);if(!l)return;let h=i*r;x.thrown.throw(n.x,n.y,n.z,l[0]+(Math.random()-.5)*h,l[1]+(Math.random()-.5)*h*.6,l[2]+(Math.random()-.5)*h,this),this.kid.do("throw"),this.kid.at=0,x.sfx?.play("throw",this,.7)}update(t){if(this.hidden)return;let e=x.player,i=Vt(this,e);this.cd-=t,this.safe-=t,this.hiCd-=t;let n="idle",r;this.faceT>0&&(this.faceT-=t,this.faceT<=0&&(this.kid.face="smile"));let a=[this.x,this.z];this.down>0?(this.down-=t,this.x+=(this.vx||0)*t,this.z+=(this.vz||0)*t,this.vx*=1-t*2,this.vz*=1-t*2,ln(this,.3),n="tumble",this.v=0):this.talking?(this.v=0,this.face(e,t),n=this.faceT>0?"talk":"idle"):x.day.match?.on&&x.day.match.in(this)?n=this.battle(t,x.day.match):x.day.hockey?.in(this)?n=x.day.hockey.skate(this,t):this.mode==="race"?n=this.raceStep(t):this.mode==="fight"?n=this.scrap(t,e,i):n=this.follow(t,e,i);let o=me(this.x,this.z);["sled","air","tow","swing"].includes(n)||(this.y=jt(this.y,o,16,t),this.air=!1),this.duck=n==="duck"?1:0;let l=this.kid,h=n==="skate"?.05:this.v;(!["throw","drink"].includes(l.act)||["tumble","sled"].includes(n))&&l.do(n==="skate"?"stop":n,n==="charge"?st(1-this.cd*2):n==="hockey"&&this.sw||0),i<7&&!this.path&&n!=="swing"&&(r=Gr(Math.atan2(e.x-this.x,e.z-this.z)-this.yaw));{let c=l.update(t,h,{look:Math.abs(r)<1.5?r:void 0,turn:0});i<60&&ju(this,c,n==="skate"?0:this.v,.5)}l.o.position.set(this.x,this.y,this.z),l.o.rotation.y=this.yaw,l.o.visible=i<140,!this.adult&&this.hiCd<0&&i<6&&e.mode==="walk"&&!this.path&&this.mode==="plan"&&!x.day.match&&(this.hiCd=45+Math.random()*30,this.kid.do("wave"),this.waveT=1.4,this.bark(["Hi!","Over here!","Hey, you!","Snow DAY!"][Math.floor(Math.random()*4)],1.6))}follow(t,e,i){let n=$p[this.id];if(this.waveT>0)return this.waveT-=t,this.v=jt(this.v,0,9,t),this.face(e,t),"wave";if(x.min>ze+6+this.id.charCodeAt(0)%9&&this.id!=="mom")return this.stage!==99&&(this.leaveSeat(),this.sledOff(),this.ride=null,this.stage=99,this.mode="plan",this.go(this.home.door.x,this.home.door.z),i<24&&this.bark(["Streetlights! Gotta go!","That is my porch light. Bye!","See you tomorrow!","Best day ever. Bye!"][Math.floor(Math.random()*4)])),this.walk(t,4.2)&&(this.hidden=!0,this.kid.o.visible=!1,x.sfx?.play("door",this,.6)),"idle";let r=n.length-1;for(;r>0&&x.min<n[r][0];)r--;let a=n[r];if(r!==this.stage){if(this.ride&&this.ride.s==="down")return this.doRide(t);this.leaveSeat(),this.sledOff(),this.ride=null,this.stage=r,a[3]==="ride"?this.startRide(!1):a[3]==="skate"?this.go(Ct.x-Ct.r-1.6,Ct.z+5):a[3]!=="porch"&&this.go(a[1],a[2])}if(a[3]==="porch"){if(this.v=0,i<16){if(this.face(e,t,3),i<14&&i>5&&Math.sin(x.time*.4+this.yaw)>.75)return"wave"}else this.yaw=Ge(this.yaw,this.home.rot,2,t);return"idle"}if(a[3]==="ride")return this.doRide(t);if(this.path)return this.walk(t,i<30?2.5:3.6),"idle";switch(this.v=0,a[3]){case"skate":{this.sk=(this.sk??Math.atan2(this.z-Ct.z,this.x-Ct.x))-t*.42;let o=Ct.r-5+Math.sin(this.sk*2.3)*2.6,l=Ct.x+Math.cos(this.sk)*o,h=Ct.z+Math.sin(this.sk)*o;return this.yaw=Ge(this.yaw,Math.atan2(l-this.x,h-this.z),6,t),this.x=jt(this.x,l,2,t),this.z=jt(this.z,h,2,t),this.track(.03,5*t),"skate"}case"swing":{let o=x.world.seats[a[4]];return o.rider&&o.rider!==this?"idle":(o.rider=this,this.seat=o,o.t+=0,o.a=Math.sin(x.time*2.25+a[4]*1.3)*.62,this.onSwing(o),"swing")}case"build":return this.face({x:a[1]+(this.id==="bea"?1.5:this.id==="june"?-1.6:1.3),z:a[2]+(this.id==="theo"?-.6:0)},t),Math.sin(x.time*.7+this.x)>-.35?"build":"idle";case"toss":{let o=M_[this.id]();return this.face(o,t),this.cd<0&&(this.cd=2.2+Math.random()*2.5,i>3&&this.hurl({...o,y:o.y+kt(o.x,o.z)},12,.1)),this.cd<.5?"charge":"idle"}case"search":if(this.cd<0){this.cd=3+Math.random()*4;let o=Math.random()*Qa;this.go(a[1]+Math.cos(o)*5,a[2]+Math.sin(o)*5)}return Math.sin(x.time+this.x)>.3?"build":"idle"}return this.cd<0&&(this.cd=5+Math.random()*6,this.ty=Math.random()*Qa),this.ty!==void 0&&(this.yaw=Ge(this.yaw,this.ty,2,t)),"idle"}resume(){let t=this.ride;this.path=null,t.h=void 0,t.s==="down"?this.z<-66&&Math.abs(this.x-Ie(this.z))<9?this.rv=Math.max(this.rv||0,2.4):t.s="walk":t.s==="up"&&Math.abs(this.x-It.x+.5)>2&&(t.s="walk"),t.s==="walk"?this.go(It.x-.5,It.z0+1.2):t.s==="set"&&this.go(Ie(-183)+t.lane*1.6,-184.5)}onSwing(t){this.x=t.x,this.z=t.z-Math.sin(t.a)*1.95,this.y=t.y-Math.cos(t.a)*1.95-.47,this.yaw=0,this.kid.k=Math.cos(x.time*2.25)>0?1:0}leaveSeat(){this.seat&&(this.seat.rider=null,this.seat=null,this.z+=.6,this.y=me(this.x,this.z)),this.sk=void 0}scrap(t,e,i){return this.shots<=0||i>30||e.mode==="sled"&&i>16?(this.mode="plan",this.ride&&this.stage!==99?this.resume():this.stage=this.stage===99?99:-1,i<12&&(this.kid.do("laugh"),this.bark(["Truce! Truce!","Ha! We are even. Probably.","Okay, okay. Good one."][Math.floor(Math.random()*3)])),"laugh"):(this.leaveSeat(),this.kid.act==="laugh"&&this.kid.at<.6?"laugh":i>14?((!this.path||this.cd<-1)&&(this.go(gt(e.x,this.x,8/i),gt(e.z,this.z,8/i)),this.cd=0),this.walk(t,3.8),"idle"):(this.path=null,this.v=jt(this.v,0,9,t),this.face(e,t,9),this.cd<0?(this.cd=1.1+Math.random()*.9,this.shots--,this.hurl({x:e.x,y:e.y+.75,z:e.z,vx:e.vx,vz:e.vz},13.5,.055),"throw"):this.cd<.5?"charge":"idle"))}battle(t,e){let i=e.side(this),n=this.b||={s:"run",w:null};if(n.s==="run"){if(!n.w){let a=Bu.filter(l=>l.side===i),o=a.filter(l=>!x.people.some(h=>h!==this&&h.b?.w===l));n.w=(o.length?o:a)[Math.floor(Math.random()*(o.length||a.length))],this.go(n.w.x+i*.85,n.w.z+(Math.random()-.5)*1.1)}return this.walk(t,4.6)&&(n.s="hide",n.t=.5+Math.random()*1.3),"idle"}n.t-=t,this.v=0;let r=e.foes(i).sort((a,o)=>Vt(a,this)-Vt(o,this));if(this.face(r[0],t,9),n.s==="hide")return n.t<0&&(n.s="up",n.t=1.1+Math.random()*.7,n.foe=Math.random()<.5?r[0]:r[Math.floor(Math.random()*r.length)]),"duck";if(this.cd=n.t,this.face(n.foe,t,12),n.t<0){let a=n.foe;this.hurl({x:a.x,y:a.y+1.08,z:a.z,vx:a.vx||0,vz:a.vz||0},14.5,i>0?.046:.066),n.n=(n.n||0)+1,n.s=Math.random()<.28?"run":"hide",n.s==="run"&&(n.w=null),n.t=.5+Math.random()*1.1}return"charge"}raceStep(t){let e=x.day.race;if(!e||!e.go)return this.sledOn(),this.rv=0,"sled";if(this.z<-57){let i=this.z-x.player.z;this.slide(t,this.skill*(i>13?.88:i<-12?1.1:1)),this.z>=-59&&!e.times[this.id]&&(e.times[this.id]=e.t)}else this.slide(t,.5),this.rv<=.7&&(this.sledOff(),this.mode="plan",this.stage=-1);return this.air?"air":"sled"}},po=new P,Yh=new P,Zh=new P,qp=new $t;function jh(s,t,e,i,n=0){po.set(-e,1,-i).normalize(),t.air&&po.lerp(Zh.set(0,1,0),.6).normalize(),Yh.set(Math.sin(t.yaw),0,Math.cos(t.yaw)),Zh.crossVectors(po,Yh).normalize(),Yh.crossVectors(Zh,po),qp.makeBasis(Zh,po,Yh),s.quaternion.setFromRotationMatrix(qp),n&&s.rotateZ(n),s.position.set(t.x,t.y,t.z)}var Kh=class{constructor(){this.m=new Hh(x.scene);let t=Fe[0];this.x=t.step.x-1.2,this.z=t.step.z-4.9,this.y=0,this.yaw=Math.PI,this.v=0,this.va=0,this.side=1,this.stuck=0,this.detour=0,this.cd=3,this.digs=[],this.mode="follow",this.t=0}bark(){x.sfx?.play("bark",this,1),this.hop=.3}chase(t,e){this.mode==="follow"&&Vt(this,{x:t,z:e})<26&&(this.mode="chase",this.to={x:t,z:e},this.t=5)}round(t,e,i){let n=this.x-t.x,r=this.z-t.z,a=Math.hypot(n,r);if(a>=e||a<.01)return;let o=(e-a)/a,l=this.v*i*.8/a;this.x+=n*o-r*l*this.side,this.z+=r*o+n*l*this.side}pet(){this.mode="pet",this.t=2.4,this.bark()}update(t){let e=x.player;this.cd-=t,this.t-=t;let i=0,n=.9,r=Vt(this,e),a=w=>({x:e.x-Math.sin(e.yaw+.7*w)*1.7,z:e.z-Math.cos(e.yaw+.7*w)*1.7}),o=w=>!Lh(w.x,w.z,.3)&&no(e,w),l=a(this.side),h=a(-this.side);(Vt(this,h)<Vt(this,l)-.6||!o(l))&&(this.side=-this.side,[l,h]=[h,l]),o(l)||(l=e,n=1.5);let c=l.x,u=l.z;if(this.mode==="follow"){if(r>45&&!e.riding){let M=Math.random()*6;this.x=e.x+Math.cos(M)*20,this.z=e.z+Math.sin(M)*20}let w=this.digs.find(M=>!M.done&&Vt(M,e)<17);w&&this.cd<0&&e.mode==="walk"&&!x.day.match&&(this.mode="sniff",this.to=w,this.t=12,this.bark(),x.ui.bark(this,"Woof!",1.4))}(this.mode==="chase"||this.mode==="sniff")&&(c=this.to.x,u=this.to.z,n=.5,this.t<0&&(this.mode="follow"),Math.hypot(c-this.x,u-this.z)<.75&&(this.mode==="sniff"?(this.mode="dig",this.t=2.6):(this.mode="sit",this.t=1.1)));let d=Math.hypot(c-this.x,u-this.z);this.mode==="pet"?(this.yaw=Ge(this.yaw,Math.atan2(e.x-this.x,e.z-this.z),8,t),this.t<0&&(this.mode="follow")):this.mode==="dig"?(Math.random()<t*26&&(x.puffs.add(this.x,this.y+.15,this.z,-Math.sin(this.yaw)*2.4+Math.random()-.5,2.2,-Math.cos(this.yaw)*2.4+Math.random()-.5,.22,.7),x.sfx?.play("dig",this,.5)),this.t<0&&(x.snow.stamp(this.to.x,this.to.z,.4,.4,0,1,1,1),this.to.done=!0,x.day.dug(this.to),this.bark(),this.mode="follow",this.cd=14)):this.mode==="sit"?this.t<0&&(this.mode="follow"):d>n+(this.v<.2?.9:0)&&(i=st(d*1.5,1.6,e.riding?13:8));let f=c,g=u;if(this.detour-=t,i>0){let w={x:c,z:u};if(this.detour<=0&&no(this,w))this.path=null;else{this.re=(this.re||0)-t,(!this.path||this.re<0&&Vt(this.goal,w)>.8)&&(this.re=.6,this.goal=w,this.path=Gu(this,w));let R=this.path;for(;R?.length>1&&Vt(this,R[0])<.45;)R.shift();R?(f=R[0].x,g=R[0].z):i=0}let M=Math.abs(Gr(Math.atan2(f-this.x,g-this.z)-this.yaw));i*=st(1.35-M*.62,.18,1)}else this.path=null;let v=this.x,p=this.z;if(this.v=jt(this.v,i,6,t),this.v>.1&&d>.2){this.yaw=Ge(this.yaw,Math.atan2(f-this.x,g-this.z),9,t),this.x+=Math.sin(this.yaw)*this.v*t,this.z+=Math.cos(this.yaw)*this.v*t;for(let w of[e,...x.people])w.hidden||this.round(w,.5,t);for(let w of x.snowmen)this.round(w,w.radii[0]+.25,t);if(ln(this,.25),this.st=(this.st||0)+this.v*t,this.st>.42&&ts(this.x,this.z,this.y)==="snow"){this.st=0;for(let w of[-.07,.07])x.snow.stamp(this.x+Math.cos(this.yaw)*w,this.z-Math.sin(this.yaw)*w+(w>0?.1:-.1),.035,.04,0,.8,.3,Wu)}}let m=Math.hypot(this.x-v,this.z-p)/Math.max(t,.001);this.va=jt(this.va,Math.min(m,this.v*1.2),14,t),i>.5&&m<this.v*.3?(this.stuck+=t,this.v=Math.min(this.v,m+1.2),this.stuck>.35&&this.detour<=0&&(this.detour=1.6,this.path=null),this.stuck>1.6&&(this.stuck=0,this.mode="sit",this.t=1.2)):this.stuck=Math.max(0,this.stuck-t*2);let _=me(this.x,this.z);Math.abs(_-this.y)>.13&&this.va>.5&&!(this.hop>0)&&(this.hop=.22),this.hop>0&&(this.hop-=t),this.y=jt(this.y,_,14,t),this.m.mode=this.mode==="dig"?"dig":this.va<.2&&this.v<.6&&(this.mode==="sit"||this.mode==="pet"||e.v<.2)?"sit":"",this.m.update(t,this.va),this.m.o.position.set(this.x,this.y+Math.max(0,Math.sin(Math.max(0,this.hop||0)/.3*Math.PI))*.22,this.z),this.m.o.rotation.y=this.yaw}};var b_,td=s=>(b_||=[ms(1),ms(2.4),ms(3.9)])[s%3],Yp=new P,Zp=new be,ed=200,Qh=new Uint8Array(ed*290),w_=(s,t)=>st(Math.floor(s+100),0,ed-1)+st(Math.floor(t+200),0,289)*ed,Jp=()=>Qh.fill(0),mo=class{constructor(t,e,i=.24){this.x=t,this.z=e,this.r=i,this.vx=this.vz=0,this.y=me(t,e),this.m=ve(td(Math.floor(Math.random()*3))),x.scene.add(this.m),this.held=!1,this.seed=Math.random(),this.roll=0,this.idle=0,this.place(0,0),x.balls.push(this)}place(t,e){let i=Math.hypot(t,e);i>1e-5&&(Yp.set(e/i,0,-t/i),Zp.setFromAxisAngle(Yp,i/this.r),this.m.quaternion.premultiply(Zp)),this.m.position.set(this.x,this.y+this.r*.92,this.z),this.m.scale.setScalar(this.r)}moved(t){if(this.roll+=t,En(this.x,this.z)||Zn(this.x,this.z)<0||this.y>kt(this.x,this.z)+.1)return;let e=w_(this.x,this.z),i=Qh[e]>40?.22:1;Qh[e]=Math.min(255,Qh[e]+60*t+1);let n=this.held?.8:1.75;this.r<n&&(this.r=Math.min(n,this.r+t*i*(this.held?.0165:.021)*(this.r>.6&&this.held?.6:1))),x.snow.stamp(this.x,this.z,this.r*.72,this.r*.72,0,st(.45+this.r*.7),.9,lo)}update(t){if(this.held||this.lift)return;let[e,i]=Kn(this.x,this.z),n=Math.hypot(this.vx,this.vz);if(n<.05&&Math.hypot(e,i)<.09){this.idle+=t;return}this.idle=0,this.vx-=e*7.2*t,this.vz-=i*7.2*t;let r=Math.max(0,1-t*(.16+.5/(1+n*2)));this.vx*=r,this.vz*=r;let a=Math.hypot(this.vx,this.vz);a>17&&(this.vx*=17/a,this.vz*=17/a);let o=this.x,l=this.z;this.x+=this.vx*t,this.z+=this.vz*t;let h=this.x,c=this.z,u=ln(this,this.r*.85,0);if(u||h!==this.x||c!==this.z){if(a>4.5&&u){this.smash(a);return}this.vx*=-.25,this.vz*=-.25}this.y=me(this.x,this.z);let d=Math.hypot(this.x-o,this.z-l);if(this.moved(d),this.place(this.x-o,this.z-l),a>3&&Math.random()<t*30&&x.puffs.add(this.x,this.y+.1,this.z,(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,.5,.7,{a:.6,g:3}),a>3){x.sfx?.roll?.(this,a);for(let f of x.people)f.hitBy&&Vt(f,this)<this.r+.35&&Math.abs(f.y-this.y)<1.6&&f.bowl(this.vx,this.vz);Vt(x.player,this)<this.r+.3&&x.player.mode==="walk"&&x.player.tumble(this.vx*.5,this.vz*.5,"A giant snowball got you. Your own giant snowball.")}this.r>1.12&&a>5&&!this.big&&(this.big=!0,x.day.finish("giant"),x.snap("The big one gets loose",0)),x.day.s.stats.roll=Math.max(x.day.s.stats.roll,this.r)}smash(t=5){for(let e=0;e<3;e++)x.puffs.burst(this.x,this.y+this.r*(.5+e*.5),this.z,16,2+t*.25,{size:.5+this.r*.4,life:1.1,g:5,vx:this.vx*.2,vz:this.vz*.2});x.sfx?.play("smash",this,st(this.r)),x.snow.stamp(this.x,this.z,this.r*1.1,this.r*1.1,0,.2,1,Rn),this.gone()}gone(){x.scene.remove(this.m);let t=x.balls.indexOf(this);t>=0&&x.balls.splice(t,1)}},S_=(s,t)=>new P(Math.sin(s)*Math.cos(t),Math.sin(t),Math.cos(s)*Math.cos(t)),Zs=class{constructor(t,e,i,n,r={}){this.x=t,this.z=e,this.rot=i,this.radii=n,this.parts={},this.name=r.name||Ju[Math.floor(Math.random()*Ju.length)],this.by=r.by||"you",this.g=new le,this.g.position.set(t,kt(t,e),e),this.g.rotation.y=i,x.scene.add(this.g),this.build(),x.snowmen.push(this),this.wob=0}get top(){return this.radii[this.radii.length-1]}heights(){let t=this.radii[0]*.86,e=[t];for(let i=1;i<this.radii.length;i++)t+=(this.radii[i-1]+this.radii[i])*.79,e.push(t);return e}height(){let t=this.heights();return t[t.length-1]+this.top}build(){this.g.clear();let t=this.heights(),e=this.radii,i=e.length;e.forEach((g,v)=>{let p=ve(td(v));p.scale.setScalar(g),p.position.y=t[v],p.rotation.y=v*1.9+.4,this.g.add(p)});let n=ve(td(1));if(n.scale.set(e[0]*1.25,e[0]*.3,e[0]*1.25),this.g.add(n),i<2)return;let r=e[i-1]/.3,a=t[i-1],o=i-2,l=t[o],h=e[o],c=this.parts,u=(g,v,p,m,_=0)=>{let w=ve("it_"+g);return w.position.copy(v),w.scale.setScalar(p),m&&w.quaternion.setFromUnitVectors(new P(0,0,1),m),_&&(w.rotation.y+=_),this.g.add(w),w},d=(g,v,p,m,_=.97)=>{let w=S_(p,m);return[w.clone().multiplyScalar(v*_).add(new P(0,g,0)),w]},f=e[i-1];if(c.hat&&u(c.hat,new P(0,a+f*.74,-f*.06),r*(["crown","beanie"].includes(c.hat)?1.12:1.05)).rotation.set(-.07,0,.06),c.eyes)if(c.eyes==="sunglasses"||c.eyes==="goggles"){let[g]=d(a,f,0,.2,1);u(c.eyes,g,r*(c.eyes==="goggles"?1:.98))}else for(let g of[-.36,.36]){let[v,p]=d(a,f,g,.27,.985);u(c.eyes,v,r*1.05,p)}if(c.nose){let[g,v]=d(a,f,0,0,.93);u(c.nose,g,r*1.05,v)}if(c.mouth&&u(c.mouth,new P(0,a-f*.13,0),r*1.03),c.neck){let g=a-l,v=(g*g+h*h-f*f)/(2*g),p=Math.sqrt(Math.max(.01,h*h-v*v)),m=(p+.045*r)/.25;u(c.neck,new P(0,l+v+.02,0),m*(c.neck==="medal"?1.08:1))}if(c.buttons)for(let g of[.5,.2,-.1]){let[v,p]=d(l,h,0,g,.99);u(c.buttons,v,r*1.05,p)}if(c.arms)for(let g of[-1,1]){let v=u(c.arms,new P(g*h*.9,l+h*.22,0),h/.4*.95);v.rotation.y=g>0?-.15:Math.PI+.15}}score(){return Vp(this.radii,this.parts)}update(t){this.wob>0&&(this.wob=Math.max(0,this.wob-t*1.6),this.g.rotation.z=Math.sin(this.wob*26)*this.wob*.06)}};function Kp(s,t,e){let i=t;t instanceof mo&&(t.gone(),i=new Zs(t.x,t.z,Math.atan2(e.x-t.x,e.z-t.z),[t.r]),x.snow.stamp(t.x,t.z,t.r*1.3,t.r*1.3,0,.3,.9,lo));let n=i.top*.86;return s.r>n&&(x.puffs.burst(s.x,s.y+s.r,s.z,18,2,{size:.3}),s.r=n,s.place(0,0)),s.held=!1,s.lift={sm:i,t:0,from:s.m.position.clone()},i}function jp(s){for(let t of[...x.balls])if(t.lift){let e=t.lift,i=e.sm;e.t+=s*1.9;let n=i.heights(),r=i.g.position.y+n[n.length-1]+(i.top+t.r)*.79,a=st(e.t);t.m.position.set(gt(e.from.x,i.x,a),gt(e.from.y,r,a)+Math.sin(a*Math.PI)*.35,gt(e.from.z,i.z,a)),a>=1&&(i.radii.push(t.r),i.wob=1,i.build(),x.puffs.burst(i.x,r-t.r,i.z,20,1.6,{size:.25}),x.sfx?.play("pack",i,1),t.gone(),i.by==="you"&&x.day.stacked(i))}else t.update(s);for(let t of x.snowmen)t.update(s)}var ec=()=>{let s={};for(let t of Object.keys(Ys))s[t]=Ys[t][rt.look[t]%Ys[t].length];return{...s,pants:"#41507a",trim:"#fff3dc",mitten:"#f0b03f",scarf:s.jacket==="#d8483e"?"#f0b03f":"#d8483e",hd:s.cap==="hat_hood"?null:s.hd}},go=new P,Js=new P,tc=class{constructor(){this.kid=new Zr(ec(),x.scene),this.name="You",this.id="you",this.reset(),this.fov=56,this.eye=new P,this.tgt=new P,this.shake=0}reset(){let t=Fe[0];this.x=t.door.x,this.z=t.door.z-7.2,this.y=me(this.x,this.z),this.yaw=t.rot,this.vx=this.vz=this.vy=0,this.v=0,this.mode="walk",this.camYaw=Math.PI,this.camPitch=.2,this.zoom=1,this.charge=0,this.safe=0,this.air=!1,this.duck=0,this.ball=null,this.gv=0,this.run=null,this.shov&&(this.shov.visible=!1),this.sled&&(this.sled.visible=!1),this.tgt?.set(this.x,this.y+1.2,this.z)}get riding(){return this.mode==="sled"||this.mode==="tow"}fwd(t=1){return{x:this.x+Math.sin(this.yaw)*t,z:this.z+Math.cos(this.yaw)*t}}set(t){this.mode!==t&&(this.mode=t,this.mt=0)}update(t,e,i){this.mt=(this.mt||0)+t,this.camYaw-=i.lx,this.camPitch=st(this.camPitch+i.ly,-.45,1.15),this.zoom=st(this.zoom+i.wheel*.08,.65,1.6),this.safe-=t;let n=x.day.s;this.jumpNow=!1,this.giveT>0&&(this.giveT-=t)<=0&&(n.ammo=Math.min(5,Math.max(n.ammo,0)+this.giveN));let r=this.x,a=this.z;if(this["m_"+this.mode](t,e,n),this.mode!=="sled"&&(this.vx=(this.x-r)/t,this.vz=(this.z-a)/t),!["sled","tow","swing","slide"].includes(this.mode))if(this.lift>0||this.y>me(this.x,this.z)+.35){this.vy-=12.5*t,this.y+=this.vy*t,this.lift-=t;let c=me(this.x,this.z);this.y<=c?(this.y=c,this.vy<-3&&(x.sfx?.step(ts(this.x,this.z,this.y),this,6,1),ts(this.x,this.z,this.y)==="snow"&&x.puffs.burst(this.x,this.y,this.z,8,1.3,{size:.16})),this.vy=0,this.lift=0):this.jumpNow=!0}else this.y=jt(this.y,me(this.x,this.z),18,t);this.v>=0||(this.v=0);let o=this.kid,l={jump:this.jumpNow,turn:this.turn||0,up:this.gaze},h=o.update(t,this.mode==="sled"||this.mode==="tow"?0:this.v,l);["walk","push","shovel","cut"].includes(this.mode)&&!this.jumpNow&&(ju(this,h,this.v),this._sg!==this.sgp&&(this.sgp=this._sg,this.v>.5&&n.stats.steps++)),o.o.position.set(this.x,this.y,this.z),o.o.rotation.y=this.yaw,o.held.visible=(this.charge>0||n.ammo>0&&this.mode==="walk")&&this.mode==="walk"}move(t,e,i,n=11){let r=x.day.s.warmth<25?.78:1,a=this.camYaw,o=Math.sin(a)*e.my-Math.cos(a)*e.mx,l=Math.cos(a)*e.my+Math.sin(a)*e.mx,h=Math.hypot(o,l),c=En(this.x,this.z)&&this.y<kt(this.x,this.z)+.05,u=h*i*r,d=c?x.day.hockey?4.5:1.3:9;this.wx=jt(this.wx||0,h?o/h*u:0,d,t),this.wz=jt(this.wz||0,h?l/h*u:0,d,t);let f=this.x,g=this.z;this.x+=this.wx*t,this.z+=this.wz*t;let v=Math.max(0,this.y-me(this.x,this.z));ln(this,.3,v);for(let m of x.people)if(!m.hidden&&Math.abs(m.y-this.y)<1){let _=Vt(m,this);_<.56&&_>.01&&(this.x=m.x+(this.x-m.x)/_*.56,this.z=m.z+(this.z-m.z)/_*.56)}for(let m of x.snowmen){let _=Vt(m,this),w=m.radii[0]+.26;_<w&&_>.01&&(this.x=m.x+(this.x-m.x)/_*w,this.z=m.z+(this.z-m.z)/_*w)}for(let m of x.balls)if(m!==this.ball&&!m.lift){let _=Vt(m,this),w=m.r+.24;if(_<w&&_>.01){let M=(w-_)/_;this.x+=(this.x-m.x)*M,this.z+=(this.z-m.z)*M,m.r<.5&&(m.vx-=(this.x-m.x)*1.2,m.vz-=(this.z-m.z)*1.2)}}let p=Math.hypot(this.x-f,this.z-g)/t;if(this.v=jt(this.v,c&&!h?.05:Math.min(p,i+.5),14,t),h>.05&&(this.yaw=Ge(this.yaw,Math.atan2(o,l),c?x.day.hockey?9:4:n,t)),c&&p>1&&(this.ic=(this.ic||0)+t,this.ic>.07)){this.ic=0;for(let m of[-.08,.08])x.snow.stamp(this.x+Math.cos(this.yaw)*m,this.z-Math.sin(this.yaw)*m,.014,.25,Math.atan2(this.wx,this.wz),.8,0,hn)}return h}m_walk(t,e,i){let n=this.kid,r=this.charge>0;this.move(t,e,r?2.3:e.run?6.1:3.9),r?this.yaw=Ge(this.yaw,this.camYaw,14,t):["throw","scoop","drink","hockey"].includes(n.act)||n.do(i.warmth<18&&this.v<.2?"shiver":"idle"),e.took("jump")&&!(this.lift>0)&&this.y<me(this.x,this.z)+.06&&(this.vy=4.7,this.lift=9,x.sfx?.play("hop",this,.4)),e.took("scoop")&&this.scoop(5),e.trigger&&!x.day.hockey?(i.ammo<=0?n.act!=="scoop"&&!this.waitUp&&this.scoop(3):n.act!=="scoop"&&n.act!=="throw"&&(this.charge=Math.min(1,this.charge+t*1.5+(this.charge?0:.12)),n.do("charge",this.charge)),this.waitUp=i.ammo<=0&&n.act!=="scoop"):(this.waitUp=!1,this.charge>0&&(this.launch(this.charge),this.charge=0)),e.took("roll")&&this.y<kt(this.x,this.z)+.1&&this.startBall(),e.took("angel")&&this.startAngel(),e.took("sled")&&this.mount(),e.took("drink")&&x.day.drink()}scoop(t){let e=ts(this.x,this.z,this.y);if(e==="wood"||e==="ice"){x.ui.toast(e==="ice"?"Just ice here. Find some snow.":"Step off onto the snow first.");return}if(this.kid.act==="scoop")return;this.kid.do("scoop"),this.kid.at=0,x.sfx?.play("scoop",this,.8);let i=this.fwd(.42);x.snow.stamp(i.x,i.z,.17,.17,0,.8,.6,Rn),x.puffs.burst(i.x,this.y+.05,i.z,7,.9,{size:.13}),this.giveT=.38,this.giveN=t}launch(t){let e=x.day.s,i=this.kid;e.ammo--,e.stats.thrown++,i.do("throw"),i.at=0;let n=gt(12,25,t),r=-this.camPitch+.2+.1*(1-t),a={x:this.x+Math.sin(this.yaw-.6)*.3,y:this.y+1.22,z:this.z+Math.cos(this.yaw-.6)*.3},o=[Math.sin(this.camYaw)*Math.cos(r)*n,Math.sin(r)*n,Math.cos(this.camYaw)*Math.cos(r)*n],l=null,h=x.day.match?.075:E_;for(let u of[...x.people.filter(d=>!d.hidden&&(!x.day.match?.on||x.day.match.side(d)>0)).map(d=>({x:d.x,y:d.y+(d.duck?1:x.day.match?1.2:.85)*d.kid.scale,z:d.z,vx:(d.v||0)*Math.sin(d.yaw),vz:(d.v||0)*Math.cos(d.yaw)})),...x.items.filter(d=>d.up).map(d=>({...d,vx:0,vz:0,item:1}))]){let d=Vt(u,this);if(d>26||d<1)continue;let f=Math.abs(Gr(Math.atan2(u.x-this.x,u.z-this.z)-this.camYaw)),g=f*(u.item?.7:1);g<h&&(!u.item||this.camPitch<.25)&&(h=g,l=u)}if(l){let u=Vt(l,this),d=u/n*.85,f=Kr(a,{x:l.x+l.vx*d,y:l.y,z:l.z+l.vz*d},n)||Kr(a,{x:l.x+l.vx*d,y:l.y,z:l.z+l.vz*d},n*1.25);if(f){let g=l.item||x.day.match?.97:.86;o=o.map((v,p)=>gt(v,f[p],g))}}x.thrown.throw(a.x,a.y,a.z,o[0],o[1],o[2],this),x.sfx?.play("throw",this,.5+t*.5),this.yaw=this.camYaw;let c=(o[1]+Math.sqrt(Math.max(0,o[1]*o[1]+2*10.5*1.2)))/10.5;!l&&Math.random()<.5&&x.dog?.chase(st(a.x+o[0]*c,-100,100),st(a.z+o[2]*c,-195,74))}startBall(){let t=ts(this.x,this.z,this.y),e=this.fwd(.75);if(t!=="snow"){x.ui.toast("Find some fresh snow to start a ball.");return}if(x.balls.length>7){x.ui.toast("That is a lot of snowballs. Stack a few first.");return}this.kid.do("scoop"),this.kid.at=0,x.sfx?.play("pack",this,.5),this.grab(new mo(e.x,e.z))}grab(t){this.ball=t,t.held=!0,t.vx=t.vz=0,this.set("push"),this.charge=0,x.ui.tip("roll","Walk to push. Snow nobody has touched packs on fastest.")}drop(t=!0){let e=this.ball;e&&(e.held=!1,t&&(e.vx=Math.sin(this.yaw)*Math.min(this.v,2),e.vz=Math.cos(this.yaw)*Math.min(this.v,2))),this.ball=null,this.set("walk")}mate(){let t=this.ball;if(!t)return null;let e=null,i=1.1;for(let n of x.balls)if(n!==t&&!n.lift){let r=Vt(n,t)-n.r-t.r;r<i&&(i=r,e=n)}for(let n of x.snowmen)if(n.by==="you"&&n.radii.length<3&&!x.balls.some(r=>r.lift?.sm===n)){let r=Vt(n,t)-n.radii[0]-t.r;r<i&&(i=r,e=n)}return e}m_push(t,e,i){let n=this.ball;if(!n||!x.balls.includes(n)){this.ball=null,this.set("walk");return}let[r,a]=Kn(this.x,this.z),o=r*Math.sin(this.yaw)+a*Math.cos(this.yaw),l=(3.5-n.r*1.9)*st(1-o*1.6,.35,1.35);this.move(t,e,l,gt(5,2.6,st(n.r))),this.kid.do("push"),e.trigger&&(this.charge=0);let h=n.r+.34,c=n.x,u=n.z,d={x:this.x+Math.sin(this.yaw)*h,z:this.z+Math.cos(this.yaw)*h},f={...d};ln(d,n.r*.8,0)&&(this.x+=d.x-f.x,this.z+=d.z-f.z);for(let p of x.balls)if(p!==n&&!p.lift){let m=Vt(p,d),_=p.r+n.r;if(m<_&&m>.01){let w=(_-m)/m;d.x+=(d.x-p.x)*w,d.z+=(d.z-p.z)*w,this.x+=d.x-f.x,this.z+=d.z-f.z}}n.x=d.x,n.z=d.z,n.y=jt(n.y,me(n.x,n.z),20,t);let v=Math.hypot(n.x-c,n.z-u);if(v>1e-4?(n.moved(v),n.place(n.x-c,n.z-u),this.cr=(this.cr||0)+v,this.cr>.5&&(this.cr=0,x.sfx?.play("creak",this,n.r))):n.place(0,0),e.took("use")){let p=this.mate();if(p){this.ball=null;let m=Kp(n,p,this);this.set("walk"),this.kid.do("scoop"),this.kid.at=0,x.day.s.stats.snowmen+=m.counted?0:1,m.counted=!0}else this.drop(!0)}(e.took("roll")||e.took("jump"))&&this.drop(!1),e.took("drink")&&x.day.drink(),e.took("sled")}startAngel(){if(ts(this.x,this.z,this.y)!=="snow"){x.ui.toast("A snow angel needs clean snow.");return}this.set("angel"),this.kid.do("angel"),this.v=0,x.sfx?.play("flop",this,1),x.puffs.burst(this.x,this.y+.1,this.z,22,1.5,{size:.25})}m_angel(t,e,i){this.v=0;let n=this.mt,r=Math.cos(this.yaw),a=Math.sin(this.yaw),o=(l,h)=>[this.x+r*l+a*h,this.z-a*l+r*h];if(n>.35&&!this.an){this.an=!0;for(let[l,h,c,u]of[[0,-.3,.2,.26],[0,-.8,.17,.17],[.1,.1,.1,.24],[-.1,.1,.1,.24]]){let[d,f]=o(l,h);x.snow.stamp(d,f,c,u,this.yaw,1,.9,Rn)}}if(n>.5){let l=Math.sin(this.kid.at*5.2)*.5+.5;if(this.af=(this.af||0)+t,this.af>.05){this.af=0;for(let h of[-1,1]){let c=-.3-l*1.35;for(let d of[.16,.3,.42]){let[f,g]=o(h*(.18-Math.sin(c)*d),-.5+Math.cos(c)*d);x.snow.stamp(f,g,.075,.075,0,.95,.6,Rn)}let u=l*.38;for(let d of[.25,.42]){let[f,g]=o(h*(.09+Math.sin(u)*d),.02+Math.cos(u)*d);x.snow.stamp(f,g,.07,.07,0,.95,.6,Rn)}}Math.random()<.35&&x.sfx?.play("swish",this,.4)}}n>2.6&&!this.ad&&(this.ad=!0,i.stats.angels++,x.day.finish("angel"),x.snap("Snow angel",0),i.warmth=Math.max(5,i.warmth-5)),(n>3.3||n>1&&(e.took("jump")||e.took("use")))&&(this.set("walk"),this.camPitch=.42,this.an=this.ad=!1,this.kid.do("idle"),this.vy=2.4,this.lift=5),e.clear()}tumble(t,e,i){this.mode!=="tumble"&&(this.mode==="push"&&this.drop(!1),this.mode==="swing"&&this.leaveSeat(),this.sled&&(this.sled.visible=!1),this.set("tumble"),this.kid.do("tumble"),this.kid.at=0,this.tx=t,this.tz=e,this.charge=0,this.run=null,x.sfx?.play("flop",this,1),x.puffs.burst(this.x,this.y+.4,this.z,26,2.6,{size:.32}),i&&x.ui.toast(i),this.air=!1,this.jolt(.35))}m_tumble(t){this.v=0,this.x+=this.tx*t,this.z+=this.tz*t,this.tx*=1-t*3,this.tz*=1-t*3,ln(this,.3),this.mt>1.5&&(this.set("walk"),this.kid.do("idle"),this.wx=this.wz=0)}struck(t){let e=x.day.s;if(this.kid.splat(Math.cos(Math.atan2(t.vx,t.vz)-this.yaw)<0),!(this.safe>0)){if(this.jolt(.22),x.day.match?.on){this.safe=2.1,x.day.match.hit(this,t.who),this.tumble(t.vx*.12,t.vz*.12);return}e.stats.taken++,e.warmth=Math.max(5,e.warmth-3),this.safe=.4,x.ui.splash()}}bowl(){}jolt(t){rt.shake&&(this.shake=Math.max(this.shake,t))}mount(t){let e=x.day.s;if(this.y>kt(this.x,this.z)+.12&&!(this.z<-60)){x.ui.toast("Sleds need snow.");return}if(En(this.x,this.z)){x.ui.toast("Too slippery to get on.");return}this.sledKind(e.sled),this.sled.visible=!0,this.set("sled");let i=Math.hypot(this.wx||0,this.wz||0);this.vx=Math.sin(this.yaw)*(i+.6),this.vz=Math.cos(this.yaw)*(i+.6),this.gv=0,this.air=!1,this.turn=0,this.charge=0,t||(x.sfx?.play("mount",this,1),x.ui.tip("sled","Steer with left and right. Forward pushes off, back brakes, F hops off."))}sledKind(t){this.sk!==t&&(this.sled&&x.scene.remove(this.sled),this.sled=ve("sled_"+t),x.scene.add(this.sled),this.sk=t)}dismount(){this.sled.visible=!1,this.set("walk"),this.kid.do("idle"),this.wx=this.vx*.4,this.wz=this.vz*.4,this.air=!1,this.lift=0,this.vy=0,this.run=null,x.sfx?.play("mount",this,.6)}m_sled(t,e,i){let n=jn[i.sled],r=this.x,a=this.z,o=x.day.race;if(o&&!o.go){this.vx=this.vz=0,this.y=me(this.x,this.z),this.kid.do("sled",0),jh(this.sled,this,...Kn(this.x,this.z)),e.clear();return}let l=Math.hypot(this.vx,this.vz);this.turn=jt(this.turn,e.mx,7,t);let[h,c]=Kn(this.x,this.z,.9);if(this.yaw-=this.turn*t*(this.air?.9:gt(2.5,1.35,st(l/16)))*st(.35+l/4),!this.air){this.vx-=h*7.4*n.pull*t,this.vz-=c*7.4*n.pull*t;let p=Math.sin(this.yaw),m=Math.cos(this.yaw),_=this.vx*p+this.vz*m,w=this.vx*m-this.vz*p,M=w*(1-Math.exp(-n.grip*t));w-=M,_+=Math.abs(M)*.55*Math.sign(_||1);let R=En(this.x,this.z),C=Zn(this.x,this.z)<0;_-=Math.sign(_)*Math.min(Math.abs(_),(.28+(C?1.6:0)+n.drag*Math.abs(_)*(R?.3:1)+.0035*_*_)*t),e.my<-.3&&(_-=Math.sign(_)*Math.min(Math.abs(_),7*t)),e.my>.3&&_<3&&(_+=4.4*t),this.vx=p*_+m*w,this.vz=m*_-p*w,this.lat=w;let y=Math.abs(w)+(e.my<-.3?2:0);l>4&&Math.random()<t*(12+l*2.4)&&x.puffs.add(this.x-p*.35,this.y+.06,this.z-m*.35,(Math.random()-.5)*2.2+m*w*.3,1+Math.random()*1.4+y*.2,(Math.random()-.5)*2.2-p*w*.3,.22+y*.05,.7,{a:.65})}this.x+=this.vx*t,this.z+=this.vz*t;let u=this.x,d=this.z;if(ln(this,.42,Math.max(0,this.y-kt(this.x,this.z)))){if(l>5){this.tumble(-this.vx*.18,-this.vz*.18,l>11?"Wipeout! Totally worth it.":null),x.sfx?.play("crash",this,st(l/14));return}this.vx=(this.x-u)/t*.25+this.vx*.3,this.vz=(this.z-d)/t*.25+this.vz*.3}for(let p of x.people)!p.hidden&&p.mode!=="race"&&l>4&&Vt(p,this)<.75&&Math.abs(p.y-this.y)<1&&p.bowl(this.vx,this.vz);let g=this.air,v=Qu(this,me(this.x,this.z),t);if(v>.28&&(i.stats.air=Math.max(i.stats.air,v),v>.55&&x.ui.pop(`${v.toFixed(1)}s of air`),v>=.95&&x.day.finish("air"),x.sfx?.play("land",this,st(v)),x.puffs.burst(this.x,this.y+.05,this.z,18,2.4,{size:.3,vx:this.vx*.2,vz:this.vz*.2}),this.jolt(Math.min(.4,v*.25))),this.air&&!g&&x.sfx?.play("launch",this,.6),this.air&&this.airT>.55&&!this.shot&&(this.shot=!0,x.snap("Big air",1)),this.air||(this.shot=!1),l=Math.hypot(this.vx,this.vz),i.stats.topSpeed=Math.max(i.stats.topSpeed,l),!this.air&&ts(this.x,this.z,this.y)!=="wood"&&(this.td=(this.td||0)+Math.hypot(this.x-r,this.z-a),this.td>.22)){let p=Math.cos(this.yaw),m=Math.sin(this.yaw),_=this.td*.8;if(this.td=0,i.sled==="runner")for(let w of[-.2,.2])x.snow.stamp(this.x+p*w,this.z-m*w,.03,_,this.yaw,.95,.5,hn);else x.snow.stamp(this.x,this.z,i.sled==="tray"?.24:.28,_,this.yaw,.62,.7,hn)}this.kid.do(this.air&&this.airT>.18?"air":"sled",st(l/16)),jh(this.sled,this,h,c,-this.turn*.14),this.gates(a,t,i),!o&&e.took("sled")?this.air||this.dismount():!o&&l<.35&&Math.hypot(h,c)<.05&&e.my<.3&&this.mt>2.5&&this.dismount(),e.took("use"),e.took("jump"),e.took("roll"),e.took("drink")&&x.ui.toast("Both hands on the sled!")}gates(t,e,i){t<-174&&this.z>=-174&&(this.run={t:0,n:0,i:0,miss:0});let n=this.run;if(n){for(n.t+=e;n.i<Jn.length&&this.z>Jn[n.i].z;){let r=Jn[n.i++];Math.abs(this.x-r.x)<r.w+.15?(n.n++,x.sfx?.play("gate",this,n.n/9),x.ui.run(n,!0)):x.ui.run(n,!1)}n.i===0||this.z<Jn[0].z-20||this.z>-59&&(this.run=null,x.day.ranHill(n))}}rideTow(){this.set("tow"),this.x=It.x-.5,this.z=Math.min(It.z0,this.z),this.th=x.world.grab(this.z),this.yaw=Math.PI,this.camYaw=Math.PI-.55,this.kid.do("tow"),x.sfx?.play("rope",this,1),this.charge=0}m_tow(t,e){this.v=0;let i=x.world.handle(this.th),n=this.z;this.z=Math.min(this.z,Math.max(i.z+.34-x.world.towV*t,this.z-13*t));let r=(n-this.z)/t;if(this.y=me(this.x,this.z),this.yaw=Ge(this.yaw,Math.PI,8,t),this.kid.do("tow"),this.td=(this.td||0)+r*t,this.td>.4){for(let a of[-.1,.1])x.snow.stamp(this.x+a,this.z,.05,.3,0,.7,.4,hn);this.td=0}if(!i.up||this.z<It.z1+.5||e.took("use")||e.took("jump")||e.took("sled")){let a=!i.up||this.z<It.z1+3;this.x-=.9,this.set("walk"),this.kid.do("idle"),this.wx=this.wz=0,a&&(x.ui.tip("top","The run starts between the first two flags. Press F to hop on your sled."),this.camYaw=Math.atan2(Ie(-171)-this.x,-171-this.z))}}sit(t){this.seat=t,t.rider=this,this.set("swing"),this.sa=.12,this.sp=0,this.camYaw=Math.PI}leaveSeat(){this.seat&&(this.seat.rider=null,this.seat=null)}m_swing(t,e){let i=this.seat,n=e.my*Math.sign(this.sp||1);this.v=0,this.sp+=(-5*Math.sin(i.a)+(e.my>.2?1.15*Math.sign(this.sp||1):e.my<-.2?-1.4*Math.sign(this.sp):0))*t,this.sp*=1-t*.06,i.a=st(i.a+this.sp*t,-1.25,1.25),Math.abs(i.a)>=1.24&&(this.sp*=.5);let r=1.95;if(this.x=i.x,this.z=i.z-Math.sin(i.a)*r,this.y=i.y-Math.cos(i.a)*r-.47,this.yaw=0,this.kid.do("swing",st(.5-this.sp*.3)),Math.sign(this.sp)!==this.ss&&(this.ss=Math.sign(this.sp),Math.abs(i.a)>.2&&x.sfx?.play("squeak",this,Math.abs(i.a))),e.took("use")||e.took("jump")){let a=this.sp*r,o=Math.max(0,-this.sp*Math.sin(i.a)*r);this.leaveSeat(),this.set("walk"),this.kid.do("idle"),this.wz=-a*Math.cos(i.a)*1,this.wx=0,this.vy=1.5+o,this.lift=9,Math.abs(a)>3&&x.ui.pop("Big jump!")}}goSlide(){this.set("slide"),this.sl=0}m_slide(t){let e=Bs,i=kt(e.x,e.z),n=[[-1.95,0],[-1.72,.6],[-1.62,1.35],[-1.2,1.64],[-.6,1.62],[.05,1.22],[.4,1],[1.1,.52],[1.6,.32],[2.2,.28],[2.9,0]],r=Math.min(n.length-2,Math.floor(this.sl)),a=this.sl-r,o=n[r],l=n[r+1];this.sl+=t*(r<3?2.6:r<4?1.8:4.6),this.v=r<3?1.6:0,this.x=e.x,this.z=e.z+gt(o[0],l[0],a),this.y=i+gt(o[1],l[1],a),this.yaw=Ge(this.yaw,0,12,t),this.kid.do(r<4?"idle":"slide"),r===4&&!this.sw&&(this.sw=!0,x.sfx?.play("whoop",this,.5)),this.sl>=n.length-1&&(this.sw=!1,this.set("walk"),this.kid.do("idle"),this.wx=0,this.wz=2,x.puffs.burst(this.x,this.y+.05,this.z,14,1.6,{size:.2}))}takeShovel(){if(!this.shov){this.shov=new le;let t=ve("shovel");t.position.set(0,-.95,0),t.rotation.y=Math.PI,this.shov.add(t),this.kid.o.add(this.shov)}this.shov.visible=!0,this.shov.position.set(0,.98,.42),this.shov.rotation.x=-.62,this.set("shovel"),x.ui.tip("shovel","Walk up and down the driveway to clear it. E puts the shovel back.")}m_shovel(t,e){this.move(t,e,3.2,8),this.kid.do("shovel");let i=this.fwd(.95);this.v>.4&&(this.sd=(this.sd||0)+this.v*t,this.sd>.25&&(this.sd=0,x.day.scrape(i.x,i.z,this.yaw))),(e.took("use")||x.day.s.done.shovel&&this.mt>1&&this.sdone)&&(this.shov.visible=!1,this.set("walk")),e.took("roll"),e.took("sled"),e.took("angel")}m_cut(t){let e=this.cutTo;if(e){let i=e.x-this.x,n=e.z-this.z,r=Math.hypot(i,n);if(r>.1){let a=Math.min(e.sp,r/t);this.x+=i/r*a*t,this.z+=n/r*a*t,this.v=jt(this.v,e.sp,9,t),this.yaw=Ge(this.yaw,Math.atan2(i,n),12,t)}else this.cutTo=e.next||null}this.cutTo||(this.v=jt(this.v,0,12,t),this.cutYaw!==void 0&&(this.yaw=Ge(this.yaw,this.cutYaw,6,t))),this.wx=this.wz=0}m_still(t,e){this.v=0,["talk","drink","cheer","wave"].includes(this.kid.act)||this.kid.do("idle"),this.wx=this.wz=0}camera(t,e,i){let n=Math.hypot(this.vx,this.vz),r=this.mode==="sled",a=this.kid;this.shake=Math.max(0,this.shake-e);let o=this.zoom*(rt.camDist||1),l=4.7*o,h=1.28,c=this.camYaw,u=this.camPitch;if(r&&(l=5.6*o+n*.08,h=1.1,n>2)){let m=Math.atan2(this.vx,this.vz);this.camYaw=Ge(this.camYaw,m,1.9,e),this.camPitch=jt(this.camPitch,.3,.8,e)}if(this.mode==="push"&&(l=5.2*o,h=1.1),this.charge>0&&(l=gt(l,3.1,this.charge)),this.mode==="angel"&&(this.camPitch=jt(this.camPitch,1.12,3,e),l=3.9,h=.3),go.set(this.x,this.y+h,this.z),i)this.tgt.copy(go);else{let m=1-Math.exp(-(r?16:12)*e);this.tgt.x+=(go.x-this.tgt.x)*m,this.tgt.z+=(go.z-this.tgt.z)*m,this.tgt.y+=(go.y-this.tgt.y)*(1-Math.exp(-9*e))}let d=this.mode==="walk"?gt(.28,.62,this.charge):0,f=this.tgt.x-Math.cos(c)*d,g=this.tgt.z+Math.sin(c)*d;Js.set(-Math.sin(c)*Math.cos(u),Math.sin(u),-Math.cos(c)*Math.cos(u));let v=l;for(let m=1;m<=14;m++){let _=m/14*l,w=f+Js.x*_,M=this.tgt.y+Js.y*_,R=g+Js.z*_;if(M<kt(w,R)+.22||ic(w,M,R)){v=Math.max(.8,_-l/14);break}}this.cd=v<(this.cd??l)?jt(this.cd??l,v,22,e):jt(this.cd,v,4,e),i&&(this.cd=v),t.position.set(f+Js.x*this.cd,this.tgt.y+Js.y*this.cd,g+Js.z*this.cd);let p=kt(t.position.x,t.position.z)+.22;if(t.position.y<p&&(t.position.y=p),this.shake>0){let m=this.shake*.12;t.position.x+=(Math.random()-.5)*m,t.position.y+=(Math.random()-.5)*m}t.lookAt(f,this.tgt.y,g),this.fov=jt(this.fov,(rt.fov||56)+(r?st(n-5,0,13)*1.35:0)-this.charge*5,5,e),Math.abs(t.fov-this.fov)>.02&&(t.fov=this.fov,t.updateProjectionMatrix()),a.o.visible=this.cd>.95}},E_=.13,ic=(s,t,e)=>{let i=t>kt(s,e)+1.9?.85:.25;return t<8.5&&qr.some(n=>s>n.x0-i&&s<n.x1+i&&e>n.z0-i&&e<n.z1+i)};var id=-42.2,nd=-13.8,qi=Ct.r-1,Qp=-.4,tm=new $t,T_=new be,A_=new P,R_=new P,C_=new Li,em={A:[[62,-25.6],[56.5,-22.5],[62,-16.6]],B:[[62,-30.4],[67.5,-33.5],[62,-39.4]]},I_=(s,t)=>s.A.includes(t),sd,im,nm,sm,P_=()=>{if(!sd){let t=new P(-.2,.78,.3),e=new P(-.26,.05,1),i=new Mi(.017,.017,t.distanceTo(e),6);i.applyQuaternion(new be().setFromUnitVectors(new P(0,1,0),e.clone().sub(t).normalize())),i.translate((t.x+e.x)/2,(t.y+e.y)/2,(t.z+e.z)/2);let n=new nn(.3,.075,.03);n.rotateY(.25),n.translate(e.x+.13,.045,e.z+.02),sd=uo([i.toNonIndexed(),n.toNonIndexed()]),im=new wi({color:"#8a6a45",roughness:.7})}let s=new re(sd,im);return s.castShadow=!0,s},nc=class{constructor(t){let e=t.by,i=x.player;this.day=t,this.A=[i,e.theo,e.bea],this.B=[e.priya,e.marcus,e.oskar],this.all=[...this.A,...this.B],this.a=this.b=0,this.t=150,this.on=!1,this.us="You, Theo, Bea",this.them="Priya, Marcus, Oskar",this.k={x:Ct.x,z:Ct.z,vx:0,vz:0,shot:0},this.free=0,this.keep=0,this.car=null,this.wait=0,this.was=!1,nm||=new Mi(.11,.11,.05,14),sm||=new wi({color:"#1c1d24",roughness:.5}),this.pm=new re(nm,sm),this.pm.castShadow=!0,x.scene.add(this.pm),this.sticks=this.all.map(n=>{let r=P_();return n.kid.o.add(r),r}),this.place()}in(t){return this.all.includes(t)}dir(t){return this.A.includes(t)?-1:1}place(){let t=x.player,e=(i,[n,r],a)=>{i===t?(t.x=n,t.z=r,t.y=me(n,r),t.wx=t.wz=0,t.yaw=t.camYaw=a,t.camPitch=.3):(i.leaveSeat?.(),i.ride=null,i.sledOff(),i.put(n,r),i.mode="plan",i.stage=-1,i.shots=0,i.talking=!1,i.yaw=a,i.hk={vx:0,vz:0,carry:0,seen:-1})};this.A.forEach((i,n)=>e(i,em.A[n],Math.PI)),this.B.forEach((i,n)=>e(i,em.B[n],0)),Object.assign(this.k,{x:Ct.x,z:Ct.z,vx:0,vz:0}),this.car=null,this.free=.4}shoot(t,e,i,n){let r=this.k,a=Math.hypot(e,i)||1;r.x=t.x+e/a*.8,r.z=t.z+i/a*.8,r.vx=e/a*n,r.vz=i/a*n,r.shot++,this.free=.28,this.car=null,t.sw=1,x.sfx?.play("click",r,1),x.sfx?.play("swish",r,.8)}goal(t){let e=t<0,i=this.last&&this.dir(this.last)===t?this.last:null;e?this.a++:this.b++,this.on=!1,x.sfx?.play("whistle",x.player,1),e&&x.sfx?.play("done"),x.ui.score(this);for(let r of this.all)this.dir(r)===t&&(r.kid.do("cheer"),r!==x.player&&(r.cheer=1.4));x.puffs.burst(this.k.x,Qp+.2,this.k.z,14,1.6,{size:.2}),i===x.player&&(this.day.s.stats.goals=(this.day.s.stats.goals||0)+1);let n=this.a>=3||this.b>=3||this.t<=0;x.ui.banner(n?"Final whistle":"Goal!",`${i?i===x.player?"You score":i.name+" scores":e?"Your side scores":"Their side scores"}. ${this.a} to ${this.b}.`),n?this.endT=1.7:this.wait=1.5}update(t){let e=x.player,i=x.input,n=this.k;for(let h of["sled","roll","angel","scoop"])i.took(h);e.kid.do("hockey",e.sw||0),e.sw=Math.max(0,(e.sw||0)-t*4);for(let h of this.all)h!==e&&(h.sw=Math.max(0,(h.sw||0)-t*4));let r=Math.hypot(e.x-Ct.x,e.z-Ct.z);if(r>qi+.3&&(e.x=Ct.x+(e.x-Ct.x)/r*(qi+.3),e.z=Ct.z+(e.z-Ct.z)/r*(qi+.3)),this.endT>0&&(this.endT-=t)<=0){this.day.endHockey();return}this.wait>0&&(this.wait-=t)<=0&&(this.wait=0,this.set=!1,this.hold=1.2,x.ui.fade(()=>{!this.set&&this.day.hockey===this&&(this.set=!0,this.place())})),this.hold>0&&(this.hold-=t)<=0&&(this.set||(this.set=!0,this.place()),this.on=!0,x.sfx?.play("whistle",e,.7)),i.trigger&&this.on&&!this.was&&(e.sw=1,this.car===e||Math.hypot(n.x-e.x,n.z-e.z)<1.3?(this.last=e,this.shoot(e,Math.sin(e.camYaw),Math.cos(e.camYaw),15.5),e.yaw=e.camYaw):x.sfx?.play("swish",e,.5)),this.was=i.trigger,this.on&&(this.t-=t,this.t<=0&&this.a===this.b&&!this.sudden&&(this.sudden=!0,x.ui.banner("All square","Next goal wins.")),this.t<=0&&this.a!==this.b&&(this.on=!1,x.sfx?.play("whistle",e,1),x.ui.banner("Final whistle",`${this.a} to ${this.b}.`),this.endT=1.7),x.ui.score(this)),this.free-=t,this.keep-=t;let o=null,l=1e9;if(this.keep>0&&this.car&&this.on&&this.free<=0&&Math.hypot(n.x-this.car.x,n.z-this.car.z)<1.2)o=this.car;else if(this.free<=0&&this.on)for(let h of this.all){let c=n.x-h.x,u=n.z-h.z,d=Math.hypot(c,u);if(d>1||c*Math.sin(h.yaw)+u*Math.cos(h.yaw)<-.15*d||this.car===e&&h!==e&&this.A.includes(h))continue;let f=d-(h===this.car?.35:0);f<l&&(l=f,o=h)}if(o!==this.car&&o&&(this.last=o,this.keep=.6,this.car&&x.sfx?.play("click",n,.5)),this.car=o,o){let h=o===e?e.wx||0:o.hk.vx,c=o===e?e.wz||0:o.hk.vz,u=o.x+Math.sin(o.yaw)*.64-Math.cos(o.yaw)*.1,d=o.z+Math.cos(o.yaw)*.64+Math.sin(o.yaw)*.1,f=Math.min(1,t*16);n.x+=(u-n.x)*f,n.z+=(d-n.z)*f,n.vx=h,n.vz=c}else for(let h=0;h<3;h++)this.glide(t/3);this.pm.position.set(n.x,Qp+.03,n.z),this.pm.rotation.y+=Math.hypot(n.vx,n.vz)*t}glide(t){let e=this.k,i=e.x,n=e.z,r=Math.exp(-.3*t);e.vx*=r,e.vz*=r,e.x+=e.vx*t,e.z+=e.vz*t;let a=x.player;for(let c of this.all){let u=e.x-c.x,d=e.z-c.z,f=Math.hypot(u,d),g=c===this.A[2]||c===this.B[2],v=Math.hypot(e.vx,e.vz);if(g&&f<1.15&&v>5&&this.last&&this.dir(this.last)!==this.dir(c)){c.hk.seen!==e.shot&&(c.hk.seen=e.shot,Math.random()<(this.last===a?.4:I_(this,c)?.7:.5)&&(e.vx=-e.vx*.4+(Math.random()-.5)*4,e.vz=-e.vz*.4,c.sw=1,x.sfx?.play("click",e,.9)));continue}if(f>.4||f<.001)continue;let p=u/f,m=d/f,_=c===a?a.wx||0:c.hk.vx,w=c===a?a.wz||0:c.hk.vz;e.x=c.x+p*.4,e.z=c.z+m*.4;let M=e.vx-_,R=e.vz-w,C=M*p+R*m;C<0&&(e.vx=M-1.35*C*p+_,e.vz=R-1.35*C*m+w)}for(let[c,u]of[[id,1],[nd,-1]]){let d=(e.z-c)*u;if(!(Math.abs(e.x-62)>.95||d>0||d<-.95)){if((n-c)*u>0&&Math.abs(i-62)<.86){this.goal(u>0?-1:1);return}Math.abs(i-62)>=.95?(e.x=i,e.vx*=-.5):(e.z=n,e.vz*=-.5),x.sfx?.play("tick",e,1)}}let o=e.x-Ct.x,l=e.z-Ct.z,h=Math.hypot(o,l);if(h>qi){let c=o/h,u=l/h,d=e.vx*c+e.vz*u;e.x=Ct.x+c*qi,e.z=Ct.z+u*qi,d>0&&(e.vx-=1.6*d*c,e.vz-=1.6*d*u,d>2&&x.sfx?.play("click",e,.4))}}skate(t,e){let i=this.k,n=x.player,r=this.dir(t),a=r<0,o=a?this.A:this.B,l=a?this.B:this.A,h={x:62,z:r<0?id:nd},c={x:62,z:r<0?nd:id},u=t.hk,d=t===o[2],f=Math.hypot(i.x-t.x,i.z-t.z),g=t.x,v=t.z,p=a?4.8:4.5;if(t.cheer>0)return t.cheer-=e,u.vx*=1-e*3,u.vz*=1-e*3,t.x+=u.vx*e,t.z+=u.vz*e,t.v=0,"cheer";if(this.on&&this.car&&l.includes(this.car)&&f<.85){if((u.poke=(u.poke||0)+e)>(this.car===n?.8:a?.35:.45)){u.poke=-.6;let y=Math.atan2(h.x-i.x,h.z-i.z)+(Math.random()-.5)*1.6;this.last=t,this.shoot(t,Math.sin(y),Math.cos(y),4.5+Math.random()*2)}}else u.poke=Math.min(0,(u.poke||0)+e);if(!this.on)p=0;else if(this.car===t){u.carry+=e;let y=Math.hypot(h.x-t.x,h.z-t.z),E=l.some(L=>Vt(L,t)<1.6);if(g=h.x+(t.x>62?.9:-.9),v=h.z-r*3,d?u.carry>.25:y<(a?8.5:7)&&u.carry>(a?.35:.6)||u.carry>2||E&&u.carry>.6){let L=h.x+(Math.random()-.5)*1.2-i.x,I=h.z-i.z,D=Math.atan2(L,I)+(Math.random()-.5)*(d?.7:a?.34:.46);this.last=t,this.shoot(t,Math.sin(D),Math.cos(D),d?10:st(9.5+y*.3,10.5,13.5)),u.carry=0}}else{u.carry=0;let y=o.find(L=>L!==t&&L!==o[2]),E=!d&&(y===n?f<Vt(n,i)-.3&&this.car!==n:f<=Math.hypot(i.x-y.x,i.z-y.z));if(d){let L=i.x-c.x,I=i.z-c.z,D=Math.hypot(L,I)||1,O=Math.min(2.3,D*.4);g=c.x+L/D*O,v=c.z+I/D*O,D<3.4&&!(this.car&&o.includes(this.car))&&(g=i.x,v=i.z)}else if(E){let L=h.x-i.x,I=h.z-i.z,D=Math.hypot(L,I)||1;g=i.x-L/D*.5+i.vx*.2,v=i.z-I/D*.5+i.vz*.2,p+=.5}else g=st(i.x+(t.x>i.x?4.5:-4.5),50,74),v=i.z+r*3}let m=Math.hypot(g-Ct.x,v-Ct.z);m>qi-.6&&(g=Ct.x+(g-Ct.x)/m*(qi-.6),v=Ct.z+(v-Ct.z)/m*(qi-.6));let _=g-t.x,w=v-t.z,M=Math.hypot(_,w)||1,R=p*Math.min(1,M/1.1);_=_/M*R,w=w/M*R;for(let y of this.all){if(y===t)continue;let E=t.x-y.x,L=t.z-y.z,I=Math.hypot(E,L);I<.85&&I>.01&&(_+=E/I*(.85-I)*6,w+=L/I*(.85-I)*6)}u.vx=jt(u.vx,_,3.4,e),u.vz=jt(u.vz,w,3.4,e),t.x+=u.vx*e,t.z+=u.vz*e;let C=Math.hypot(t.x-Ct.x,t.z-Ct.z);return C>qi+.3&&(t.x=Ct.x+(t.x-Ct.x)/C*(qi+.3),t.z=Ct.z+(t.z-Ct.z)/C*(qi+.3)),t.v=Math.hypot(u.vx,u.vz),t.path=null,t.yaw=Ge(t.yaw,t.v>.7?Math.atan2(u.vx,u.vz):Math.atan2(i.x-t.x,i.z-t.z),7,e),"hockey"}end(){x.scene.remove(this.pm),this.all.forEach((t,e)=>{t.kid.o.remove(this.sticks[e]),t!==x.player&&(t.hk=null,t.stage=-1,t.cheer=0)}),x.player.kid.do("idle"),x.ui.score(null)}},sc=class{constructor(t){let e=kt(Ee.x,Ee.z),i=new wi({color:"#7a5a42",roughness:.85}),n=[],r=(l,h,c,u)=>{l.translate(h,c,u),n.push(l.toNonIndexed())};this.top=e+Ee.h,r(new nn(1.5,.06,.3),Ee.x,this.top-.03,Ee.z);for(let l of[-.62,.62])r(new Mi(.085,.1,Ee.h-.06,9),Ee.x+l,e+(Ee.h-.06)/2,Ee.z);let a=new re(uo(n),i);a.castShadow=a.receiveShadow=!0,t.add(a),this.im=new tn(new Mi(.08,.08,.19,12),new wi({roughness:.35,metalness:.55}),6),this.im.castShadow=!0,this.im.frustumCulled=!1,t.add(this.im);let o=["#d8483e","#e8e2d4","#3f8fb0","#e8a03a","#4f9a6b","#d8483e"];this.c=[[-.18,0],[0,0],[.18,0],[-.09,1],[.09,1],[0,2]].map(([l,h],c)=>(this.im.setColorAt(c,new wt(o[c])),{hx:Ee.x+l,hy:this.top+.095+h*.19,hz:Ee.z,row:h,up:!0})),this.reset()}reset(t){for(let e of this.c)Object.assign(e,{x:e.hx,y:e.hy,z:e.hz,vx:0,vy:0,vz:0,up:!0,fly:!1,rx:0,rz:0,wx:0,wz:0});this.again=0,this.draw(),t&&(x.puffs.burst(Ee.x,this.top+.15,Ee.z,10,1,{size:.16}),x.sfx?.play("clank",Ee,.5))}draw(){this.c.forEach((t,e)=>{tm.compose(A_.set(t.x,t.y,t.z),T_.setFromEuler(C_.set(t.rx,0,t.rz)),R_.set(1,1,1)),this.im.setMatrixAt(e,tm)}),this.im.instanceMatrix.needsUpdate=!0}knock(t,e,i,n){t.up=!1,t.fly=!0,t.vx=e,t.vy=i,t.vz=n,t.wx=(Math.random()-.5)*14,t.wz=(Math.random()-.5)*14}hit(t){if(Math.abs(t.x-Ee.x)>1||Math.abs(t.z-Ee.z)>.6)return!1;let e=this.c.find(i=>i.up&&Math.hypot(t.x-i.x,t.y-i.y,t.z-i.z)<.2);if(!e)return!1;this.knock(e,t.vx*.3+(Math.random()-.5),1.8+Math.random(),t.vz*.3+(Math.random()-.5));for(let i of this.c)i.up&&i.row>e.row&&Math.abs(i.hx-e.hx)<.1*(i.row-e.row)+.1&&this.knock(i,t.vx*.08+(Math.random()-.5)*.8,.4,t.vz*.08+(Math.random()-.5)*.8);if(x.sfx?.play("clank",Ee,1),t.who===x.player){let i=this.c.filter(n=>n.up).length;i?x.ui.pop(`${6-i} of 6`):(this.again=3.6,x.day.swept())}return!0}update(t){let e=!1;for(let i of this.c){if(!i.fly)continue;e=!0,i.vy-=10*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.rx+=i.wx*t,i.rz+=i.wz*t;let n=kt(i.x,i.z)+.08;i.y<n&&(i.y=n,i.vy<-2.5?(i.vy*=-.3,i.vx*=.5,i.vz*=.5,x.sfx?.play("clank",i,.35)):(i.fly=!1,i.rx=Math.PI/2,i.rz=i.x*7,x.puffs.burst(i.x,i.y,i.z,4,.7,{size:.1})))}e&&this.draw(),this.again>0&&(this.again-=t)<=0?this.reset(!0):!this.again&&this.c.some(i=>!i.up&&!i.fly)&&Vt(x.player,Ee)>28&&this.reset()}};var xo=s=>{let t=Math.floor(s/60),e=Math.floor(s%60/5)*5;return`${rt.clock===24?t:(t+11)%12+1}:${String(e).padStart(2,"0")}`},vs=s=>(Ue[s]||ys[s]||jn[s]||{n:s}).n,L_=s=>!!ys[s],Ks=class{constructor(t,e,i,n){this.id=t,this.x=e,this.z=i,this.t=Math.random()*6,this.o=new le;let r=this.m=ve("it_"+t),a=r.geometry;a.computeBoundingBox();let o=a.boundingBox,l=Math.max(o.max.x-o.min.x,o.max.y-o.min.y,o.max.z-o.min.z),h=st(.42/l,.8,3.2);r.scale.setScalar(h),this.rad=h*l/2,r.position.set(-(o.max.x+o.min.x)/2*h,-o.min.y*h,-(o.max.z+o.min.z)/2*h),this.o.add(r),x.scene.add(this.o),n?(this.up=!0,this.y=kt(e,i)+3.05,this.o.rotation.set(.35,e,.3)):this.y=kt(e,i)+.06,this.o.position.set(e,this.y,i),x.items.push(this)}drop(){this.up=!1,this.fall=0,x.sfx?.play("rustle",this,1);let t=Math.atan2(x.player.x-this.x,x.player.z-this.z);this.vx=Math.sin(t)*.9,this.vz=Math.cos(t)*.9,x.puffs.burst(this.x,this.y,this.z,16,1.4,{size:.35,life:1.2,g:4}),x.ui.pop("Got it loose!")}update(t){if(this.t+=t,this.fall!==void 0){this.fall-=10*t,this.y+=this.fall*t,this.x+=this.vx*t,this.z+=this.vz*t;let e=kt(this.x,this.z)+.06;this.y<=e&&(this.y=e,this.fall=void 0,this.o.rotation.set(0,this.x,0),x.puffs.burst(this.x,this.y,this.z,8,1,{size:.16}),x.sfx?.play("pack",this,.3))}else this.up||(this.o.rotation.y+=t*.9);this.o.position.set(this.x,this.y+(this.up?0:.05+Math.sin(this.t*2)*.035),this.z),Vt(this,x.player)<30&&Math.random()<t*1.7&&x.puffs.add(this.x+(Math.random()-.5)*.5,this.y+.15+Math.random()*.5,this.z+(Math.random()-.5)*.5,0,.25,0,.07,.8,{col:[1.6,1.35,.8],a:1,g:-.1,hard:1,grow:-.6})}gone(){x.scene.remove(this.o),x.items.splice(x.items.indexOf(this),1)}},z_={bea:{x:28.6,z:22.5,rot:.25,name:"Countess Fluffington",grow:[[530,[.6],{}],[620,[.6,.46],{}],[690,[.6,.46,.36],{}],[800,null,{eyes:"button"}],[850,null,{nose:"bulb"}],[890,null,{neck:"bowtie",buttons:"brass"}],[925,null,{hat:"tophat"}]]},june:{x:-55.1,z:39.6,rot:Math.PI,name:"Buttons the Second",grow:[[500,[.42],{}],[545,[.42,.32],{eyes:"button"}],[575,null,{buttons:"button",arms:"sticks"}]]},theo:{x:-8.7,z:-24.6,rot:.4,name:"Dr. Theodore Snow",grow:[[905,[.5],{}],[920,[.5,.4],{}],[935,[.5,.4,.3],{nose:"carrot",eyes:"coal"}]]}},rc=class{constructor(){this.s=zu(),this.say=null}begin(){let t=this.s=zu(),e=wn((Date.now()^rt.days*7919)>>>0);this.r=e;for(let o of[...x.items])o.gone();for(let o of[...x.balls])o.gone();for(let o of x.snowmen)x.scene.remove(o.g);x.snowmen.length=0;for(let o of x.people)x.scene.remove(o.kid.o),o.sled&&x.scene.remove(o.sled);x.people.length=0,x.dog&&x.scene.remove(x.dog.m.o),Jp(),x.world.seats.forEach(o=>o.rider=null),this.hockey?.end(),this.hockey=null,x.cans?.reset(),x.min=Bi;for(let o of[...Object.keys(qs),"mom","alder"])x.people.push(new Jh(o));this.by=Object.fromEntries(x.people.map(o=>[o.id,o])),x.dog=new Kh,x.woods?.reset();let i=e.shuffle(Gs.ground);[...Op,...Bp].forEach((o,l)=>{i[l]&&new Ks(o,i[l][0],i[l][1])});let n=e.shuffle(Gs.up);Hp.forEach((o,l)=>new Ks(o,n[l][0],n[l][1],!0));let r=e.shuffle(Gs.dig);x.dog.digs=Gp.map((o,l)=>({id:o,x:r[l][0],z:r[l][1]}));for(let[o,l]of[[9.2,39.6],[-5.4,23.6]])new Ks(o>0?"sticks":"carrot",o,l);this.cells=new Set;let a=ao;this.need=[];for(let o=Math.min(a.z0,a.z1)+.6;o<Math.max(a.z0,a.z1)-.2;o+=.8)for(let l of[-1.15,-.38,.38,1.15])this.need.push([a.x0+l,o]);this.men={},this.beats=[[600,()=>{x.ui.banner("Pond hockey","Priya is picking teams down at the pond.")}],[560,()=>{x.ui.banner("Cocoa is ready","Your porch, whenever you need a warm-up."),this.by.mom.bark("Cocoa's on! Come warm up!",4)}],[705,()=>{x.ui.banner("The forts are ready","Marcus wants you at the park for the big battle."),this.by.marcus.bark("FORT BATTLE! Everybody!",4)}],[790,()=>{x.sky.want=.85,x.ui.tip("flakes","It is snowing. Stand still and look up to catch snowflakes on your tongue.")}],[838,()=>x.ui.banner("Race time on the hill","Oskar is waiting by the rope tow.")],[868,()=>{x.sky.want=0,this.restock()}],[952,()=>x.ui.banner("Snowman contest","Mr. Alder is judging in the park. Dress up your best one, then talk to him.")],[ze-26,()=>x.ui.banner("The sun is going down","When the streetlights come on, head for your porch.")],[ze,()=>{x.ui.banner("The streetlights are on","Time to go home."),x.sfx?.play("mom",this.by.mom,1),this.by.mom.bark("Hoooome time!",5),x.snap("The first streetlight",1)}],[ze+22,()=>{this.by.mom.bark("Dinner! Last call!",5),x.sfx?.play("mom",this.by.mom,1)}],[Xu,()=>this.finishDay(!1)]],this.nag=4,this.contest=null,this.knocked={},this.over=!1,x.player.reset()}add(t,e=1,i){let n=this.s;L_(t)?n.tops[t]+=e:jn[t]?(n.sleds.includes(t)||n.sleds.push(t),n.sled=t):n.bag[t]=(n.bag[t]||0)+e,i||x.ui.got(t,e)}finish(t){let e=this.s;e.done[t]||(e.done[t]=Math.round(x.min),x.ui.did(Qn.find(i=>i.id===t)),x.sfx?.play("done"))}landed(){let t=this.s.stats;t.hits++,x.ui.pop(["Splat!","Got 'em!","Nice throw!","Bullseye!"][t.hits%4]),t.hits>=20&&this.finish("hits")}dug(t){let e=Math.random()*6,i=new Ks(t.id,t.x+Math.cos(e)*.7,t.z+Math.sin(e)*.7);i.fall=3.5,i.vx=Math.cos(e)*.6,i.vz=Math.sin(e)*.6,x.ui.toast("Waffles dug something up!"),++this.s.stats.dug>=3&&this.finish("dig")}restock(){let t=x.player,e=this.r.shuffle(Gs.ground.filter(([i,n])=>Math.hypot(t.x-i,t.z-n)>22&&!x.items.some(r=>Math.hypot(r.x-i,r.z-n)<2)));["sticks","coal","carrot","pebbles","pinecone","button","scarf","cane","marsh","cinnamon","cane","marsh"].forEach((i,n)=>{e[n]&&new Ks(i,e[n][0],e[n][1])}),x.ui.banner("The snow has stopped","It left a few new things lying around the neighborhood.")}stacked(t){x.ui.tip("stack",t.radii.length<3?"Nice. Roll a smaller one for the next layer, or press E on it to dress it up.":"Three high! Press E on your snowman to dress it up."),t.radii.length===3&&x.snap("Stacked three high",1,t),x.snowmen.filter(e=>e.by==="you").length>=3&&this.finish("three")}best(){return x.snowmen.filter(t=>t.by==="you").map(t=>({m:t,j:t.score()})).sort((t,e)=>e.j.total-t.j.total)[0]}dressed(t){let e=t.score();Object.values(t.parts).filter(Boolean).length>=3&&t.radii.length>=2&&(this.s.done.snowman||x.snap(t.name,2,t),this.finish("snowman")),e.set&&!this.s.done.outfit&&(this.finish("outfit"),x.snap(`${t.name}, ${In[e.set]}`,2,t))}drink(){let t=this.s,e=x.player;if(t.cups<=0){x.ui.toast("Your thermos is empty. Mom refills it on your porch.");return}if(t.warmth>96){x.ui.toast("You are plenty warm. Save it for trading.");return}t.cups--,t.stats.cups++,e.kid.do("drink"),e.kid.at=0,t.warmth=Math.min(100,t.warmth+48),x.sfx?.play("sip",e,1),x.ui.pop("Ahh. Toasty.")}scrape(t,e,i){let n=ao;x.snow.stamp(t,e,.5,.34,i,.86,.9,hn),x.sfx?.play("scrape",x.player,.7);for(let a=0;a<3;a++)x.puffs.add(t+(Math.random()-.5)*.8,kt(t,e)+.1,e+(Math.random()-.5)*.3,(Math.random()-.5)*2+Math.sin(i),1.6,(Math.random()-.5)*2+Math.cos(i),.24,.6,{a:.8});if(this.s.done.shovel||Math.abs(t-n.x0)>2.6)return;this.need.forEach(([a,o],l)=>{!this.cells.has(l)&&Math.hypot(a-t,o-e)<.78&&this.cells.add(l)});let r=this.cells.size/this.need.length;x.ui.meter("Driveway",r/.94),r>=.94&&(x.ui.meter(null),this.finish("shovel"),x.player.sdone=!0,x.snap("Mr. Alder's driveway, done",1),this.by.alder.bark("Well, I'll be! Come here, kiddo!",5),this.reward=!0)}target(){let t=x.player,e=[];if(this.hockey)return null;if(!["walk","push","shovel"].includes(t.mode))return t.mode==="tow"?{l:"Let go",fn:null}:t.mode==="swing"?{l:"Jump off",fn:null}:null;if(t.mode==="push"){let r=t.mate();return{l:r?r.radii?"Stack it on top":"Stack it on that one":"Let go",fn:null}}if(t.mode==="shovel")return{l:"Put the shovel back",fn:null};let i=t.fwd(.7),n=(r,a,o,l,h,c=0)=>{Math.hypot(r-t.x,a-t.z)<o&&e.push({l,fn:h,s:Math.hypot(r-i.x,a-i.z)-c})};x.woods?.target(n);for(let r of x.items)!r.up&&r.fall===void 0&&Math.abs(r.y-t.y)<1.5&&n(r.x,r.z,1.35,"Pick up "+vs(r.id).toLowerCase(),()=>this.pick(r),.35);for(let r of x.people)!r.hidden&&!["race"].includes(r.mode)&&!(r.ride&&!["walk","set"].includes(r.ride.s))&&r.mode!=="fight"&&!this.match&&r.kid.act!=="swing"&&n(r.x,r.z,r.adult?2.6:2,"Talk to "+r.name,()=>this.talk(r),r.adult?.8:.2);for(let r of x.balls)!r.lift&&Math.hypot(r.vx,r.vz)<1.5&&n(r.x,r.z,r.r+1.1,"Push the snowball",()=>t.grab(r),.2);for(let r of x.snowmen)n(r.x,r.z,r.radii[0]+1.75,r.by==="you"?"Dress up "+r.name:"Look at "+r.name,()=>r.by==="you"?x.ui.dress(r):x.ui.look(r),.3);n(It.x-.5,It.z0+.4,2.4,"Grab the rope tow",()=>t.rideTow()),n(x.dog.x,x.dog.z,1.15,"Pet Waffles",()=>{x.dog.pet(),t.kid.do("scoop"),t.kid.at=0,this.s.stats.pets++},-.2);for(let r of x.world.seats)r.rider||n(r.x,r.z,1.3,"Swing",()=>{t.sit(r),this.played("swing")});if(n(Bs.x,Bs.z-2,1.4,"Climb the slide",()=>{t.goSlide(),this.played("slide")}),!this.s.done.shovel&&x.min<ze&&n(ao.x0+2.3,ao.z0+1,2.2,"Borrow the snow shovel",()=>{t.sdone=!1,t.takeShovel()}),x.min>=ze){let r=Fe[0];n(r.door.x,r.door.z,2.3,"Go inside for the night",()=>this.finishDay(!0),1.5)}else for(let r of Fe)["lind","okafor","santos","wren"].includes(r.id)&&n(r.door.x,r.door.z,2,"Knock on the door",()=>this.knock(r));return e.sort((r,a)=>r.s-a.s),e[0]||null}pick(t){++this.s.stats.found>=20&&this.finish("find"),this.add(t.id),t.gone(),x.player.kid.do("scoop"),x.player.kid.at=0,x.sfx?.play("pick",x.player,1)}knock(t){if(x.sfx?.play("knock",t.door,1),this.knocked[t.id]){x.ui.toast(`${t.who}: already said hello today.`);return}this.knocked[t.id]=1;let[e,i,n]={lind:['"Snow day visitors! Take some cinnamon, I bought far too much."',"cinnamon",2],okafor:['"Happy snow day! Grab a candy cane off the tree. Grab three."',"cane",3],santos:[`"Our kids are all at their cousins'. You can have their hockey sticks for the day!"`,"hockey",1],wren:['"You look cold! Here, marshmallows. And take this old scarf, dear."',"marsh",2]}[t.id];setTimeout(()=>{x.sfx?.play("door",t.door,1),x.ui.talk({who:t.who,line:e,opts:[{t:"Thank you!",fn:()=>{this.add(i,n),t.id==="wren"&&this.add("scarf"),Object.keys(this.knocked).length>=4&&this.finish("doors")}}]})},600)}played(t){let e=this.s.play||={};e[t]=1,e.swing&&e.slide&&setTimeout(()=>this.finish("play"),2500)}talk(t){let e=this.s,i=x.player,n=[];t.talking=!0,x.speaker=t,i.set("still"),i.yaw=Math.atan2(t.x-i.x,t.z-i.z),i.kid.do("talk");let r=()=>{t.talking=!1,x.speaker=null,i.mode==="still"&&i.set("walk"),i.kid.do("idle")},a,o=x.min,l=t.d,h=u=>u[Math.floor(Math.random()*u.length)],c=(u,d)=>(t.kid.face="talk",t.faceT=Math.min(3.2,.5+u.length*.04),x.sfx?.voice(t,u.length),u);if(t.id==="mom"){if(o>=ze)a="There you are! Look at those cheeks. Ready to come in and tell me everything?",n.push({t:"Go inside for the night",fn:()=>{r(),this.finishDay(!0)},stay:1});else if(o>=e.refillAt&&e.cups<e.cap){let u=!e.met;e.met=1,a=u?"Morning, snow bunny! Here is your thermos. Cocoa keeps you warm, and I hear it trades well too. Be home when the streetlights come on.":h(["One thermos, filled to the top. Careful, it is hot.","Back already? Let me feel your hands. Goodness! More cocoa, right now.","Fresh pot. Are you sharing it? Good."]),e.cups=e.cap,e.warmth=100,e.refillAt=o+30,u&&this.add("marsh",2,!0),x.sfx?.play("pour",t,1),x.ui.pop(`Thermos full: ${e.cap} cups`)}else a=e.cups>=e.cap?"Your thermos is still full, sweetheart. Go play!":"The next pot is still warming up. Give me a little while.";e.warmth=100}else if(t.id==="alder")if(this.reward)this.reward=!1,a="Cleaned it right to the edges! Take my old top hat. And my big thermos, it holds eight. A worker needs a proper thermos.",this.add("tophat"),this.add("cinnamon",2),e.cap=8,e.cups=Math.min(8,e.cups+4);else if(o>=950&&o<Xu&&t.stage>0){let u=this.best();this.contest?a=`${this.contest.name} was the talk of the park. Get along home soon, now.`:u?(a="Contest time. I take this very seriously. Shall I look at your best one?",n.push({t:`Enter ${u.m.name}`,fn:()=>{r(),this.judging(u)},stay:1})):a="Contest is open! But I do not see a snowman with your name on it. There is still a little daylight."}else a=e.done.shovel?h(["Best driveway on the street, thanks to you.","I judge the snowmen at four. I like a good hat, between you and me."]):"Fifty winters I have shoveled this driveway. My back says this is not one of them. The shovel is there by the garage, if you want to earn something nice.";else{let u=!e.friend[t.id];e.friend[t.id]=1,a=o<690?h(l.hi):o<930?h(l.noon):h(l.late),u&&o<900&&(a=l.hi[0]),o>=480&&n.push({t:"Trade cocoa",fn:()=>{x.ui.trade(t,r)},stay:1}),t.id==="marcus"&&o>=685&&o<ze-20&&(a=e.done.fort?l.noon[1]:o<850?"Everybody is here. You, Theo and June against me, Oskar and Bea. First to twelve!":a,n.unshift({t:e.fought?"Play another round":"Start the fort battle",fn:()=>{r(),this.startMatch()},stay:1})),t.id==="oskar"&&o>=785&&o<ze-15&&(a=e.done.race?"Again? Good. I was going easy on you before.":"Top to bottom, through the flags. If you win, you can borrow Grandpa's runner sled.",n.unshift({t:"Race Oskar",fn:()=>{r(),this.startRace()},stay:1})),t.id==="priya"&&o>=598&&o<ze-20&&!this.match&&(!e.done.puck&&o<700&&(a="Pond hockey! Three a side, first to three goals. You, Theo and Bea against me, Marcus and Oskar."),n.unshift({t:e.skated?"Play hockey again":"Play pond hockey",fn:()=>{r(),this.startHockey()},stay:1})),t.id==="bea"&&this.contest&&(a=this.contest.place===1?"Fine. Yours was better. This year.":"A very respectable entry. I mean that.")}c(a),n.push({t:t.id==="mom"||t.id==="alder"?"Bye!":"See you!",fn:null}),x.ui.talk({who:t.name,line:a,opts:n,done:r})}worth(t,e){return e?t.d.fav===e?4:3:2}giveCup(t,e){let i=this.s;if(i.cups<=0||e&&i.tops[e]<=0)return!1;i.cups--,e&&i.tops[e]--;let n=this.worth(t,e);return i.traded[t.id]=(i.traded[t.id]||0)+n,x.sfx?.play("pour",t,.7),t.kid.do("drink"),t.kid.at=0,e===t.d.fav?t.d.love:e?"Ooh, fancy. Thanks!":"Thanks! That hits the spot."}claim(t,e){let i=this.s,n=t.d.offers[e];return(i.traded[t.id]||0)<n?!1:(i.traded[t.id]-=n,this.add(e,1),i.stats.trades++,(i.who||=new Set).add(t.id),i.who.size>=4&&this.finish("trade"),(i.sold||={})[t.id+e]=1,x.sfx?.play("trade",t,1),!0)}startMatch(){let t=this.by,e=x.player,i=[e,t.theo,t.june],n=[t.marcus,t.oskar,t.bea],r=this.s;r.fought=!0,x.ui.fade(()=>{let a=this.match={on:!1,t:135,a:0,b:0,side:l=>i.includes(l)?-1:n.includes(l)?1:0,in:l=>i.includes(l)||n.includes(l),foes:l=>l<0?n:i,hit:(l,h)=>{let c=a.side(l),u=a.side(h);!a.on||!c||!u||c===u||l.safe>0&&l!==e||(u<0?a.a++:a.b++,l!==e&&(l.safe=2.4,l.down=1.5,l.vx=-c*-.6,l.vz=0,l.b={s:"run",w:null},l.kid.do("tumble"),l.kid.at=0,x.puffs.burst(l.x,l.y+.7,l.z,18,2,{size:.28})),h===e&&(r.stats.hits++,r.stats.hits>=20&&this.finish("hits"),x.ui.pop("Hit!"),Math.random()<.5&&l.bark?.(l.d.hit[0],1.6)),x.sfx?.play("whistle",l,.25),x.ui.score(a),(a.a>=12||a.b>=12)&&this.endMatch())}},o=(l,h,c,u)=>{l.leaveSeat?.(),l.mode==="sled"&&l.dismount(),l!==e?(l.ride=null,l.sledOff(),l.put(h,c),l.mode="plan",l.stage=-1,l.b={s:"hide",t:1+Math.random(),w:null},l.shots=0):(e.x=h,e.z=c,e.y=me(h,c),e.camYaw=u,e.camPitch=.16,e.set("still")),l.yaw=u};i.forEach((l,h)=>o(l,ki.x-10.2,ki.z+[0,-4.4,4.4][h],Math.PI/2)),n.forEach((l,h)=>o(l,ki.x+10.2,ki.z+(h-1)*4.6,-Math.PI/2)),r.ammo=5,x.ui.score(a),x.ui.count(()=>{a.on=!0,e.set("walk"),x.sfx?.play("whistle",e,1),x.ui.tip("fort","Walls stop snowballs. Duck behind one, pop out and throw. First to twelve.")})})}endMatch(){let t=this.match;if(!t?.on)return;t.on=!1;let e=t.a>t.b,i=this.s;x.sfx?.play("whistle",x.player,1);for(let n of x.people)t.in(n)&&(n.b=null,n.kid.do("cheer"),n.waveT=0);e&&(x.player.kid.do("cheer"),x.snap("We took the forts!",1)),setTimeout(()=>{x.ui.score(null),this.match=null;for(let r of x.people)r.stage=-1,r.safe=0;let n=e&&!i.done.fort;n&&this.add("medal"),e||this.add("cane",1,!0),x.ui.card({title:e?"Your side wins":t.a===t.b?"A perfect tie":"Marcus's side wins",big:`${t.a} to ${t.b}`,text:e?n?'Marcus hands over the gold medal. "Wear it. Or put it on a snowman. You earned it."':'"Rematch tomorrow. And the day after that."':'Marcus gives you a candy cane. "You nearly had us. Go again whenever you want."',ok:"Good game!"}),e&&this.finish("fort")},1500)}startHockey(){let t=x.player,e=this.s;e.skated=!0,x.ui.fade(()=>{t.mode==="push"&&t.drop(!1),t.mode==="sled"&&t.dismount(),t.set("walk"),t.charge=0;let i=this.hockey=new nc(this);x.ui.score(i),x.ui.count(()=>{i.on=!0,x.sfx?.play("whistle",t,1),x.ui.tip("puck","Skate into the puck to carry it. Click to shoot where you are looking. First to three.")})})}endHockey(){let t=this.hockey,e=this.s;if(!t)return;let i=t.a>t.b,n=i&&!e.done.puck;t.end(),this.hockey=null;for(let r of t.all)r!==x.player&&r.kid.do(i===t.A.includes(r)?"cheer":"idle");i&&(x.snap("Pond hockey champions",1),this.finish("puck")),n?this.add("goggles"):this.add(i?"cinnamon":"cane",1,!0),x.ui.card({title:i?"Your side wins":"Priya's side wins",big:`${t.a} to ${t.b}`,text:n?'Priya pulls the ski goggles off her hat. "Winner keeps the goggles. That is the rule. I just made it up."':i?'"Again! I have a new theory about angles." She gives you some cinnamon.':'"Good game. You skate like you mean it." She hands you a candy cane.',ok:"Good game!"})}swept(){let t=this.s.stats;t.sweeps=(t.sweeps||0)+1,x.ui.pop("Clean sweep!"),x.sfx?.play("done"),this.finish("cans"),t.sweeps===1&&x.snap("Six cans, all down",0)}startRace(){let t=x.player,e=this.by.oskar,i=this.s;x.ui.fade(()=>{t.mode==="push"&&t.drop(!1),this.race={go:!1,t:0,times:{}},e.leaveSeat(),e.ride=null,e.put(Ie(-183)-1.3,-183),e.mode="race",e.skill=1+Math.min(.06,(rt.best.wins||0)*.015),e.yaw=0,e.gv=0,t.x=Ie(-183)+1.4,t.z=-183,t.y=me(t.x,t.z),t.yaw=0,t.camYaw=0,t.camPitch=.25,t.wx=t.wz=0,t.mount(!0),x.ui.count(()=>{this.race.go=!0,t.vz=3.2,e.rv=3.2,x.sfx?.play("whistle",t,1)})})}ranHill(t){let e=this.s,i=this.race,n=t.t;e.stats.run=e.stats.run?Math.min(e.stats.run,n):n,e.stats.gates=Math.max(e.stats.gates,t.n);let r=t.n>=6&&(!rt.best.run||n<rt.best.run);if(r&&(rt.best.run=+n.toFixed(2),Ei()),t.n>=6&&this.finish("hill"),x.ui.runDone(t,r),i){let a=i.t,o=i.times.oskar;this.race=null;let l=!o||a<o;setTimeout(()=>{if(l){this.finish("race"),rt.best.wins=(rt.best.wins||0)+1,Ei();let h=!e.sleds.includes("runner");h&&this.add("runner",1,!0),x.snap("Beat Oskar down the hill",1),x.ui.card({title:"You beat Oskar",big:`${a.toFixed(1)}s`,text:h?`"Huh." He looks at his grandpa's runner sled, then at you. "Bring it back tomorrow."`:'"One more. I almost had it that time."',ok:"Great race!"})}else this.add("cinnamon",1,!0),x.ui.card({title:"Oskar wins this one",big:`${(a-o).toFixed(1)}s behind`,text:'"Stay low in the groove and do not brake before the ramps." He gives you some cinnamon for your cocoa.',ok:"I want a rematch"})},1400)}}judging(t){let e=t.j,i=x.snowmen.find(r=>r.by==="bea")?.score().total||80,n=e.total>=i?1:e.total>=60?2:3;this.contest={name:t.m.name,place:n,total:e.total,bea:i},this.s.ribbon=n,x.snap(`${t.m.name} at the contest`,2,t.m),rt.ribbons=[...rt.ribbons,n].slice(-40),Ei(),x.ui.judge(t.m,e,n,i,()=>{this.finish("ribbon"),n===1&&this.by.bea.bark("...It IS a good hat.",3)})}finishDay(t){if(this.over)return;this.over=!0;let e=x.player;e.mode==="sled"&&e.dismount(),e.mode==="push"&&e.drop(!1),this.match=null,this.race=null,this.hockey?.end(),this.hockey=null,x.ui.score(null),t&&this.finish("home"),e.set("still"),e.kid.do("wave"),x.snap(t?"Home by streetlight":"A little late getting home",t?1:0);let i=Object.keys(this.s.done).length,n=i>=17?3:i>=11?2:i>=5?1:0;rt.days++,rt.best.todo=Math.max(rt.best.todo||0,i),rt.best.air=Math.max(rt.best.air||0,+this.s.stats.air.toFixed(2)),rt.best.top=Math.max(rt.best.top||0,+this.s.stats.topSpeed.toFixed(1));let r=this.best();r&&(rt.best.man=Math.max(rt.best.man||0,r.j.total)),Ei(),setTimeout(()=>x.ui.ending(t,n),1600)}update(t){let e=this.s,i=x.player;for(;this.beats.length&&x.min>=this.beats[0][0];)this.beats.shift()[1]();if(this.over)return;if(this.match?.on&&(this.match.t-=t,x.ui.score(this.match),this.match.t<=0&&this.endMatch(),Vt(i,ki)>24&&(this.nag-=t,this.nag<0&&(this.nag=6,x.ui.toast("The battle is back at the forts!")))),this.race?.go&&(this.race.t+=t),this.hockey?.update(t),x.cans?.update(t),(i.gaze=x.sky.snowing>.35&&i.mode==="walk"&&i.v<.4&&i.camPitch<-.1&&!this.hockey&&!this.match?.on)&&(this.fl=(this.fl??1.3)-t)<0){this.fl=.8+Math.random()*1.2;let o=++e.stats.flakes;x.ui.pop(o===1?"Caught a snowflake!":`${o} snowflakes`),x.sfx?.play("pick"),o>=10&&this.finish("flakes")}Vt(i,Ee)<9&&x.ui.tip("cans","Six cans on a plank. Knock them all off with snowballs.");for(let o of[...x.items])o.update(t);for(let[o,l]of Object.entries(z_)){let h=this.men[o];for(let c=(h?.st??-1)+1;c<l.grow.length&&x.min>=l.grow[c][0];c++){let[,u,d]=l.grow[c];h||(h=this.men[o]=new Zs(l.x,l.z,l.rot,u,{by:o,name:l.name}),x.snow.stamp(l.x,l.z,1.1,1.1,0,.4,.9,lo)),u&&(h.radii=[...u]),Object.assign(h.parts,d),h.st=c,h.build(),x.min>Bi+5&&(h.wob=.6)}}let r=Fe[0].porch,a=i.x>r.x0&&i.x<r.x1&&i.z>r.z0&&i.z<r.z1;e.warmth=st(e.warmth+(a?6:-(1+.5*(x.sky.snowing||0)+(i.mode==="sled"?.4:0)+(x.min>960?.4:0))*100/(rt.len*24))*t,4,100),e.warmth<25&&!this.cold&&(this.cold=!0,x.ui.toast("Brrr. Drink some cocoa (C) or warm up on your porch.")),e.warmth>40&&(this.cold=!1),this.reward&&Vt(i,this.by.alder)<9&&i.mode==="walk"&&!this.rw&&(this.rw=!0,this.by.alder.bark("Come and get your reward!",3))}};var rm=s=>s*s*(3-2*s),am=1045,ac=s=>new P(...s),oc=Fe[0],Di=oc.door,js=[{t:6.2,min:am,snow:1,a:[-21.5,1.15,29.6],b:[-19.2,1.5,30.4],la:[-12,4.3,35.2],lb:[-11,3.6,36],fov:44,veil:"#070b1c",say:[[.7,"","Sunday night. The snow started just after the streetlights came on."]]},{t:6.4,min:am,snow:1,a:[-7.5,1.3,28.5],b:[-5.2,2.3,30.6],la:[0,3.2,44],lb:[.4,3.9,44],fov:40,veil:"#f7faff",say:[[.5,"","It kept on falling, past bedtime and all through the night."],[3.5,"","You went to sleep with your fingers crossed."]]},{t:7,min:Bi,snow:0,a:[15,15.5,63],b:[7,11.5,51],la:[-4,5,-40],lb:[-8,4,-60],fov:50,veil:"#f7faff",say:[[1.1,"On the kitchen radio","\u201C\u2026and that makes it official. Every school in the county is closed today.\u201D"]],on:s=>s.morning()},{t:7.6,min:Bi,snow:0,a:[-6.2,1.2,39.8],b:[-8.2,1.7,36.8],fov:44,veil:"#f7faff",follow:1,say:[[2.3,"Mom","\u201CCocoa is on the porch when you get cold. And be home when the streetlights come on!\u201D"]],on:s=>s.door()},{t:2,min:Bi,snow:0,home:1}],lc=class{constructor(t,e){this.done=e,this.el=t.r.querySelector("#cine"),this.veil=this.el.querySelector("u"),this.cap=this.el.querySelector("div"),this.i=-1,this.t=0,this.pos=new P,this.at=new P,this.q0=new be,this.p0=new P;let i=x.player;i.set("cut"),i.cutTo=null,i.cutYaw=Math.PI,i.x=Di.x,i.z=Di.z-.25,i.yaw=Math.PI,i.v=0,i.kid.o.visible=!1,x.dog.x=Di.x+.9,x.dog.z=Di.z-.5,this.out=!1;for(let n of x.people)n.hidden=!0,n.kid.o.visible=!1;for(let n of x.items)n.o.visible=!1;for(let n of x.world.lamps)n.on=1;this.el.hidden=!1,this.el.classList.remove("in"),this.veil.style.background="#070b1c",this.veil.style.opacity=1,requestAnimationFrame(()=>this.el.classList.add("in")),this.key=n=>{["Enter","Space","KeyE","Escape"].includes(n.code)&&!n.repeat&&(n.preventDefault(),this.skip())},addEventListener("keydown",this.key),this.el.querySelector("button").onclick=()=>this.skip(),this.next()}next(){let t=js[++this.i];if(this.t=0,this.said=0,this.cap.innerHTML="",!t)return this.end();x.min=t.min,x.sky.snowing=x.sky.want=t.snow,t.home&&(this.p0.copy(x.cam.position),this.q0.copy(x.cam.quaternion),this.f0=x.cam.fov,this.el.classList.remove("in"),x.snapCam=!0),t.on?.(this)}morning(){for(let t of x.people)t.hidden=!1,t.kid.o.visible=!0;for(let t of x.items)t.o.visible=!0;x.sfx.force=null,x.sfx.play("radio"),setTimeout(()=>this.live&&x.sfx.voice({x:x.player.x,z:x.player.z,adult:!0,id:"radio",d:{voice:.78}},70),1150)}door(){let t=x.player,e=x.dog;this.out=!0,t.kid.o.visible=!0,t.kid.do("idle"),x.sfx.play("door",Di,1),t.cutTo={x:Di.x,z:oc.step.z-.4,sp:3.4,next:{x:Di.x,z:Di.z-7.2,sp:4.6}},t.cutYaw=void 0,e.m.o.visible=!0,setTimeout(()=>this.live&&e.bark(),500)}get live(){return x.cut===this}update(t){let e=js[this.i];if(!e)return;this.t+=t;let i=x.player,n=x.day.by.mom;for(;e.say&&this.said<e.say.length&&this.t>=e.say[this.said][0];){let[,r,a]=e.say[this.said++];this.cap.innerHTML=`<p class="${r==="Mom"?"":r?"radio":"tale"}">${r?`<small>${r}</small>`:""}${a}</p>`,r==="Mom"&&(n.waveT=2.6,n.kid.face="talk",n.faceT=3,x.sfx.voice(n,a.length))}e.follow&&(!i.cutTo&&this.t>3.1&&!this.waved&&(this.waved=!0,i.cutYaw=0,setTimeout(()=>{this.live&&(i.kid.do("wave"),i.kid.at=0)},350)),this.t>6&&(i.cutYaw=Math.PI)),this.t>=e.t&&this.next()}late(){this.out||(x.player.kid.o.visible=!1,x.dog.m.o.visible=!1,x.dog.x=Di.x+.9,x.dog.z=Di.z-.5)}camera(t,e){let i=js[this.i],n=x.player;if(!i)return;let r=st(this.t/i.t);if(i.home){n.camYaw=Math.PI,n.camPitch=.2,n.camera(t,e,this.t<=e);let c=rm(r);t.position.lerpVectors(this.p0,t.position,c),t.quaternion.slerpQuaternions(this.q0,t.quaternion.clone(),c),t.fov=gt(this.f0,56,c),t.updateProjectionMatrix(),n.kid.o.visible=!0,this.veil.style.opacity=0;return}let a=rm(r*.92+.04);if(this.pos.lerpVectors(ac(i.a),ac(i.b),a),i.follow){let c=this.at;this.t<=e&&c.set(Di.x-.5,1.7,Di.z);let u=n.y+.95,d=x.day.by.mom,f=Math.min(1,e*2.6);c.x+=(gt(n.x,d.x,.6)-c.x)*f,c.y+=(u+.2-c.y)*f,c.z+=(gt(n.z,d.z,.47)-c.z)*f}else this.at.lerpVectors(ac(i.la),ac(i.lb),a);t.position.copy(this.pos),t.lookAt(this.at),t.fov!==i.fov&&(t.fov=i.fov,t.updateProjectionMatrix());let o=!js[this.i+1]||js[this.i+1].home,l=st(this.t/.7),h=o?1:st((i.t-this.t)/.55);this.veil.style.background=h<1?i.veil:js[this.i-1]?.veil||"#070b1c",this.veil.style.opacity=1-Math.min(l,h)}skip(){this.gone||js[this.i]?.home||(this.gone=!0,x.ui.fade(()=>this.end()))}end(){if(this.ended)return;this.ended=!0,removeEventListener("keydown",this.key),this.el.classList.remove("in"),this.el.hidden=!0,this.cap.innerHTML="",this.veil.style.opacity=0;let t=x.player,e=x.dog;x.min=Bi,x.sky.snowing=x.sky.want=0,x.sfx.force=null;for(let i of x.people)i.hidden=!1,i.kid.o.visible=!0;for(let i of x.items)i.o.visible=!0;e.m.o.visible=!0,this.out||(e.x=oc.step.x-1.2,e.z=oc.step.z-4.9),t.x=Di.x,t.z=Di.z-7.2,t.yaw=t.camYaw=Math.PI,t.camPitch=.2,t.cutTo=null,t.v=0,t.kid.o.visible=!0,t.kid.do("idle"),t.set("walk"),x.snapCam=!0,x.cam.fov!==56&&(x.cam.fov=56,x.cam.updateProjectionMatrix()),rt.intro=1,Ei(),this.done()}};var k_=s=>s*s*(3-2*s),od=Math.hypot(Le.out.x-Le.x,Le.out.z-Le.z),es=(Le.out.x-Le.x)/od,is=(Le.out.z-Le.z)/od,yo=Math.atan2(es,is),Yi={x:Le.x+es*3.3,z:Le.z+is*3.3},jr={x:Le.x+.6,z:Le.z+.4},rd=[[.7,"A sleigh. A real one, and it came down hard."],[4.9,"Whatever was pulling it never left."],[7.3,"It looks right at you."],[10.6,"Then it is gone, into trees too thick to follow."]],un=[0,4.3,9.1,13.3,14.9],ad=class{constructor(t){this.o=new le,this.b=new le,this.o.add(this.b);let e=(n,r,a,o,l)=>{let h=new le;return h.position.set(a,o,l),h.add(ve(n)),r.add(h),h};e("deer_body",this.b,0,0,0),this.h=e("deer_head",this.b,0,.5,.54),this.l=[[-.11,.3],[.11,.3],[-.11,-.3],[.11,-.3]].map(([n,r])=>e("deer_leg",this.b,n,-.1,r)),this.tl=e("deer_tail",this.b,0,.08,-.5);let i=this.glint=new Rs(new cs({map:Oh(),color:"#ff3b26",transparent:!0,opacity:.7,blending:xn,depthWrite:!1,fog:!1}));i.scale.setScalar(.55),i.position.set(0,.012,.3),this.h.add(i),this.ph=0,this.t=0,this.down=1,this.turn=0,t.add(this.o)}update(t,e,i,n=0){this.t+=t,this.ph+=t*(2+e*1.25);let r=this.t,a=Math.sin(this.ph),o=Math.cos(this.ph),l=ae(.5,5,e),h=l*.95,c=Math.min(1,t*7);this.l[0].rotation.x=Math.sin(this.ph)*h,this.l[1].rotation.x=Math.sin(this.ph+.5)*h,this.l[2].rotation.x=-Math.sin(this.ph+.25)*h,this.l[3].rotation.x=-Math.sin(this.ph+.75)*h,this.b.position.y=.745+Math.max(0,a)*.34*l,this.b.rotation.x=-o*.17*l,this.down+=((i?1:0)-this.down)*c,this.turn+=(n-this.turn)*c;let u=this.down;this.h.rotation.set(u*1.18+Math.sin(r*5)*.05*u-l*.2+Math.sin(r*1.1)*.02,this.turn,0),this.tl.rotation.x=-.3-l*1.1+Math.sin(r*9)*.12*(1-u*.6),this.glint.material.opacity=.62+Math.sin(r*2.3)*.14}},hc=class{constructor(t){this.deer=new ad(x.scene),this.el=t.r.querySelector("#cine"),this.veil=this.el.querySelector("u"),this.cap=this.el.querySelector("div"),this.ban=t.r.querySelector("#banner"),this.pos=new P,this.at=new P,this.p0=new P,this.q0=new be,this.film={update:e=>this.play(e),late(){},camera:(e,i)=>this.shoot(e,i)},this.key=e=>{["Enter","Space","KeyE","Escape"].includes(e.code)&&!e.repeat&&x.cut===this.film&&(e.preventDefault(),this.skip())},addEventListener("keydown",this.key),this.reset()}reset(){x.cut===this.film&&this.end(),this.s="wait",this.x=Yi.x,this.z=Yi.z,this.yaw=yo+1.9,this.v=0,this.ring=6,this.graze=4,this.place(),this.deer.o.visible=!0,this.deer.down=1}place(){let t=this.deer.o;t.position.set(this.x,kt(this.x,this.z)-.02,this.z),t.rotation.y=this.yaw}target(t){t(jr.x,jr.z,3.2,"Look at the sleigh",()=>x.ui.toast(this.s==="gone"?"The harness is empty. Hoofprints lead off into the trees, and stop.":"Painted red, with brass rails. One runner has snapped clean off."),1)}update(t){let e=x.player,i=Math.hypot(e.x-Le.x,e.z-Le.z);this.s==="gone"||i>90||this.s==="wait"&&((this.graze-=t)<-2.4&&(this.graze=3+Math.random()*5),this.deer.update(t,0,this.graze>0,this.graze>0?0:Math.sin(x.time*.9)*.5),i<44&&(this.ring-=t)<0&&(this.ring=7+Math.random()*7,x.sfx?.play("jingle",this,.45)),i<Le.r+1.2&&e.mode==="walk"&&x.on&&!x.cut&&!x.ui.modal&&!x.day.over&&!x.day.match&&!x.day.race&&this.begin())}begin(){let t=x.player;this.s="cut",this.t=0,this.said=0,this.shot=-1,x.cut=this.film,t.v=0,t.vx=t.vz=0,t.charge=0,t.yaw=Math.atan2(Yi.x-t.x,Yi.z-t.z),t.kid.do("idle"),this.ban.className="",this.el.hidden=!1,this.cap.innerHTML="",this.veil.style.background="#070b1c",this.veil.style.opacity=0,requestAnimationFrame(()=>this.el.classList.add("in")),this.el.querySelector("button").onclick=()=>this.skip(),this.graze=9,this.heard=0}play(t){this.t+=t;let e=this.t,i=this.deer;for(;this.said<rd.length&&e>=rd[this.said][0];)this.cap.innerHTML=`<p class="tale">${rd[this.said++][1]}</p>`;if(e>5.9&&!this.heard&&(this.heard=1,this.graze=0,x.sfx?.play("jingle",this,.8)),e>9.6&&this.heard<2&&(this.heard=2,x.sfx?.play("jingle",this,1)),e>9.6){this.yaw+=Math.atan2(Math.sin(yo-this.yaw),Math.cos(yo-this.yaw))*Math.min(1,t*7),this.v=Math.min(11,this.v+t*14);let r=Math.max(0,Math.cos(yo-this.yaw));this.x+=es*this.v*r*t,this.z+=is*this.v*r*t,this.place(),(this.x-Le.x)*es+(this.z-Le.z)*is>od-1&&(i.o.visible=!1)}let n=Math.atan2(x.player.x-this.x,x.player.z-this.z)-this.yaw;i.update(t,this.v,this.graze>0,e>9.6?0:st(Math.atan2(Math.sin(n),Math.cos(n)),-1.2,1.2)),e>=un[4]&&this.end()}shoot(t,e){let i=this.t,n=x.player,r=i<un[1]?0:i<un[2]?1:i<un[3]?2:3,a=st((i-un[r])/(un[r+1]-un[r])),o=k_(a),l=(u,d,f)=>kt(u,d)+f,h=this.shot!==r;this.shot=r;let c=44;if(r===0){let u=Le.x-2.2,d=Le.z+4.4,f=Le.x+1.4,g=Le.z+3.9;this.pos.set(gt(u,f,o),gt(l(u,d,1.25),l(f,g,.95),o),gt(d,g,o)),this.at.set(jr.x,l(jr.x,jr.z,.6),jr.z)}else if(r===1){let u=-is,d=es,f=Yi.x+u*2.9-es*1.8,g=Yi.z+d*2.9-is*1.8,v=Yi.x+u*2.3-es*1.3,p=Yi.z+d*2.3-is*1.3;this.pos.set(gt(f,v,o),gt(l(f,g,1),l(v,p,1.1),o),gt(g,p,o)),this.at.set(Yi.x,l(Yi.x,Yi.z,gt(.75,1.2,ae(5.9,6.9,i))),Yi.z),c=36}else if(r===2){let u=n.x-es*2.3-is*1.1,d=n.z-is*2.3+es*1.1;this.pos.set(u,l(u,d,1.5),d);let f=l(this.x,this.z,1);h&&this.at.set(this.x,f,this.z);let g=Math.min(1,e*5);this.at.x+=(this.x-this.at.x)*g,this.at.y+=(f-this.at.y)*g,this.at.z+=(this.z-this.at.z)*g,c=gt(40,31,o)}else{h&&(this.p0.copy(t.position),this.q0.copy(t.quaternion),this.f0=t.fov,this.el.classList.remove("in"),this.cap.innerHTML="",n.camYaw=yo+Math.PI,n.camPitch=.2),n.camera(t,e,h),t.position.lerpVectors(this.p0,t.position,o),t.quaternion.slerpQuaternions(this.q0,t.quaternion.clone(),o),t.fov=gt(this.f0,rt.fov||56,o),t.updateProjectionMatrix(),this.veil.style.opacity=0;return}t.position.copy(this.pos),t.lookAt(this.at),t.fov!==c&&(t.fov=c,t.updateProjectionMatrix()),this.veil.style.opacity=r===2?1-st((i-un[2])/.45):1-Math.min(r?st((i-un[r])/.45):1,st((un[r+1]-i)/.4))}skip(){this.s!=="cut"||this.t>=un[3]||x.ui.fade(()=>this.end())}end(){if(this.s!=="cut")return;this.s="gone",this.deer.o.visible=!1,this.el.classList.remove("in"),this.el.hidden=!0,this.cap.innerHTML="",this.veil.style.opacity=0,x.cut=null,x.snapCam=!0;let t=x.day?.s?.stats;t&&(t.deer=1),rt.deer=(rt.deer||0)+1,Ei(),x.ui.toast("Nobody is ever going to believe this.")}};var vo=(s,t,e)=>{let i=document.createElement(s);return t&&(i.className=t),e!==void 0&&(i.innerHTML=e),i},Zt=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Qs=new P,D_='<svg viewBox="0 0 24 24"><path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" class="cup"/><path d="M17 10h2a2.5 2.5 0 0 1 0 5h-2" class="line"/><path d="M8 5c0-1.500 1.500-1.500 1.500-3M12.500 5c0-1.500 1.500-1.500 1.500-3" class="line steam"/></svg>',om=s=>`<svg class="ribbon" viewBox="0 0 64 90"><path d="M22 44 12 88l12-8 8 8V48zM42 44l10 44-12-8-8 8V48z" fill="${s[1]}"/><circle cx="32" cy="28" r="26" fill="${s[0]}"/><circle cx="32" cy="28" r="18" fill="#fffaf0"/><text x="32" y="37" text-anchor="middle">${s[2]}</text></svg>`,lm={1:["#3d63b0","#2c4a8c","1"],2:["#d8483e","#a5342c","2"],3:["#e8e2d4","#c9c1ae","3"]},hm=s=>`<svg class="star ${s?"on":""}" viewBox="0 0 24 24"><path d="m12 2 3 6.600 7 .8-5.200 4.800L18.300 21 12 17.500 5.700 21l1.500-6.800L2 9.400l7-.8z"/></svg>`,_o=class{constructor(t,e){this.r=t,this.ic=e,this.tips=new Set,this.barks=new Map,this.modal=null,t.innerHTML=`<div id="hud" hidden>
      <div id="sky"><svg viewBox="0 0 220 96"><path id="arc" d="M14 84 Q110 -44 206 84"/><g id="arclamp"><path d="M196 84V66q0-5 5-5"/><circle cx="203" cy="62" r="3.500"/></g><g id="arcsun"><circle r="10"/></g><path class="hz" d="M4 85H216"/></svg><b id="time"></b></div>
      <div id="peek"></div>
      <div id="pack"><div id="cups"></div><div id="warm"><i></i><svg viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a4.600 4.600 0 0 1 8-3 4.600 4.600 0 0 1 8 3c0 6-8 11-8 11z"/></svg></div></div>
      <div id="hands"><div id="ammo"></div></div>
      <div id="dot"><i></i></div><div id="prompt" hidden></div><div id="loose" hidden>Click to look around</div><div id="meter" hidden><span></span><i><b></b></i></div><div id="runbox" hidden></div><div id="score" hidden></div>
      <div id="pops"></div><div id="barks"></div><div id="splash"></div></div>
      <div id="notes" aria-live="polite"></div><div id="banner" aria-live="polite"></div>
      <div id="pad" hidden><div id="stick"><i></i></div><div id="btns"></div></div>
      <div id="cine" hidden><u></u><i class="t"></i><i class="b"></i><div></div><button>Skip <span>Enter</span></button></div><div id="veil"></div><div id="modal" hidden></div><div id="count"></div>`;for(let i of["hud","arcsun","arclamp","time","peek","cups","warm","ammo","dot","prompt","loose","meter","runbox","score","pops","notes","banner","pad","stick","btns","veil","modal","count","splash","sky"])this[i]=t.querySelector("#"+i);this.bk=t.querySelector("#barks"),t.addEventListener("pointerover",i=>{i.target.closest("button")&&x.sfx?.play("tick")}),t.addEventListener("click",i=>{i.target.closest("button")&&x.sfx?.play("click")}),this.buildPad(),this.ck={}}icon(t){return`<img src="${this.ic[t]||""}" alt="">`}set(t,e,i){this.ck[t]!==e&&(this.ck[t]=e,i(e))}frame(t,e){if(this.held&&!x.cut){let d=this.held;this.held=null,this.showBanner(...d)}let i=x.day.s,n=x.player,r=st((x.min-Bi)/(ze+8-Bi)),a=r,o=(1-a)**2*14+2*(1-a)*a*110+a*a*206,l=(1-a)**2*84+2*(1-a)*a*-44+a*a*84;this.set("sun",`translate(${o.toFixed(1)} ${l.toFixed(1)})`,d=>this.arcsun.setAttribute("transform",d)),this.set("t",xo(x.min),d=>this.time.textContent=d),this.set("lamp",x.min>=ze,d=>this.sky.classList.toggle("lit",d)),this.set("late",x.min>ze-45,d=>this.sky.classList.toggle("late",d)),this.set("cups",i.cups+"/"+i.cap,()=>{this.cups.innerHTML=Array.from({length:i.cap},(d,f)=>`<span class="${f<i.cups?"full":""}">${D_}</span>`).join("")}),this.set("w",Math.round(i.warmth),d=>{this.warm.querySelector("i").style.width=d+"%",this.warm.classList.toggle("cold",d<25)}),this.set("am",`${i.ammo}${n.mode==="sled"||n.mode==="push"}`,()=>{this.ammo.innerHTML=n.mode==="walk"||n.mode==="still"?Array.from({length:5},(d,f)=>`<i class="${f<i.ammo?"on":""}"></i>`).join(""):""}),this.dot.style.opacity=n.mode==="walk"&&(i.ammo>0||n.charge>0)?1:0,this.dot.style.setProperty("--c",n.charge.toFixed(2));let h=this.modal||n.mode==="still"?null:x.target;this.set("pr",h?.l||"",d=>{this.prompt.hidden=!d,d&&(this.prompt.innerHTML=`<kbd>${x.input.last==="pad"?"A":"E"}</kbd>${Zt(d)}`),this.useB&&(this.useB.textContent=d||""),this.useB?.classList.toggle("on",!!d)}),this.set("loose",!this.modal&&x.input.loose,d=>{this.loose.hidden=!d}),n.mode==="sled"?(this.runbox.hidden=!n.run,n.run&&n.run.i&&(this.runbox.querySelector("b").textContent=n.run.t.toFixed(1)+"s")):this.runHold||(this.runbox.hidden=!0);let c=innerWidth,u=innerHeight;for(let[d,f]of this.barks){f.t-=t,Qs.set(d.x,(d.y||0)+(d.kid?1.62*d.kid.scale:1.05),d.z);let g=Qs.distanceTo(e.position);Qs.project(e);let v=Qs.z<1&&g<34&&f.t>0&&Math.abs(Qs.x)<1.1;f.e.style.opacity=v?Math.min(1,f.t*3):0,f.e.style.transform=`translate(-50%,-100%) translate(${((Qs.x*.5+.5)*c).toFixed(1)}px,${((-Qs.y*.5+.5)*u).toFixed(1)}px) scale(${st(1.15-g/46,.6,1).toFixed(2)})`,f.t<=0&&(f.e.remove(),this.barks.delete(d))}this.set("td",Object.keys(i.done).join()+Math.floor(x.min/10),()=>this.todoPeek())}todoPeek(){let t=x.day.s.done,e=["snowman","find","doors","hits","trade","angel","cans","puck","play","hill","shovel","dig","fort","flakes","outfit","air","three","race","giant","ribbon","home"].map(r=>Qn.find(a=>a.id===r)),i=x.min,n=e.filter(r=>!t[r.id]&&!(r.id==="fort"&&i<660)&&!(r.id==="puck"&&i<598)&&!(r.id==="flakes"&&(i<790||i>870))&&!(r.id==="race"&&i<800)&&!(r.id==="ribbon"&&i<900)&&!(r.id==="home"&&i<ze-20));i>ze-20&&n.sort((r,a)=>(a.id==="home")-(r.id==="home")),this.peek.innerHTML=n.slice(0,3).map(r=>`<p>${Zt(r.t)}</p>`).join("")+`<small>${this.touch?"":"<kbd>Tab</kbd>"} ${Object.keys(t).length} of ${Qn.length} done</small>`}bark(t,e,i=2.8){let n=this.barks.get(t);n||(n={e:vo("div","bark")},this.bk.append(n.e),this.barks.set(t,n)),n.e.textContent=e,n.t=i}note(t,e="",i=3.6){let n=vo("div","note "+e,t);for(this.notes.append(n);this.notes.children.length>4;)this.notes.firstChild.remove();setTimeout(()=>{n.classList.add("off"),setTimeout(()=>n.remove(),400)},i*1e3)}toast(t){this.lt===t&&performance.now()-this.ltt<2500||(this.lt=t,this.ltt=performance.now(),this.note(Zt(t)))}tip(t,e){this.tips.has(t)||rt.hints===!1||(this.tips.add(t),this.note(Zt(e),"tip",7))}got(t,e){this.note(`${this.icon(t)}<span><b>${Zt(vs(t))}</b>${e>1?" \xD7"+e:""}${Ue[t]?`<em>${Zt(In[Ue[t].set])}</em>`:ys[t]?"<em>For trading cocoa</em>":"<em>New sled</em>"}</span>`,"item",3.2)}did(t){this.note(`<svg class="tick" viewBox="0 0 24 24"><path d="m4 13 5 6L20 5"/></svg><span><em>Done</em><b>${Zt(t.t)}</b></span>`,"did",4.6),this.peekN=(this.peekN||0)+1}pop(t){let e=vo("div","popup",Zt(t));for(this.pops.append(e);this.pops.children.length>3;)this.pops.firstChild.remove();setTimeout(()=>e.remove(),1300)}showBanner(t,e){if(x.cut){this.held=[t,e],this.banner.className="";return}this.banner.innerHTML=`<h2>${Zt(t)}</h2><p>${Zt(e)}</p>`,this.banner.className="",this.banner.offsetWidth,this.banner.className="go",x.sfx?.play("beat")}splash_(){}meterSet(t,e){this.meter.hidden=!t,t&&(this.meter.querySelector("span").textContent=t,this.meter.querySelector("b").style.width=st(e)*100+"%")}run(t,e){this.runbox.hidden=!1,this.runbox.innerHTML=`<b>${t.t.toFixed(1)}s</b><span>${Jn.map((n,r)=>`<i class="${r<t.i?t.hits?.[r]?"ok":"no":""}"></i>`).join("")}</span>`,(t.hits||=[])[t.i-1]=e;let i=this.runbox.querySelectorAll("i")[t.i-1];i&&(i.className=e?"ok pop":"no")}runDone(t,e){this.runbox.hidden=!1,this.runHold=!0,this.runbox.innerHTML=`<b>${t.t.toFixed(1)}s</b><em>${t.n} of ${Jn.length} flags${e?", new best!":""}</em>`,setTimeout(()=>{this.runHold=!1},4200)}score_(t){if(this.score.hidden=!t,t){let e=Math.max(0,Math.ceil(t.t));this.set("sc",`${t.a}-${t.b}-${e}`,()=>{this.score.innerHTML=`<span class="us"><em>${t.us||"You, Theo, June"}</em><b>${t.a}</b></span><time>${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}</time><span class="them"><b>${t.b}</b><em>${t.them||"Marcus, Oskar, Bea"}</em></span>`})}else this.ck.sc=null}fade(t){this.veil.classList.add("on"),setTimeout(()=>{t(),x.snapCam=!0,setTimeout(()=>this.veil.classList.remove("on"),120)},420)}count_(t){let e=3,i=()=>{x.on&&(this.count.innerHTML=`<b>${e||"Go!"}</b>`,x.sfx?.play("count",null,e?.4:1),e-- >0?setTimeout(i,800):(t(),setTimeout(()=>this.count.innerHTML="",700)))};setTimeout(i,700)}open(t,e,{onClose:i,keep:n}={}){if(this.modal?.onClose&&!n){let o=this.modal.onClose;this.modal.onClose=null,o()}this.modal={onClose:i,cls:e};let r=this.modalEl=this.r.querySelector("#modal");return r.className=e,r.hidden=!1,r.innerHTML=t,x.input.playing=!1,x.input.free(),x.input.clear(),this.hudShow(),r.querySelector("[data-first],button")?.focus?.({preventScroll:!0}),r}close(){if(!this.modal)return;let t=this.modal.onClose;this.modal=null;let e=this.r.querySelector("#modal");e.hidden=!0,e.innerHTML="",x.input.clear(),x.on&&(x.input.playing=!0,x.input.grab()),this.hudShow(),t?.()}hudShow(){let t=this.modal&&!["talk","dress"].includes(this.modal.cls);this.hud.hidden=!x.on||!!t,this.notes.hidden=["end","title"].includes(this.modal?.cls),this.pad.hidden=!x.on||!this.touch||!!this.modal,document.body.classList.toggle("inmodal",!!this.modal)}key(t){let e=this.r.querySelector("#modal");if(this.modal){for(let i=1;i<=5;i++)t.took("n"+i)&&e.querySelectorAll(".opts button")[i-1]?.click();t.took("use")&&(document.activeElement===document.body||!e.contains(document.activeElement)||x.input.last==="keys"&&this.modal.cls==="talk")&&e.querySelector("[data-first]")?.click(),(t.took("pause")||t.took("bag")&&this.modal.cls==="bag")&&this.modal.esc!==!1&&e.querySelector("[data-x]")?.click(),t.clear()}}talk({who:t,line:e,opts:i,done:n}){let r=this.open(`<div class="say"><h3>${Zt(t)}</h3><p></p><div class="opts">${i.map((l,h)=>`<button ${h===0?"data-first":""} ${h===i.length-1?"data-x":""}><kbd>${h+1}</kbd>${Zt(l.t)}</button>`).join("")}</div></div>`,"talk",{onClose:n}),a=r.querySelector("p"),o=0;clearInterval(this.ty),this.ty=setInterval(()=>{o+=2,a.textContent=e.slice(0,o),o>=e.length&&clearInterval(this.ty)},18),r.querySelectorAll("button").forEach((l,h)=>l.onclick=()=>{clearInterval(this.ty);let c=i[h];c.stay?(this.modal&&(this.modal.onClose=null),this.close()):this.close(),c.fn?.()})}trade(t,e){let i=x.day,n=i.s,r=`${t.d.fav==="marsh"?"Marshmallows are":t.d.fav==="cane"?"A candy cane is":"Cinnamon is"} ${t.name}'s favorite.`,a=o=>{let l=n.traded[t.id]||0,h=`<div class="sheet"><h2>Trading with ${Zt(t.name)}</h2><p class="sub">${Zt(r)}</p><div class="cols"><section><h4>Hand over a cup <small>${n.cups} left</small></h4><div class="give">${[null,"marsh","cane","cinnamon"].map(u=>`<button data-g="${u||""}" ${n.cups<=0||u&&!n.tops[u]?"disabled":""}>${u?this.icon(u):this.icon("mug")}<span>${u?ys[u].n:"Plain cocoa"}<em>${u?n.tops[u]+" left":"always good"}</em></span><b>+${i.worth(t,u)}</b></button>`).join("")}</div></section>
      <section><h4>${Zt(t.name)}'s things <small><b class="pts">${l}</b> points to spend</small></h4><div class="goods">${Object.entries(t.d.offers).map(([u,d])=>{let f=jn[u]&&n.sleds.includes(u);return`<button data-b="${u}" ${l<d||f?"disabled":""}>${this.icon(u)}<span>${Zt(vs(u))}<em>${f?"You have this":Ue[u]?Zt(In[Ue[u].set]):jn[u]?"Faster sled":"Topping"}</em></span><b>${d}</b></button>`}).join("")}</div></section></div><footer><button class="main" data-x data-first>Done trading</button></footer></div>`,c=o?this.open(h,"trade",{onClose:e}):Object.assign(this.r.querySelector("#modal"),{innerHTML:h});c.querySelectorAll("[data-g]").forEach(u=>u.onclick=()=>{let d=i.giveCup(t,u.dataset.g||null);d&&(r=`"${d}"`,x.sfx?.voice(t,d.length),a())}),c.querySelectorAll("[data-b]").forEach(u=>u.onclick=()=>{i.claim(t,u.dataset.b)&&(r=`Traded for ${vs(u.dataset.b).toLowerCase()}.`,a())}),c.querySelector("[data-x]").onclick=()=>this.close()};a(!0)}dress(t){let e=x.day.s,i=Gh.find(r=>!t.parts[r]&&Object.keys(e.bag).some(a=>e.bag[a]>0&&Ue[a].slot.includes(r)))||"hat";x.focus=t;let n=r=>{let a=t.score(),o=Object.keys(e.bag).filter(f=>e.bag[f]>0&&Ue[f].slot.includes(i)),l=t.parts[i],h=`<div class="side"><label class="nm"><span>Name</span><input maxlength="22" value="${Zt(t.name)}" aria-label="Snowman name"></label><div class="marks">${[1,2,3].map(f=>hm(a.stars>=f)).join("")}<b>${a.total}</b></div><p class="sub">${t.radii.length<2?"Stack another ball on top to give it a head.":a.set?`Full outfit: ${Zt(In[a.set])}`:a.bonus?"Almost an outfit. One more part that matches!":"Parts from the same set look best together."}</p>
      <div class="slots">${Gh.map(f=>`<button data-s="${f}" class="${f===i?"on":""}">${t.parts[f]?this.icon(t.parts[f]):"<i></i>"}<span>${f}</span></button>`).join("")}</div><h4>${i}</h4><div class="parts">${l?`<button data-off>${this.icon(l)}<span>Take off<em>${Zt(vs(l))}</em></span></button>`:""}${o.map(f=>`<button data-i="${f}">${this.icon(f)}<span>${Zt(vs(f))}<em>${Zt(In[Ue[f].set])}</em></span><b>\xD7${e.bag[f]}</b></button>`).join("")||(l?"":'<p class="none">Nothing for this yet. Look around the neighborhood, or trade for something.</p>')}</div><footer><button data-x class="main">Looks great</button></footer></div>`,c=r?this.open(h,"dress",{onClose:()=>{x.focus=null,x.player.mode==="still"&&x.player.set("walk"),x.day.dressed(t)}}):Object.assign(this.r.querySelector("#modal"),{innerHTML:h}),u=c.querySelector("input");u.oninput=()=>{t.name=u.value.trim()||"Snow Friend"},c.querySelectorAll("[data-s]").forEach(f=>f.onclick=()=>{i=f.dataset.s,n()});let d=()=>{t.parts[i]&&(e.bag[t.parts[i]]=(e.bag[t.parts[i]]||0)+1,t.parts[i]=null)};c.querySelector("[data-off]")?.addEventListener("click",()=>{d(),t.build(),n()}),c.querySelectorAll("[data-i]").forEach(f=>f.onclick=()=>{if(t.radii.length<2){this.toast("It needs a head first. Stack another ball on top.");return}d();let g=f.dataset.i;e.bag[g]--,t.parts[i]=g,t.wob=.7,t.build(),x.sfx?.play("place",t,1);let v=Gh.find(p=>!t.parts[p]&&Object.keys(e.bag).some(m=>e.bag[m]>0&&Ue[m].slot.includes(p)));v&&(i=v),n()}),c.querySelector("[data-x]").onclick=()=>this.close()};x.player.set("still"),n(!0)}look(t){let e=t.score();this.note(`<span><b>${Zt(t.name)}</b><em>Built by ${Zt(qs[t.by]?.n||"you")}. ${e.total} points so far.</em></span>`,"",4)}card({title:t,big:e,text:i,ok:n}){let r=this.open(`<div class="sheet small"><h2>${Zt(t)}</h2>${e?`<p class="big">${Zt(e)}</p>`:""}<p>${Zt(i)}</p><footer><button class="main" data-x data-first>${Zt(n||"Okay")}</button></footer></div>`,"card");r.querySelector("[data-x]").onclick=()=>this.close()}judge(t,e,i,n,r){let a=[["Size",e.size],["Stacking",e.stack],["Parts",e.dress],[e.set?In[e.set]:"Matching outfit",e.bonus]],o=this.open(`<div class="sheet small judge">${om(lm[i])}<h2>${Zt(t.name)}</h2><p class="sub">${i===1?"First place! Mr. Alder takes his hat off to you.":i===2?`Second place. "Very fine work. Bea's had the edge on outfit."`:'Third place. "A good honest snowman."'}</p><table>${a.map(([l,h])=>`<tr><td>${Zt(l)}</td><td>${h}</td></tr>`).join("")}<tr class="tot"><td>Your score</td><td>${e.total}</td></tr><tr><td>Bea's Countess Fluffington</td><td>${n}</td></tr></table><footer><button class="main" data-x data-first>${i===1?"Take the ribbon":"Thank you, Mr. Alder"}</button></footer></div>`,"card",{onClose:r});x.sfx?.play(i===1?"win":"done"),o.querySelector("[data-x]").onclick=()=>this.close()}bag(){let t=x.day.s,e=x.player,i=this.tab||"list",n=r=>{let a=i==="list"?`<ul class="todo">${Qn.map(h=>`<li class="${t.done[h.id]?"ok":""}"><svg viewBox="0 0 24 24"><path d="m4 13 5 6L20 5"/></svg><div><b>${Zt(h.t)}</b><em>${t.done[h.id]?"Done at "+xo(t.done[h.id]):Zt(h.h)}</em></div></li>`).join("")}</ul>`:i==="map"?this.map():`<div class="bagrow"><h4>Cocoa toppings</h4><div class="tiles">${Object.keys(ys).map(h=>`<div>${this.icon(h)}<span>${ys[h].n}</span><b>\xD7${t.tops[h]}</b></div>`).join("")}</div><h4>Sled</h4><div class="tiles pick">${t.sleds.map(h=>`<button data-sled="${h}" class="${t.sled===h?"on":""}">${this.icon(h)}<span>${jn[h].n}</span></button>`).join("")}</div><h4>Snowman parts</h4>${Object.entries(In).map(([h,c])=>{let u=Object.keys(Ue).filter(f=>Ue[f].set===h),d=u.filter(f=>t.bag[f]>0||x.snowmen.some(g=>g.by==="you"&&Object.values(g.parts).includes(f))).length;return`<div class="set"><h5>${Zt(c)} <small>${d} of ${u.length}</small></h5><div>${u.map(f=>`<span class="${t.bag[f]>0?"":"no"}" title="${Zt(vs(f))}">${this.icon(f)}${t.bag[f]>1?`<b>\xD7${t.bag[f]}</b>`:""}</span>`).join("")}</div></div>`}).join("")}</div>`,o=`<div class="sheet book"><nav>${[["list","Things to do"],["bag","Bag"],["map","Map"]].map(([h,c])=>`<button data-t="${h}" class="${h===i?"on":""}">${c}</button>`).join("")}</nav>${a}<footer><button class="main" data-x data-first>Back to the snow</button></footer></div>`,l=r?this.open(o,"bag"):Object.assign(this.r.querySelector("#modal"),{innerHTML:o});l.querySelectorAll("[data-t]").forEach(h=>h.onclick=()=>{i=this.tab=h.dataset.t,n()}),l.querySelectorAll("[data-sled]").forEach(h=>h.onclick=()=>{t.sled=h.dataset.sled,n()}),l.querySelector("[data-x]").onclick=()=>this.close()};n(!0)}map(){let i=l=>(l+103).toFixed(1),n=l=>(l+206).toFixed(1),r=x.player,a=(l,h,c,u="")=>`<text x="${i(l)}" y="${n(h)}" class="${u}">${Zt(c)}</text>`,o="";for(let l=-184;l<-58;l+=4)o+=`${o?"L":"M"}${i(Ie(l))} ${n(l)}`;return`<div class="map"><svg viewBox="0 0 206 290"><rect width="206" height="290" class="land"/><g class="cont">${[34,62,92,122].map(l=>`<path d="M0 ${l+12}Q103 ${l-18} 206 ${l+12}"/>`).join("")}</g><path d="M${i(-103)} ${n(pe.z)}H${i(pe.cx)}" class="road"/><circle cx="${i(pe.cx)}" cy="${n(pe.cz)}" r="${pe.r-2}" class="road c"/><circle cx="${i(Ct.x)}" cy="${n(Ct.z)}" r="${Ct.r}" class="pond"/><path d="${o}" class="run"/><path d="M${i(It.x)} ${n(It.z0)}V${n(It.z1)}" class="tow"/>${Fe.map(l=>`<rect x="${i(l.x-4.5)}" y="${n(l.z-4)}" width="9" height="8" rx="1.500" class="house ${l.id==="home"?"me":""}"/>`).join("")}${x.people.filter(l=>!l.hidden).map(l=>`<g class="who"><circle cx="${i(l.x)}" cy="${n(l.z)}" r="2.600" fill="${l.d.look.jacket}"/><text x="${(l.x+107).toFixed(1)}" y="${(l.z+208.2).toFixed(1)}">${Zt(l.name)}</text></g>`).join("")}${x.snowmen.filter(l=>l.by==="you").map(l=>`<g class="sm"><circle cx="${i(l.x)}" cy="${n(l.z)}" r="2.200"/><circle cx="${i(l.x)}" cy="${n(l.z-3)}" r="1.500"/></g>`).join("")}${a(0,59,"Home","big")}${a(-20,-124,"The long hill","big")}${a(Ct.x,Ct.z+1,"Pond","big")}${a(ki.x,ki.z+10,"Forts")}${a(-24,-10,"Playground")}${a(-72,-30,"Woods","big")}${a(io.x,io.z-9,"Contest")}${a(47,-62,"Rope tow")}<g transform="translate(${i(r.x)} ${n(r.z)}) rotate(${(180-r.yaw*57.3).toFixed(0)})" class="you"><path d="M0-6 4.500 5 0 2.500-4.500 5z"/></g></svg></div>`}settings(t,e=0){let i=c=>Math.round(c*100)+"%",n={master:i,music:i,sfx:i,res:i,sens:c=>(+c).toFixed(1),fov:c=>Math.round(c)+"\xB0"},r=(c,u,d,f,g,v)=>`<label class="sl"><span>${c}</span><input type="range" data-k="${u}" min="${f}" max="${g}" step="${v}" value="${d}"><b>${n[u](d)}</b></label>`,a=(c,u,d)=>`<div class="seg"><span>${c}</span><div>${d.map(([f,g])=>`<button data-seg="${u}" data-v="${f}" class="${String(rt[u])===String(f)?"on":""}">${g}</button>`).join("")}</div></div>`,o=[[!0,"On"],[!1,"Off"]],l=this.open(`<div class="sheet small opts2"><h2>Settings</h2><div class="cols2">
      <section><h4>Sound</h4>${r("Volume","master",rt.vol.master,0,1,.05)}${r("Music","music",rt.vol.music,0,1,.05)}${r("Sounds","sfx",rt.vol.sfx,0,1,.05)}
      </section><section><h4>Controls</h4>${r("Look speed","sens",rt.sens,.3,2.5,.1)}${a("Look up and down","invert",[[!1,"Normal"],[!0,"Flipped"]])}${a("Running","run",[["hold","Hold Shift"],["tap","Tap Shift"],["always","Always"]])}
      </section><section><h4>Camera</h4>${r("Field of view","fov",rt.fov,44,80,1)}${a("Distance","camDist",[[.78,"Close"],[1,"Normal"],[1.3,"Far"]])}${a("Screen shake","shake",o)}
      </section><section><h4>Screen</h4>${a("Text size","text",[[.88,"Small"],[1,"Normal"],[1.15,"Large"],[1.3,"Huge"]])}${a("Hints","hints",o)}${a("Clock","clock",[[12,"12 hour"],[24,"24 hour"]])}${a("Frame counter","fps",[[!1,"Off"],[!0,"On"]])}
      </section><section><h4>Picture</h4>${a("Quality","quality",[["auto","Auto"],["low","Fast"],["mid","Nice"],["high","Best"]])}${r("Sharpness","res",rt.res,.5,1,.05)}${a("Frame limit","cap",[[0,"None"],[30,"30"],[60,"60"]])}${a("Shadows","shadows",o)}${a("Glow","glow",o)}</section></div>
      <footer class="stack"><button class="main" data-x data-first>Done</button><button data-reset>Reset to defaults</button></footer></div>`,"card",{onClose:null}),h=l.querySelector(".sheet");h.scrollTop=e,l.querySelectorAll("input").forEach(c=>c.oninput=()=>{let u=c.dataset.k,d=+c.value;u in rt.vol?rt.vol[u]=d:rt[u]=d,c.nextElementSibling.textContent=n[u](d),x.sfx?.levels(),Ei(),x.applyOptions?.(u)}),l.querySelectorAll("[data-seg]").forEach(c=>c.onclick=()=>{let u=c.dataset.seg,d=c.dataset.v;rt[u]=d==="true"?!0:d==="false"?!1:isNaN(+d)?d:+d,Ei(),c.parentNode.querySelectorAll("button").forEach(f=>f.classList.toggle("on",f===c)),u==="quality"&&x.setQuality(),x.applyOptions?.(u)}),l.querySelector("[data-reset]").onclick=()=>{let c=rt.quality;vp(),Ei(),x.sfx?.levels(),c!==rt.quality&&x.setQuality(),x.applyOptions?.(),this.settings(t,h.scrollTop)},l.querySelector("[data-x]").onclick=()=>t()}keysHtml(){return this.touch?'<ul class="keys"><li>Drag on the left to walk, push all the way to run</li><li>Drag on the right to look</li><li>The round buttons throw, roll, sled and drink</li></ul>':'<ul class="keys"><li><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> walk, <kbd>Shift</kbd> run, <kbd>Space</kbd> jump</li><li><kbd>E</kbd> talk, pick up, push, stack</li><li><kbd>Click</kbd> hold and let go to throw (<kbd>Q</kbd> also works)</li><li><kbd>R</kbd> start a snowball to roll</li><li><kbd>F</kbd> sled on and off, <kbd>X</kbd> snow angel</li><li><kbd>C</kbd> drink cocoa, <kbd>Tab</kbd> list, bag and map</li></ul>'}pause(){x.paused=!0;let t=this.open(`<div class="sheet small"><h2>Paused</h2><p class="sub">${xo(x.min)}. The sun will wait for you.</p>${this.keysHtml()}<footer class="stack"><button class="main" data-x data-first>Keep playing</button><button data-set>Settings</button><button data-quit>Go home early</button></footer></div>`,"card",{onClose:()=>{x.paused=!1}});t.querySelector("[data-x]").onclick=()=>this.close(),t.querySelector("[data-set]").onclick=()=>{this.modal.onClose=null,this.settings(()=>this.pause())},t.querySelector("[data-quit]").onclick=()=>{this.close(),x.day.finishDay(!1)}}title(){x.on=!1,this.hudShow();let t=rt.look,e=i=>{let n=`<div class="cover"><header><h1><span>Home by</span> Streetlight</h1><p>School is closed. The whole neighborhood is yours until the streetlights come on.</p></header><div class="start"><button class="main" data-go data-first>${rt.days?"Go outside again":"Go outside"}</button><div class="seg"><span>Length of the day</span><div>${[[20,"Short"],[30,"Normal"],[45,"Long"]].map(([a,o])=>`<button data-len="${a}" class="${rt.len===a?"on":""}">${o}</button>`).join("")}</div><small>about ${rt.len} minutes</small></div><div class="row"><button data-set class="plain">Settings</button>${rt.intro?'<button data-intro class="plain">Watch the opening</button>':""}</div></div><div class="dressing"><h3>Bundle up</h3>${[["jacket","Jacket"],["cap","Hat"],["hat","Hat color"],["hd","Hair"],["hair","Hair color"],["skin","Skin"]].map(([a,o])=>{let l=Ys[a],h=l[0][0]==="#";return`<div class="opt"><span>${o}</span><button data-l="${a}" data-d="-1" aria-label="Previous ${o}">\u2039</button>${h?`<i style="background:${l[t[a]%l.length]}"></i>`:`<i class="n">${t[a]%l.length+1}</i>`}<button data-l="${a}" data-d="1" aria-label="Next ${o}">\u203A</button></div>`}).join("")}</div>${rt.days?`<aside>${rt.days} snow day${rt.days>1?"s":""} so far${rt.best.todo?`. Best list: ${rt.best.todo} of ${Qn.length}`:""}${rt.best.run?`. Fastest hill: ${rt.best.run}s`:""}</aside>`:""}</div>`,r=i?this.open(n,"title"):Object.assign(this.r.querySelector("#modal"),{innerHTML:n});this.modal.esc=!1,r.querySelector("[data-go]").onclick=()=>{this.modal=null,r.hidden=!0,x.start()},r.querySelectorAll("[data-len]").forEach(a=>a.onclick=()=>{rt.len=+a.dataset.len,Ei(),e()}),r.querySelector("[data-set]").onclick=()=>this.settings(()=>this.title()),r.querySelector("[data-intro]")?.addEventListener("click",()=>{this.modal=null,r.hidden=!0,x.start(!0)}),r.querySelectorAll("[data-l]").forEach(a=>a.onclick=()=>{let o=a.dataset.l,l=Ys[o].length;t[o]=((t[o]||0)+ +a.dataset.d+l)%l,Ei(),x.redress(),e(),r.querySelector(`[data-l="${o}"][data-d="${a.dataset.d}"]`)?.focus({preventScroll:!0})})};e(!0)}howTo(){let t=this.open(`<div class="sheet small"><h2>Snow day!</h2><p>It is eight in the morning and school is closed. Do as much as you can before the streetlights come on this evening, then come home.</p>${this.keysHtml()}<footer><button class="main" data-x data-first>Okay, let's go</button></footer></div>`,"card");t.querySelector("[data-x]").onclick=()=>this.close()}ending(t,e){let i=x.day.s,n=i.stats,r=x.day.best(),a=Object.keys(i.done).length,o=[];n.topSpeed>4&&o.push(["Fastest sled",`${(n.topSpeed*2.237).toFixed(0)} mph`]),n.run&&o.push(["Best hill run",`${n.run.toFixed(1)}s`]),n.air>.4&&o.push(["Biggest air",`${n.air.toFixed(1)}s`]),o.push(["Snowballs landed",n.hits]),n.taken&&o.push(["Snowballs to the face",n.taken]),n.roll>.4&&o.push(["Biggest snowball",`${(n.roll*2*3.281).toFixed(1)} ft across`]),o.push(["Things found",n.found],["Trades",n.trades],["Cups of cocoa",n.cups],["Steps in the snow",n.steps.toLocaleString()]),n.pets&&o.push(["Times you petted Waffles",n.pets]);let l=n.hits>=25?"Snowball Legend":i.ribbon===1?"Snowman Artist":i.done.race&&i.done.air?"Hill Champion":n.trades>=6?"Cocoa Tycoon":n.found>=20?"Neighborhood Explorer":n.pets>=5?"Best Friend of Waffles":a>=13?"Snow Day Expert":"Rosy-Cheeked Adventurer";x.on=!1;let h=this.open(`<div class="scrap"><header><h1>My snow day</h1><p>${t?"Home by streetlight.":"Home a little after dark. Mom saved dinner."}</p><div class="marks">${[1,2,3].map(c=>hm(e>=c)).join("")}</div></header><div class="photos">${i.photos.map((c,u)=>`<figure style="--r:${[-3,2,-1.5,3,-2,1.5][u%6]}deg"><img src="${c.src}" alt=""><figcaption>${Zt(c.t)}<small>${xo(c.at)}</small></figcaption></figure>`).join("")}</div><div class="cols"><section><h3>${Zt(l)}</h3><dl>${o.map(([c,u])=>`<div><dt>${c}</dt><dd>${u}</dd></div>`).join("")}</dl>${r?`<p class="bestman">${i.ribbon?om(lm[i.ribbon]):""}<span>Best snowman: <b>${Zt(r.m.name)}</b><em>${r.j.total} points${r.j.set?", "+Zt(In[r.j.set]):""}</em></span></p>`:""}</section><section><h3>${a} of ${Qn.length} things done</h3><ul class="todo mini">${Qn.map(c=>`<li class="${i.done[c.id]?"ok":""}"><svg viewBox="0 0 24 24"><path d="m4 13 5 6L20 5"/></svg><div>${Zt(c.t)}</div></li>`).join("")}</ul></section></div><footer><button class="main" data-x data-first>Have another snow day</button></footer></div>`,"end");this.modal.esc=!1,x.sfx?.ending(),h.querySelector("[data-x]").onclick=()=>{this.modal=null,h.hidden=!0,x.toTitle()}}buildPad(){let t=()=>x.input,e=[["use","","use"],["fire","Throw","fire"],["roll","Roll","roll"],["sled","Sled","sled"],["jump","Jump","jump"],["drink","Cocoa","drink"],["angel","Angel","angel"],["bag","List","bag"],["pause","II","pause"]];for(let[i,n,r]of e){let a=vo("button","b-"+r,n);i==="use"&&(this.useB=a),a.addEventListener("touchstart",o=>{o.preventDefault(),o.stopPropagation(),i==="fire"?t().fire=!0:t().press(i),a.classList.add("down")},{passive:!1}),a.addEventListener("touchend",o=>{o.preventDefault(),i==="fire"&&(t().fire=!1),a.classList.remove("down")},{passive:!1}),this.btns.append(a)}}stickAt(t,e,i){this.stick.style.display=t?"block":"",t?(this.stick.style.left=t.x+"px",this.stick.style.top=t.y+"px",this.stick.firstChild.style.transform=`translate(${e*42}px,${i*42}px)`):this.stick.removeAttribute("style")}};Object.assign(_o.prototype,{hit(){let s=this.r.querySelector("#splash"),t=vo("i");t.style.cssText=`left:${15+Math.random()*65}%;top:${12+Math.random()*55}%;--s:${.7+Math.random()*.8};--a:${Math.random()*360}deg`,s.append(t),setTimeout(()=>t.remove(),2600)}});function cm(s){return new Proxy(s,{get(t,e){if(e==="banner")return(n,r)=>t.showBanner(n,r);if(e==="splash")return()=>t.hit();if(e==="meter")return(n,r)=>t.meterSet(n,r);if(e==="score")return n=>t.score_(n);if(e==="count")return n=>t.count_(n);let i=t[e];return typeof i=="function"?i.bind(t):i},set(t,e,i){return t[e]=i,!0}})}var N_={C:0,D:2,E:4,F:5,G:7,A:9,B:11},tr=s=>{let t=/^([A-G])([#b]?)(\d)$/.exec(s);return(+t[3]+1)*12+N_[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0)};var F_={"":[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],M7:[0,4,7,11],sus:[0,5,7],6:[0,4,7,9],9:[0,4,10,14],m9:[0,3,10,14],add9:[0,4,7,14]},um=s=>{let[t,e]=s.split("/"),i=/^([A-G][#b]?)(.*)$/.exec(t),n=tr(i[1]+"3");return{r:n,b:e?tr(e+"3"):n,n:F_[i[2]].map(r=>n+r)}},dm=s=>{let t=[],e=0;for(let i of s.replace(/\|/g," ").trim().split(/\s+/)){let[n,r]=i.split(":");n!=="R"&&t.push([e,tr(n),+r]),e+=+r}return{n:t,len:e}},U_={porch:{bpm:80,b:3,style:"waltz",vol:.9,A:["D Bm7 G A7 D/F# G Em7 Dadd9","F#5:2 A5:1 | B5:2 A5:1 | G5:1.5 F#5:.5 E5:1 | E5:3 | F#5:2 A5:1 | D6:2 B5:1 | A5:1.5 G5:.5 E5:1 | D5:3"],B:["G D/F# Em7 F#m7 G D/F# Em7 A7","B5:2 D6:1 | A5:3 | G5:1 B5:1 E5:1 | A5:3 | B5:1 A5:1 G5:1 | F#5:2 D5:1 | E5:2 F#5:1 | E5:3"],lead:["box","piano"],pad:1,form:"AABA",rest:2},morning:{bpm:106,b:4,style:"pick",vol:.85,A:["G Em7 CM7 D G Em7 Am7 D7","D5:.5 G5:.5 B5:1 A5:.5 G5:.5 D5:1 | E5:.5 G5:.5 B5:1 A5:2 | G5:.5 E5:.5 G5:1 C6:.5 B5:.5 G5:1 | A5:3 R:1 | D5:.5 G5:.5 B5:1 D6:.5 B5:.5 G5:1 | E5:.5 G5:.5 B5:1 A5:1 G5:1 | C5:.5 E5:.5 A5:1 G5:.5 F#5:.5 E5:1 | D5:3 R:1"],B:["C D Bm7 Em7 C D G Gadd9","G5:1 E5:.5 G5:.5 C6:1.5 B5:.5 | A5:1 F#5:.5 A5:.5 D6:2 | D6:.5 B5:.5 F#5:1 A5:1 B5:1 | G5:3 R:1 | E5:.5 G5:.5 C6:1 B5:.5 A5:.5 G5:1 | F#5:.5 A5:.5 D6:1 C6:.5 B5:.5 A5:1 | B5:1.5 A5:.5 G5:2 | R:4"],lead:["piano","box"],shake:1,pad:.5,form:"AABA",rest:6},tracks:{bpm:94,b:4,swing:.16,style:"stride",vol:.85,A:["F6 Dm7 Gm7 C7 Am7 Dm7 Gm7 C7","C5:.5 F5:.5 A5:1 C6:.5 A5:.5 F5:1 | D5:.5 F5:.5 A5:1 G5:.5 F5:.5 D5:1 | Bb4:.5 D5:.5 G5:1 F5:1 D5:1 | E5:2 R:2 | C5:.5 E5:.5 G5:1 A5:.5 G5:.5 E5:1 | F5:.5 A5:.5 C6:1 D6:1 C6:1 | Bb5:1 G5:.5 Bb5:.5 A5:1 G5:1 | F5:3 R:1"],B:["BbM7 C Am7 Dm7 Gm7 C7 F6 C7","D6:1 Bb5:.5 D6:.5 F6:1 D6:1 | C6:1 G5:.5 C6:.5 E6:2 | C6:.5 A5:.5 E5:1 G5:1 A5:1 | F5:3 R:1 | G5:.5 Bb5:.5 D6:1 C6:.5 Bb5:.5 A5:1 | G5:1 E5:1 G5:1 Bb5:1 | A5:2 F5:2 | R:4"],lead:["pluck","piano"],shake:.8,pad:.35,form:"ABAB",rest:6},shadows:{bpm:70,b:4,style:"slow",vol:.95,A:["GM7 D/F# Em7 A GM7 F#m7 Bm7 A","F#5:2 A5:1 B5:1 | A5:3 F#5:1 | G5:1.5 F#5:.5 E5:1 D5:1 | E5:4 | F#5:2 A5:1 D6:1 | C#6:2 A5:2 | B5:1 A5:1 F#5:1 D5:1 | E5:4"],B:["Bm7 GM7 D/F# A Em7 F#m7 GM7 A7","D6:3 C#6:1 | B5:3 A5:1 | A5:1 F#5:1 D5:1 F#5:1 | E5:4 | G5:2 B5:1 D6:1 | C#6:2 A5:2 | B5:1.5 A5:.5 F#5:2 | E5:4"],lead:["piano","box"],pad:1,form:"ABA",rest:5},forts:{bpm:136,b:4,style:"march",vol:.9,A:["Dm Dm Gm A7 Dm Bb Gm A7","D5:.5 F5:.5 A5:.5 F5:.5 D5:1 A5:1 | G5:.5 F5:.5 E5:.5 F5:.5 D5:2 | G5:.5 Bb5:.5 D6:.5 Bb5:.5 G5:1 D6:1 | C#6:1 A5:1 E5:1 A5:1 | D6:.5 A5:.5 F5:.5 A5:.5 D6:1 F6:1 | D6:1 Bb5:1 F5:2 | G5:.5 A5:.5 Bb5:.5 G5:.5 C#6:1 A5:1 | D6:2 R:2"],B:["F C Gm Dm Bb F Gm A7","A5:1 C6:1 A5:.5 F5:.5 C5:1 | G5:1 E5:1 C5:2 | Bb5:1 G5:.5 Bb5:.5 D6:2 | A5:.5 G5:.5 F5:.5 E5:.5 D5:2 | D6:1 F6:.5 D6:.5 Bb5:2 | C6:1 A5:.5 C6:.5 F5:2 | G5:.5 Bb5:.5 D6:1 C#6:1 E6:1 | A5:3 R:1"],lead:["pluck","piano"],drums:1,form:"AAB",rest:0}},cc=class{constructor(){this.ok=!1,this.loops={},this.song=null,this.raw=new Promise(t=>{try{let e=new Worker("synth.d9aaf0f5ff.js",{type:"module"});e.onmessage=i=>{t(i.data),e.terminate()},e.onerror=()=>t(null)}catch{t(null)}})}async start(){if(this.ac){this.ac.resume();return}let t=this.ac=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});this.sr=t.sampleRate;let e=h=>{let c=t.createGain();return c.gain.value=h,c},i=t.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=3,i.attack.value=.006,i.release.value=.22,this.master=e(rt.vol.master),this.master.connect(i),i.connect(t.destination),this.mus=e(rt.vol.music*1.15),this.mus.connect(this.master),this.sfx=e(rt.vol.sfx*1.5),this.sfx.connect(this.master),this.duck=e(1),this.duck.connect(this.mus),this.hall=t.createConvolver();let n=e(.5);this.hall.connect(n),n.connect(this.mus),this.out=t.createConvolver();let r=e(1.2);this.out.connect(r),r.connect(this.sfx),t.resume();let a=await this.raw;if(!a)return;let o=h=>{let c=t.createBuffer(h.length,h[0].length,a.sr);return h.forEach((u,d)=>c.copyToChannel(u,d)),c},l=h=>{let c=a.sr/t.sampleRate,u=Math.floor((h[0].length-1)/c),d=t.createBuffer(h.length,u,t.sampleRate);return h.forEach((f,g)=>{let v=d.getChannelData(g);for(let p=0;p<u;p++){let m=p*c,_=m|0;v[p]=f[_]+((f[_+1]??0)-f[_])*(m-_)}}),d};if(this.hall.buffer=l(a.hall),this.out.buffer=l(a.out),this.S=Object.fromEntries(Object.entries(a.S).map(([h,c])=>[h,c.map(o)])),this.I=Object.fromEntries(Object.entries(a.I).map(([h,c])=>[h,c.map(u=>({...u,b:o(u.b)}))])),this.nz=a.nz.map(o),this.raw=null,this.ok=!0,this.startLoops(),this.want){let h=this.want;this.want=null,this.play_song(h)}}levels(){if(!this.ac)return;let t=this.ac.currentTime;this.master.gain.setTargetAtTime(rt.vol.master,t,.05),this.mus.gain.setTargetAtTime(rt.vol.music*1.15,t,.05),this.sfx.gain.setTargetAtTime(rt.vol.sfx*1.5,t,.05)}at(t,e=34){let i=x.player,n=x.cam;if(!t||!i||t===i)return{g:1,p:0,w:.16};let r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a),l=i.camYaw,h=o>.3?(-Math.cos(l)*r+Math.sin(l)*a)/o:0;return{g:st(1-o/e)**1.6/(1+o*.05),p:st(h*Math.min(1,o/5),-1,1)*.8,w:.16+Math.min(.6,o*.02)}}one(t,{g:e=1,p:i=0,w:n=.16,rate:r=1,t:a=0,lp:o=0,bus:l}={}){if(e<.004)return null;let h=this.ac,c=h.createBufferSource(),u=h.createGain(),d=h.createStereoPanner();c.buffer=t,c.playbackRate.value=r,u.gain.value=e,d.pan.value=i;let f=c;if(o){let v=h.createBiquadFilter();v.frequency.value=o,c.connect(v),f=v}f.connect(u),u.connect(d),d.connect(l||this.sfx);let g=h.createGain();return g.gain.value=n,d.connect(g),g.connect(this.out),c.start(a||h.currentTime),c}take(t){let e=this.S[t];if(!e)return null;let i;do i=Math.floor(Math.random()*e.length);while(e.length>1&&e.last===i);return e.last=i,e[i]}play(t,e,i=1){if(!this.ok)return;let n={splat:.8,throw:.5,scoop:.6,pack:.65,creak:.5,smash:1,flop:.75,land:.8,crash:.9,launch:.35,hop:.35,mount:.6,swish:.35,scrape:.5,dig:.45,rustle:.6,flutter:.5,rope:.5,squeak:.28,clank:.6,knock:.8,door:.7,bark:.55,pour:.4,sip:.4,whoop:.4,whistle:.3,lamp:.55,tick:.5,click:.4};if(n[t]!==void 0){let l=this.at(e,["whistle","whoop","bark","smash","lamp"].includes(t)?60:32);this.one(this.take(t),{g:n[t]*l.g*(.45+.55*i),p:l.p,w:l.w,rate:(.94+Math.random()*.12)*(t==="creak"?gt(1.2,.72,i):1),lp:l.g<.5?2600+l.g*9e3:0}),t==="splat"&&i>.75&&this.one(this.take("pack"),{g:.3*l.g,p:l.p,rate:.8});return}let r=this.ac.currentTime+.01,a=(l,h=.34,c=.085)=>l.forEach((u,d)=>this.note("box",tr(u),r+d*c,1.4,h,0,this.sfx)),o=(l,h,c=0)=>l.forEach((u,d)=>this.note("piano",tr(u),r+d*c,1.6,h,0,this.sfx));switch(t){case"pick":a(["D6","A6"],.26,.07),this.one(this.take("pack"),{g:.25,rate:1.3});break;case"place":this.one(this.take("pack"),{g:.5}),a(["G5","B5","D6"].slice(0,2),.18,.06);break;case"trade":a(["G5","D6","G6"],.19,.09),this.note("pluck",tr("G3"),r,1.4,.2,0,this.sfx);break;case"gate":a([["D5","E5","F#5","A5","B5","D6","E6","F#6","A6"][st(Math.round(i*9)-1,0,8)]],.42);break;case"count":o(i<1?["D4","A4"]:["D4","A4","D5","F#5"],.22);break;case"beat":a(["A5","D6"],.2,.16),o(["D4","A4"],.14,.16);break;case"done":a(["D5","F#5","A5","D6","F#6"],.14,.075),o(["D3","A3","F#4"],.13,.03);break;case"win":a(["D5","A5","D6","F#6","A6","D7"],.14,.09),o(["D3","A3","D4","F#4","A4","D5"],.13,.09);break;case"jingle":{let l=this.at(e,48);for(let h=0;h<9;h++)for(let[c,u]of[["B6",.1],["E7",.07],["G#7",.04]])this.note("box",tr(c)+(Math.random()-.5)*.3,r+h*.135+Math.random()*.012,.5,u*l.g*i*(h%2?.7:1),l.p,this.sfx);break}case"radio":this.one(this.take("static"),{g:.5}),a(["A5","F#5","D5","A5"],.22,.17),o(["D3","A3"],.1,.34);break;case"mom":{let l=this.at(e,220),h=Math.max(.25,l.g);[[0,392,440,.42],[.46,440,330,.75]].forEach(([c,u,d,f])=>this.sing(r+c,u,d,f,.34*h,l.p));break}}}sing(t,e,i,n,r,a){let o=this.ac,l=o.createOscillator(),h=o.createGain(),c=o.createStereoPanner(),u=o.createGain(),d=o.createOscillator(),f=o.createGain();l.type="sawtooth",l.frequency.setValueAtTime(e,t),l.frequency.linearRampToValueAtTime(i,t+n*.6),d.frequency.value=5.4,f.gain.value=6,d.connect(f),f.connect(l.frequency),d.start(t),d.stop(t+n),h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(r,t+.06),h.gain.setValueAtTime(r,t+n*.7),h.gain.linearRampToValueAtTime(0,t+n);for(let[g,v,p]of[[480,5,1.3],[1050,7,.7],[2600,8,.22]]){let m=o.createBiquadFilter(),_=o.createGain();m.type="bandpass",m.frequency.value=g,m.Q.value=v,_.gain.value=p,l.connect(m),m.connect(_),_.connect(h)}h.connect(c),c.pan.value=a,c.connect(this.sfx),u.gain.value=.9,c.connect(u),u.connect(this.out),l.start(t),l.stop(t+n+.05)}voice(t,e){if(!this.ok)return;let i=this.at(t,22);if(i.g<.05)return;let n=st(Math.round(e/5),2,13),r=(t.adult?t.id==="alder"?118:205:285)*(t.d?.voice||1),a=[[700,1200],[420,2050],[520,950],[360,820],[600,1700]],o=this.ac.currentTime+.02;for(let l=0;l<n;l++){let h=.07+Math.random()*.06,c=r*(1+.16*Math.sin(l*1.3)+Math.random()*.12+(l===n-1?.14:0)),u=a[Math.floor(Math.random()*5)],d=this.ac,f=d.createOscillator(),g=d.createGain(),v=d.createStereoPanner();f.type="triangle";let p=d.createOscillator();p.type="sawtooth";let m=d.createGain();m.gain.value=.5,f.frequency.setValueAtTime(c,o),f.frequency.linearRampToValueAtTime(c*.93,o+h),p.frequency.value=c*1.002,p.connect(m),g.gain.setValueAtTime(0,o),g.gain.linearRampToValueAtTime(.34*i.g,o+.014),g.gain.linearRampToValueAtTime(0,o+h);for(let[w,M]of u.entries()){let R=d.createBiquadFilter();R.type="bandpass",R.frequency.value=M*(t.adult?.88:1.1),R.Q.value=3.5;let C=d.createGain();C.gain.value=w?.5:1.2,f.connect(R),m.connect(R),R.connect(C),C.connect(g)}g.connect(v),v.pan.value=i.p,v.connect(this.sfx);let _=d.createGain();_.gain.value=.12,v.connect(_),_.connect(this.out);for(let w of[f,p])w.start(o),w.stop(o+h+.02);o+=h+.018+(Math.random()<.16?.09:0)}}step(t,e,i,n=1){if(!this.ok)return;let r=this.at(e===x.player?null:e,20);r.g<.03||this.one(this.take("step_"+t),{g:(t==="wood"?.5:.4)*r.g*n*gt(.7,1.15,st(i/6)),p:e===x.player?(e._sg||1)*-.07:r.p,w:r.w*.7,rate:.92+Math.random()*.16})}roll(t,e){t.rt=(t.rt||0)-1,t.rt<0&&(t.rt=9,this.play("creak",t,st(t.r)))}startLoops(){let t=this.ac,e=(r,a,o,l,h=1)=>{let c=t.createBufferSource(),u=t.createBiquadFilter(),d=t.createGain();return c.buffer=r,c.loop=!0,c.loopEnd=r.duration-.5,c.playbackRate.value=h,u.type=a,u.frequency.value=o,u.Q.value=l,d.gain.value=0,c.connect(u),u.connect(d),d.connect(this.sfx),c.start(0,Math.random()*3),{g:d.gain,f:u.frequency}},i=this.loops;i.wind=e(this.nz[0],"lowpass",420,.6),i.whis=e(this.nz[1],"bandpass",900,5),i.sled=e(this.nz[1],"bandpass",1900,.6,.8),i.rum=e(this.nz[0],"lowpass",190,.8,.7),i.rush=e(this.nz[1],"bandpass",700,.5);let n=t.createGain();n.gain.value=0;for(let[r,a]of[[120,.5],[240,.28],[360,.12],[600,.05]]){let o=t.createOscillator(),l=t.createGain();o.frequency.value=r,l.gain.value=a,o.connect(l),l.connect(n),o.start()}n.connect(this.sfx),i.hum={g:n.gain},this.bt=2}update(t){if(!this.ok)return;let e=this.ac.currentTime,i=this.loops,n=x.player,r=(g,v,p=.12)=>g.setTargetAtTime(v,e,p),a=.5+.5*Math.sin(e*.21)*Math.sin(e*.13+1),o=st((n.y||0)/34),l=n.mode==="sled"?Math.hypot(n.vx,n.vz):n.mode==="slide"?4:0,h=n.air&&n.mode==="sled",c=x.on||this.titleOn?1:0,u=x.paused?.35:1;r(i.wind.g,(.05+.07*a+.13*o)*c*u,.5),r(i.wind.f,300+260*a+420*o,.5),r(i.whis.g,(.006*a+.02*o*a)*c*u,.6),r(i.whis.f,760+500*a,.7),r(i.sled.g,h?0:st(l/15)*.2+Math.min(.12,Math.abs(n.lat||0)*.03)*(l>1?1:0),.05),r(i.sled.f,1e3+l*120),r(i.rum.g,h?0:st(l/12)*.32,.05),r(i.rush.g,st((l-4)/15)**1.4*.24*(h?1.35:1),.1),r(i.rush.f,420+l*55);let d=0;for(let g of x.world?.lamps||[])g.f>0&&(d=Math.max(d,g.f*st(1-Math.hypot(g.x-n.x,g.z-n.z)/9)));if(r(i.hum.g,d*d*.05*u,.2),this.bt-=t,this.bt<0&&c&&!x.paused){let g=x.min>990;if(this.bt=g?9:2.5+Math.random()*8,!g){let v=Math.random()*6.28,p=8+Math.random()*20,m={x:n.x+Math.cos(v)*p,z:n.z+Math.sin(v)*p},_=this.at(m,44);this.one(this.S.bird[Math.floor(Math.random()*6)],{g:.2*_.g,p:_.p,w:.6,rate:.95+Math.random()*.1})}}let f=this.force;f||(f=x.day?.match||x.day?.race?"forts":x.min<690?"morning":x.min<930?"tracks":"shadows"),f!==this.song?.k&&this.play_song(f),this.schedule(),r(this.duck.gain,x.paused?.4:1-st((l-8)/12)*.25,.3)}note(t,e,i,n,r,a=0,o){let l=this.I[t],h=l[0];for(let m of l)Math.abs(m.m-e)<Math.abs(h.m-e)&&(h=m);let c=this.ac,u=c.createBufferSource(),d=c.createGain(),f=c.createStereoPanner();u.buffer=h.b,u.playbackRate.value=2**((e-h.m)/12);let g=h.loop?.5:.002,v=h.loop?.9:.25;h.loop&&(u.loop=!0,u.loopEnd=5),d.gain.setValueAtTime(0,i),d.gain.linearRampToValueAtTime(r,i+g),d.gain.setValueAtTime(r,i+Math.max(g,n)),d.gain.linearRampToValueAtTime(0,i+Math.max(g,n)+v),f.pan.value=a,u.connect(d),d.connect(f),f.connect(o||this.sg);let p=c.createGain();p.gain.value=h.loop?.5:.42,f.connect(p),p.connect(o===this.sfx?this.out:this.sh),u.start(i,h.loop?Math.random()*4:0),u.stop(i+Math.max(g,n)+v+.05)}play_song(t){if(!this.ok){this.want=t;return}let e=this.ac.currentTime;this.sg&&(this.sg.gain.setTargetAtTime(0,e,.7),this.sh.gain.setTargetAtTime(0,e,.9)),this.sg=this.ac.createGain(),this.sg.gain.value=0,this.sg.gain.setTargetAtTime(1,e,.4),this.sg.connect(this.duck),this.sh=this.ac.createGain(),this.sh.connect(this.hall);let i=U_[t];this.song={k:t,d:i,next:e+(i.rest?1.1:.3),bar:0,pass:0,c:{A:i.A[0].split(" ").map(um),B:i.B[0].split(" ").map(um)},m:{A:dm(i.A[1]),B:dm(i.B[1])}}}schedule(){let t=this.song;if(t)for(;t.next<this.ac.currentTime+.35;)t.next<this.ac.currentTime-.2&&(t.next=this.ac.currentTime+.1),this.bar(t)}bar(t){let e=t.d,i=60/e.bpm,n=t.next,r=e.form.length*8,a=t.bar%(r+e.rest);if(t.next+=e.b*i,t.bar++,a===0&&t.bar>1&&t.pass++,a>=r){if(a===r&&e.pad){let y=t.c.A[0];y.n.slice(0,3).forEach((E,L)=>this.note("pad",E+12,n,e.b*i*Math.min(2,e.rest),.07*e.vol,(L-1)*.4)),this.note("piano",y.b,n,3,.22*e.vol)}return}let o=Math.floor(a/8),l=e.form[o],h=a%8,c=t.c[l][h],u=e.vol,d=()=>(Math.random()-.5)*.012,f=y=>y+(e.swing&&Math.abs(y%1-.5)<.01?e.swing:0),g=y=>n+f(y)*i+d(),v=l==="B"?1.08:1,p=()=>.86+Math.random()*.28,m=c.b-(c.b>52?24:12),_=[...c.n,c.n[0]+12,c.n[1]+12];if(e.pad&&c.n.slice(0,4).forEach((y,E)=>this.note("pad",y+(E===0||E===1?12:0),n,e.b*i,.052*e.pad*u*v,(E-1.5)*.45)),e.style==="waltz"&&(this.note("bass",m,g(0),2.2*i,.34*u),_.slice(1,4).forEach((y,E)=>this.note("piano",y+(o%2?12:0),g(1)+E*.018,1.4*i,.15*u*p(),-.2+E*.16)),_.slice(1,4).forEach((y,E)=>this.note("piano",y,g(2)+E*.014,.9*i,.11*u*p(),-.2+E*.16)),h%2&&this.note("pluck",_[3],g(1.5),1,.09*u,.4)),e.style==="pick"&&(this.note("bass",m,g(0),1.6*i,.34*u),this.note("bass",m+(h%2?7:12),g(2.5),1.1*i,.22*u),[0,2,1,3,2,4,1,3].forEach((E,L)=>this.note("pluck",_[E%_.length]+(c.r>56?-12:0),g(L*.5),1.2*i,(L%4===0?.27:.18)*u*p(),-.34)),o))for(let E of[1,3])c.n.slice(1).forEach((L,I)=>this.note("piano",L,g(E)+I*.008,.4,.085*u*p(),.3));if(e.style==="stride"){this.note("bass",m,g(0),i*.95,.36*u),this.note("bass",m+7,g(2),i*.9,.28*u),h%4===3&&this.note("bass",m+4,g(3.5),i*.4,.2*u);for(let y of[1,3])c.n.slice(-3).forEach((E,L)=>this.note("piano",E+(E<56?12:0),g(y)+L*.006,.28,.13*u*p(),-.2+L*.1));Math.random()<.6&&this.note("pluck",_[2]+12,g(2.5),.6,.12*u,.42),this.note("pluck",_[1]+12,g(1.5),.5,.1*u,.42)}if(e.style==="slow"&&(this.note("bass",m,g(0),3.4*i,.32*u),[0,1,2,3,4,3,2,1].forEach((y,E)=>this.note("piano",_[y%_.length],g(E*.5),2*i,(E?.105:.15)*u*p(),-.3+y*.12)),h%4===2&&this.note("box",_[4]+12,g(3),2,.09*u,.5)),e.style==="march"){this.note("bass",m,g(0),.5*i,.4*u),this.note("bass",m+7,g(2),.5*i,.32*u);for(let y of[.5,1,1.5,2.5,3,3.5])this.note("pluck",_[(y*2|0)%4],g(y),.22,(y%1?.16:.24)*u*p(),y%1?.3:-.3);o&&c.n.slice(0,3).forEach((y,E)=>this.note("piano",y+12,g(h%2?2:0)+E*.004,.5,.13*u,0))}let w=(y,E,L=.25,I=1)=>{let D=this.take(I>1?"tick":"dig");this.one(D,{g:E,p:L,w:.1,rate:I,t:g(y),bus:this.sg})};if(e.shake&&(o||e.style==="stride"))for(let y=0;y<4;y+=.5)w(y,(y%2===1?.085:.04)*e.shake*p(),y%1?.35:.2,2.6);if(e.drums){for(let y of[0,.5,1,1.5,2,2.5,3,3.5,...h%4===3?[2.25,2.75,3.25,3.75]:[]])w(y,(y%2===1?.34:.11)*p(),.1,y%2===1?1.5:2);if(h%1===0)for(let y of[0,2])this.one(this.S.knock[0],{g:0,t:g(y)});this.one(this.take("step_wood"),{g:.5,rate:.55,w:.1,t:g(0),bus:this.sg}),this.one(this.take("step_wood"),{g:.38,rate:.6,w:.1,t:g(2),bus:this.sg})}let M=e.lead[(o+t.pass)%2],R=t.m[l],C=h*e.b;if(!(t.pass%3===2&&o===0)){for(let[y,E,L]of R.n)if(y>=C&&y<C+e.b){let I=y-C,D=(M==="box"?.27:M==="pluck"?.4:.36)*u*v*p()*(I===0?1.08:1);this.note(M,E,g(I),L*i*.96,D,M==="box"?.16:.04),o===e.form.length-1&&L>=1&&e.style!=="march"&&this.note(M==="box"?"piano":"box",E-(M==="box"?12:0),g(I)+.02,L*i,D*.34,-.25)}}}ending(){this.force="porch",this.play("win")}};var er=s=>document.querySelector(s),fm=er("#view");document.body.insertAdjacentHTML("beforeend",'<div id="load"><div><h1>Home by Streetlight</h1><p>Waiting for the snow to settle</p><i><b></b></i></div></div>');var Mo=s=>{er("#load b").style.width=4+s*96+"%"},uc={low:{trail:2048,patch:.25,shadow:1024,msaa:0,bloom:!1,flakes:900,lights:2,px:.8,near:.4,cap:9e5,every:2},mid:{trail:4096,patch:.17,shadow:2048,msaa:2,bloom:!0,flakes:1800,lights:3,px:1.1,near:.7,cap:17e5,every:2},high:{trail:4096,patch:.125,shadow:4096,msaa:2,bloom:!0,flakes:2800,lights:4,px:1.6,near:1,cap:29e5,every:1}};async function O_(){let s;try{s=new vh({canvas:fm,antialias:!1,powerPreference:"high-performance"})}catch{er("#load p").textContent="This browser cannot show 3D graphics. Try turning on hardware acceleration, or use another browser.";return}let t=matchMedia("(pointer: coarse)").matches,e=s.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),n=i?String(e.getParameter(i.UNMASKED_RENDERER_WEBGL)):"",r=rt.quality!=="auto"?rt.quality:t||/swiftshader|llvmpipe|basic render/i.test(n)?"low":/intel|uhd|iris|radeon\(tm\) graphics/i.test(n)?"mid":"high",a={...uc[r]},o=a.px;s.shadowMap.enabled=!0,s.shadowMap.type=Ls,s.info.autoReset=!1,await _p("day.5dd02721ed.bin",S=>Mo(S*.55)),await document.fonts?.load?.("20px Brush"),await document.fonts?.load?.("20px Hand");let l=x.scene=new Wi,h=x.cam=new We(56,1,.1,900),c=new co(s,a),u=x.sky=new kh(l,a);u.want=0,Mo(.62),await ld();let d=x.snow=new zh(s,l,a),f=x.world=new Uh(l,a),g=x.puffs=new Dh(l),v=x.thrown=new qh(l);x.cans=new sc(l),Mo(.78),await ld();let p=wp(s,[...Object.keys(Ue).map(S=>[S,"it_"+S,Ue[S].slot[0]==="nose"?-1.1:Ue[S].slot[0]==="arms"?0:-.45,Ue[S].slot[0]==="arms"?0:.28]),["marsh","it_marsh"],["cane","it_cane",0,0],["cinnamon","it_cinnamon"],["mug","mug",.5,.5],["tray","sled_tray",-.7,.8],["saucer","sled_saucer",-.5,.8],["runner","sled_runner",-.8,.6]]),m=er("#ui"),_=new _o(m,p),w=x.ui=cm(_),M=x.input=new Bh(fm,document.body),R=x.sfx=new cc,C=x.day=new rc;_.touch=M.touch,M.touch&&document.body.classList.add("touch"),addEventListener("touchstart",()=>{_.touch=!0,_.hudShow()},{once:!0,passive:!0}),M.onstick=(S,b,k)=>_.stickAt(S,b,k);let y=x.player=new tc;f.seats||=[],x.woods=new hc(_);let E=()=>{let S=innerWidth,b=innerHeight,k=Math.min(devicePixelRatio||1,o,Math.sqrt(a.cap/(S*b)))*st(rt.res||1,.5,1),W=Math.max(2,Math.round(S*k)),H=Math.max(2,Math.round(b*k));s.setPixelRatio(1),s.setSize(W,H,!1),c.size(W,H),h.aspect=S/b,h.updateProjectionMatrix(),g.m.uniforms.px.value=u.fm.uniforms.px.value=H*.9};E(),addEventListener("resize",E);let L=document.createElement("div");L.id="fps",L.hidden=!0,document.body.append(L),x.applyOptions=S=>{(!S||S==="res")&&E(),u.sun.castShadow=rt.shadows!==!1,c.glow=rt.glow!==!1,m.style.zoom=rt.text||1,L.hidden=!rt.fps,(!S||S==="clock")&&(_.ck.t=null)},x.applyOptions(),x.setQuality=()=>{w.toast("Picture quality changes next time you open the game."),rt.quality==="low"?(c.on=!1,o=.8,f.near=.4,a.every=2,E()):rt.quality!=="auto"&&(c.on=!0,o=uc[rt.quality].px,f.near=uc[rt.quality].near,a.every=uc[rt.quality].every,E())},u.set(660,0,y,h);let I=u.envMap(s);Yn.envMap=I,Yn.envMapIntensity=.35;for(let S of[d.coarse,d.fine])S.envMap=I,S.envMapIntensity=.1;let D=()=>R.start();for(let S of["pointerdown","keydown","touchstart"])addEventListener(S,D,{once:!0});let O=null;x.snap=(S,b=0,k)=>{let W=C.s.photos;if(!W.some(H=>H.t===S)){if(W.length>=6){let H=W.reduce((it,lt,K)=>lt.pr<W[it].pr?K:it,0);if(W[H].pr>=b&&!/streetlight|late/i.test(S))return;W.splice(H,1)}O={t:S,pr:b,sm:k,wait:.35},x.on&&w.toast(`Snapshot: ${S}`)}};let X=new We(42,1.5,.1,500),N=document.createElement("canvas");N.width=480,N.height=320;let V=new De(480,320),$=new Uint8Array(480*320*4),Z=new co(s,{...a,msaa:0});Z.size(480,320);let ot=()=>{let S=O;O=null;let b=y.yaw+.75,k=new P(y.x,y.y+.75,y.z),W=3.1;S.sm?(b=S.sm.rot+.3,k.set(S.sm.x,S.sm.g.position.y+S.sm.height()*.52,S.sm.z),W=S.sm.height()*1.35+1.1):/Big air|big one|down the hill/.test(S.t)&&(b=y.yaw+.6,W=4.6);let H=()=>{for(let Y=1;Y<=6;Y++)if(ic(gt(k.x,X.position.x,Y/6),gt(k.y,X.position.y,Y/6),gt(k.z,X.position.z,Y/6)))return!0;return!1};for(let Y=0;Y<9&&(X.position.set(k.x+Math.sin(b)*W,Math.max(k.y+.45,kt(k.x+Math.sin(b)*W,k.z+Math.cos(b)*W)+.5),k.z+Math.cos(b)*W),!(!H()&&!x.people.some(at=>!at.hidden&&Vt(at,X.position)<1.1)));Y++)b+=.8;X.lookAt(k),X.updateMatrixWorld();let it=y.kid.o.visible;y.kid.o.visible=!0,Z.render(l,X,{ex:u.exposure*j.gain,cold:0,warm:.8,fade:0},V),y.kid.o.visible=it;let lt=C.s.photos,K=x.min;s.readRenderTargetPixelsAsync(V,0,0,480,320,$).then(()=>{let Y=N.getContext("2d"),at=Y.createImageData(480,320);for(let z=0;z<320;z++)at.data.set($.subarray((319-z)*1920,(320-z)*1920),z*1920);for(let z=3;z<at.data.length;z+=4)at.data[z]=255;Y.putImageData(at,0,0),lt.push({t:S.t,pr:S.pr,src:N.toDataURL("image/jpeg",.86),at:K})})},j={gain:1};x.redress=()=>y.kid.dress(ec());let et=oo[3];x.toTitle=()=>{d.clear(),C.begin();for(let S of x.people)S.hidden=!0,S.kid.o.visible=!1;for(let S of x.items)S.o.visible=!1;x.min=ze+10,x.on=!1,u.want=.5,y.set("still"),y.x=-10.2,y.z=32.9,y.y=me(y.x,y.z),y.yaw=-2.75,x.dog.x=-11.6,x.dog.z=33.4,x.dog.yaw=-2.9,R.force="porch",R.titleOn=!0,nt(),_.title()};let nt=()=>{let S=new Zs(-7.9,34.2,-2.8,[.55,.42,.31],{by:"title",name:""});Object.assign(S.parts,{hat:"bucket",eyes:"coal",nose:"carrot",mouth:"pebbles",neck:"scarf",arms:"sticks"}),S.build();for(let b=0;b<34;b++){let k=b/34,W=b%2?.11:-.11;d.stamp(-10.2-7*(1-k)+W*.4,32.9-3.4*(1-k)**1.4+W,.07,.13,1.1,.9,.5,0)}},Et=()=>{x.on=!0,M.playing=!0,M.clear(),_.hudShow(),!rt.days&&!x.told?(x.told=!0,_.howTo()):(M.grab(),w.banner("Snow day!","Be home when the streetlights come on."))};x.start=S=>{R.start(),R.force=null,w.fade(()=>{d.clear(),d.snowed=0,C.begin(),y.kid.dress(ec()),u.want=0,u.snowing=0,M.clear(),S||!rt.intro?(R.force="porch",_.hudShow(),x.cut=new lc(_,()=>{x.cut=null,Et()})):Et()}),M.grab()},Mo(.95),await ld(),x.toTitle(),s.compile(l,h),f.detail(h,!0),X.position.set(-6,3,26),X.lookAt(-10,1,34),X.updateMatrixWorld();for(let S of[!0,!1,f.pool[0].visible]){for(let b of f.pool)b.visible=S;s.compile(l,h),Z.render(l,X,{ex:1,cold:0,warm:0,fade:0},V)}let Gt=performance.now(),tt=0,xt=0,bt=0;x.time=0,x.frame=0;let Nt=S=>{if(!(S>0))return;x.time+=S,x.frame++;let b=M.poll();_.modal?_.key(M):x.on&&(M.took("bag")?_.bag():(M.took("pause")||M.took("help"))&&_.pause());let k=x.paused,W=!!_.modal;if(!k){x.cut?.update(S),x.on&&(!W&&!C.match&&!C.race&&!C.hockey&&!C.over?x.min+=S*(ze-Bi)/(rt.len*60):(C.match?.on||C.race?.go||C.hockey?.on)&&(x.min+=S*.12),C.update(S),x.target=C.target(),y.mode==="walk"&&!W&&M.took("use")&&x.target?.fn?.()),W&&(M.mx=M.my=0,M.trigger=!1,b.lx=b.ly=0,M.clear()),(y.mode==="still"||x.cut)&&!W&&M.clear(),y.update(S,M,b);for(let H of x.people)H.update(S);x.dog?.update(S),x.woods.update(S),x.cut?.late(),v.update(S),jp(S),u.snowing=jt(u.snowing,u.want||0,.25,S),y.mode==="walk"&&M.hit.clear(),g.update(S,yt.copy(u.c.as).lerp(u.sun.color,.35).multiplyScalar(1.06)),(x.day.s.warmth<40&&Math.random()<S*2||Math.random()<S*.5||y.mode==="title")&&!W&&y.kid.o.visible&&Wt(y);for(let H of x.people)!H.hidden&&!W&&Math.random()<S*.45&&Vt(H,y)<12&&Wt(H)}x.mode=y.mode,f.update(S,x.min,y,g,(H,it)=>R.play(H,it,.8)),Ve(S,b),u.set(x.min,k?0:S,y,h),d.follow(y.x,y.z),d.flush(),x.on&&_.frame(S,h),R.update(S),O&&(O.wait-=S)<0&&!k&&ot()},yt=new wt,Wt=S=>{let b=S.kid.scale,k=Math.sin(S.yaw),W=Math.cos(S.yaw);g.add(S.x+k*.24*b,S.y+1*b,S.z+W*.24*b,k*.4+S.v*k*.6,.18,W*.4+S.v*W*.6,.1,1.1,{a:.3,g:-.15,grow:1.5})},_e=0,Pt=0,he=0,se=new P,qt=new P,Ve=(S,b)=>{if(x.cut){x.cut.camera(h,S);return}if(!x.on&&!C.over){let k=x.time*.05;h.position.set(-13.6+Math.sin(k)*.35,1.55+Math.sin(k*1.3)*.08,28.2),innerWidth/innerHeight<1&&h.position.set(-12.2,2.3,25.4);let W=(innerWidth/innerHeight>1.2,-10);h.lookAt(W,1.75,34.5),h.fov!==50&&(h.fov=50,h.updateProjectionMatrix()),y.fov=50,y.kid.o.visible=!0;return}if(y.camera(h,S,x.snapCam),x.snapCam=!1,_e=jt(_e,x.focus?1:0,5,S),x.focus&&(x.lastF=x.focus),_e>.01&&x.lastF){let k=x.lastF,W=k.height(),H=k.rot+Math.sin(x.time*.35)*.35,it=innerWidth/innerHeight>1?.45:0;se.set(k.x+Math.sin(H)*(W*1.25+1.1),k.g.position.y+W*.66+.3,k.z+Math.cos(H)*(W*1.25+1.1));let lt=h.quaternion.clone(),K=h.position.clone();h.position.copy(se),qt.set(k.x-Math.cos(H)*-it*-1*W*.6,k.g.position.y+W*(it?.54:.3),k.z+Math.sin(H)*-it*W*.6),h.lookAt(qt);let Y=_e*_e*(3-2*_e);h.position.lerpVectors(K,se,Y),h.quaternion.slerpQuaternions(lt,h.quaternion.clone(),Y),y.kid.o.visible=Y<.5}if(Pt=jt(Pt,x.speaker&&_.modal?1:0,6,S),x.speaker&&((x.lastS!==x.speaker||Pt<.05)&&(he=0),x.lastS=x.speaker),Pt>.01&&x.lastS){let k=x.lastS,W=k.kid.scale*1.12,H=Math.atan2(y.x-k.x,y.z-k.z),it=(Q,J)=>{for(let ct=1;ct<=8;ct++)if(ic(k.x+Math.sin(Q)*J*ct/8,k.y+W,k.z+Math.cos(Q)*J*ct/8))return!1;return!0},lt=H+(he||=[.6,-.6,.95,-.95,.2,1.5,-1.5].find(Q=>it(H+Q,2.5))??.6),K=h.quaternion.clone(),Y=h.position.clone(),at=2.5;se.set(k.x+Math.sin(lt)*at,k.y+W+.12,k.z+Math.cos(lt)*at),qt.set(k.x,k.y+W*(_.modal?.cls==="talk"?.62:.8),k.z),h.position.copy(se),h.lookAt(qt);let z=Pt*Pt*(3-2*Pt);h.position.lerpVectors(Y,se,z),h.quaternion.slerpQuaternions(K,h.quaternion.clone(),z),z>.5&&(y.kid.o.visible=!0)}},ke=new en,ni=new $t,xe=new ti,Ri=[],Ne=(S,b)=>{S.visible&&(xe.center.copy(S.position),xe.center.y+=.7,xe.radius=b,ke.intersectsSphere(xe)||(S.visible=!1,Ri.push(S)))},Ci=()=>{s.info.reset(),s.shadowMap.autoUpdate=!1,(x.frame%(x.fps>100?2:a.every)===0||x.snapCam)&&(s.shadowMap.needsUpdate=!0),f.detail(h),h.updateMatrixWorld(),ke.setFromProjectionMatrix(ni.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse)),Ri.length=0;for(let k of x.items)Ne(k.o,2.5);for(let k of x.people)if(!k.hidden){let W=k.kid,H=h.position.distanceTo(W.o.position),it=Math.max(.6,f.near);W.far(H>(W.isFar?34:37)*it),W.detail(H>(W.lv===2?41:45)*it?2:H>(W.lv?14:16)*it?1:0)}let S=C.s,b=x.on?st((28-S.warmth)/24):0;for(let k of x.people)Ne(k.kid.o,k.kid.isFar?1.8:9);c.render(l,h,{ex:u.exposure*j.gain,cold:b,warm:st((x.min-900)/80)*(1-u.night)*.9+.12,fade:0});for(let k of Ri)k.visible=!0},mi=[()=>{a.every=2,f.near=Math.min(f.near,.7)},()=>{a.cap*=.72,E()},()=>{let S=u.sun.shadow;S.mapSize.x>2048&&(S.mapSize.set(2048,2048),S.map?.dispose(),S.map=null),c.q.msaa=Math.min(c.q.msaa,2),E()},()=>{c.on=!1,f.near=.45},()=>{a.cap*=.6,c.q.msaa=0,E()}],si=0,U=0,ri=0,we=S=>{if(S>=52||ri>2||si>=mi.length){xt=0,U=0;return}U&&(ri=S<U*1.04?ri+1:0,U=0),!(++xt<2)&&(xt=0,U=S,mi[si++](),x.eased=si)},ye=0,ft=0,Ae=0,zt=0,Ot=S=>{requestAnimationFrame(Ot);let b=rt.cap||0;if(b){let H=1e3/b;if(S<ye-H*.25)return;ye=Math.max(ye+H,S-H)}let k=(S-Gt)/1e3;if(!(k>=.001))return;let W=Math.min(.05,k);if(Gt=S,!x.halt){let H=performance.now();Nt(W),(!x.paused||x.frame%6===0)&&Ci(),zt+=performance.now()-H}if(rt.fps?(ft++,Ae+=k,Ae>=.5&&(L.textContent=`${Math.round(ft/Ae)} fps  ${(zt/ft).toFixed(1)} ms`,ft=Ae=zt=0)):zt=0,document.hidden||k>.2){tt=0,bt=0;return}if(tt+=k,++bt>=60){let H=bt/tt;x.fps=H,bt=0,tt=0,rt.quality==="auto"&&!(b&&b<60)&&we(H)}};document.addEventListener("visibilitychange",()=>{document.hidden&&x.on&&!_.modal&&_.pause(),R.ac&&(document.hidden?R.ac.suspend():R.ac.resume())}),requestAnimationFrame(Ot),Mo(1),setTimeout(()=>{er("#load").classList.add("off"),setTimeout(()=>er("#load").remove(),900)},250)}var ld=()=>new Promise(s=>setTimeout(s,16));O_().catch(s=>{console.error(s);let t=er("#load p");t&&(t.textContent="Something went wrong while loading. Refresh the page to try again.")});
