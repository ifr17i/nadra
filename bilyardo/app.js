{let n=r=>r&&r.nodeType===3?r.parentElement:r,t=r=>!!n(r)?.closest?.("input,textarea"),e=r=>!!n(r)?.closest?.("a,button,label,select,summary,[role=button],[onclick]"),i=document.createElement("style");i.textContent="*,*::before,*::after{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent!important}input,textarea{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}img,svg,canvas{-webkit-user-drag:none}",document.head.append(i);for(let r of["selectstart","contextmenu","dragstart"])document.addEventListener(r,a=>{t(a.target)||a.preventDefault()},!0);document.addEventListener("selectionchange",()=>{let r=getSelection();r&&!r.isCollapsed&&!t(document.activeElement)&&!t(r.anchorNode)&&r.removeAllRanges()});let s=0;document.addEventListener("touchend",r=>{let a=r.timeStamp-s;s=r.timeStamp,a<400&&r.cancelable&&!t(r.target)&&!e(r.target)&&getComputedStyle(n(r.target)).cursor!=="pointer"&&r.preventDefault()},{passive:!1})}var Mm=0,gf=1,bm=2;var Nd=1,Sm=2,Gi=3,ls=0,zn=1,Ln=2,as=0,Tr=1,Zo=2,xf=3,vf=4,wm=5,Ls=100,Tm=101,Em=102,Am=103,Rm=104,Cm=200,Im=201,Pm=202,Lm=203,Xc=204,qc=205,Dm=206,Um=207,Nm=208,zm=209,Fm=210,Om=211,Bm=212,km=213,Vm=214,$c=0,Yc=1,Zc=2,Cr=3,Jc=4,Kc=5,jc=6,Qc=7,zd=0,Hm=1,Gm=2,Ai=0,Wm=1,Xm=2,qm=3,$m=4,Ym=5,Zm=6,Jm=7,_f="attached",Km="detached",Fd=300,Ir=301,Pr=302,Ma=303,th=304,wl=306,$n=1e3,Ns=1001,eh=1002,qn=1003,jm=1004;var mo=1005;var Dn=1006,oc=1007;var zs=1008;var qi=1009,Od=1010,Bd=1011,ba=1012,mu=1013,$i=1014,Xn=1015,Ws=1016,gu=1017,xu=1018,Lr=1020,kd=35902,Vd=1021,Hd=1022,Un=1023,Gd=1024,Wd=1025,Er=1026,Dr=1027,vu=1028,_u=1029,Xd=1030,yu=1031;var Mu=1033,Wo=33776,Xo=33777,qo=33778,$o=33779,nh=35840,ih=35841,sh=35842,rh=35843,ah=36196,oh=37492,lh=37496,ch=37808,hh=37809,uh=37810,fh=37811,dh=37812,ph=37813,mh=37814,gh=37815,xh=37816,vh=37817,_h=37818,yh=37819,Mh=37820,bh=37821,Yo=36492,Sh=36494,wh=36495,qd=36283,Th=36284,Eh=36285,Ah=36286;var Jo=2300,Rh=2301,lc=2302,yf=2400,Mf=2401,bf=2402;var Qm=3200,t0=3201;var $d=0,e0=1,Ei="",nn="srgb",Ii="srgb-linear",Tl="linear",Ie="srgb";var lr=7680;var Sf=519,n0=512,i0=513,s0=514,Yd=515,r0=516,a0=517,o0=518,l0=519,wf=35044;var Tf="300 es",Wi=2e3,Ko=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,Ch=180/Math.PI;function Xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function fn(n,t,e){return Math.max(t,Math.min(e,n))}function c0(n,t){return(n%t+t)%t}function hc(n,t,e){return(1-e)*n+e*t}function oa(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var bt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],x=i[8],g=s[0],p=s[3],m=s[6],_=s[1],M=s[4],v=s[7],T=s[2],E=s[5],C=s[8];return r[0]=a*g+o*_+l*T,r[3]=a*p+o*M+l*E,r[6]=a*m+o*v+l*C,r[1]=c*g+h*_+u*T,r[4]=c*p+h*M+u*E,r[7]=c*m+h*v+u*C,r[2]=f*g+d*_+x*T,r[5]=f*p+d*M+x*E,r[8]=f*m+d*v+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,x=e*u+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(uc.makeScale(t,e)),this}rotate(t){return this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uc=new ie;function Zd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){let n=jo("canvas");return n.style.display="block",n}var Ef={};function ga(n){n in Ef||(Ef[n]=!0,console.warn(n))}function u0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function f0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function d0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var _e={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(n.r=Xi(n.r),n.g=Xi(n.g),n.b=Xi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(n.r=Ar(n.r),n.g=Ar(n.g),n.b=Ar(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ei?Tl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Af=[.64,.33,.3,.6,.15,.06],Rf=[.2126,.7152,.0722],Cf=[.3127,.329],If=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_e.define({[Ii]:{primaries:Af,whitePoint:Cf,transfer:Tl,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:Rf,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:Af,whitePoint:Cf,transfer:Ie,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:Rf,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var cr,Ih=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cr===void 0&&(cr=jo("canvas")),cr.width=t.width,cr.height=t.height;let i=cr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=cr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xi(e[i]/255)*255):e[i]=Xi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},p0=0,Qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fc(s[a].image)):r.push(fc(s[a]))}else r=fc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ih.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var m0=0,dn=class n extends cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ns,s=Ns,r=Dn,a=zs,o=Un,l=qi,c=n.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Xs(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case Ns:t.x=t.x<0?0:1;break;case eh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case Ns:t.y=t.y<0?0:1;break;case eh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Fd;dn.DEFAULT_ANISOTROPY=1;var ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,T=(m+1)/2,E=(h+f)/4,C=(u+g)/4,L=(x+p)/4;return M>v&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=C/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=L/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=C/r,s=L/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-x)*(p-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ph=class extends cs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Ph{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},tl=class extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lh=class extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],x=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==x){let p=1-o,m=l*f+c*d+h*x+u*g,_=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let T=Math.sqrt(M),E=Math.atan2(T,m*_);p=Math.sin(p*E)/T,o=Math.sin(o*E)/T}let v=o*_;if(l=l*p+f*v,c=c*p+d*v,h=h*p+x*v,u=u*p+g*v,p===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*d-c*f,t[e+1]=l*x+h*f+c*u-o*d,t[e+2]=c*x+h*d+o*f-l*u,t[e+3]=h*x-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new F,Lf=new Yn,Ri=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(la),xo.subVectors(this.max,la),hr.subVectors(t.a,la),ur.subVectors(t.b,la),fr.subVectors(t.c,la),ts.subVectors(ur,hr),es.subVectors(fr,ur),Ts.subVectors(hr,fr);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Ts.z,Ts.y,ts.z,0,-ts.x,es.z,0,-es.x,Ts.z,0,-Ts.x,-ts.y,ts.x,0,-es.y,es.x,0,-Ts.y,Ts.x,0];return!pc(e,hr,ur,fr,xo)||(e=[1,0,0,0,1,0,0,0,1],!pc(e,hr,ur,fr,xo))?!1:(vo.crossVectors(ts,es),e=[vo.x,vo.y,vo.z],pc(e,hr,ur,fr,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Oi=[new F,new F,new F,new F,new F,new F,new F,new F],fi=new F,go=new Ri,hr=new F,ur=new F,fr=new F,ts=new F,es=new F,Ts=new F,la=new F,xo=new F,vo=new F,Es=new F;function pc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Es.fromArray(n,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var g0=new Ri,ca=new F,mc=new F,Mn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):g0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ca,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(mc)),this.expandByPoint(ca.copy(t.center).sub(mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new F,gc=new F,_o=new F,ns=new F,xc=new F,yo=new F,vc=new F,Ur=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gc.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),ns.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_o),o=ns.dot(this.direction),l=-ns.dot(_o),c=ns.lengthSq(),h=Math.abs(1-a*a),u,f,d,x;if(h>0)if(u=a*l-o,f=a*o-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gc).addScaledVector(_o,f),d}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){xc.subVectors(e,t),yo.subVectors(i,t),vc.crossVectors(xc,yo);let a=this.direction.dot(vc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ns.subVectors(this.origin,t);let l=o*this.direction.dot(yo.crossVectors(ns,yo));if(l<0)return null;let c=o*this.direction.dot(xc.cross(ns));if(c<0||l+c>a)return null;let h=-o*ns.dot(vc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,x,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,x,g,p)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,x,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=x,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),a=1/dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+x*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,x=c*h,g=c*u;e[0]=f+g*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,x=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=x*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=x*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+x,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,d=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(x0,t,v0)}lookAt(t,e,i){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),is.crossVectors(i,Gn),is.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),is.crossVectors(i,Gn)),is.normalize(),Mo.crossVectors(Gn,is),s[0]=is.x,s[4]=Mo.x,s[8]=Gn.x,s[1]=is.y,s[5]=Mo.y,s[9]=Gn.y,s[2]=is.z,s[6]=Mo.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],x=i[2],g=i[6],p=i[10],m=i[14],_=i[3],M=i[7],v=i[11],T=i[15],E=s[0],C=s[4],L=s[8],b=s[12],y=s[1],P=s[5],X=s[9],O=s[13],q=s[2],tt=s[6],U=s[10],z=s[14],D=s[3],nt=s[7],ct=s[11],Q=s[15];return r[0]=a*E+o*y+l*q+c*D,r[4]=a*C+o*P+l*tt+c*nt,r[8]=a*L+o*X+l*U+c*ct,r[12]=a*b+o*O+l*z+c*Q,r[1]=h*E+u*y+f*q+d*D,r[5]=h*C+u*P+f*tt+d*nt,r[9]=h*L+u*X+f*U+d*ct,r[13]=h*b+u*O+f*z+d*Q,r[2]=x*E+g*y+p*q+m*D,r[6]=x*C+g*P+p*tt+m*nt,r[10]=x*L+g*X+p*U+m*ct,r[14]=x*b+g*O+p*z+m*Q,r[3]=_*E+M*y+v*q+T*D,r[7]=_*C+M*P+v*tt+T*nt,r[11]=_*L+M*X+v*U+T*ct,r[15]=_*b+M*O+v*z+T*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],g=t[7],p=t[11],m=t[15];return x*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*d-i*l*d)+g*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+p*(+e*c*u-e*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+m*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],g=t[13],p=t[14],m=t[15],_=u*p*c-g*f*c+g*l*d-o*p*d-u*l*m+o*f*m,M=x*f*c-h*p*c-x*l*d+a*p*d+h*l*m-a*f*m,v=h*g*c-x*u*c+x*o*d-a*g*d-h*o*m+a*u*m,T=x*u*l-h*g*l-x*o*f+a*g*f+h*o*p-a*u*p,E=e*_+i*M+s*v+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=_*C,t[1]=(g*f*r-u*p*r-g*s*d+i*p*d+u*s*m-i*f*m)*C,t[2]=(o*p*r-g*l*r+g*s*c-i*p*c-o*s*m+i*l*m)*C,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*d-i*l*d)*C,t[4]=M*C,t[5]=(h*p*r-x*f*r+x*s*d-e*p*d-h*s*m+e*f*m)*C,t[6]=(x*l*r-a*p*r-x*s*c+e*p*c+a*s*m-e*l*m)*C,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*C,t[8]=v*C,t[9]=(x*u*r-h*g*r-x*i*d+e*g*d+h*i*m-e*u*m)*C,t[10]=(a*g*r-x*o*r+x*i*c-e*g*c-a*i*m+e*o*m)*C,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*d-e*o*d)*C,t[12]=T*C,t[13]=(h*g*s-x*u*s+x*i*f-e*g*f-h*i*p+e*u*p)*C,t[14]=(x*o*s-a*g*s-x*i*l+e*g*l+a*i*p-e*o*p)*C,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,x=r*u,g=a*h,p=a*u,m=o*u,_=l*c,M=l*h,v=l*u,T=i.x,E=i.y,C=i.z;return s[0]=(1-(g+m))*T,s[1]=(d+v)*T,s[2]=(x-M)*T,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+m))*E,s[6]=(p+_)*E,s[7]=0,s[8]=(x+M)*C,s[9]=(p-_)*C,s[10]=(1-(f+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),o=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);let c=1/r,h=1/a,u=1/o;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Wi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,x;if(o===Wi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ko)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Wi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,d=(i+s)*h,x,g;if(o===Wi)x=(a+r)*u,g=-2*u;else if(o===Ko)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},dr=new F,di=new Qt,x0=new F(0,0,0),v0=new F(1,1,1),is=new F,Mo=new F,Gn=new F,Df=new Qt,Uf=new Yn,Zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_0=0,Nf=new F,pr=new Yn,ki=new Qt,bo=new F,ha=new F,y0=new F,M0=new Yn,zf=new F(1,0,0),Ff=new F(0,1,0),Of=new F(0,0,1),Bf={type:"added"},b0={type:"removed"},mr={type:"childadded",child:null},_c={type:"childremoved",child:null},Fn=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Zn,i=new Yn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new ie}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(Ff,t)}rotateZ(t){return this.rotateOnAxis(Of,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(Ff,t)}translateZ(t){return this.translateOnAxis(Of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bo.copy(t):bo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ha,bo,this.up):ki.lookAt(bo,ha,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(ki),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bf),mr.child=t,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(b0),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bf),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,M0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Fn.DEFAULT_UP=new F(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new F,Vi=new F,yc=new F,Hi=new F,gr=new F,xr=new F,kf=new F,Mc=new F,bc=new F,Sc=new F,wc=new ue,Tc=new ue,Ec=new ue,Ds=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pi.subVectors(s,e),Vi.subVectors(i,e),yc.subVectors(t,e);let a=pi.dot(pi),o=pi.dot(Vi),l=pi.dot(yc),c=Vi.dot(Vi),h=Vi.dot(yc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,x=(a*h-o*l)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return wc.setScalar(0),Tc.setScalar(0),Ec.setScalar(0),wc.fromBufferAttribute(t,e),Tc.fromBufferAttribute(t,i),Ec.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(wc,r.x),a.addScaledVector(Tc,r.y),a.addScaledVector(Ec,r.z),a}static isFrontFacing(t,e,i,s){return pi.subVectors(i,e),Vi.subVectors(t,e),pi.cross(Vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),pi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,i),xr.subVectors(r,i),Mc.subVectors(t,i);let l=gr.dot(Mc),c=xr.dot(Mc);if(l<=0&&c<=0)return e.copy(i);bc.subVectors(t,s);let h=gr.dot(bc),u=xr.dot(bc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(gr,a);Sc.subVectors(t,r);let d=gr.dot(Sc),x=xr.dot(Sc);if(x>=0&&d<=x)return e.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(xr,o);let p=h*x-d*u;if(p<=0&&u-h>=0&&d-x>=0)return kf.subVectors(r,s),o=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(kf,o);let m=1/(p+g+f);return a=g*m,o=f*m,e.copy(i).addScaledVector(gr,a).addScaledVector(xr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},So={h:0,s:0,l:0};function Ac(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=c0(t,1),e=fn(e,0,1),i=fn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ac(a,r,t+1/3),this.g=Ac(a,r,t),this.b=Ac(a,r,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let i=Jd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return _e.fromWorkingColorSpace(_n.copy(this),t),Math.round(fn(_n.r*255,0,255))*65536+Math.round(fn(_n.g*255,0,255))*256+Math.round(fn(_n.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(_n.copy(this),e);let i=_n.r,s=_n.g,r=_n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=nn){_e.fromWorkingColorSpace(_n.copy(this),t);let e=_n.r,i=_n.g,s=_n.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(So);let i=hc(ss.h,So.h,e),s=hc(ss.s,So.s,e),r=hc(ss.l,So.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new $t;$t.NAMES=Jd;var S0=0,hs=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Xs(),this.name="",this.blending=Tr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(i.blending=this.blending),this.side!==ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xc&&(i.blendSrc=this.blendSrc),this.blendDst!==qc&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qn=class extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=zd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var en=new F,wo=new bt,Je=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wf,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=oa(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=oa(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=oa(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=oa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=oa(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array),s=Pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wf&&(t.usage=this.usage),t}};var el=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var nl=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},w0=0,jn=new Qt,Rc=new Fn,vr=new F,Wn=new Ri,ua=new Ri,un=new F,$e=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zd(t)?nl:el)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,i){return jn.makeTranslation(t,e,i),this.applyMatrix4(jn),this}scale(t,e,i){return jn.makeScale(t,e,i),this.applyMatrix4(jn),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Wn.min,ua.min),Wn.expandByPoint(un),un.addVectors(Wn.max,ua.max),Wn.expandByPoint(un)):(Wn.expandByPoint(ua.min),Wn.expandByPoint(ua.max))}Wn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(t,c),un.add(vr)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new F,l[L]=new F;let c=new F,h=new F,u=new F,f=new bt,d=new bt,x=new bt,g=new F,p=new F;function m(L,b,y){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,b),x.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),x.sub(f);let P=1/(d.x*x.y-x.x*d.y);isFinite(P)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(P),o[L].add(g),o[b].add(g),o[y].add(g),l[L].add(p),l[b].add(p),l[y].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,b=_.length;L<b;++L){let y=_[L],P=y.start,X=y.count;for(let O=P,q=P+X;O<q;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new F,v=new F,T=new F,E=new F;function C(L){T.fromBufferAttribute(s,L),E.copy(T);let b=o[L];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(E,b);let P=v.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,P)}for(let L=0,b=_.length;L<b;++L){let y=_[L],P=y.start,X=y.count;for(let O=P,q=P+X;O<q;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,x=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let m=0;m<h;m++)f[x++]=c[d++]}return new Je(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vf=new Qt,As=new Ur,To=new Mn,Hf=new F,Eo=new F,Ao=new F,Ro=new F,Cc=new F,Co=new F,Gf=new F,Io=new F,oe=class extends Fn{constructor(t=new $e,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Cc.fromBufferAttribute(u,t),a?Co.addScaledVector(Cc,h):Co.addScaledVector(Cc.sub(e),h))}e.add(Co)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(To.containsPoint(As.origin)===!1&&(As.intersectSphere(To,Hf)===null||As.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(Vf.copy(r).invert(),As.copy(t.ray).applyMatrix4(Vf),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=a[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,T=M;v<T;v+=3){let E=o.getX(v),C=o.getX(v+1),L=o.getX(v+2);s=Po(this,m,t,i,c,h,u,E,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let _=o.getX(p),M=o.getX(p+1),v=o.getX(p+2);s=Po(this,a,t,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=a[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,T=M;v<T;v+=3){let E=v,C=v+1,L=v+2;s=Po(this,m,t,i,c,h,u,E,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let _=p,M=p+1,v=p+2;s=Po(this,a,t,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function T0(n,t,e,i,s,r,a,o){let l;if(t.side===zn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ls,o),l===null)return null;Io.copy(o),Io.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:n}}function Po(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Eo),n.getVertexPosition(l,Ao),n.getVertexPosition(c,Ro);let h=T0(n,t,e,i,Eo,Ao,Ro,Gf);if(h){let u=new F;Ds.getBarycoord(Gf,Eo,Ao,Ro,u),s&&(h.uv=Ds.getInterpolatedAttribute(s,o,l,c,u,new bt)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,o,l,c,u,new bt)),a&&(h.normal=Ds.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};Ds.getNormal(Eo,Ao,Ro,f.normal),h.face=f,h.barycoord=u}return h}var us=class n extends $e{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function x(g,p,m,_,M,v,T,E,C,L,b){let y=v/C,P=T/L,X=v/2,O=T/2,q=E/2,tt=C+1,U=L+1,z=0,D=0,nt=new F;for(let ct=0;ct<U;ct++){let Q=ct*P-O;for(let _t=0;_t<tt;_t++){let gt=_t*y-X;nt[g]=gt*_,nt[p]=Q*M,nt[m]=q,c.push(nt.x,nt.y,nt.z),nt[g]=0,nt[p]=0,nt[m]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(_t/C),u.push(1-ct/L),z+=1}}for(let ct=0;ct<L;ct++)for(let Q=0;Q<C;Q++){let _t=f+Q+tt*ct,gt=f+Q+tt*(ct+1),K=f+(Q+1)+tt*(ct+1),dt=f+(Q+1)+tt*ct;l.push(_t,gt,dt),l.push(gt,K,dt),D+=6}o.addGroup(d,D,b),d+=D,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Nr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function wn(n){let t={};for(let e=0;e<n.length;e++){let i=Nr(n[e]);for(let s in i)t[s]=i[s]}return t}function E0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Kd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var A0={clone:Nr,merge:wn},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=E0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},il=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new F,Wf=new bt,Xf=new bt,yn=class extends il{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ch*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ch*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Wf,Xf),e.subVectors(Xf,Wf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=-90,yr=1,Dh=class extends Fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(_r,yr,t,e);s.layers=this.layers,this.add(s);let r=new yn(_r,yr,t,e);r.layers=this.layers,this.add(r);let a=new yn(_r,yr,t,e);a.layers=this.layers,this.add(a);let o=new yn(_r,yr,t,e);o.layers=this.layers,this.add(o);let l=new yn(_r,yr,t,e);l.layers=this.layers,this.add(l);let c=new yn(_r,yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},sl=class extends dn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ir,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uh=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new us(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:as});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===zs&&(e.minFilter=Dn),new Dh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ic=new F,I0=new F,P0=new ie,mi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ic.subVectors(i,e).cross(I0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ic),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||P0.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new Mn,Lo=new F,wa=class{constructor(t=new mi,e=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],x=s[9],g=s[10],p=s[11],m=s[12],_=s[13],M=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,p-d,v-m).normalize(),i[1].setComponents(l+r,f+c,p+d,v+m).normalize(),i[2].setComponents(l+a,f+h,p+x,v+_).normalize(),i[3].setComponents(l-a,f-h,p-x,v-_).normalize(),i[4].setComponents(l-o,f-u,p-g,v-M).normalize(),e===Wi)i[5].setComponents(l+o,f+u,p+g,v+M).normalize();else if(e===Ko)i[5].setComponents(o,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function L0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let g=u[d];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ci=class n extends $e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],x=[],g=[],p=[];for(let m=0;m<h;m++){let _=m*f-a;for(let M=0;M<c;M++){let v=M*u-r;x.push(v,-_,0),g.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,v=_+c*(m+1),T=_+1+c*(m+1),E=_+1+c*m;d.push(M,v,E),d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Pg=`struct PhysicalMaterial {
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
}`,Lg=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ex=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,Bx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,Yx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,av=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:D0,alphahash_pars_fragment:U0,alphamap_fragment:N0,alphamap_pars_fragment:z0,alphatest_fragment:F0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:k0,batching_pars_vertex:V0,batching_vertex:H0,begin_vertex:G0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:$0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:K0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:tg,color_vertex:eg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:ag,emissivemap_fragment:og,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:hg,envmap_fragment:ug,envmap_common_pars_fragment:fg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Tg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:vg,fog_pars_fragment:_g,gradientmap_pars_fragment:yg,lightmap_pars_fragment:Mg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:Sg,lights_pars_begin:wg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Pg,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Ug,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:kg,map_particle_fragment:Vg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:$g,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:Kg,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:tx,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ax,packing:ox,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:hx,dithering_pars_fragment:ux,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:vx,skinning_pars_vertex:_x,skinning_vertex:yx,skinnormal_vertex:Mx,specularmap_fragment:bx,specularmap_pars_fragment:Sx,tonemapping_fragment:wx,tonemapping_pars_fragment:Tx,transmission_fragment:Ex,transmission_pars_fragment:Ax,uv_pars_fragment:Rx,uv_pars_vertex:Cx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Lx,background_frag:Dx,backgroundCube_vert:Ux,backgroundCube_frag:Nx,cube_vert:zx,cube_frag:Fx,depth_vert:Ox,depth_frag:Bx,distanceRGBA_vert:kx,distanceRGBA_frag:Vx,equirect_vert:Hx,equirect_frag:Gx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:$x,meshlambert_vert:Yx,meshlambert_frag:Zx,meshmatcap_vert:Jx,meshmatcap_frag:Kx,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:tv,meshphong_frag:ev,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:av,points_frag:ov,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:uv},Lt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Ti={basic:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:wn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:wn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:wn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:wn([Lt.points,Lt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:wn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:wn([Lt.common,Lt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:wn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:wn([Lt.sprite,Lt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:wn([Lt.common,Lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:wn([Lt.lights,Lt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Ti.physical={uniforms:wn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Do={r:0,b:0,g:0},Cs=new Zn,fv=new Qt;function dv(n,t,e,i,s,r,a){let o=new $t(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function x(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function g(_){let M=!1,v=x(_);v===null?m(o,l):v&&v.isColor&&(m(v,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,M){let v=x(M);v&&(v.isCubeTexture||v.mapping===wl)?(h===void 0&&(h=new oe(new us(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Nr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(M.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(Cs)),h.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ie,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new oe(new Ci(2,2),new Jn({name:"BackgroundMaterial",uniforms:Nr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,M){_.getRGB(Do,Kd(n)),i.buffers.color.setClear(Do.r,Do.g,Do.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:g,addToRenderList:p}}function pv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(y,P,X,O,q){let tt=!1,U=u(O,X,P);r!==U&&(r=U,c(r.object)),tt=d(y,O,X,q),tt&&x(y,O,X,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,v(y,P,X,O),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,P,X){let O=X.wireframe===!0,q=i[y.id];q===void 0&&(q={},i[y.id]=q);let tt=q[P.id];tt===void 0&&(tt={},q[P.id]=tt);let U=tt[O];return U===void 0&&(U=f(l()),tt[O]=U),U}function f(y){let P=[],X=[],O=[];for(let q=0;q<e;q++)P[q]=0,X[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:X,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,P,X,O){let q=r.attributes,tt=P.attributes,U=0,z=X.getAttributes();for(let D in z)if(z[D].location>=0){let ct=q[D],Q=tt[D];if(Q===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),ct===void 0||ct.attribute!==Q||Q&&ct.data!==Q.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function x(y,P,X,O){let q={},tt=P.attributes,U=0,z=X.getAttributes();for(let D in z)if(z[D].location>=0){let ct=tt[D];ct===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let Q={};Q.attribute=ct,ct&&ct.data&&(Q.data=ct.data),q[D]=Q,U++}r.attributes=q,r.attributesNum=U,r.index=O}function g(){let y=r.newAttributes;for(let P=0,X=y.length;P<X;P++)y[P]=0}function p(y){m(y,0)}function m(y,P){let X=r.newAttributes,O=r.enabledAttributes,q=r.attributeDivisors;X[y]=1,O[y]===0&&(n.enableVertexAttribArray(y),O[y]=1),q[y]!==P&&(n.vertexAttribDivisor(y,P),q[y]=P)}function _(){let y=r.newAttributes,P=r.enabledAttributes;for(let X=0,O=P.length;X<O;X++)P[X]!==y[X]&&(n.disableVertexAttribArray(X),P[X]=0)}function M(y,P,X,O,q,tt,U){U===!0?n.vertexAttribIPointer(y,P,X,q,tt):n.vertexAttribPointer(y,P,X,O,q,tt)}function v(y,P,X,O){g();let q=O.attributes,tt=X.getAttributes(),U=P.defaultAttributeValues;for(let z in tt){let D=tt[z];if(D.location>=0){let nt=q[z];if(nt===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){let ct=nt.normalized,Q=nt.itemSize,_t=t.get(nt);if(_t===void 0)continue;let gt=_t.buffer,K=_t.type,dt=_t.bytesPerElement,Et=K===n.INT||K===n.UNSIGNED_INT||nt.gpuType===mu;if(nt.isInterleavedBufferAttribute){let at=nt.data,St=at.stride,B=nt.offset;if(at.isInstancedInterleavedBuffer){for(let N=0;N<D.locationSize;N++)m(D.location+N,at.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let N=0;N<D.locationSize;N++)p(D.location+N);n.bindBuffer(n.ARRAY_BUFFER,gt);for(let N=0;N<D.locationSize;N++)M(D.location+N,Q/D.locationSize,K,ct,St*dt,(B+Q/D.locationSize*N)*dt,Et)}else{if(nt.isInstancedBufferAttribute){for(let at=0;at<D.locationSize;at++)m(D.location+at,nt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let at=0;at<D.locationSize;at++)p(D.location+at);n.bindBuffer(n.ARRAY_BUFFER,gt);for(let at=0;at<D.locationSize;at++)M(D.location+at,Q/D.locationSize,K,ct,Q*dt,Q/D.locationSize*at*dt,Et)}}else if(U!==void 0){let ct=U[z];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(D.location,ct);break;case 3:n.vertexAttrib3fv(D.location,ct);break;case 4:n.vertexAttrib4fv(D.location,ct);break;default:n.vertexAttrib1fv(D.location,ct)}}}}_()}function T(){L();for(let y in i){let P=i[y];for(let X in P){let O=P[X];for(let q in O)h(O[q].object),delete O[q];delete P[X]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let P=i[y.id];for(let X in P){let O=P[X];for(let q in O)h(O[q].object),delete O[q];delete P[X]}delete i[y.id]}function C(y){for(let P in i){let X=i[P];if(X[y.id]===void 0)continue;let O=X[y.id];for(let q in O)h(O[q].object),delete O[q];delete X[y.id]}}function L(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function mv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)a(c[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*f[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function gv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Un&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let L=C===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==qi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Xn&&!L)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function xv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new mi,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,M=_*4,v=m.clippingState||null;l.value=v,v=h(x,f,M,d);for(let T=0;T!==M;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,x){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,x!==!0||p===null){let m=d+g*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=d;M!==g;++M,v+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function vv(n){let t=new WeakMap;function e(a,o){return o===Ma?a.mapping=Ir:o===th&&(a.mapping=Pr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ma||o===th)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Uh(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ta=class extends il{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sr=4,qf=[.125,.215,.35,.446,.526,.582],Us=20,Pc=new Ta,$f=new $t,Lc=null,Dc=0,Uc=0,Nc=!1,Ps=(1+Math.sqrt(5))/2,Mr=1/Ps,Yf=[new F(-Ps,Mr,0),new F(Ps,Mr,0),new F(-Mr,0,Ps),new F(Mr,0,Ps),new F(0,Ps,-Mr),new F(0,Ps,Mr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lc,Dc,Uc),this._renderer.xr.enabled=Nc,t.scissorTest=!1,Uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===Pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Ws,format:Un,colorSpace:Ii,depthBuffer:!1},s=Zf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_v(r)),this._blurMaterial=yv(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Pc)}_sceneToCubeUV(t,e,i,s){let o=new yn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor($f),h.toneMapping=Ai,h.autoClear=!1;let d=new Qn({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),x=new oe(new us,d),g=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,g=!0):(d.color.copy($f),g=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let M=this._cubeSize;Uo(s,_*M,m>2?M:0,M,M),h.setRenderTarget(s),g&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ir||t.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Uo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Pc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yf[(s-r-1)%Yf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new oe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Us-1),g=r/x,p=isFinite(r)?1+Math.floor(h*g):Us;p>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Us}`);let m=[],_=0;for(let C=0;C<Us;++C){let L=C/g,b=Math.exp(-L*L/2);m.push(b),C===0?_+=b:C<p&&(_+=2*b)}for(let C=0;C<m.length;C++)m[C]=m[C]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-i;let v=this._sizeLods[s],T=3*v*(s>M-Sr?s-M+Sr:0),E=4*(this._cubeSize-v);Uo(e,T,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Pc)}};function _v(n){let t=[],e=[],i=[],s=n,r=n-Sr+1+qf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Sr?l=qf[a-n+Sr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,g=3,p=2,m=1,_=new Float32Array(g*x*d),M=new Float32Array(p*x*d),v=new Float32Array(m*x*d);for(let E=0;E<d;E++){let C=E%3*2/3-1,L=E>2?0:-1,b=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];_.set(b,g*x*E),M.set(f,p*x*E);let y=[E,E,E,E,E,E];v.set(y,m*x*E)}let T=new $e;T.setAttribute("position",new Je(_,g)),T.setAttribute("uv",new Je(M,p)),T.setAttribute("faceIndex",new Je(v,m)),t.push(T),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zf(n,t,e){let i=new gi(n,t,e);return i.texture.mapping=wl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function yv(n,t,e){let i=new Float32Array(Us),s=new F(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Jf(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Kf(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function bu(){return`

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
	`}function Mv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ma||l===th,h=l===Ir||l===Pr;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new zr(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new zr(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function bv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ga("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sv(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let g=f.morphAttributes[x];for(let p=0,m=g.length;p<m;p++)t.remove(g[p])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let x in f)t.update(f[x],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let x in d){let g=d[x];for(let p=0,m=g.length;p<m;p++)t.update(g[p],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,x=u.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let M=0,v=_.length;M<v;M+=3){let T=_[M+0],E=_[M+1],C=_[M+2];f.push(T,E,E,C,C,T)}}else if(x!==void 0){let _=x.array;g=x.version;for(let M=0,v=_.length/3-1;M<v;M+=3){let T=M+0,E=M+1,C=M+2;f.push(T,E,E,C,C,T)}}else return;let p=new(Zd(f)?nl:el)(f,1);p.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function wv(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,f*a,x),e.update(d,i,x))}function h(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,x);let p=0;for(let m=0;m<x;m++)p+=d[m];e.update(p,i,1)}function u(f,d,x,g){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,x);let m=0;for(let _=0;_<x;_++)m+=d[_]*g[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ev(n,t,e){let i=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let v=o.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*T*4*u),C=new tl(E,v,T,u);C.type=Xn,C.needsUpdate=!0;let L=M*4;for(let y=0;y<u;y++){let P=p[y],X=m[y],O=_[y],q=v*T*4*y;for(let tt=0;tt<P.count;tt++){let U=tt*L;d===!0&&(s.fromBufferAttribute(P,tt),E[q+U+0]=s.x,E[q+U+1]=s.y,E[q+U+2]=s.z,E[q+U+3]=0),x===!0&&(s.fromBufferAttribute(X,tt),E[q+U+4]=s.x,E[q+U+5]=s.y,E[q+U+6]=s.z,E[q+U+7]=0),g===!0&&(s.fromBufferAttribute(O,tt),E[q+U+8]=s.x,E[q+U+9]=s.y,E[q+U+10]=s.z,E[q+U+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new bt(v,T)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Av(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fr=class extends dn{constructor(t,e,i,s,r,a,o,l,c,h=Er){if(h!==Er&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Er&&(i=$i),i===void 0&&h===Dr&&(i=Lr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qn,this.minFilter=l!==void 0?l:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qd=new dn,jf=new Fr(1,1),tp=new tl,ep=new Lh,np=new sl,Qf=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function El(n,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function Lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;id.set(i),n.uniformMatrix2fv(this.addr,!1,id),ln(e,i)}}function Dv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;nd.set(i),n.uniformMatrix3fv(this.addr,!1,nd),ln(e,i)}}function Uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;ed.set(i),n.uniformMatrix4fv(this.addr,!1,ed),ln(e,i)}}function Nv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function Bv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function Gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jf.compareFunction=Yd,r=jf):r=Qd,e.setTexture2D(t||r,s)}function Wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ep,s)}function Xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||np,s)}function qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||tp,s)}function $v(n){switch(n){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return zv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return kv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Yv(n,t){n.uniform1fv(this.addr,t)}function Zv(n,t){let e=Hr(t,this.size,2);n.uniform2fv(this.addr,e)}function Jv(n,t){let e=Hr(t,this.size,3);n.uniform3fv(this.addr,e)}function Kv(n,t){let e=Hr(t,this.size,4);n.uniform4fv(this.addr,e)}function jv(n,t){let e=Hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qv(n,t){let e=Hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t_(n,t){let e=Hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e_(n,t){n.uniform1iv(this.addr,t)}function n_(n,t){n.uniform2iv(this.addr,t)}function i_(n,t){n.uniform3iv(this.addr,t)}function s_(n,t){n.uniform4iv(this.addr,t)}function r_(n,t){n.uniform1uiv(this.addr,t)}function a_(n,t){n.uniform2uiv(this.addr,t)}function o_(n,t){n.uniform3uiv(this.addr,t)}function l_(n,t){n.uniform4uiv(this.addr,t)}function c_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Qd,r[a])}function h_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ep,r[a])}function u_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||np,r[a])}function f_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tp,r[a])}function d_(n){switch(n){case 5126:return Yv;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return f_}}var Nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$v(e.type)}},zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d_(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},zc=/(\w+)(\])?(\[|\.)?/g;function sd(n,t){n.seq.push(t),n.map[t.id]=t}function p_(n,t,e){let i=n.name,s=i.length;for(zc.lastIndex=0;;){let r=zc.exec(i),a=zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sd(e,c===void 0?new Nh(o,n,t):new zh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Fh(o),sd(e,u)),e=u}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);p_(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function rd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var m_=37297,g_=0;function x_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ad=new ie;function v_(n){_e._getMatrix(ad,_e.workingColorSpace,n);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case Tl:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+x_(n.getShaderSource(t),a)}else return s}function __(n,t){let e=v_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y_(n,t){let e;switch(t){case Wm:e="Linear";break;case Xm:e="Reinhard";break;case qm:e="Cineon";break;case $m:e="ACESFilmic";break;case Zm:e="AgX";break;case Jm:e="Neutral";break;case Ym:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var No=new F;function M_(){_e.getLuminanceCoefficients(No);let n=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function S_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function w_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function xa(n){return n!==""}function ld(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(n){return n.replace(T_,A_)}var E_=new Map;function A_(n,t){let e=se[t];if(e===void 0){let i=E_.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Oh(e)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(n){return n.replace(R_,C_)}function C_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function I_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function P_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ir:case Pr:t="ENVMAP_TYPE_CUBE";break;case wl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Pr&&(t="ENVMAP_MODE_REFRACTION"),t}function D_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zd:t="ENVMAP_BLENDING_MULTIPLY";break;case Hm:t="ENVMAP_BLENDING_MIX";break;case Gm:t="ENVMAP_BLENDING_ADD";break}return t}function U_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function N_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=I_(e),c=P_(e),h=L_(e),u=D_(e),f=U_(e),d=b_(e),x=S_(r),g=s.createProgram(),p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(xa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(p=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?se.tonemapping_pars_fragment:"",e.toneMapping!==Ai?y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,__("linearToOutputTexel",e.outputColorSpace),M_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),a=Oh(a),a=ld(a,e),a=cd(a,e),o=Oh(o),o=ld(o,e),o=cd(o,e),a=hd(a),o=hd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=_+p+a,v=_+m+o,T=rd(s,s.VERTEX_SHADER,M),E=rd(s,s.FRAGMENT_SHADER,v);s.attachShader(g,T),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(P){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(g).trim(),O=s.getShaderInfoLog(T).trim(),q=s.getShaderInfoLog(E).trim(),tt=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(tt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,E);else{let z=od(s,T,"vertex"),D=od(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+z+`
`+D)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(O===""||q==="")&&(U=!1);U&&(P.diagnostics={runnable:tt,programLog:X,vertexShader:{log:O,prefix:p},fragmentShader:{log:q,prefix:m}})}s.deleteShader(T),s.deleteShader(E),L=new Rr(s,g),b=w_(s,g)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,m_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=E,this}var z_=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kh(t),e.set(t,i)),i}},kh=class{constructor(t){this.id=z_++,this.code=t,this.usedTimes=0}};function F_(n,t,e,i,s,r,a){let o=new Sa,l=new Bh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,y,P,X,O){let q=X.fog,tt=O.geometry,U=b.isMeshStandardMaterial?X.environment:null,z=(b.isMeshStandardMaterial?e:t).get(b.envMap||U),D=z&&z.mapping===wl?z.image.height:null,nt=x[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ct=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Q=ct!==void 0?ct.length:0,_t=0;tt.morphAttributes.position!==void 0&&(_t=1),tt.morphAttributes.normal!==void 0&&(_t=2),tt.morphAttributes.color!==void 0&&(_t=3);let gt,K,dt,Et;if(nt){let Me=Ti[nt];gt=Me.vertexShader,K=Me.fragmentShader}else gt=b.vertexShader,K=b.fragmentShader,l.update(b),dt=l.getVertexShaderID(b),Et=l.getFragmentShaderID(b);let at=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),B=O.isInstancedMesh===!0,N=O.isBatchedMesh===!0,H=!!b.map,I=!!b.matcap,G=!!z,A=!!b.aoMap,ut=!!b.lightMap,Y=!!b.bumpMap,rt=!!b.normalMap,ot=!!b.displacementMap,xt=!!b.emissiveMap,lt=!!b.metalnessMap,R=!!b.roughnessMap,S=b.anisotropy>0,Z=b.clearcoat>0,st=b.dispersion>0,ft=b.iridescence>0,it=b.sheen>0,Rt=b.transmission>0,Mt=S&&!!b.anisotropyMap,Tt=Z&&!!b.clearcoatMap,Bt=Z&&!!b.clearcoatNormalMap,mt=Z&&!!b.clearcoatRoughnessMap,At=ft&&!!b.iridescenceMap,Ft=ft&&!!b.iridescenceThicknessMap,Wt=it&&!!b.sheenColorMap,Ut=it&&!!b.sheenRoughnessMap,ee=!!b.specularMap,Kt=!!b.specularColorMap,me=!!b.specularIntensityMap,V=Rt&&!!b.transmissionMap,It=Rt&&!!b.thicknessMap,et=!!b.gradientMap,ht=!!b.alphaMap,Ct=b.alphaTest>0,Dt=!!b.alphaHash,Yt=!!b.extensions,We=Ai;b.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(We=n.toneMapping);let mn={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:gt,fragmentShader:K,defines:b.defines,customVertexShaderID:dt,customFragmentShaderID:Et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:N,batchingColor:N&&O._colorsTexture!==null,instancing:B,instancingColor:B&&O.instanceColor!==null,instancingMorph:B&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ii,alphaToCoverage:!!b.alphaToCoverage,map:H,matcap:I,envMap:G,envMapMode:G&&z.mapping,envMapCubeUVHeight:D,aoMap:A,lightMap:ut,bumpMap:Y,normalMap:rt,displacementMap:f&&ot,emissiveMap:xt,normalMapObjectSpace:rt&&b.normalMapType===e0,normalMapTangentSpace:rt&&b.normalMapType===$d,metalnessMap:lt,roughnessMap:R,anisotropy:S,anisotropyMap:Mt,clearcoat:Z,clearcoatMap:Tt,clearcoatNormalMap:Bt,clearcoatRoughnessMap:mt,dispersion:st,iridescence:ft,iridescenceMap:At,iridescenceThicknessMap:Ft,sheen:it,sheenColorMap:Wt,sheenRoughnessMap:Ut,specularMap:ee,specularColorMap:Kt,specularIntensityMap:me,transmission:Rt,transmissionMap:V,thicknessMap:It,gradientMap:et,opaque:b.transparent===!1&&b.blending===Tr&&b.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ct,alphaHash:Dt,combine:b.combine,mapUv:H&&g(b.map.channel),aoMapUv:A&&g(b.aoMap.channel),lightMapUv:ut&&g(b.lightMap.channel),bumpMapUv:Y&&g(b.bumpMap.channel),normalMapUv:rt&&g(b.normalMap.channel),displacementMapUv:ot&&g(b.displacementMap.channel),emissiveMapUv:xt&&g(b.emissiveMap.channel),metalnessMapUv:lt&&g(b.metalnessMap.channel),roughnessMapUv:R&&g(b.roughnessMap.channel),anisotropyMapUv:Mt&&g(b.anisotropyMap.channel),clearcoatMapUv:Tt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&g(b.sheenRoughnessMap.channel),specularMapUv:ee&&g(b.specularMap.channel),specularColorMapUv:Kt&&g(b.specularColorMap.channel),specularIntensityMapUv:me&&g(b.specularIntensityMap.channel),transmissionMapUv:V&&g(b.transmissionMap.channel),thicknessMapUv:It&&g(b.thicknessMap.channel),alphaMapUv:ht&&g(b.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(rt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!tt.attributes.uv&&(H||ht),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:St,skinning:O.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:_t,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:H&&b.map.isVideoTexture===!0&&_e.getTransfer(b.map.colorSpace)===Ie,decodeVideoTextureEmissive:xt&&b.emissiveMap.isVideoTexture===!0&&_e.getTransfer(b.emissiveMap.colorSpace)===Ie,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ln,flipSided:b.side===zn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Yt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&b.extensions.multiDraw===!0||N)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return mn.vertexUv1s=c.has(1),mn.vertexUv2s=c.has(2),mn.vertexUv3s=c.has(3),c.clear(),mn}function m(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(y,b),M(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function _(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let y=x[b.type],P;if(y){let X=Ti[y];P=A0.clone(X.uniforms)}else P=b.uniforms;return P}function T(b,y){let P;for(let X=0,O=h.length;X<O;X++){let q=h[X];if(q.cacheKey===y){P=q,++P.usedTimes;break}}return P===void 0&&(P=new N_(n,y,b,r),h.push(P)),P}function E(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:L}}function O_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function B_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function fd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function dd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,d,x,g,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=g,m.group=p),t++,m}function o(u,f,d,x,g,p){let m=a(u,f,d,x,g,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,x,g,p){let m=a(u,f,d,x,g,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||B_),i.length>1&&i.sort(f||fd),s.length>1&&s.sort(f||fd)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function k_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new dd,n.set(i,[a])):s>=r.length?(a=new dd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function V_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new $t};break;case"SpotLight":e={position:new F,direction:new F,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function H_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var G_=0;function W_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function X_(n){let t=new V_,e=H_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Qt,a=new Qt;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,x=0,g=0,p=0,m=0,_=0,M=0,v=0,T=0,E=0,C=0;c.sort(W_);for(let b=0,y=c.length;b<y;b++){let P=c[b],X=P.color,O=P.intensity,q=P.distance,tt=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=X.r*O,u+=X.g*O,f+=X.b*O;else if(P.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(P.sh.coefficients[U],O);C++}else if(P.isDirectionalLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,D=e.get(P);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=tt,i.directionalShadowMatrix[d]=P.shadow.matrix,_++}i.directional[d]=U,d++}else if(P.isSpotLight){let U=t.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(X).multiplyScalar(O),U.distance=q,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[g]=U;let z=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,z.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[g]=z.matrix,P.castShadow){let D=e.get(P);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,i.spotShadow[g]=D,i.spotShadowMap[g]=tt,v++}g++}else if(P.isRectAreaLight){let U=t.get(P);U.color.copy(X).multiplyScalar(O),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=U,p++}else if(P.isPointLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let z=P.shadow,D=e.get(P);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,D.shadowCameraNear=z.camera.near,D.shadowCameraFar=z.camera.far,i.pointShadow[x]=D,i.pointShadowMap[x]=tt,i.pointShadowMatrix[x]=P.shadow.matrix,M++}i.point[x]=U,x++}else if(P.isHemisphereLight){let U=t.get(P);U.skyColor.copy(P.color).multiplyScalar(O),U.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[m]=U,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==d||L.pointLength!==x||L.spotLength!==g||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==_||L.numPointShadows!==M||L.numSpotShadows!==v||L.numSpotMaps!==T||L.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=p,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,L.directionalLength=d,L.pointLength=x,L.spotLength=g,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=_,L.numPointShadows=M,L.numSpotShadows=v,L.numSpotMaps=T,L.numLightProbes=C,i.version=G_++)}function l(c,h){let u=0,f=0,d=0,x=0,g=0,p=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let M=c[m];if(M.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(M.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function pd(n){let t=new X_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function q_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new pd(n),t.set(s,[o])):r>=a.length?(o=new pd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Vh=class extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hh=class extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`;function Z_(n,t,e){let i=new wa,s=new bt,r=new bt,a=new ue,o=new Vh({depthPacking:t0}),l=new Hh,c={},h=e.maxTextureSize,u={[ls]:zn,[zn]:ls,[Ln]:Ln},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:$_,fragmentShader:Y_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new $e;x.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new oe(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nd;let m=this.type;this.render=function(E,C,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),X=n.state;X.setBlending(as),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let O=m!==Gi&&this.type===Gi,q=m===Gi&&this.type!==Gi;for(let tt=0,U=E.length;tt<U;tt++){let z=E[tt],D=z.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let nt=D.getFrameExtents();if(s.multiply(nt),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,D.mapSize.y=r.y)),D.map===null||O===!0||q===!0){let Q=this.type!==Gi?{minFilter:qn,magFilter:qn}:{};D.map!==null&&D.map.dispose(),D.map=new gi(s.x,s.y,Q),D.map.texture.name=z.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let ct=D.getViewportCount();for(let Q=0;Q<ct;Q++){let _t=D.getViewport(Q);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),X.viewport(a),D.updateMatrices(z,Q),i=D.getFrustum(),v(C,L,D.camera,z,this.type)}D.isPointLightShadow!==!0&&this.type===Gi&&_(D,L),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(b,y,P)};function _(E,C){let L=t.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,L,f,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,L,d,g,null)}function M(E,C,L,b){let y=null,P=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=L.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let X=y.uuid,O=C.uuid,q=c[X];q===void 0&&(q={},c[X]=q);let tt=q[O];tt===void 0&&(tt=y.clone(),q[O]=tt,C.addEventListener("dispose",T)),y=tt}if(y.visible=C.visible,y.wireframe=C.wireframe,b===Gi?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let X=n.properties.get(y);X.light=L}return y}function v(E,C,L,b,y){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Gi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let O=t.update(E),q=E.material;if(Array.isArray(q)){let tt=O.groups;for(let U=0,z=tt.length;U<z;U++){let D=tt[U],nt=q[D.materialIndex];if(nt&&nt.visible){let ct=M(E,nt,b,y);E.onBeforeShadow(n,E,C,L,O,ct,D),n.renderBufferDirect(L,null,O,ct,E,D),E.onAfterShadow(n,E,C,L,O,ct,D)}}}else if(q.visible){let tt=M(E,q,b,y);E.onBeforeShadow(n,E,C,L,O,tt,null),n.renderBufferDirect(L,null,O,tt,E,null),E.onAfterShadow(n,E,C,L,O,tt,null)}}let X=E.children;for(let O=0,q=X.length;O<q;O++)v(X[O],C,L,b,y)}function T(E){E.target.removeEventListener("dispose",T);for(let L in c){let b=c[L],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var J_={[$c]:Yc,[Zc]:jc,[Jc]:Qc,[Cr]:Kc,[Yc]:$c,[jc]:Zc,[Qc]:Jc,[Kc]:Cr};function K_(n,t){function e(){let V=!1,It=new ue,et=null,ht=new ue(0,0,0,0);return{setMask:function(Ct){et!==Ct&&!V&&(n.colorMask(Ct,Ct,Ct,Ct),et=Ct)},setLocked:function(Ct){V=Ct},setClear:function(Ct,Dt,Yt,We,mn){mn===!0&&(Ct*=We,Dt*=We,Yt*=We),It.set(Ct,Dt,Yt,We),ht.equals(It)===!1&&(n.clearColor(Ct,Dt,Yt,We),ht.copy(It))},reset:function(){V=!1,et=null,ht.set(-1,0,0,0)}}}function i(){let V=!1,It=!1,et=null,ht=null,Ct=null;return{setReversed:function(Dt){if(It!==Dt){let Yt=t.get("EXT_clip_control");It?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let We=Ct;Ct=null,this.setClear(We)}It=Dt},getReversed:function(){return It},setTest:function(Dt){Dt?at(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(Dt){et!==Dt&&!V&&(n.depthMask(Dt),et=Dt)},setFunc:function(Dt){if(It&&(Dt=J_[Dt]),ht!==Dt){switch(Dt){case $c:n.depthFunc(n.NEVER);break;case Yc:n.depthFunc(n.ALWAYS);break;case Zc:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Jc:n.depthFunc(n.EQUAL);break;case Kc:n.depthFunc(n.GEQUAL);break;case jc:n.depthFunc(n.GREATER);break;case Qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Dt}},setLocked:function(Dt){V=Dt},setClear:function(Dt){Ct!==Dt&&(It&&(Dt=1-Dt),n.clearDepth(Dt),Ct=Dt)},reset:function(){V=!1,et=null,ht=null,Ct=null,It=!1}}}function s(){let V=!1,It=null,et=null,ht=null,Ct=null,Dt=null,Yt=null,We=null,mn=null;return{setTest:function(Me){V||(Me?at(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(Me){It!==Me&&!V&&(n.stencilMask(Me),It=Me)},setFunc:function(Me,Vn,hi){(et!==Me||ht!==Vn||Ct!==hi)&&(n.stencilFunc(Me,Vn,hi),et=Me,ht=Vn,Ct=hi)},setOp:function(Me,Vn,hi){(Dt!==Me||Yt!==Vn||We!==hi)&&(n.stencilOp(Me,Vn,hi),Dt=Me,Yt=Vn,We=hi)},setLocked:function(Me){V=Me},setClear:function(Me){mn!==Me&&(n.clearStencil(Me),mn=Me)},reset:function(){V=!1,It=null,et=null,ht=null,Ct=null,Dt=null,Yt=null,We=null,mn=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],x=null,g=!1,p=null,m=null,_=null,M=null,v=null,T=null,E=null,C=new $t(0,0,0),L=0,b=!1,y=null,P=null,X=null,O=null,q=null,tt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),U=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),U=z>=2);let nt=null,ct={},Q=n.getParameter(n.SCISSOR_BOX),_t=n.getParameter(n.VIEWPORT),gt=new ue().fromArray(Q),K=new ue().fromArray(_t);function dt(V,It,et,ht){let Ct=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(V,Dt),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<et;Yt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(It,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(It+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return Dt}let Et={};Et[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(n.DEPTH_TEST),a.setFunc(Cr),Y(!1),rt(gf),at(n.CULL_FACE),A(as);function at(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function St(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function B(V,It){return u[V]!==It?(n.bindFramebuffer(V,It),u[V]=It,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=It),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=It),!0):!1}function N(V,It){let et=d,ht=!1;if(V){et=f.get(It),et===void 0&&(et=[],f.set(It,et));let Ct=V.textures;if(et.length!==Ct.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,Yt=Ct.length;Dt<Yt;Dt++)et[Dt]=n.COLOR_ATTACHMENT0+Dt;et.length=Ct.length,ht=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,ht=!0);ht&&n.drawBuffers(et)}function H(V){return x!==V?(n.useProgram(V),x=V,!0):!1}let I={[Ls]:n.FUNC_ADD,[Tm]:n.FUNC_SUBTRACT,[Em]:n.FUNC_REVERSE_SUBTRACT};I[Am]=n.MIN,I[Rm]=n.MAX;let G={[Cm]:n.ZERO,[Im]:n.ONE,[Pm]:n.SRC_COLOR,[Xc]:n.SRC_ALPHA,[Fm]:n.SRC_ALPHA_SATURATE,[Nm]:n.DST_COLOR,[Dm]:n.DST_ALPHA,[Lm]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[zm]:n.ONE_MINUS_DST_COLOR,[Um]:n.ONE_MINUS_DST_ALPHA,[Om]:n.CONSTANT_COLOR,[Bm]:n.ONE_MINUS_CONSTANT_COLOR,[km]:n.CONSTANT_ALPHA,[Vm]:n.ONE_MINUS_CONSTANT_ALPHA};function A(V,It,et,ht,Ct,Dt,Yt,We,mn,Me){if(V===as){g===!0&&(St(n.BLEND),g=!1);return}if(g===!1&&(at(n.BLEND),g=!0),V!==wm){if(V!==p||Me!==b){if((m!==Ls||v!==Ls)&&(n.blendEquation(n.FUNC_ADD),m=Ls,v=Ls),Me)switch(V){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFunc(n.ONE,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}_=null,M=null,T=null,E=null,C.set(0,0,0),L=0,p=V,b=Me}return}Ct=Ct||It,Dt=Dt||et,Yt=Yt||ht,(It!==m||Ct!==v)&&(n.blendEquationSeparate(I[It],I[Ct]),m=It,v=Ct),(et!==_||ht!==M||Dt!==T||Yt!==E)&&(n.blendFuncSeparate(G[et],G[ht],G[Dt],G[Yt]),_=et,M=ht,T=Dt,E=Yt),(We.equals(C)===!1||mn!==L)&&(n.blendColor(We.r,We.g,We.b,mn),C.copy(We),L=mn),p=V,b=!1}function ut(V,It){V.side===Ln?St(n.CULL_FACE):at(n.CULL_FACE);let et=V.side===zn;It&&(et=!et),Y(et),V.blending===Tr&&V.transparent===!1?A(as):A(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let ht=V.stencilWrite;o.setTest(ht),ht&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),xt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(V){y!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),y=V)}function rt(V){V!==Mm?(at(n.CULL_FACE),V!==P&&(V===gf?n.cullFace(n.BACK):V===bm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),P=V}function ot(V){V!==X&&(U&&n.lineWidth(V),X=V)}function xt(V,It,et){V?(at(n.POLYGON_OFFSET_FILL),(O!==It||q!==et)&&(n.polygonOffset(It,et),O=It,q=et)):St(n.POLYGON_OFFSET_FILL)}function lt(V){V?at(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function R(V){V===void 0&&(V=n.TEXTURE0+tt-1),nt!==V&&(n.activeTexture(V),nt=V)}function S(V,It,et){et===void 0&&(nt===null?et=n.TEXTURE0+tt-1:et=nt);let ht=ct[et];ht===void 0&&(ht={type:void 0,texture:void 0},ct[et]=ht),(ht.type!==V||ht.texture!==It)&&(nt!==et&&(n.activeTexture(et),nt=et),n.bindTexture(V,It||Et[V]),ht.type=V,ht.texture=It)}function Z(){let V=ct[nt];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function st(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(V){gt.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),gt.copy(V))}function Ut(V){K.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),K.copy(V))}function ee(V,It){let et=c.get(It);et===void 0&&(et=new WeakMap,c.set(It,et));let ht=et.get(V);ht===void 0&&(ht=n.getUniformBlockIndex(It,V.name),et.set(V,ht))}function Kt(V,It){let ht=c.get(It).get(V);l.get(It)!==ht&&(n.uniformBlockBinding(It,ht,V.__bindingPointIndex),l.set(It,ht))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,ct={},u={},f=new WeakMap,d=[],x=null,g=!1,p=null,m=null,_=null,M=null,v=null,T=null,E=null,C=new $t(0,0,0),L=0,b=!1,y=null,P=null,X=null,O=null,q=null,gt.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:St,bindFramebuffer:B,drawBuffers:N,useProgram:H,setBlending:A,setMaterial:ut,setFlipSided:Y,setCullFace:rt,setLineWidth:ot,setPolygonOffset:xt,setScissorTest:lt,activeTexture:R,bindTexture:S,unbindTexture:Z,compressedTexImage2D:st,compressedTexImage3D:ft,texImage2D:At,texImage3D:Ft,updateUBOMapping:ee,uniformBlockBinding:Kt,texStorage2D:Bt,texStorage3D:mt,texSubImage2D:it,texSubImage3D:Rt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Tt,scissor:Wt,viewport:Ut,reset:me}}function md(n,t,e,i){let s=j_(i);switch(e){case Vd:return n*t;case Gd:return n*t;case Wd:return n*t*2;case vu:return n*t/s.components*s.byteLength;case _u:return n*t/s.components*s.byteLength;case Xd:return n*t*2/s.components*s.byteLength;case yu:return n*t*2/s.components*s.byteLength;case Hd:return n*t*3/s.components*s.byteLength;case Un:return n*t*4/s.components*s.byteLength;case Mu:return n*t*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qo:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:case rh:return Math.max(n,16)*Math.max(t,8)/4;case nh:case sh:return Math.max(n,8)*Math.max(t,8)/2;case ah:case oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yo:case Sh:case wh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qd:case Th:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Eh:case Ah:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j_(n){switch(n){case qi:case Od:return{byteLength:1,components:1};case ba:case Bd:case Ws:return{byteLength:2,components:1};case gu:case xu:return{byteLength:2,components:4};case $i:case mu:case Xn:return{byteLength:4,components:1};case kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Q_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,S){return d?new OffscreenCanvas(R,S):jo("canvas")}function g(R,S,Z){let st=1,ft=lt(R);if((ft.width>Z||ft.height>Z)&&(st=Z/Math.max(ft.width,ft.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let it=Math.floor(st*ft.width),Rt=Math.floor(st*ft.height);u===void 0&&(u=x(it,Rt));let Mt=S?x(it,Rt):u;return Mt.width=it,Mt.height=Rt,Mt.getContext("2d").drawImage(R,0,0,it,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+it+"x"+Rt+")."),Mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,S,Z,st,ft=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let it=S;if(S===n.RED&&(Z===n.FLOAT&&(it=n.R32F),Z===n.HALF_FLOAT&&(it=n.R16F),Z===n.UNSIGNED_BYTE&&(it=n.R8)),S===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.R8UI),Z===n.UNSIGNED_SHORT&&(it=n.R16UI),Z===n.UNSIGNED_INT&&(it=n.R32UI),Z===n.BYTE&&(it=n.R8I),Z===n.SHORT&&(it=n.R16I),Z===n.INT&&(it=n.R32I)),S===n.RG&&(Z===n.FLOAT&&(it=n.RG32F),Z===n.HALF_FLOAT&&(it=n.RG16F),Z===n.UNSIGNED_BYTE&&(it=n.RG8)),S===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RG8UI),Z===n.UNSIGNED_SHORT&&(it=n.RG16UI),Z===n.UNSIGNED_INT&&(it=n.RG32UI),Z===n.BYTE&&(it=n.RG8I),Z===n.SHORT&&(it=n.RG16I),Z===n.INT&&(it=n.RG32I)),S===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGB16UI),Z===n.UNSIGNED_INT&&(it=n.RGB32UI),Z===n.BYTE&&(it=n.RGB8I),Z===n.SHORT&&(it=n.RGB16I),Z===n.INT&&(it=n.RGB32I)),S===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),Z===n.UNSIGNED_INT&&(it=n.RGBA32UI),Z===n.BYTE&&(it=n.RGBA8I),Z===n.SHORT&&(it=n.RGBA16I),Z===n.INT&&(it=n.RGBA32I)),S===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),S===n.RGBA){let Rt=ft?Tl:_e.getTransfer(st);Z===n.FLOAT&&(it=n.RGBA32F),Z===n.HALF_FLOAT&&(it=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(it=Rt===Ie?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(R,S){let Z;return R?S===null||S===$i||S===Lr?Z=n.DEPTH24_STENCIL8:S===Xn?Z=n.DEPTH32F_STENCIL8:S===ba&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$i||S===Lr?Z=n.DEPTH_COMPONENT24:S===Xn?Z=n.DEPTH_COMPONENT32F:S===ba&&(Z=n.DEPTH_COMPONENT16),Z}function T(R,S){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==qn&&R.minFilter!==Dn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function E(R){let S=R.target;S.removeEventListener("dispose",E),L(S),S.isVideoTexture&&h.delete(S)}function C(R){let S=R.target;S.removeEventListener("dispose",C),y(S)}function L(R){let S=i.get(R);if(S.__webglInit===void 0)return;let Z=R.source,st=f.get(Z);if(st){let ft=st[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(R),Object.keys(st).length===0&&f.delete(Z)}i.remove(R)}function b(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let Z=R.source,st=f.get(Z);delete st[S.__cacheKey],a.memory.textures--}function y(R){let S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let ft=0;ft<S.__webglFramebuffer[st].length;ft++)n.deleteFramebuffer(S.__webglFramebuffer[st][ft]);else n.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)n.deleteFramebuffer(S.__webglFramebuffer[st]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Z=R.textures;for(let st=0,ft=Z.length;st<ft;st++){let it=i.get(Z[st]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),a.memory.textures--),i.remove(Z[st])}i.remove(R)}let P=0;function X(){P=0}function O(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function q(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function tt(R,S){let Z=i.get(R);if(R.isVideoTexture&&ot(R),R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){let st=R.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Z,R,S);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+S)}function U(R,S){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){K(Z,R,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+S)}function z(R,S){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){K(Z,R,S);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+S)}function D(R,S){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){dt(Z,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+S)}let nt={[$n]:n.REPEAT,[Ns]:n.CLAMP_TO_EDGE,[eh]:n.MIRRORED_REPEAT},ct={[qn]:n.NEAREST,[jm]:n.NEAREST_MIPMAP_NEAREST,[mo]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[oc]:n.LINEAR_MIPMAP_NEAREST,[zs]:n.LINEAR_MIPMAP_LINEAR},Q={[n0]:n.NEVER,[l0]:n.ALWAYS,[i0]:n.LESS,[Yd]:n.LEQUAL,[s0]:n.EQUAL,[o0]:n.GEQUAL,[r0]:n.GREATER,[a0]:n.NOTEQUAL};function _t(R,S){if(S.type===Xn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Dn||S.magFilter===oc||S.magFilter===mo||S.magFilter===zs||S.minFilter===Dn||S.minFilter===oc||S.minFilter===mo||S.minFilter===zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,nt[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,nt[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,nt[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ct[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Q[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qn||S.minFilter!==mo&&S.minFilter!==zs||S.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function gt(R,S){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",E));let st=S.source,ft=f.get(st);ft===void 0&&(ft={},f.set(st,ft));let it=q(S);if(it!==R.__cacheKey){ft[it]===void 0&&(ft[it]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ft[it].usedTimes++;let Rt=ft[R.__cacheKey];Rt!==void 0&&(ft[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&b(S)),R.__cacheKey=it,R.__webglTexture=ft[it].texture}return Z}function K(R,S,Z){let st=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=n.TEXTURE_3D);let ft=gt(R,S),it=S.source;e.bindTexture(st,R.__webglTexture,n.TEXTURE0+Z);let Rt=i.get(it);if(it.version!==Rt.__version||ft===!0){e.activeTexture(n.TEXTURE0+Z);let Mt=_e.getPrimaries(_e.workingColorSpace),Tt=S.colorSpace===Ei?null:_e.getPrimaries(S.colorSpace),Bt=S.colorSpace===Ei||Mt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let mt=g(S.image,!1,s.maxTextureSize);mt=xt(S,mt);let At=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type),Wt=M(S.internalFormat,At,Ft,S.colorSpace,S.isVideoTexture);_t(st,S);let Ut,ee=S.mipmaps,Kt=S.isVideoTexture!==!0,me=Rt.__version===void 0||ft===!0,V=it.dataReady,It=T(S,mt);if(S.isDepthTexture)Wt=v(S.format===Dr,S.type),me&&(Kt?e.texStorage2D(n.TEXTURE_2D,1,Wt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Wt,mt.width,mt.height,0,At,Ft,null));else if(S.isDataTexture)if(ee.length>0){Kt&&me&&e.texStorage2D(n.TEXTURE_2D,It,Wt,ee[0].width,ee[0].height);for(let et=0,ht=ee.length;et<ht;et++)Ut=ee[et],Kt?V&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Ut.width,Ut.height,At,Ft,Ut.data):e.texImage2D(n.TEXTURE_2D,et,Wt,Ut.width,Ut.height,0,At,Ft,Ut.data);S.generateMipmaps=!1}else Kt?(me&&e.texStorage2D(n.TEXTURE_2D,It,Wt,mt.width,mt.height),V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt.width,mt.height,At,Ft,mt.data)):e.texImage2D(n.TEXTURE_2D,0,Wt,mt.width,mt.height,0,At,Ft,mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Kt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Wt,ee[0].width,ee[0].height,mt.depth);for(let et=0,ht=ee.length;et<ht;et++)if(Ut=ee[et],S.format!==Un)if(At!==null)if(Kt){if(V)if(S.layerUpdates.size>0){let Ct=md(Ut.width,Ut.height,S.format,S.type);for(let Dt of S.layerUpdates){let Yt=Ut.data.subarray(Dt*Ct/Ut.data.BYTES_PER_ELEMENT,(Dt+1)*Ct/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,Dt,Ut.width,Ut.height,1,At,Yt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Ut.width,Ut.height,mt.depth,At,Ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Wt,Ut.width,Ut.height,mt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?V&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Ut.width,Ut.height,mt.depth,At,Ft,Ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Wt,Ut.width,Ut.height,mt.depth,0,At,Ft,Ut.data)}else{Kt&&me&&e.texStorage2D(n.TEXTURE_2D,It,Wt,ee[0].width,ee[0].height);for(let et=0,ht=ee.length;et<ht;et++)Ut=ee[et],S.format!==Un?At!==null?Kt?V&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,Ut.width,Ut.height,At,Ut.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Wt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?V&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Ut.width,Ut.height,At,Ft,Ut.data):e.texImage2D(n.TEXTURE_2D,et,Wt,Ut.width,Ut.height,0,At,Ft,Ut.data)}else if(S.isDataArrayTexture)if(Kt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Wt,mt.width,mt.height,mt.depth),V)if(S.layerUpdates.size>0){let et=md(mt.width,mt.height,S.format,S.type);for(let ht of S.layerUpdates){let Ct=mt.data.subarray(ht*et/mt.data.BYTES_PER_ELEMENT,(ht+1)*et/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,mt.width,mt.height,1,At,Ft,Ct)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,At,Ft,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Wt,mt.width,mt.height,mt.depth,0,At,Ft,mt.data);else if(S.isData3DTexture)Kt?(me&&e.texStorage3D(n.TEXTURE_3D,It,Wt,mt.width,mt.height,mt.depth),V&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,At,Ft,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Wt,mt.width,mt.height,mt.depth,0,At,Ft,mt.data);else if(S.isFramebufferTexture){if(me)if(Kt)e.texStorage2D(n.TEXTURE_2D,It,Wt,mt.width,mt.height);else{let et=mt.width,ht=mt.height;for(let Ct=0;Ct<It;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Wt,et,ht,0,At,Ft,null),et>>=1,ht>>=1}}else if(ee.length>0){if(Kt&&me){let et=lt(ee[0]);e.texStorage2D(n.TEXTURE_2D,It,Wt,et.width,et.height)}for(let et=0,ht=ee.length;et<ht;et++)Ut=ee[et],Kt?V&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,At,Ft,Ut):e.texImage2D(n.TEXTURE_2D,et,Wt,At,Ft,Ut);S.generateMipmaps=!1}else if(Kt){if(me){let et=lt(mt);e.texStorage2D(n.TEXTURE_2D,It,Wt,et.width,et.height)}V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Ft,mt)}else e.texImage2D(n.TEXTURE_2D,0,Wt,At,Ft,mt);p(S)&&m(st),Rt.__version=it.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function dt(R,S,Z){if(S.image.length!==6)return;let st=gt(R,S),ft=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Z);let it=i.get(ft);if(ft.version!==it.__version||st===!0){e.activeTexture(n.TEXTURE0+Z);let Rt=_e.getPrimaries(_e.workingColorSpace),Mt=S.colorSpace===Ei?null:_e.getPrimaries(S.colorSpace),Tt=S.colorSpace===Ei||Rt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Bt=S.isCompressedTexture||S.image[0].isCompressedTexture,mt=S.image[0]&&S.image[0].isDataTexture,At=[];for(let ht=0;ht<6;ht++)!Bt&&!mt?At[ht]=g(S.image[ht],!0,s.maxCubemapSize):At[ht]=mt?S.image[ht].image:S.image[ht],At[ht]=xt(S,At[ht]);let Ft=At[0],Wt=r.convert(S.format,S.colorSpace),Ut=r.convert(S.type),ee=M(S.internalFormat,Wt,Ut,S.colorSpace),Kt=S.isVideoTexture!==!0,me=it.__version===void 0||st===!0,V=ft.dataReady,It=T(S,Ft);_t(n.TEXTURE_CUBE_MAP,S);let et;if(Bt){Kt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ee,Ft.width,Ft.height);for(let ht=0;ht<6;ht++){et=At[ht].mipmaps;for(let Ct=0;Ct<et.length;Ct++){let Dt=et[Ct];S.format!==Un?Wt!==null?Kt?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,0,0,Dt.width,Dt.height,Wt,Dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,ee,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,0,0,Dt.width,Dt.height,Wt,Ut,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,ee,Dt.width,Dt.height,0,Wt,Ut,Dt.data)}}}else{if(et=S.mipmaps,Kt&&me){et.length>0&&It++;let ht=lt(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ee,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(mt){Kt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,At[ht].width,At[ht].height,Wt,Ut,At[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ee,At[ht].width,At[ht].height,0,Wt,Ut,At[ht].data);for(let Ct=0;Ct<et.length;Ct++){let Yt=et[Ct].image[ht].image;Kt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,0,0,Yt.width,Yt.height,Wt,Ut,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,ee,Yt.width,Yt.height,0,Wt,Ut,Yt.data)}}else{Kt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Wt,Ut,At[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ee,Wt,Ut,At[ht]);for(let Ct=0;Ct<et.length;Ct++){let Dt=et[Ct];Kt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,0,0,Wt,Ut,Dt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,ee,Wt,Ut,Dt.image[ht])}}}p(S)&&m(n.TEXTURE_CUBE_MAP),it.__version=ft.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Et(R,S,Z,st,ft,it){let Rt=r.convert(Z.format,Z.colorSpace),Mt=r.convert(Z.type),Tt=M(Z.internalFormat,Rt,Mt,Z.colorSpace),Bt=i.get(S),mt=i.get(Z);if(mt.__renderTarget=S,!Bt.__hasExternalTextures){let At=Math.max(1,S.width>>it),Ft=Math.max(1,S.height>>it);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,it,Tt,At,Ft,S.depth,0,Rt,Mt,null):e.texImage2D(ft,it,Tt,At,Ft,0,Rt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),rt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,ft,mt.__webglTexture,0,Y(S)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,ft,mt.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(R,S,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let st=S.depthTexture,ft=st&&st.isDepthTexture?st.type:null,it=v(S.stencilBuffer,ft),Rt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=Y(S);rt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,it,S.width,S.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,it,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,it,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,R)}else{let st=S.textures;for(let ft=0;ft<st.length;ft++){let it=st[ft],Rt=r.convert(it.format,it.colorSpace),Mt=r.convert(it.type),Tt=M(it.internalFormat,Rt,Mt,it.colorSpace),Bt=Y(S);Z&&rt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Tt,S.width,S.height):rt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,Tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=i.get(S.depthTexture);st.__renderTarget=S,(!st.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),tt(S.depthTexture,0);let ft=st.__webglTexture,it=Y(S);if(S.depthTexture.format===Er)rt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(S.depthTexture.format===Dr)rt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function B(R){let S=i.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",ft)};st.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=st}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");St(S.__webglFramebuffer,R)}else if(Z){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=n.createRenderbuffer(),at(S.__webglDepthbuffer[st],R,!1);else{let ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,it)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),at(S.__webglDepthbuffer,R,!1);else{let st=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function N(R,S,Z){let st=i.get(R);S!==void 0&&Et(st.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&B(R)}function H(R){let S=R.texture,Z=i.get(R),st=i.get(S);R.addEventListener("dispose",C);let ft=R.textures,it=R.isWebGLCubeRenderTarget===!0,Rt=ft.length>1;if(Rt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=S.version,a.memory.textures++),it){Z.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[Mt]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)Z.__webglFramebuffer[Mt][Tt]=n.createFramebuffer()}else Z.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)Z.__webglFramebuffer[Mt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let Mt=0,Tt=ft.length;Mt<Tt;Mt++){let Bt=i.get(ft[Mt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&rt(R)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ft.length;Mt++){let Tt=ft[Mt];Z.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt]);let Bt=r.convert(Tt.format,Tt.colorSpace),mt=r.convert(Tt.type),At=M(Tt.internalFormat,Bt,mt,Tt.colorSpace,R.isXRRenderTarget===!0),Ft=Y(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,At,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),at(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),_t(n.TEXTURE_CUBE_MAP,S);for(let Mt=0;Mt<6;Mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)Et(Z.__webglFramebuffer[Mt][Tt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Tt);else Et(Z.__webglFramebuffer[Mt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);p(S)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let Mt=0,Tt=ft.length;Mt<Tt;Mt++){let Bt=ft[Mt],mt=i.get(Bt);e.bindTexture(n.TEXTURE_2D,mt.__webglTexture),_t(n.TEXTURE_2D,Bt),Et(Z.__webglFramebuffer,R,Bt,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,0),p(Bt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,st.__webglTexture),_t(Mt,S),S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)Et(Z.__webglFramebuffer[Tt],R,S,n.COLOR_ATTACHMENT0,Mt,Tt);else Et(Z.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,Mt,0);p(S)&&m(Mt),e.unbindTexture()}R.depthBuffer&&B(R)}function I(R){let S=R.textures;for(let Z=0,st=S.length;Z<st;Z++){let ft=S[Z];if(p(ft)){let it=_(R),Rt=i.get(ft).__webglTexture;e.bindTexture(it,Rt),m(it),e.unbindTexture()}}}let G=[],A=[];function ut(R){if(R.samples>0){if(rt(R)===!1){let S=R.textures,Z=R.width,st=R.height,ft=n.COLOR_BUFFER_BIT,it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(R),Mt=S.length>1;if(Mt)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Bt=i.get(S[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,Z,st,0,0,Z,st,ft,n.NEAREST),l===!0&&(G.length=0,A.length=0,G.push(n.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(G.push(it),A.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Bt=i.get(S[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Y(R){return Math.min(s.maxSamples,R.samples)}function rt(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ot(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function xt(R,S){let Z=R.colorSpace,st=R.format,ft=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==Ii&&Z!==Ei&&(_e.getTransfer(Z)===Ie?(st!==Un||ft!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),S}function lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=X,this.setTexture2D=tt,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=D,this.rebindTextures=N,this.setupRenderTarget=H,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=rt}function ty(n,t){function e(i,s=Ei){let r,a=_e.getTransfer(s);if(i===qi)return n.UNSIGNED_BYTE;if(i===gu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Od)return n.BYTE;if(i===Bd)return n.SHORT;if(i===ba)return n.UNSIGNED_SHORT;if(i===mu)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===Ws)return n.HALF_FLOAT;if(i===Vd)return n.ALPHA;if(i===Hd)return n.RGB;if(i===Un)return n.RGBA;if(i===Gd)return n.LUMINANCE;if(i===Wd)return n.LUMINANCE_ALPHA;if(i===Er)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===vu)return n.RED;if(i===_u)return n.RED_INTEGER;if(i===Xd)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===Mu)return n.RGBA_INTEGER;if(i===Wo||i===Xo||i===qo||i===$o)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nh||i===ih||i===sh||i===rh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===oh||i===lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ah||i===oh)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===_h||i===yh||i===Mh||i===bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ch)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ph)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===Sh||i===wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yo)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qd||i===Th||i===Eh||i===Ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Gh=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Nn=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ey={type:"move"},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,i),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ey)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Jn({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends cs{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null,g=new Wh,p=e.getContextAttributes(),m=null,_=null,M=[],v=[],T=new bt,E=null,C=new yn;C.viewport=new ue;let L=new yn;L.viewport=new ue;let b=[C,L],y=new Gh,P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let dt=M[K];return dt===void 0&&(dt=new va,M[K]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(K){let dt=M[K];return dt===void 0&&(dt=new va,M[K]=dt),dt.getGripSpace()},this.getHand=function(K){let dt=M[K];return dt===void 0&&(dt=new va,M[K]=dt),dt.getHandSpace()};function O(K){let dt=v.indexOf(K.inputSource);if(dt===-1)return;let Et=M[dt];Et!==void 0&&(Et.update(K.inputSource,K.frame,c||a),Et.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",tt);for(let K=0;K<M.length;K++){let dt=v[K];dt!==null&&(v[K]=null,M[K].disconnect(dt))}P=null,X=null,g.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,_=null,gt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",q),s.addEventListener("inputsourceschange",tt),p.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let dt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new gi(d.framebufferWidth,d.framebufferHeight,{format:Un,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let dt=null,Et=null,at=null;p.depth&&(at=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=p.stencil?Dr:Er,Et=p.stencil?Lr:$i);let St={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(St),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new gi(f.textureWidth,f.textureHeight,{format:Un,type:qi,depthTexture:new Fr(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(K){for(let dt=0;dt<K.removed.length;dt++){let Et=K.removed[dt],at=v.indexOf(Et);at>=0&&(v[at]=null,M[at].disconnect(Et))}for(let dt=0;dt<K.added.length;dt++){let Et=K.added[dt],at=v.indexOf(Et);if(at===-1){for(let B=0;B<M.length;B++)if(B>=v.length){v.push(Et),at=B;break}else if(v[B]===null){v[B]=Et,at=B;break}if(at===-1)break}let St=M[at];St&&St.connect(Et)}}let U=new F,z=new F;function D(K,dt,Et){U.setFromMatrixPosition(dt.matrixWorld),z.setFromMatrixPosition(Et.matrixWorld);let at=U.distanceTo(z),St=dt.projectionMatrix.elements,B=Et.projectionMatrix.elements,N=St[14]/(St[10]-1),H=St[14]/(St[10]+1),I=(St[9]+1)/St[5],G=(St[9]-1)/St[5],A=(St[8]-1)/St[0],ut=(B[8]+1)/B[0],Y=N*A,rt=N*ut,ot=at/(-A+ut),xt=ot*-A;if(dt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(xt),K.translateZ(ot),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),St[10]===-1)K.projectionMatrix.copy(dt.projectionMatrix),K.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let lt=N+ot,R=H+ot,S=Y-xt,Z=rt+(at-xt),st=I*H/R*lt,ft=G*H/R*lt;K.projectionMatrix.makePerspective(S,Z,st,ft,lt,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function nt(K,dt){dt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(dt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let dt=K.near,Et=K.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),y.near=L.near=C.near=dt,y.far=L.far=C.far=Et,(P!==y.near||X!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,X=y.far),C.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,y.layers.mask=C.layers.mask|L.layers.mask;let at=K.parent,St=y.cameras;nt(y,at);for(let B=0;B<St.length;B++)nt(St[B],at);St.length===2?D(y,C,L):y.projectionMatrix.copy(C.projectionMatrix),ct(K,y,at)};function ct(K,dt,Et){Et===null?K.matrix.copy(dt.matrixWorld):(K.matrix.copy(Et.matrixWorld),K.matrix.invert(),K.matrix.multiply(dt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(dt.projectionMatrix),K.projectionMatrixInverse.copy(dt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ch*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let Q=null;function _t(K,dt){if(h=dt.getViewerPose(c||a),x=dt,h!==null){let Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let at=!1;Et.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let B=0;B<Et.length;B++){let N=Et[B],H=null;if(d!==null)H=d.getViewport(N);else{let G=u.getViewSubImage(f,N);H=G.viewport,B===0&&(t.setRenderTargetTextures(_,G.colorTexture,f.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(_))}let I=b[B];I===void 0&&(I=new yn,I.layers.enable(B),I.viewport=new ue,b[B]=I),I.matrix.fromArray(N.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(N.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(H.x,H.y,H.width,H.height),B===0&&(y.matrix.copy(I.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push(I)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let B=u.getDepthInformation(Et[0]);B&&B.isValid&&B.texture&&g.init(t,B,s.renderState)}}for(let Et=0;Et<M.length;Et++){let at=v[Et],St=M[Et];at!==null&&St!==void 0&&St.update(at,dt,c||a)}Q&&Q(K,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),x=null}let gt=new jd;gt.setAnimationLoop(_t),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}},Is=new Zn,sy=new Qt;function ry(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Kd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===zn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===zn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,v=_.envMapRotation;M&&(p.envMap.value=M,Is.copy(v),Is.x*=-1,Is.y*=-1,Is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),p.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(Is)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ay(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let v=M.program;i.uniformBlockBinding(_,v)}function c(_,M){let v=s[_.id];v===void 0&&(x(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",p));let T=M.program;i.updateUBOMapping(_,T);let E=t.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function h(_){let M=u();_.__bindingPointIndex=M;let v=n.createBuffer(),T=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let M=s[_.id],v=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,C=v.length;E<C;E++){let L=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,y=L.length;b<y;b++){let P=L[b];if(d(P,E,b,T)===!0){let X=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],q=0;for(let tt=0;tt<O.length;tt++){let U=O[tt],z=g(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,X+q,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,q),q+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,M,v,T){let E=_.value,C=M+"_"+v;if(T[C]===void 0)return typeof E=="number"||typeof E=="boolean"?T[C]=E:T[C]=E.clone(),!0;{let L=T[C];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return T[C]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function x(_){let M=_.uniforms,v=0,T=16;for(let C=0,L=M.length;C<L;C++){let b=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,P=b.length;y<P;y++){let X=b[y],O=Array.isArray(X.value)?X.value:[X.value];for(let q=0,tt=O.length;q<tt;q++){let U=O[q],z=g(U),D=v%T,nt=D%z.boundary,ct=D+nt;v+=nt,ct!==0&&T-ct<z.storage&&(v+=T-ct),X.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=v,v+=z.storage}}}let E=v%T;return E>0&&(v+=T-E),_.__size=v,_.__cache={},this}function g(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function p(_){let M=_.target;M.removeEventListener("dispose",p);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var rl=class{constructor(t={}){let{canvas:e=h0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=new Uint32Array(4),g=new Int32Array(4),p=null,m=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Ai,this.toneMappingExposure=1;let v=this,T=!1,E=0,C=0,L=null,b=-1,y=null,P=new ue,X=new ue,O=null,q=new $t(0),tt=0,U=e.width,z=e.height,D=1,nt=null,ct=null,Q=new ue(0,0,U,z),_t=new ue(0,0,U,z),gt=!1,K=new wa,dt=!1,Et=!1,at=new Qt,St=new Qt,B=new F,N=new ue,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function G(){return L===null?D:1}let A=i;function ut(w,k){return e.getContext(w,k)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),A===null){let k="webgl2";if(A=ut(k,w),A===null)throw ut(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Y,rt,ot,xt,lt,R,S,Z,st,ft,it,Rt,Mt,Tt,Bt,mt,At,Ft,Wt,Ut,ee,Kt,me,V;function It(){Y=new bv(A),Y.init(),Kt=new ty(A,Y),rt=new gv(A,Y,t,Kt),ot=new K_(A,Y),rt.reverseDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),xt=new Tv(A),lt=new O_,R=new Q_(A,Y,ot,lt,rt,Kt,xt),S=new vv(v),Z=new Mv(v),st=new L0(A),me=new pv(A,st),ft=new Sv(A,st,xt,me),it=new Av(A,ft,st,xt),Wt=new Ev(A,rt,R),mt=new xv(lt),Rt=new F_(v,S,Z,Y,rt,me,mt),Mt=new ry(v,lt),Tt=new k_,Bt=new q_(Y),Ft=new dv(v,S,Z,ot,it,d,l),At=new Z_(v,it,rt),V=new ay(A,xt,rt,ot),Ut=new mv(A,Y,xt),ee=new wv(A,Y,xt),xt.programs=Rt.programs,v.capabilities=rt,v.extensions=Y,v.properties=lt,v.renderLists=Tt,v.shadowMap=At,v.state=ot,v.info=xt}It();let et=new Xh(v,A);this.xr=et,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let w=Y.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Y.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(U,z,!1))},this.getSize=function(w){return w.set(U,z)},this.setSize=function(w,k,J=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,z=k,e.width=Math.floor(w*D),e.height=Math.floor(k*D),J===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(U*D,z*D).floor()},this.setDrawingBufferSize=function(w,k,J){U=w,z=k,D=J,e.width=Math.floor(w*J),e.height=Math.floor(k*J),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Q)},this.setViewport=function(w,k,J,j){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,k,J,j),ot.viewport(P.copy(Q).multiplyScalar(D).round())},this.getScissor=function(w){return w.copy(_t)},this.setScissor=function(w,k,J,j){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,k,J,j),ot.scissor(X.copy(_t).multiplyScalar(D).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(w){ot.setScissorTest(gt=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(w=!0,k=!0,J=!0){let j=0;if(w){let $=!1;if(L!==null){let wt=L.texture.format;$=wt===Mu||wt===yu||wt===_u}if($){let wt=L.texture.type,zt=wt===qi||wt===$i||wt===ba||wt===Lr||wt===gu||wt===xu,Vt=Ft.getClearColor(),Ht=Ft.getClearAlpha(),jt=Vt.r,ne=Vt.g,Gt=Vt.b;zt?(x[0]=jt,x[1]=ne,x[2]=Gt,x[3]=Ht,A.clearBufferuiv(A.COLOR,0,x)):(g[0]=jt,g[1]=ne,g[2]=Gt,g[3]=Ht,A.clearBufferiv(A.COLOR,0,g))}else j|=A.COLOR_BUFFER_BIT}k&&(j|=A.DEPTH_BUFFER_BIT),J&&(j|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Tt.dispose(),Bt.dispose(),lt.dispose(),S.dispose(),Z.dispose(),it.dispose(),me.dispose(),V.dispose(),Rt.dispose(),et.dispose(),et.removeEventListener("sessionstart",na),et.removeEventListener("sessionend",ar),Si.stop()};function ht(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=xt.autoReset,k=At.enabled,J=At.autoUpdate,j=At.needsUpdate,$=At.type;It(),xt.autoReset=w,At.enabled=k,At.autoUpdate=J,At.needsUpdate=j,At.type=$}function Dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let k=w.target;k.removeEventListener("dispose",Yt),We(k)}function We(w){mn(w),lt.remove(w)}function mn(w){let k=lt.get(w).programs;k!==void 0&&(k.forEach(function(J){Rt.releaseProgram(J)}),w.isShaderMaterial&&Rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,J,j,$,wt){k===null&&(k=H);let zt=$.isMesh&&$.matrixWorld.determinant()<0,Vt=we(w,k,J,j,$);ot.setMaterial(j,zt);let Ht=J.index,jt=1;if(j.wireframe===!0){if(Ht=ft.getWireframeAttribute(J),Ht===void 0)return;jt=2}let ne=J.drawRange,Gt=J.attributes.position,Se=ne.start*jt,Ne=(ne.start+ne.count)*jt;wt!==null&&(Se=Math.max(Se,wt.start*jt),Ne=Math.min(Ne,(wt.start+wt.count)*jt)),Ht!==null?(Se=Math.max(Se,0),Ne=Math.min(Ne,Ht.count)):Gt!=null&&(Se=Math.max(Se,0),Ne=Math.min(Ne,Gt.count));let Be=Ne-Se;if(Be<0||Be===1/0)return;me.setup($,j,Vt,J,Ht);let In,Ae=Ut;if(Ht!==null&&(In=st.get(Ht),Ae=ee,Ae.setIndex(In)),$.isMesh)j.wireframe===!0?(ot.setLineWidth(j.wireframeLinewidth*G()),Ae.setMode(A.LINES)):Ae.setMode(A.TRIANGLES);else if($.isLine){let Xt=j.linewidth;Xt===void 0&&(Xt=1),ot.setLineWidth(Xt*G()),$.isLineSegments?Ae.setMode(A.LINES):$.isLineLoop?Ae.setMode(A.LINE_LOOP):Ae.setMode(A.LINE_STRIP)}else $.isPoints?Ae.setMode(A.POINTS):$.isSprite&&Ae.setMode(A.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ae.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))Ae.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Xt=$._multiDrawStarts,Fi=$._multiDrawCounts,Re=$._multiDrawCount,ui=Ht?st.get(Ht).bytesPerElement:1,or=lt.get(j).currentProgram.getUniforms();for(let Hn=0;Hn<Re;Hn++)or.setValue(A,"_gl_DrawID",Hn),Ae.render(Xt[Hn]/ui,Fi[Hn])}else if($.isInstancedMesh)Ae.renderInstances(Se,Be,$.count);else if(J.isInstancedBufferGeometry){let Xt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Fi=Math.min(J.instanceCount,Xt);Ae.renderInstances(Se,Be,Fi)}else Ae.render(Se,Be)};function Me(w,k,J){w.transparent===!0&&w.side===Ln&&w.forceSinglePass===!1?(w.side=zn,w.needsUpdate=!0,he(w,k,J),w.side=ls,w.needsUpdate=!0,he(w,k,J),w.side=Ln):he(w,k,J)}this.compile=function(w,k,J=null){J===null&&(J=w),m=Bt.get(J),m.init(k),M.push(m),J.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),w!==J&&w.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let j=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let wt=$.material;if(wt)if(Array.isArray(wt))for(let zt=0;zt<wt.length;zt++){let Vt=wt[zt];Me(Vt,J,$),j.add(Vt)}else Me(wt,J,$),j.add(wt)}),M.pop(),m=null,j},this.compileAsync=function(w,k,J=null){let j=this.compile(w,k,J);return new Promise($=>{function wt(){if(j.forEach(function(zt){lt.get(zt).currentProgram.isReady()&&j.delete(zt)}),j.size===0){$(w);return}setTimeout(wt,10)}Y.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Vn=null;function hi(w){Vn&&Vn(w)}function na(){Si.stop()}function ar(){Si.start()}let Si=new jd;Si.setAnimationLoop(hi),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(w){Vn=w,et.setAnimationLoop(w),w===null?Si.stop():Si.start()},et.addEventListener("sessionstart",na),et.addEventListener("sessionend",ar),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(k),k=et.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,k,L),m=Bt.get(w,M.length),m.init(k),M.push(m),St.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(St),Et=this.localClippingEnabled,dt=mt.init(this.clippingPlanes,Et),p=Tt.get(w,_.length),p.init(),_.push(p),et.enabled===!0&&et.isPresenting===!0){let wt=v.xr.getDepthSensingMesh();wt!==null&&ia(wt,k,-1/0,v.sortObjects)}ia(w,k,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(nt,ct),I=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,I&&Ft.addToRenderList(p,w),this.info.render.frame++,dt===!0&&mt.beginShadows();let J=m.state.shadowsArray;At.render(J,w,k),dt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,$=p.transmissive;if(m.setupLights(),k.isArrayCamera){let wt=k.cameras;if($.length>0)for(let zt=0,Vt=wt.length;zt<Vt;zt++){let Ht=wt[zt];sa(j,$,w,Ht)}I&&Ft.render(w);for(let zt=0,Vt=wt.length;zt<Vt;zt++){let Ht=wt[zt];po(p,w,Ht,Ht.viewport)}}else $.length>0&&sa(j,$,w,k),I&&Ft.render(w),po(p,w,k);L!==null&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(v,w,k),me.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(m=M[M.length-1],dt===!0&&mt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function ia(w,k,J,j){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){j&&N.setFromMatrixPosition(w.matrixWorld).applyMatrix4(St);let zt=it.update(w),Vt=w.material;Vt.visible&&p.push(w,zt,Vt,J,N.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){let zt=it.update(w),Vt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),N.copy(w.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),N.copy(zt.boundingSphere.center)),N.applyMatrix4(w.matrixWorld).applyMatrix4(St)),Array.isArray(Vt)){let Ht=zt.groups;for(let jt=0,ne=Ht.length;jt<ne;jt++){let Gt=Ht[jt],Se=Vt[Gt.materialIndex];Se&&Se.visible&&p.push(w,zt,Se,J,N.z,Gt)}}else Vt.visible&&p.push(w,zt,Vt,J,N.z,null)}}let wt=w.children;for(let zt=0,Vt=wt.length;zt<Vt;zt++)ia(wt[zt],k,J,j)}function po(w,k,J,j){let $=w.opaque,wt=w.transmissive,zt=w.transparent;m.setupLightsView(J),dt===!0&&mt.setGlobalState(v.clippingPlanes,J),j&&ot.viewport(P.copy(j)),$.length>0&&ws($,k,J),wt.length>0&&ws(wt,k,J),zt.length>0&&ws(zt,k,J),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function sa(w,k,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new gi(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Ws:qi,minFilter:zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let wt=m.state.transmissionRenderTarget[j.id],zt=j.viewport||P;wt.setSize(zt.z,zt.w);let Vt=v.getRenderTarget();v.setRenderTarget(wt),v.getClearColor(q),tt=v.getClearAlpha(),tt<1&&v.setClearColor(16777215,.5),v.clear(),I&&Ft.render(J);let Ht=v.toneMapping;v.toneMapping=Ai;let jt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),dt===!0&&mt.setGlobalState(v.clippingPlanes,j),ws(w,J,j),R.updateMultisampleRenderTarget(wt),R.updateRenderTargetMipmap(wt),Y.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Gt=0,Se=k.length;Gt<Se;Gt++){let Ne=k[Gt],Be=Ne.object,In=Ne.geometry,Ae=Ne.material,Xt=Ne.group;if(Ae.side===Ln&&Be.layers.test(j.layers)){let Fi=Ae.side;Ae.side=zn,Ae.needsUpdate=!0,Pt(Be,J,j,In,Ae,Xt),Ae.side=Fi,Ae.needsUpdate=!0,ne=!0}}ne===!0&&(R.updateMultisampleRenderTarget(wt),R.updateRenderTargetMipmap(wt))}v.setRenderTarget(Vt),v.setClearColor(q,tt),jt!==void 0&&(j.viewport=jt),v.toneMapping=Ht}function ws(w,k,J){let j=k.isScene===!0?k.overrideMaterial:null;for(let $=0,wt=w.length;$<wt;$++){let zt=w[$],Vt=zt.object,Ht=zt.geometry,jt=j===null?zt.material:j,ne=zt.group;Vt.layers.test(J.layers)&&Pt(Vt,k,J,Ht,jt,ne)}}function Pt(w,k,J,j,$,wt){w.onBeforeRender(v,k,J,j,$,wt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(v,k,J,j,w,wt),$.transparent===!0&&$.side===Ln&&$.forceSinglePass===!1?($.side=zn,$.needsUpdate=!0,v.renderBufferDirect(J,k,j,$,w,wt),$.side=ls,$.needsUpdate=!0,v.renderBufferDirect(J,k,j,$,w,wt),$.side=Ln):v.renderBufferDirect(J,k,j,$,w,wt),w.onAfterRender(v,k,J,j,$,wt)}function he(w,k,J){k.isScene!==!0&&(k=H);let j=lt.get(w),$=m.state.lights,wt=m.state.shadowsArray,zt=$.state.version,Vt=Rt.getParameters(w,$.state,wt,k,J),Ht=Rt.getProgramCacheKey(Vt),jt=j.programs;j.environment=w.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(w.isMeshStandardMaterial?Z:S).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,jt===void 0&&(w.addEventListener("dispose",Yt),jt=new Map,j.programs=jt);let ne=jt.get(Ht);if(ne!==void 0){if(j.currentProgram===ne&&j.lightsStateVersion===zt)return pe(w,Vt),ne}else Vt.uniforms=Rt.getUniforms(w),w.onBeforeCompile(Vt,v),ne=Rt.acquireProgram(Vt,Ht),jt.set(Ht,ne),j.uniforms=Vt.uniforms;let Gt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Gt.clippingPlanes=mt.uniform),pe(w,Vt),j.needsLights=an(w),j.lightsStateVersion=zt,j.needsLights&&(Gt.ambientLightColor.value=$.state.ambient,Gt.lightProbe.value=$.state.probe,Gt.directionalLights.value=$.state.directional,Gt.directionalLightShadows.value=$.state.directionalShadow,Gt.spotLights.value=$.state.spot,Gt.spotLightShadows.value=$.state.spotShadow,Gt.rectAreaLights.value=$.state.rectArea,Gt.ltc_1.value=$.state.rectAreaLTC1,Gt.ltc_2.value=$.state.rectAreaLTC2,Gt.pointLights.value=$.state.point,Gt.pointLightShadows.value=$.state.pointShadow,Gt.hemisphereLights.value=$.state.hemi,Gt.directionalShadowMap.value=$.state.directionalShadowMap,Gt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Gt.spotShadowMap.value=$.state.spotShadowMap,Gt.spotLightMatrix.value=$.state.spotLightMatrix,Gt.spotLightMap.value=$.state.spotLightMap,Gt.pointShadowMap.value=$.state.pointShadowMap,Gt.pointShadowMatrix.value=$.state.pointShadowMatrix),j.currentProgram=ne,j.uniformsList=null,ne}function De(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Rr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function pe(w,k){let J=lt.get(w);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function we(w,k,J,j,$){k.isScene!==!0&&(k=H),R.resetTextureUnits();let wt=k.fog,zt=j.isMeshStandardMaterial?k.environment:null,Vt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ii,Ht=(j.isMeshStandardMaterial?Z:S).get(j.envMap||zt),jt=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ne=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Gt=!!J.morphAttributes.position,Se=!!J.morphAttributes.normal,Ne=!!J.morphAttributes.color,Be=Ai;j.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Be=v.toneMapping);let In=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ae=In!==void 0?In.length:0,Xt=lt.get(j),Fi=m.state.lights;if(dt===!0&&(Et===!0||w!==y)){let Kn=w===y&&j.id===b;mt.setState(j,w,Kn)}let Re=!1;j.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Fi.state.version||Xt.outputColorSpace!==Vt||$.isBatchedMesh&&Xt.batching===!1||!$.isBatchedMesh&&Xt.batching===!0||$.isBatchedMesh&&Xt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Xt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Xt.instancing===!1||!$.isInstancedMesh&&Xt.instancing===!0||$.isSkinnedMesh&&Xt.skinning===!1||!$.isSkinnedMesh&&Xt.skinning===!0||$.isInstancedMesh&&Xt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Xt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Xt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Xt.instancingMorph===!1&&$.morphTexture!==null||Xt.envMap!==Ht||j.fog===!0&&Xt.fog!==wt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==mt.numPlanes||Xt.numIntersection!==mt.numIntersection)||Xt.vertexAlphas!==jt||Xt.vertexTangents!==ne||Xt.morphTargets!==Gt||Xt.morphNormals!==Se||Xt.morphColors!==Ne||Xt.toneMapping!==Be||Xt.morphTargetsCount!==Ae)&&(Re=!0):(Re=!0,Xt.__version=j.version);let ui=Xt.currentProgram;Re===!0&&(ui=he(j,k,$));let or=!1,Hn=!1,ra=!1,ke=ui.getUniforms(),wi=Xt.uniforms;if(ot.useProgram(ui.program)&&(or=!0,Hn=!0,ra=!0),j.id!==b&&(b=j.id,Hn=!0),or||y!==w){ot.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),f0(at),d0(at),ke.setValue(A,"projectionMatrix",at)):ke.setValue(A,"projectionMatrix",w.projectionMatrix),ke.setValue(A,"viewMatrix",w.matrixWorldInverse);let ji=ke.map.cameraPosition;ji!==void 0&&ji.setValue(A,B.setFromMatrixPosition(w.matrixWorld)),rt.logarithmicDepthBuffer&&ke.setValue(A,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ke.setValue(A,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Hn=!0,ra=!0)}if($.isSkinnedMesh){ke.setOptional(A,$,"bindMatrix"),ke.setOptional(A,$,"bindMatrixInverse");let Kn=$.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),ke.setValue(A,"boneTexture",Kn.boneTexture,R))}$.isBatchedMesh&&(ke.setOptional(A,$,"batchingTexture"),ke.setValue(A,"batchingTexture",$._matricesTexture,R),ke.setOptional(A,$,"batchingIdTexture"),ke.setValue(A,"batchingIdTexture",$._indirectTexture,R),ke.setOptional(A,$,"batchingColorTexture"),$._colorsTexture!==null&&ke.setValue(A,"batchingColorTexture",$._colorsTexture,R));let aa=J.morphAttributes;if((aa.position!==void 0||aa.normal!==void 0||aa.color!==void 0)&&Wt.update($,J,ui),(Hn||Xt.receiveShadow!==$.receiveShadow)&&(Xt.receiveShadow=$.receiveShadow,ke.setValue(A,"receiveShadow",$.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(wi.envMap.value=Ht,wi.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(wi.envMapIntensity.value=k.environmentIntensity),Hn&&(ke.setValue(A,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&be(wi,ra),wt&&j.fog===!0&&Mt.refreshFogUniforms(wi,wt),Mt.refreshMaterialUniforms(wi,j,D,z,m.state.transmissionRenderTarget[w.id]),Rr.upload(A,De(Xt),wi,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Rr.upload(A,De(Xt),wi,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ke.setValue(A,"center",$.center),ke.setValue(A,"modelViewMatrix",$.modelViewMatrix),ke.setValue(A,"normalMatrix",$.normalMatrix),ke.setValue(A,"modelMatrix",$.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Kn=j.uniformsGroups;for(let ji=0,Qi=Kn.length;ji<Qi;ji++){let mf=Kn[ji];V.update(mf,ui),V.bind(mf,ui)}}return ui}function be(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function an(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,k,J){lt.get(w.texture).__webglTexture=k,lt.get(w.depthTexture).__webglTexture=J;let j=lt.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){let J=lt.get(w);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,J=0){L=w,E=k,C=J;let j=!0,$=null,wt=!1,zt=!1;if(w){let Ht=lt.get(w);if(Ht.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(A.FRAMEBUFFER,null),j=!1;else if(Ht.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Ht.__hasExternalTextures)R.rebindTextures(w,lt.get(w.texture).__webglTexture,lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Gt=w.depthTexture;if(Ht.__boundDepthTexture!==Gt){if(Gt!==null&&lt.has(Gt)&&(w.width!==Gt.image.width||w.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let jt=w.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(zt=!0);let ne=lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ne[k])?$=ne[k][J]:$=ne[k],wt=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?$=lt.get(w).__webglMultisampledFramebuffer:Array.isArray(ne)?$=ne[J]:$=ne,P.copy(w.viewport),X.copy(w.scissor),O=w.scissorTest}else P.copy(Q).multiplyScalar(D).floor(),X.copy(_t).multiplyScalar(D).floor(),O=gt;if(ot.bindFramebuffer(A.FRAMEBUFFER,$)&&j&&ot.drawBuffers(w,$),ot.viewport(P),ot.scissor(X),ot.setScissorTest(O),wt){let Ht=lt.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ht.__webglTexture,J)}else if(zt){let Ht=lt.get(w.texture),jt=k||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ht.__webglTexture,J||0,jt)}b=-1},this.readRenderTargetPixels=function(w,k,J,j,$,wt,zt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Vt=Vt[zt]),Vt){ot.bindFramebuffer(A.FRAMEBUFFER,Vt);try{let Ht=w.texture,jt=Ht.format,ne=Ht.type;if(!rt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-j&&J>=0&&J<=w.height-$&&A.readPixels(k,J,j,$,Kt.convert(jt),Kt.convert(ne),wt)}finally{let Ht=L!==null?lt.get(L).__webglFramebuffer:null;ot.bindFramebuffer(A.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,k,J,j,$,wt,zt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Vt=Vt[zt]),Vt){let Ht=w.texture,jt=Ht.format,ne=Ht.type;if(!rt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-j&&J>=0&&J<=w.height-$){ot.bindFramebuffer(A.FRAMEBUFFER,Vt);let Gt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Gt),A.bufferData(A.PIXEL_PACK_BUFFER,wt.byteLength,A.STREAM_READ),A.readPixels(k,J,j,$,Kt.convert(jt),Kt.convert(ne),0);let Se=L!==null?lt.get(L).__webglFramebuffer:null;ot.bindFramebuffer(A.FRAMEBUFFER,Se);let Ne=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await u0(A,Ne,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Gt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,wt),A.deleteBuffer(Gt),A.deleteSync(Ne),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,J=0){w.isTexture!==!0&&(ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);let j=Math.pow(2,-J),$=Math.floor(w.image.width*j),wt=Math.floor(w.image.height*j),zt=k!==null?k.x:0,Vt=k!==null?k.y:0;R.setTexture2D(w,0),A.copyTexSubImage2D(A.TEXTURE_2D,J,0,0,zt,Vt,$,wt),ot.unbindTexture()},this.copyTextureToTexture=function(w,k,J=null,j=null,$=0){w.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1],k=arguments[2],$=arguments[3]||0,J=null);let wt,zt,Vt,Ht,jt,ne,Gt,Se,Ne,Be=w.isCompressedTexture?w.mipmaps[$]:w.image;J!==null?(wt=J.max.x-J.min.x,zt=J.max.y-J.min.y,Vt=J.isBox3?J.max.z-J.min.z:1,Ht=J.min.x,jt=J.min.y,ne=J.isBox3?J.min.z:0):(wt=Be.width,zt=Be.height,Vt=Be.depth||1,Ht=0,jt=0,ne=0),j!==null?(Gt=j.x,Se=j.y,Ne=j.z):(Gt=0,Se=0,Ne=0);let In=Kt.convert(k.format),Ae=Kt.convert(k.type),Xt;k.isData3DTexture?(R.setTexture3D(k,0),Xt=A.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),Xt=A.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),Xt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,k.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,k.unpackAlignment);let Fi=A.getParameter(A.UNPACK_ROW_LENGTH),Re=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ui=A.getParameter(A.UNPACK_SKIP_PIXELS),or=A.getParameter(A.UNPACK_SKIP_ROWS),Hn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Be.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Be.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ht),A.pixelStorei(A.UNPACK_SKIP_ROWS,jt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ne);let ra=w.isDataArrayTexture||w.isData3DTexture,ke=k.isDataArrayTexture||k.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let wi=lt.get(w),aa=lt.get(k),Kn=lt.get(wi.__renderTarget),ji=lt.get(aa.__renderTarget);ot.bindFramebuffer(A.READ_FRAMEBUFFER,Kn.__webglFramebuffer),ot.bindFramebuffer(A.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let Qi=0;Qi<Vt;Qi++)ra&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,lt.get(w).__webglTexture,$,ne+Qi),w.isDepthTexture?(ke&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,lt.get(k).__webglTexture,$,Ne+Qi),A.blitFramebuffer(Ht,jt,wt,zt,Gt,Se,wt,zt,A.DEPTH_BUFFER_BIT,A.NEAREST)):ke?A.copyTexSubImage3D(Xt,$,Gt,Se,Ne+Qi,Ht,jt,wt,zt):A.copyTexSubImage2D(Xt,$,Gt,Se,Ne+Qi,Ht,jt,wt,zt);ot.bindFramebuffer(A.READ_FRAMEBUFFER,null),ot.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ke?w.isDataTexture||w.isData3DTexture?A.texSubImage3D(Xt,$,Gt,Se,Ne,wt,zt,Vt,In,Ae,Be.data):k.isCompressedArrayTexture?A.compressedTexSubImage3D(Xt,$,Gt,Se,Ne,wt,zt,Vt,In,Be.data):A.texSubImage3D(Xt,$,Gt,Se,Ne,wt,zt,Vt,In,Ae,Be):w.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,$,Gt,Se,wt,zt,In,Ae,Be.data):w.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,$,Gt,Se,Be.width,Be.height,In,Be.data):A.texSubImage2D(A.TEXTURE_2D,$,Gt,Se,wt,zt,In,Ae,Be);A.pixelStorei(A.UNPACK_ROW_LENGTH,Fi),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Re),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ui),A.pixelStorei(A.UNPACK_SKIP_ROWS,or),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Hn),$===0&&k.generateMipmaps&&A.generateMipmap(Xt),ot.unbindTexture()},this.copyTextureToTexture3D=function(w,k,J=null,j=null,$=0){return w.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,w=arguments[2],k=arguments[3],$=arguments[4]||0),ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,J,j,$)},this.initRenderTarget=function(w){lt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),ot.unbindTexture()},this.resetState=function(){E=0,C=0,L=null,ot.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Or=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var gd=new F,xd=new ue,vd=new ue,oy=new F,_d=new Qt,zo=new F,Fc=new Mn,yd=new Qt,Oc=new Ur,al=class extends oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_f,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,zo),this.boundingBox.expandByPoint(zo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,zo),this.boundingSphere.expandByPoint(zo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fc.copy(this.boundingSphere),Fc.applyMatrix4(s),t.ray.intersectsSphere(Fc)!==!1&&(yd.copy(s).invert(),Oc.copy(t.ray).applyMatrix4(yd),!(this.boundingBox!==null&&Oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Oc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===_f?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Km?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;xd.fromBufferAttribute(s.attributes.skinIndex,t),vd.fromBufferAttribute(s.attributes.skinWeight,t),gd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=vd.getComponent(r);if(a!==0){let o=xd.getComponent(r);_d.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(oy.copy(gd).applyMatrix4(_d),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends Fn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Br=class extends dn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=qn,h=qn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Md=new Qt,ly=new Qt,ol=class n{constructor(t=[],e=[]){this.uuid=Xs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:ly;Md.multiplyMatrices(o,e[r]),Md.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Br(e,t,t,Un,Xn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ea),this.bones.push(a),this.boneInverses.push(new Qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},ll=class extends Je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new Qt,bd=new Qt,Fo=[],Sd=new Ri,cy=new Qt,fa=new oe,da=new Mn,cl=class extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ll(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),Sd.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(Sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),da.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(i),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),bd.multiplyMatrices(i,br),fa.matrixWorld=bd,fa.raycast(t,Fo);for(let a=0,o=Fo.length;a<o;a++){let l=Fo[a];l.instanceId=r,l.object=this,e.push(l)}Fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,vu,Xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Aa=class extends hs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hl=new F,ul=new F,wd=new Qt,pa=new Ur,Oo=new Mn,Bc=new F,Td=new F,fl=class extends Fn{constructor(t=new $e,e=new Aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)hl.fromBufferAttribute(e,s-1),ul.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=hl.distanceTo(ul);t.setAttribute("lineDistance",new fe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;wd.copy(s).invert(),pa.copy(t.ray).applyMatrix4(wd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=d,p=x-1;g<p;g+=c){let m=h.getX(g),_=h.getX(g+1),M=Bo(this,t,pa,l,m,_);M&&e.push(M)}if(this.isLineLoop){let g=h.getX(x-1),p=h.getX(d),m=Bo(this,t,pa,l,g,p);m&&e.push(m)}}else{let d=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let g=d,p=x-1;g<p;g+=c){let m=Bo(this,t,pa,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Bo(this,t,pa,l,x-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bo(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(hl.fromBufferAttribute(a,s),ul.fromBufferAttribute(a,r),e.distanceSqToSegment(hl,ul,Bc,Td)>i)return;Bc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Bc);if(!(l<t.near||l>t.far))return{distance:l,point:Td.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Yi=class extends dn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new F,s=[],r=[],a=[],o=new F,l=new Qt;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(fn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(fn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ra=class extends ti{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qh=class extends Ra{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ko=new F,kc=new Su,Vc=new Su,Hc=new Su,$h=class extends ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),c=ko);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),kc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,g,p),Vc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,g,p),Hc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,g,p)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Hc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(kc.calc(l),Vc.calc(l),Hc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ed(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function hy(n,t){let e=1-n;return e*e*t}function uy(n,t){return 2*(1-n)*n*t}function fy(n,t){return n*n*t}function _a(n,t,e,i){return hy(n,t)+uy(n,e)+fy(n,i)}function dy(n,t){let e=1-n;return e*e*e*t}function py(n,t){let e=1-n;return 3*e*e*n*t}function my(n,t){return 3*(1-n)*n*n*t}function gy(n,t){return n*n*n*t}function ya(n,t,e,i,s){return dy(n,t)+py(n,e)+my(n,i)+gy(n,s)}var dl=class extends ti{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ya(t,s.x,r.x,a.x,o.x),ya(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yh=class extends ti{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ya(t,s.x,r.x,a.x,o.x),ya(t,s.y,r.y,a.y,o.y),ya(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends ti{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zh=class extends ti{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends ti{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jh=class extends ti{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y),_a(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Ed(o,l.x,c.x,h.x,u.x),Ed(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Kh=Object.freeze({__proto__:null,ArcCurve:qh,CatmullRomCurve3:$h,CubicBezierCurve:dl,CubicBezierCurve3:Yh,EllipseCurve:Ra,LineCurve:pl,LineCurve3:Zh,QuadraticBezierCurve:ml,QuadraticBezierCurve3:Jh,SplineCurve:gl}),jh=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Kh[s.type]().fromJSON(s))}return this}},Fs=class extends jh{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new pl(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ml(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new dl(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new gl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ra(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ca=class n extends $e{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=fn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,f=new bt,d=new F,x=new F,g=new F,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(x)}for(let _=0;_<=e;_++){let M=i+_*h*s,v=Math.sin(M),T=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*T,a.push(u.x,u.y,u.z),f.x=_/e,f.y=E/(t.length-1),o.push(f.x,f.y);let C=l[3*E+0]*v,L=l[3*E+1],b=l[3*E+0]*T;c.push(C,L,b)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let v=M+_*t.length,T=v,E=v+t.length,C=v+t.length+1,L=v+1;r.push(T,E,L),r.push(C,L,E)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Os=class n extends $e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xl=class n extends $e{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],x=0,g=[],p=i/2,m=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function _(){let v=new F,T=new F,E=0,C=(e-t)/i;for(let L=0;L<=r;L++){let b=[],y=L/r,P=y*(e-t)+t;for(let X=0;X<=s;X++){let O=X/s,q=O*l+o,tt=Math.sin(q),U=Math.cos(q);T.x=P*tt,T.y=-y*i+p,T.z=P*U,u.push(T.x,T.y,T.z),v.set(tt,C,U).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-y),b.push(x++)}g.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){let y=g[b][L],P=g[b+1][L],X=g[b+1][L+1],O=g[b][L+1];(t>0||b!==0)&&(h.push(y,P,O),E+=3),(e>0||b!==r-1)&&(h.push(P,X,O),E+=3)}c.addGroup(m,E,0),m+=E}function M(v){let T=x,E=new bt,C=new F,L=0,b=v===!0?t:e,y=v===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),x++;let P=x;for(let X=0;X<=s;X++){let q=X/s*l+o,tt=Math.cos(q),U=Math.sin(q);C.x=b*U,C.y=p*y,C.z=b*tt,u.push(C.x,C.y,C.z),f.push(0,y,0),E.x=tt*.5+.5,E.y=U*.5*y+.5,d.push(E.x,E.y),x++}for(let X=0;X<s;X++){let O=T+X,q=P+X;v===!0?h.push(q,q+1,O):h.push(q+1,q,O),L+=3}c.addGroup(m,L,v===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bs=class extends Fs{constructor(t){super(t),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fs().fromJSON(s))}return this}},xy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ip(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(i&&(r=by(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let x=e;x<s;x+=e)u=n[x],f=n[x+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Ia(r,a,e,o,l,d,0),a}};function ip(n,t,e,i,s){let r,a;if(s===Dy(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Ad(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Ad(r,n[r],n[r+1],a);return a&&Al(a,a.next)&&(La(a),a=a.next),a}function ks(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Al(e,e.next)||Xe(e.prev,e,e.next)===0)){if(La(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ia(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Ay(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?_y(n,i,s,r):vy(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),La(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=yy(ks(n),t,e),Ia(n,t,e,i,s,r,2)):a===2&&My(n,t,e,i,s,r):Ia(ks(n),t,e,i,s,r,1);break}}}function vy(n){let t=n.prev,e=n,i=n.next;if(Xe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&wr(s,o,r,l,a,c,x.x,x.y)&&Xe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function _y(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,x=h<u?h<f?h:f:u<f?u:f,g=o>l?o>c?o:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Qh(d,x,t,e,i),_=Qh(g,p,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=m&&v&&v.z<=_;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&wr(o,h,l,u,c,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=g&&v.y>=x&&v.y<=p&&v!==s&&v!==a&&wr(o,h,l,u,c,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&wr(o,h,l,u,c,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=g&&v.y>=x&&v.y<=p&&v!==s&&v!==a&&wr(o,h,l,u,c,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function yy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Al(s,r)&&sp(s,i,i.next,r)&&Pa(s,r)&&Pa(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),La(i),La(i.next),i=n=r),i=i.next}while(i!==n);return ks(i)}function My(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Iy(a,o)){let l=rp(a,o);a=ks(a,a.next),l=ks(l,l.next),Ia(a,t,e,i,s,r,0),Ia(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function by(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=ip(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Cy(c));for(s.sort(Sy),r=0;r<s.length;r++)e=wy(s[r],e);return e}function Sy(n,t){return n.x-t.x}function wy(n,t){let e=Ty(n,t);if(!e)return t;let i=rp(e,n);return ks(i,i.next),ks(e,e.next)}function Ty(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&wr(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Pa(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ey(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Ey(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function Ay(n,t,e,i){let s=n;do s.z===0&&(s.z=Qh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ry(s)}function Ry(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function Qh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Cy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function wr(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Iy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Py(n,t)&&(Pa(n,t)&&Pa(t,n)&&Ly(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||Al(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Al(n,t){return n.x===t.x&&n.y===t.y}function sp(n,t,e,i){let s=Ho(Xe(n,t,e)),r=Ho(Xe(n,t,i)),a=Ho(Xe(e,i,n)),o=Ho(Xe(e,i,t));return!!(s!==r&&a!==o||s===0&&Vo(n,e,t)||r===0&&Vo(n,i,t)||a===0&&Vo(e,n,i)||o===0&&Vo(e,t,i))}function Vo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ho(n){return n>0?1:n<0?-1:0}function Py(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&sp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Pa(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function Ly(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function rp(n,t){let e=new tu(n.i,n.x,n.y),i=new tu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ad(n,t,e,i){let s=new tu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function La(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Dy(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var os=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Rd(t),Cd(i,t);let a=t.length;e.forEach(Rd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Cd(i,e[l]);let o=xy.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Rd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Cd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var vl=class n extends $e{constructor(t=new Bs([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Uy,M,v=!1,T,E,C,L;m&&(M=m.getSpacedPoints(h),v=!0,f=!1,T=m.computeFrenetFrames(h,!1),E=new F,C=new F,L=new F),f||(p=0,d=0,x=0,g=0);let b=o.extractPoints(c),y=b.shape,P=b.holes;if(!os.isClockWise(y)){y=y.reverse();for(let I=0,G=P.length;I<G;I++){let A=P[I];os.isClockWise(A)&&(P[I]=A.reverse())}}let O=os.triangulateShape(y,P),q=y;for(let I=0,G=P.length;I<G;I++){let A=P[I];y=y.concat(A)}function tt(I,G,A){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(G,A)}let U=y.length,z=O.length;function D(I,G,A){let ut,Y,rt,ot=I.x-G.x,xt=I.y-G.y,lt=A.x-I.x,R=A.y-I.y,S=ot*ot+xt*xt,Z=ot*R-xt*lt;if(Math.abs(Z)>Number.EPSILON){let st=Math.sqrt(S),ft=Math.sqrt(lt*lt+R*R),it=G.x-xt/st,Rt=G.y+ot/st,Mt=A.x-R/ft,Tt=A.y+lt/ft,Bt=((Mt-it)*R-(Tt-Rt)*lt)/(ot*R-xt*lt);ut=it+ot*Bt-I.x,Y=Rt+xt*Bt-I.y;let mt=ut*ut+Y*Y;if(mt<=2)return new bt(ut,Y);rt=Math.sqrt(mt/2)}else{let st=!1;ot>Number.EPSILON?lt>Number.EPSILON&&(st=!0):ot<-Number.EPSILON?lt<-Number.EPSILON&&(st=!0):Math.sign(xt)===Math.sign(R)&&(st=!0),st?(ut=-xt,Y=ot,rt=Math.sqrt(S)):(ut=ot,Y=xt,rt=Math.sqrt(S/2))}return new bt(ut/rt,Y/rt)}let nt=[];for(let I=0,G=q.length,A=G-1,ut=I+1;I<G;I++,A++,ut++)A===G&&(A=0),ut===G&&(ut=0),nt[I]=D(q[I],q[A],q[ut]);let ct=[],Q,_t=nt.concat();for(let I=0,G=P.length;I<G;I++){let A=P[I];Q=[];for(let ut=0,Y=A.length,rt=Y-1,ot=ut+1;ut<Y;ut++,rt++,ot++)rt===Y&&(rt=0),ot===Y&&(ot=0),Q[ut]=D(A[ut],A[rt],A[ot]);ct.push(Q),_t=_t.concat(Q)}for(let I=0;I<p;I++){let G=I/p,A=d*Math.cos(G*Math.PI/2),ut=x*Math.sin(G*Math.PI/2)+g;for(let Y=0,rt=q.length;Y<rt;Y++){let ot=tt(q[Y],nt[Y],ut);at(ot.x,ot.y,-A)}for(let Y=0,rt=P.length;Y<rt;Y++){let ot=P[Y];Q=ct[Y];for(let xt=0,lt=ot.length;xt<lt;xt++){let R=tt(ot[xt],Q[xt],ut);at(R.x,R.y,-A)}}}let gt=x+g;for(let I=0;I<U;I++){let G=f?tt(y[I],_t[I],gt):y[I];v?(C.copy(T.normals[0]).multiplyScalar(G.x),E.copy(T.binormals[0]).multiplyScalar(G.y),L.copy(M[0]).add(C).add(E),at(L.x,L.y,L.z)):at(G.x,G.y,0)}for(let I=1;I<=h;I++)for(let G=0;G<U;G++){let A=f?tt(y[G],_t[G],gt):y[G];v?(C.copy(T.normals[I]).multiplyScalar(A.x),E.copy(T.binormals[I]).multiplyScalar(A.y),L.copy(M[I]).add(C).add(E),at(L.x,L.y,L.z)):at(A.x,A.y,u/h*I)}for(let I=p-1;I>=0;I--){let G=I/p,A=d*Math.cos(G*Math.PI/2),ut=x*Math.sin(G*Math.PI/2)+g;for(let Y=0,rt=q.length;Y<rt;Y++){let ot=tt(q[Y],nt[Y],ut);at(ot.x,ot.y,u+A)}for(let Y=0,rt=P.length;Y<rt;Y++){let ot=P[Y];Q=ct[Y];for(let xt=0,lt=ot.length;xt<lt;xt++){let R=tt(ot[xt],Q[xt],ut);v?at(R.x,R.y+M[h-1].y,M[h-1].x+A):at(R.x,R.y,u+A)}}}K(),dt();function K(){let I=s.length/3;if(f){let G=0,A=U*G;for(let ut=0;ut<z;ut++){let Y=O[ut];St(Y[2]+A,Y[1]+A,Y[0]+A)}G=h+p*2,A=U*G;for(let ut=0;ut<z;ut++){let Y=O[ut];St(Y[0]+A,Y[1]+A,Y[2]+A)}}else{for(let G=0;G<z;G++){let A=O[G];St(A[2],A[1],A[0])}for(let G=0;G<z;G++){let A=O[G];St(A[0]+U*h,A[1]+U*h,A[2]+U*h)}}i.addGroup(I,s.length/3-I,0)}function dt(){let I=s.length/3,G=0;Et(q,G),G+=q.length;for(let A=0,ut=P.length;A<ut;A++){let Y=P[A];Et(Y,G),G+=Y.length}i.addGroup(I,s.length/3-I,1)}function Et(I,G){let A=I.length;for(;--A>=0;){let ut=A,Y=A-1;Y<0&&(Y=I.length-1);for(let rt=0,ot=h+p*2;rt<ot;rt++){let xt=U*rt,lt=U*(rt+1),R=G+ut+xt,S=G+Y+xt,Z=G+Y+lt,st=G+ut+lt;B(R,S,Z,st)}}}function at(I,G,A){l.push(I),l.push(G),l.push(A)}function St(I,G,A){N(I),N(G),N(A);let ut=s.length/3,Y=_.generateTopUV(i,s,ut-3,ut-2,ut-1);H(Y[0]),H(Y[1]),H(Y[2])}function B(I,G,A,ut){N(I),N(G),N(ut),N(G),N(A),N(ut);let Y=s.length/3,rt=_.generateSideWallUV(i,s,Y-6,Y-3,Y-2,Y-1);H(rt[0]),H(rt[1]),H(rt[3]),H(rt[1]),H(rt[2]),H(rt[3])}function N(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function H(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ny(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kh[s.type]().fromJSON(s)),new n(i,t.options)}},Uy={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,a),new bt(o,l),new bt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],x=t[s*3+2],g=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new bt(a,1-l),new bt(c,1-u),new bt(f,1-x),new bt(g,1-m)]:[new bt(o,1-l),new bt(h,1-u),new bt(d,1-x),new bt(p,1-m)]}};function Ny(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var kr=class n extends $e{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new F,x=new bt;for(let g=0;g<=s;g++){for(let p=0;p<=i;p++){let m=r+p/i*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let g=0;g<s;g++){let p=g*(i+1);for(let m=0;m<i;m++){let _=m+p,M=_,v=_+i+1,T=_+i+2,E=_+1;o.push(M,v,E),o.push(v,T,E)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_l=class n extends $e{constructor(t=new Bs([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,x=f.holes;os.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=x.length;p<m;p++){let _=x[p];os.isClockWise(_)===!0&&(x[p]=_.reverse())}let g=os.triangulateShape(d,x);for(let p=0,m=x.length;p<m;p++){let _=x[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,m=g.length;p<m;p++){let _=g[p],M=_[0]+u,v=_[1]+u,T=_[2]+u;i.push(M,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function zy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Da=class n extends $e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,d=[],x=[],g=[],p=[];for(let m=0;m<=i;m++){let _=[],M=m/i,v=0;m===0&&a===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+M*o),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),p.push(E+v,1-M),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let M=h[m][_+1],v=h[m][_],T=h[m+1][_],E=h[m+1][_+1];(m!==0||a>0)&&d.push(M,v,E),(m!==i-1||l<Math.PI)&&d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yl=class n extends $e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new F,u=new F,f=new F;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let g=x/s*r,p=d/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(g),u.y=(t+e*Math.cos(p))*Math.sin(g),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,p=(s+1)*(d-1)+x-1,m=(s+1)*(d-1)+x,_=(s+1)*d+x;a.push(g,p,_),a.push(p,m,_)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ua=class extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vs=class extends Ua{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Go(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eu=class extends Vr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mf:r=t,o=2*e-i;break;case bf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mf:a=t,l=2*i-e;break;case bf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),g=x*x,p=g*x,m=-f*p+2*f*g-f*x,_=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*x+1,M=(-1-d)*p+(1.5+d)*g+.5*x,v=d*p-d*g;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+_*a[c+T]+M*a[l+T]+v*a[u+T];return r}},nu=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},iu=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Go(e,this.TimeBufferType),this.values=Go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Go(t.times,Array),values:Go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case Rh:e=this.InterpolantFactoryMethodLinear;break;case lc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return Rh;case this.InterpolantFactoryMethodSmooth:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Fy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let x=0;x!==i;++x){let g=e[u+x];if(g!==e[f+x]||g!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Rh;var Hs=class extends xi{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Jo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends xi{};su.prototype.ValueTypeName="color";var ru=class extends xi{};ru.prototype.ValueTypeName="number";var au=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ml=class extends xi{InterpolantFactoryMethodLinear(t){return new au(this.times,this.values,this.getValueSize(),t)}};Ml.prototype.ValueTypeName="quaternion";Ml.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends xi{constructor(t,e,i){super(t,e,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Jo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends xi{};ou.prototype.ValueTypeName="vector";var lu=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null}}},Oy=new lu,cu=class{constructor(t){this.manager=t!==void 0?t:Oy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cu.DEFAULT_MATERIAL_NAME="__DEFAULT";var hu=class extends Fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Gc=new Qt,Id=new F,Pd=new F,uu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),Gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ld=new Qt,ma=new F,Wc=new F,fu=class extends uu{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ma.setFromMatrixPosition(t.matrixWorld),i.position.copy(ma),Wc.copy(i.position),Wc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Wc),i.updateMatrixWorld(),s.makeTranslation(-ma.x,-ma.y,-ma.z),Ld.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld)}},bl=class extends hu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var wu="\\[\\]\\.:\\/",By=new RegExp("["+wu+"]","g"),Tu="[^"+wu+"]",ky="[^"+wu.replace("\\.","")+"]",Vy=/((?:WC+[\/:])*)/.source.replace("WC",Tu),Hy=/(WCOD+)?/.source.replace("WCOD",ky),Gy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),Wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),Xy=new RegExp("^"+Vy+Hy+Gy+Wy+"$"),qy=["material","materials","bones","map"],du=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(By,"")}static parseTrackName(t){let e=Xy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=du;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jM=new Float32Array(1);var Dd=new Qt,Sl=class{constructor(t,e,i=0,s=1/0){this.ray=new Ur(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Sa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dd),this}intersectObject(t,e=!0,i=[]){return pu(t,this,i,e),i.sort(Ud),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)pu(t[s],this,i,e);return i.sort(Ud),i}};function Ud(n,t){return n.distance-t.distance}function pu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)pu(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var $y=n=>{let t=1-1.088*Math.min(n,8)/64;for(let e=0;e<6;e++)t*=t;return .009951+.108*t},ap={wide:{corner:.13,side:.142},normal:{corner:.115,side:.128},tight:{corner:.107,side:.12}},Pi=(n,t,e=0,i=0)=>Math.sqrt(n*n+t*t+e*e+i*i),Cl=n=>Math.round(n*1e6)/1e6,Eu={};function Zi(n="normal"){if(Eu[n])return Eu[n];let t=ap[n]||ap.normal,e=t.corner/Math.SQRT2,i=t.side/2,s=[],r=[],a=.06,o=38*Math.PI/180,l=74*Math.PI/180,c=Cl(Math.cos(o)*a),h=Cl(Math.sin(o)*a),u=Cl(Math.cos(l)*.05),f=Cl(Math.sin(l)*.05),d=_=>{r.push(_);for(let M=0;M<3;M++)s.push([..._[M],..._[M+1]])};for(let _ of[-1,1])for(let M of[-1,1])d([[M*(i-u),_*(.56+f)],[M*i,_*.56],[M*(1.12-e),_*.56],[M*(1.12-e+c),_*(.56+h)]]);for(let _ of[-1,1])d([[_*(1.12+h),-(.56-e+c)],[_*1.12,-(.56-e)],[_*1.12,.56-e],[_*(1.12+h),.56-e+c]]);let x=.0555,g=t.side*.45,p=(.042+x)/Math.SQRT2-e/2,m=[];for(let _ of[-1,0,1])for(let M of[-1,1])m.push(_?{x:_*(1.12+p),z:M*(.56+p),r:x,mx:_*(1.12-e/2),mz:M*(.56-e/2)}:{x:0,z:M*(.56+g+.005),r:g,mx:0,mz:M*.56});return Eu[n]={segs:s,cush:r,pockets:m,size:n,m:e,s:i}}var ei=(n,t,e,i=0)=>({id:n,x:t,z:e,out:i});function qs(n,t,e=0,i=0,s=0){let r=Math.cos(n),a=Math.sin(n),o=Math.cos(s),l=Math.sin(s),c=[r*o,-l,a*o],h=[-a,0,r],u=[r*l,o,a*l],f=Math.sqrt(Math.max(0,1-e*e-i*i)),d=[0,1,2].map(g=>e*h[g]+i*u[g]-f*c[g]),x=5*t/(2*.028575);return{vx:r*t*o,vz:a*t*o,wx:x*(d[1]*c[2]-d[2]*c[1]),wy:x*(d[2]*c[0]-d[0]*c[2]),wz:x*(d[0]*c[1]-d[1]*c[0])}}var Na=8;function $s(n,t,e,i={}){let s=Zi(e),r=n.length,a=!i.fast,o=n.map(T=>({id:T.id,x:T.x,z:T.z,y:0,out:T.out,vx:0,vz:0,wx:0,wy:0,wz:0,q:T.q?[...T.q]:[0,0,0,1],fall:0,live:!1})),l=o.find(T=>T.id===0),c=[],h=[],u=[],f=new Set,d=null,x=0,g=null,p=!1;Object.assign(l,t.s||qs(t.ang,t.v,t.a,t.b,t.el)),l.live=!0;let m=()=>{let T=new Float32Array(r*Na);o.forEach((E,C)=>{T.set([E.x,E.y,E.z,...E.q,E.out&&!E.fall?1:0],C*Na)}),h.push(T)};a&&m();let _=0,M=1/60,v=i.max||60;for(;_<v;){let T=0,E=!1;for(let b of o)if(b.live){E=!0;let y=b.vx*b.vx+b.vz*b.vz;y>T&&(T=y)}if(!E&&!o.some(b=>b.fall))break;let C=T>9?3:1,L=.001/C;for(let b=0;b<C;b++){for(let y of o)y.live&&Yy(y,L);for(let y of o){if(!y.live||y.out)continue;if(Math.abs(y.x)>1.12-.028575||Math.abs(y.z)>.56-.028575){let X=null;for(let O of s.pockets)(y.x-O.x)**2+(y.z-O.z)**2<O.r*O.r&&(X=O);if(!X&&(Math.abs(y.x)>1.12+.07||Math.abs(y.z)>.56+.09)&&(X=s.pockets.reduce((O,q)=>Pi(y.x-O.x,y.z-O.z)<Pi(y.x-q.x,y.z-q.z)?O:q)),X){y.out=1,y.fall=1e-6,y.px=X.x,y.pz=X.z,u.push({id:y.id,p:s.pockets.indexOf(X),t:_}),c.push({t:_,k:"pot",v:Pi(y.vx,y.vz)});continue}for(let O of s.segs){let q=Zy(y,O);q>0&&(q>.03&&c.push({t:_,k:"rail",v:q}),f.add(y.id),d&&(p=!0))}}}for(let y=0;y<r;y++){let P=o[y];if(!P.out)for(let X=y+1;X<r;X++){let O=o[X];if(O.out||!P.live&&!O.live)continue;let q=O.x-P.x,tt=O.z-P.z,U=q*q+tt*tt;if(U>=4*.028575*.028575||U===0)continue;let z=Qy(P,O,q,tt,Math.sqrt(U),L,o);if(z>0&&(z>.02&&c.push({t:_,k:"ball",v:z}),!d&&(P===l||O===l))){d=P===l?O.id:P.id,x=_;let D=P===l?O:P;if((D.vx||D.vz)&&(g=Math.atan2(D.vz,D.vx)),i.stop)return{dir:g}}}}for(let y of o)y.fall&&(y.fall+=L,y.x+=y.vx*L,y.z+=y.vz*L,y.vx+=((y.px-y.x)*60-y.vx*9)*L,y.vz+=((y.pz-y.z)*60-y.vz*9)*L,y.y=-Math.min(.17,4.9*y.fall*y.fall),op(y,L),y.fall>.3&&(y.fall=0,y.live=!1,y.vx=y.vz=0));_+=L}if(a)for(;_>=M;)m(),M+=1/60}return a&&m(),{balls:o.map(T=>({id:T.id,x:T.x,z:T.z,out:T.out,q:T.q})),frames:h,ev:c,first:d,firstT:x,dir:g,potted:u,rails:[...f],railAfter:p,t:_}}function op(n,t){let[e,i,s,r]=n.q,a=t/2,o=n.wx*a,l=n.wy*a,c=n.wz*a,h=e+o*r+l*s-c*i,u=i+l*r+c*e-o*s,f=s+c*r+o*i-l*e,d=r-o*e-l*i-c*s,x=1/Pi(h,u,f,d);n.q[0]=h*x,n.q[1]=u*x,n.q[2]=f*x,n.q[3]=d*x}function Yy(n,t){if(n.out)return;let e=n.vx+n.wz*.028575,i=n.vz-n.wx*.028575,s=Pi(e,i);if(s>1e-4){let a=Math.min(1.9620000000000002*t,s*2/7),o=-e/s*a,l=-i/s*a;n.vx+=o,n.vz+=l,n.wz+=5*o/(2*.028575),n.wx-=5*l/(2*.028575)}if(s<.01){let a=Pi(n.vx,n.vz),o=.013*9.81*t;if(a<=o)n.vx=n.vz=n.wx=n.wz=0;else{let l=1-o/a;n.vx*=l,n.vz*=l,n.wz=-n.vx/.028575,n.wx=n.vz/.028575}}let r=11*t;n.wy=Math.abs(n.wy)<=r?0:n.wy-Math.sign(n.wy)*r,n.x+=n.vx*t,n.z+=n.vz*t,op(n,t),!n.vx&&!n.vz&&!n.wx&&!n.wz&&!n.wy&&(n.live=!1)}function Zy(n,[t,e,i,s]){let r=i-t,a=s-e,o=Math.max(0,Math.min(1,((n.x-t)*r+(n.z-e)*a)/(r*r+a*a))),l=n.x-t-o*r,c=n.z-e-o*a,h=Pi(l,c);if(h>=.028575||h===0)return 0;let u=l/h,f=c/h;n.x+=u*(.028575-h),n.z+=f*(.028575-h);let d=n.vx*u+n.vz*f;if(d>=0)return 0;let x=n.vx*f-n.vz*u,g=-d,p=n.wx*f-n.wz*u,m=-(n.wx*u+n.wz*f),_=n.wy,M=2*.635-1,v=Math.sqrt(1-M*M),T=g/90,E=5/(2*.028575),C=.8-.02*Math.max(0,g-2.5),L=0,b=-1;for(let y=0;y<1200;y++){let P=x+m*.028575*M-_*.028575*v,X=-g*M+p*.028575,O=Math.sqrt(P*P+X*X)||1,q=x-m*.028575,tt=g+p*.028575,U=Math.sqrt(q*q+tt*tt)||1,z=.14*P/O,D=.14*X/O,nt=Math.max(0,M+D*v),ct=.2*q/U*nt,Q=.2*tt/U*nt,_t=g;if(x-=(z+ct)*T,g-=(v-M*D+Q)*T,p-=E*(D+Q)*T,m-=E*(z*M-ct)*T,_+=E*z*v*T,L+=Math.abs(_t+g)/2*v*T,b<0&&g<=0)b=L*C*C,L=0;else if(b>=0&&L>=b)break}return n.vx=x*f-g*u,n.vz=-x*u-g*f,n.wx=p*f-m*u,n.wz=-p*u-m*f,n.wy=_,-d}var Jy=3e9,Au=4e-6,Ky=.115;function jy(n,t,e){let i=[t,e];for(let l=0;l<i.length;l++)for(let c of n)!c.out&&!i.includes(c)&&(c.x-i[l].x)**2+(c.z-i[l].z)**2<(2*.028575+7e-4)**2&&i.push(c);if(i.length<3)return!1;let s=i.length,r=[],a=Ky/Math.max(.15,Pi(t.vx-e.vx,t.vz-e.vz));for(let l=0;l<s;l++)for(let c=l+1;c<s;c++)(i[l].x-i[c].x)**2+(i[l].z-i[c].z)**2<(2*.028575+.012)**2&&r.push([i[l],i[c]]);let o=0;for(let l=0;l<1500&&o<60;l++){let c=!1;for(let[h,u]of r){let f=u.x-h.x,d=u.z-h.z,x=f*f+d*d;if(x>=4*.028575*.028575)continue;c=!0;let g=Math.sqrt(x),p=2*.028575-g,m=f/g,_=d/g,M=(h.vx-u.vx)*m+(h.vz-u.vz)*_,v=Math.max(0,Jy*p*Math.sqrt(p)*(1+a*M))*Au;h.vx-=m*v,h.vz-=_*v,u.vx+=m*v,u.vz+=_*v}for(let h of i)h.x+=h.vx*Au,h.z+=h.vz*Au;o=c?0:o+1}for(let l of i)(l.vx||l.vz)&&(l.live=!0);return!0}function Qy(n,t,e,i,s,r,a){let o=t.vx-n.vx,l=t.vz-n.vz,c=o*o+l*l,h=e*o+i*l,u=0;h<0&&c>1e-8&&(u=Math.min(r,(-h-Math.sqrt(Math.max(0,h*h-c*(s*s-4*.028575*.028575))))/-c),u>0||(u=0),n.x-=n.vx*u,n.z-=n.vz*u,t.x-=t.vx*u,t.z-=t.vz*u,e=t.x-n.x,i=t.z-n.z,s=Math.sqrt(e*e+i*i));let f=e/s,d=i/s,x=Math.max(0,2*.028575-s)/2+1e-7;n.x-=f*x,n.z-=d*x,t.x+=f*x,t.z+=d*x;let g=(n.vx-t.vx)*f+(n.vz-t.vz)*d;if(g<=0)return 0;if(g>.15&&jy(a,n,t))return g;let p=(1+.93)/2*g,m=-d,_=f,M=(n.vx-t.vx)*m+(n.vz-t.vz)*_-.028575*(n.wy+t.wy),v=.028575*((n.wz+t.wz)*f-(n.wx+t.wx)*d),T=Pi(M,v);if(n.vx-=f*p,n.vz-=d*p,t.vx+=f*p,t.vz+=d*p,T>1e-6){let E=Math.min($y(T)*p,T/7),C=M/T*E,L=v/T*E,b=5/(2*.028575);n.vx-=m*C,n.vz-=_*C,t.vx+=m*C,t.vz+=_*C,n.wy+=b*C,t.wy+=b*C;let y=-b*L;n.wz+=y*f,n.wx-=y*d,t.wz+=y*f,t.wx-=y*d}return n.x+=n.vx*u,n.z+=n.vz*u,t.x+=t.vx*u,t.z+=t.vz*u,n.live=t.live=!0,g}function Ys(n,t,e,i,s){let r=Math.cos(i),a=Math.sin(i),o=9,l=null;for(let u of n){if(u.out||!u.id)continue;let f=u.x-t,d=u.z-e,x=f*r+d*a;if(x<=0)continue;let g=f*f+d*d-x*x,p=4*.028575*.028575;if(g>=p)continue;let m=x-Math.sqrt(p-g);m<o&&(o=m,l=u.id)}let c=(u,f,d)=>d>0?(u-.028575-f)/d:d<0?(-u+.028575-f)/d:9,h=Math.min(c(1.12,t,r),c(.56,e,a));return l===null||h<o?{d:Math.max(0,h),id:null,x:t+r*h,z:e+a*h}:{d:o,id:l,x:t+r*o,z:e+a*o}}var Il=(n,t,e)=>Math.abs(t)<=1.12-.028575-1e-6&&Math.abs(e)<=.56-.028575-1e-6&&!n.some(i=>i.id&&!i.out&&(i.x-t)**2+(i.z-e)**2<4.04*.028575*.028575);function Ru(n,t,e,i=0,s=0){let r=-Math.cos(e),a=-Math.sin(e),o=t.x-a*-i*.028575,l=t.z+r*-i*.028575,c=.028575+s*.028575,h=.03,u=d=>.0066+.0057*Math.min(1.45,d),f=Math.min(r>0?(1.12-o)/r:r<0?(-1.12-o)/r:9,a>0?(.56-l)/a:a<0?(-.56-l)/a:9);for(let[d,x]of[[0,.0365],[.011,.0435],[.05,.0475]]){let g=Math.max(.012,f+d);g<1.45&&(h=Math.max(h,Math.atan2(x+.002+u(g)-c,g)))}for(let d of n){if(d.out||d.id===t.id)continue;let x=d.x-o,g=d.z-l,p=x*r+g*a,m=x*a-g*r;if(p<=0||p>1.5)continue;let _=(.028575+u(p)+.0015)**2-m*m;if(_<=0)continue;let M=Pi(p,c-.028575);h=Math.max(h,Math.atan2(.028575-c,p)+Math.asin(Math.min(1,Math.sqrt(_)/M)))}return Math.min(1.05,h)}var fs=-.8;var{sin:ge,cos:ze,sqrt:ds,atan2:Ks,acos:t1,abs:He,min:En,max:Ke,exp:za,PI:si,sign:Pl,hypot:Te}=Math,cn=(n,t,e)=>n<t?t:n>e?e:n,Fa=(n,t)=>Ks(ge(t-n),ze(t-n)),Zs=n=>(n=cn(n,0,1),n*n*(3-2*n)),re=(n,t,e)=>n+(t-n)*e,Ce=new Float64Array(9),sn=new Float64Array(9),ni=new Float64Array(9),lp=new Float64Array(9),Tn=new Float64Array(3),vi=new Float64Array(3),Js=new Float64Array(3),ii=new Float64Array(3),le=new Float64Array(3),ce=new Float64Array(3),Ue=new Float64Array(3),tM=new Float64Array(3),Cu=(n,t,e,i,s)=>{for(let r=0;r<3;r++){let a=t[e+r*3],o=t[e+r*3+1],l=t[e+r*3+2];for(let c=0;c<3;c++)n[r*3+c]=a*i[s+c]+o*i[s+3+c]+l*i[s+6+c]}return n},qe=(n,t,e,i,s)=>{let r=ds(t*t+e*e+i*i)||1,a=ge(s),o=ze(s),l=1-o;return t/=r,e/=r,i/=r,n[0]=o+t*t*l,n[1]=t*e*l-i*a,n[2]=t*i*l+e*a,n[3]=t*e*l+i*a,n[4]=o+e*e*l,n[5]=e*i*l-t*a,n[6]=t*i*l-e*a,n[7]=e*i*l+t*a,n[8]=o+i*i*l,n},Oa=(n,t,e,i=1,s=9)=>{let r=t[1]*e[2]-t[2]*e[1],a=t[2]*e[0]-t[0]*e[2],o=t[0]*e[1]-t[1]*e[0],l=ds(r*r+a*a+o*o),c=Ks(l,t[0]*e[0]+t[1]*e[1]+t[2]*e[2]);return l<1e-9?qe(n,0,1,0,0):qe(n,r,a,o,cn(c,-s,s)*i)},Gr=n=>{let t=ds(n[0]*n[0]+n[1]*n[1]+n[2]*n[2])||1;return n[0]/=t,n[1]/=t,n[2]/=t,n},gn=(n,t,e,i)=>(n[0]=t,n[1]=e,n[2]=i,n),Iu=new Map,Pu=n=>{let t=Iu.get(n);return t||(Iu.set(n,t=eM(n)),t.catch(()=>Iu.delete(n))),t},eM=async n=>{let t="DecompressionStream"in window,e=await fetch(`img/rig-${n}.bin${t?".gz":""}?v=2`);if(!e.ok)throw 0;let i=await(t?new Response(e.body.pipeThrough(new DecompressionStream("gzip"))):e).arrayBuffer(),s=new Uint32Array(i,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),a={},o=4+s;for(let[g,p,m]of r.parts){let _=new $e,M=(v,T,E)=>{let C=new Je(new v(i,o,p*T),T,E);return o+=p*T*v.BYTES_PER_ELEMENT,C};_.setAttribute("position",M(Int16Array,4,!0)),_.setAttribute("normal",M(Int8Array,4,!0)),_.setAttribute("uv",M(Uint16Array,2,!0)),_.setAttribute("skinIndex",M(Uint8Array,4,!1)),_.setAttribute("skinWeight",M(Uint8Array,4,!0)),_.setAttribute("color",M(Uint8Array,4,!0)),_.setIndex(new Je(new Uint16Array(i,o,m),1)),o+=m*2+(-m*2&3),_.boundingSphere=new Mn(new F(0,.42,.1),.8),a[g]=_}let l=r.joints,c=l.length,h=Object.fromEntries(l.map((g,p)=>[g[0],p])),u=new Float64Array(c*3);l.forEach((g,p)=>u.set(g[2],p*3));let f=l.map((g,p)=>{let m=[];for(let _=p;_<c;_++){let M=_;for(;M>p;)M=l[M][1];M===p&&m.push(_)}return m}),d={};if(c)for(let g of"LR"){let p=l[h["hand"+g]][2],m=L=>L.map((b,y)=>b-p[y]),_=m(r.extra["index"+g]),M=m(r.extra["pinky"+g]),v=Gr(m(l[h["fing"+g]][2])),T=g==="L"?-1:1,E=[_[1]*M[2]-_[2]*M[1],_[2]*M[0]-_[0]*M[2],_[0]*M[1]-_[1]*M[0]].map(L=>L*T),C=new Float64Array(9);hp(C,v,E),d[g]={f:v,n:[C[1],C[4],C[7]],A:C,m:_.map((L,b)=>L-M[b])}}let x=new Float64Array(r.cloth.flat());return{h:r,geo:a,ix:h,rest:u,sub:f,palm:d,N:c,NC:r.nc,NL:r.nl,NG:r.ng,cloth:x,NP:r.cloth.length}};function hp(n,t,e){let i=Te(t[0],t[1],t[2])||1,s=t[0]/i,r=t[1]/i,a=t[2]/i,o=e[0]*s+e[1]*r+e[2]*a,l=e[0]-s*o,c=e[1]-r*o,h=e[2]-a*o,u=Te(l,c,h)||1;return l/=u,c/=u,h/=u,n[0]=s,n[3]=r,n[6]=a,n[1]=l,n[4]=c,n[7]=h,n[2]=r*h-a*c,n[5]=a*l-s*h,n[8]=s*c-r*l,n}function up(n,t,e,i,s){let r=ze(t),a=ge(t),o=e+.172,l=i+.172,c=.235,h=Ks(r,a),u=a,f=-r,d=null,x=En(r>0?(e+n.x)/r:r<0?(n.x-e)/r:9,a>0?(i+n.z)/a:a<0?(n.z-i)/a:9),g=Ke(.075,En(.215,x+.1))+.03,p=4*(o+l)+2*si*c;for(let m=0;m<192;m++){let _=m>95?.13:0,[M,v]=fp(m/96*p,o,l,c+_),T=M-n.x,E=v-n.z,C=T*u+E*f,L=-(T*r+E*a);for(let b of[1,-1])if(!(C*b<.2))for(let y=0;y<6;y++){let P=y*.26,X=h-b*P,O=ge(X),q=ze(X),tt=ze(X)*b,U=-ge(X)*b,z=b*(-.44+En(P,.75)),D=ze(X+z)*b,nt=-ge(X+z)*b,ct=M+O*.38-tt*.1,Q=v+q*.38-U*.1,_t=ct+D*.18,gt=Q+nt*.18,K=ct-D*.18,dt=Q-nt*.18;for(let Et of[1,1.12,1.24]){let at=Te(n.x-r*(g+.1)-_t,n.z-a*(g+.1)-gt),St=Te(n.x-r*(Et+.04)-K,n.z-a*(Et+.04)-dt),B=Ke(0,at-.45),N=Ke(0,St-.24),H=Ke(0,.44-at),I=B*B*14+N*N*20+H*H*6+P*P*.03+(Et-1)*.12+(b<0?.05:0)+Ke(0,C*b-.27)**2*.15;s&&s.h===b&&Te(s.x-M,s.z-v)<.2&&(I-=.02),(!d||I<d.cost)&&(d={cost:I,x:M,z:v,r:X,h:b,s:Et,tw:z,bd:g,dl:P,over:Ke(B,N*1.2),back:L})}}}return d}var fp=(n,t,e,i)=>{let s=si/2*i,r=[2*e,s,2*t,s,2*e,s,2*t,s],a=4*(t+e)+4*s;n=(n%a+a)%a;let o=0;for(;o<7&&n>r[o];)n-=r[o++];let l=n/i;switch(o){case 0:return[t+i,-e+n];case 1:return[t+i*ze(l),e+i*ge(l)];case 2:return[t-n,e+i];case 3:return[-t-i*ge(l),e+i*ze(l)];case 4:return[-t-i,e-n];case 5:return[-t-i*ze(l),-e-i*ge(l)];case 6:return[-t+n,-e-i];default:return[t+i*ge(l),-e-i*ze(l)]}},cp=(n,t,e,i,s)=>{let r=si/2*s,a=cn(n,-e,e),o=cn(t,-i,i),l=n-a,c=t-o;!l&&!c&&(e-He(n)<i-He(t)?l=Pl(n)||1:c=Pl(t)||1);let h=l!==0,u=c!==0,f=2*i,d=f+r,x=d+2*e,g=x+r,p=g+2*i,m=p+r,_=m+2*e;if(h&&u){let M=Ks(He(c),He(l))*s;return l>0?c>0?f+M:_+r-M:c>0?g-M:p+M}return h?l>0?o+i:g+i-o:c>0?d+e-a:m+a+e},nM=(n,t,e,i,s,r)=>{let a=0,o=1;for(let[l,c,h]of[[n,e-n,s],[t,i-t,r]]){if(He(c)<1e-9){if(He(l)>=h)return!1;continue}let u=(-h-l)/c,f=(h-l)/c;u>f&&([u,f]=[f,u]),a=Ke(a,u),o=En(o,f)}return a<o},Ll=class{constructor(t,e,i,s){let r=t.N,a=t.NP;this.D=t,this.L=i,this.W=s,this.R=new Float64Array(r*9),this.t=new Float64Array(r*3),this.v=0,this.vx=this.vz=0,this.time=Math.random()*9,this.q=new Float64Array(a*3),this.o=new Float64Array(a*3),this.w=new Float64Array(a*3),this.acc=0,this.fresh=!0,this.pos=null;let o=new Ea;this.sk=new ol(Array(r+a).fill(o),Array(r+a).fill(new Qt)),this.sk.update=()=>{this.wrote&&this.sk.boneTexture&&(this.wrote=!1,this.sk.boneTexture.needsUpdate=!0)},this.sk.computeBoneTexture(),this.mesh=e,this.foot={L:{s:"L",g:1},R:{s:"R",g:-1}},this.swing=null,this.u=0,this.b=0,this.walk=0,this.hand=1,this.warm=0,this.cue={p:new Float64Array(3),d:new Float64Array([0,1,0])},this.lean=.62,this.tw=-.44,this.sg=1,this.wr={L:new Float64Array(3),R:new Float64Array(3)},this.look=new Float64Array(3),this.rest=new Float64Array(a*3),this.len=new Float64Array(a),this.side=new Float64Array(a);let{cloth:l,NC:c,NL:h,NG:u}=t,f=c*h,d=h>1?.22:.14,x=h>1?.86:.93,g=(p,m)=>Te(l[p*3]-l[m*3],l[p*3+1]-l[m*3+1],l[p*3+2]-l[m*3+2]);for(let p=0;p<a;p++){let m=p<f;this.len[p]=m?p<c?h>1?.225:Te(d,Te(l[p*3],l[p*3+2])*(1-x)):g(p,p-c):p<f+u?.14:g(p,p-u),this.side[p]=m?g(p,(p/c|0)*c+(p+1)%c):(p-f)%u<u-1?g(p,p+1):0}this.top=new Float64Array(a*3);for(let p=0;p<c;p++){let m=p*2*si/c;for(let _=0;_<3;_++)this.top[p*3+_]=l[p*3+_]*(_===1?1:x)+(_===1?d:0)}for(let p=0;p<u;p++){let m=(f+p)*3;this.top[m]=l[m]*.72,this.top[m+1]=1.52,this.top[m+2]=l[m+2]*.72}}at(t,e){let{R:i,t:s}=this,r=this.D.rest,a=t*9,o=t*3,l=r[o],c=r[o+1],h=r[o+2];return e[0]=i[a]*l+i[a+1]*c+i[a+2]*h+s[o],e[1]=i[a+3]*l+i[a+4]*c+i[a+5]*h+s[o+1],e[2]=i[a+6]*l+i[a+7]*c+i[a+8]*h+s[o+2],e}one(t,e,i,s,r){let{R:a,t:o}=this,l=t*9,c=t*3,h=o[c]-i,u=o[c+1]-s,f=o[c+2]-r;o[c]=e[0]*h+e[1]*u+e[2]*f+i,o[c+1]=e[3]*h+e[4]*u+e[5]*f+s,o[c+2]=e[6]*h+e[7]*u+e[8]*f+r,Cu(lp,e,0,a,l);for(let d=0;d<9;d++)a[l+d]=lp[d]}rot(t,e,i){i||(i=this.at(t,tM));let s=i[0],r=i[1],a=i[2];for(let o of this.D.sub[t])this.one(o,e,s,r,a)}ik(t,e,i,s,r,a,o,l,c){let h=this.at(t,Tn),u=this.at(e,vi),f=this.at(i,Js),d=h[0],x=h[1],g=h[2],p=Te(u[0]-d,u[1]-x,u[2]-g),m=Te(f[0]-u[0],f[1]-u[1],f[2]-u[2]),_=s-d,M=r-x,v=a-g,T=Te(_,M,v)||1e-6,E=En(T,(p+m)*.997);_/=T,M/=T,v/=T;let C=(p*p-m*m+E*E)/(2*E),L=ds(Ke(0,p*p-C*C)),b=o-d,y=l-x,P=c-g,X=b*_+y*M+P*v;b-=_*X,y-=M*X,P-=v*X;let O=Te(b,y,P)||1;return gn(ii,u[0]-d,u[1]-x,u[2]-g),gn(le,_*C+b/O*L,M*C+y/O*L,v*C+P/O*L),this.rot(t,Oa(Ce,ii,le)),this.at(e,vi),this.at(i,Js),gn(ii,Js[0]-vi[0],Js[1]-vi[1],Js[2]-vi[2]),gn(le,d+_*E-vi[0],x+M*E-vi[1],g+v*E-vi[2]),this.rot(e,Oa(Ce,ii,le)),T-E}slide(t,e,i,s,r,a,o,l,c){let h=e-t[0],u=i-t[1],f=s-t[2],d=h*h+u*u+f*f-l*l;if(d<=0)return 0;let x=(h*r+u*a+f*o)*c,g=x*x-d;return x>=0?0:(-x-(g>0?ds(g):0))*c}palm(t,e,i,s,r){let{ix:a,palm:o}=this.D,l=a["hand"+t],c=o[t];hp(Ce,e,i);for(let z=0;z<3;z++)for(let D=0;D<3;D++)sn[z*3+D]=Ce[z*3]*c.A[D*3]+Ce[z*3+1]*c.A[D*3+1]+Ce[z*3+2]*c.A[D*3+2];let h=this.R,u=l*9;for(let z=0;z<3;z++)for(let D=0;D<3;D++)ni[z*3+D]=sn[z*3]*h[u+D*3]+sn[z*3+1]*h[u+D*3+1]+sn[z*3+2]*h[u+D*3+2];this.rot(l,ni);let f=a["twist"+t],d=this.at(f,ii),x=this.at(l,le),g=x[0]-d[0],p=x[1]-d[1],m=x[2]-d[2],_=Te(g,p,m)||1,M=1+ni[0]+ni[4]+ni[8],v=2*Ks(((ni[7]-ni[5])*g+(ni[2]-ni[6])*p+(ni[3]-ni[1])*m)/_,Ke(M,1e-6));this.one(f,qe(sn,g,p,m,cn(v,-2.4,2.4)*.55),d[0],d[1],d[2]);let T=l*9,E=c.f,C=c.n,L=h[T]*E[0]+h[T+1]*E[1]+h[T+2]*E[2],b=h[T+3]*E[0]+h[T+4]*E[1]+h[T+5]*E[2],y=h[T+6]*E[0]+h[T+7]*E[1]+h[T+8]*E[2],P=h[T]*C[0]+h[T+1]*C[1]+h[T+2]*C[2],X=h[T+3]*C[0]+h[T+4]*C[1]+h[T+5]*C[2],O=h[T+6]*C[0]+h[T+7]*C[1]+h[T+8]*C[2],q=b*O-y*X,tt=y*P-L*O,U=L*X-b*P;this.rot(a["fing"+t],qe(Ce,q,tt,U,s)),this.rot(a["fing2"+t],qe(Ce,q,tt,U,s*1.05)),this.rot(a["fing3"+t],qe(Ce,q,tt,U,s*.7)),this.rot(a["thumb"+t],qe(Ce,q*1+L*.6*(t==="L"?1:-1),tt+b*.6*(t==="L"?1:-1),U+y*.6*(t==="L"?1:-1),r))}local(t,e,i,s,r){let a=ge(t.r),o=ze(t.r),l=e-t.x,c=s-t.z;return r[0]=l*o-c*a,r[1]=i-fs,r[2]=l*a+c*o,r}stand(t,e,i,s,r,a,o){let l=ge(i),c=ze(i),h=this.b,u=this.hand,f=e.g===-u,d=e.g*re(.105,f?.17:.16,h)*a,x=re(e.g>0?.13:.09,f?-.1:.27,Zs(h));return o[0]=s+d*c+x*l,o[1]=r-d*l+x*c,o[2]=i+e.g*re(.14,f?.55:.1,h),o}walkTo(t,e,i){let s=this.L+.172,r=this.W+.172,a=.36,o=e.x-t.x,l=e.z-t.z,c=Te(o,l),h=e.x,u=e.z,f=c;if(c>.3&&nM(t.x,t.z,e.x,e.z,s+.2,r+.2)){let y=4*(s+r)+2*si*a,P=cp(t.x,t.z,s,r,a),O=((cp(e.x,e.z,s,r,a)-P)%y+y)%y;this.way==null&&(this.way=O<=y/2?1:-1),this.way<0&&(O=y-O),f=O;let[q,tt]=fp(P+this.way*En(.32,O),s,r,a);h=q,u=tt}else this.way=null;let d=h-t.x,x=u-t.z,g=Te(d,x)||1,p=En(1.8,ds(2*1.5*f)),m=f>.45;d/=g,x/=g;let _=d*p-this.vx,M=x*p-this.vz,v=Te(_,M),T=3.4*i;v>T&&(_*=T/v,M*=T/v),this.vx+=_,this.vz+=M,this.v=Te(this.vx,this.vz);let E=En(1,c/Ke(1e-6,this.v*i));c<.004?(t.x=e.x,t.z=e.z,this.v=this.vx=this.vz=0):(t.x+=this.vx*i*E,t.z+=this.vz*i*E);let C=m&&this.v>.25?Ks(this.vx,this.vz):e.r,L=Fa(t.r,C),b=cn(L*7,-3.6,3.6);this.wr_=(this.wr_||0)+cn(b-(this.wr_||0),-22*i,22*i),t.r+=He(this.wr_*i)>He(L)&&He(L)<.02?L:this.wr_*i,this.left=f,this.turn=L}step1(t,e,i,s){let r=this.v,a=cn(.36+.28*r,.36,.84),o=this.vx/(r||1),l=this.vz/(r||1);this.u+=Ke(r*s/a,r<.45?s/.42:0);let c=this.u,h=Ke(0,1-c),u=En((h+.5)*a,this.left),f=this.left<(h+.55)*a;if(this.stand(e,t,f?i.r:e.r+cn(this.turn,-.5,.5)*.4,f?i.x:e.x+o*u,f?i.z:e.z+l*u,f?1:.62,ce),!f){let g=this.b>.1?1:0,p=re(t.g>0?.13:.09,0,g),m=ge(e.r),_=ze(e.r);ce[0]-=p*m*.6,ce[1]-=p*_*.6}let d=Zs(c);t.x=re(t.x0,ce[0],d),t.z=re(t.z0,ce[1],d),t.r=t.r0+Fa(t.r0,ce[2])*d;let x=Te(ce[0]-t.x0,ce[1]-t.z0);t.y=ge(si*cn(c,0,1))*(.025+En(.07,x*.08)),t.p=re(t.p0,0,Zs(c*2.2))-.3*ge(si*cn((c-.45)/.55,0,1))*En(1,x/.8),c>=1&&(t.y=0,t.p=0,this.last=t,this.swing=null)}feet(t,e,i){let{L:s,R:r}=this.foot;if(this.fresh||this.spin)for(let l of[s,r])this.stand(t,l,t.r,t.x,t.z,1,ce),l.x=ce[0],l.z=ce[1],l.r=ce[2],l.y=l.p=0;if(this.swing&&this.step1(this.swing,t,e,i),!this.swing){let l=this.v>.12&&this.left>.1,c=null;if(l)this.last?c=this.last===s?r:s:c=s.x*this.vx+s.z*this.vz<r.x*this.vx+r.z*this.vz?s:r;else{let h=0;for(let u of[s,r]){this.stand(t,u,e.r,e.x,e.z,1,ce);let f=Te(ce[0]-u.x,ce[1]-u.z)/.045+He(Fa(u.r,ce[2]))/.22;f>1&&f*(u===this.last?.6:1)>h&&(h=f*(u===this.last?.6:1),c=u)}c||(this.last=null)}c&&(this.swing=c,this.u=0,c.x0=c.x,c.z0=c.z,c.r0=c.r,c.p0=c.p)}let a=this.vx/(this.v||1),o=this.vz/(this.v||1);for(let l of[s,r])if(l!==this.swing){let c=this.v>.05?(t.x-l.x)*a+(t.z-l.z)*o:0;l.p+=(cn((c-.1)/.26,0,1)*.75-l.p)*(1-za(-i*18)),l.y=0}this.still=!this.swing}pose(t,e,i,s){let{D:r,R:a,t:o}=this,{ix:l,N:c}=r,h=Zs(this.b),u=this.walk,f=this.hand,d=this.time,x=f>0?"R":"L",g=f>0?"L":"R",p=this.foot;a.fill(0),o.fill(0);for(let N=0;N<c;N++)a[N*9]=a[N*9+4]=a[N*9+8]=1;let m=ge(d*1.5)*(1-u),_=ge(d*.43)*.012*(1-u)*(1-h),M=this.swing?(this.swing.g>0?1:-1)*ge(si*cn(this.u,0,1)):0;this.ph=(this.ph||0)+(M-(this.ph||0))*(1-za(-s*16));let v=this.ph*u,T=-.014-.022*u-.03*h+.012*He(v);for(let N=0;N<c;N++)o[N*3]=_-v*.022,o[N*3+1]=T;let E=this.local(t,p.L.x,0,p.L.z,ce)[2],C=this.local(t,p.R.x,0,p.R.z,ce)[2],L=cn((E-C)*.35,-.28,.28)*u,b=this.lean*h;this.at(l.thighL,Ue),this.at(l.thighR,ce),gn(Ue,0,(Ue[1]+ce[1])/2,(Ue[2]+ce[2])/2),b>.001&&this.rot(0,qe(Ce,1,0,0,b),Ue),this.rot(0,qe(Ce,0,1,0,-L)),this.rot(0,qe(Ce,0,0,1,v*.035-_*1.5));let y=En(1,b/.62),P=this.tw*f*h;this.rot(l.spine1,qe(Ce,1,0,0,.16*y+.03*u)),this.rot(l.spine2,qe(Ce,1,0,0,.14*y)),this.rot(l.chest,qe(Ce,1,0,0,.18*y+m*.011)),(P||u)&&(gn(le,0,ze(b*.6),ge(b*.6)),this.rot(l.spine1,qe(Ce,le[0],le[1],le[2],P*.45+L*1.1)),this.rot(l.spine2,qe(Ce,le[0],le[1],le[2],P*.3+L*.5)),this.rot(l.chest,qe(Ce,le[0],le[1],le[2],P*.25)));for(let N of"LR"){let H=p[N],I=H.r-t.r,G=r.rest,A=l["foot"+N]*3,ut=r.h.extra["ball"+N],Y=G[A]-ut[0],rt=G[A+1],ot=G[A+2]-ut[2],xt=rt*ze(H.p)-ot*ge(H.p),lt=rt*ge(H.p)+ot*ze(H.p);this.local(t,H.x,fs+H.y,H.z,ce),H.ax=ce[0]+Y*ze(I)+lt*ge(I),H.ay=ce[1]+xt,H.az=ce[2]-Y*ge(I)+lt*ze(I),H.a=I}let X=0;for(let N of"LR"){let H=p[N],I=this.at(l["thigh"+N],Tn),G=Te(I[0]-H.ax,I[2]-H.az),A=.873,ut=ds(Ke(0,A*A-G*G));X=Ke(X,I[1]-H.ay-ut)}if(this.dn=Ke(X,(this.dn||0)*za(-s*10)),this.dn>0)for(let N=0;N<c;N++)o[N*3+1]-=this.dn;for(let N of"LR"){let H=p[N],I=H.g;this.at(l["thigh"+N],Tn);let G=Tn[0]+ge(H.a)*2+I*.1,A=Tn[2]+ze(H.a)*2;this.miss=Ke(this.miss||0,this.ik(l["thigh"+N],l["shin"+N],l["foot"+N],H.ax,H.ay,H.az,G,.6,A));let ut=l["foot"+N],Y=ut*9;Cu(sn,qe(Ce,0,1,0,H.a),0,qe(ni,1,0,0,H.p),0);for(let rt=0;rt<3;rt++)for(let ot=0;ot<3;ot++)Ce[rt*3+ot]=sn[rt*3]*a[Y+ot*3]+sn[rt*3+1]*a[Y+ot*3+1]+sn[rt*3+2]*a[Y+ot*3+2];this.rot(ut,Ce),H.p>0&&this.rot(l["toe"+N],qe(Ce,ze(H.a),0,-ge(H.a),-H.p))}let O=this.cue,q=Zs(u*1.2)*(1-h),tt=-f,U=re(.232*tt,.33*tt,q),z=re(1.08,.93,q)+m*.002,D=re(.374,.2,q)+v*tt*.03*q,nt=re(.395,.86,q);gn(Ue,.05*tt*q,1,.24*q),Gr(Ue);let ct=U+Ue[0]*nt,Q=z+Ue[1]*nt,_t=D+Ue[2]*nt;if(h>0&&i){this.local(t,i.x,i.y,i.z,ce);let N=ge(t.r),H=ze(t.r),I=i.dx*H-i.dz*N,G=i.dy,A=i.dx*N+i.dz*H,ut=this.sg,Y=ce[0]-I*ut,rt=ce[1]-G*ut,ot=ce[2]-A*ut,xt=h,lt=ge(si*xt);U=re(U,Y,xt)+tt*.08*lt,z=re(z,rt,xt)+.05*lt,D=re(D,ot,xt)+.06*lt;let R=Zs(xt*1.15-.05);gn(Ue,re(Ue[0],I,R)+.001,re(Ue[1],G,R),re(Ue[2],A,R)+.3*ge(si*R)*0),Gr(Ue),nt=re(nt,ut,xt),ct=U+Ue[0]*nt,Q=z+Ue[1]*nt,_t=D+Ue[2]*nt,xt>.999&&(ct=ce[0],Q=ce[1],_t=ce[2])}{let N=ge(t.r),H=ze(t.r);O.p[0]=t.x+ct*H+_t*N,O.p[1]=Q+fs,O.p[2]=t.z-ct*N+_t*H,O.d[0]=Ue[0]*H+Ue[2]*N,O.d[1]=Ue[1],O.d[2]=-Ue[0]*N+Ue[2]*H}this.local(t,this.look[0],this.look[1],this.look[2],ce);let gt=ce[0],K=ce[1],dt=ce[2];for(let[N,H,I]of[["neck",.42,.75],["head",.75,.9]]){let G=l.head*9,A=this.at(l.head,Tn);if(gn(ii,a[G+2],a[G+5],a[G+8]),gn(le,gt-A[0],K-A[1]-.05,dt-A[2]),Gr(le),h<.5&&(le[1]=Ke(le[1],-.42),Gr(le)),this.rot(l[N],Oa(Ce,ii,le,H*re(.75,1,h),I)),N==="head"){let ut=[a[G+1],a[G+4],a[G+7]],Y=[a[G+2],a[G+5],a[G+8]],rt=Ks(-(Y[2]*ut[0]-Y[0]*ut[2]),ut[1]*Te(Y[0],Y[2])+.001);this.rot(l.head,qe(Ce,Y[0],Y[1],Y[2],cn(rt,-.5,.5)*-.7))}}{let N=l.head*9;for(let H of"LR"){let I=this.at(l["eye"+H],Tn);gn(ii,a[N+2],a[N+5],a[N+8]),gn(le,gt-I[0],K-I[1],dt-I[2]),Gr(le),this.rot(l["eye"+H],Oa(Ce,ii,le,1,.38))}}let Et=-tt*Ue[1],at=Ue[0],St=Ue[1],B=Ue[2];{let N=f,H=0,I=0;if(h>0&&i){let Rt=ge(t.r),Mt=ze(t.r),Tt=i.dx*Mt-i.dz*Rt,Bt=i.dx*Rt+i.dz*Mt,mt=Te(Tt,Bt)||1;N=re(f,Bt/mt*f,h),I=re(0,-Tt/mt*f,h)}let G=N*at+H*St+I*B;N-=G*at,H-=G*St,I-=G*B;let A=Te(N,H,I)||1;N/=A,H/=A,I/=A;let ut=(H*B-I*St)*f,Y=(I*at-N*B)*f,rt=(N*St-H*at)*f,ot=U-ut*.078-N*.036,xt=z-Y*.078-H*.036,lt=D-rt*.078-I*.036;this.rot(l["clav"+x],qe(Ce,0,0,1,f*.06*(1-h)));let R=this.at(l["arm"+x],ce),S=h>.5?this.slide(R,ot,xt,lt,at,St,B,.512,1):0;ot+=at*S,xt+=St*S,lt+=B*S;let Z=re(-.7,-at*1.6,h),st=R[0]+re(tt*.62,-at*1.5,h),ft=R[1]+re(-.72,1.7,h),it=R[2]+re(-.62,-B*1.5,h);this.reach=this.ik(l["arm"+x],l["fore"+x],l["hand"+x],ot,xt,lt,st,ft,it),gn(ii,ut,Y,rt),gn(le,N,H,I),this.palm(x,[ut,Y,rt],[N,H,I],.98,.5),this.grip=[U,z,D]}{let N=-tt;this.rot(l["clav"+g],qe(Ce,0,0,1,-N*.1*(1-h))),h>0&&this.rot(l["clav"+g],qe(Ce,0,1,0,-N*.3*h));let H=this.at(l["arm"+g],ce),I=(g==="L"?C-E:E-C)*.5*u,G=H[0]+N*(.085+.02*u),A=H[1]-.52+He(I)*.12,ut=H[2]+.07+I*.62,Y=[-N*.02,-1,.16+I*.8],rt=[-N,0,-.15],ot=.3,xt=.1;if(h>0&&i){let lt=i,R=this.bd||.24,S=lt.bx-lt.dx*0,Z=ge(t.r),st=ze(t.r),ft=Te(lt.dx,lt.dz)||1,it=lt.dx/ft,Rt=lt.dz/ft,Mt=lt.cx-it*R,Tt=lt.cz-Rt*R,Bt=this.bed(Mt,Tt,it,Rt),mt=lt.ty+(R-.036)*lt.sl,At=Ke(Bt+.047,mt-.024);this.local(t,Mt-it*.115+Rt*f*.062,At,Tt-Rt*.115-it*f*.062,le);{let V=it*st-Rt*Z,It=it*Z+Rt*st,et=this.slide(H,le[0],le[1],le[2],V,0,It,.512,-1);et&&(le[0]+=V*et,le[2]+=It*et,le[1]=Ke(this.bed(Mt+it*(et-.115),Tt+Rt*(et-.115),it,Rt)+.047,le[1]-et*lt.sl))}let Ft=Zs(this.b*1.1-.1),Wt=ge(si*Ft);G=re(G,le[0],Ft),A=re(A,le[1],Ft)+.1*Wt,ut=re(ut,le[2],Ft);let Ut=it+-Rt*f*.42,ee=Rt+it*f*.42,Kt=Ut*st-ee*Z,me=Ut*Z+ee*st;Y=[re(Y[0],Kt,Ft),re(Y[1],-.1,Ft),re(Y[2],me,Ft)],rt=[re(rt[0],0,Ft),re(0,-1,Ft),re(rt[2],0,Ft)],ot=re(ot,.09,Ft),xt=re(xt,.05,Ft)}this.arm2=Te(G-H[0],A-H[1],ut-H[2]),this.sh=[H[0],H[1],H[2]],this.reach2=this.ik(l["arm"+g],l["fore"+g],l["hand"+g],G,A,ut,H[0]+re(N*.7,N*1.1,h),H[1]+re(-.4,.25,h),H[2]+re(-1.2,.3,h)),this.palm(g,Y,rt,ot,xt)}}bed(t,e,i,s){let r=0;for(let a of[-.12,0,.09])(He(t+i*a)>this.L-.012||He(e+s*a)>this.W-.012)&&(r=.0475);return r}cloth(t,e){if(!this.D.NP){this.cv=0;return}let{D:i,q:s,o:r,rest:a,R:o,t:l,w:c}=this,{cloth:h,NC:u,NL:f,NG:d,NP:x,ix:g}=i,p=u*f,m=ge(t.r),_=ze(t.r),M=(U,z,D,nt,ct,Q,_t)=>{let gt=z*9,K=z*3;_t[Q]=o[gt]*D+o[gt+1]*nt+o[gt+2]*ct+l[K],_t[Q+1]=o[gt+3]*D+o[gt+4]*nt+o[gt+5]*ct+l[K+1],_t[Q+2]=o[gt+6]*D+o[gt+7]*nt+o[gt+8]*ct+l[K+2]},v=(U,z)=>{let D=U[z],nt=U[z+2];U[z]=t.x+D*_+nt*m,U[z+1]+=fs,U[z+2]=t.z-D*m+nt*_},T=this.tw_||=new Float64Array(x*3),E=[0,0,0],C=[0,0,0];for(let U=0;U<x;U++){let z=U*3,D=U<p;if(D){let nt=U%u*3,ct=.3;if(M(U,0,h[nt],h[nt+1],h[nt+2],0,E),U<u)a[z]=E[0],a[z+1]=E[1],a[z+2]=E[2];else{let Q=h[z]-h[nt],_t=h[z+1]-h[nt+1],gt=h[z+2]-h[nt+2];a[z]=E[0]+Q+(o[0]*Q+o[1]*_t+o[2]*gt-Q)*ct,a[z+1]=E[1]+_t+(o[3]*Q+o[4]*_t+o[5]*gt-_t)*ct,a[z+2]=E[2]+gt+(o[6]*Q+o[7]*_t+o[8]*gt-gt)*ct}}else{let nt=U<p+d?.45:.75,ct=(U-p)*3,Q=this.skin_||=new Float64Array(d*12),_t=Te(h[z],h[z+2])||1;M(U,g.head,h[z],h[z+1],h[z+2],0,E),M(U,g.chest,h[z],h[z+1],h[z+2],0,C),M(U,g.chest,h[z]*(1+1/_t),h[z+1],h[z+2]*(1+1/_t),ct+d*6,Q);for(let gt=0;gt<3;gt++)Q[ct+gt]=C[gt];v(Q,ct),v(Q,ct+d*6);for(let gt=0;gt<3;gt++)Q[ct+d*6+gt]-=Q[ct+gt];for(let gt=0;gt<3;gt++)a[z+gt]=E[gt]+(C[gt]-E[gt])*nt}v(a,z),U<u?(M(U,0,this.top[z],this.top[z+1],this.top[z+2],z,T),v(T,z)):!D&&U<p+d&&(M(U,g.head,this.top[z],this.top[z+1],this.top[z+2],z,T),v(T,z))}this.fresh&&(s.set(a),r.set(a),this.acc=0);let L=this.cap||=[0,1,2,3].map(()=>new Float64Array(7)),b=0;for(let U of"LR"){this.at(g["thigh"+U],Tn),this.at(g["shin"+U],vi),this.at(g["foot"+U],Js);for(let[z,D,nt,ct]of[[Tn,vi,.11,.088],[vi,Js,.088,.095]]){let Q=L[b++];Q[0]=z[0],Q[1]=z[1],Q[2]=z[2],v(Q,0),Q[3]=D[0],Q[4]=D[1],Q[5]=D[2];{let _t=Q[3],gt=Q[5];Q[3]=t.x+_t*_+gt*m,Q[4]+=fs,Q[5]=t.z-_t*m+gt*_}Q[6]=nt,Q.r2=ct}}this.at(g.hips,Tn);let y=t.x+Tn[0]*_+Tn[2]*m,P=Tn[1]+fs-.02,X=t.z-Tn[0]*m+Tn[2]*_;this.acc=En(this.acc+e,.05);let O=0,q=this.L+.185,tt=this.W+.185;for(;this.acc>=1/60;){this.acc-=1/60;for(let U=0;U<x;U++){let z=U*3,D=U<p,nt=D?.955:.93,ct=D?f>1?.02+.03*(3-(U/u|0)):.12:U<p+d?.2:.1;for(let Q=0;Q<3;Q++){let _t=cn(s[z+Q]-r[z+Q],-.09,.09)*nt;r[z+Q]=s[z+Q],s[z+Q]+=_t+(Q===1?-9.8/3600:0)+(a[z+Q]-s[z+Q]-_t)*ct}}for(let U=0;U<4;U++){for(let z=0;z<x;z++){let D=z*3,nt=z<p,ct=nt?z<u:z<p+d,Q=ct?D:D-(nt?u:d)*3,_t=ct?T:s,gt=s[D]-_t[Q],K=s[D+1]-_t[Q+1],dt=s[D+2]-_t[Q+2],Et=Te(gt,K,dt)||1e-6,at=this.len[z],St=(Et-at)/Et;ct?(s[D]-=gt*St,s[D+1]-=K*St,s[D+2]-=dt*St):(s[D]-=gt*St*.8,s[D+1]-=K*St*.8,s[D+2]-=dt*St*.8,s[Q]+=gt*St*.2,s[Q+1]+=K*St*.2,s[Q+2]+=dt*St*.2)}for(let z=0;z<x;z++){let D=this.side[z];if(!D)continue;let nt=z<p,ct=nt?(z/u|0)*u+(z+1)%u:z+1,Q=z*3,_t=ct*3,gt=s[_t]-s[Q],K=s[_t+1]-s[Q+1],dt=s[_t+2]-s[Q+2],Et=Te(gt,K,dt)||1e-6,at=D*(nt?1.3:1.12),St=D*.55,B=Et>at?(Et-at)/Et/2:Et<St?(Et-St)/Et/2:0;B&&(gt*=B,K*=B,dt*=B,s[Q]+=gt,s[Q+1]+=K,s[Q+2]+=dt,s[_t]-=gt,s[_t+1]-=K,s[_t+2]-=dt)}for(let z=0;z<p;z++){let D=z*3,nt=D-u*3,ct=t.r+z%u*2*si/u,Q=ge(ct),_t=ze(ct);for(let gt of L)for(let K=z<u?1:0;K<2;K++){let dt=K?s[D]:(s[D]+s[nt])/2,Et=K?s[D+1]:(s[D+1]+s[nt+1])/2,at=K?s[D+2]:(s[D+2]+s[nt+2])/2,St=gt[4]-gt[1],B=cn((Et-gt[1])/(He(St)<.05?-.05:St),0,1),N=dt-gt[0]-(gt[3]-gt[0])*B,H=at-gt[2]-(gt[5]-gt[2])*B,I=re(gt[6],gt.r2,B),G=N*_t-H*Q;if(He(G)>=I)continue;let A=ds(I*I-G*G)-N*Q-H*_t;A>0&&(s[D]+=Q*A,s[D+2]+=_t*A,K||(s[nt]+=Q*A*.6,s[nt+2]+=_t*A*.6))}if(z<u){let gt=s[D]-y,K=s[D+1]-P,dt=s[D+2]-X,Et=Te(gt,K,dt)||1e-6;if(Et<.165){let at=.165/Et;s[D]=y+gt*at,s[D+1]=P+K*at,s[D+2]=X+dt*at}}s[D+1]>-.24&&s[D+1]<.05&&He(s[D])<q&&He(s[D+2])<tt&&(q-He(s[D])<tt-He(s[D+2])?s[D]=q*Pl(s[D]):s[D+2]=tt*Pl(s[D+2])),s[D+1]<fs+.02&&(s[D+1]=fs+.02)}}for(let U=p;U<x;U++){let z=U*3,D=(U-p)*3,nt=D+d*6,ct=this.skin_,Q=(s[z]-ct[D])*ct[nt]+(s[z+1]-ct[D+1])*ct[nt+1]+(s[z+2]-ct[D+2])*ct[nt+2]+.004;Q<0&&(s[z]-=ct[nt]*Q,s[z+1]-=ct[nt+1]*Q,s[z+2]-=ct[nt+2]*Q)}for(let U=0;U<x*3;U++)O=Ke(O,He(s[U]-r[U]))}this.cv=O;for(let U=0;U<x*3;U++)if(!(He(s[U])<9)){this.fresh=!0;return}for(let U=0;U<x;U++)this.local(t,s[U*3],s[U*3+1],s[U*3+2],E),c[U*3]=E[0],c[U*3+1]=E[1],c[U*3+2]=E[2]}write(){this.wrote=!0;let t=this.sk.boneMatrices,{R:e,t:i,D:s,w:r}=this,{N:a,NC:o,NL:l,NG:c,NP:h,cloth:u,ix:f}=s,d=o*l,x=(g,p,m,_,M,v)=>{let T=g*16;t[T]=p[m],t[T+1]=p[m+3],t[T+2]=p[m+6],t[T+3]=0,t[T+4]=p[m+1],t[T+5]=p[m+4],t[T+6]=p[m+7],t[T+7]=0,t[T+8]=p[m+2],t[T+9]=p[m+5],t[T+10]=p[m+8],t[T+11]=0,t[T+12]=_,t[T+13]=M,t[T+14]=v,t[T+15]=1};for(let g=0;g<a;g++)x(g,e,g*9,i[g*3],i[g*3+1],i[g*3+2]);for(let g=0;g<h;g++){let p=g*3,m=g<d,_=m?g<o:g<d+c,M=m?0:f.chest,v=M*9,T=_?-1:p-(m?o:c)*3,E=u[p]-(_?this.top[p]:u[T]),C=u[p+1]-(_?this.top[p+1]:u[T+1]),L=u[p+2]-(_?this.top[p+2]:u[T+2]);if(gn(ii,e[v]*E+e[v+1]*C+e[v+2]*L,e[v+3]*E+e[v+4]*C+e[v+5]*L,e[v+6]*E+e[v+7]*C+e[v+8]*L),_){let b=this.top,y=m?0:f.head,P=y*9,X=y*3;gn(le,r[p]-(e[P]*b[p]+e[P+1]*b[p+1]+e[P+2]*b[p+2]+i[X]),r[p+1]-(e[P+3]*b[p]+e[P+4]*b[p+1]+e[P+5]*b[p+2]+i[X+1]),r[p+2]-(e[P+6]*b[p]+e[P+7]*b[p+1]+e[P+8]*b[p+2]+i[X+2]))}else gn(le,r[p]-r[T],r[p+1]-r[T+1],r[p+2]-r[T+2]);Cu(sn,Oa(Ce,ii,le),0,e,v),x(a+g,sn,0,r[p]-(sn[0]*u[p]+sn[1]*u[p+1]+sn[2]*u[p+2]),r[p+1]-(sn[3]*u[p]+sn[4]*u[p+1]+sn[5]*u[p+2]),r[p+2]-(sn[6]*u[p]+sn[7]*u[p+1]+sn[8]*u[p+2]))}}step(t,e,i,s,r){r>.09&&(r=.09),this.pos&&Te(t.x-this.pos[0],t.z-this.pos[1])>.5&&(this.fresh=!0),this.time+=r,this.miss=0;let a=i||e,o=Te(a.x-t.x,a.z-t.z),l=i&&o<.05&&He(Fa(t.r,i.r))<.2&&this.v<.12;if(this.b>.02&&(!i||o>.35||i.h!==this.hand)){this.b=Ke(0,this.b-r/.8),this.v=this.vx=this.vz=0,this.left=0,this.turn=0;let u=this.here||={};u.x=t.x,u.z=t.z,u.r=t.r,a=u}else i&&this.b<.05&&(this.hand=i.h),this.walkTo(t,a,r),(l||i&&this.b>.05)&&(this.b=En(1,this.b+r/.8));if(i){let u=1-za(-r*6);this.tw+=(i.tw*i.h-this.tw)*u,this.sg+=(i.s-this.sg)*u,this.bd=i.bd,this.lean+=(cn(.62+En(.2,i.over*1.5)+(this.need||0),.46,1.02)-this.lean)*u}this.walk+=((this.v>.15?1:0)-this.walk)*(1-za(-r*7)),this.feet(t,a,r),s&&(this.cs=s);let c=this.b>0?this.cs:null;return this.b>.9&&i?this.need=cn((this.need||0)+(this.arm2>.49?1:this.arm2<.43?-1:0)*r*.7,-.16,.5):i||(this.need=0),this.pose(t,i,c,r),this.cloth(t,r),this.fresh&&(this.fresh=!1,this.cloth(t,0)),this.write(),this.pos=[t.x,t.z],o>.004||this.swing||He(Fa(t.r,a.r))>.01||(i?this.b<1:this.b>0)||this.cv>.0012?2:1}};var Ba=(n,t,e)=>new F(n,t,e),Dl=2.2,dp=-.8,Wr={tee:{n:"تيشيرت",c:[15921386,2237739,11740714,2052008,2059077,14260764]},shirt:{n:"قميص",c:[3885675,15921386,2500654,7021104,4151877,10122832]},stripe:{n:"مقلّم",c:[16777215,16758944,10469631]},jacket:{n:"جاكيت",c:[16777215,16767400,10335456]},suit:{n:"بدلة",c:[16777215,9414360,14201994]},thobe:{n:"ثوب وشماغ",c:[11736605,16052198],cn:["شماغ أحمر","غترة بيضا"]}},Uu={short02:"قصير",short01:"كثيف",short04:"مرجّع"},xp=[16771544,14726284,12158048,8213048],vp=[15713184,13605488,10447944,6701096];var pp=(n,t,e)=>t.includes(n)?n:e,mp=(n,t)=>Number.isInteger(n)&&n>=0&&n<t?n:0,js=(n,t=0)=>{n=n&&typeof n=="object"?n:{o:["tee","shirt","jacket","stripe"][t%4],c:[3,0,0,0][t%4],h:["short02","short04","short01","short02"][t%4],b:t%2?0:1,s:1};let e=pp(n.o,Object.keys(Wr),"tee");return{o:e,c:mp(n.c,Wr[e].c.length),h:pp(n.h,Object.keys(Uu),"short02"),b:n.b?1:0,s:mp(n.s,xp.length)}},Lu=new Map,iM=(n,t)=>{let e=Lu.get(n);return e||(e=t(),Lu.set(n,e),e.catch(()=>Lu.delete(n))),e},sM=n=>iM("t"+n,()=>new Promise((t,e)=>{let i=new Image;i.onload=()=>{let s=new dn(i);s.colorSpace=nn,s.anisotropy=4,s.needsUpdate=!0,t(s)},i.onerror=e,i.src=`img/man-${n}.webp?v=1`})),rM=n=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");if(e.fillStyle="#f4efe6",e.fillRect(0,0,128,128),n!==16052198){e.fillStyle="#b3161d";for(let s=0;s<4;s++)for(let r=0;r<4;r++)(r+s)%2&&(e.fillRect(r*32+3,s*32+3,26,26),e.fillRect(r*32-4,s*32+12,40,8),e.fillRect(r*32+12,s*32-4,8,40))}let i=new Yi(t);return i.colorSpace=nn,i.anisotropy=4,i.wrapS=i.wrapT=$n,i.repeat.set(17,13),i},Ul=(n,t)=>{let e=document.createElement("canvas");return e.width=e.height=n,t(e.getContext("2d"),n/1024),e},Du=n=>"#"+n.toString(16).padStart(6,"0"),gp=["face","hand","armL","armR"],aM=(n,[t,e,i,s],r)=>{let a=n.atlas,o={face:t,hand:t,armL:t,armR:t,eye:e,brow:i,shoe:s},l=Ul(1024,f=>{let d=(x,g,p=4)=>{f.fillStyle=g,f.fillRect(x[0]-p,x[1]-p,x[2]+2*p,x[3]+2*p)};a.cloth&&(d(a.cloth[0],"#f0ece3"),d(a.black[0],"#0d0c0c"));for(let x in o){if(!a[x])continue;let[g,p]=a[x],m=o[x].image,_=m.width,M=m.height,v=T=>f.drawImage(m,p[0]*_,p[1]*M,(p[2]-p[0])*_,(p[3]-p[1])*M,g[0]-T,g[1]-T,g[2]+2*T,g[3]+2*T);f.save(),f.beginPath(),f.rect(g[0]-2,g[1]-2,g[2]+4,g[3]+4),f.clip(),x!=="brow"&&v(2),v(0),gp.includes(x)&&(f.globalCompositeOperation="multiply",d(g,Du(xp[r.s]))),x==="brow"&&(f.globalCompositeOperation="source-in",d(g,"#241a14")),f.restore()}}),c=Ul(128,(f,d)=>{f.fillStyle="#00eb00",f.fillRect(0,0,128,128);for(let[x,g]of[...gp.map(p=>[p,158]),["eye",64],["shoe",140]]){if(!a[x])continue;let p=a[x][0];f.fillStyle=`rgb(0,${g},0)`,f.fillRect(p[0]*d,p[1]*d,p[2]*d,p[3]*d)}}),h=new Yi(l),u=new Yi(c);return h.colorSpace=nn,h.anisotropy=4,h.flipY=u.flipY=!1,[h,u]},oM=(n,t,e,i)=>{let s=Ul(1024,a=>{if(a.drawImage(n.image,0,0,1024,1024),a.globalCompositeOperation="multiply",a.fillStyle=Du(i),!e)return a.fillRect(0,0,1024,1024);let o=Ul(1024,l=>{let c=t.attributes.uv,h=t.index.array;l.fillStyle=Du(i),l.fillRect(0,0,1024,1024),l.globalCompositeOperation="destination-out",l.lineWidth=4,l.lineJoin="round",l.beginPath();for(let u=e;u<h.length;u+=3){for(let f=0;f<3;f++)l[f?"lineTo":"moveTo"](c.getX(h[u+f])*1024,(1-c.getY(h[u+f]))*1024);l.closePath()}l.fill("nonzero"),l.stroke()});a.drawImage(o,0,0)}),r=new Yi(s);return r.colorSpace=nn,r.anisotropy=4,r};async function lM(n,t,e,i){let s=n.o==="thobe",[r,a,...o]=await Promise.all([Pu(n.o),s?null:Pu("hair"),...[n.b?"beard":"skin","eye","brow",n.o+"-s",...s?[]:[n.o,n.h]].map(sM)]),[l,c]=aM(r.h,o,n),h=Wr[n.o].c[n.c],u=[l,c],f={side:Ln,vertexColors:!0,envMapIntensity:1.25},d=T=>{let E=new Ua({...f,...T});return u.push(E),E},x=[["body",r.geo,d({map:l,roughnessMap:c,roughness:1,alphaTest:.3})]];if(s){let T=rM(h);u.push(T),x.push(["ghutra",r.geo,d({map:T,roughness:.92})])}else{let T=o[4];h!==16777215&&u.push(T=oM(T,r.geo.wear,n.o==="suit"?0:r.h.tint,h)),x.push(["wear",r.geo,d({map:T,roughness:.92})],[n.h,a.geo,d({map:o[5],color:7234138,roughness:.7,alphaTest:.35})])}let g=new Nn,p=x.map(([T,E,C])=>{let L=new al(E[T],C);return L.name=T,L.src=E,L.bindMode="detached",L.boundingSphere=new Mn(Ba(0,.42,.1),.85),L.scale.setScalar(Dl),g.add(L),L}),m=new Ll(r,p[0],e,i),_=new Qt().makeScale(Dl,Dl,Dl);for(let T of p)T.bind(m.sk,_);u.push(m.sk);let M=t.clone();M.visible=!0;let v=!1;return{g,rig:m,cue:M,lod(T){let E=T>(v?2.9:3.2);if(E!==v){v=E;for(let C of p)C.geometry=C.src[C.name+(E?"2":"")]}},free(){for(let T of u)T.dispose()}}}function _p(n,t,e,i,s,r,a){let o=new Map,l=JSON.stringify,c=(v,T)=>Math.atan2(Math.sin(T-v),Math.cos(T-v)),h=null,u=[0,0,0],f=Ba(0,0,0),d=Ba(0,0,0),x=Ba(0,1,0),g={},p=v=>{v.m&&(n.remove(v.m.g),n.remove(v.m.cue),v.m.free(),v.m=null)},m=(v,T)=>{let E=l(T);v.k!==E&&(v.k=E,lM(T,e(),i,s).then(C=>{if(v.k!==E||!o.has(v.id))return C.free();p(v),v.m=C,C.g.visible=!1,C.cue.visible=!1,n.add(C.g,C.cue),r()}).catch(()=>{v.k="",setTimeout(()=>o.get(v.id)===v&&!v.k&&m(v,T),5e3)}))},_=v=>{let T=v.m,E=Math.hypot(t.position.x-v.x,t.position.z-v.z);T.g.position.set(v.x,dp,v.z),T.g.rotation.y=v.r,T.g.visible=E>(t.position.y>1.3?.2:.6)&&(t.near<.1||f.set(v.x,.9-.32*v.b,v.z).sub(t.position).dot(t.getWorldDirection(d))>t.near+.1),T.lod(Math.hypot(E,t.position.y-.2)*Math.tan(t.fov/114.6)/.45),T.g.visible||(T.cue.visible=!1)},M=(v,T,E,C)=>{let L=v.m,b=L.rig,y=h?.id===v.id,P=e(),X=a(),O=null;if(y){let _t=h.c.x+","+h.c.z+","+h.ang;_t!==v.sk&&!(C&&v.st)&&(v.sk=_t,v.st=up(h.c,h.ang,i,s,v.st)),O=v.st}else v.sk=v.st=null;if(v.face!=null?(v.x=v.tx,v.z=v.tz,v.r=v.face,b.spin=!0):b.spin=!1,O&&P.visible){f.set(0,1,0).applyQuaternion(P.quaternion);let _t=Math.hypot(f.x,f.z)||1;g.x=P.position.x,g.y=P.position.y,g.z=P.position.z,g.dx=f.x,g.dy=f.y,g.dz=f.z,g.cx=h.c.x,g.cz=h.c.z,g.sl=-f.y/_t,(!C||g.ty==null||g.id!==v.id)&&(g.ty=g.y-((h.c.x-g.x)*f.x/_t+(h.c.z-g.z)*f.z/_t)*g.sl,g.id=v.id)}let q=v.goal||={};q.x=v.tx,q.z=v.tz,q.r=v.face!=null?v.face:Math.atan2(-v.tx,-v.tz);let tt=1-Math.exp(-T*6),U=y&&(C||b.b>.8)?.8:0,z=v.face!=null?v.x+Math.sin(v.r)*3:y?h.c.x+Math.cos(h.ang)*U:X.x,D=v.face!=null?v.z+Math.cos(v.r)*3:y?h.c.z+Math.sin(h.ang)*U:X.z;if(b.look[0]+=(z-b.look[0])*tt,b.look[1]=v.face!=null?.85:0,b.look[2]+=(D-b.look[2])*tt,!E&&!y&&v.rest&&(v.busy=Math.hypot(q.x-v.x,q.z-v.z)>.004,!v.busy))return!1;let nt=b.step(v,q,O,O&&g.id===v.id?g:null,T);v.b=b.b,v.rest=nt<2;let ct=L.cue,Q=!C||b.b>.98||!y;return ct.visible=Q,Q&&(ct.position.fromArray(b.cue.p),ct.quaternion.setFromUnitVectors(x,d.fromArray(b.cue.d)),y&&(P.visible=!1)),nt>1};return{men:o,person(v,T,E,C,L,b){let y=o.get(v);return y||(y={id:v,x:T,z:E,r:Math.atan2(-T,-E),b:0,k:""},o.set(v,y)),Object.assign(y,{tx:T,tz:E,n:C,face:b}),m(y,L),y},shooter(v,T){h=v&&o.has(v)?{id:v,...T}:null},ready(v){let T=o.get(v);return!T||!T.m||T.b>.995},step(v,T=!0,E=!1){let C=!1;for(let L of o.values()){if(!L.m){L.x=L.tx,L.z=L.tz;continue}let b=e(),y=b.visible;C=M(L,v,T,E)||C,_(L),h?.id===L.id&&!L.m.g.visible&&(b.visible=y)}return C},tags(){let v=[];for(let[T,E]of o){if(!E.m?.g.visible||!E.n)continue;let C=Math.sin(E.r),L=Math.cos(E.r),b=E.m.rig.at(E.m.rig.D.ix.head,u),y=Ba(E.x+b[0]*L+b[2]*C,dp+b[1]+.3,E.z-b[0]*C+b[2]*L).project(t);y.z<1&&Math.abs(y.x)<1.1&&Math.abs(y.y)<1.1&&v.push({id:T,n:E.n,x:(y.x+1)/2,y:(1-y.y)/2})}return v},leave(v){for(let[T,E]of o)(!v||T===v)&&(o.delete(T),p(E));(!v||h?.id===v)&&(h=null)}}}var Nu=()=>({value:Array.from({length:16},()=>new ue)}),hn={uRf:{value:1},uC:Nu(),uY:Nu(),uZ:Nu(),uB:{value:Array.from({length:16},()=>new ue)},uN:{value:16},uLp:{value:[new F,new F,new F]},uLc:{value:new $t},uAm:{value:new $t},uSoft:{value:9},uCl:{value:new $t},uFelt:{value:null},uPk:{value:Array.from({length:6},()=>new F)}},yp=`
uniform vec4 uB[16];uniform vec3 uLp[3];uniform vec3 uLc,uAm,uCl;uniform float uSoft;uniform vec3 uPk[6];
float ballAO(vec3 p,vec3 n){float a=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05||l2<b.w*b.w*1.03&&dot(n,d)<0.)continue;float l=sqrt(l2);a*=1.-clamp(dot(n,d)/l,0.,1.)*min(1.,b.w*b.w/l2)*.96;}return a;}
// نفس نتيجة ballAO و ballSh للمبات الثلاث، بدورة وحدة. الكور الموجودة أول القائمة
vec4 ballAll(vec3 p,vec3 n){vec3 r0=normalize(uLp[0]-p),r1=normalize(uLp[1]-p),r2=normalize(uLp[2]-p);vec4 o=vec4(1.);for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05)continue;float w2=b.w*b.w;
 if(!(l2<w2*1.03&&dot(n,d)<0.))o.w*=1.-clamp(dot(n,d)/sqrt(l2),0.,1.)*min(1.,w2/l2)*.96;
 if(l2<=.045){vec3 q=-vec3(dot(d,r0),dot(d,r1),dot(d,r2)),h=q*q-(l2-w2),e=-b.w+sqrt(max(vec3(0.),w2-h)),t=-q-sqrt(max(vec3(0.),h));o.xyz*=mix(vec3(1.),smoothstep(vec3(-.12),vec3(1.),1.4*uSoft*e/max(t,vec3(1e-5))+.25),step(vec3(1e-5),t));}}return o;}
float ballSh(vec3 p,vec3 lp){vec3 rd=normalize(lp-p);float s=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 oc=p-b.xyz;float c2=dot(oc,oc);if(c2>.045)continue;float q=dot(oc,rd),c=c2-b.w*b.w,h=q*q-c;float d=-b.w+sqrt(max(0.,b.w*b.w-h)),t=-q-sqrt(max(0.,h));if(t>0.)s*=smoothstep(-.12,1.,1.4*uSoft*d/t+.25);}return s;}
`,cM="varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",Mp=()=>new Jn({uniforms:{...hn},vertexShader:cM,fragmentShader:yp+`
uniform sampler2D uFelt;varying vec3 vW,vN;
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float bed=step(vW.y,.0008)*step(.9,n.y);
 vec2 uv=abs(n.y)>.5?vW.xz:(abs(n.x)>abs(n.z)?vW.zy:vW.xy);float dist=distance(cameraPosition,vW);
 float f1=texture2D(uFelt,uv*4.6).r,f2=texture2D(uFelt,uv.yx*1.7+.31).r,f3=texture2D(uFelt,uv*.37).r;
 float fib=mix(1.,.08+f1*1.95,clamp(1.5-dist*.42,.3,.95))*(.82+.36*f2)*(.93+.14*f3);
 vec3 dif=vec3(0.),sh=vec3(0.);vec4 ba=ballAll(vW,n);
 for(int i=0;i<3;i++){vec3 l=uLp[i]-vW;float d2=dot(l,l);l/=sqrt(d2);float w=max(0.,dot(n,l));float cone=smoothstep(.28,.75,l.y);float s=i==0?ba.x:i==1?ba.y:ba.z;dif+=uLc*w*cone*s/d2;sh+=uLc*cone*s/d2;}
 float ao=ba.w;
 float dx=L_-abs(vW.x),dz=W_-abs(vW.z);float rail=1.;
 if(bed>.5){float pk=1.;for(int i=0;i<6;i++)pk=min(pk,smoothstep(uPk[i].z-.004,uPk[i].z+.05,distance(vW.xz,uPk[i].xy)));
  float e=min(dx,dz);rail=mix(.3,1.,smoothstep(-.012,.05,e))*mix(.72,1.,smoothstep(0.,.16,e));rail*=mix(.35,1.,pk);
  float r=1.-smoothstep(uPk[0].z,uPk[0].z+.006,0.);} else rail=mix(.35,1.,smoothstep(.0,.034,vW.y));
 float fr=pow(1.-max(0.,dot(n,v)),3.);
 vec3 c=uCl*fib*(dif*rail+uAm*ao*rail)+mix(uCl,vec3(dot(uCl,vec3(.33))),.25)*fr*.55*fib*(sh*rail+uAm*ao);
 c*=mix(.55,1.,ao);
 gl_FragColor=vec4(c,1.);}`.replace(/L_/g,1.12.toFixed(4)).replace(/W_/g,.56.toFixed(4))}),hM=`uniform float uRf;uniform vec4 uC[16],uY[16],uZ[16];
vec4 ballRef(vec3 p,vec3 r,float px,out float ao){ao=1.;float tm=1e5,cv=0.;int id=-1;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float q=dot(d,r);if(q<=0.)continue;float l2=dot(d,d),w2=b.w*b.w,h2=l2-q*q;
 if(l2<.05)ao*=1.-q/sqrt(l2)*min(1.,w2/l2)*.96;if(h2>=w2||q>=tm)continue;tm=q;id=i;cv=smoothstep(0.,clamp(q*px,.0004,b.w*.6),b.w-sqrt(h2));}
 if(id<0)return vec4(0.);vec4 b=uB[id],k=uC[id];vec3 o=p-b.xyz;float q=dot(o,r);vec3 h=p+r*(-q-sqrt(max(0.,q*q-dot(o,o)+b.w*b.w))),n=(h-b.xyz)/b.w;
 float ny=abs(dot(n,uY[id].xyz)),nz=abs(dot(n,uZ[id].xyz)),e=clamp(tm*px/b.w,.02,.5);vec3 wh=vec3(.93,.875,.74),c=k.rgb;if(k.w>.5)c=mix(c,wh,smoothstep(.689-e,.689+e,ny));if(k.w>-.5)c=mix(c,wh,smoothstep(.857-e*.5,.857+e*.5,nz));
 float g=smoothstep(-1.,.35,n.y);vec3 li=uAm*3.,gl=vec3(0.),m=reflect(r,n);for(int i=0;i<3;i++){vec3 l=uLp[i]-h;float d2=dot(l,l);l/=sqrt(d2);li+=uLc*.92*max(0.,dot(n,l))/d2;gl+=uLc*smoothstep(.985,.998,dot(m,l));}
 return vec4(c*(li*mix(.22,1.,g)+uCl*uLc*.16*(1.-g))+gl*1.5,cv);}
`;function bp(n){let t=new Vs({map:n,roughness:.16,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:1,ior:1.52});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,hn),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`+yp+hM).replace("#include <opaque_fragment>",`
 {vec3 n=normalize(vBn),v=normalize(cameraPosition-vBw),r=reflect(-v,n);float ao=ballAO(vBw,n);float g=smoothstep(-1.,.35,n.y);float gao=mix(.22,1.,g)*mix(.45,1.,ao);
 float up=smoothstep(-.75,.12,r.y);vec3 dfl=reflectedLight.indirectDiffuse+reflectedLight.directDiffuse;
 float cr,nv=max(.08,dot(n,v));vec4 rf=vec4(0.);if(uRf>.5)rf=ballRef(vBw,r,distance(cameraPosition,vBw)*.085/nv,cr);else cr=ballAO(vBw,r);
 vec3 bounce=uCl*diffuseColor.rgb*uLc*.16*(1.-g)*ao;
 outgoingLight=dfl*gao+bounce+(outgoingLight-dfl-0.*n)*mix(.3,1.,up)*mix(.35,1.,cr)*(1.-rf.w)+rf.rgb*rf.w*(.115+.86*pow(1.-nv,5.));}
#include <opaque_fragment>`)},t}function zu(n,t={}){n&&(n.wrapS=n.wrapT=$n);let e=new Vs({map:n,roughness:.42,clearcoat:.85,clearcoatRoughness:.09,...t});return e.onBeforeCompile=i=>{Object.assign(i.uniforms,hn),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`).replace("#include <opaque_fragment>",`{vec3 dd=reflectedLight.directDiffuse,df=dd+reflectedLight.indirectDiffuse,sp=max(vec3(0.),outgoingLight-df);float side=smoothstep(.75,.2,vBn.y);
 df=mix(df,dd+diffuseColor.rgb*vec3(.2,.15,.1),side);sp=mix(sp,vec3(dot(sp,vec3(.33)))*.25,side);sp=sp/(1.+max(sp.r,max(sp.g,sp.b))*1.1);outgoingLight=df+sp;}
#include <opaque_fragment>`),n&&(i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`{float ax=abs(vBw.x)-${1.12.toFixed(3)},az=abs(vBw.z)-${.56.toFixed(3)};bool lng=az>ax;vec2 q=lng?vec2(vBw.x*.62+(vBw.z>0.?.37:0.),(vBw.z+vBw.y*sign(vBw.z)*-1.)*2.4):vec2(vBw.z*.62+(vBw.x>0.?.61:.13),(vBw.x+vBw.y*sign(vBw.x)*-1.)*2.4);vec4 t=texture2D(map,q);diffuseColor*=t;float mt=abs(ax-az);if(vBn.y>.5)diffuseColor.rgb*=mix(.45,1.,smoothstep(0.,.0016,mt));float un=smoothstep(-.02,-.2,vBw.y);diffuseColor.rgb*=1.-.6*un;}`))},e}var uM="varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",Nl=class{constructor(t){this.gl=t;let e=(r,a)=>{let o=new gi(4,4,{type:Ws,samples:a||0,depthBuffer:!!r,minFilter:Dn,magFilter:Dn});return r&&(o.depthTexture=new Fr(4,4,$i)),o};this.main=e(1,4),this.a=e(),this.b=e(),this.g1=e(),this.g2=e(),this.g3=e(),this.g4=e(),this.cam=new Ta(-1,1,1,-1,0,1),this.quad=new oe(new Ci(2,2)),this.sc=new Or,this.sc.add(this.quad),this.quad.frustumCulled=!1;let i=(r,a)=>new Jn({uniforms:Object.fromEntries(Object.entries(r).map(([o,l])=>[o,{value:l}])),vertexShader:uM,fragmentShader:"varying vec2 vU;"+a,depthTest:!1,depthWrite:!1}),s="uniform sampler2D tD;uniform float n,f,zf,zr;float vz(vec2 u){float d=texture2D(tD,u).r;return n*f/(f-d*(f-n));}float coc(vec2 u){return clamp((vz(u)-zf)/zr,0.,1.);}";this.down=i({t:null,tD:null,n:0,f:0,zf:0,zr:1},s+"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;gl_FragColor=vec4(min(c,vec3(9.)),coc(vU));}"),this.blur=i({t:null,px:new bt,r:9},"uniform sampler2D t;uniform vec2 px;uniform float r;void main(){vec4 c=texture2D(t,vU);float R=c.a*r;vec3 s=c.rgb;float w=1.;if(R>.4)for(int i=1;i<20;i++){float k=float(i),q=sqrt(k/20.)*R,a=k*2.39996;vec4 e=texture2D(t,vU+vec2(cos(a),sin(a))*q*px);float g=smoothstep(q-1.5,q+.5,e.a*r);s+=e.rgb*g;w+=g;}gl_FragColor=vec4(s/w,c.a);}"),this.bright=i({t:null},"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.1,2.6,l)*min(1.,5./max(l,.01)),1.);}"),this.gauss=i({t:null,d:new bt},"uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,vU).rgb*.196;s+=(texture2D(t,vU+d*1.41).rgb+texture2D(t,vU-d*1.41).rgb)*.297;s+=(texture2D(t,vU+d*3.29).rgb+texture2D(t,vU-d*3.29).rgb)*.0945;s+=(texture2D(t,vU+d*5.2).rgb+texture2D(t,vU-d*5.2).rgb)*.0104;gl_FragColor=vec4(s,1.);}"),this.fin=i({t:null,tB:null,tG:null,tH:null,tD:null,n:0,f:0,zf:0,zr:1,ex:1,tm:0,sat:1.16},s+`uniform sampler2D t,tB,tG,tH;uniform float ex,tm,sat;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}
vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec3 c=texture2D(t,vU).rgb;vec4 b=texture2D(tB,vU);vec2 e=vec2(dFdx(vU.x),dFdy(vU.y))*.9;float k=0.;for(int i=0;i<4;i++){k+=smoothstep(.02,.2,coc(vU+(i==1?vec2(-1.,.4)*e:i==2?vec2(.4,1.)*e:i==0?vec2(-.4,-1.)*e:vec2(1.,-.4)*e)));}c=mix(c,b.rgb,k*.25);c+=texture2D(tG,vU).rgb*.1+texture2D(tH,vU).rgb*.16;
 vec2 q=vU-.5;c*=1.-dot(q,q)*.62;c*=ex;float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,sat));c=aces(c);c=pow(c,vec3(1./2.2));c+=(hs(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`)}size(t,e,i){let s=Math.round(t*i),r=Math.round(e*i);this.w=s,this.h=r,this.main.setSize(s,r);let a=o=>[Math.max(2,s>>o),Math.max(2,r>>o)];this.a.setSize(...a(1)),this.b.setSize(...a(1)),this.g1.setSize(...a(2)),this.g2.setSize(...a(2)),this.g3.setSize(...a(4)),this.g4.setSize(...a(4))}pass(t,e){this.quad.material=t,this.gl.setRenderTarget(e),this.gl.render(this.sc,this.cam)}render(t,e,i,s,r,a){let o=this.gl,l=(d,x)=>{for(let g in x)d.uniforms[g].value=x[g];return d},c={tD:this.main.depthTexture,n:e.near,f:e.far,zf:i,zr:s},h=this.a.height;o.setRenderTarget(this.main),o.render(t,e),this.pass(l(this.down,{t:this.main.texture,...c}),this.a),this.blur.uniforms.px.value.set(1/this.a.width,1/h),this.pass(l(this.blur,{t:this.a.texture,r:h*.0135}),this.b),this.pass(l(this.blur,{t:this.b.texture,r:h*.0045}),this.a);let u=(d,x,g)=>{this.pass(l(this.bright,{t:g}),d)};this.pass(l(this.bright,{t:this.a.texture}),this.g1);let f=(d,x,g)=>{this.gauss.uniforms.d.value.set(g/d.width,0),this.pass(l(this.gauss,{t:d.texture}),x),this.gauss.uniforms.d.value.set(0,g/d.height),this.pass(l(this.gauss,{t:x.texture}),d)};f(this.g1,this.g2,1.4),this.gauss.uniforms.d.value.set(1/this.g3.width,0),this.pass(l(this.gauss,{t:this.g1.texture}),this.g3),f(this.g3,this.g4,1.3),f(this.g3,this.g4,2.2),this.pass(l(this.fin,{t:this.main.texture,tB:this.a.texture,tG:this.g1.texture,tH:this.g3.texture,...c,ex:r,tm:a%10}),null)}};function Sp(n,t,e,i){let s=t.width,r=t.height,a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0);let l=o.getImageData(0,0,s,r).data,c=new Float32Array(s*r*4),h=Float32Array.from({length:256},(x,g)=>g?Math.pow(2,g/255*16-9):0);for(let x=0;x<r;x++){let g=(.5-(x+.5)/r)*Math.PI,p=Math.sin(g),m=Math.cos(g);for(let _=0;_<s;_++){let M=(x*s+_)*4,v=((r-1-x)*s+_)*4,T=h[l[M]],E=h[l[M+1]],C=h[l[M+2]];if(p<0){let L=((_+.5)/s-.5)*2*Math.PI,b=.147/-p,y=Math.cos(L)*m*b,P=Math.sin(L)*m*b;Math.abs(y)<1.12&&Math.abs(P)<.56&&(T*=e.r*4,E*=e.g*4,C*=e.b*4)}c[v]=T*i[0],c[v+1]=E*i[1],c[v+2]=C*i[2],c[v+3]=1}}let u=new Br(c,s,r,Un,Xn);u.mapping=Ma,u.colorSpace=Ii,u.minFilter=u.magFilter=Dn,u.needsUpdate=!0;let f=new zr(n),d=f.fromEquirectangular(u);return f.dispose(),u.dispose(),d}var zl=.05,Ye=(n,t,e)=>new F(n,t,e),Xr={green:748344,blue:675776,wine:9179433,camel:11040314},qr=[16249312,15904e3,737198,13834002,5053324,15882752,27448,7997976,657932],fM="٠١٢٣٤٥٦٧٨٩",Bn=n=>String(n).replace(/\d/g,t=>fM[t]),ps=n=>"#"+n.toString(16).padStart(6,"0"),Fu=(n,t,e)=>{let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i},Ou=(n,t=0,e=t)=>{let i=new Yi(n);return i.colorSpace=nn,i.anisotropy=4,t&&(i.wrapS=i.wrapT=$n,i.repeat.set(t,e)),i};function wp(n){return Ou(Fu(1024,512,(t,e,i)=>{t.scale(2,2),e/=2,i/=2;let s=ps(qr[n>8?n-8:n]);if(t.fillStyle=n>8||!n?ps(qr[0]):s,t.fillRect(0,0,e,i),n>8&&(t.fillStyle=s,t.fillRect(0,66,e,124)),!n){t.fillStyle="#c9302c";for(let[r,a]of[[128,128],[384,128],[0,128],[512,128],[256,128]])t.beginPath(),t.arc(r,a,9,0,7),t.fill();return}for(let r of[128,384])t.fillStyle="#f8f3e6",t.beginPath(),t.arc(r,128,44,0,7),t.fill(),t.fillStyle="#17171b",t.font=`700 ${n>9?52:64}px Marhey, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(Bn(n),r,132)}))}var On=Math.PI,Fl={yard:{p:[[-.72,1.16,0],[0,1.16,0],[.72,1.16,0]],c:[1,.87,.7],wb:[.8,.98,1.25],k:1.02,soft:7,am:[.05,.036,.024],ex:1.12,e:1.25},hall:{p:[[-.75,1.24,0],[0,1.24,0],[.75,1.24,0]],c:[.92,.96,1],wb:[1.05,1,.92],k:.95,soft:4.5,am:[.03,.045,.08],ex:1.1,e:1.25}},Ol=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),ka=(n,t={})=>{let e=new dn(n);return e.colorSpace=nn,e.anisotropy=8,e.needsUpdate=!0,Object.assign(e,t)},dM=Array.from({length:16},(n,t)=>{let e=new $t(qr[t>8?t-8:t]);return new ue(e.r,e.g,e.b,t?+(t>8):-1)});function Tp(n){let t=new rl({canvas:n,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.toneMapping=Ai,t.outputColorSpace=Ii;let e=new Or,i=new yn(46,1,.03,14),s=new Nl(t),r=Math.min(1.5,devicePixelRatio||1),a=0,o=0;e.background=new $t(328450);let l=null,c=null,h=null,u=Mp(),f=Fl.yard,d=[2.6,1.8],x=new Map,g={},p={},m=(B,N=16777215)=>{let H=new Vs({color:N,...B});return H.envMap=h,H},_=B=>{e.remove(B),B.traverse(N=>N.geometry?.dispose())},M=async B=>g[B]||=await Ol("img/"+B+".webp");function v(B){l&&_(l),l=new Nn;let N=Zi(B.pocket),H=B.place==="hall",I=Pt=>(l.add(Pt),Pt);at.pk=N.pockets,hn.uCl.value.set(Xr[B.cloth]||Xr.green),N.pockets.forEach((Pt,he)=>hn.uPk.value[he].set(Pt.x,Pt.z,Pt.r));let G=new Bs,A=1.12+.11,ut=.56+.125;G.moveTo(-A,-ut),G.lineTo(A,-ut),G.lineTo(A,ut),G.lineTo(-A,ut),G.closePath();for(let Pt of N.pockets){let he=new Fs;he.absarc(Pt.x,Pt.z,Pt.r,0,On*2),G.holes.push(he)}let Y=new _l(G,48);Y.rotateX(-On/2),I(new oe(Y,u));let rt=Pt=>new Qn({color:16777215,transparent:!0,opacity:Pt,depthWrite:!1}),ot=I(new oe(new Ci(.0028,.56*2-.004),rt(.16)));ot.rotation.x=-On/2,ot.position.set(-1.12/2,6e-4,0);let xt=I(new oe(new Os(.0075,24),rt(.4)));xt.rotation.x=-On/2,xt.position.set(1.12/2,6e-4,0);let lt=[],R=Ye(0,0,0),S=(...Pt)=>{for(let he=0;he<Pt.length;he+=3){let[De,pe,we]=Pt.slice(he,he+3),be=Ye(...pe).sub(Ye(...De)).cross(Ye(...we).sub(Ye(...De))),an=Ye(...De).add(Ye(...pe)).add(Ye(...we)).divideScalar(3).sub(R);be.dot(an)<0&&([pe,we]=[we,pe]),lt.push(...De,...pe,...we)}},Z=[[.017,0],[.004,.024],[8e-4,.029],[0,.0325],[.0012,.036],[.0045,.0385],[.011,.0402]],st=Z.length-1;for(let Pt of N.cush){let he=Math.abs(Math.abs(Pt[1][1])-.56)<1e-6&&Math.abs(Math.abs(Pt[2][1])-.56)<1e-6,De=Math.sign(he?Pt[1][1]:Pt[1][0]),pe=(Pt[1][0]+Pt[2][0])/2,we=(Pt[1][1]+Pt[2][1])/2,be=(w,k)=>he?[w[0],Z[k][1],w[1]+De*Z[k][0]]:[w[0]+De*Z[k][0],Z[k][1],w[1]],an=w=>he?[w[0],.0435,De*(.56+zl+.004)]:[De*(1.12+zl+.004),.0435,w[1]];for(let w=0;w<3;w++){R=w===1?he?Ye(pe,.012,we+De*.03):Ye(pe+De*.03,.012,we):Ye(...he?[Pt[1+(w>0)][0]*.6+pe*.4,.012,De*(.56+.045)]:[De*(1.12+.045),.012,Pt[1+(w>0)][1]*.6+we*.4]);for(let k=0;k<st;k++)S(be(Pt[w],k),be(Pt[w+1],k),be(Pt[w+1],k+1),be(Pt[w],k),be(Pt[w+1],k+1),be(Pt[w],k+1));S(be(Pt[w],st),be(Pt[w+1],st),an(Pt[w+1]),be(Pt[w],st),an(Pt[w+1]),an(Pt[w]))}}let ft=new $e;ft.setAttribute("position",new fe(lt,3)),ft.computeVertexNormals();{let Pt=ft.attributes.normal,he=new Map,De=we=>[0,1,2].map(be=>Math.round(lt[we*3+be]*5e4)).join();for(let we=0;we<Pt.count;we++){let be=De(we);(he.get(be)||he.set(be,[]).get(be)).push(we)}let pe=Pt.array.slice();for(let we of he.values())for(let be of we){let an=0,w=0,k=0;for(let j of we)pe[be*3]*pe[j*3]+pe[be*3+1]*pe[j*3+1]+pe[be*3+2]*pe[j*3+2]>.55&&(an+=pe[j*3],w+=pe[j*3+1],k+=pe[j*3+2]);let J=Math.hypot(an,w,k)||1;Pt.setXYZ(be,an/J,w/J,k/J)}}I(new oe(ft,u));let it=1.12+zl,Rt=.56+zl,Mt=1.12+.172,Tt=.56+.172,Bt=.1,mt=new Bs;mt.moveTo(-Mt+Bt,-Tt),mt.lineTo(Mt-Bt,-Tt),mt.absarc(Mt-Bt,-Tt+Bt,Bt,-On/2,0),mt.lineTo(Mt,Tt-Bt),mt.absarc(Mt-Bt,Tt-Bt,Bt,0,On/2),mt.lineTo(-Mt+Bt,Tt),mt.absarc(-Mt+Bt,Tt-Bt,Bt,On/2,On),mt.lineTo(-Mt,-Tt+Bt),mt.absarc(-Mt+Bt,-Tt+Bt,Bt,On,1.5*On);let At=N.pockets[5],Ft=N.pockets[3],Wt=At.r+.003,Ut=Ft.r+.003,ee=At.z-Math.sqrt(Wt*Wt-(it-At.x)**2),Kt=At.x-Math.sqrt(Wt*Wt-(Rt-At.z)**2),me=Math.atan2(ee-At.z,it-At.x),V=Math.atan2(Rt-At.z,Kt-At.x),It=Math.sqrt(Ut*Ut-(Rt-Ft.z)**2),et=Math.atan2(Rt-Ft.z,It),ht=On,Ct=new Fs;Ct.moveTo(it,-ee),Ct.lineTo(it,ee),Ct.absarc(At.x,At.z,Wt,me,V),Ct.absarc(0,Ft.z,Ut,et,ht-et),Ct.absarc(-At.x,At.z,Wt,ht-V,ht-me),Ct.absarc(-At.x,-At.z,Wt,ht+me,ht+V),Ct.absarc(0,-Ft.z,Ut,ht+et,2*ht-et),Ct.absarc(At.x,-At.z,Wt,2*ht-V,2*ht-me),Ct.closePath(),mt.holes.push(Ct);let Dt=H?p.lac||=zu(null,{color:1053466,roughness:.4,clearcoat:.8,clearcoatRoughness:.1,envMapIntensity:.6}):p.wood,Yt=new vl(mt,{depth:.186,bevelEnabled:!0,bevelThickness:.011,bevelSize:.01,bevelOffset:-.01,bevelSegments:5,curveSegments:24});Yt.rotateX(-ht/2),Yt.translate(0,-.15,0);let We=I(new oe(Yt,Dt));((Pt,he,De,pe,we,be)=>{let an=I(new oe(new us(Pt,he,De),Dt));return an.position.set(pe,we,be),an})(Mt*2-.14,.1,Tt*2-.14,0,-.2,0);for(let Pt of[-1,1])for(let he of[-1,1])I(new oe(new Ca([[.055,-.8],[.062,-.76],[.045,-.73],[.05,-.6],[.072,-.42],[.07,-.34],[.052,-.31],[.08,-.28],[.085,-.24]].map(pe=>new bt(...pe)),24),Dt)).position.set(Pt*(1.12-.12),0,he*(.56-.05));let Me=new Qn({color:131586,side:Ln}),Vn=m(H?{roughness:.22,metalness:1}:{roughness:.48,clearcoat:.35,clearcoatRoughness:.4,map:p.leather,bumpMap:p.leather,bumpScale:1.6},H?10135224:6962204),hi=m({roughness:.2,metalness:1},H?13161702:14263361);for(let Pt of N.pockets){I(new oe(new xl(Pt.r+.0015,Pt.r*.85,.2,36,1,!0),Me)).position.set(Pt.x,-.1005,Pt.z);let De=I(new oe(new Os(Pt.r,24),Me));De.rotation.x=-ht/2,De.position.set(Pt.x,-.14,Pt.z);let pe=Pt.x?Math.atan2(Pt.z,Pt.x)*0+Math.atan2(Math.sign(Pt.z),Math.sign(Pt.x)):Math.sign(Pt.z)*ht/2,we=Pt.x?(V-me)/2+.02:ht/2-et+.04,be=new yl(Pt.r+.0125,.0135,14,44,we*2);be.scale(1,1,.95);let an=I(new oe(be,Vn));an.rotation.set(ht/2,0,0),an.position.set(Pt.x,.0435,Pt.z),be.rotateZ(pe-we);for(let w of[-1,1]){let k=pe+w*we*.985,J=I(new oe(new Da(.0145,20,14),hi));J.scale.set(1,.95,1),J.position.set(Pt.x+Math.cos(k)*(Pt.r+.0125),.0435,Pt.z+Math.sin(k)*(Pt.r+.0125))}}let na=new Os(.0068,4);na.scale(.72,1,1);let ar=new cl(na,m({roughness:.2,clearcoat:1,clearcoatRoughness:.05},15985366),18),Si=new Qt,ia=new Yn().setFromEuler(new Zn(-ht/2,0,0)),po=new Yn().setFromEuler(new Zn(-ht/2,0,ht/2)),sa=0,ws=.0474;for(let Pt of[-1,1])for(let he of[-.75,-.5,-.25,.25,.5,.75])ar.setMatrixAt(sa++,Si.compose(Ye(he*1.12,ws,Pt*(.56+.112)),ia,Ye(1,1,1)));for(let Pt of[-1,1])for(let he of[-.5,0,.5])ar.setMatrixAt(sa++,Si.compose(Ye(Pt*(1.12+.112),ws,he*.56),po,Ye(1,1,1)));if(I(ar),H){let Pt=new Qn({color:new $t(.35,.72,1.5).multiplyScalar(2.4)}),he=(pe,we,be,an,w,k)=>{I(new oe(new us(pe,we,be),Pt)).position.set(an,w,k)},De=1.12-N.s-.13;for(let pe of[-1,1])for(let we of[-1,1])he(De,.003,.004,we*(N.s+.04+De/2),.0465,pe*(.56+.066));for(let pe of[-1,1])he(.004,.003,.56*2-.22,pe*(1.12+.066),.0465,0)}e.add(l)}let T=async(B,N)=>{let H=`img/${N}-${B}.bin`,I="DecompressionStream"in window,G=await fetch(I?H+".gz":H);if(!G.ok)throw 0;let A=await(I?new Response(G.body.pipeThrough(new DecompressionStream("gzip"))):G).arrayBuffer(),[ut,Y]=new Uint32Array(A,0,2),rt=new $e;rt.setAttribute("position",new Je(new Int16Array(A,8,ut*3),3,!0));let ot=8+ut*6;return B==="glow"?rt.setAttribute("color",new Je(new Uint16Array(A,ot,ut*3),3,!0)):rt.setAttribute("uv",new Je(new Uint16Array(A,ot,ut*2),2,!0)),rt.setIndex(new Je(new Uint32Array(A,Math.ceil((ot+ut*(B==="glow"?6:4))/4)*4,Y),1)),rt.boundingSphere=new Mn(Ye(0,0,0),1.4),rt},E={value:0},C=B=>{B.uniforms.uCut=E,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCw;`).replace("#include <project_vertex>",`#include <project_vertex>
vCw=(modelMatrix*vec4(transformed,1.)).xyz;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCw;uniform float uCut;`).replace("#include <map_fragment>",`if(uCut>.5&&vCw.y>.8&&abs(vCw.x)<1.6&&abs(vCw.z)<.75)discard;
#include <map_fragment>`)};async function L(B){let[N,H,I,G,A,ut]=await Promise.all([Ol(`img/${B}-pano.webp`),Ol(`img/${B}-floor.webp`),Ol(`img/${B}-walls.webp`),T("floor",B),T("walls",B),T("glow",B)]);if(at.pl!==B)return;c&&(c.traverse(rt=>{rt.geometry?.dispose(),rt.material?.map?.dispose(),rt.material?.dispose()}),e.remove(c)),c=new Nn,c.scale.setScalar(4.5),f=Fl[B],at.pan=N;for(let[rt,ot]of[[G,H],[A,I]]){let xt=new oe(rt,new Qn({map:ka(ot,{anisotropy:4}),color:new $t(2,2,2).multiplyScalar(B==="yard"?1.9:2.1),side:Ln}));xt.material.onBeforeCompile=C,xt.frustumCulled=!1,c.add(xt)}let Y=new oe(ut,new Qn({vertexColors:!0,color:new $t(13,13,13)}));if(Y.material.onBeforeCompile=C,Y.frustumCulled=!1,c.add(Y),B==="hall"){let rt=Fu(1024,384,(xt,lt,R)=>{xt.font="700 230px Marhey, sans-serif",xt.textAlign="center",xt.textBaseline="middle",xt.direction="rtl",xt.lineJoin="round",xt.fillStyle="#000",xt.fillRect(0,0,lt,R);for(let[S,Z,st]of[[50,"#123c7a",16],[18,"#4a90ff",11],[0,"#f2f8ff",6]])xt.shadowBlur=S,xt.shadowColor="#2f7dff",xt.strokeStyle=Z,xt.lineWidth=st,xt.strokeText("بلياردو",lt/2,R/2)}),ot=new Qn({map:Ou(rt),blending:Zo,transparent:!0,depthWrite:!1,color:new $t(1.7,2,2.6)});for(let xt of[-1,1]){let lt=new oe(new Ci(2.1,.79),ot);lt.scale.setScalar(1/4.5),lt.position.set(xt*3.5/4.5,.6/4.5,0),lt.rotation.y=-xt*On/2,c.add(lt)}}e.add(c)}let b=[0,1,2].map(()=>{let B=new bl(16777215,1,0,2);return e.add(B),B}),y=B=>{f=Fl[B.place]||Fl.yard,f.p.forEach((H,I)=>hn.uLp.value[I].set(...H)),hn.uLc.value.setRGB(...f.c).multiplyScalar(f.k),hn.uAm.value.setRGB(...f.am),hn.uSoft.value=f.soft,b.forEach((H,I)=>{H.position.set(...f.p[I]),H.color.setRGB(...f.c),H.intensity=f.k*2.9});let N=h;h=Sp(t,at.pan,new $t(Xr[B.cloth]||Xr.green),f.wb),e.environment=h.texture,e.environmentIntensity=f.e,N?.dispose(),h=h},P=new Da(.028575,56,40),X=B=>{let N=x.get(B);return N||(N=new oe(P,bp(wp(B))),N.userData.id=B,e.add(N),x.set(B,N)),N};for(let B=0;B<16;B++)X(B).visible=!1;let O=new Nn,q=()=>{let B=(I,G)=>{let A=new Ca(I.map(([Y,rt])=>new bt(Y,-rt)).reverse(),32),ut=new oe(A,G);O.add(ut)},N=Ou(Fu(1024,2048,(I,G,A)=>{I.drawImage(g.wood,0,0,2048,512,0,0,G,A),I.save(),I.translate(G/2,A/2),I.rotate(On/2),I.filter="none",I.drawImage(g.wood,-A/2,-G/2,A,G),I.restore(),I.fillStyle="rgba(26,6,2,.35)",I.fillRect(0,0,G,A);let ut=(Y,rt,ot,xt,lt)=>{I.fillStyle=lt,I.beginPath(),I.moveTo(Y-xt,rt),I.lineTo(Y+xt,rt),I.lineTo(Y,ot),I.fill()};for(let Y=0;Y<4;Y++){let rt=(Y+.5)*G/4;ut(rt,0,820,118,"#efe2c4"),ut(rt,0,770,106,"#0f0b0a"),ut(rt,0,560,74,"#a3231c"),ut(rt,0,500,62,"#0f0b0a")}I.fillStyle="#0c0a0a",I.fillRect(0,960,G,560);for(let Y=0;Y<2600;Y++)I.fillStyle=`rgba(${Math.random()<.5?"235,225,205":"60,50,48"},${Math.random()*.5})`,I.fillRect(Math.random()*G,960+Math.random()*560,5,2);I.fillStyle="#efe2c4";for(let Y of[940,952,1520,1532])I.fillRect(0,Y,G,6);for(let Y=0;Y<8;Y++){let rt=(Y+.5)*G/8;I.fillStyle="#efe2c4",I.beginPath(),I.moveTo(rt-52,1860),I.lineTo(rt+52,1860),I.lineTo(rt,1660),I.fill(),I.fillStyle="#a3231c",I.beginPath(),I.moveTo(rt-32,1850),I.lineTo(rt+32,1850),I.lineTo(rt,1722),I.fill()}I.fillStyle="#efe2c4",I.fillRect(0,1870,G,8),I.fillStyle="#0c0a0a",I.fillRect(0,1930,G,118)})),H=ka(g.maple,{wrapS:$n,wrapT:$n,rotation:On/2});H.repeat.set(1.4,.45),N.anisotropy=8,B([[0,-.0022],[.003,-.002],[.0052,-8e-4],[.0062,.001],[.0063,.008]],m({roughness:1},3112900)),B([[.0063,.008],[.0064,.011]],m({roughness:.8},4860440)),B([[.0064,.011],[.0065,.034]],m({roughness:.28,clearcoat:1,clearcoatRoughness:.1},16051416)),B([[.0065,.034],[.0068,.3],[.0085,.6],[.0104,.78]],m({map:H,roughness:.38,clearcoat:.8,clearcoatRoughness:.12})),B([[.0104,.78],[.0109,.782],[.0109,.8],[.0106,.802]],m({roughness:.18,metalness:1},14462546)),B([[.0106,.802],[.0125,1.1],[.0147,1.42],[.0147,1.43]],m({map:N,roughness:.32,clearcoat:1,clearcoatRoughness:.05})),B([[.0147,1.43],[.0142,1.45],[.01,1.458],[0,1.459]],m({roughness:.9},1118481))};e.add(O),O.visible=!1;let tt=(B,N=16777215)=>new Qn({color:N,transparent:!0,opacity:B,depthWrite:!1}),U=B=>{let N=new oe(new Ci(1,.0042).translate(.5,0,0).rotateX(-Math.PI/2),tt(B));return N.renderOrder=2,e.add(N),N},z=new oe(new kr(.028575*.9,.028575,36).rotateX(-Math.PI/2),tt(.85));e.add(z);let D=U(.75),nt=U(.9),ct=U(.62),Q=new oe(new kr(.028575*1.45,.028575*1.7,40).rotateX(-Math.PI/2),tt(.9,9425151));e.add(Q);let _t=(B,N,H,I,G)=>{B.visible=G>.002,B.position.set(N,.0025,H),B.rotation.y=-I,B.scale.x=Math.max(G,1e-4)},gt=new Nn;e.add(gt);let K=new Nn;for(let B=0;B<6;B++){let N=new oe(new kr(.86,1.08,44).rotateX(-Math.PI/2),tt(.6));N.renderOrder=3,K.add(N)}K.visible=!1,e.add(K);let dt=new oe(new Os(1,32).rotateX(-Math.PI/2),tt(.55,2794751));dt.renderOrder=3,K.add(dt);let Et=async()=>{try{let[B,,N,H]=await Promise.all([M("wood"),M("maple"),M("felt"),M("leather"),document.fonts.load("700 60px Marhey","٨ب").catch(()=>{})]),I={wrapS:$n,wrapT:$n};p.woodT=ka(B,I),p.wood=zu(p.woodT),p.leather=ka(H,I),p.leather.repeat.set(9,1),hn.uFelt.value=ka(N,{...I,colorSpace:Ei,anisotropy:16});for(let[G,A]of x)A.material.map.dispose(),A.material.map=wp(G);q()}catch(B){throw at.base=null,B}},at={gl:t,scene:e,cam:i,balls:x,async setup(B){let N=B.place+B.cloth+B.pocket;if(at.k===N)return!0;at.k=N;try{await(at.base||=Et()),at.pl!==B.place&&(at.pl=B.place,at.room=L(B.place)),await at.room}catch(I){throw at.k=at.pl="",I}if(at.k!==N)return!1;y(B),v(B),e.traverse(I=>{I.material?.envMap&&(I.material.envMap=null,I.material.needsUpdate=!0)}),at.ready=!0;let H=[];return e.traverse(I=>{I.visible||(H.push(I),I.visible=!0)}),at.render(),H.forEach(I=>I.visible=!1),!0},set(B){let N=new Set;for(let H of B){N.add(H.id);let I=X(H.id);I.visible=!H.out,I.position.set(H.x,.028575,H.z),H.q&&I.quaternion.set(...H.q)}for(let[H,I]of x)N.has(H)||(I.visible=!1)},frame(B,N){let H=B.frames.length-1,I=Math.min(H,Math.max(0,N*60)),G=Math.floor(I),A=I-G,ut=B.frames[G],Y=B.frames[Math.min(H,G+1)],rt=new Yn;B.ids.forEach((ot,xt)=>{let lt=xt*Na,R=X(ot);R.visible=!ut[lt+7],R.visible&&(R.position.set(ut[lt]+(Y[lt]-ut[lt])*A,.028575+ut[lt+1]+(Y[lt+1]-ut[lt+1])*A,ut[lt+2]+(Y[lt+2]-ut[lt+2])*A),R.quaternion.set(ut[lt+3],ut[lt+4],ut[lt+5],ut[lt+6]).slerp(rt.set(Y[lt+3],Y[lt+4],Y[lt+5],Y[lt+6]),A))})},cue(B,N,H,I=0,G=0,A=0,ut=0){if(O.visible=!!B,!B)return;let Y=Math.max(.03,ut),rt=Math.cos(H),ot=Math.sin(H),xt=.028575+.008+I,lt=-ot*G*.028575,R=rt*G*.028575;O.position.set(N.x-rt*xt*Math.cos(Y)+lt,.028575+A*.028575+xt*Math.sin(Y),N.z-ot*xt*Math.cos(Y)+R),O.quaternion.setFromUnitVectors(Ye(0,1,0),Ye(rt*Math.cos(Y),-Math.sin(Y),ot*Math.cos(Y)))},aim(B,N,H,I,G,A,ut=9){let Y=!!B&&G!=="none";if(z.visible=Y,D.visible=nt.visible=ct.visible=!1,!Y)return;let rt=G==="long"?1:.3;if(_t(D,B.x+Math.cos(N)*.028575,B.z+Math.sin(N)*.028575,N,H.d-2*.028575),z.position.set(H.x,.003,H.z),I){let ot=A&&A.o!==null?A.o:Math.atan2(I.z-H.z,I.x-H.x),xt=Math.cos(ot-N),lt=Math.sin(N-ot)>=0?ot+Math.PI/2:ot-Math.PI/2,R=rt*Math.max(.15,xt);if(G==="long"){let S=Math.cos(ot),Z=Math.sin(ot),st=(ft,it,Rt)=>Rt?((Rt>0?ft-.028575:-ft+.028575)-it)/Rt:9;R=Math.max(0,Math.min(st(1.12,I.x,S),st(.56,I.z,Z)))}R=Math.min(R,Math.max(0,A?.far??ut)),_t(nt,I.x+Math.cos(ot)*.028575,I.z+Math.sin(ot)*.028575,ot,R),A?_t(ct,H.x,H.z,A.a,A.d>.03?A.d:0):_t(ct,H.x,H.z,lt,.16*Math.abs(Math.sin(N-ot)))}},ringColor(B){z.material.color.set(B?16777215:16747130)},calls(B,N,H=0){if(K.visible=!!B,!B)return;K.children.forEach((G,A)=>{if(G===dt)return;let ut=at.pk[A],Y=A===N;G.position.set(ut.x,.062,ut.z),G.scale.setScalar((ut.r+.016)*(Y?1.12:1)),G.visible=Y||N==null,G.material.color.set(Y?2794751:16183780),G.material.opacity=Y?1:.45+.35*Math.sin(H/260)});let I=at.pk[N];dt.visible=!!I,I&&(dt.position.set(I.x,.02,I.z),dt.scale.setScalar(I.r*.8))},halo(B,N=!0){Q.visible=!!B,B&&(Q.position.set(B.x,.003,B.z),Q.material.color.set(N?9425151:16743018))},trail(B){if(!B){gt.children.forEach(G=>G.geometry.dispose()),gt.clear();return}for(;gt.children.length>5;){let G=gt.children[0];G.geometry.dispose(),gt.remove(G)}gt.children.forEach(G=>G.material.opacity*=.55);let N=B.ids.indexOf(0)*Na,H=[];for(let G of B.frames)G[N+7]||H.push(G[N],.004,G[N+2]);let I=new $e;I.setAttribute("position",new fe(H,3)),gt.add(new fl(I,new Aa({color:12575999,transparent:!0,opacity:.9})))},size(B,N){a=B,o=N,t.setPixelRatio(r),t.setSize(B,N,!1),s.size(B,N,r),i.aspect=B/N,i.fov=B<N?60:42,i.updateProjectionMatrix()},slower(B){let N=B?1:1.2;return r<=N?hn.uRf.value?(hn.uRf.value=0,!0):!1:(r=Math.max(N,r-.3),at.size(a,o),!0)},mirror(B){hn.uRf.value=B?1:0},focus(B,N){d[0]+=(B-d[0])*.12,d[1]+=(N-d[1])*.12},render(B=0){E.value=i.near>.1?1:0;let N=0;if(at.ready){for(let H of x.values())if(H.visible){let I=H.quaternion;hn.uB.value[N].set(H.position.x,H.position.y,H.position.z,.028575),hn.uC.value[N].copy(dM[H.userData.id]),hn.uY.value[N].set(2*(I.x*I.y-I.w*I.z),1-2*(I.x*I.x+I.z*I.z),2*(I.y*I.z+I.w*I.x),0),hn.uZ.value[N++].set(2*(I.x*I.z+I.w*I.y),2*(I.y*I.z-I.w*I.x),1-2*(I.x*I.x+I.y*I.y),0)}}for(;N<16;)hn.uB.value[N++].w=0;s.render(e,i,d[0],d[1],f.ex,B)},pick(B,N){let H=new Sl;H.setFromCamera(new bt(B,N),i);let I=Ye();return H.ray.intersectPlane(new mi(Ye(0,1,0),-.028575),I)?{x:I.x,z:I.z}:null},fitLight(B){f.p.forEach((N,H)=>{b[H].position.set(...B&&H<2?[H?2.35:1.1,.95,-.1]:N),b[H].intensity=B?1.5:f.k*2.9})},screen(B,N){let H=Ye(B,.028575,N).project(i);return{x:(H.x+1)/2,y:(1-H.y)/2}},view(B,N,H,I){let G=new Qt().lookAt(B,N,H),A=new Yn().setFromRotationMatrix(G);I>=1?(i.position.copy(B),i.quaternion.copy(A)):(i.position.lerp(B,I),i.quaternion.slerp(A,I))},V:Ye},St=_p(e,i,()=>O,1.12,.56,()=>at.dirty?.(),()=>x.get(0)?.position||i.position);return Object.assign(at,{person:St.person,shooter:St.shooter,ready4:St.ready,people:St.step,tags:St.tags,leave:St.leave,men:St.men}),at}var kn=-1.12/2,Ap=1.12/2,Va=n=>n===8?2:n<8?0:1,Ep=["السادة","المخطط"];function Bu(n=Math.random){let t=[1,2,3,4,5,6,7],e=[9,10,11,12,13,14,15],i=c=>{for(let h=c.length-1;h>0;h--){let u=Math.floor(n()*(h+1));[c[h],c[u]]=[c[u],c[h]]}return c};i(t),i(e);let s=Array(15);s[4]=8;let r=n()<.5;s[10]=r?t.pop():e.pop(),s[14]=r?e.pop():t.pop();let a=i([...t,...e]);for(let c=0;c<15;c++)s[c]??=a.pop();let o=[ei(0,kn-.1,0)],l=0;for(let c=0;c<5;c++)for(let h=0;h<=c;h++){let u=Math.PI*n(),f=n()*6;o.push({...ei(s[l++],Ap+c*(.028575*Math.sqrt(3)+1e-4)+(n()-.5)*1e-4,(h-c/2)*(2*.028575+1e-4)+(n()-.5)*1e-4),q:[Math.sin(u/2)*Math.cos(f),0,Math.sin(u/2)*Math.sin(f),Math.cos(u/2)]})}return o}var $r=(n,t,e=0,i=[0,0])=>({cfg:n,teams:t,score:i,team:e,start:e,who:[0,0],grp:null,brk:!0,hand:2,over:null,b:Bu(),n:0}),ri=n=>n.teams[n.team][n.who[n.team]%n.teams[n.team].length],Ha=(n,t=n.team)=>n.grp===null?null:t===0?n.grp:1-n.grp,Ga=(n,t)=>{let e=Ha(n,t);return e===null?null:n.b.filter(i=>i.id&&!i.out&&Va(i.id)===e).length},ms=(n,t)=>{if(!t)return!1;let e=Ha(n);return e===null?n.brk||Va(t)!==2:Ga(n,n.team)?Va(t)===e:t===8},Ji=(n,t,e)=>Il(n.b,t,e)&&(n.hand!==2||t<=kn+1e-6),pM=(n,t,e)=>{let i=n.find(a=>a.id===t);i.out=0,i.q=[0,0,0,1],i.z=0;let s=a=>n.every(o=>o===i||o.out||(o.x-a)**2+o.z**2>=4.02*.028575*.028575),r=e;for(;!s(r)&&r<1.12-.028575;)r+=.002;if(!s(r))for(r=e;!s(r)&&r>-1.12+.028575;)r-=.002;i.x=r},Bl=n=>!n.brk&&n.grp!==null&&Ga(n,n.team)===0;function Wa(n,t,e){let i=structuredClone(n),s={left:Ga(n,n.team),g:Ha(n)},r=t.potted.map(f=>f.id),a=[];i.n++,i.b=t.balls.map(f=>({...f})),i.hand=0;let o=r.includes(0),l=r.includes(8),c=r.filter(f=>f&&f!==8),h="";o?h="طاحت البيضا":t.first===null?h="البيضا ما لمست أي كورة":ms(n,t.first)||(h=s.g===null?"ضرب السودا أول":s.left?`ضرب كورة مو من ${Ep[s.g]}`:"لازم يضرب السودا أول");let u=!1;if(n.brk)i.brk=!1,l&&(pM(i.b,8,Ap),a.push("السودا طاحت بالكسرة ورجعت مكانها")),u=!h&&r.length>0,h&&(i.hand=2);else{if(l){let f=s.g!==null&&s.left===0,d=t.potted.find(g=>g.id===8).p===e,x=!h&&f&&d;return i.over=x?n.team:1-n.team,i.why=x?"نزّل السودا بالجيب اللي اختاره":f?h?`السودا طاحت مع فاول: ${h}`:"السودا طاحت بجيب غير اللي اختاره":"السودا طاحت قبل وقتها",i.score[i.over]++,i.foul="",{S:i,foul:"",msg:a,pot:r}}if(!h&&s.g===null&&c.length){let f=Va(c[0]);i.grp=n.team===0?f:1-f,a.push(`${Ep[f]} له`),u=!0,i.set=!0}else!h&&s.g!==null&&(u=c.some(f=>Va(f)===s.g));h&&(i.hand=1)}if(o){let f=i.b.find(d=>d.id===0);f.out=0,f.q=[0,0,0,1],mM(i)}return u||(i.who[n.team]++,i.team=1-n.team),i.foul=h,{S:i,foul:h,msg:a,pot:r,keep:u}}function mM(n){let t=n.b.find(e=>e.id===0);for(let e=kn-.1;e>-1.12+.028575;e-=.03)for(let i of[0,.1,-.1,.25,-.25])if(Ji(n,e,i)){t.x=e,t.z=i;return}}var ku=n=>{let t=structuredClone(n);return t.n++,t.who[n.team]++,t.team=1-n.team,t.hand=n.brk?2:1,t.foul="خلص وقته",t};var Vu={easy:.036,mid:.0095,hard:.0022},gM={easy:8,mid:22,hard:60},Rp=(n,t,e,i,s,r)=>{let a=i-t,o=s-e,l=a*a+o*o;return n.every(c=>{if(c.out||r.includes(c.id))return!0;let h=Math.max(0,Math.min(1,((c.x-t)*a+(c.z-e)*o)/l));return Math.hypot(c.x-t-h*a,c.z-e-h*o)>2*.028575*.99})},Hu=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());function kl(n,t,e){let i=Zi(n.cfg.pocket),s=[];for(let r of n.b)if(!(r.out||!ms(n,r.id)))for(let a of i.pockets){let o=a.mx-r.x,l=a.mz-r.z,c=Math.hypot(o,l)||1e-6,h=r.x-o/c*2*.028575,u=r.z-l/c*2*.028575;if(Math.abs(h)>1.12-.028575||Math.abs(u)>.56-.028575)continue;let f=h-t,d=u-e,x=Math.hypot(f,d)||1e-6,g=Math.acos(Math.max(-1,Math.min(1,(f*o+d*l)/(x*c))));if(g>1.25)continue;let p=a.x===0?Math.abs(l)/c:1;p<.55||!Rp(n.b,r.x,r.z,a.mx,a.mz,[r.id,0])||!Rp(n.b,t,e,h,u,[r.id,0])||s.push({ang:Math.atan2(d,f),id:r.id,k:i.pockets.indexOf(a),px:o,pz:l,pd:c,cd:x,cut:g,ease:Math.cos(g)*p/((.35+c)*(.45+x))})}return s.sort((r,a)=>a.ease-r.ease)}var xM=(n,t,e,i,s)=>{let r=Math.atan2(e.pz,e.px),a=e.ang;for(let o=0;o<2;o++){let l=$s([ei(0,n.x,n.z),ei(1,t.x,t.z)],{s:qs(a,i,0,s)},"normal",{fast:1,stop:1,max:3});if(l.dir===null||l.dir===void 0)return e.ang;r-=Math.atan2(Math.sin(l.dir-Math.atan2(e.pz,e.px)),Math.cos(l.dir-Math.atan2(e.pz,e.px))),a=Math.atan2(t.z-Math.sin(r)*2*.028575-n.z,t.x-Math.cos(r)*2*.028575-n.x)}return a},vM=n=>Math.min(5.5,1.05+1.15*Math.sqrt(n.cd*.5+n.pd)/Math.max(.35,Math.cos(n.cut)));async function Gu(n,t){let e=()=>new Promise(g=>setTimeout(g,0)),i=n.b.find(g=>g.id===0),s=null;if(n.brk){let g=(Math.random()-.5)*.3;Ji(n,kn-.06,g)&&(s={x:kn-.06,z:g});let p=s||i,m=n.b.filter(_=>_.id).reduce((_,M)=>M.x<_.x?M:_);return{place:s,shot:{ang:Math.atan2(m.z-p.z,m.x-p.x)+Hu()*Vu[t]*.3,v:t==="easy"?7.4:10+Math.random()*.9,a:0,b:0,el:0}}}if(n.hand){let g=-1,p=Zi(n.cfg.pocket);for(let m of n.b)if(!m.out&&ms(n,m.id))for(let _ of p.pockets)for(let M of[.2,.32,.5])for(let v of[0,.3,-.3]){let T=Math.atan2(_.mz-m.z,_.mx-m.x)+v,E=m.x-Math.cos(T)*M,C=m.z-Math.sin(T)*M;if(!Ji(n,E,C))continue;let L=kl(n,E,C)[0];L&&L.ease>g&&(g=L.ease,s={x:E,z:C})}s&&(n=structuredClone(n),Object.assign(n.b.find(m=>m.id===0),s))}let r=n.b.find(g=>g.id===0),a=kl(n,r.x,r.z).slice(0,t==="hard"?9:t==="mid"?5:3),o=n.b.map(({id:g,x:p,z:m,out:_})=>({id:g,x:p,z:m,out:_})),l=()=>{let g=n.b.find(m=>m.id===8),p=Zi(n.cfg.pocket).pockets;return p.reduce((m,_,M)=>Math.hypot(_.x-g.x,_.z-g.z)<Math.hypot(p[m].x-g.x,p[m].z-g.z)?M:m,0)},c=null,h=0,u=Bl(n),f=async(g,p)=>{let m=$s(o,g,n.cfg.pocket,{fast:1,max:16});u&&g.k==null&&(g.k=m.potted.find(v=>v.id===8)?.p??l());let _=Wa({...n,hand:0},m,g.k),M=0;if(_.S.over!==null)M=_.S.over===n.team?1e3:-1e3;else if(_.foul)M=-60;else if(_.keep){let v=_.S.b.find(E=>E.id===0),T=kl(_.S,v.x,v.z)[0];M=60+p*14+(T?Math.min(3,T.ease)*(t==="hard"?16:5):-10)}else{let v=_.S.b.find(E=>E.id===0),T=kl(_.S,v.x,v.z)[0];M=T?-Math.min(3,T.ease)*8:8}(!c||M>c.v)&&(c={v:M,shot:g}),++h%2===0&&await e()},d=gM[t];for(let g of a)for(let p of[1,1.35,.85])for(let m of t==="easy"?[0]:[0,.35,-.35])if(h<d){let _=vM(g)*p;await f({ang:xM(r,n.b.find(M=>M.id===g.id),g,_,m),v:_,a:0,b:m,el:0,k:g.k},g.ease)}if(!c||c.v<0){h=0;let g=n.b.filter(p=>!p.out&&ms(n,p.id));for(let p of g)await f({ang:Math.atan2(p.z-r.z,p.x-r.x)+(Math.random()-.5)*.04,v:1.8,a:0,b:0,el:0},0);for(let p=0;p<70&&(c.v<0||p<12);p++)await f({ang:Math.random()*6.2832,v:1.6+Math.random()*2,a:0,b:0,el:0},0)}let x={...c.shot};return x.ang+=Hu()*Vu[t],x.v*=1+Hu()*Vu[t]*3,{place:s,shot:x}}var je=null,Vl=null,ai={off:!1},tr=()=>{try{if(je||=new(window.AudioContext||window.webkitAudioContext),je.state!=="running"&&je.resume(),!Vl){Vl=je.createBuffer(1,je.sampleRate*.4,je.sampleRate);let n=Vl.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}}catch{je=null}},Xa=(n,t,e,i,s="bandpass")=>{let r=je.createBufferSource(),a=je.createBiquadFilter(),o=je.createGain(),l=je.currentTime;r.buffer=Vl,a.type=s,a.frequency.value=n,a.Q.value=t,o.gain.setValueAtTime(i,l),o.gain.exponentialRampToValueAtTime(1e-4,l+e),r.connect(a).connect(o).connect(je.destination),r.start(l,Math.random()*.1,e+.02)},Yr=(n,t,e,i=n)=>{let s=je.createOscillator(),r=je.createGain(),a=je.currentTime;s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(i,a+t),r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(1e-4,a+t),s.connect(r).connect(je.destination),s.start(a),s.stop(a+t+.02)},Cp=0,Ip=0;function _i(n,t=1){if(ai.off||!je||je.state!=="running")return;let e=je.currentTime;if(e-Cp>.02&&(Cp=e,Ip=0),!(++Ip>4))if(n==="ball"){let i=Math.min(1,t/4)**.7;Xa(2600+900*i,3,.035,.9*i),Yr(1900,.03,.22*i,1500)}else if(n==="rail"){let i=Math.min(1,t/5);Xa(260,.8,.11,.9*i,"lowpass")}else if(n==="pot")Xa(420,1,.2,.7),Yr(150,.16,.35,70),setTimeout(()=>je&&!ai.off&&Xa(900,2,.06,.3),170);else if(n==="cue"){let i=.25+Math.min(1,t/7)*.7;Xa(1300,1.5,.045,i),Yr(320,.05,.3*i,180)}else n==="turn"?Yr(520,.09,.09):n==="tick"?Yr(880,.05,.08):n==="win"&&[523,659,784].forEach((i,s)=>setTimeout(()=>je&&!ai.off&&Yr(i,.3,.12),s*130))}var Lp=new URLSearchParams(location.search),Hl=["localhost","127.0.0.1"].includes(location.hostname)?Lp.get("ps"):null,Dp="bilyardo-ksa-",Up=()=>{if(!Hl)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[n,t]=Hl.split(":");return{host:n,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},Pp=null,Np=()=>Pp||=new Promise((n,t)=>{if(window.Peer)return n();let e=document.createElement("script");e.src="vendor/peerjs.min.js",e.onload=n,e.onerror=()=>{Pp=null,t()},document.head.append(e)}),Wu=n=>location.origin+location.pathname+"?r="+n+(Hl?"&ps="+Hl:""),qa=(Lp.get("r")||"").replace(/\D/g,"").slice(0,5),Gl=n=>{let t=3735928559,e=1103547991;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function zp({room:n,onHi:t,onMsg:e,onDrop:i,onNet:s}){let r=new Map,a=null,o=!1,l=()=>{o||Np().then(()=>{o||(a=new window.Peer(Dp+n,Up()),a.on("open",()=>s("")),a.on("connection",u=>{r.set(u,{id:null,at:Date.now()});let f=()=>{let d=r.get(u);r.delete(u),d?.id&&![...r.values()].some(x=>x.id===d.id)&&i(d.id)};u.on("data",d=>{let x=r.get(u);if(!(!x||!d||typeof d!="object")&&(x.at=Date.now(),d.t!=="p"))if(d.t==="hi"){let g=String(d.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(g))return;let p=Gl(g);d.id=p;let m=t(p,d);if(m){u.send({t:"no",m});return}for(let[_,M]of[...r])_!==u&&M.id===p&&r.delete(_);x.id=p,e(p,d)}else if(d.t==="bye"){let g=x.id;x.id=null,g&&i(g,1)}else x.id&&e(x.id,d)}),u.on("close",f),u.on("error",f)}),a.on("disconnected",()=>setTimeout(()=>{try{a.destroyed||a.reconnect()}catch{}},1500)),a.on("error",u=>{if(u.type==="unavailable-id"){s("نجهز الغرفة…");try{a.destroy()}catch{}setTimeout(l,3e3)}else u.type!=="peer-unavailable"&&s("النت ضعيف، نحاول نرجع…")}))}).catch(()=>{s("النت ضعيف، نحاول نرجع…"),setTimeout(l,3e3)})};l();let c=(u,f)=>{try{u.open&&u.send(f)}catch{}},h=setInterval(()=>{for(let[u,f]of[...r])if(Date.now()-f.at>15e3){r.delete(u);try{u.close()}catch{}f.id&&![...r.values()].some(d=>d.id===f.id)&&i(f.id)}else c(u,{t:"p"})},4e3);return{to:(u,f)=>{for(let[d,x]of r)x.id===u&&c(d,f)},all:(u,f)=>{for(let[d,x]of r)x.id&&x.id!==f&&c(d,u)},close(){for(let u of r.keys())c(u,{t:"end"});o=!0,clearInterval(h),setTimeout(()=>{try{a.destroy()}catch{}},400)}}}function Fp({room:n,hello:t,onMsg:e,onNet:i,onEnd:s}){let r=null,a=null,o=0,l=null,c=!1,h=0,u=(m=2500)=>{if(!c){if(l){if(m)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let _=a;a=null;try{_&&_.close()}catch{}if(h||!m)try{r&&r.destroy()}catch{}x()},m)}},f=()=>{h++,o=Date.now(),i(h>1?"لقينا الغرفة، بس ما وصلنا لها. تأكدوا إن الغرفة مفتوحة عند صاحبها، وادخلوا كلكم على نفس الواي فاي. نحاول لحالنا…":"الاتصال بطيء، نحاول مرة ثانية…"),u()},d=m=>{if(!c){c=!0,clearInterval(g);try{r.destroy()}catch{}s(m)}},x=()=>{c||Np().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(Up()),r.on("error",_=>{i(_.type==="peer-unavailable"?"ما لقينا الغرفة. تأكد من الرمز وإنها مفتوحة.":"النت ضعيف، نحاول مرة ثانية…"),u()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let m=()=>{let _=r.connect(Dp+n,{reliable:!0,serialization:"json"});if(!_)return u();a=_,o=Date.now(),_.on("open",()=>{_.was=1,h=0,o=Date.now(),i(""),_.send({t:"hi",...t()})}),_.on("data",M=>{if(o=Date.now(),!(!M||M.t==="p")){if(M.t==="no")return d(M.m);if(M.t==="end")return d("صاحب الغرفة قفلها.");e(M)}}),_.on("close",()=>{a===_&&!c&&!l&&(_.was&&i("انقطع الاتصال، نرجع نتصل…"),u())}),_.on("error",()=>{a===_&&!c&&!l&&!_.was&&f()})};r.open?m():r.once("open",m)}).catch(()=>{i("النت ضعيف، نحاول مرة ثانية…"),u()})},g=setInterval(()=>{try{a?.open&&a.send({t:"p"})}catch{}if(a&&!a.open&&!a.was&&!l&&o&&Date.now()-o>11e3)return f();o&&Date.now()-o>14e3&&(o=Date.now(),i("انقطع الاتصال، نرجع نتصل…"),u())},4e3),p=()=>{!c&&!document.hidden&&!a?.open&&Date.now()-o>1500&&u(0)};return addEventListener("online",p),document.addEventListener("visibilitychange",p),i("ندخلك الغرفة…"),x(),{send:m=>{try{if(a?.open)return a.send(m),!0}catch{}return!1},close(){try{a?.open&&a.send({t:"bye"})}catch{}setTimeout(()=>d(""),200)}}}var tn=n=>document.getElementById(n),gs=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ee={get(n,t){try{return JSON.parse(localStorage.getItem("bl-"+n))??t}catch{return t}},set(n,t){try{t==null?localStorage.removeItem("bl-"+n):localStorage.setItem("bl-"+n,JSON.stringify(t))}catch{}}},yM=n=>String(n).replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)),ve=(n,t,e)=>Math.min(e,Math.max(t,n)),rf=n=>structuredClone(n),An=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,Ze={menu:An('<path d="M5 7h14M5 12h14M5 17h9"/>'),back:An('<path d="M9 5l7 7-7 7"/>'),top:An('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 12h10" opacity=".5"/>'),eye:An('<path d="M3 17L21 7M3 17l3-5M21 7l-6 0"/>'),rep:An('<path d="M4 12a8 8 0 108-8H7M10 1L7 4l3 3"/>'),play:An('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'),stop:An('<path d="M8 5v14M16 5v14"/>'),hand:An('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),down:An('<path d="M12 5v13M6 13l6 6 6-6"/>'),on:An('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>'),off:An('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/>'),cpu:An('<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M10 11v2M14 11v2M12 3v3M3 12h3M18 12h3"/>'),two:An('<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19q1-5 5-5t5 5M13 15q6-3 8 4"/>'),key:An('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4"/>'),free:An('<path d="M4 20L17 7M17 7l3-3M14 4l6 6"/>')},MM={place:"yard",cloth:"green",pocket:"normal",aim:"short",clock:0,race:1},rn={...MM,...Ee.get("cfg",{})},ja=Ee.get("level","mid"),jr=Ee.get("cnt",2),Li=Ee.get("names",[]),Qa=Ee.get("me",""),Ki=[0,1,2,3].map(n=>js(Ee.get("looks",[])[n],n)),Qr=0,af=0;Qa||(Qa="p-"+Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(36)).join("").slice(0,18).padEnd(12,"0"),Ee.set("me",Qa));var ys=Gl(Qa);ai.off=!!Ee.get("mute",0);var ir=Ee.get("mir",1),bM={place:{yard:"المجلس",hall:"الصالة"},cloth:{green:"أخضر",blue:"أزرق",wine:"عنابي",camel:"وبري"},pocket:{wide:"واسعة",normal:"عادية",tight:"ضيقة"},aim:{long:"طويل",short:"قصير",none:"بدون"},clock:{0:"مفتوح",30:"٣٠ ثانية",45:"٤٥ ثانية",60:"٦٠ ثانية"},race:{1:"شوط واحد",2:"شوطين",3:"٣ أشواط",5:"٥ أشواط"},level:{easy:"سهل",mid:"وسط",hard:"صعب"},cnt:{2:"اثنين",4:"أربعة، فريقين"}},Op={cue:"خلف العصا",full:"الطاولة كاملة",top:"من فوق"},yt=Tp(tn("cv"));yt.dirty=()=>{to=performance.now()};yt.mirror(ir);var W=null,vt="menu",pt={ang:0,a:0,b:0,el:0,p:0,k:null},pn=!1,xs=Ee.get("tilt",.34),li=innerWidth<innerHeight?0:-Math.PI/2,xn=!1,no=!1,bi=Ee.get("pv","cue"),Nt={on:!1,x:0,h:.85,z:0,y:0,p:0},io=0,$a=0,ci=innerHeight;var ye=null,Jt=null,to=0,SM=!1,ta=0,kt=null,Ni=null,yi=null,tc="",Sn={a:.6,p:.5,d:2.4},Ot=null,Qe=!1,wM=!0,Fe=null,_s=0,Bp=Ee.get("tip",0),de=()=>{to=performance.now()},kp=()=>W.S,Oe=()=>W.S.b.find(n=>n.id===0),Le=()=>!!W&&(W.mode==="free"||W.mode==="local"||W.mode==="ai"&&kp().team===0||W.mode==="net"&&ri(kp())?.id===ys),rc=(n=pt.ang)=>Math.max(pt.el,Ru(W.S.b,Oe(),n,pt.a,pt.b)),Ms=()=>!!W&&W.mode!=="free"&&W.S.over===null&&Bl(W.S),Yl=n=>W.S.teams[n].map(t=>t.n).join(" و"),Vp=0,Ge=(n,t=0,e=0)=>{let i=tn("toast");if(!n){i.className="";return}i.textContent=n,i.className="on"+(t?" foul":""),clearTimeout(Vp),Vp=setTimeout(()=>i.className="",e||2200+n.length*35)},jp=()=>{!W||W.mode==="free"||W.mode==="net"&&!kt||Ee.set("save",W.S.over!==null&&of()?null:{t:Date.now(),mode:W.mode,S:{...W.S},level:W.level,room:kt?.room,pl:kt?.pl})},of=()=>W&&W.S.over!==null&&Math.max(...W.S.score)>=W.S.cfg.race,Mi=(n,t,e=bM[n])=>`<div class="seg" role="group" style="--n:${Object.keys(e).length}">${Object.keys(e).map(i=>`<button data-a="opt" data-k="${n}" data-v="${i}" aria-pressed="${String(t)===i}">${n==="cloth"?`<i class="sw" style="--k:${ps(Xr[i])}"></i>`:""}${e[i]}</button>`).join("")}</div>`,Ya=(n,t="menu")=>`<div class="top"><button class="sq" data-a="${t}" aria-label="رجوع">${Ze.back}</button><h2>${n}</h2></div>`,TM=(n,t)=>({stripe:{16777215:5909040,16758944:7023132,10469631:2894408},jacket:{16777215:4608063,16767400:6048300,10335456:3096402},suit:{16777215:2829360,9414360:1845056,14201994:3812384}})[n]?.[t]??t,Wl=(n,t,e,i,s,r)=>`<li><button data-a="${n}"><span class="ico${e?" s":""}" style="--k:${t}"><i>${i}</i></span><span><b>${s}</b><small>${r}</small></span></button></li>`,Zr=(n,t,e)=>`<input type="text" data-n="${n}" maxlength="16" autocomplete="off" aria-label="${t}" placeholder="${t}" value="${gs(e||"")}">`,Hp=()=>`<h3>المكان</h3>${Mi("place",rn.place)}<h3>لون القماش</h3>${Mi("cloth",rn.cloth)}<h3>الجيوب</h3>${Mi("pocket",rn.pocket)}<h3>خط التصويب</h3>${Mi("aim",rn.aim)}`,Xu=()=>`<h3>وقت الضربة</h3>${Mi("clock",rn.clock)}<h3>الفوز بـ</h3>${Mi("race",rn.race)}`,te="menu",qu=null,Xl=["",""],EM=n=>Xl[0]===n?Xl[1]:(qu||=new Promise((t,e)=>{let i=document.createElement("script");i.src="vendor/qrcode.js",i.onload=t,i.onerror=e,document.head.append(i)}),qu.then(()=>{if(Xl[0]===n)return;let t=window.qrcode(0,"M");t.addData(Wu(n)),t.make();let e=t.getModuleCount(),i="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);Xl=[n,`<div class="qr"><svg viewBox="-2 -2 ${e+4} ${e+4}" role="img" aria-label="باركود الغرفة"><path d="${i}"/></svg></div><p class="wait qrt">خويك يصوّر الباركود ويدخل</p>`],te==="lobby"&&xe()}).catch(()=>{qu=null}),""),AM=()=>{let n=bi==="top"?{x:innerWidth<innerHeight?1:0,z:-.001}:{x:Math.cos(pt.ang),z:Math.sin(pt.ang)},t=Math.abs(n.x)>=Math.abs(n.z)?n.x>0?0:2:n.z>0?1:3,e=(o,l)=>[[l,-o],[-o,-l],[-l,o],[o,l]][t],i=t%2===0,s=i?.56:1.12,r=i?1.12:.56,a=Zi(W.S.cfg.pocket).pockets;return`<div class="plan" style="aspect-ratio:${(s+.16)/(r+.16)};--w:${i?"min(210px,56vw,34dvh)":"100%"}">${W.S.b.filter(o=>!o.out).map(o=>{let[l,c]=e(o.x,o.z);return`<i class="${o.id>8?"s":""}" style="left:${50+l/(s+.16)*50}%;top:${50+c/(r+.16)*50}%;--k:${ps(qr[o.id>8?o.id-8:o.id])};width:${.028575/(s+.16)*130}%"></i>`}).join("")}${a.map((o,l)=>{let[c,h]=e(Math.sign(o.x)*1.12,Math.sign(o.z)*.56);return`<button data-a="pick" data-v="${l}" aria-pressed="${pt.k===l}" aria-label="جيب ${Bn(l+1)}" style="left:${50+c/(s+.16)*50}%;top:${50+h/(r+.16)*50}%"></button>`}).join("")}</div>`},RM={menu:()=>{let n=Ee.get("save",null);return`<div class="menu"><h1>بلياردو</h1>${n&&n.S&&Date.now()-n.t<24*36e5?`<button class="pri wide" data-a="resume">كمّل لعبتك${n.S.cfg.race>1?`، ${Bn(n.S.score.join(" - "))}`:""}</button>`:""}<ul class="modes">${Wl("ai","#e9b01e",0,Ze.cpu,"ضد الكمبيوتر","سهل أو وسط أو صعب")}${Wl("local","#1f4fa8",1,Ze.two,"مع الربع","اثنين أو أربعة، كل واحد بدوره")}${Wl("room","#c9302c",0,Ze.key,"غرفة برمز","يدخلون عليك من أي مكان")}${Wl("free","#1c7a48",1,Ze.free,"تمرين حر","رتّب الكور وعيد الضربة لين تضبط")}</ul><div class="foot"><button data-a="wear">لبسك</button><button data-a="look">الطاولة</button><button class="sq" style="flex:none" data-a="mute" aria-label="الصوت" aria-pressed="${!ai.off}">${ai.off?Ze.off:Ze.on}</button></div></div>`},wear:()=>{let n=Ki[Qr],t=Wr[n.o],e=(i,s,r,a)=>`<div class="pal">${s.map((o,l)=>`<button data-a="dress" data-k="${i}" data-v="${l}" aria-pressed="${n[i]===l}" aria-label="${a} ${Bn(l+1)}"><i style="--k:${r(o)}"></i></button>`).join("")}</div>`;return`<div class="sheet wear">${Ya("اللبس")}<div class="seg" style="--n:4">${["أنت","لاعب ٢","لاعب ٣","لاعب ٤"].map((i,s)=>`<button data-a="who" data-k="who" data-v="${s}" aria-pressed="${Qr===s}">${i}</button>`).join("")}</div><h3>اللبس</h3><div class="seg" style="--n:3">${Object.entries(Wr).map(([i,s])=>`<button data-a="dress" data-k="o" data-v="${i}" aria-pressed="${n.o===i}">${s.n}</button>`).join("")}</div><h3>${t.cn?"الشماغ":"اللون"}</h3>${t.cn?`<div class="seg" style="--n:2">${t.cn.map((i,s)=>`<button data-a="dress" data-k="c" data-v="${s}" aria-pressed="${n.c===s}">${i}</button>`).join("")}</div>`:e("c",t.c,i=>ps(TM(n.o,i)),"لون")}${t.cn?"":`<h3>الشعر</h3><div class="seg" style="--n:3">${Object.entries(Uu).map(([i,s])=>`<button data-a="dress" data-k="h" data-v="${i}" aria-pressed="${n.h===i}">${s}</button>`).join("")}</div>`}<h3>اللحية</h3><div class="seg" style="--n:2">${["بدون","بلحية"].map((i,s)=>`<button data-a="dress" data-k="b" data-v="${s}" aria-pressed="${n.b===s}">${i}</button>`).join("")}</div><h3>البشرة</h3>${e("s",vp,ps,"بشرة")}<p class="wait" style="padding:14px 0 0">لاعب ٢ و٣ و٤ لـ«مع الربع». بالغرفة كل واحد يلبس من عنده.</p></div>`},look:()=>`<div class="sheet">${Ya("الطاولة والمكان")}${Hp()}<div class="go"><button class="pri wide" data-a="menu">تمام</button></div></div>`,ai:()=>`<div class="sheet">${Ya("ضد الكمبيوتر")}<h3>مستواه</h3>${Mi("level",ja)}${Xu()}<h3>خط التصويب</h3>${Mi("aim",rn.aim)}<h3>اسمك</h3>${Zr(0,"اسمك",Li[0])}<div class="go"><button class="pri wide" data-a="startai">ابدأ</button></div></div>`,local:()=>`<div class="sheet">${Ya("مع الربع")}<h3>كم لاعب؟</h3>${Mi("cnt",jr)}<h3>${jr==4?"الفريق الأول":"الأسماء"}</h3><div class="two">${Zr(0,"لاعب ١",Li[0])}${Zr(1,"لاعب ٢",Li[1])}</div>${jr==4?`<h3>الفريق الثاني</h3><div class="two">${Zr(2,"لاعب ٣",Li[2])}${Zr(3,"لاعب ٤",Li[3])}</div>`:""}${Xu()}<h3>خط التصويب</h3>${Mi("aim",rn.aim)}<div class="go"><button class="pri wide" data-a="startlocal">ابدأ</button></div></div>`,room:()=>`<div class="sheet">${Ya("غرفة برمز")}<h3>اسمك</h3>${Zr(0,"اسمك",Li[0])}<h3>عندك رمز؟</h3><div class="two" style="grid-template-columns:1fr auto"><input type="text" id="code" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="رمز الغرفة" placeholder="٥ أرقام" value="${Bn(qa)}"><button class="${qa?"pri":""}" data-a="join">ادخل</button></div>${qa?"":'<h3>أو افتح غرفتك</h3><button class="pri wide" data-a="open">افتح غرفة</button>'}</div>`,lobby:()=>{let n=!!kt,t=yi?.pl||[];return`<div class="sheet"><div class="top"><button class="sq" data-a="leave" aria-label="اطلع">${Ze.back}</button><h2>الغرفة</h2></div>${yi?`<p class="code" dir="ltr">${Bn(yi.room)}</p>`:""}${tc?`<p class="wait" style="text-align:center">${gs(tc)}</p>`:""}${n&&yi?`${EM(yi.room)}<button class="wide" data-a="share">أرسل رابط الغرفة</button>`:""}<h3>اللي بالغرفة</h3><ul class="pls">${t.map((e,i)=>`<li>${gs(e.n)}<span>${e.on?t.length>2?i%2?"الفريق الثاني":"الفريق الأول":"":"طلع"}</span></li>`).join("")}</ul>${n?`${Xu()}${Hp()}<div class="go">${t.length<2?"<p>ننتظر واحد يدخل على الأقل، ولين أربعة.</p>":""}<button class="pri wide" data-a="startnet" ${t.filter(e=>e.on).length<2?"disabled":""}>ابدأ</button></div>`:yi?'<div class="go"><p>صاحب الغرفة يبدأ اللعبة.</p></div>':""}</div>`},pause:()=>`<div class="sheet"><div class="top"><h2>وقفة</h2></div><div class="stack"><button class="pri" data-a="closeui">كمّل</button>${W.mode==="net"&&!kt?"":`<button data-a="again">${W.mode==="free"?"رص الكور من جديد":"عيد الشوط من أول"}</button>`}${kt&&W.S.over===null&&!Le()?'<button data-a="skip">تخطَّ دور اللي يلعب</button>':""}<button data-a="mute" aria-pressed="${!ai.off}">الصوت: ${ai.off?"مقفل":"شغال"}</button><button data-a="mirror" aria-pressed="${!!ir}">انعكاس الكور: ${ir?"شغال":"مقفل"}</button><button class="quiet" data-a="quit">${W.mode==="net"?kt?"اقفل الغرفة":"اطلع من الغرفة":"القائمة"}</button></div>${W.mode==="net"&&!kt?"":`<h3>خط التصويب</h3>${Mi("aim",W.S.cfg.aim)}`}</div>`,end:()=>{let n=W.S.over,t=of(),e=W.mode!=="net"||kt;return`<div class="sheet end"><p style="margin:0">${t&&W.S.cfg.race>1?"فاز بالمباراة":"فاز بالشوط"}</p><h2>${gs(Yl(n))}</h2><p>${gs(W.S.why)}</p><div class="sc"><small>${gs(Yl(0))}</small>${Bn(W.S.score[0])}<small>-</small>${Bn(W.S.score[1])}<small>${gs(Yl(1))}</small></div><div class="stack" style="margin-top:16px">${e?`<button class="pri" data-a="next">${t?"مباراة جديدة":"الشوط الجاي"}</button>`:"<p>صاحب الغرفة يبدأ الشوط الجاي.</p>"}<button data-a="replay">شوف آخر ضربة</button><button class="quiet" data-a="quit">${W.mode==="net"?"اطلع":"القائمة"}</button></div></div>`},spin:()=>`<div class="sheet spin"><div class="top"><h2>وين تضرب البيضا؟</h2></div><div class="big" id="big" role="application" aria-label="مكان الضربة على البيضا"><i class="pt" id="bp"></i></div><p id="bt"></p><h3>رفع العصا</h3><input type="range" id="el" min="0" max="60" step="1" value="${Math.round(pt.el*57.3)}" aria-label="رفع العصا"><p id="et"></p><div class="foot"><button data-a="mid">بالوسط</button><button class="pri" data-a="closeui">تمام</button></div></div>`,call:()=>`<div class="sheet"><div class="top"><h2>بأي جيب تنزّل السودا؟</h2></div>${AM()}<p class="wait" style="padding:10px 0 0;text-align:center">لو طاحت بجيب ثاني خسرت، ولو طاحت معها البيضا خسرت.</p></div>`,replay:()=>`<div class="sheet rep"><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="وقت الإعادة"><div class="seg">${[["back","خلف الضربة"],["ball","مع البيضا"],["pocket","من الجيب"],["side","من الجنب"],["top","من فوق"]].map(([n,t])=>`<button data-a="cam" data-v="${n}" aria-pressed="${Ot.cam===n}">${t}</button>`).join("")}</div><div class="foot"><button class="sq" style="flex:none" data-a="pp" aria-label="${Ot.on?"وقّف":"شغّل"}">${Ot.on?Ze.stop:Ze.play}</button><button data-a="spd">${{1:"سرعة عادية",.5:"نص السرعة",.25:"ربع السرعة"}[Ot.spd]}</button><button data-a="video" ${Fe&&!Fe.file?"disabled":""}>${Fe?Fe.file?"شارك الفيديو":"نسجل…":"احفظ فيديو"}</button><button class="pri" data-a="endrep" style="min-height:48px;font-size:17px">رجوع</button></div></div>`},xe=()=>{let n=tn("ui"),t=document.activeElement?.dataset?.k,e=document.activeElement?.dataset?.v,i=n.firstChild?.scrollTop,s=n.dataset.s===te;n.innerHTML=te?RM[te]():"",n.dataset.s=te||"",s&&i&&(n.firstChild.scrollTop=i),t&&n.querySelector(`[data-k="${t}"][data-v="${e}"]`)?.focus({preventScroll:!0}),te==="spin"&&lf(),Qp(),de()},bn=n=>{te=n,xe()},CM=n=>{let t=W.S,e=Ha(t,n);return e===null?`<span>${t.brk?"الكسرة":"ما تحدد نوعه"}</span>`:Ga(t,n)?[1,2,3,4,5,6,7].map(s=>{let r=e?s+8:s;return`<i class="dot${e?" s":""}${t.b.find(a=>a.id===r)?.out?" x":""}" style="--k:${ps(qr[s])}"></i>`}).join(""):'<i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i><span>باقي السودا</span>'};function Qp(){let n=tn("hud");if(n.hidden=!W||vt==="menu"||vt==="replay",tn("walk").hidden=n.hidden||!ao()||!!te||Qe,tn("walk").hidden&&(io=0),n.hidden){n.innerHTML="";return}let t=W.S,e=vt==="aim"&&Le(),i=e&&!xn,s=vt==="place"&&Le(),r=W.mode==="free",a=!!te;n.innerHTML=`<div class="bar"><button class="sq" data-a="pause" aria-label="القائمة">${Ze.menu}</button>${r?"":[0,1].map(l=>`<div class="pl${t.team===l&&t.over===null?" on":""}"><div><span>${gs(t.team===l&&t.teams[l].length>1?ri(t).n:Yl(l))}</span>${t.cfg.race>1?`<b>${Bn(t.score[l])}</b>`:""}</div><p>${CM(l)}</p>${t.team===l&&t.cfg.clock&&(vt==="aim"||vt==="place")?'<i class="clk" id="clk"></i>':""}</div>`).join("")}</div>`+(a?"":`<div class="tools">${ye&&(vt==="aim"||vt==="place")?`<button data-a="replay">${Ze.rep}الإعادة</button>`:""}${r&&(e||s)?`${W.prev?'<button data-a="redo">عيد الضربة</button>':""}<button data-a="arr" aria-pressed="${Qe}">${Qe?"خلصت الترتيب":"رتّب الكور"}</button>${Qe&&t.b.some(l=>l.out)?'<button data-a="all">رجّع الطايحة</button>':""}`:""}${e&&t.hand&&!r?`<button data-a="mv">${Ze.hand}حرّك البيضا</button>`:""}${i?`<button data-a="view" aria-label="غيّر المنظور، الحين ${Op[bi]}">${bi==="top"?Ze.top:Ze.eye}${Op[bi]}</button><button class="cueb" data-a="spin" aria-label="وين تضرب البيضا"><i class="pt" id="sp"></i></button>`:""}${i?`<button data-a="rise">${Ze.back}اترك العصا</button>`:""}${i&&Ms()?`<button data-a="call" class="${pt.k==null?"need":""}"><i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i>${pt.k==null?"اختر جيب السودا":"غيّر الجيب"}</button>`:""}${vt==="run"&&W.mode!=="net"?`<button data-a="fast" aria-pressed="${!!Jt?.fast}">${Ze.play}${Jt?.fast?"سرعة عادية":"سرّع"}</button>`:""}${!i&&!Qe?Nt.on||pn?`<button data-a="whole">${Ze.top}الطاولة كاملة</button>`:`<button data-a="above">${Ze.top}من فوق</button>`:""}</div>`+(e&&xn&&!Qe?'<button class="pri mid hold" data-a="grab">امسك البيضا</button>':"")+(s&&!Qe?'<button class="pri mid hold" data-a="ok">تمام هنا</button>':"")+(i?`<div class="pow${pn?" t":""}" id="pow" role="slider" tabindex="0" aria-label="قوة الضربة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><em></em><b>اسحب<br>واترك</b>${Ze.down}<u></u></div>`:""));let o=tn("sp");o&&(o.style.left=50+pt.a*50+"%",o.style.top=50-pt.b*50+"%")}var lf=()=>{let n=tn("bp");if(!n)return;n.style.left=50+pt.a*50+"%",n.style.top=50-pt.b*50+"%";let t=Math.abs(pt.b)<.08?"":pt.b>0?"تكمل قدام":"ترجع ورا",e=Math.abs(pt.a)<.08?"":pt.a>0?"دوران يمين":"دوران يسار";tn("bt").textContent=[t,e].filter(Boolean).join("، ")||"ضربة بالوسط",tn("et").textContent=pt.el>.1?e?"البيضا تلف بمسارها":"ارفعها مع دوران عشان تلف البيضا":"العصا نايمة";let i=tn("sp");i&&(i.style.left=n.style.left,i.style.top=n.style.top)};function er(n,t,e){_s++,e||(e=$r({...rn},t,Math.random()<.5?0:1)),W={mode:n,S:e,level:ja,prev:null},ye=null,Jt=null,Qe=pn=Nt.on=!1,yt.trail(null),Ss(W.S.cfg),te="",zi(!0)}function Ku(){let n=Oe(),t=W.S,e=W.mode==="free"||t.brk?t.b.filter(r=>r.id&&!r.out):t.b.filter(r=>!r.out&&ms(t,r.id));if(!e.length)return;let i=e.filter(r=>Ys(t.b,n.x,n.z,Math.atan2(r.z-n.z,r.x-n.x)).id===r.id),s=(i.length?i:e).reduce((r,a)=>Math.hypot(r.x-n.x,r.z-n.z)<Math.hypot(a.x-n.x,a.z-n.z)?r:a);pt.ang=Math.atan2(s.z-n.z,s.x-n.x)}function zi(n){let t=W.S;if(Object.assign(pt,{a:0,b:0,el:0,p:0,k:null}),oi=null,yt.set(t.b),jp(),SM=!1,Jt=null,t.over!==null){vt="over",yt.cue(0),yt.aim(null),n!==2&&_i("win"),bn("end");return}if(["end","spin","call"].includes(te)&&(te=""),Ku(),ta=t.cfg.clock&&W.mode!=="free"?Date.now()+t.cfg.clock*1e3:0,no=!1,W.mode==="ai"&&t.team===1){vt="think",ta=0;let e=++_s;ju(),xe();let i=Date.now();Gu(rf(t),W.level).then(s=>setTimeout(()=>{if(e!==_s||vt!=="think")return;s.place&&Object.assign(Oe(),s.place),yt.set(W.S.b),Ms()&&s.shot.k!=null&&(pt.k=s.shot.k,Ge("الكمبيوتر اختار جيب السودا.",0,2600));let r=pt.ang,a=Math.atan2(Math.sin(s.shot.ang-r),Math.cos(s.shot.ang-r)),o=0,l=Date.now();Ui={id:"q"+W.S.teams.flat().indexOf(ri(W.S)),ang:s.shot.ang};let h=setInterval(()=>{if(e!==_s||vt!=="think")return Ui=null,clearInterval(h);if(de(),!o&&Date.now()-l<6500&&!yt.ready4(Ui.id))return;o++;let u=Math.min(1,o/22);pt.ang=r+a*(1-(1-u)**3),pt.p=Math.max(0,(o-22)/14)*cf(s.shot.v),de(),o>=36&&(clearInterval(h),ho(s.shot))},28)},Math.max(0,500-Date.now()+i)));return}vt=t.hand===1&&W.mode!=="free"?"place":"aim",xn=vt==="aim"&&Le(),ju(),xe(),Cn(1),Le()&&(!n&&W.mode!=="free"&&_i("turn"),Bp||(Bp=1,Ee.set("tip",1),setTimeout(()=>Ge("المس البيضا وتمسكها. بعدها حرّك إصبعك عشان تصوّب، واسحب القوة لتحت واترك.",0,7500),700)))}var eo=n=>{if(!(vt!=="aim"||!Le())){if(xn=!1,pn=bi==="top",Nt.on=!1,Ms()&&pt.k==null&&(te="call"),n?.id){let t=Oe();pt.ang=Math.atan2(n.z-t.z,n.x-t.x)}_i("turn"),xe(),Cn(1)}},tm=10.6,ec=n=>.12+Math.pow(n,2.2)*tm,cf=n=>ve((n-.12)/tm,0,1)**(1/2.2);function ho(n,t){if(vt==="run")return;vt==="replay"&&uo(!0),n={...n,el:Math.max(n.el||0,Ru(W.S.b,Oe(),n.ang,n.a,n.b))},n={...n,s:n.s||qs(n.ang,n.v,n.a,n.b,n.el)};let e=W.S,i=rf(e.b);_s++;let s=$s(i,n,e.cfg.pocket);if(s.ids=i.map(o=>o.id),s.shot=n,s.start=i,s.cfg=e.cfg,ye=s,Le()&&!xn&&!pn&&ff(),W.mode==="net")for(let o of ac.keys())uf(o);W.prev={b:i,aim:{...pt,ang:n.ang}};let r=Math.max(.05,pt.p*.3),a=Ys(i,Oe().x,Oe().z,n.ang);Jt={mine:Le(),t:-ve(2.2*r/n.v,.1,.3),e:0,pull:r,go:ve((a.d??.05)-.004,.003,a.id==null?.05:.12),res:t||null,c:{...Oe()},end:(s.frames.length-1)/60},W.mode==="net"&&(kt?(Jt.res=Wa(e,s,n.k),kt.net.all({t:"shot",n:e.n,shot:n,b:i,res:Jt.res}),Ee.set("save",{t:Date.now(),mode:"net",S:Jt.res.S,room:kt.room,pl:kt.pl})):t||Ni.net.send({t:"shot",n:e.n,shot:n,x:Oe().x,z:Oe().z})),Jt.t0=Jt.t,vt="run",ta=0,["spin","pause","call"].includes(te)&&(te=""),yt.aim(null),yt.halo(null),xe()}function em(){let n=W.S;if(W.mode==="free"){n.b=ye.balls.map(i=>({...i}));let e=Oe();if(e.out){e.out=0,e.q=[0,0,0,1],n.hand=0;let i=[[kn,0],[kn-.1,0],[kn,.2],[kn,-.2],[kn-.2,.3]].find(s=>Il(n.b,...s))||[0,0];e.x=i[0],e.z=i[1]}return wM&&(yt.trail(null),yt.trail(ye)),zi()}let t=W.mode==="net"?Jt.res:Wa(n,ye,ye.shot.k);t&&nm(t)}function nm(n){let t=ri(W.S);W.S=n.S,Jt=null;let e=W.S.over===null?ri(W.S):null,i=n.msg.map(s=>s.endsWith(" له")?`${t.n} له ${s.slice(0,-3)}`:s);W.S.over===null&&(n.foul?Ge(`فاول على ${t.n}: ${n.foul}. ${e.n} يحط البيضا ${W.S.hand===2?"ورا الخط":"وين ما يبي"}.`,1):i.length?Ge(i.join(". ")):n.keep||Ge(`دور ${e.n}`,0,1500)),zi()}var IM=()=>{let n=ri(W.S).n;W.S=ku(W.S),Ge(`خلص وقت ${n}. دور ${ri(W.S).n}.`,1),kt&&kt.net.all({t:"st",S:W.S,m:`خلص وقت ${n}. دور ${ri(W.S).n}.`}),zi()};function PM(){let n=W.S,t=of(),e=1-n.start,i=$r(n.cfg,n.teams,e,t?[0,0]:n.score);W.S=i,ye=null,W.prev=null,yt.trail(null),kt&&kt.net.all({t:"st",S:i}),te="",zi()}function LM(){ye&&(Ot={back:vt,scr:te,t:0,on:!0,spd:.5,cam:"back",e:0},vt="replay",yt.cue(0),yt.aim(null),yt.halo(null),Ss(ye.cfg),Ge(""),bn("replay"))}function uo(n){if(!Ot)return;im(!0),vt=Ot.back;let t=Ot.scr;Ot=null,yt.set(W.S.b),n?te="":(te=t,xe())}function DM(){if(Fe?.file){let e=Fe.file;if(navigator.canShare?.({files:[e]}))navigator.share({files:[e]}).catch(()=>{});else{let i=document.createElement("a");i.href=URL.createObjectURL(e),i.download=e.name,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),9e3)}return}let n=tn("cv"),t=window.MediaRecorder&&["video/mp4","video/webm;codecs=vp9","video/webm"].find(e=>MediaRecorder.isTypeSupported(e));if(!t||!n.captureStream)return Ge("جهازك ما يدعم حفظ الفيديو من هنا. جرّب تسجيل الشاشة.");try{let e=new MediaRecorder(n.captureStream(60),{mimeType:t,videoBitsPerSecond:9e6}),i=[];Fe={r:e},e.ondataavailable=s=>s.data.size&&i.push(s.data),e.onstop=()=>{if(!Fe||Fe.r!==e)return;if(Fe.drop){Fe=null;return}let s=t.split(";")[0];Fe={r:e,file:new File(i,"بلياردو."+s.split("/")[1],{type:s})},vt==="replay"&&(xe(),Ge("الفيديو جاهز."))},e.start(),Ot.t=-.4,Ot.e=0,Ot.on=!0,xe()}catch{Fe=null,Ge("ما قدرنا نسجل. جرّب تسجيل الشاشة.")}}var im=n=>{if(Fe){if(Fe.file){n&&(Fe=null);return}Fe.drop=n,Fe.r.state!=="inactive"&&Fe.r.stop()}},nc=()=>(Li[0]||"").trim()||"لاعب",sm=n=>{tc=n,te==="lobby"?xe():n&&W&&Ge(n)},Zl=()=>{yi={room:kt.room,pl:kt.pl.map(n=>({n:n.n,on:n.on}))},kt.net.all({t:"lob",lob:yi,cfg:rn}),te==="lobby"&&xe()};function Gp(n){kt={room:n?.room||String(1e4+Math.floor(Math.random()*89999)),pl:n?.pl||[{id:ys,n:nc(),on:!0,k:Ki[0]}]},kt.pl.forEach(e=>e.on=e.id===ys);let t=()=>W?.mode==="net";kt.net=zp({room:kt.room,onNet:sm,onHi(e,i){let s=kt.pl.find(a=>a.id===e);if(!s&&t())return"اللعبة بدأت، انتظرهم يخلصون.";if(!s&&kt.pl.length>=4)return"الغرفة مليانة.";let r=String(i.n||"").trim().slice(0,16)||"لاعب";return s?(s.on=!0,i.k&&(s.k=js(i.k))):kt.pl.push({id:e,k:i.k?js(i.k):void 0,n:kt.pl.some(a=>a.n===r)?r+" "+Bn(kt.pl.length+1):r,on:!0}),""},onMsg(e,i){let s=kt.pl.find(a=>a.id===e);if(!s)return;if(i.t==="hi"){Zl(),t()&&(kt.net.to(e,{t:"st",S:Jt?.res?Jt.res.S:W.S}),Ge(`${s.n} رجع`));return}if(!t())return;let r=["aim","place","replay"].includes(vt)&&ri(W.S)?.id===e&&W.S.over===null;if(i.t==="pos"){let a={...i,id:e};am(a),kt.net.all(a,e);return}i.t==="aim"&&r?(rm(i),kt.net.all(i,e)):i.t==="shot"&&r&&i.n===W.S.n&&UM(i.shot)&&(W.S.hand&&Ji(W.S,+i.x,+i.z)&&Object.assign(Oe(),{x:+i.x,z:+i.z}),pt.p=cf(i.shot.v),pt.ang=i.shot.ang,ho(i.shot))},onDrop(e,i){let s=kt.pl.find(r=>r.id===e);s&&(s.on=!1,yt.leave(e),t()?Ge(i?`${s.n} طلع من اللعبة. تقدر تتخطى دوره من القائمة.`:`${s.n} انقطع اتصاله. ننتظره، أو تخطَّ دوره من القائمة.`,0,5e3):kt.pl=kt.pl.filter(r=>r.id!==e),Zl())}}),te="lobby",vt="menu",Zl(),xe()}var UM=n=>n&&[n.ang,n.v,n.a,n.b,n.el].every(Number.isFinite)&&n.v>0&&n.v<=11.1&&n.a*n.a+n.b*n.b<=.31&&n.el>=0&&n.el<=1.06&&(n.k==null||Number.isInteger(n.k)&&n.k>=0&&n.k<6)&&(delete n.s,!0),rm=n=>{if(!(vt==="replay"||vt==="run"||Le()||![n.g,n.p,n.x,n.z,n.a,n.b,n.e].every(Number.isFinite))){if(no=!!n.s,Object.assign(pt,{ang:n.g,p:ve(n.p,0,1),a:n.a,b:n.b,el:n.e,k:Number.isInteger(n.k)&&n.k>=0&&n.k<6?n.k:null}),W.S.hand){let t=Oe();t.x=ve(n.x,-1.12,1.12),t.z=ve(n.z,-.56,.56),yt.set(W.S.b),vt==="place"&&n.d&&(vt="aim")}de()}};function NM(n){Ni={},yi=null,Ni.net=Fp({room:n,onNet:sm,hello:()=>({id:Qa,n:nc(),k:Ki[0]}),onEnd(t){Ni=null,yi=null,t&&Ge(t,0,5e3),Qu()},onMsg(t){t.t==="lob"?(yi=t.lob,t.cfg&&!W&&Ss({...rn,...t.cfg}),te==="lobby"&&xe()):t.t==="aim"&&W?rm(t):t.t==="pos"?am(t):t.t==="st"&&t.S?(t.m&&Ge(t.m,1),W?(vt==="replay"&&uo(!0),_s++,W.S=t.S,Ss(t.S.cfg),te==="end"&&(te=""),zi(t.S.over!==null?2:0)):er("net",null,t.S)):t.t==="shot"&&W&&(vt==="run"&&Jt&&t.n===W.S.n?(Jt.res=t.res,Jt.done&&em()):t.n===W.S.n?(W.S.b=t.b,pt.p=cf(t.shot.v),pt.ang=t.shot.ang,ho(t.shot,t.res)):(W.S=t.res.S,zi()))}}),te="lobby",vt="menu",xe()}var am=n=>{if(typeof n.id=="string"&&n.id!==ys&&Number.isFinite(n.x)&&Number.isFinite(n.z)){let t=W?.S.teams.flat();(t?t.findIndex(i=>i.id===n.id):-1)>=0&&(ac.set(n.id,n),uf(n.id),de())}},om=n=>{let t=W.S.teams.flat()[n];return W.mode==="net"?t.id===ys?Ki[0]:js(t.k,n):W.mode==="ai"?js({o:"suit",c:0,h:"short04",b:0,s:0}):Ki[zM(n)]},zM=n=>{let t=W.S.teams[0].length;return n<t?t>1?n:0:t>1?n:1},lm=n=>W.mode==="net"?W.S.teams.flat()[n].id:"q"+n,hf=()=>{let n=W.S.teams.flat(),t=ri(W.S);return n.indexOf(t)},ju=()=>{if(W.mode==="net")return;if(W.mode==="free")return yt.leave();let n=W.S.teams.flat(),t=W.mode==="ai"?0:hf();yt.leave("q"+t);let e=0;n.forEach((i,s)=>{if(s===t)return;let[r,a]=pf(li+[.5,-.5,.95][e++],.45);yt.person("q"+s,r,a,i.n,om(s))})},ac=new Map,uf=n=>{let t=ac.get(n),e=W.S.teams.flat(),i=e.findIndex(o=>o.id===n);if(i<0)return;let s=e.filter(o=>o.id!==ys).findIndex(o=>o.id===n),[r,a]=t.r?pf(li+[.5,-.5,.95][s],.42):[ve(t.x,-2.6,2.6),ve(t.z,-2.2,2.2)];yt.person(n,r,a,e[i].n,om(i))},$u=0,Wp="",FM=n=>{if(W?.mode!=="net"||n-$u<160)return;let[t,e]=XM().map(a=>Math.round(a*100)/100),i=!Nt.on&&!(vt==="aim"&&Le()&&!xn)&&!(vt==="run"&&Jt?.mine)?1:0,s=t+","+e+i;if(s===Wp&&n-$u<3e3)return;$u=n,Wp=s;let r={t:"pos",id:ys,x:t,z:e,r:i};kt?kt.net.all(r):Ni?.net.send(r)},Xp=0,Cn=n=>{if(W?.mode!=="net"||!Le())return;let t=performance.now();if(!n&&t-Xp<90)return;Xp=t;let e=Oe(),i={t:"aim",g:pt.ang,p:pt.p,a:pt.a,b:pt.b,e:pt.el,x:e.x,z:e.z,d:vt==="aim"?1:0,s:xn?1:0,k:pt.k};kt?kt.net.all(i):Ni?.net.send(i)};function Qu(){_s++,W=null,vt="menu",Jt=null,ye=null,Ot=null,pn=!1,kt=Ni=null,tc="",yt.cue(0),yt.aim(null),yt.halo(null),yt.trail(null),yt.leave(),cm(),Ss(rn),bn("menu")}var Jl=()=>{yt.person("fit",1.95,-1.25,"",Ki[Qr],af),yt.fitLight(1),de()},OM=()=>{yt.men.has("fit")&&(yt.leave("fit"),yt.fitLight(0))},cm=()=>{let n=Bu(()=>.37);n[0].x=kn,yt.set(n)},so={menu:()=>{OM(),bn("menu")},wear:()=>{af=.35,Jl(),bn("wear")},who(n){Qr=+n.dataset.v,Jl(),xe()},dress(n){let t=n.dataset.k,e=n.dataset.v,i={...Ki[Qr],[t]:t==="o"||t==="h"?e:+e};t==="o"&&(i.c=0),Ki[Qr]=js(i),Ee.set("looks",Ki),Jl(),xe()},look:()=>bn("look"),ai:()=>bn("ai"),local:()=>bn("local"),room:()=>bn("room"),closeui(){te="",xe()},pause:()=>bn("pause"),opt(n){let t=n.dataset.k,e=n.dataset.v;t==="level"?(ja=e,Ee.set("level",e)):t==="cnt"?(jr=+e,Ee.set("cnt",jr)):((t==="clock"||t==="race")&&(e=+e),te==="pause"&&(W.S.cfg={...W.S.cfg,[t]:e},kt&&kt.net.all({t:"st",S:W.S})),rn={...rn,[t]:e},Ee.set("cfg",rn),W||Ss(rn),kt&&!W&&Zl()),xe()},mirror(){ir=ir?0:1,Ee.set("mir",ir),yt.mirror(ir),xe()},mute(){ai.off=!ai.off,Ee.set("mute",ai.off?1:0),xe(),_i("turn")},startai:()=>er("ai",[[{n:nc()==="لاعب"?"أنت":nc()}],[{n:"الكمبيوتر"}]]),startlocal(){let n={},t=e=>{let i=(Li[e]||"").trim()||"لاعب "+Bn(e+1);for(;n[i];)i+=" "+Bn(e+1);return n[i]=1,{n:i}};er("local",jr===4?[[t(0),t(1)],[t(2),t(3)]]:[[t(0)],[t(1)]])},free(){let n=$r({...rn,clock:0,race:1},[[{n:""}],[{n:""}]],0);n.hand=0,er("free",null,n)},resume(){let n=Ee.get("save",null);if(!n)return bn("menu");n=JSON.parse(JSON.stringify(n).replace(/"id":"(p-[a-z0-9]+)"/g,(t,e)=>`"id":"${Gl(e)}"`)),ja=n.level||ja,n.mode==="net"?(Gp(n),er("net",null,n.S)):er(n.mode,null,n.S)},open:()=>Gp(),join(){let n=yM(tn("code").value).replace(/\D/g,"");if(n.length!==5)return Ge("الرمز ٥ أرقام.");NM(n)},share(){let n=Wu(kt.room);navigator.share?navigator.share({title:"بلياردو",text:`تعال نلعب بلياردو. رمز الغرفة ${Bn(kt.room)}`,url:n}).catch(()=>{}):navigator.clipboard?.writeText(n).then(()=>Ge("نسخنا لك الرابط.")).catch(()=>Ge(n))},startnet(){let n=kt.pl.filter(e=>e.on).map(({id:e,n:i,k:s})=>({id:e,n:i,k:s}));if(kt.pl=kt.pl.filter(e=>e.on),n.length<2)return;let t=$r({...rn},[n.filter((e,i)=>i%2===0),n.filter((e,i)=>i%2)],Math.random()<.5?0:1);er("net",null,t),kt.net.all({t:"st",S:t})},leave(){if(kt&&kt.net.close(),Ni){let n=Ni.net;Ni=null,n.close()}Qu()},quit(){W?.mode==="net"?(kt&&Ee.set("save",null),so.leave()):Qu()},again(){if(W.mode==="free")return so.free();let n=W.S;Nt.on=pn=!1,W.S=$r(n.cfg,n.teams,n.start,(n.over!==null,n.score)),ye=null,_s++,kt&&kt.net.all({t:"st",S:W.S}),te="",vt==="replay"&&(Ot=null),zi()},skip(){if(vt==="run")return;let n=ri(W.S).n;W.S=ku(W.S),W.S.hand=0,W.S.foul="",W.S.brk&&(W.S.hand=2),kt.net.all({t:"st",S:W.S}),Ge(`تخطينا دور ${n}`),te="",zi()},next:PM,replay:LM,endrep:()=>uo(),cam(n){Ot.cam=n.dataset.v,Ot.jump=1,xe()},pp(){!Ot.on&&Ot.t>=(ye.frames.length-1)/60&&(Ot.t=0,Ot.e=0),Ot.on=!Ot.on,xe()},spd(){Ot.spd={1:.25,.25:.5,.5:1}[Ot.spd],xe()},video:DM,view(){bi={cue:"full",full:"top",top:"cue"}[bi],Ee.set("pv",bi),pn=bi==="top",xe()},whole(){Nt.on=pn=!1,xe()},above(){Nt.on=!1,pn=!0,xe()},rise(){pn||ff(),xn=!0,pt.p=0,xe(),Cn(1)},fast(){Jt&&(Jt.fast=!Jt.fast),xe()},call:()=>bn("call"),pick(n){gm(+n.dataset.v)},grab(){eo()},spin:()=>bn("spin"),mid(){pt.a=pt.b=pt.el=0,xe(),Cn(1)},mv(){vt="place",xe()},ok(){let n=Oe();if(!Ji(W.S,n.x,n.z))return Ge("ما ينفع هنا، حرّكها شوي.");vt="aim",Ku(),eo()},arr(){Qe=!Qe,vt=Qe?"place":"aim",pn=Qe,Qe||(Ku(),xn=!0),xe()},all(){for(let n of W.S.b)if(n.out){let t=0;do n.x=(Math.random()-.5)*1.8,n.z=(Math.random()-.5)*.9;while(W.S.b.some(e=>e!==n&&!e.out&&Math.hypot(e.x-n.x,e.z-n.z)<2.1*.028575)&&t++<200);n.out=0,n.q||=[0,0,0,1]}yt.set(W.S.b),xe()},redo(){let n=W.prev;W.S.b=rf(n.b),yt.set(W.S.b),Object.assign(pt,n.aim,{p:0}),vt="aim",Qe=!1,eo()}};document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");!t||t.disabled||(tr(),so[t.dataset.a]?.(t))});document.addEventListener("input",n=>{let t=n.target;t.dataset.n!=null?(Li[+t.dataset.n]=t.value.slice(0,16),Ee.set("names",Li)):t.id==="el"?(pt.el=t.value/57.3,lf(),de(),Cn()):t.id==="scrub"&&(Ot.on=!1,Ot.t=t.value/1e3*(ye.frames.length-1)/60,Ot.e=ye.ev.findIndex(e=>e.t>Ot.t),Ot.e<0&&(Ot.e=ye.ev.length),de())});document.addEventListener("change",n=>{n.target.id==="scrub"&&hm()});var hm=()=>{let n=document.querySelector("[data-a=pp]");n&&(n.innerHTML=Ot.on?Ze.stop:Ze.play,n.setAttribute("aria-label",Ot.on?"وقّف":"شغّل"))},bs=tn("cv"),vs=new Map,Di=null,Kr=0,ro=0,ic=0,sr=[],nr="",Kl=0,jl=0,tf=0,ql=0,ao=()=>!pn&&!Qe&&(vt==="aim"&&(xn||!Le())||["place","think","run"].includes(vt)),ff=()=>{let n=yt.cam.position,t=yt.cam.getWorldDirection(yt.V(0,0,0));Object.assign(Nt,{on:!0,x:n.x,h:n.y,z:n.z,y:Math.atan2(t.z,t.x),p:Math.asin(ve(t.y,-1,1))})},oo=()=>{Nt.x=ve(Nt.x,-2.55,2.55),Nt.z=ve(Nt.z,-2.1,2.1),Nt.h=ve(Nt.h,Math.abs(Nt.x)<1.12+.25&&Math.abs(Nt.z)<.56+.25?.24:.1,1.5)},lo=1.12+.17,co=.56+.17,um=n=>{let t=Math.PI/2*n;return[2*co,t,2*lo,t,2*co,t,2*lo,t]},ef=(n,t)=>{let e=um(t),i=e.reduce((f,d)=>f+d);n=(n%i+i)%i;let s=0;for(;s<7&&n>e[s];)n-=e[s++];let r=(s>>1)*Math.PI/2,a=Math.round(Math.cos(r)),o=Math.round(Math.sin(r)),l=s>>1&1?lo:co,c=s>>1&1?co:lo,[h,u]=s&1?[c+t*Math.cos(n/t),l+t*Math.sin(n/t)]:[c+t,n-l];return[h*a-u*o,h*o+u*a]},BM=(n,t,e)=>{let i=um(e),s=i.reduce((o,l)=>o+l),r=0,a=1e9;for(let o=s/64,l=0,c=s;o>.001;l=r-o,c=r+o,o/=8)for(let h=l;h<=c;h+=o){let[u,f]=ef(h,e),d=(u-n)**2+(f-t)**2;d<a&&(a=d,r=h)}return r},fo=n=>{let t=ve(Math.hypot(Math.max(0,Math.abs(Nt.x)-lo),Math.max(0,Math.abs(Nt.z)-co)),.4,1.15),e=BM(Nt.x,Nt.z,t),[i,s]=ef(e,t),[r,a]=ef(e+n*1.35,t),o=Math.min(1,Math.abs(n)*6),l=Math.atan2(-Nt.z,-Nt.x);Nt.x+=r-i+(i-Nt.x)*o,Nt.z+=a-s+(s-Nt.z)*o;let c=Math.atan2(-Nt.z,-Nt.x);Nt.y+=Math.atan2(Math.sin(c-l),Math.cos(c-l)),oo()},fm=n=>{Nt.x+=Math.cos(Nt.y)*n,Nt.z+=Math.sin(Nt.y)*n,oo()},ea=()=>{Nt.on||(ff(),Nt.h>1.5&&(oo(),Nt.y=Math.atan2(-Nt.z,-Nt.x),Nt.p=Math.atan2(-Nt.h,Math.hypot(Nt.x,Nt.z)*.8)),Qp(),Ee.get("tip2",0)||(Ee.set("tip2",1),Ge("اسحب بإصبعك وتلفّت بمكانك، والأسهم تمشّيك.",0,4500)))};for(let n of tn("walk").querySelectorAll("button")){let t=()=>{io=0,de()};n.addEventListener("pointerdown",e=>{tr(),n.setPointerCapture(e.pointerId),ea(),io=+n.dataset.w,de()});for(let e of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(e,t);n.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),e.stopPropagation(),ea(),fo(n.dataset.w*.12),de())})}var sc=n=>[n.clientX/innerWidth*2-1,1-n.clientY/ci*2];bs.addEventListener("pointerdown",n=>{if(tr(),bs.setPointerCapture(n.pointerId),vs.set(n.pointerId,[n.clientX,n.clientY]),vs.size>1?ic=1:(ro=0,ic=0),sr=[],nr="",Kl=jl=0,tf=n.timeStamp,["spin","pause","call"].includes(te)&&(te="",xe()),vt==="place"&&Le()){let t=yt.pick(...sc(n));if(!t)return;let e=Oe();if(Qe&&(e=W.S.b.filter(i=>!i.out).reduce((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)<Math.hypot(s.x-t.x,s.z-t.z)?i:s),Math.hypot(e.x-t.x,e.z-t.z)>.028575*3&&(e=null)),e){let i=Math.hypot(e.x-t.x,e.z-t.z)<.028575*4;if(!i&&!pn&&!Qe){let s=yt.screen(e.x,e.z);if(Math.hypot(s.x*innerWidth-n.clientX,s.y*ci-n.clientY)>46)return}Di={o:e,dx:i?e.x-t.x:0,dz:i?e.z-t.z:0},df(t)}}});var df=n=>{let t=Di.o,e=ve(n.x+Di.dx,-1.12+.028575,W.S.hand===2&&!Qe?kn:1.12-.028575),i=ve(n.z+Di.dz,-.56+.028575,.56-.028575);W.S.b.every(s=>s===t||s.out||(s.x-e)**2+(s.z-i)**2>=4.05*.028575*.028575)&&(t.x=e,t.z=i,yt.set(W.S.b),de(),Cn())};bs.addEventListener("pointermove",n=>{let t=vs.get(n.pointerId);if(!t)return;let e=n.clientX-t[0],i=n.clientY-t[1];if(vs.set(n.pointerId,[n.clientX,n.clientY]),ro+=Math.abs(e)+Math.abs(i),de(),vs.size===2){let[s,r]=[...vs.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Kr&&(vt==="replay"?(Sn.d=ve(Sn.d*Kr/a,.5,2.9),Ot.cam="free"):ao()?(ea(),fm((a-Kr)*.005),fo(-e*.0031),Nt.h+=i*.002,oo()):xs=ve(xs-(a-Kr)*.003,0,1)),Kr=a;return}if(Di){let s=yt.pick(...sc(n));s&&df(s);return}if(te==="wear"){af+=e*.012,Jl();return}if(vt==="replay"){Ot.cam!=="free"&&(HM(),Ot.cam="free",document.querySelectorAll("[data-a=cam]").forEach(s=>s.setAttribute("aria-pressed",!1))),Sn.a-=e*.007,Sn.p=ve(Sn.p+i*.005,.12,1.5);return}if(ao()){ro>8&&(ea(),oo(),Nt.y+=e*.0042,Nt.p=ve(Nt.p-i*.003,-1.4,.6));return}if(vt==="aim"&&Le()){if(pn){let s=yt.screen(Oe().x,Oe().z),r=s.x*innerWidth,a=s.y*ci,o=Math.atan2(n.clientY-a,n.clientX-r),l=Math.atan2(n.clientY-i-a,n.clientX-e-r);Math.hypot(n.clientX-r,n.clientY-a)>24&&(pt.ang+=ve(Math.atan2(Math.sin(o-l),Math.cos(o-l)),-.4,.4))}else{if(Kl+=e,jl+=i,nr==="x")for(sr.push([n.timeStamp,pt.ang,n.clientX]);sr.length>2&&n.timeStamp-sr[1][0]>110;)sr.shift();!nr&&Math.hypot(Kl,jl)>7&&(nr=bi==="cue"&&Math.abs(jl)>Math.abs(Kl)*1.6?"y":"x",ql=0);let s=Math.max(4,n.timeStamp-tf);tf=n.timeStamp,nr==="x"?(ql+=(Math.abs(e)/s-ql)*.35,pt.ang+=e*(7e-4+.0034*Math.min(1,ql/.9)**1.3)):nr==="y"&&(xs=ve(xs+i*.003,0,1),Ee.set("tilt",xs))}Cn()}});var dm=n=>{if(vs.delete(n.pointerId)){if(Kr=0,nr==="x"&&vt==="aim"&&Le()&&!pn&&!vs.size){let t=sr.find(e=>n.timeStamp-e[0]<=110);t&&Math.abs(n.clientX-t[2])<9&&(pt.ang=t[1],de(),Cn(1))}if(sr=[],Di){Di=null,Cn(1);return}if(ro<9&&!ic&&vt==="place"&&Le()&&!Qe){let t=yt.pick(...sc(n));t&&Math.abs(t.x)<1.12+.05&&Math.abs(t.z)<.56+.05&&(Di={o:Oe(),dx:0,dz:0},df(t),Di=null,Cn(1));return}if(ro<9&&!ic&&vt==="aim"&&Le()){let t=yt.pick(...sc(n));if(t&&Ms()){let e=yt.pk.findIndex(i=>Math.hypot(i.x-t.x,i.z-t.z)<.12);if(e>=0)return gm(e)}if(t){let e=Oe(),i=W.S.b.filter(s=>!s.out&&(xn||s.id)).map(s=>[Math.hypot(s.x-t.x,s.z-t.z),s]).sort((s,r)=>s[0]-r[0]).find(s=>s[0]<.028575*(xn?3.2:2.4))?.[1];i&&xn?eo(i):i&&(pt.ang=Math.atan2(i.z-e.z,i.x-e.x),de(),Cn(1))}}}};bs.addEventListener("pointerup",dm);bs.addEventListener("pointercancel",dm);bs.addEventListener("wheel",n=>{vt==="replay"?Sn.d=ve(Sn.d*(1+n.deltaY*.001),.5,2.9):ao()?(ea(),fm(-n.deltaY*.001)):xs=ve(xs+n.deltaY*6e-4,0,1),de()},{passive:!0});var nf=n=>W.S.b.filter(t=>t.id&&!t.out&&t.id!==n.id&&(t.x-n.x)**2+(t.z-n.z)**2<.0225).map(t=>ei(t.id,t.x,t.z)),qp=(n,t,e,i)=>$s([ei(0,n.x,n.z),ei(t.id,t.x,t.z),...nf(t)],{s:qs(e,i,pt.a,pt.b,rc(e))},W.S.cfg.pocket,{max:2.5,stop:1}).dir,oi=null,kM=()=>{if(!Le()||W.S.cfg.aim==="none")return;if(pt.p<=.03){oi&&(pt.ang=oi.ang,oi=null);return}let n=Oe();if(!oi){let s=Ys(W.S.b,n.x,n.z,pt.ang),r=s.id!=null&&W.S.b.find(o=>o.id===s.id),a=r?qp(n,r,pt.ang,ec(.42)):null;oi={ang:pt.ang,o:a===null?null:r,w:a}}if(!oi.o)return;let t=oi.ang,e=ec(pt.p),i=s=>{let r=qp(n,oi.o,s,e);return r===null?null:Math.atan2(Math.sin(r-oi.w),Math.cos(r-oi.w))};for(let s=0;s<2;s++){let r=i(t),a=i(t+5e-4);if(r===null||a===null||a===r)return;t-=ve(r*5e-4/(a-r),-.004,.004)}Math.abs(t-oi.ang)<.012&&(pt.ang=t)},Rn=null,rr=n=>{pt.p=ve(n,0,1),kM();let t=tn("pow");t&&(t.children[0].style.transform=`scaleY(${pt.p})`,t.children[1].style.top=pt.p*100+"%",t.children[2].style.opacity=t.children[3].style.opacity=pt.p>.02?0:1,t.children[4].textContent=pt.p>.02?pt.p<.3?"هادية":pt.p<.6?"وسط":pt.p<.85?"قوية":"كسرة":"",t.setAttribute("aria-valuenow",Math.round(pt.p*100))),de(),Cn()},pm=()=>{Rn?.to!=null&&(rr(Rn.to),Rn.to=null)},mm=()=>{if(vt==="aim"&&Le()&&!xn&&pt.p>.03){if(Ms()&&pt.k==null)return rr(0),bn("call"),Ge("اختر جيب السودا أول.");ho({ang:pt.ang,v:ec(pt.p),a:pt.a,b:pt.b,el:pt.el,k:Ms()?pt.k:null})}else rr(0)},gm=n=>{pt.k=n,te==="call"&&(te=""),_i("turn"),xe(),Cn(1)};document.addEventListener("pointerdown",n=>{let t=n.target.closest("#pow");t&&(tr(),Rn={y:n.clientY,h:t.clientHeight*.86,id:n.pointerId},t.setPointerCapture(n.pointerId),rr(0));let e=n.target.closest("#big");e&&(e.setPointerCapture(n.pointerId),e.on=1,xm(e,n))});document.addEventListener("pointermove",n=>{Rn&&n.pointerId===Rn.id&&(Rn.to=(n.clientY-Rn.y)/Rn.h,de());let t=n.target.closest?.("#big");t?.on&&xm(t,n)});document.addEventListener("pointerup",n=>{Rn&&n.pointerId===Rn.id&&(pm(),Rn=null,mm());let t=tn("big");t&&(t.on=0)});document.addEventListener("pointercancel",()=>{Rn&&(Rn=null,rr(0))});var xm=(n,t)=>{let e=n.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*2-1,s=1-(t.clientY-e.top)/e.height*2,r=Math.hypot(i,s);r>.55&&(i*=.55/r,s*=.55/r),r<.06&&(i=s=0),pt.a=i,pt.b=s,lf(),de(),Cn()};addEventListener("keydown",n=>{if(n.target.matches("input"))return;if(n.key==="Escape"){if(vt==="replay")return uo();if(W&&vt!=="over")return te?so.closeui():bn("pause")}if(vt!=="aim"||!Le()||te)return;if(xn){n.key==="ArrowLeft"||n.key==="ArrowRight"?(ea(),fo(n.key==="ArrowLeft"?.08:-.08),de()):(n.key==="Enter"||n.key===" ")&&!n.target.closest("button")&&eo();return}let t=n.shiftKey?.001:.012;if(n.key==="ArrowLeft")pt.ang-=t;else if(n.key==="ArrowRight")pt.ang+=t;else if(n.key==="ArrowDown")n.preventDefault(),rr(pt.p+.03);else if(n.key==="ArrowUp")n.preventDefault(),rr(pt.p-.03);else if((n.key==="Enter"||n.key===" ")&&!n.target.closest("button"))tr(),mm();else return;de(),Cn()});var Pe=yt.V,VM=Pe(0,1,0),HM=()=>{let n=yt.cam.position;Sn.d=ve(n.length(),.5,2.9),Sn.p=ve(Math.asin(ve(n.y/n.length(),-1,1)),.12,1.5),Sn.a=Math.atan2(n.z,n.x)},$p=n=>{let t=innerWidth,e=ci,i=t<e,s=Math.tan(yt.cam.fov*Math.PI/360),r=n?12:76,a=innerHeight-(n?190:i?226:12),o=Math.min((t-(i?16:n?40:300))/(i?1.46:2.6),(a-r)/(i?2.6:1.46)),l=e/o/(2*s),c=(e/2-(r+a)/2)/o;return[i?Pe(-c,l,0):Pe(0,l,c),i?Pe(-c,0,0):Pe(0,0,c),i?Pe(1,0,0):Pe(0,0,-1),l]},GM=n=>innerWidth<innerHeight?Math.cos(n)>=0?0:Math.PI:(Math.sin(n)>=0?1:-1)*Math.PI/2,Ql=(n,t,e=26,i=78)=>{e+=ci-innerHeight;let s=innerWidth,r=ci,a=Math.tan(yt.cam.fov*Math.PI/360),o=s/r,l=Pe(Math.cos(n)*Math.cos(t),-Math.sin(t),Math.sin(n)*Math.cos(t)),c=Pe(-Math.sin(n),0,Math.cos(n)),h=c.clone().cross(l),u=-1+16/s,f=1-2*i/r,d=-1+2*e/r,x=Pe(0,0,0),g=3;for(let p=0;p<14;p++){let m=x.clone().addScaledVector(l,-g),_=9,M=-9,v=9,T=-9;for(let E of[-1,1])for(let C of[-1,1]){let L=Pe(E*(1.12+.17),.045,C*(.56+.17)).sub(m),b=Math.max(.1,L.dot(l)),y=L.dot(c)/(b*a*o),P=L.dot(h)/(b*a);_=Math.min(_,y),M=Math.max(M,y),v=Math.min(v,P),T=Math.max(T,P)}x.addScaledVector(c,(_+M)/2*g*a*o*.8).addScaledVector(h,((v+T)/2-(d+f)/2)*g*a*.8),g*=1+.75*(Math.max((M-_)/(-2*u),(T-v)/(f-d))-1)}return[x.clone().addScaledVector(l,-g),x]},pf=(n,t)=>[ve(Math.cos(n)*(1.12+.17+t),-2.55,2.55),ve(Math.sin(n)*(.56+.17+t),-2.1,2.1)],WM=n=>{if(!Nt.on)return Ql(li,.95,n,W.mode==="net"&&innerHeight>innerWidth?250:78);let t=Math.cos(Nt.p);return[Pe(Nt.x,Nt.h,Nt.z),Pe(Nt.x+Math.cos(Nt.y)*t,Nt.h+Math.sin(Nt.p),Nt.z+Math.sin(Nt.y)*t)]},XM=()=>{if(vt==="aim"&&Le()&&!xn){let n=Oe(),t=-Math.cos(pt.ang),e=-Math.sin(pt.ang),i=0;for(;Math.abs(n.x+t*i)<1.12+.42&&Math.abs(n.z+e*i)<.56+.42;)i+=.03;return[n.x+t*i,n.z+e*i]}if(Nt.on){let n=Math.hypot(Nt.x/(1.12+.45),Nt.z/(.56+.45));return n<1?[Nt.x/(n||1),Nt.z/(n||1)]:[Nt.x,Nt.z]}return pf(li+Math.PI+qM(ys)*.7,.6)},qM=n=>Math.max(0,W?.S.teams.flat().findIndex(t=>t.id===n)??0),$M=()=>{let n=yt.cam.position,t=yt.cam.getWorldDirection(Pe()),e=(r,a,o)=>{let l=ve((r-a)/(o-a),0,1);return l*l*(3-2*l)},i=Math.max(e(n.y,1.35,1.75),e(Math.abs(n.x),2.8,3.1),e(Math.abs(n.z),2.4,2.8));if(!i)return .03;let s=99;for(let r of[-1,1])for(let a of[-1,1])s=Math.min(s,Pe(r*(1.12+.18),.05,a*(.56+.18)).sub(n).dot(t));return Math.max(.03,(s-.12)*i)},sf=!0,Yu=0,Ui=null;function YM(n,t){let e=yt.cam.aspect<1,i,s,r=VM,a=1-Math.exp(-t*7),o=.03,l=(h,u,f,d,x=0)=>{let g=(d||(e?1.15:.8))+f*1,p=Math.max(.24+f*.95,x),m=Math.cos(u),_=Math.sin(u);return[Pe(h.x-m*g*Math.cos(p),.028575+g*Math.sin(p),h.z-_*g*Math.cos(p)),Pe(h.x+m*.55*(1-f),0,h.z+_*.55*(1-f))]};if(vt==="menu"&&te==="wear"){let h=innerWidth>=820;i=Pe(1.9,.5,h?1.35:1.5),s=Pe(h?2.62:1.95,h?.08:e?-.3:-.45,-1.25),a=1-Math.exp(-t*5),de()}else if(vt==="menu"){let h=.3+Math.sin(n/9e3)*.28,u=innerWidth>=820;if(i=Pe(Math.cos(h)*2.45,1.05,Math.sin(h)*1.9),s=Pe(.1,e?-.95:0,0),u){let f=Pe(-Math.sin(h),0,Math.cos(h));s.addScaledVector(f,-.75)}a=1-Math.exp(-t*3),de()}else if(vt==="replay"){let h=ye,u=Math.max(0,Ot.t),f=h.start.find(d=>d.id===0);if(Ot.cam==="free"){let d=Math.cos(Sn.p)*Sn.d;i=Pe(Math.cos(Sn.a)*d,Math.sin(Sn.p)*Sn.d,Math.sin(Sn.a)*d),s=Pe(0,0,0),a=1}else if(Ot.cam==="top")[i,s,r,o]=$p(1),o-=.9;else if(Ot.cam==="ball"){let d=yt.balls.get(0).position;[i,s]=l({x:d.x,z:d.z},h.shot.ang,.12,.62),a=1-Math.exp(-t*5)}else if(Ot.cam==="pocket"){let d=h.potted[0]?h.potted[0].p:5,x=[-1,-1,0,0,1,1][d],g=d%2?1:-1;i=Pe(x*(1.12+.4),.42,g*(.56+(x?.32:.6))),s=Pe(x*.35,-.05,-g*.05)}else Ot.cam==="side"?[i,s]=Ql(-Math.PI/2,.5,190):[i,s]=Ql(GM(h.shot.ang),.62,190);(Ot.jump||!Ot.seen)&&(a=1,Ot.jump=0,Ot.seen=1)}else if(pn&&vt!=="over")[i,s,r,o]=$p(),o-=.9;else if(vt==="over"){let h=n/6e3;i=Pe(Math.cos(h)*2.1,1.1,Math.sin(h)*1.7),s=Pe(0,e?-.6:0,0),de(),a=1-Math.exp(-t*2)}else vt==="run"||ao()?([i,s]=WM(e?158:96),a=1-Math.exp(-t*(Nt.on?15:3.4))):bi==="full"?[i,s]=Ql(pt.ang,.8,e?150:26):(Yu+=(rc()+.2-Yu)*(1-Math.exp(-t*6)),[i,s]=l(Oe(),pt.ang,xs,0,Yu),e||(s.y+=.09),te==="spin"&&e&&(s.y-=.32));let c=yt.cam.position.distanceToSquared(i)+(vt==="menu"?1:0);yt.view(i,s,r,sf?1:a),o=$M(),yt.cam.near=o,yt.cam.updateProjectionMatrix();{let h=yt.cam.position,u=0;for(let d of[-1.12,1.12])for(let x of[-.56,.56])u=Math.max(u,Math.hypot(h.x-d,h.y,h.z-x));let f=o>.5;if(te==="wear")yt.focus(2.6,3);else if(vt==="replay"&&Ot.cam==="ball"){let d=yt.balls.get(0).position;yt.focus(h.distanceTo(d)+.45,1.4)}else yt.focus(f?9:u+.05,2.2)}c>1e-6&&de(),sf=!1}var $l=new Map;function ZM(){let n=W&&vt!=="replay"&&vt!=="over"&&!["end","pause","spin"].includes(te),t=n?yt.tags():[];for(let[e,i]of $l)t.some(s=>s.id===e)||(i.remove(),$l.delete(e));for(let e of t){let i=$l.get(e.id);i||(i=document.createElement("span"),i.className="tag",tn("tags").append(i),$l.set(e.id,i)),i.textContent!==e.n&&(i.textContent=e.n),i.style.transform=`translate(${(e.x*innerWidth).toFixed(1)}px,${(e.y*ci).toFixed(1)}px) translate(-50%,-100%)`}}var Yp="",Zu=null,JM=(n,t,e)=>{let i=ec(pt.p>.03?pt.p:.42),s=[pt.ang,pt.a,pt.b,pt.el,i,n.x,n.z,t.x,t.z,...nf(t).flatMap(u=>[u.x,u.z])].join();if(s===Yp)return Zu;Yp=s;let r=$s([ei(0,n.x,n.z),ei(t.id,t.x,t.z),...nf(t)],{s:qs(pt.ang,i,pt.a,pt.b,rc())},W.S.cfg.pocket,{max:e.d/i*1.6+.5});if(r.first===null)return Zu=null;let a=Math.min(r.frames.length-1,Math.round((r.firstT+.32)*60)),o=r.frames[a],l=o[0]-e.x,c=o[2]-e.z,h=Math.hypot(l,c);return Zu={a:Math.atan2(c,l),d:o[7]?0:Math.min(.24,h),o:r.dir,far:r.dir===null?9:Ys(W.S.b.filter(u=>u.id!==t.id),t.x,t.z,r.dir).d}},Jr=null,Za=0,KM=n=>{if(Jr!==null){let a=Math.atan2(Math.sin(Jr-li),Math.cos(Jr-li));if(Math.abs(a)<.004)if(li=Jr,Jr=null,W?.mode==="net")for(let o of ac.keys())uf(o);else W&&ju();else li+=Math.sign(a)*Math.min(Math.abs(a)*3.2+.05,2.4)*n;de();return}if(!(W&&!Le()&&!pn&&!no&&te!=="pause"&&(vt==="think"&&Ui||vt==="aim"))){Za=0;return}let e=Oe(),i=Ui?Ui.ang:pt.ang,s=e.x-Math.cos(i)*1.3,r=e.z-Math.sin(i)*1.3;if(Nt.on){let a=yt.men.get(lm(hf()));if(!a)return;let o=Nt.x-a.x,l=Nt.z-a.z;if(Math.hypot(o,l)<.85){let c=Nt.x*a.z-Nt.z*a.x;fo((c>0?-1:1)*Math.min(n,.05)*.8),de()}return}Za=s*Math.cos(li)+r*Math.sin(li)<(innerWidth<innerHeight?-.1:-.06)?Za+n:0,Za>.35&&(Za=0,Jr=Math.atan2(Math.sin(li+Math.PI),Math.cos(li+Math.PI)))},Zp=0,Ja=0,Jp=0,Kp=0,Ju=.016,vm=0;for(let n of["pointerdown","keydown","resize"])addEventListener(n,()=>{vm=performance.now()},!0);function _m(n){requestAnimationFrame(_m);let t=Math.min(.1,(n-Zp)/1e3||.016);if(Zp=n,pm(),vt==="run"){let e=Jt.t;Jt.t+=t*(Jt.fast?2.5:1),de();let i=Jt.c,s=ye.shot;if(Jt.t<0){let r=1-Jt.t/Jt.t0;yt.cue(1,i,s.ang,Jt.pull*(1-r*r),s.a,s.b,s.el)}else{e<0&&_i("cue",ye.shot.v);{let r=Jt.t,a=Math.min(Jt.go,.008+s.v*.014),o=ve((r-.1)/.45,0,1);yt.cue(r<.55,i,s.ang,r<.1?-a*Math.sin(r/.1*Math.PI/2):-a+(a+.3)*o*o,s.a,s.b,s.el+.12*o*o)}for(yt.frame(ye,Jt.t);Jt.e<ye.ev.length&&ye.ev[Jt.e].t<=Jt.t;){let r=ye.ev[Jt.e++];_i(r.k,r.v),r.k==="pot"&&navigator.vibrate?.(18)}Jt.t>=Jt.end+.25&&!Jt.done&&(Jt.done=1,em())}}else if(vt==="replay"){let e=(ye.frames.length-1)/60,i=Ot.t;if(Ot.on){for(Ot.t+=t*Ot.spd,de(),(i<0&&Ot.t>=0||i===0)&&_i("cue",ye.shot.v);Ot.e<ye.ev.length&&ye.ev[Ot.e].t<=Ot.t;){let r=ye.ev[Ot.e++];_i(r.k,r.v)}Ot.t>=e+(Fe&&!Fe.file?.5:0)&&(Ot.t=e,Ot.on=!1,Fe&&!Fe.file?im():hm());let s=tn("scrub");s&&(s.value=1e3*ve(Ot.t/e,0,1))}yt.frame(ye,Math.max(0,Ot.t)),yt.cue(0)}else if(W&&["aim","place","think"].includes(vt)&&n-to<700){let e=Oe();if(vt!=="place")if(Le()?xn:no)yt.cue(0),yt.aim(null),yt.halo(Le()?e:null);else{let s=Ys(W.S.b,e.x,e.z,pt.ang),r=s.id!=null&&W.S.b.find(a=>a.id===s.id);yt.aim(vt==="think"?null:e,pt.ang,s,r,Le()?W.S.cfg.aim:"short",r&&Le()&&W.S.cfg.aim!=="none"?JM(e,r,s):null,r?Ys(W.S.b.filter(a=>a!==r),r.x,r.z,Math.atan2(r.z-s.z,r.x-s.x)).d:9),yt.ringColor(W.mode==="free"||!r||ms(W.S,s.id)),yt.cue(1,e,pt.ang,.012+pt.p*.3,pt.a,pt.b,rc()),yt.halo(null)}else yt.cue(0),yt.aim(null),yt.halo(Qe?Di?.o:e,Qe||Ji(W.S,e.x,e.z))}{let e=W&&vt!=="menu"&&vt!=="over"&&!Le()&&!no&&(vt==="think"&&Ui||vt==="aim"||vt==="run"&&!Jt.mine&&Jt.t<.8),i=e?hf():-1;vt!=="think"&&vt!=="run"&&(Ui=null),yt.shooter(e?lm(i):null,e?{c:vt==="run"?Jt.c:Oe(),ang:vt==="run"?ye.shot.ang:Ui?Ui.ang:pt.ang}:null)}if(KM(t),yt.calls(vt==="aim"&&Ms()||vt==="run"&&ye.shot.k!=null||vt==="think"&&pt.k!=null,vt==="run"?ye.shot.k:pt.k,n),vt==="aim"&&Ms()&&pt.k==null&&de(),ta&&W&&(vt==="aim"||vt==="place"||vt==="replay")){let e=ta-Date.now(),i=tn("clk"),s=Math.ceil(e/1e3);i&&(i.style.transform=`scaleX(${ve(e/1e3/W.S.cfg.clock,0,1)})`,i.classList.toggle("low",e<8e3)),s!==Jp&&s<=5&&s>0&&(Jp=s,_i("tick")),e<=(kt&&!Le()?-1500:0)&&!(W.mode==="net"&&!kt)&&(ta=0,vt==="replay"&&uo(!0),Rn=null,IM())}$a+=(io-$a)*(1-Math.exp(-t*8)),Math.abs($a)>.01&&Nt.on?(fo($a*.95*t),de()):io||($a=0),vt!=="menu"&&FM(n),yt.people(t,n-to<700,vt==="run")&&de(),YM(n,t),ZM(),!((vt==="menu"||vt==="over")&&(n-Kp<30||n-vm>6e4))&&(Kp=n,(n-to<700||Fe&&!Fe.file)&&(yt.render(n/1e3),Ja=t>.022&&vt!=="menu"&&vt!=="over"?Ja+1:Math.max(0,Ja-1),Ju+=(t-Ju)*.05,Ja>40&&(Ja=0,yt.slower(Ju>.042)&&de())))}var ym=()=>{let n=navigator.standalone&&innerWidth<innerHeight?screen.height-innerHeight:0;ci=innerHeight+(n>0&&n<100?n:0),bs.style.height=ci+"px",document.documentElement.style.height=document.body.style.height=ci>innerHeight?ci+"px":"",yt.size(innerWidth,ci),sf=!0,de()};addEventListener("resize",ym);document.addEventListener("visibilitychange",()=>{de(),document.hidden||tr()});document.addEventListener("touchstart",n=>{n.cancelable&&n.target.closest?.("#walk,#pow,#big,#cv")&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",n=>n.preventDefault());var Ka=null;setInterval(()=>{W&&!document.hidden&&!Ka&&navigator.wakeLock&&(Ka=1,navigator.wakeLock.request("screen").then(n=>{Ka=n,n.addEventListener("release",()=>Ka=null)}).catch(()=>{setTimeout(()=>Ka=null,6e4)}))},5e3);yt.cue(0);yt.aim(null);yt.halo(null);bs.addEventListener("webglcontextlost",n=>{n.preventDefault(),jp();let t=Date.now();t-Ee.get("lost",0)>3e4?(Ee.set("lost",t),location.reload()):Ge("الجهاز ضغط على الرسم. افتح الصفحة من جديد.",1,9e3)});var Ss=n=>yt.setup(n).then(t=>{t&&(tn("cv").className="rdy"),de()}).catch(()=>{Ge("ما كملت صور الطاولة. نحاول مرة ثانية…",0,4e3),setTimeout(()=>Ss(W?W.S.cfg:rn),4e3)});ym();cm();Ss(rn);bn(qa?"room":"menu");requestAnimationFrame(_m);["localhost","127.0.0.1"].includes(location.hostname)&&(window.T={get M(){return W},get ph(){return vt},get aim(){return pt},get rep(){return ye},get H(){return kt},get rec(){return Fe},get run(){return Jt},shoot:ho,think:Gu,A:so,G:yt,canPlace:Ji,apply:nm,turn:zi,set M_(n){n(W)}});
